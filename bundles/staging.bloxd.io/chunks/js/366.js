export const id = 366;
export const ids = [366];
export const modules = {
  45456: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Fe,
      g: () => de
    });
    var Me = Ne(43148),
      qe = Ne(43155),
      ye = Ne(42938),
      Ye = Ne(43110),
      te = Ne(43141),
      le = Ne(43137),
      se = Ne(43e3),
      Qe = Ne(43007),
      xe = Ne(43251),
      Re = Ne(43347),
      Le = Ne(43214);

    function me(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Me = Pe.width,
        qe = Pe.height;
      if (ee instanceof Float32Array) {
        let Pe = ee.byteLength / ee.BYTES_PER_ELEMENT;
        const Ne = new Uint8Array(Pe);
        for (; --Pe >= 0;) {
          let Me = ee[Pe];
          Me < 0 ? Me = 0 : Me > 1 && (Me = 1), Ne[Pe] = 255 * Me
        }
        ee = Ne
      }
      const ye = document.createElement("canvas");
      ye.width = Me, ye.height = qe;
      const Ye = ye.getContext("2d");
      if (!Ye) return null;
      const te = Ye.createImageData(Me, qe);
      if (te.data.set(ee), Ye.putImageData(te, 0, 0), Ne) {
        const ee = document.createElement("canvas");
        ee.width = Me, ee.height = qe;
        const Pe = ee.getContext("2d");
        return Pe ? (Pe.translate(0, qe), Pe.scale(1, -1), Pe.drawImage(ye, 0, 0), ee.toDataURL("image/png")) : null
      }
      return ye.toDataURL("image/png")
    }

    function he(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Me = ee.getInternalTexture();
      if (!Me) return null;
      const qe = ee._readPixelsSync(Pe, Ne);
      return qe ? me(qe, ee.getSize(), Me.invertY) : null
    }
    async function ue(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Me = ee.getInternalTexture();
      if (!Me) return null;
      const qe = await ee.readPixels(Pe, Ne);
      return qe ? me(qe, ee.getSize(), Me.invertY) : null
    }
    var He = Ne(43561),
      Xe = Ne(43177);
    let de = (() => {
        var ee;
        let Pe, Ne, me, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De = te.d,
          Je = [],
          ve = [],
          pe = [],
          Ae = [],
          ne = [],
          Ue = [],
          we = [],
          Ee = [],
          Te = [],
          oe = [],
          ge = [],
          Ge = [],
          re = [],
          Be = [],
          Ce = [],
          fe = [],
          Ie = [],
          ie = [],
          Oe = [],
          ce = [],
          ae = [],
          be = [],
          eP = [],
          PP = [],
          NP = [];
        return ee = class extends De {
          static _CreateVideoTexture(Pe, Ne, Me) {
            arguments.length > 5 && void 0 !== arguments[5] || ee.TRILINEAR_SAMPLINGMODE;
            throw (0, se.m)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(ee) {
            this._isBlocking = ee
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Pe, Ne, qe, Ye) {
            let te, le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.TRILINEAR_SAMPLINGMODE,
              se = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Le = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              me = arguments.length > 9 ? arguments[9] : void 0,
              he = arguments.length > 10 ? arguments[10] : void 0,
              ue = arguments.length > 11 ? arguments[11] : void 0,
              Xe = arguments.length > 12 ? arguments[12] : void 0,
              de = arguments.length > 13 ? arguments[13] : void 0;
            super(Ne), this.url = ((0, Me.l)(this, Je), (0, Me.l)(this, ve, null)), this.uOffset = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, 0)), this.vOffset = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, 0)), this.uScale = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, 1)), this.vScale = ((0, Me.l)(this, Te), (0, Me.l)(this, oe, 1)), this.uAng = ((0, Me.l)(this, ge), (0, Me.l)(this, Ge, 0)), this.vAng = ((0, Me.l)(this, re), (0, Me.l)(this, Be, 0)), this.wAng = ((0, Me.l)(this, Ce), (0, Me.l)(this, fe, 0)), this.uRotationCenter = ((0, Me.l)(this, Ie), (0, Me.l)(this, ie, .5)), this.vRotationCenter = ((0, Me.l)(this, Oe), (0, Me.l)(this, ce, .5)), this.wRotationCenter = ((0, Me.l)(this, ae), (0, Me.l)(this, be, .5)), this.homogeneousRotationInUVTransform = ((0, Me.l)(this, eP), (0, Me.l)(this, PP, !1)), this.inspectableCustomProperties = ((0, Me.l)(this, NP), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new ye.b, this._isBlocking = !0, this.name = Pe || "", this.url = Pe;
            let Ve = !1,
              Fe = null,
              Se = !0;
            "object" === typeof qe && null !== qe ? (te = qe.noMipmap ?? !1, Ye = qe.invertY ?? !He.d, le = qe.samplingMode ?? ee.TRILINEAR_SAMPLINGMODE, se = qe.onLoad ?? null, xe = qe.onError ?? null, Re = qe.buffer ?? null, Le = qe.deleteBuffer ?? !1, me = qe.format, he = qe.mimeType, ue = qe.loaderOptions, Xe = qe.creationFlags, Ve = qe.useSRGBBuffer ?? !1, Fe = qe.internalTexture ?? null, Se = qe.gammaSpace ?? Se, de = qe.forcedExtension ?? de) : te = !!qe, this._gammaSpace = Se, this._noMipmap = te, this._invertY = void 0 === Ye ? !He.d : Ye, this._initialSamplingMode = le, this._buffer = Re, this._deleteBuffer = Le, this._mimeType = he, this._loaderOptions = ue, this._creationFlags = Xe, this._useSRGBBuffer = Ve, this._forcedExtension = de, void 0 !== me && (this._format = me);
            const Ze = this.W4(),
              je = this._getEngine();
            if (!je) return;
            je.onBeforeTextureInitObservable.notifyObservers(this);
            const Ke = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), se && se(), !this.isBlocking && Ze && Ze.resetCachedMaterial()
              },
              ze = (Pe, Ne) => {
                this._loadingError = !0, this._errorObject = {
                  message: Pe,
                  exception: Ne
                }, xe && xe(Pe, Ne), ee.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Fe) return this._delayedOnLoad = Ke, void(this._delayedOnError = ze);
            if (this._texture = Fe ?? this._getFromCache(this.url, te, le, this._invertY, Ve, this.isCube), this._texture)
              if (this._texture.isReady) Qe.d.SetImmediate((() => Ke()));
              else {
                const ee = this._texture.onLoadedObservable.add(Ke);
                this._texture.onErrorObservable.add((Pe => {
                  ze(Pe.message, Pe.exception), this._texture?.onLoadedObservable.remove(ee)
                }))
              }
            else if (Ze && Ze.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Ke, this._delayedOnError = ze;
            else {
              try {
                this._texture = je.createTexture(this.url, te, this._invertY, Ze, le, Ke, ze, this._buffer, void 0, this._format, this._forcedExtension, he, ue, Xe, Ve)
              } catch (We) {
                throw ze("error loading", We), We
              }
              Le && (this._buffer = null)
            }
          }
          updateURL(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ne = arguments.length > 2 ? arguments[2] : void 0,
              Me = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.W4().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Pe, this._forcedExtension = Me, this.delayLoadState = 4;
            const qe = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              qe ? qe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ne && Ne()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ee = this.W4();
            if (!ee) return;
            let Pe = this.url;
            !Pe && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Pe = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Pe, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Qe.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ee.IH().createTexture(Pe, this._noMipmap, this._invertY, ee, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ee, Pe, Ne, Me) {
            ee *= this._cachedUScale, Pe *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Pe -= this.vRotationCenter * this._cachedVScale, Ne -= this.wRotationCenter, Ye.q.TransformCoordinatesFromFloatsToRef(ee, Pe, Ne, this._rowGenerationMatrix, Me), Me.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Me.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Me.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Ye.c.Zero(), this._rowGenerationMatrix = new Ye.c, this._t0 = Ye.q.Zero(), this._t1 = Ye.q.Zero(), this._t2 = Ye.q.Zero()), Ye.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Ye.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Ye.k.Matrix[0]), Ye.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Ye.k.Matrix[1]), Ye.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Ye.k.Matrix[2]), Ye.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Ye.k.Matrix[3]), Ye.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ye.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ye.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ye.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.KMe(this._t0), this._t2.KMe(this._t0), Ye.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Pe = this.W4();
            if (!Pe) return this._cachedTextureMatrix;
            const Ne = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ne !== this._cachedIdentity3x2 && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Pe = this.W4();
            if (!Pe) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Pe.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ye.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ye.c.Zero());
            const Ne = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ee.PLANAR_MODE:
                Ye.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ee.PROJECTION_MODE: {
                Ye.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ee = Pe.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Ye.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Ne && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Pe = {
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
            return Xe.e.Clone((() => new ee(this._texture ? this._texture.url : null, this.W4(), Pe)), this)
          }
          serialize() {
            const Pe = this.name;
            ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Ne = super.serialize(ee._SerializeInternalTextureUniqueId);
            if (!Ne) return null;
            if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ne.base64String = this._buffer, Ne.name = Ne.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ee = this.mimeType || "image/png";
              Ne.base64String = `data:${ee};base64,${(0,Le.g)(this._buffer)}`
            } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ne.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? he(this) : ue(this));
            return Ne.invertY = this._invertY, Ne.samplingMode = this.samplingMode, Ne._creationFlags = this._creationFlags, Ne._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (Ne.internalTextureUniqueId = this._texture?.uniqueId), Ne.internalTextureLabel = this._texture?.label, Ne.noMipmap = this._noMipmap, this.name = Pe, Ne
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Pe, Ne, Me) {
            if (Pe.customType) {
              const ee = xe.e.Instantiate(Pe.customType).Parse(Pe, Ne, Me);
              return Pe.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Pe.samplingMode && ee.updateSamplingMode(Pe.samplingMode), ee
            }
            if (Pe.isCube && !Pe.isRenderTarget) return ee._CubeTextureParser(Pe, Ne, Me);
            const qe = void 0 !== Pe.internalTextureUniqueId;
            if (!Pe.name && !Pe.isRenderTarget && !qe) return null;
            let ye;
            if (qe) {
              const ee = Ne.IH().getLoadedTexturesCache();
              for (const Ne of ee)
                if (Ne.uniqueId === Pe.internalTextureUniqueId) {
                  ye = Ne;
                  break
                }
            }
            const Ye = ee => {
              if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Pe.samplingMode) {
                const Ne = Pe.samplingMode;
                ee && ee.samplingMode !== Ne && ee.updateSamplingMode(Ne)
              }
              if (ee && Pe.animations)
                for (let Ne = 0; Ne < Pe.animations.length; Ne++) {
                  const Me = Pe.animations[Ne],
                    qe = (0, le.d)("BABYLON.Animation");
                  qe && ee.animations.push(qe.Parse(Me))
                }
              ee && ee._texture && (qe && !ye && ee._texture._setUniqueId(Pe.internalTextureUniqueId), ee._texture.label = Pe.internalTextureLabel)
            };
            return Xe.e.Parse((() => {
              let qe = !0;
              if (Pe.noMipmap && (qe = !1), Pe.mirrorPlane) {
                const Me = ee._CreateMirror(Pe.name, Pe.renderTargetSize, Ne, qe);
                return Me._waitingRenderList = Pe.renderList, Me.mirrorPlane = Re.c.FromArray(Pe.mirrorPlane), Ye(Me), Me
              }
              if (Pe.isRenderTarget && !Pe.base64String) {
                let Me = null;
                if (Pe.isCube) {
                  if (Ne.reflectionProbes)
                    for (let ee = 0; ee < Ne.reflectionProbes.length; ee++) {
                      const Me = Ne.reflectionProbes[ee];
                      if (Me.name === Pe.name) return Me.cubeTexture
                    }
                } else Me = ee._CreateRenderTargetTexture(Pe.name, Pe.renderTargetSize, Ne, qe, Pe._creationFlags ?? 0), Me._waitingRenderList = Pe.renderList;
                return Ye(Me), Me
              }
              if (Pe.isVideo) {
                const ye = ee._CreateVideoTexture(Me + (Pe.url || Pe.name), Me + (Pe.src || Pe.url), Ne, qe, Pe.invertY, Pe.samplingMode, Pe.settings || {});
                return Ye(ye), ye
              } {
                let te;
                if ("string" === typeof Pe.base64String && Pe.base64String && !ye) {
                  const Me = {
                      buffer: Pe.base64String,
                      noMipmap: !qe,
                      invertY: Pe.invertY,
                      samplingMode: Pe.samplingMode,
                      useSRGBBuffer: Pe._useSRGBBuffer ?? !1,
                      creationFlags: Pe._creationFlags ?? 0,
                      onLoad: () => {
                        Ye(te)
                      }
                    },
                    ye = Pe.base64String,
                    le = ye.startsWith("data:") ? ye.substring(5) : ye;
                  te = ee.CreateFromBase64String("", le, Ne, Me), te.name = Pe.name
                } else {
                  let le;
                  le = Pe.name && (Pe.name.indexOf("://") > 0 || Pe.name.startsWith("data:")) ? Pe.name : Me + Pe.name, Pe.url && (Pe.url.startsWith("data:") || ee.UseSerializedUrlIfAny) && (le = Pe.url);
                  const se = {
                    noMipmap: !qe,
                    invertY: Pe.invertY,
                    samplingMode: Pe.samplingMode,
                    useSRGBBuffer: Pe._useSRGBBuffer ?? !1,
                    creationFlags: Pe._creationFlags ?? 0,
                    onLoad: () => {
                      Ye(te)
                    },
                    internalTexture: ye
                  };
                  te = new ee(le, Ne, se)
                }
                return te
              }
            }), Pe, Ne)
          }
          static CreateFromBase64String(Pe, Ne, Me, qe, ye) {
            let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
            return new ee("data:" + Ne, Me, qe, ye, Ye, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Pe, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Pe, Ne, Me) {
            let qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ye = arguments.length > 4 ? arguments[4] : void 0,
              Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              te = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
              le = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              se = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Qe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              xe = arguments.length > 10 ? arguments[10] : void 0,
              Re = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Pe.substring(0, 5) && (Pe = "data:" + Pe), new ee(Pe, Me, ye, Ye, te, le, se, Ne, qe, Qe, void 0, void 0, xe, Re)
          }
        }, (() => {
          const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(De[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], me = [(0, qe.K)()], de = [(0, qe.K)()], Ve = [(0, qe.K)()], Fe = [(0, qe.K)()], Se = [(0, qe.K)()], Ze = [(0, qe.K)()], je = [(0, qe.K)()], Ke = [(0, qe.K)()], ze = [(0, qe.K)()], We = [(0, qe.K)()], ke = [(0, qe.K)()], (0, Me.j)(ee, null, ke, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ee => "isBlocking" in ee,
              get: ee => ee.isBlocking
            },
            metadata: ye
          }, null, Je), (0, Me.j)(null, null, Pe, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Pe) => {
                ee.url = Pe
              }
            },
            metadata: ye
          }, ve, pe), (0, Me.j)(null, null, Ne, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "uOffset" in ee,
              get: ee => ee.uOffset,
              set: (ee, Pe) => {
                ee.uOffset = Pe
              }
            },
            metadata: ye
          }, Ae, ne), (0, Me.j)(null, null, me, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "vOffset" in ee,
              get: ee => ee.vOffset,
              set: (ee, Pe) => {
                ee.vOffset = Pe
              }
            },
            metadata: ye
          }, Ue, we), (0, Me.j)(null, null, de, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "uScale" in ee,
              get: ee => ee.uScale,
              set: (ee, Pe) => {
                ee.uScale = Pe
              }
            },
            metadata: ye
          }, Ee, Te), (0, Me.j)(null, null, Ve, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "vScale" in ee,
              get: ee => ee.vScale,
              set: (ee, Pe) => {
                ee.vScale = Pe
              }
            },
            metadata: ye
          }, oe, ge), (0, Me.j)(null, null, Fe, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "uAng" in ee,
              get: ee => ee.uAng,
              set: (ee, Pe) => {
                ee.uAng = Pe
              }
            },
            metadata: ye
          }, Ge, re), (0, Me.j)(null, null, Se, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "vAng" in ee,
              get: ee => ee.vAng,
              set: (ee, Pe) => {
                ee.vAng = Pe
              }
            },
            metadata: ye
          }, Be, Ce), (0, Me.j)(null, null, Ze, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "wAng" in ee,
              get: ee => ee.wAng,
              set: (ee, Pe) => {
                ee.wAng = Pe
              }
            },
            metadata: ye
          }, fe, Ie), (0, Me.j)(null, null, je, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "uRotationCenter" in ee,
              get: ee => ee.uRotationCenter,
              set: (ee, Pe) => {
                ee.uRotationCenter = Pe
              }
            },
            metadata: ye
          }, ie, Oe), (0, Me.j)(null, null, Ke, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "vRotationCenter" in ee,
              get: ee => ee.vRotationCenter,
              set: (ee, Pe) => {
                ee.vRotationCenter = Pe
              }
            },
            metadata: ye
          }, ce, ae), (0, Me.j)(null, null, ze, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "wRotationCenter" in ee,
              get: ee => ee.wRotationCenter,
              set: (ee, Pe) => {
                ee.wRotationCenter = Pe
              }
            },
            metadata: ye
          }, be, eP), (0, Me.j)(null, null, We, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ee => "homogeneousRotationInUVTransform" in ee,
              get: ee => ee.homogeneousRotationInUVTransform,
              set: (ee, Pe) => {
                ee.homogeneousRotationInUVTransform = Pe
              }
            },
            metadata: ye
          }, PP, NP), ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ye
          })
        })(), ee.SerializeBuffers = !0, ee.ForceSerializeBuffers = !1, ee.OnTextureLoadErrorObservable = new ye.b, ee._SerializeInternalTextureUniqueId = !1, ee._CubeTextureParser = (ee, Pe, Ne) => {
          throw (0, se.m)("CubeTexture")
        }, ee._CreateMirror = (ee, Pe, Ne, Me) => {
          throw (0, se.m)("MirrorTexture")
        }, ee._CreateRenderTargetTexture = (ee, Pe, Ne, Me, qe) => {
          throw (0, se.m)("RenderTargetTexture")
        }, ee.NEAREST_SAMPLINGMODE = 1, ee.NEAREST_NEAREST_MIPLINEAR = 8, ee.BILINEAR_SAMPLINGMODE = 2, ee.LINEAR_LINEAR_MIPNEAREST = 11, ee.TRILINEAR_SAMPLINGMODE = 3, ee.LINEAR_LINEAR_MIPLINEAR = 3, ee.NEAREST_NEAREST_MIPNEAREST = 4, ee.NEAREST_LINEAR_MIPNEAREST = 5, ee.NEAREST_LINEAR_MIPLINEAR = 6, ee.NEAREST_LINEAR = 7, ee.NEAREST_NEAREST = 1, ee.LINEAR_NEAREST_MIPNEAREST = 9, ee.LINEAR_NEAREST_MIPLINEAR = 10, ee.LINEAR_LINEAR = 2, ee.LINEAR_NEAREST = 12, ee.EXPLICIT_MODE = 0, ee.SPHERICAL_MODE = 1, ee.PLANAR_MODE = 2, ee.CUBIC_MODE = 3, ee.PROJECTION_MODE = 4, ee.SKYBOX_MODE = 5, ee.INVCUBIC_MODE = 6, ee.EQUIRECTANGULAR_MODE = 7, ee.FIXED_EQUIRECTANGULAR_MODE = 8, ee.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ee.CLAMP_ADDRESSMODE = 0, ee.WRAP_ADDRESSMODE = 1, ee.MIRROR_ADDRESSMODE = 2, ee.UseSerializedUrlIfAny = !1, ee
      })(),
      Ve = !1;

    function Fe() {
      Ve || (Ve = !0, (0, le.g)("BABYLON.Texture", de), Xe.e._TextureParser = de.Parse)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);