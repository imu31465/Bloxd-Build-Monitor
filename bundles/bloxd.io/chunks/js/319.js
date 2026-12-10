export const id = 319;
export const ids = [319];
export const modules = {
  43400: (ff, tf, If) => {
    If.d(tf, {
      b: () => Tf,
      d: () => Jf
    });
    var bf = If(41363),
      ef = If(41365),
      Lf = If(41167),
      nf = If(41332),
      Ef = If(41360),
      af = If(41357),
      df = If(41225),
      sf = If(41233),
      Df = If(41446),
      zf = If(41545),
      uf = If(41414);

    function Xf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const bf = tf.width,
        ef = tf.height;
      if (ff instanceof Float32Array) {
        let tf = ff.byteLength / ff.BYTES_PER_ELEMENT;
        const If = new Uint8Array(tf);
        for (; --tf >= 0;) {
          let bf = ff[tf];
          bf < 0 ? bf = 0 : bf > 1 && (bf = 1), If[tf] = 255 * bf
        }
        ff = If
      }
      const Lf = document.createElement("canvas");
      Lf.width = bf, Lf.height = ef;
      const nf = Lf.getContext("2d");
      if (!nf) return null;
      const Ef = nf.createImageData(bf, ef);
      if (Ef.data.set(ff), nf.putImageData(Ef, 0, 0), If) {
        const ff = document.createElement("canvas");
        ff.width = bf, ff.height = ef;
        const tf = ff.getContext("2d");
        return tf ? (tf.translate(0, ef), tf.scale(1, -1), tf.drawImage(Lf, 0, 0), ff.toDataURL("image/png")) : null
      }
      return Lf.toDataURL("image/png")
    }

    function of(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const bf = ff.getInternalTexture();
      if (!bf) return null;
      const ef = ff._readPixelsSync(tf, If);
      return ef ? Xf(ef, ff.getSize(), bf.invertY) : null
    }
    async function Cf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const bf = ff.getInternalTexture();
      if (!bf) return null;
      const ef = await ff.readPixels(tf, If);
      return ef ? Xf(ef, ff.getSize(), bf.invertY) : null
    }
    var wf = If(41766),
      Uf = If(41379);
    let Jf = (() => {
        var ff;
        let tf, If, Xf, Jf, rf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af = Ef.d,
          Sf = [],
          Vf = [],
          jf = [],
          Rf = [],
          Pf = [],
          yf = [],
          mf = [],
          hf = [],
          vf = [],
          Nf = [],
          Gf = [],
          Zf = [],
          xf = [],
          Mf = [],
          Wf = [],
          qf = [],
          gf = [],
          pf = [],
          Ff = [],
          Hf = [],
          ft = [],
          tt = [],
          It = [],
          bt = [],
          et = [];
        return ff = class extends Af {
          static _CreateVideoTexture(tf, If, bf) {
            arguments.length > 5 && void 0 !== arguments[5] || ff.TRILINEAR_SAMPLINGMODE;
            throw (0, df.h)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(ff) {
            this._isBlocking = ff
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(tf, If, ef, nf) {
            let Ef, af = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ff.TRILINEAR_SAMPLINGMODE,
              df = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Df = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              zf = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              uf = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Xf = arguments.length > 9 ? arguments[9] : void 0,
              of = arguments.length > 10 ? arguments[10] : void 0,
              Cf = arguments.length > 11 ? arguments[11] : void 0,
              Uf = arguments.length > 12 ? arguments[12] : void 0,
              Jf = arguments.length > 13 ? arguments[13] : void 0;
            super(If), this.url = ((0, bf.l)(this, Sf), (0, bf.l)(this, Vf, null)), this.uOffset = ((0, bf.l)(this, jf), (0, bf.l)(this, Rf, 0)), this.vOffset = ((0, bf.l)(this, Pf), (0, bf.l)(this, yf, 0)), this.uScale = ((0, bf.l)(this, mf), (0, bf.l)(this, hf, 1)), this.vScale = ((0, bf.l)(this, vf), (0, bf.l)(this, Nf, 1)), this.uAng = ((0, bf.l)(this, Gf), (0, bf.l)(this, Zf, 0)), this.vAng = ((0, bf.l)(this, xf), (0, bf.l)(this, Mf, 0)), this.wAng = ((0, bf.l)(this, Wf), (0, bf.l)(this, qf, 0)), this.uRotationCenter = ((0, bf.l)(this, gf), (0, bf.l)(this, pf, .5)), this.vRotationCenter = ((0, bf.l)(this, Ff), (0, bf.l)(this, Hf, .5)), this.wRotationCenter = ((0, bf.l)(this, ft), (0, bf.l)(this, tt, .5)), this.homogeneousRotationInUVTransform = ((0, bf.l)(this, It), (0, bf.l)(this, bt, !1)), this.inspectableCustomProperties = ((0, bf.l)(this, et), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Lf.e, this._isBlocking = !0, this.name = tf || "", this.url = tf;
            let rf = !1,
              Tf = null,
              Of = !0;
            "object" === typeof ef && null !== ef ? (Ef = ef.noMipmap ?? !1, nf = ef.invertY ?? !wf.e, af = ef.samplingMode ?? ff.TRILINEAR_SAMPLINGMODE, df = ef.onLoad ?? null, Df = ef.onError ?? null, zf = ef.buffer ?? null, uf = ef.deleteBuffer ?? !1, Xf = ef.format, of = ef.mimeType, Cf = ef.loaderOptions, Uf = ef.creationFlags, rf = ef.useSRGBBuffer ?? !1, Tf = ef.internalTexture ?? null, Of = ef.gammaSpace ?? Of, Jf = ef.forcedExtension ?? Jf) : Ef = !!ef, this._gammaSpace = Of, this._noMipmap = Ef, this._invertY = void 0 === nf ? !wf.e : nf, this._initialSamplingMode = af, this._buffer = zf, this._deleteBuffer = uf, this._mimeType = of, this._loaderOptions = Cf, this._creationFlags = Uf, this._useSRGBBuffer = rf, this._forcedExtension = Jf, void 0 !== Xf && (this._format = Xf);
            const kf = this.pW(),
              Kf = this._getEngine();
            if (!Kf) return;
            Kf.onBeforeTextureInitObservable.notifyObservers(this);
            const lf = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), df && df(), !this.isBlocking && kf && kf.resetCachedMaterial()
              },
              Bf = (tf, If) => {
                this._loadingError = !0, this._errorObject = {
                  message: tf,
                  exception: If
                }, Df && Df(tf, If), ff.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Tf) return this._delayedOnLoad = lf, void(this._delayedOnError = Bf);
            if (this._texture = Tf ?? this._getFromCache(this.url, Ef, af, this._invertY, rf, this.isCube), this._texture)
              if (this._texture.isReady) sf.e.SetImmediate((() => lf()));
              else {
                const ff = this._texture.onLoadedObservable.add(lf);
                this._texture.onErrorObservable.add((tf => {
                  Bf(tf.message, tf.exception), this._texture?.onLoadedObservable.remove(ff)
                }))
              }
            else if (kf && kf.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = lf, this._delayedOnError = Bf;
            else {
              try {
                this._texture = Kf.createTexture(this.url, Ef, this._invertY, kf, af, lf, Bf, this._buffer, void 0, this._format, this._forcedExtension, of, Cf, Uf, rf)
              } catch (Qf) {
                throw Bf("error loading", Qf), Qf
              }
              uf && (this._buffer = null)
            }
          }
          updateURL(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              If = arguments.length > 2 ? arguments[2] : void 0,
              bf = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.pW().markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ff), this.url = ff, this._buffer = tf, this._forcedExtension = bf, this.delayLoadState = 4;
            const ef = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              ef ? ef() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), If && If()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ff = this.pW();
            if (!ff) return;
            let tf = this.url;
            !tf && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (tf = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(tf, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? sf.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ff.mC().createTexture(tf, this._noMipmap, this._invertY, ff, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ff, tf, If, bf) {
            ff *= this._cachedUScale, tf *= this._cachedVScale, ff -= this.uRotationCenter * this._cachedUScale, tf -= this.vRotationCenter * this._cachedVScale, If -= this.wRotationCenter, nf.o.TransformCoordinatesFromFloatsToRef(ff, tf, If, this._rowGenerationMatrix, bf), bf.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, bf.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, bf.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ff === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ff, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = nf.e.Zero(), this._rowGenerationMatrix = new nf.e, this._t0 = nf.o.Zero(), this._t1 = nf.o.Zero(), this._t2 = nf.o.Zero()), nf.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (nf.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, nf.l.Matrix[0]), nf.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, nf.l.Matrix[1]), nf.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, nf.l.Matrix[2]), nf.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, nf.l.Matrix[3]), nf.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nf.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nf.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nf.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.lIf(this._t0), this._t2.lIf(this._t0), nf.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const tf = this.pW();
            if (!tf) return this._cachedTextureMatrix;
            const If = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && If !== this._cachedIdentity3x2 && tf.markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const tf = this.pW();
            if (!tf) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ff.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === tf.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = nf.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = nf.e.Zero());
            const If = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ff.PLANAR_MODE:
                nf.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ff.PROJECTION_MODE: {
                nf.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ff = tf.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ff.updateFlag, ff.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                nf.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return If && tf.markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const tf = {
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
            return Uf.e.Clone((() => new ff(this._texture ? this._texture.url : null, this.pW(), tf)), this)
          }
          serialize() {
            const tf = this.name;
            ff.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const If = super.serialize(ff._SerializeInternalTextureUniqueId);
            if (!If) return null;
            if (ff.SerializeBuffers || ff.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) If.base64String = this._buffer, If.name = If.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ff = this.mimeType || "image/png";
              If.base64String = `data:${ff};base64,${(0,uf.i)(this._buffer)}`
            } else(ff.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (If.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? of(this) : Cf(this));
            return If.invertY = this._invertY, If.samplingMode = this.samplingMode, If._creationFlags = this._creationFlags, If._useSRGBBuffer = this._useSRGBBuffer, ff._SerializeInternalTextureUniqueId && (If.internalTextureUniqueId = this._texture?.uniqueId), If.internalTextureLabel = this._texture?.label, If.noMipmap = this._noMipmap, this.name = tf, If
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(tf, If, bf) {
            if (tf.customType) {
              const ff = Df.b.Instantiate(tf.customType).Parse(tf, If, bf);
              return tf.samplingMode && ff.updateSamplingMode && ff._samplingMode && ff._samplingMode !== tf.samplingMode && ff.updateSamplingMode(tf.samplingMode), ff
            }
            if (tf.isCube && !tf.isRenderTarget) return ff._CubeTextureParser(tf, If, bf);
            const ef = void 0 !== tf.internalTextureUniqueId;
            if (!tf.name && !tf.isRenderTarget && !ef) return null;
            let Lf;
            if (ef) {
              const ff = If.mC().getLoadedTexturesCache();
              for (const If of ff)
                if (If.uniqueId === tf.internalTextureUniqueId) {
                  Lf = If;
                  break
                }
            }
            const nf = ff => {
              if (ff && ff._texture && (ff._texture._cachedWrapU = null, ff._texture._cachedWrapV = null, ff._texture._cachedWrapR = null), tf.samplingMode) {
                const If = tf.samplingMode;
                ff && ff.samplingMode !== If && ff.updateSamplingMode(If)
              }
              if (ff && tf.animations)
                for (let If = 0; If < tf.animations.length; If++) {
                  const bf = tf.animations[If],
                    ef = (0, af.b)("BABYLON.Animation");
                  ef && ff.animations.push(ef.Parse(bf))
                }
              ff && ff._texture && (ef && !Lf && ff._texture._setUniqueId(tf.internalTextureUniqueId), ff._texture.label = tf.internalTextureLabel)
            };
            return Uf.e.Parse((() => {
              let ef = !0;
              if (tf.noMipmap && (ef = !1), tf.mirrorPlane) {
                const bf = ff._CreateMirror(tf.name, tf.renderTargetSize, If, ef);
                return bf._waitingRenderList = tf.renderList, bf.mirrorPlane = zf.d.FromArray(tf.mirrorPlane), nf(bf), bf
              }
              if (tf.isRenderTarget && !tf.base64String) {
                let bf = null;
                if (tf.isCube) {
                  if (If.reflectionProbes)
                    for (let ff = 0; ff < If.reflectionProbes.length; ff++) {
                      const bf = If.reflectionProbes[ff];
                      if (bf.name === tf.name) return bf.cubeTexture
                    }
                } else bf = ff._CreateRenderTargetTexture(tf.name, tf.renderTargetSize, If, ef, tf._creationFlags ?? 0), bf._waitingRenderList = tf.renderList;
                return nf(bf), bf
              }
              if (tf.isVideo) {
                const Lf = ff._CreateVideoTexture(bf + (tf.url || tf.name), bf + (tf.src || tf.url), If, ef, tf.invertY, tf.samplingMode, tf.settings || {});
                return nf(Lf), Lf
              } {
                let Ef;
                if ("string" === typeof tf.base64String && tf.base64String && !Lf) {
                  const bf = {
                      buffer: tf.base64String,
                      noMipmap: !ef,
                      invertY: tf.invertY,
                      samplingMode: tf.samplingMode,
                      useSRGBBuffer: tf._useSRGBBuffer ?? !1,
                      creationFlags: tf._creationFlags ?? 0,
                      onLoad: () => {
                        nf(Ef)
                      }
                    },
                    Lf = tf.base64String,
                    af = Lf.startsWith("data:") ? Lf.substring(5) : Lf;
                  Ef = ff.CreateFromBase64String("", af, If, bf), Ef.name = tf.name
                } else {
                  let af;
                  af = tf.name && (tf.name.indexOf("://") > 0 || tf.name.startsWith("data:")) ? tf.name : bf + tf.name, tf.url && (tf.url.startsWith("data:") || ff.UseSerializedUrlIfAny) && (af = tf.url);
                  const df = {
                    noMipmap: !ef,
                    invertY: tf.invertY,
                    samplingMode: tf.samplingMode,
                    useSRGBBuffer: tf._useSRGBBuffer ?? !1,
                    creationFlags: tf._creationFlags ?? 0,
                    onLoad: () => {
                      nf(Ef)
                    },
                    internalTexture: Lf
                  };
                  Ef = new ff(af, If, df)
                }
                return Ef
              }
            }), tf, If)
          }
          static CreateFromBase64String(tf, If, bf, ef, Lf) {
            let nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff.TRILINEAR_SAMPLINGMODE;
            return new ff("data:" + If, bf, ef, Lf, nf, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, tf, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(tf, If, bf) {
            let ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Lf = arguments.length > 4 ? arguments[4] : void 0,
              nf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Ef = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ff.TRILINEAR_SAMPLINGMODE,
              af = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              df = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              sf = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Df = arguments.length > 10 ? arguments[10] : void 0,
              zf = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== tf.substring(0, 5) && (tf = "data:" + tf), new ff(tf, bf, Lf, nf, Ef, af, df, If, ef, sf, void 0, void 0, Df, zf)
          }
        }, (() => {
          const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(Af[Symbol.metadata] ?? null) : void 0;
          tf = [(0, ef.J)()], If = [(0, ef.J)()], Xf = [(0, ef.J)()], Jf = [(0, ef.J)()], rf = [(0, ef.J)()], Tf = [(0, ef.J)()], Of = [(0, ef.J)()], kf = [(0, ef.J)()], Kf = [(0, ef.J)()], lf = [(0, ef.J)()], Bf = [(0, ef.J)()], Qf = [(0, ef.J)()], Yf = [(0, ef.J)()], (0, bf.j)(ff, null, Yf, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ff => "isBlocking" in ff,
              get: ff => ff.isBlocking
            },
            metadata: Lf
          }, null, Sf), (0, bf.j)(null, null, tf, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ff => "url" in ff,
              get: ff => ff.url,
              set: (ff, tf) => {
                ff.url = tf
              }
            },
            metadata: Lf
          }, Vf, jf), (0, bf.j)(null, null, If, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "uOffset" in ff,
              get: ff => ff.uOffset,
              set: (ff, tf) => {
                ff.uOffset = tf
              }
            },
            metadata: Lf
          }, Rf, Pf), (0, bf.j)(null, null, Xf, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "vOffset" in ff,
              get: ff => ff.vOffset,
              set: (ff, tf) => {
                ff.vOffset = tf
              }
            },
            metadata: Lf
          }, yf, mf), (0, bf.j)(null, null, Jf, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ff => "uScale" in ff,
              get: ff => ff.uScale,
              set: (ff, tf) => {
                ff.uScale = tf
              }
            },
            metadata: Lf
          }, hf, vf), (0, bf.j)(null, null, rf, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ff => "vScale" in ff,
              get: ff => ff.vScale,
              set: (ff, tf) => {
                ff.vScale = tf
              }
            },
            metadata: Lf
          }, Nf, Gf), (0, bf.j)(null, null, Tf, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ff => "uAng" in ff,
              get: ff => ff.uAng,
              set: (ff, tf) => {
                ff.uAng = tf
              }
            },
            metadata: Lf
          }, Zf, xf), (0, bf.j)(null, null, Of, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ff => "vAng" in ff,
              get: ff => ff.vAng,
              set: (ff, tf) => {
                ff.vAng = tf
              }
            },
            metadata: Lf
          }, Mf, Wf), (0, bf.j)(null, null, kf, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ff => "wAng" in ff,
              get: ff => ff.wAng,
              set: (ff, tf) => {
                ff.wAng = tf
              }
            },
            metadata: Lf
          }, qf, gf), (0, bf.j)(null, null, Kf, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ff => "uRotationCenter" in ff,
              get: ff => ff.uRotationCenter,
              set: (ff, tf) => {
                ff.uRotationCenter = tf
              }
            },
            metadata: Lf
          }, pf, Ff), (0, bf.j)(null, null, lf, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ff => "vRotationCenter" in ff,
              get: ff => ff.vRotationCenter,
              set: (ff, tf) => {
                ff.vRotationCenter = tf
              }
            },
            metadata: Lf
          }, Hf, ft), (0, bf.j)(null, null, Bf, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ff => "wRotationCenter" in ff,
              get: ff => ff.wRotationCenter,
              set: (ff, tf) => {
                ff.wRotationCenter = tf
              }
            },
            metadata: Lf
          }, tt, It), (0, bf.j)(null, null, Qf, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ff => "homogeneousRotationInUVTransform" in ff,
              get: ff => ff.homogeneousRotationInUVTransform,
              set: (ff, tf) => {
                ff.homogeneousRotationInUVTransform = tf
              }
            },
            metadata: Lf
          }, bt, et), Lf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lf
          })
        })(), ff.SerializeBuffers = !0, ff.ForceSerializeBuffers = !1, ff.OnTextureLoadErrorObservable = new Lf.e, ff._SerializeInternalTextureUniqueId = !1, ff._CubeTextureParser = (ff, tf, If) => {
          throw (0, df.h)("CubeTexture")
        }, ff._CreateMirror = (ff, tf, If, bf) => {
          throw (0, df.h)("MirrorTexture")
        }, ff._CreateRenderTargetTexture = (ff, tf, If, bf, ef) => {
          throw (0, df.h)("RenderTargetTexture")
        }, ff.NEAREST_SAMPLINGMODE = 1, ff.NEAREST_NEAREST_MIPLINEAR = 8, ff.BILINEAR_SAMPLINGMODE = 2, ff.LINEAR_LINEAR_MIPNEAREST = 11, ff.TRILINEAR_SAMPLINGMODE = 3, ff.LINEAR_LINEAR_MIPLINEAR = 3, ff.NEAREST_NEAREST_MIPNEAREST = 4, ff.NEAREST_LINEAR_MIPNEAREST = 5, ff.NEAREST_LINEAR_MIPLINEAR = 6, ff.NEAREST_LINEAR = 7, ff.NEAREST_NEAREST = 1, ff.LINEAR_NEAREST_MIPNEAREST = 9, ff.LINEAR_NEAREST_MIPLINEAR = 10, ff.LINEAR_LINEAR = 2, ff.LINEAR_NEAREST = 12, ff.EXPLICIT_MODE = 0, ff.SPHERICAL_MODE = 1, ff.PLANAR_MODE = 2, ff.CUBIC_MODE = 3, ff.PROJECTION_MODE = 4, ff.SKYBOX_MODE = 5, ff.INVCUBIC_MODE = 6, ff.EQUIRECTANGULAR_MODE = 7, ff.FIXED_EQUIRECTANGULAR_MODE = 8, ff.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ff.CLAMP_ADDRESSMODE = 0, ff.WRAP_ADDRESSMODE = 1, ff.MIRROR_ADDRESSMODE = 2, ff.UseSerializedUrlIfAny = !1, ff
      })(),
      rf = !1;

    function Tf() {
      rf || (rf = !0, (0, af.d)("BABYLON.Texture", Jf), Uf.e._TextureParser = Jf.Parse)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);