export const id = 308;
export const ids = [308];
export const modules = {
  43565: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      h: () => SV
    });
    var tV = PV(41666),
      pV = PV(43358),
      fV = PV(43544),
      IV = {};
    class SV {
      constructor(VV) {
        this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
      }
      add(VV) {
        const XV = VV.getSimpleName();
        this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(this.noPreventDefault))
      }
      remove(VV) {
        for (const XV in this.attached) {
          const PV = this.attached[XV];
          if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
        }
      }
      removeByType(VV) {
        for (const XV in this.attached) {
          const PV = this.attached[XV];
          PV.getClassName() === VV && (PV.detachControl(), PV.camera = null, delete this.attached[XV], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(VV) {
        const XV = this.checkInputs;
        return () => {
          XV(), VV()
        }
      }
      attachInput(VV) {
        this.attachedToElement && VV.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
          for (const XV in this.attached) this.attached[XV].attachControl(VV)
        }
      }
      detachElement() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const XV in this.attached) this.attached[XV].detachControl(), VV && (this.attached[XV].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const VV in this.attached) {
          const XV = this.attached[VV];
          XV.checkInputs && (this.checkInputs = this._addCheckInputs(XV.checkInputs.bind(XV)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(VV) {
        const XV = {};
        for (const PV in this.attached) {
          const VV = this.attached[PV],
            tV = pV.b.Serialize(VV);
          XV[VV.getClassName()] = tV
        }
        VV.inputsmgr = XV
      }
      parse(VV) {
        const XV = VV.inputsmgr;
        if (XV) {
          this.clear();
          for (const VV in XV) {
            const PV = IV[VV];
            if (PV) {
              const tV = XV[VV],
                fV = pV.b.Parse((() => new PV), tV, null);
              this.add(fV)
            }
          }
        } else
          for (const PV in this.attached) {
            const XV = IV[this.attached[PV].getClassName()];
            if (XV) {
              const tV = pV.b.Parse((() => new XV), VV, null);
              this.remove(this.attached[PV]), this.add(tV)
            }
          }
      }
    }
  },
  44238: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => sV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43232),
      IV = PV(39969),
      SV = PV(43328),
      gV = PV(43789),
      jV = PV(40011),
      ZV = PV(39997),
      cV = PV(43358),
      bV = PV(43171),
      kV = PV(41666),
      LV = PV(43377),
      TV = PV(40790),
      wV = PV(43426);
    var nV = PV(43238);
    let eV = !1;
    let sV = (() => {
        var VV;
        let XV, PV, jV, sV, YV, UV, CV, lV, EV, OV = SV.b,
          FV = [],
          KV = [],
          rV = [],
          WV = [],
          dV = [],
          aV = [],
          iV = [],
          zV = [],
          uV = [],
          vV = [],
          DV = [],
          BV = [],
          QV = [],
          oV = [],
          hV = [];
        return VV = class extends OV {
          set boundingBoxSize(VV) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(VV)) return;
            this._boundingBoxSize = VV;
            const XV = this.xJ();
            XV && XV.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(VV) {
            this._rotationY = VV, this.setReflectionTextureMatrix(IV.b.RotationY(this._rotationY))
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
          constructor(VV, XV) {
            let PV, pV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              jV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              cV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              sV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              YV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              UV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              CV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              lV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              EV = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              OV = arguments.length > 13 ? arguments[13] : void 0,
              qV = arguments.length > 14 ? arguments[14] : void 0;
            super(XV), this._delayedOnLoad = (0, tV.k)(this, FV), this.onLoadObservable = new ZV.b, this.url = (0, tV.k)(this, KV, void 0), this.boundingBoxPosition = ((0, tV.k)(this, rV), (0, tV.k)(this, WV, IV.o.Zero())), this._boundingBoxSize = (0, tV.k)(this, dV), this._rotationY = 0, this._files = (0, tV.k)(this, aV, null), this._forcedExtension = ((0, tV.k)(this, iV), (0, tV.k)(this, zV, null)), this._extensions = ((0, tV.k)(this, uV), (0, tV.k)(this, vV, null)), this._textureMatrix = ((0, tV.k)(this, DV), (0, tV.k)(this, BV, void 0)), this._textureMatrixRefraction = ((0, tV.k)(this, QV), (0, tV.k)(this, oV, new IV.b)), this._format = (0, tV.k)(this, hV), this._buffer = null, eV || (eV = !0, nV.d.prototype._partialLoadFile = function(VV, XV, PV, tV) {
              let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(VV, (VV => {
                PV[XV] = VV, PV._internalCount++, 6 === PV._internalCount && tV(PV)
              }), void 0, void 0, !0, ((VV, XV) => {
                pV && VV && pV(VV.status + " " + VV.statusText, XV)
              }))
            }, nV.d.prototype._cascadeLoadFiles = function(VV, XV, PV) {
              let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const pV = [];
              pV._internalCount = 0;
              for (let fV = 0; fV < 6; fV++) this._partialLoadFile(PV[fV], fV, pV, XV, tV)
            }, nV.d.prototype._cascadeLoadImgs = function(VV, XV, PV, tV) {
              let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                fV = arguments.length > 5 ? arguments[5] : void 0;
              const IV = [];
              IV._internalCount = 0;
              for (let SV = 0; SV < 6; SV++) this._partialLoadImg(tV[SV], SV, IV, VV, XV, PV, pV, fV)
            }, nV.d.prototype._partialLoadImg = function(VV, XV, PV, tV, pV, fV) {
              let IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                SV = arguments.length > 7 ? arguments[7] : void 0;
              const gV = (0, TV.b)();
              (0, LV.o)(VV, (VV => {
                PV[XV] = VV, PV._internalCount++, tV && tV.removePendingData(gV), 6 === PV._internalCount && fV && fV(pV, PV)
              }), ((VV, XV) => {
                tV && tV.removePendingData(gV), IV && IV(VV, XV)
              }), tV ? tV.offlineProvider : null, SV), tV && tV.addPendingData(gV)
            }, nV.d.prototype.createCubeTextureBase = function(VV, XV, PV, tV) {
              let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                IV = arguments.length > 6 ? arguments[6] : void 0,
                SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                jV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                ZV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                cV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                LV = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                TV = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                nV = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                eV = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const sV = cV || new bV.e(this, 7);
              sV.isCube = !0, sV.url = VV, sV.generateMipMaps = !tV, sV._lodGenerationScale = jV, sV._lodGenerationOffset = ZV, sV._useSRGBBuffer = !!nV && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!tV), sV !== cV && (sV.label = VV.substring(0, 60)), this._doNotHandleContextLost || (sV._extension = SV, sV._files = PV, sV._buffer = eV);
              const YV = VV;
              this._transformTextureUrl && !cV && (VV = this._transformTextureUrl(VV));
              const UV = SV ?? function(VV) {
                  const XV = VV.split("?")[0],
                    PV = XV.lastIndexOf(".");
                  return PV > -1 ? XV.substring(PV).toLowerCase() : ""
                }(VV),
                CV = (0, wV.c)(UV),
                lV = (VV, XV) => {
                  sV.dispose(), fV ? fV(VV, XV) : VV && kV.d.Warn(VV)
                },
                EV = (fV, cV) => {
                  VV === YV ? fV && lV(fV.status + " " + fV.statusText, cV) : (kV.d.Warn(`Failed to load ${VV}, falling back to the ${YV}`), this.createCubeTextureBase(YV, XV, PV, !!tV, pV, lV, IV, SV, gV, jV, ZV, sV, LV, TV, nV, eV))
                };
              if (CV) CV.then((tV => {
                const fV = VV => {
                  LV && LV(sV, VV), tV.loadCubeData(VV, sV, gV, pV, ((VV, XV) => {
                    lV(VV, XV)
                  }))
                };
                eV ? fV(eV) : PV && 6 === PV.length ? tV.supportCascades ? this._cascadeLoadFiles(XV, (VV => fV(VV.map((VV => new Uint8Array(VV))))), PV, lV) : lV("Textures type does not support cascades.") : this._loadFile(VV, (VV => fV(new Uint8Array(VV))), void 0, XV ? XV.offlineProvider || null : void 0, !0, EV)
              }));
              else {
                if (!PV || 0 === PV.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(XV, sV, ((VV, XV) => {
                  TV && TV(VV, XV)
                }), PV, lV)
              }
              return this._internalTexturesCache.push(sV), sV
            }), this.name = VV, this.url = VV, this._noMipmap = fV, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = IV.b.Identity(), this.coordinatesMode = gV.g.CUBIC_MODE;
            let GV = null;
            null === pV || Array.isArray(pV) ? (this._noMipmap = fV, this._format = sV, this._createPolynomials = CV, PV = pV, this._loaderOptions = OV, this._useSRGBBuffer = qV, this._lodScale = lV, this._lodOffset = EV) : (PV = pV.extensions ?? null, this._noMipmap = pV.noMipmap ?? !1, SV = pV.files ?? null, GV = pV.buffer ?? null, this._format = pV.format ?? 5, YV = pV.prefiltered ?? !1, UV = pV.forcedExtension ?? null, this._createPolynomials = pV.createPolynomials ?? !1, this._lodScale = pV.lodScale ?? .8, this._lodOffset = pV.lodOffset ?? 0, this._loaderOptions = pV.loaderOptions, this._useSRGBBuffer = pV.useSRGBBuffer, this._sphericalPolynomialTargetSize = pV.sphericalPolynomialTargetSize ?? 0, jV = pV.onLoad ?? null, cV = pV.onError ?? null), (VV || SV) && this.updateURL(VV, UV, jV, YV, cV, PV, this.xJ()?.useDelayedTextureLoading, SV, GV)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, XV && (this._forcedExtension = XV);
            const jV = VV.lastIndexOf("."),
              ZV = XV || (jV > -1 ? VV.substring(jV).toLowerCase() : ""),
              cV = 0 === ZV.indexOf(".dds"),
              bV = 0 === ZV.indexOf(".env"),
              kV = 0 === ZV.indexOf(".basis");
            if (bV ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = tV, tV && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), SV) this._files = SV;
            else if (kV || bV || cV || fV || (fV = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, fV) {
              for (let XV = 0; XV < fV.length; XV++) this._files.push(VV + fV[XV]);
              this._extensions = fV
            }
            this._buffer = gV, IV ? (this.delayLoadState = 4, this._delayedOnLoad = PV, this._delayedOnError = pV) : this._loadTexture(PV, pV)
          }
          delayLoad(VV) {
            4 === this.delayLoadState && (VV && (this._forcedExtension = VV), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(VV) {
            if (VV.updateFlag === this._textureMatrix.updateFlag) return;
            if (VV.isIdentity() !== this._textureMatrix.isIdentity() && this.xJ()?.markAllMaterialsAsDirty(1, (VV => -1 !== VV.getActiveTextures().indexOf(this))), this._textureMatrix = VV, !this.xJ()?.useRightHandedSystem) return;
            const XV = IV.l.hL[0],
              PV = IV.l.Quaternion[0],
              tV = IV.l.hL[1];
            this._textureMatrix.decompose(XV, PV, tV), PV.z *= -1, PV.w *= -1, IV.b.ComposeToRef(XV, PV, tV, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.xJ()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const PV = this.xJ(),
              tV = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const pV = () => {
                this.onLoadObservable.notifyObservers(this), tV && (tV.dispose(), this.xJ()?.markAllMaterialsAsDirty(1)), VV && VV()
              },
              IV = (VV, PV) => {
                this._loadingError = !0, this._errorObject = {
                  message: VV,
                  exception: PV
                }, XV && XV(VV, PV), gV.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? fV.b.SetImmediate((() => pV())) : this._texture.onLoadedObservable.add((() => pV())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, PV, this._lodScale, this._lodOffset, VV, IV, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, PV, this._files, this._noMipmap, VV, IV, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let XV = 0;
            const PV = this.irradianceTexture,
              tV = cV.b.Clone((() => {
                const PV = new VV(this.url, this.xJ() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return XV = PV.uniqueId, PV
              }), this);
            return tV.uniqueId = XV, PV && !this.irradianceTexture && (this.irradianceTexture = PV), tV
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(OV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.G)()], jV = [(0, pV.G)()], sV = [(0, pV.K)("rotationY")], YV = [(0, pV.K)("files")], UV = [(0, pV.K)("forcedExtension")], CV = [(0, pV.K)("extensions")], lV = [(0, pV.v)("textureMatrix")], EV = [(0, pV.v)("textureMatrixRefraction")], (0, tV.j)(VV, null, jV, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: VV => "boundingBoxSize" in VV,
              get: VV => VV.boundingBoxSize
            },
            metadata: fV
          }, null, FV), (0, tV.j)(VV, null, sV, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: VV => "rotationY" in VV,
              set: (VV, XV) => {
                VV.rotationY = XV
              }
            },
            metadata: fV
          }, null, FV), (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: VV => "url" in VV,
              get: VV => VV.url,
              set: (VV, XV) => {
                VV.url = XV
              }
            },
            metadata: fV
          }, KV, rV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: VV => "boundingBoxPosition" in VV,
              get: VV => VV.boundingBoxPosition,
              set: (VV, XV) => {
                VV.boundingBoxPosition = XV
              }
            },
            metadata: fV
          }, WV, dV), (0, tV.j)(null, null, YV, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: VV => "_files" in VV,
              get: VV => VV._files,
              set: (VV, XV) => {
                VV._files = XV
              }
            },
            metadata: fV
          }, aV, iV), (0, tV.j)(null, null, UV, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: VV => "_forcedExtension" in VV,
              get: VV => VV._forcedExtension,
              set: (VV, XV) => {
                VV._forcedExtension = XV
              }
            },
            metadata: fV
          }, zV, uV), (0, tV.j)(null, null, CV, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: VV => "_extensions" in VV,
              get: VV => VV._extensions,
              set: (VV, XV) => {
                VV._extensions = XV
              }
            },
            metadata: fV
          }, vV, DV), (0, tV.j)(null, null, lV, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: VV => "_textureMatrix" in VV,
              get: VV => VV._textureMatrix,
              set: (VV, XV) => {
                VV._textureMatrix = XV
              }
            },
            metadata: fV
          }, BV, QV), (0, tV.j)(null, null, EV, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: VV => "_textureMatrixRefraction" in VV,
              get: VV => VV._textureMatrixRefraction,
              set: (VV, XV) => {
                VV._textureMatrixRefraction = XV
              }
            },
            metadata: fV
          }, oV, hV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      YV = !1;

    function UV(VV, XV, PV) {
      let tV = "";
      for (const pV of VV) tV += pV;
      return new sV(tV, XV, null, PV, VV)
    }

    function CV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const pV = XV.useDelayedTextureLoading;
      XV.useDelayedTextureLoading = !1;
      const fV = new sV(VV, XV, null, !1, null, null, null, void 0, !0, PV, tV);
      return XV.useDelayedTextureLoading = pV, fV
    }

    function lV(VV, XV, PV) {
      const tV = cV.b.Parse((() => {
        let tV = !1;
        return VV.prefiltered && (tV = VV.prefiltered), new sV(PV + (VV.url ?? VV.name), XV, VV.extensions, !1, VV.files || null, null, null, void 0, tV, VV.forcedExtension)
      }), VV, XV);
      if (VV.boundingBoxPosition && (tV.boundingBoxPosition = IV.o.FromArray(VV.boundingBoxPosition)), VV.boundingBoxSize && (tV.boundingBoxSize = IV.o.FromArray(VV.boundingBoxSize)), VV.animations)
        for (let pV = 0; pV < VV.animations.length; pV++) {
          const XV = VV.animations[pV],
            PV = (0, jV.d)("BABYLON.Animation");
          PV && tV.animations.push(PV.Parse(XV))
        }
      return tV
    }
    YV || (YV = !0, sV.CreateFromImages = UV, sV.CreateFromPrefilteredData = CV, sV.Parse = lV, gV.g._CubeTextureParser = lV, (0, jV.g)("BABYLON.CubeTexture", sV))
  },
  44273: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(41666),
      pV = PV(43789),
      fV = PV(43274),
      IV = PV(43178),
      SV = PV(43171);
    let gV = !1;
    class jV extends pV.g {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          jV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          ZV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          cV = arguments.length > 6 ? arguments[6] : void 0;
        const bV = !PV || PV._isScene;
        super(null, bV ? PV : PV?.RT, bV ? !tV : PV, cV, jV, void 0, void 0, void 0, void 0, ZV), gV || (gV = !0, IV.ThinEngine.prototype.createDynamicTexture = function(VV, XV, PV, tV) {
          const pV = new SV.e(this, 4);
          return pV.baseWidth = VV, pV.baseHeight = XV, PV && (VV = this.needPOTTextures ? (0, fV.c)(VV, this._caps.maxTextureSize) : VV, XV = this.needPOTTextures ? (0, fV.c)(XV, this._caps.maxTextureSize) : XV), pV.width = VV, pV.height = XV, pV.isReady = !1, pV.generateMipMaps = PV, pV.samplingMode = tV, this.updateTextureSamplingMode(tV, pV), this._internalTexturesCache.push(pV), pV
        }, IV.ThinEngine.prototype.updateDynamicTexture = function(VV, XV, PV) {
          let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            pV = arguments.length > 4 ? arguments[4] : void 0,
            fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!VV) return;
          const IV = this._gl,
            SV = IV.TEXTURE_2D,
            gV = this._bindTextureDirectly(SV, VV, !0, fV);
          this._unpackFlipY(void 0 === PV ? VV.invertY : PV), tV && IV.pixelStorei(IV.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const jV = this._getWebGLTextureType(VV.type),
            ZV = this._getInternalFormat(pV || VV.format),
            cV = this._getRGBABufferInternalSizedFormat(VV.type, ZV);
          IV.texImage2D(SV, 0, cV, ZV, jV, XV), VV.generateMipMaps && IV.generateMipmap(SV), gV || this._bindTextureDirectly(SV, null), tV && IV.pixelStorei(IV.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), pV && (VV.format = pV), VV._dynamicTextureSource = XV, VV._premulAlpha = tV, VV.invertY = PV || !1, VV.isReady = !0
        }), this.name = VV, this.wrapU = pV.g.CLAMP_ADDRESSMODE, this.wrapV = pV.g.CLAMP_ADDRESSMODE, this._generateMipMaps = tV;
        const kV = this._getEngine();
        if (!kV) return;
        if (XV.getContext) this._canvas = XV, this._ownCanvas = !1, this._texture = kV.createDynamicTexture(this._canvas.width, this._canvas.height, tV, jV);
        else {
          this._canvas = kV.createCanvas(1, 1), this._ownCanvas = !0;
          const VV = XV;
          VV.width || 0 === VV.width ? this._texture = kV.createDynamicTexture(VV.width, VV.height, tV, jV) : this._texture = kV.createDynamicTexture(XV, XV, tV, jV)
        }
        const LV = this.getSize();
        this._canvas.width !== LV.width && (this._canvas.width = LV.width), this._canvas.height !== LV.height && (this._canvas.height = LV.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(VV) {
        this._canvas.width = VV.width, this._canvas.height = VV.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(VV.width, VV.height, this._generateMipMaps, this.samplingMode)
      }
      scale(VV) {
        const XV = this.getSize();
        XV.width *= VV, XV.height *= VV, this._recreate(XV)
      }
      scaleTo(VV, XV) {
        const PV = this.getSize();
        PV.width = VV, PV.height = XV, this._recreate(PV)
      }
      getContext() {
        return this._context
      }
      clear(VV) {
        const XV = this.getSize();
        VV && (this._context.fillStyle = VV), this._context.clearRect(0, 0, XV.width, XV.height)
      }
      update(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === VV || VV, XV, this._format || void 0, void 0, PV)
      }
      drawText(VV, XV, PV, tV, pV, fV, IV) {
        let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const gV = this.getSize();
        if (fV && (this._context.fillStyle = fV, this._context.fillRect(0, 0, gV.width, gV.height)), this._context.font = tV, null === XV || void 0 === XV) {
          const PV = this._context.measureText(VV);
          XV = (gV.width - PV.width) / 2
        }
        if (null === PV || void 0 === PV) {
          const VV = parseInt(tV.replace(/\D/g, ""));
          PV = gV.height / 2 + VV / 3.65
        }
        this._context.fillStyle = pV || "", this._context.fillText(VV, XV, PV), SV && this.update(IV)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const VV = this.xJ();
        if (!VV) return this;
        const XV = this.getSize(),
          PV = new jV(this.name, XV, VV, this._generateMipMaps);
        return PV.hasAlpha = this.hasAlpha, PV.level = this.level, PV.wrapU = this.wrapU, PV.wrapV = this.wrapV, PV
      }
      serialize() {
        const VV = this.xJ();
        VV && !VV.isReady() && tV.d.Warn("The scene must be ready before serializing the dynamic texture");
        const XV = super.serialize();
        return jV._IsCanvasElement(this._canvas) && (XV.base64String = this._canvas.toDataURL()), XV.invertY = this._invertY, XV.samplingMode = this.samplingMode, XV
      }
      static _IsCanvasElement(VV) {
        return void 0 !== VV.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44247: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(43789);
    class pV extends tV.g {
      get depth() {
        return this._depth
      }
      constructor(VV, XV, PV, pV, fV, IV) {
        let SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : tV.g.TRILINEAR_SAMPLINGMODE,
          ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          cV = arguments.length > 10 ? arguments[10] : void 0,
          bV = arguments.length > 11 ? arguments[11] : void 0;
        super(null, IV, !SV, gV), this.format = fV, this._texture = IV.QL().createRawTexture2DArray(VV, XV, PV, pV, fV, SV, gV, jV, null, ZV, cV ?? 0, bV), this._depth = pV, this.is2DArray = !0
      }
      update(VV) {
        this.updateMipLevel(VV, 0)
      }
      updateMipLevel(VV, XV) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, VV, this._texture.format, this._texture.invertY, null, this._texture.type, XV)
      }
      static CreateRGBATexture(VV, XV, PV, tV, fV) {
        return new pV(VV, XV, PV, tV, 5, fV, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44245: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV.c
    });
    var tV = PV(43675);
    (0, tV.d)()
  },
  43428: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.f
    });
    var tV = PV(43431);
    (0, tV.d)()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);