export const id = 319;
export const ids = [319];
export const modules = {
  44008: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => nU
    });
    var tU = FU(42047),
      aU = FU(43795),
      gU = FU(43972),
      pU = {};
    class nU {
      constructor(UU) {
        this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
      }
      add(UU) {
        const uU = UU.getSimpleName();
        this.attached[uU] ? tU.c.Warn("camera input of type " + uU + " already exists on camera") : (this.attached[uU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(this.noPreventDefault))
      }
      remove(UU) {
        for (const uU in this.attached) {
          const FU = this.attached[uU];
          if (FU === UU) return FU.detachControl(), FU.camera = null, delete this.attached[uU], void this.rebuildInputCheck()
        }
      }
      removeByType(UU) {
        for (const uU in this.attached) {
          const FU = this.attached[uU];
          FU.getClassName() === UU && (FU.detachControl(), FU.camera = null, delete this.attached[uU], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(UU) {
        const uU = this.checkInputs;
        return () => {
          uU(), UU()
        }
      }
      attachInput(UU) {
        this.attachedToElement && UU.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          UU = !gU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
          for (const uU in this.attached) this.attached[uU].attachControl(UU)
        }
      }
      detachElement() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const uU in this.attached) this.attached[uU].detachControl(), UU && (this.attached[uU].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const UU in this.attached) {
          const uU = this.attached[UU];
          uU.checkInputs && (this.checkInputs = this._addCheckInputs(uU.checkInputs.bind(uU)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(UU) {
        const uU = {};
        for (const FU in this.attached) {
          const UU = this.attached[FU],
            tU = aU.b.Serialize(UU);
          uU[UU.getClassName()] = tU
        }
        UU.inputsmgr = uU
      }
      parse(UU) {
        const uU = UU.inputsmgr;
        if (uU) {
          this.clear();
          for (const UU in uU) {
            const FU = pU[UU];
            if (FU) {
              const tU = uU[UU],
                gU = aU.b.Parse((() => new FU), tU, null);
              this.add(gU)
            }
          }
        } else
          for (const FU in this.attached) {
            const uU = pU[this.attached[FU].getClassName()];
            if (uU) {
              const tU = aU.b.Parse((() => new uU), UU, null);
              this.remove(this.attached[FU]), this.add(tU)
            }
          }
      }
    }
  },
  44893: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => CU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43664),
      pU = FU(40401),
      nU = FU(43761),
      NU = FU(44262),
      dU = FU(40440),
      AU = FU(40427),
      oU = FU(43795),
      WU = FU(43616),
      KU = FU(42047),
      xU = FU(43811),
      LU = FU(41232),
      eU = FU(43843);
    var bU = FU(43673);
    let qU = !1;
    let CU = (() => {
        var UU;
        let uU, FU, dU, CU, vU, iU, sU, GU, PU, hU = nU.e,
          EU = [],
          yU = [],
          cU = [],
          zU = [],
          JU = [],
          SU = [],
          ZU = [],
          jU = [],
          QU = [],
          rU = [],
          IU = [],
          kU = [],
          BU = [],
          MU = [],
          XU = [];
        return UU = class extends hU {
          set boundingBoxSize(UU) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(UU)) return;
            this._boundingBoxSize = UU;
            const uU = this.vY();
            uU && uU.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(UU) {
            this._rotationY = UU, this.setReflectionTextureMatrix(pU.e.RotationY(this._rotationY))
          }
          get rotationY() {
            return this._rotationY
          }
          get noMipmap() {
            return this._noMipmap
          }
          get forcedExtension() {
            return this._forcedExtension
          }
          constructor(UU, uU) {
            let FU, aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              gU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              oU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              CU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              vU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              iU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              sU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              GU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              PU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              hU = arguments.length > 13 ? arguments[13] : void 0,
              RU = arguments.length > 14 ? arguments[14] : void 0;
            super(uU), this._delayedOnLoad = (0, tU.l)(this, EU), this.onLoadObservable = new AU.c, this.url = (0, tU.l)(this, yU, void 0), this.boundingBoxPosition = ((0, tU.l)(this, cU), (0, tU.l)(this, zU, pU.p.Zero())), this._boundingBoxSize = (0, tU.l)(this, JU), this._rotationY = 0, this._files = (0, tU.l)(this, SU, null), this._forcedExtension = ((0, tU.l)(this, ZU), (0, tU.l)(this, jU, null)), this._extensions = ((0, tU.l)(this, QU), (0, tU.l)(this, rU, null)), this._textureMatrix = ((0, tU.l)(this, IU), (0, tU.l)(this, kU, void 0)), this._textureMatrixRefraction = ((0, tU.l)(this, BU), (0, tU.l)(this, MU, new pU.e)), this._format = (0, tU.l)(this, XU), this._buffer = null, qU || (qU = !0, bU.b.prototype._partialLoadFile = function(UU, uU, FU, tU) {
              let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(UU, (UU => {
                FU[uU] = UU, FU._internalCount++, 6 === FU._internalCount && tU(FU)
              }), void 0, void 0, !0, ((UU, uU) => {
                aU && UU && aU(UU.status + " " + UU.statusText, uU)
              }))
            }, bU.b.prototype._cascadeLoadFiles = function(UU, uU, FU) {
              let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const aU = [];
              aU._internalCount = 0;
              for (let gU = 0; gU < 6; gU++) this._partialLoadFile(FU[gU], gU, aU, uU, tU)
            }, bU.b.prototype._cascadeLoadImgs = function(UU, uU, FU, tU) {
              let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                gU = arguments.length > 5 ? arguments[5] : void 0;
              const pU = [];
              pU._internalCount = 0;
              for (let nU = 0; nU < 6; nU++) this._partialLoadImg(tU[nU], nU, pU, UU, uU, FU, aU, gU)
            }, bU.b.prototype._partialLoadImg = function(UU, uU, FU, tU, aU, gU) {
              let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                nU = arguments.length > 7 ? arguments[7] : void 0;
              const NU = (0, LU.d)();
              (0, xU.o)(UU, (UU => {
                FU[uU] = UU, FU._internalCount++, tU && tU.removePendingData(NU), 6 === FU._internalCount && gU && gU(aU, FU)
              }), ((UU, uU) => {
                tU && tU.removePendingData(NU), pU && pU(UU, uU)
              }), tU ? tU.offlineProvider : null, nU), tU && tU.addPendingData(NU)
            }, bU.b.prototype.createCubeTextureBase = function(UU, uU, FU, tU) {
              let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                pU = arguments.length > 6 ? arguments[6] : void 0,
                nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                dU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                AU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                oU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                xU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                LU = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                bU = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                qU = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const CU = oU || new WU.b(this, 7);
              CU.isCube = !0, CU.url = UU, CU.generateMipMaps = !tU, CU._lodGenerationScale = dU, CU._lodGenerationOffset = AU, CU._useSRGBBuffer = !!bU && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!tU), CU !== oU && (CU.label = UU.substring(0, 60)), this._doNotHandleContextLost || (CU._extension = nU, CU._files = FU, CU._buffer = qU);
              const vU = UU;
              this._transformTextureUrl && !oU && (UU = this._transformTextureUrl(UU));
              const iU = nU ?? function(UU) {
                  const uU = UU.split("?")[0],
                    FU = uU.lastIndexOf(".");
                  return FU > -1 ? uU.substring(FU).toLowerCase() : ""
                }(UU),
                sU = (0, eU.d)(iU),
                GU = (UU, uU) => {
                  CU.dispose(), gU ? gU(UU, uU) : UU && KU.c.Warn(UU)
                },
                PU = (gU, oU) => {
                  UU === vU ? gU && GU(gU.status + " " + gU.statusText, oU) : (KU.c.Warn(`Failed to load ${UU}, falling back to the ${vU}`), this.createCubeTextureBase(vU, uU, FU, !!tU, aU, GU, pU, nU, NU, dU, AU, CU, xU, LU, bU, qU))
                };
              if (sU) sU.then((tU => {
                const gU = UU => {
                  xU && xU(CU, UU), tU.loadCubeData(UU, CU, NU, aU, ((UU, uU) => {
                    GU(UU, uU)
                  }))
                };
                qU ? gU(qU) : FU && 6 === FU.length ? tU.supportCascades ? this._cascadeLoadFiles(uU, (UU => gU(UU.map((UU => new Uint8Array(UU))))), FU, GU) : GU("Textures type does not support cascades.") : this._loadFile(UU, (UU => gU(new Uint8Array(UU))), void 0, uU ? uU.offlineProvider || null : void 0, !0, PU)
              }));
              else {
                if (!FU || 0 === FU.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(uU, CU, ((UU, uU) => {
                  LU && LU(UU, uU)
                }), FU, GU)
              }
              return this._internalTexturesCache.push(CU), CU
            }), this.name = UU, this.url = UU, this._noMipmap = gU, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = pU.e.Identity(), this.coordinatesMode = NU.h.CUBIC_MODE;
            let fU = null;
            null === aU || Array.isArray(aU) ? (this._noMipmap = gU, this._format = CU, this._createPolynomials = sU, FU = aU, this._loaderOptions = hU, this._useSRGBBuffer = RU, this._lodScale = GU, this._lodOffset = PU) : (FU = aU.extensions ?? null, this._noMipmap = aU.noMipmap ?? !1, nU = aU.files ?? null, fU = aU.buffer ?? null, this._format = aU.format ?? 5, vU = aU.prefiltered ?? !1, iU = aU.forcedExtension ?? null, this._createPolynomials = aU.createPolynomials ?? !1, this._lodScale = aU.lodScale ?? .8, this._lodOffset = aU.lodOffset ?? 0, this._loaderOptions = aU.loaderOptions, this._useSRGBBuffer = aU.useSRGBBuffer, this._sphericalPolynomialTargetSize = aU.sphericalPolynomialTargetSize ?? 0, dU = aU.onLoad ?? null, oU = aU.onError ?? null), (UU || nU) && this.updateURL(UU, iU, dU, vU, oU, FU, this.vY()?.useDelayedTextureLoading, nU, fU)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, uU && (this._forcedExtension = uU);
            const dU = UU.lastIndexOf("."),
              AU = uU || (dU > -1 ? UU.substring(dU).toLowerCase() : ""),
              oU = 0 === AU.indexOf(".dds"),
              WU = 0 === AU.indexOf(".env"),
              KU = 0 === AU.indexOf(".basis");
            if (WU ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = tU, tU && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), nU) this._files = nU;
            else if (KU || WU || oU || gU || (gU = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, gU) {
              for (let uU = 0; uU < gU.length; uU++) this._files.push(UU + gU[uU]);
              this._extensions = gU
            }
            this._buffer = NU, pU ? (this.delayLoadState = 4, this._delayedOnLoad = FU, this._delayedOnError = aU) : this._loadTexture(FU, aU)
          }
          delayLoad(UU) {
            4 === this.delayLoadState && (UU && (this._forcedExtension = UU), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(UU) {
            if (UU.updateFlag === this._textureMatrix.updateFlag) return;
            if (UU.isIdentity() !== this._textureMatrix.isIdentity() && this.vY()?.markAllMaterialsAsDirty(1, (UU => -1 !== UU.getActiveTextures().indexOf(this))), this._textureMatrix = UU, !this.vY()?.useRightHandedSystem) return;
            const uU = pU.m.tL[0],
              FU = pU.m.Quaternion[0],
              tU = pU.m.tL[1];
            this._textureMatrix.decompose(uU, FU, tU), FU.z *= -1, FU.w *= -1, pU.e.ComposeToRef(uU, FU, tU, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.vY()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const FU = this.vY(),
              tU = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const aU = () => {
                this.onLoadObservable.notifyObservers(this), tU && (tU.dispose(), this.vY()?.markAllMaterialsAsDirty(1)), UU && UU()
              },
              pU = (UU, FU) => {
                this._loadingError = !0, this._errorObject = {
                  message: UU,
                  exception: FU
                }, uU && uU(UU, FU), NU.h.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? gU.b.SetImmediate((() => aU())) : this._texture.onLoadedObservable.add((() => aU())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, FU, this._lodScale, this._lodOffset, UU, pU, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, FU, this._files, this._noMipmap, UU, pU, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let uU = 0;
            const FU = this.irradianceTexture,
              tU = oU.b.Clone((() => {
                const FU = new UU(this.url, this.vY() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return uU = FU.uniqueId, FU
              }), this);
            return tU.uniqueId = uU, FU && !this.irradianceTexture && (this.irradianceTexture = FU), tU
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(hU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.I)()], dU = [(0, aU.I)()], CU = [(0, aU.K)("rotationY")], vU = [(0, aU.K)("files")], iU = [(0, aU.K)("forcedExtension")], sU = [(0, aU.K)("extensions")], GU = [(0, aU.u)("textureMatrix")], PU = [(0, aU.u)("textureMatrixRefraction")], (0, tU.j)(UU, null, dU, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: UU => "boundingBoxSize" in UU,
              get: UU => UU.boundingBoxSize
            },
            metadata: gU
          }, null, EU), (0, tU.j)(UU, null, CU, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: UU => "rotationY" in UU,
              set: (UU, uU) => {
                UU.rotationY = uU
              }
            },
            metadata: gU
          }, null, EU), (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: UU => "url" in UU,
              get: UU => UU.url,
              set: (UU, uU) => {
                UU.url = uU
              }
            },
            metadata: gU
          }, yU, cU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: UU => "boundingBoxPosition" in UU,
              get: UU => UU.boundingBoxPosition,
              set: (UU, uU) => {
                UU.boundingBoxPosition = uU
              }
            },
            metadata: gU
          }, zU, JU), (0, tU.j)(null, null, vU, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: UU => "_files" in UU,
              get: UU => UU._files,
              set: (UU, uU) => {
                UU._files = uU
              }
            },
            metadata: gU
          }, SU, ZU), (0, tU.j)(null, null, iU, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: UU => "_forcedExtension" in UU,
              get: UU => UU._forcedExtension,
              set: (UU, uU) => {
                UU._forcedExtension = uU
              }
            },
            metadata: gU
          }, jU, QU), (0, tU.j)(null, null, sU, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: UU => "_extensions" in UU,
              get: UU => UU._extensions,
              set: (UU, uU) => {
                UU._extensions = uU
              }
            },
            metadata: gU
          }, rU, IU), (0, tU.j)(null, null, GU, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: UU => "_textureMatrix" in UU,
              get: UU => UU._textureMatrix,
              set: (UU, uU) => {
                UU._textureMatrix = uU
              }
            },
            metadata: gU
          }, kU, BU), (0, tU.j)(null, null, PU, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: UU => "_textureMatrixRefraction" in UU,
              get: UU => UU._textureMatrixRefraction,
              set: (UU, uU) => {
                UU._textureMatrixRefraction = uU
              }
            },
            metadata: gU
          }, MU, XU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      vU = !1;

    function iU(UU, uU, FU) {
      let tU = "";
      for (const aU of UU) tU += aU;
      return new CU(tU, uU, null, FU, UU)
    }

    function sU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const aU = uU.useDelayedTextureLoading;
      uU.useDelayedTextureLoading = !1;
      const gU = new CU(UU, uU, null, !1, null, null, null, void 0, !0, FU, tU);
      return uU.useDelayedTextureLoading = aU, gU
    }

    function GU(UU, uU, FU) {
      const tU = oU.b.Parse((() => {
        let tU = !1;
        return UU.prefiltered && (tU = UU.prefiltered), new CU(FU + (UU.url ?? UU.name), uU, UU.extensions, !1, UU.files || null, null, null, void 0, tU, UU.forcedExtension)
      }), UU, uU);
      if (UU.boundingBoxPosition && (tU.boundingBoxPosition = pU.p.FromArray(UU.boundingBoxPosition)), UU.boundingBoxSize && (tU.boundingBoxSize = pU.p.FromArray(UU.boundingBoxSize)), UU.animations)
        for (let aU = 0; aU < UU.animations.length; aU++) {
          const uU = UU.animations[aU],
            FU = (0, dU.c)("BABYLON.Animation");
          FU && tU.animations.push(FU.Parse(uU))
        }
      return tU
    }
    vU || (vU = !0, CU.CreateFromImages = iU, CU.CreateFromPrefilteredData = sU, CU.Parse = GU, NU.h._CubeTextureParser = GU, (0, dU.f)("BABYLON.CubeTexture", CU))
  },
  44929: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(42047),
      aU = FU(44262),
      gU = FU(43705),
      pU = FU(43626),
      nU = FU(43616);
    let NU = !1;
    class dU extends aU.h {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          dU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          AU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          oU = arguments.length > 6 ? arguments[6] : void 0;
        const WU = !FU || FU._isScene;
        super(null, WU ? FU : FU?.de, WU ? !tU : FU, oU, dU, void 0, void 0, void 0, void 0, AU), NU || (NU = !0, pU.ThinEngine.prototype.createDynamicTexture = function(UU, uU, FU, tU) {
          const aU = new nU.b(this, 4);
          return aU.baseWidth = UU, aU.baseHeight = uU, FU && (UU = this.needPOTTextures ? (0, gU.c)(UU, this._caps.maxTextureSize) : UU, uU = this.needPOTTextures ? (0, gU.c)(uU, this._caps.maxTextureSize) : uU), aU.width = UU, aU.height = uU, aU.isReady = !1, aU.generateMipMaps = FU, aU.samplingMode = tU, this.updateTextureSamplingMode(tU, aU), this._internalTexturesCache.push(aU), aU
        }, pU.ThinEngine.prototype.updateDynamicTexture = function(UU, uU, FU) {
          let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aU = arguments.length > 4 ? arguments[4] : void 0,
            gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!UU) return;
          const pU = this._gl,
            nU = pU.TEXTURE_2D,
            NU = this._bindTextureDirectly(nU, UU, !0, gU);
          this._unpackFlipY(void 0 === FU ? UU.invertY : FU), tU && pU.pixelStorei(pU.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const dU = this._getWebGLTextureType(UU.type),
            AU = this._getInternalFormat(aU || UU.format),
            oU = this._getRGBABufferInternalSizedFormat(UU.type, AU);
          pU.texImage2D(nU, 0, oU, AU, dU, uU), UU.generateMipMaps && pU.generateMipmap(nU), NU || this._bindTextureDirectly(nU, null), tU && pU.pixelStorei(pU.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), aU && (UU.format = aU), UU._dynamicTextureSource = uU, UU._premulAlpha = tU, UU.invertY = FU || !1, UU.isReady = !0
        }), this.name = UU, this.wrapU = aU.h.CLAMP_ADDRESSMODE, this.wrapV = aU.h.CLAMP_ADDRESSMODE, this._generateMipMaps = tU;
        const KU = this._getEngine();
        if (!KU) return;
        if (uU.getContext) this._canvas = uU, this._ownCanvas = !1, this._texture = KU.createDynamicTexture(this._canvas.width, this._canvas.height, tU, dU);
        else {
          this._canvas = KU.createCanvas(1, 1), this._ownCanvas = !0;
          const UU = uU;
          UU.width || 0 === UU.width ? this._texture = KU.createDynamicTexture(UU.width, UU.height, tU, dU) : this._texture = KU.createDynamicTexture(uU, uU, tU, dU)
        }
        const xU = this.getSize();
        this._canvas.width !== xU.width && (this._canvas.width = xU.width), this._canvas.height !== xU.height && (this._canvas.height = xU.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(UU) {
        this._canvas.width = UU.width, this._canvas.height = UU.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(UU.width, UU.height, this._generateMipMaps, this.samplingMode)
      }
      scale(UU) {
        const uU = this.getSize();
        uU.width *= UU, uU.height *= UU, this._recreate(uU)
      }
      scaleTo(UU, uU) {
        const FU = this.getSize();
        FU.width = UU, FU.height = uU, this._recreate(FU)
      }
      getContext() {
        return this._context
      }
      clear(UU) {
        const uU = this.getSize();
        UU && (this._context.fillStyle = UU), this._context.clearRect(0, 0, uU.width, uU.height)
      }
      update(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === UU || UU, uU, this._format || void 0, void 0, FU)
      }
      drawText(UU, uU, FU, tU, aU, gU, pU) {
        let nU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const NU = this.getSize();
        if (gU && (this._context.fillStyle = gU, this._context.fillRect(0, 0, NU.width, NU.height)), this._context.font = tU, null === uU || void 0 === uU) {
          const FU = this._context.measureText(UU);
          uU = (NU.width - FU.width) / 2
        }
        if (null === FU || void 0 === FU) {
          const UU = parseInt(tU.replace(/\D/g, ""));
          FU = NU.height / 2 + UU / 3.65
        }
        this._context.fillStyle = aU || "", this._context.fillText(UU, uU, FU), nU && this.update(pU)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const UU = this.vY();
        if (!UU) return this;
        const uU = this.getSize(),
          FU = new dU(this.name, uU, UU, this._generateMipMaps);
        return FU.hasAlpha = this.hasAlpha, FU.level = this.level, FU.wrapU = this.wrapU, FU.wrapV = this.wrapV, FU
      }
      serialize() {
        const UU = this.vY();
        UU && !UU.isReady() && tU.c.Warn("The scene must be ready before serializing the dynamic texture");
        const uU = super.serialize();
        return dU._IsCanvasElement(this._canvas) && (uU.base64String = this._canvas.toDataURL()), uU.invertY = this._invertY, uU.samplingMode = this.samplingMode, uU
      }
      static _IsCanvasElement(UU) {
        return void 0 !== UU.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44903: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(44262);
    class aU extends tU.h {
      get depth() {
        return this._depth
      }
      constructor(UU, uU, FU, aU, gU, pU) {
        let nU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          dU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : tU.h.TRILINEAR_SAMPLINGMODE,
          AU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          oU = arguments.length > 10 ? arguments[10] : void 0,
          WU = arguments.length > 11 ? arguments[11] : void 0;
        super(null, pU, !nU, NU), this.format = gU, this._texture = pU.uL().createRawTexture2DArray(UU, uU, FU, aU, gU, nU, NU, dU, null, AU, oU ?? 0, WU), this._depth = aU, this.is2DArray = !0
      }
      update(UU) {
        this.updateMipLevel(UU, 0)
      }
      updateMipLevel(UU, uU) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, UU, this._texture.format, this._texture.invertY, null, this._texture.type, uU)
      }
      static CreateRGBATexture(UU, uU, FU, tU, gU) {
        return new aU(UU, uU, FU, tU, 5, gU, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44897: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.e
    });
    var tU = FU(44129);
    (0, tU.g)()
  },
  43845: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.g
    });
    var tU = FU(43850);
    (0, tU.e)()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);