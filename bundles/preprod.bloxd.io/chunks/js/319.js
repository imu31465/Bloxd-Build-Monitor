export const id = 319;
export const ids = [319];
export const modules = {
  43881: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      c: () => gI
    });
    var WI = sI(41907),
      QI = sI(43645),
      TI = sI(43853),
      eI = {};
    class gI {
      constructor(II) {
        this.attachedToElement = !1, this.attached = {}, this.camera = II, this.checkInputs = () => {}
      }
      add(II) {
        const RI = II.getSimpleName();
        this.attached[RI] ? WI.c.Warn("camera input of type " + RI + " already exists on camera") : (this.attached[RI] = II, II.camera = this.camera, II.checkInputs && (this.checkInputs = this._addCheckInputs(II.checkInputs.bind(II))), this.attachedToElement && II.attachControl(this.noPreventDefault))
      }
      remove(II) {
        for (const RI in this.attached) {
          const sI = this.attached[RI];
          if (sI === II) return sI.detachControl(), sI.camera = null, delete this.attached[RI], void this.rebuildInputCheck()
        }
      }
      removeByType(II) {
        for (const RI in this.attached) {
          const sI = this.attached[RI];
          sI.getClassName() === II && (sI.detachControl(), sI.camera = null, delete this.attached[RI], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(II) {
        const RI = this.checkInputs;
        return () => {
          RI(), II()
        }
      }
      attachInput(II) {
        this.attachedToElement && II.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          II = !TI.d.ForceAttachControlToAlwaysPreventDefault && II, this.attachedToElement = !0, this.noPreventDefault = II;
          for (const RI in this.attached) this.attached[RI].attachControl(II)
        }
      }
      detachElement() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RI in this.attached) this.attached[RI].detachControl(), II && (this.attached[RI].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const II in this.attached) {
          const RI = this.attached[II];
          RI.checkInputs && (this.checkInputs = this._addCheckInputs(RI.checkInputs.bind(RI)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(II) {
        const RI = {};
        for (const sI in this.attached) {
          const II = this.attached[sI],
            WI = QI.c.Serialize(II);
          RI[II.getClassName()] = WI
        }
        II.inputsmgr = RI
      }
      parse(II) {
        const RI = II.inputsmgr;
        if (RI) {
          this.clear();
          for (const II in RI) {
            const sI = eI[II];
            if (sI) {
              const WI = RI[II],
                TI = QI.c.Parse((() => new sI), WI, null);
              this.add(TI)
            }
          }
        } else
          for (const sI in this.attached) {
            const RI = eI[this.attached[sI].getClassName()];
            if (RI) {
              const WI = QI.c.Parse((() => new RI), II, null);
              this.remove(this.attached[sI]), this.add(WI)
            }
          }
      }
    }
  },
  44746: (II, RI, sI) => {
    sI.d(RI, {
      d: () => kI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43521),
      eI = sI(40244),
      gI = sI(43621),
      MI = sI(44123),
      OI = sI(40277),
      lI = sI(40266),
      AI = sI(43645),
      cI = sI(43459),
      zI = sI(41907),
      JI = sI(43673),
      qI = sI(41089),
      XI = sI(43703);
    var wI = sI(43527);
    let EI = !1;
    let kI = (() => {
        var II;
        let RI, sI, OI, kI, bI, xI, SI, HI, pI, vI = gI.b,
          KI = [],
          rI = [],
          dI = [],
          jI = [],
          nI = [],
          ZI = [],
          LI = [],
          CI = [],
          FI = [],
          iI = [],
          mI = [],
          VI = [],
          DI = [],
          BI = [],
          tI = [];
        return II = class extends vI {
          set boundingBoxSize(II) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(II)) return;
            this._boundingBoxSize = II;
            const RI = this.rU();
            RI && RI.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(II) {
            this._rotationY = II, this.setReflectionTextureMatrix(eI.c.RotationY(this._rotationY))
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
          constructor(II, RI) {
            let sI, QI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              TI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              OI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              AI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              kI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              bI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              xI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              SI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              HI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              pI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              vI = arguments.length > 13 ? arguments[13] : void 0,
              fI = arguments.length > 14 ? arguments[14] : void 0;
            super(RI), this._delayedOnLoad = (0, WI.l)(this, KI), this.onLoadObservable = new lI.d, this.url = (0, WI.l)(this, rI, void 0), this.boundingBoxPosition = ((0, WI.l)(this, dI), (0, WI.l)(this, jI, eI.n.Zero())), this._boundingBoxSize = (0, WI.l)(this, nI), this._rotationY = 0, this._files = (0, WI.l)(this, ZI, null), this._forcedExtension = ((0, WI.l)(this, LI), (0, WI.l)(this, CI, null)), this._extensions = ((0, WI.l)(this, FI), (0, WI.l)(this, iI, null)), this._textureMatrix = ((0, WI.l)(this, mI), (0, WI.l)(this, VI, void 0)), this._textureMatrixRefraction = ((0, WI.l)(this, DI), (0, WI.l)(this, BI, new eI.c)), this._format = (0, WI.l)(this, tI), this._buffer = null, EI || (EI = !0, wI.e.prototype._partialLoadFile = function(II, RI, sI, WI) {
              let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(II, (II => {
                sI[RI] = II, sI._internalCount++, 6 === sI._internalCount && WI(sI)
              }), void 0, void 0, !0, ((II, RI) => {
                QI && II && QI(II.status + " " + II.statusText, RI)
              }))
            }, wI.e.prototype._cascadeLoadFiles = function(II, RI, sI) {
              let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const QI = [];
              QI._internalCount = 0;
              for (let TI = 0; TI < 6; TI++) this._partialLoadFile(sI[TI], TI, QI, RI, WI)
            }, wI.e.prototype._cascadeLoadImgs = function(II, RI, sI, WI) {
              let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                TI = arguments.length > 5 ? arguments[5] : void 0;
              const eI = [];
              eI._internalCount = 0;
              for (let gI = 0; gI < 6; gI++) this._partialLoadImg(WI[gI], gI, eI, II, RI, sI, QI, TI)
            }, wI.e.prototype._partialLoadImg = function(II, RI, sI, WI, QI, TI) {
              let eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                gI = arguments.length > 7 ? arguments[7] : void 0;
              const MI = (0, qI.e)();
              (0, JI.l)(II, (II => {
                sI[RI] = II, sI._internalCount++, WI && WI.removePendingData(MI), 6 === sI._internalCount && TI && TI(QI, sI)
              }), ((II, RI) => {
                WI && WI.removePendingData(MI), eI && eI(II, RI)
              }), WI ? WI.offlineProvider : null, gI), WI && WI.addPendingData(MI)
            }, wI.e.prototype.createCubeTextureBase = function(II, RI, sI, WI) {
              let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                eI = arguments.length > 6 ? arguments[6] : void 0,
                gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                OI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                lI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                AI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                JI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                qI = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                wI = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                EI = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const kI = AI || new cI.c(this, 7);
              kI.isCube = !0, kI.url = II, kI.generateMipMaps = !WI, kI._lodGenerationScale = OI, kI._lodGenerationOffset = lI, kI._useSRGBBuffer = !!wI && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!WI), kI !== AI && (kI.label = II.substring(0, 60)), this._doNotHandleContextLost || (kI._extension = gI, kI._files = sI, kI._buffer = EI);
              const bI = II;
              this._transformTextureUrl && !AI && (II = this._transformTextureUrl(II));
              const xI = gI ?? function(II) {
                  const RI = II.split("?")[0],
                    sI = RI.lastIndexOf(".");
                  return sI > -1 ? RI.substring(sI).toLowerCase() : ""
                }(II),
                SI = (0, XI.b)(xI),
                HI = (II, RI) => {
                  kI.dispose(), TI ? TI(II, RI) : II && zI.c.Warn(II)
                },
                pI = (TI, AI) => {
                  II === bI ? TI && HI(TI.status + " " + TI.statusText, AI) : (zI.c.Warn(`Failed to load ${II}, falling back to the ${bI}`), this.createCubeTextureBase(bI, RI, sI, !!WI, QI, HI, eI, gI, MI, OI, lI, kI, JI, qI, wI, EI))
                };
              if (SI) SI.then((WI => {
                const TI = II => {
                  JI && JI(kI, II), WI.loadCubeData(II, kI, MI, QI, ((II, RI) => {
                    HI(II, RI)
                  }))
                };
                EI ? TI(EI) : sI && 6 === sI.length ? WI.supportCascades ? this._cascadeLoadFiles(RI, (II => TI(II.map((II => new Uint8Array(II))))), sI, HI) : HI("Textures type does not support cascades.") : this._loadFile(II, (II => TI(new Uint8Array(II))), void 0, RI ? RI.offlineProvider || null : void 0, !0, pI)
              }));
              else {
                if (!sI || 0 === sI.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(RI, kI, ((II, RI) => {
                  qI && qI(II, RI)
                }), sI, HI)
              }
              return this._internalTexturesCache.push(kI), kI
            }), this.name = II, this.url = II, this._noMipmap = TI, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = eI.c.Identity(), this.coordinatesMode = MI.d.CUBIC_MODE;
            let YI = null;
            null === QI || Array.isArray(QI) ? (this._noMipmap = TI, this._format = kI, this._createPolynomials = SI, sI = QI, this._loaderOptions = vI, this._useSRGBBuffer = fI, this._lodScale = HI, this._lodOffset = pI) : (sI = QI.extensions ?? null, this._noMipmap = QI.noMipmap ?? !1, gI = QI.files ?? null, YI = QI.buffer ?? null, this._format = QI.format ?? 5, bI = QI.prefiltered ?? !1, xI = QI.forcedExtension ?? null, this._createPolynomials = QI.createPolynomials ?? !1, this._lodScale = QI.lodScale ?? .8, this._lodOffset = QI.lodOffset ?? 0, this._loaderOptions = QI.loaderOptions, this._useSRGBBuffer = QI.useSRGBBuffer, this._sphericalPolynomialTargetSize = QI.sphericalPolynomialTargetSize ?? 0, OI = QI.onLoad ?? null, AI = QI.onError ?? null), (II || gI) && this.updateURL(II, xI, OI, bI, AI, sI, this.rU()?.useDelayedTextureLoading, gI, YI)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, RI && (this._forcedExtension = RI);
            const OI = II.lastIndexOf("."),
              lI = RI || (OI > -1 ? II.substring(OI).toLowerCase() : ""),
              AI = 0 === lI.indexOf(".dds"),
              cI = 0 === lI.indexOf(".env"),
              zI = 0 === lI.indexOf(".basis");
            if (cI ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = WI, WI && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), gI) this._files = gI;
            else if (zI || cI || AI || TI || (TI = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, TI) {
              for (let RI = 0; RI < TI.length; RI++) this._files.push(II + TI[RI]);
              this._extensions = TI
            }
            this._buffer = MI, eI ? (this.delayLoadState = 4, this._delayedOnLoad = sI, this._delayedOnError = QI) : this._loadTexture(sI, QI)
          }
          delayLoad(II) {
            4 === this.delayLoadState && (II && (this._forcedExtension = II), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(II) {
            if (II.updateFlag === this._textureMatrix.updateFlag) return;
            if (II.isIdentity() !== this._textureMatrix.isIdentity() && this.rU()?.markAllMaterialsAsDirty(1, (II => -1 !== II.getActiveTextures().indexOf(this))), this._textureMatrix = II, !this.rU()?.useRightHandedSystem) return;
            const RI = eI.i.VJ[0],
              sI = eI.i.Quaternion[0],
              WI = eI.i.VJ[1];
            this._textureMatrix.decompose(RI, sI, WI), sI.z *= -1, sI.w *= -1, eI.c.ComposeToRef(RI, sI, WI, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.rU()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const sI = this.rU(),
              WI = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const QI = () => {
                this.onLoadObservable.notifyObservers(this), WI && (WI.dispose(), this.rU()?.markAllMaterialsAsDirty(1)), II && II()
              },
              eI = (II, sI) => {
                this._loadingError = !0, this._errorObject = {
                  message: II,
                  exception: sI
                }, RI && RI(II, sI), MI.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? TI.d.SetImmediate((() => QI())) : this._texture.onLoadedObservable.add((() => QI())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, sI, this._lodScale, this._lodOffset, II, eI, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, sI, this._files, this._noMipmap, II, eI, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let RI = 0;
            const sI = this.irradianceTexture,
              WI = AI.c.Clone((() => {
                const sI = new II(this.url, this.rU() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return RI = sI.uniqueId, sI
              }), this);
            return WI.uniqueId = RI, sI && !this.irradianceTexture && (this.irradianceTexture = sI), WI
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(vI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.z)()], OI = [(0, QI.z)()], kI = [(0, QI.D)("rotationY")], bI = [(0, QI.D)("files")], xI = [(0, QI.D)("forcedExtension")], SI = [(0, QI.D)("extensions")], HI = [(0, QI.n)("textureMatrix")], pI = [(0, QI.n)("textureMatrixRefraction")], (0, WI.k)(II, null, OI, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: II => "boundingBoxSize" in II,
              get: II => II.boundingBoxSize
            },
            metadata: TI
          }, null, KI), (0, WI.k)(II, null, kI, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: II => "rotationY" in II,
              set: (II, RI) => {
                II.rotationY = RI
              }
            },
            metadata: TI
          }, null, KI), (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: II => "url" in II,
              get: II => II.url,
              set: (II, RI) => {
                II.url = RI
              }
            },
            metadata: TI
          }, rI, dI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: II => "boundingBoxPosition" in II,
              get: II => II.boundingBoxPosition,
              set: (II, RI) => {
                II.boundingBoxPosition = RI
              }
            },
            metadata: TI
          }, jI, nI), (0, WI.k)(null, null, bI, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: II => "_files" in II,
              get: II => II._files,
              set: (II, RI) => {
                II._files = RI
              }
            },
            metadata: TI
          }, ZI, LI), (0, WI.k)(null, null, xI, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: II => "_forcedExtension" in II,
              get: II => II._forcedExtension,
              set: (II, RI) => {
                II._forcedExtension = RI
              }
            },
            metadata: TI
          }, CI, FI), (0, WI.k)(null, null, SI, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: II => "_extensions" in II,
              get: II => II._extensions,
              set: (II, RI) => {
                II._extensions = RI
              }
            },
            metadata: TI
          }, iI, mI), (0, WI.k)(null, null, HI, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: II => "_textureMatrix" in II,
              get: II => II._textureMatrix,
              set: (II, RI) => {
                II._textureMatrix = RI
              }
            },
            metadata: TI
          }, VI, DI), (0, WI.k)(null, null, pI, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: II => "_textureMatrixRefraction" in II,
              get: II => II._textureMatrixRefraction,
              set: (II, RI) => {
                II._textureMatrixRefraction = RI
              }
            },
            metadata: TI
          }, BI, tI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      bI = !1;

    function xI(II, RI, sI) {
      let WI = "";
      for (const QI of II) WI += QI;
      return new kI(WI, RI, null, sI, II)
    }

    function SI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const QI = RI.useDelayedTextureLoading;
      RI.useDelayedTextureLoading = !1;
      const TI = new kI(II, RI, null, !1, null, null, null, void 0, !0, sI, WI);
      return RI.useDelayedTextureLoading = QI, TI
    }

    function HI(II, RI, sI) {
      const WI = AI.c.Parse((() => {
        let WI = !1;
        return II.prefiltered && (WI = II.prefiltered), new kI(sI + (II.url ?? II.name), RI, II.extensions, !1, II.files || null, null, null, void 0, WI, II.forcedExtension)
      }), II, RI);
      if (II.boundingBoxPosition && (WI.boundingBoxPosition = eI.n.FromArray(II.boundingBoxPosition)), II.boundingBoxSize && (WI.boundingBoxSize = eI.n.FromArray(II.boundingBoxSize)), II.animations)
        for (let QI = 0; QI < II.animations.length; QI++) {
          const RI = II.animations[QI],
            sI = (0, OI.c)("BABYLON.Animation");
          sI && WI.animations.push(sI.Parse(RI))
        }
      return WI
    }
    bI || (bI = !0, kI.CreateFromImages = xI, kI.CreateFromPrefilteredData = SI, kI.Parse = HI, MI.d._CubeTextureParser = HI, (0, OI.e)("BABYLON.CubeTexture", kI))
  },
  44792: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(41907),
      QI = sI(44123),
      TI = sI(43554),
      eI = sI(43469),
      gI = sI(43459);
    let MI = !1;
    class OI extends QI.d {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          OI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          lI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          AI = arguments.length > 6 ? arguments[6] : void 0;
        const cI = !sI || sI._isScene;
        super(null, cI ? sI : sI?.Uq, cI ? !WI : sI, AI, OI, void 0, void 0, void 0, void 0, lI), MI || (MI = !0, eI.ThinEngine.prototype.createDynamicTexture = function(II, RI, sI, WI) {
          const QI = new gI.c(this, 4);
          return QI.baseWidth = II, QI.baseHeight = RI, sI && (II = this.needPOTTextures ? (0, TI.c)(II, this._caps.maxTextureSize) : II, RI = this.needPOTTextures ? (0, TI.c)(RI, this._caps.maxTextureSize) : RI), QI.width = II, QI.height = RI, QI.isReady = !1, QI.generateMipMaps = sI, QI.samplingMode = WI, this.updateTextureSamplingMode(WI, QI), this._internalTexturesCache.push(QI), QI
        }, eI.ThinEngine.prototype.updateDynamicTexture = function(II, RI, sI) {
          let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            QI = arguments.length > 4 ? arguments[4] : void 0,
            TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!II) return;
          const eI = this._gl,
            gI = eI.TEXTURE_2D,
            MI = this._bindTextureDirectly(gI, II, !0, TI);
          this._unpackFlipY(void 0 === sI ? II.invertY : sI), WI && eI.pixelStorei(eI.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const OI = this._getWebGLTextureType(II.type),
            lI = this._getInternalFormat(QI || II.format),
            AI = this._getRGBABufferInternalSizedFormat(II.type, lI);
          eI.texImage2D(gI, 0, AI, lI, OI, RI), II.generateMipMaps && eI.generateMipmap(gI), MI || this._bindTextureDirectly(gI, null), WI && eI.pixelStorei(eI.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), QI && (II.format = QI), II._dynamicTextureSource = RI, II._premulAlpha = WI, II.invertY = sI || !1, II.isReady = !0
        }), this.name = II, this.wrapU = QI.d.CLAMP_ADDRESSMODE, this.wrapV = QI.d.CLAMP_ADDRESSMODE, this._generateMipMaps = WI;
        const zI = this._getEngine();
        if (!zI) return;
        if (RI.getContext) this._canvas = RI, this._ownCanvas = !1, this._texture = zI.createDynamicTexture(this._canvas.width, this._canvas.height, WI, OI);
        else {
          this._canvas = zI.createCanvas(1, 1), this._ownCanvas = !0;
          const II = RI;
          II.width || 0 === II.width ? this._texture = zI.createDynamicTexture(II.width, II.height, WI, OI) : this._texture = zI.createDynamicTexture(RI, RI, WI, OI)
        }
        const JI = this.getSize();
        this._canvas.width !== JI.width && (this._canvas.width = JI.width), this._canvas.height !== JI.height && (this._canvas.height = JI.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(II) {
        this._canvas.width = II.width, this._canvas.height = II.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(II.width, II.height, this._generateMipMaps, this.samplingMode)
      }
      scale(II) {
        const RI = this.getSize();
        RI.width *= II, RI.height *= II, this._recreate(RI)
      }
      scaleTo(II, RI) {
        const sI = this.getSize();
        sI.width = II, sI.height = RI, this._recreate(sI)
      }
      getContext() {
        return this._context
      }
      clear(II) {
        const RI = this.getSize();
        II && (this._context.fillStyle = II), this._context.clearRect(0, 0, RI.width, RI.height)
      }
      update(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === II || II, RI, this._format || void 0, void 0, sI)
      }
      drawText(II, RI, sI, WI, QI, TI, eI) {
        let gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const MI = this.getSize();
        if (TI && (this._context.fillStyle = TI, this._context.fillRect(0, 0, MI.width, MI.height)), this._context.font = WI, null === RI || void 0 === RI) {
          const sI = this._context.measureText(II);
          RI = (MI.width - sI.width) / 2
        }
        if (null === sI || void 0 === sI) {
          const II = parseInt(WI.replace(/\D/g, ""));
          sI = MI.height / 2 + II / 3.65
        }
        this._context.fillStyle = QI || "", this._context.fillText(II, RI, sI), gI && this.update(eI)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const II = this.rU();
        if (!II) return this;
        const RI = this.getSize(),
          sI = new OI(this.name, RI, II, this._generateMipMaps);
        return sI.hasAlpha = this.hasAlpha, sI.level = this.level, sI.wrapU = this.wrapU, sI.wrapV = this.wrapV, sI
      }
      serialize() {
        const II = this.rU();
        II && !II.isReady() && WI.c.Warn("The scene must be ready before serializing the dynamic texture");
        const RI = super.serialize();
        return OI._IsCanvasElement(this._canvas) && (RI.base64String = this._canvas.toDataURL()), RI.invertY = this._invertY, RI.samplingMode = this.samplingMode, RI
      }
      static _IsCanvasElement(II) {
        return void 0 !== II.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44766: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(44123);
    class QI extends WI.d {
      get depth() {
        return this._depth
      }
      constructor(II, RI, sI, QI, TI, eI) {
        let gI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          OI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : WI.d.TRILINEAR_SAMPLINGMODE,
          lI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          AI = arguments.length > 10 ? arguments[10] : void 0,
          cI = arguments.length > 11 ? arguments[11] : void 0;
        super(null, eI, !gI, MI), this.format = TI, this._texture = eI.iJ().createRawTexture2DArray(II, RI, sI, QI, TI, gI, MI, OI, null, lI, AI ?? 0, cI), this._depth = QI, this.is2DArray = !0
      }
      update(II) {
        this.updateMipLevel(II, 0)
      }
      updateMipLevel(II, RI) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, II, this._texture.format, this._texture.invertY, null, this._texture.type, RI)
      }
      static CreateRGBATexture(II, RI, sI, WI, TI) {
        return new QI(II, RI, sI, WI, 5, TI, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44759: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.c
    });
    var WI = sI(44016);
    (0, WI.e)()
  },
  43707: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.g
    });
    var WI = sI(43714);
    (0, WI.d)()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);