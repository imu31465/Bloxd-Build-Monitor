export const id = 293;
export const ids = [293];
export const modules = {
  42208: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => oX
    });
    var fX = CX(40278),
      aX = CX(41994),
      nX = CX(42181),
      AX = {};
    class oX {
      constructor(XX) {
        this.attachedToElement = !1, this.attached = {}, this.camera = XX, this.checkInputs = () => {}
      }
      add(XX) {
        const RX = XX.getSimpleName();
        this.attached[RX] ? fX.e.Warn("camera input of type " + RX + " already exists on camera") : (this.attached[RX] = XX, XX.camera = this.camera, XX.checkInputs && (this.checkInputs = this._addCheckInputs(XX.checkInputs.bind(XX))), this.attachedToElement && XX.attachControl(this.noPreventDefault))
      }
      remove(XX) {
        for (const RX in this.attached) {
          const CX = this.attached[RX];
          if (CX === XX) return CX.detachControl(), CX.camera = null, delete this.attached[RX], void this.rebuildInputCheck()
        }
      }
      removeByType(XX) {
        for (const RX in this.attached) {
          const CX = this.attached[RX];
          CX.getClassName() === XX && (CX.detachControl(), CX.camera = null, delete this.attached[RX], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(XX) {
        const RX = this.checkInputs;
        return () => {
          RX(), XX()
        }
      }
      attachInput(XX) {
        this.attachedToElement && XX.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          XX = !nX.c.ForceAttachControlToAlwaysPreventDefault && XX, this.attachedToElement = !0, this.noPreventDefault = XX;
          for (const RX in this.attached) this.attached[RX].attachControl(XX)
        }
      }
      detachElement() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RX in this.attached) this.attached[RX].detachControl(), XX && (this.attached[RX].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const XX in this.attached) {
          const RX = this.attached[XX];
          RX.checkInputs && (this.checkInputs = this._addCheckInputs(RX.checkInputs.bind(RX)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(XX) {
        const RX = {};
        for (const CX in this.attached) {
          const XX = this.attached[CX],
            fX = aX.d.Serialize(XX);
          RX[XX.getClassName()] = fX
        }
        XX.inputsmgr = RX
      }
      parse(XX) {
        const RX = XX.inputsmgr;
        if (RX) {
          this.clear();
          for (const XX in RX) {
            const CX = AX[XX];
            if (CX) {
              const fX = RX[XX],
                nX = aX.d.Parse((() => new CX), fX, null);
              this.add(nX)
            }
          }
        } else
          for (const CX in this.attached) {
            const RX = AX[this.attached[CX].getClassName()];
            if (RX) {
              const fX = aX.d.Parse((() => new RX), XX, null);
              this.remove(this.attached[CX]), this.add(fX)
            }
          }
      }
    }
  },
  43152: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => TX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(41873),
      AX = CX(38547),
      oX = CX(41962),
      iX = CX(42447),
      LX = CX(38593),
      cX = CX(38580),
      dX = CX(41994),
      hX = CX(41806),
      PX = CX(40278),
      GX = CX(42016),
      NX = CX(39424),
      eX = CX(42054);
    var bX = CX(41880);
    let QX = !1;
    let TX = (() => {
        var XX;
        let RX, CX, LX, TX, uX, jX, SX, zX, WX, ZX = oX.c,
          JX = [],
          pX = [],
          BX = [],
          VX = [],
          MX = [],
          UX = [],
          FX = [],
          xX = [],
          yX = [],
          kX = [],
          mX = [],
          vX = [],
          KX = [],
          qX = [],
          lX = [];
        return XX = class extends ZX {
          set boundingBoxSize(XX) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(XX)) return;
            this._boundingBoxSize = XX;
            const RX = this.Bx();
            RX && RX.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(XX) {
            this._rotationY = XX, this.setReflectionTextureMatrix(AX.b.RotationY(this._rotationY))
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
          constructor(XX, RX) {
            let CX, aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              nX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              LX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              dX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              TX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              uX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              jX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              SX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              zX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              WX = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ZX = arguments.length > 13 ? arguments[13] : void 0,
              YX = arguments.length > 14 ? arguments[14] : void 0;
            super(RX), this._delayedOnLoad = (0, fX.k)(this, JX), this.onLoadObservable = new cX.d, this.url = (0, fX.k)(this, pX, void 0), this.boundingBoxPosition = ((0, fX.k)(this, BX), (0, fX.k)(this, VX, AX.r.Zero())), this._boundingBoxSize = (0, fX.k)(this, MX), this._rotationY = 0, this._files = (0, fX.k)(this, UX, null), this._forcedExtension = ((0, fX.k)(this, FX), (0, fX.k)(this, xX, null)), this._extensions = ((0, fX.k)(this, yX), (0, fX.k)(this, kX, null)), this._textureMatrix = ((0, fX.k)(this, mX), (0, fX.k)(this, vX, void 0)), this._textureMatrixRefraction = ((0, fX.k)(this, KX), (0, fX.k)(this, qX, new AX.b)), this._format = (0, fX.k)(this, lX), this._buffer = null, QX || (QX = !0, bX.e.prototype._partialLoadFile = function(XX, RX, CX, fX) {
              let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(XX, (XX => {
                CX[RX] = XX, CX._internalCount++, 6 === CX._internalCount && fX(CX)
              }), void 0, void 0, !0, ((XX, RX) => {
                aX && XX && aX(XX.status + " " + XX.statusText, RX)
              }))
            }, bX.e.prototype._cascadeLoadFiles = function(XX, RX, CX) {
              let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const aX = [];
              aX._internalCount = 0;
              for (let nX = 0; nX < 6; nX++) this._partialLoadFile(CX[nX], nX, aX, RX, fX)
            }, bX.e.prototype._cascadeLoadImgs = function(XX, RX, CX, fX) {
              let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                nX = arguments.length > 5 ? arguments[5] : void 0;
              const AX = [];
              AX._internalCount = 0;
              for (let oX = 0; oX < 6; oX++) this._partialLoadImg(fX[oX], oX, AX, XX, RX, CX, aX, nX)
            }, bX.e.prototype._partialLoadImg = function(XX, RX, CX, fX, aX, nX) {
              let AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                oX = arguments.length > 7 ? arguments[7] : void 0;
              const iX = (0, NX.e)();
              (0, GX.r)(XX, (XX => {
                CX[RX] = XX, CX._internalCount++, fX && fX.removePendingData(iX), 6 === CX._internalCount && nX && nX(aX, CX)
              }), ((XX, RX) => {
                fX && fX.removePendingData(iX), AX && AX(XX, RX)
              }), fX ? fX.offlineProvider : null, oX), fX && fX.addPendingData(iX)
            }, bX.e.prototype.createCubeTextureBase = function(XX, RX, CX, fX) {
              let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                AX = arguments.length > 6 ? arguments[6] : void 0,
                oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                LX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                cX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                dX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                GX = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                NX = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                bX = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                QX = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const TX = dX || new hX.b(this, 7);
              TX.isCube = !0, TX.url = XX, TX.generateMipMaps = !fX, TX._lodGenerationScale = LX, TX._lodGenerationOffset = cX, TX._useSRGBBuffer = !!bX && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!fX), TX !== dX && (TX.label = XX.substring(0, 60)), this._doNotHandleContextLost || (TX._extension = oX, TX._files = CX, TX._buffer = QX);
              const uX = XX;
              this._transformTextureUrl && !dX && (XX = this._transformTextureUrl(XX));
              const jX = oX ?? function(XX) {
                  const RX = XX.split("?")[0],
                    CX = RX.lastIndexOf(".");
                  return CX > -1 ? RX.substring(CX).toLowerCase() : ""
                }(XX),
                SX = (0, eX.b)(jX),
                zX = (XX, RX) => {
                  TX.dispose(), nX ? nX(XX, RX) : XX && PX.e.Warn(XX)
                },
                WX = (nX, dX) => {
                  XX === uX ? nX && zX(nX.status + " " + nX.statusText, dX) : (PX.e.Warn(`Failed to load ${XX}, falling back to the ${uX}`), this.createCubeTextureBase(uX, RX, CX, !!fX, aX, zX, AX, oX, iX, LX, cX, TX, GX, NX, bX, QX))
                };
              if (SX) SX.then((fX => {
                const nX = XX => {
                  GX && GX(TX, XX), fX.loadCubeData(XX, TX, iX, aX, ((XX, RX) => {
                    zX(XX, RX)
                  }))
                };
                QX ? nX(QX) : CX && 6 === CX.length ? fX.supportCascades ? this._cascadeLoadFiles(RX, (XX => nX(XX.map((XX => new Uint8Array(XX))))), CX, zX) : zX("Textures type does not support cascades.") : this._loadFile(XX, (XX => nX(new Uint8Array(XX))), void 0, RX ? RX.offlineProvider || null : void 0, !0, WX)
              }));
              else {
                if (!CX || 0 === CX.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(RX, TX, ((XX, RX) => {
                  NX && NX(XX, RX)
                }), CX, zX)
              }
              return this._internalTexturesCache.push(TX), TX
            }), this.name = XX, this.url = XX, this._noMipmap = nX, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = AX.b.Identity(), this.coordinatesMode = iX.e.CUBIC_MODE;
            let DX = null;
            null === aX || Array.isArray(aX) ? (this._noMipmap = nX, this._format = TX, this._createPolynomials = SX, CX = aX, this._loaderOptions = ZX, this._useSRGBBuffer = YX, this._lodScale = zX, this._lodOffset = WX) : (CX = aX.extensions ?? null, this._noMipmap = aX.noMipmap ?? !1, oX = aX.files ?? null, DX = aX.buffer ?? null, this._format = aX.format ?? 5, uX = aX.prefiltered ?? !1, jX = aX.forcedExtension ?? null, this._createPolynomials = aX.createPolynomials ?? !1, this._lodScale = aX.lodScale ?? .8, this._lodOffset = aX.lodOffset ?? 0, this._loaderOptions = aX.loaderOptions, this._useSRGBBuffer = aX.useSRGBBuffer, this._sphericalPolynomialTargetSize = aX.sphericalPolynomialTargetSize ?? 0, LX = aX.onLoad ?? null, dX = aX.onError ?? null), (XX || oX) && this.updateURL(XX, jX, LX, uX, dX, CX, this.Bx()?.useDelayedTextureLoading, oX, DX)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = XX), this.url = XX, RX && (this._forcedExtension = RX);
            const LX = XX.lastIndexOf("."),
              cX = RX || (LX > -1 ? XX.substring(LX).toLowerCase() : ""),
              dX = 0 === cX.indexOf(".dds"),
              hX = 0 === cX.indexOf(".env"),
              PX = 0 === cX.indexOf(".basis");
            if (hX ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = fX, fX && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), oX) this._files = oX;
            else if (PX || hX || dX || nX || (nX = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, nX) {
              for (let RX = 0; RX < nX.length; RX++) this._files.push(XX + nX[RX]);
              this._extensions = nX
            }
            this._buffer = iX, AX ? (this.delayLoadState = 4, this._delayedOnLoad = CX, this._delayedOnError = aX) : this._loadTexture(CX, aX)
          }
          delayLoad(XX) {
            4 === this.delayLoadState && (XX && (this._forcedExtension = XX), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(XX) {
            if (XX.updateFlag === this._textureMatrix.updateFlag) return;
            if (XX.isIdentity() !== this._textureMatrix.isIdentity() && this.Bx()?.markAllMaterialsAsDirty(1, (XX => -1 !== XX.getActiveTextures().indexOf(this))), this._textureMatrix = XX, !this.Bx()?.useRightHandedSystem) return;
            const RX = AX.m.tG[0],
              CX = AX.m.Quaternion[0],
              fX = AX.m.tG[1];
            this._textureMatrix.decompose(RX, CX, fX), CX.z *= -1, CX.w *= -1, AX.b.ComposeToRef(RX, CX, fX, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.Bx()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const CX = this.Bx(),
              fX = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const aX = () => {
                this.onLoadObservable.notifyObservers(this), fX && (fX.dispose(), this.Bx()?.markAllMaterialsAsDirty(1)), XX && XX()
              },
              AX = (XX, CX) => {
                this._loadingError = !0, this._errorObject = {
                  message: XX,
                  exception: CX
                }, RX && RX(XX, CX), iX.e.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? nX.c.SetImmediate((() => aX())) : this._texture.onLoadedObservable.add((() => aX())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, CX, this._lodScale, this._lodOffset, XX, AX, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, CX, this._files, this._noMipmap, XX, AX, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let RX = 0;
            const CX = this.irradianceTexture,
              fX = dX.d.Clone((() => {
                const CX = new XX(this.url, this.Bx() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return RX = CX.uniqueId, CX
              }), this);
            return fX.uniqueId = RX, CX && !this.irradianceTexture && (this.irradianceTexture = CX), fX
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.G)()], LX = [(0, aX.G)()], TX = [(0, aX.H)("rotationY")], uX = [(0, aX.H)("files")], jX = [(0, aX.H)("forcedExtension")], SX = [(0, aX.H)("extensions")], zX = [(0, aX.r)("textureMatrix")], WX = [(0, aX.r)("textureMatrixRefraction")], (0, fX.j)(XX, null, LX, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: XX => "boundingBoxSize" in XX,
              get: XX => XX.boundingBoxSize
            },
            metadata: nX
          }, null, JX), (0, fX.j)(XX, null, TX, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: XX => "rotationY" in XX,
              set: (XX, RX) => {
                XX.rotationY = RX
              }
            },
            metadata: nX
          }, null, JX), (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: XX => "url" in XX,
              get: XX => XX.url,
              set: (XX, RX) => {
                XX.url = RX
              }
            },
            metadata: nX
          }, pX, BX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: XX => "boundingBoxPosition" in XX,
              get: XX => XX.boundingBoxPosition,
              set: (XX, RX) => {
                XX.boundingBoxPosition = RX
              }
            },
            metadata: nX
          }, VX, MX), (0, fX.j)(null, null, uX, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: XX => "_files" in XX,
              get: XX => XX._files,
              set: (XX, RX) => {
                XX._files = RX
              }
            },
            metadata: nX
          }, UX, FX), (0, fX.j)(null, null, jX, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: XX => "_forcedExtension" in XX,
              get: XX => XX._forcedExtension,
              set: (XX, RX) => {
                XX._forcedExtension = RX
              }
            },
            metadata: nX
          }, xX, yX), (0, fX.j)(null, null, SX, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: XX => "_extensions" in XX,
              get: XX => XX._extensions,
              set: (XX, RX) => {
                XX._extensions = RX
              }
            },
            metadata: nX
          }, kX, mX), (0, fX.j)(null, null, zX, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: XX => "_textureMatrix" in XX,
              get: XX => XX._textureMatrix,
              set: (XX, RX) => {
                XX._textureMatrix = RX
              }
            },
            metadata: nX
          }, vX, KX), (0, fX.j)(null, null, WX, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: XX => "_textureMatrixRefraction" in XX,
              get: XX => XX._textureMatrixRefraction,
              set: (XX, RX) => {
                XX._textureMatrixRefraction = RX
              }
            },
            metadata: nX
          }, qX, lX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      uX = !1;

    function jX(XX, RX, CX) {
      let fX = "";
      for (const aX of XX) fX += aX;
      return new TX(fX, RX, null, CX, XX)
    }

    function SX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const aX = RX.useDelayedTextureLoading;
      RX.useDelayedTextureLoading = !1;
      const nX = new TX(XX, RX, null, !1, null, null, null, void 0, !0, CX, fX);
      return RX.useDelayedTextureLoading = aX, nX
    }

    function zX(XX, RX, CX) {
      const fX = dX.d.Parse((() => {
        let fX = !1;
        return XX.prefiltered && (fX = XX.prefiltered), new TX(CX + (XX.url ?? XX.name), RX, XX.extensions, !1, XX.files || null, null, null, void 0, fX, XX.forcedExtension)
      }), XX, RX);
      if (XX.boundingBoxPosition && (fX.boundingBoxPosition = AX.r.FromArray(XX.boundingBoxPosition)), XX.boundingBoxSize && (fX.boundingBoxSize = AX.r.FromArray(XX.boundingBoxSize)), XX.animations)
        for (let aX = 0; aX < XX.animations.length; aX++) {
          const RX = XX.animations[aX],
            CX = (0, LX.e)("BABYLON.Animation");
          CX && fX.animations.push(CX.Parse(RX))
        }
      return fX
    }
    uX || (uX = !0, TX.CreateFromImages = jX, TX.CreateFromPrefilteredData = SX, TX.Parse = zX, iX.e._CubeTextureParser = zX, (0, LX.f)("BABYLON.CubeTexture", TX))
  },
  43194: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(40278),
      aX = CX(42447),
      nX = CX(41911),
      AX = CX(41818),
      oX = CX(41806);
    let iX = !1;
    class LX extends aX.e {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          LX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          cX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          dX = arguments.length > 6 ? arguments[6] : void 0;
        const hX = !CX || CX._isScene;
        super(null, hX ? CX : CX?.fe, hX ? !fX : CX, dX, LX, void 0, void 0, void 0, void 0, cX), iX || (iX = !0, AX.ThinEngine.prototype.createDynamicTexture = function(XX, RX, CX, fX) {
          const aX = new oX.b(this, 4);
          return aX.baseWidth = XX, aX.baseHeight = RX, CX && (XX = this.needPOTTextures ? (0, nX.h)(XX, this._caps.maxTextureSize) : XX, RX = this.needPOTTextures ? (0, nX.h)(RX, this._caps.maxTextureSize) : RX), aX.width = XX, aX.height = RX, aX.isReady = !1, aX.generateMipMaps = CX, aX.samplingMode = fX, this.updateTextureSamplingMode(fX, aX), this._internalTexturesCache.push(aX), aX
        }, AX.ThinEngine.prototype.updateDynamicTexture = function(XX, RX, CX) {
          let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aX = arguments.length > 4 ? arguments[4] : void 0,
            nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!XX) return;
          const AX = this._gl,
            oX = AX.TEXTURE_2D,
            iX = this._bindTextureDirectly(oX, XX, !0, nX);
          this._unpackFlipY(void 0 === CX ? XX.invertY : CX), fX && AX.pixelStorei(AX.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const LX = this._getWebGLTextureType(XX.type),
            cX = this._getInternalFormat(aX || XX.format),
            dX = this._getRGBABufferInternalSizedFormat(XX.type, cX);
          AX.texImage2D(oX, 0, dX, cX, LX, RX), XX.generateMipMaps && AX.generateMipmap(oX), iX || this._bindTextureDirectly(oX, null), fX && AX.pixelStorei(AX.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), aX && (XX.format = aX), XX._dynamicTextureSource = RX, XX._premulAlpha = fX, XX.invertY = CX || !1, XX.isReady = !0
        }), this.name = XX, this.wrapU = aX.e.CLAMP_ADDRESSMODE, this.wrapV = aX.e.CLAMP_ADDRESSMODE, this._generateMipMaps = fX;
        const PX = this._getEngine();
        if (!PX) return;
        if (RX.getContext) this._canvas = RX, this._ownCanvas = !1, this._texture = PX.createDynamicTexture(this._canvas.width, this._canvas.height, fX, LX);
        else {
          this._canvas = PX.createCanvas(1, 1), this._ownCanvas = !0;
          const XX = RX;
          XX.width || 0 === XX.width ? this._texture = PX.createDynamicTexture(XX.width, XX.height, fX, LX) : this._texture = PX.createDynamicTexture(RX, RX, fX, LX)
        }
        const GX = this.getSize();
        this._canvas.width !== GX.width && (this._canvas.width = GX.width), this._canvas.height !== GX.height && (this._canvas.height = GX.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(XX) {
        this._canvas.width = XX.width, this._canvas.height = XX.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(XX.width, XX.height, this._generateMipMaps, this.samplingMode)
      }
      scale(XX) {
        const RX = this.getSize();
        RX.width *= XX, RX.height *= XX, this._recreate(RX)
      }
      scaleTo(XX, RX) {
        const CX = this.getSize();
        CX.width = XX, CX.height = RX, this._recreate(CX)
      }
      getContext() {
        return this._context
      }
      clear(XX) {
        const RX = this.getSize();
        XX && (this._context.fillStyle = XX), this._context.clearRect(0, 0, RX.width, RX.height)
      }
      update(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === XX || XX, RX, this._format || void 0, void 0, CX)
      }
      drawText(XX, RX, CX, fX, aX, nX, AX) {
        let oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const iX = this.getSize();
        if (nX && (this._context.fillStyle = nX, this._context.fillRect(0, 0, iX.width, iX.height)), this._context.font = fX, null === RX || void 0 === RX) {
          const CX = this._context.measureText(XX);
          RX = (iX.width - CX.width) / 2
        }
        if (null === CX || void 0 === CX) {
          const XX = parseInt(fX.replace(/\D/g, ""));
          CX = iX.height / 2 + XX / 3.65
        }
        this._context.fillStyle = aX || "", this._context.fillText(XX, RX, CX), oX && this.update(AX)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const XX = this.Bx();
        if (!XX) return this;
        const RX = this.getSize(),
          CX = new LX(this.name, RX, XX, this._generateMipMaps);
        return CX.hasAlpha = this.hasAlpha, CX.level = this.level, CX.wrapU = this.wrapU, CX.wrapV = this.wrapV, CX
      }
      serialize() {
        const XX = this.Bx();
        XX && !XX.isReady() && fX.e.Warn("The scene must be ready before serializing the dynamic texture");
        const RX = super.serialize();
        return LX._IsCanvasElement(this._canvas) && (RX.base64String = this._canvas.toDataURL()), RX.invertY = this._invertY, RX.samplingMode = this.samplingMode, RX
      }
      static _IsCanvasElement(XX) {
        return void 0 !== XX.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43169: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(42447);
    class aX extends fX.e {
      get depth() {
        return this._depth
      }
      constructor(XX, RX, CX, aX, nX, AX) {
        let oX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : fX.e.TRILINEAR_SAMPLINGMODE,
          cX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          dX = arguments.length > 10 ? arguments[10] : void 0,
          hX = arguments.length > 11 ? arguments[11] : void 0;
        super(null, AX, !oX, iX), this.format = nX, this._texture = AX.gG().createRawTexture2DArray(XX, RX, CX, aX, nX, oX, iX, LX, null, cX, dX ?? 0, hX), this._depth = aX, this.is2DArray = !0
      }
      update(XX) {
        this.updateMipLevel(XX, 0)
      }
      updateMipLevel(XX, RX) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, XX, this._texture.format, this._texture.invertY, null, this._texture.type, RX)
      }
      static CreateRGBATexture(XX, RX, CX, fX, nX) {
        return new aX(XX, RX, CX, fX, 5, nX, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43163: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX.d
    });
    var fX = CX(42336);
    (0, fX.f)()
  },
  42057: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX.g
    });
    var fX = CX(42062);
    (0, fX.c)()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);