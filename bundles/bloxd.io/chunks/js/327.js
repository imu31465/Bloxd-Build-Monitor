export const id = 327;
export const ids = [327];
export const modules = {
  44792: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      e: () => GP
    });
    var AP = RP(42702),
      fP = RP(44574),
      sP = RP(44764),
      SP = {};
    class GP {
      constructor(PP) {
        this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
      }
      add(PP) {
        const JP = PP.getSimpleName();
        this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(this.noPreventDefault))
      }
      remove(PP) {
        for (const JP in this.attached) {
          const RP = this.attached[JP];
          if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
        }
      }
      removeByType(PP) {
        for (const JP in this.attached) {
          const RP = this.attached[JP];
          RP.getClassName() === PP && (RP.detachControl(), RP.camera = null, delete this.attached[JP], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(PP) {
        const JP = this.checkInputs;
        return () => {
          JP(), PP()
        }
      }
      attachInput(PP) {
        this.attachedToElement && PP.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          PP = !sP.e.ForceAttachControlToAlwaysPreventDefault && PP, this.attachedToElement = !0, this.noPreventDefault = PP;
          for (const JP in this.attached) this.attached[JP].attachControl(PP)
        }
      }
      detachElement() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const JP in this.attached) this.attached[JP].detachControl(), PP && (this.attached[JP].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const PP in this.attached) {
          const JP = this.attached[PP];
          JP.checkInputs && (this.checkInputs = this._addCheckInputs(JP.checkInputs.bind(JP)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(PP) {
        const JP = {};
        for (const RP in this.attached) {
          const PP = this.attached[RP],
            AP = fP.d.Serialize(PP);
          JP[PP.getClassName()] = AP
        }
        PP.inputsmgr = JP
      }
      parse(PP) {
        const JP = PP.inputsmgr;
        if (JP) {
          this.clear();
          for (const PP in JP) {
            const RP = SP[PP];
            if (RP) {
              const AP = JP[PP],
                sP = fP.d.Parse((() => new RP), AP, null);
              this.add(sP)
            }
          }
        } else
          for (const RP in this.attached) {
            const JP = SP[this.attached[RP].getClassName()];
            if (JP) {
              const AP = fP.d.Parse((() => new JP), PP, null);
              this.remove(this.attached[RP]), this.add(AP)
            }
          }
      }
    }
  },
  45650: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => HP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44446),
      SP = RP(40968),
      GP = RP(44543),
      lP = RP(45023),
      wP = RP(41014),
      IP = RP(40997),
      gP = RP(44574),
      jP = RP(44389),
      vP = RP(42702),
      yP = RP(44591),
      zP = RP(41835),
      pP = RP(44629);
    var xP = RP(44448);
    let LP = !1;
    let HP = (() => {
        var PP;
        let JP, RP, wP, HP, ZP, nP, DP, TP, hP, aP = GP.e,
          YP = [],
          iP = [],
          WP = [],
          mP = [],
          OP = [],
          rP = [],
          XP = [],
          oP = [],
          NP = [],
          cP = [],
          FP = [],
          kP = [],
          qP = [],
          eP = [],
          dP = [];
        return PP = class extends aP {
          set boundingBoxSize(PP) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(PP)) return;
            this._boundingBoxSize = PP;
            const JP = this.YM();
            JP && JP.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(PP) {
            this._rotationY = PP, this.setReflectionTextureMatrix(SP.d.RotationY(this._rotationY))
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
          constructor(PP, JP) {
            let RP, fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              sP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              HP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              ZP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              nP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              DP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              TP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              hP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              aP = arguments.length > 13 ? arguments[13] : void 0,
              KP = arguments.length > 14 ? arguments[14] : void 0;
            super(JP), this._delayedOnLoad = (0, AP.l)(this, YP), this.onLoadObservable = new IP.b, this.url = (0, AP.l)(this, iP, void 0), this.boundingBoxPosition = ((0, AP.l)(this, WP), (0, AP.l)(this, mP, SP.s.Zero())), this._boundingBoxSize = (0, AP.l)(this, OP), this._rotationY = 0, this._files = (0, AP.l)(this, rP, null), this._forcedExtension = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, null)), this._extensions = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, null)), this._textureMatrix = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, void 0)), this._textureMatrixRefraction = ((0, AP.l)(this, qP), (0, AP.l)(this, eP, new SP.d)), this._format = (0, AP.l)(this, dP), this._buffer = null, LP || (LP = !0, xP.d.prototype._partialLoadFile = function(PP, JP, RP, AP) {
              let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(PP, (PP => {
                RP[JP] = PP, RP._internalCount++, 6 === RP._internalCount && AP(RP)
              }), void 0, void 0, !0, ((PP, JP) => {
                fP && PP && fP(PP.status + " " + PP.statusText, JP)
              }))
            }, xP.d.prototype._cascadeLoadFiles = function(PP, JP, RP) {
              let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const fP = [];
              fP._internalCount = 0;
              for (let sP = 0; sP < 6; sP++) this._partialLoadFile(RP[sP], sP, fP, JP, AP)
            }, xP.d.prototype._cascadeLoadImgs = function(PP, JP, RP, AP) {
              let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                sP = arguments.length > 5 ? arguments[5] : void 0;
              const SP = [];
              SP._internalCount = 0;
              for (let GP = 0; GP < 6; GP++) this._partialLoadImg(AP[GP], GP, SP, PP, JP, RP, fP, sP)
            }, xP.d.prototype._partialLoadImg = function(PP, JP, RP, AP, fP, sP) {
              let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                GP = arguments.length > 7 ? arguments[7] : void 0;
              const lP = (0, zP.e)();
              (0, yP.q)(PP, (PP => {
                RP[JP] = PP, RP._internalCount++, AP && AP.removePendingData(lP), 6 === RP._internalCount && sP && sP(fP, RP)
              }), ((PP, JP) => {
                AP && AP.removePendingData(lP), SP && SP(PP, JP)
              }), AP ? AP.offlineProvider : null, GP), AP && AP.addPendingData(lP)
            }, xP.d.prototype.createCubeTextureBase = function(PP, JP, RP, AP) {
              let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                SP = arguments.length > 6 ? arguments[6] : void 0,
                GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                wP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                IP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                gP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                yP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                zP = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                xP = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                LP = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const HP = gP || new jP.d(this, 7);
              HP.isCube = !0, HP.url = PP, HP.generateMipMaps = !AP, HP._lodGenerationScale = wP, HP._lodGenerationOffset = IP, HP._useSRGBBuffer = !!xP && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!AP), HP !== gP && (HP.label = PP.substring(0, 60)), this._doNotHandleContextLost || (HP._extension = GP, HP._files = RP, HP._buffer = LP);
              const ZP = PP;
              this._transformTextureUrl && !gP && (PP = this._transformTextureUrl(PP));
              const nP = GP ?? function(PP) {
                  const JP = PP.split("?")[0],
                    RP = JP.lastIndexOf(".");
                  return RP > -1 ? JP.substring(RP).toLowerCase() : ""
                }(PP),
                DP = (0, pP.e)(nP),
                TP = (PP, JP) => {
                  HP.dispose(), sP ? sP(PP, JP) : PP && vP.e.Warn(PP)
                },
                hP = (sP, gP) => {
                  PP === ZP ? sP && TP(sP.status + " " + sP.statusText, gP) : (vP.e.Warn(`Failed to load ${PP}, falling back to the ${ZP}`), this.createCubeTextureBase(ZP, JP, RP, !!AP, fP, TP, SP, GP, lP, wP, IP, HP, yP, zP, xP, LP))
                };
              if (DP) DP.then((AP => {
                const sP = PP => {
                  yP && yP(HP, PP), AP.loadCubeData(PP, HP, lP, fP, ((PP, JP) => {
                    TP(PP, JP)
                  }))
                };
                LP ? sP(LP) : RP && 6 === RP.length ? AP.supportCascades ? this._cascadeLoadFiles(JP, (PP => sP(PP.map((PP => new Uint8Array(PP))))), RP, TP) : TP("Textures type does not support cascades.") : this._loadFile(PP, (PP => sP(new Uint8Array(PP))), void 0, JP ? JP.offlineProvider || null : void 0, !0, hP)
              }));
              else {
                if (!RP || 0 === RP.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(JP, HP, ((PP, JP) => {
                  zP && zP(PP, JP)
                }), RP, TP)
              }
              return this._internalTexturesCache.push(HP), HP
            }), this.name = PP, this.url = PP, this._noMipmap = sP, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = SP.d.Identity(), this.coordinatesMode = lP.h.CUBIC_MODE;
            let BP = null;
            null === fP || Array.isArray(fP) ? (this._noMipmap = sP, this._format = HP, this._createPolynomials = DP, RP = fP, this._loaderOptions = aP, this._useSRGBBuffer = KP, this._lodScale = TP, this._lodOffset = hP) : (RP = fP.extensions ?? null, this._noMipmap = fP.noMipmap ?? !1, GP = fP.files ?? null, BP = fP.buffer ?? null, this._format = fP.format ?? 5, ZP = fP.prefiltered ?? !1, nP = fP.forcedExtension ?? null, this._createPolynomials = fP.createPolynomials ?? !1, this._lodScale = fP.lodScale ?? .8, this._lodOffset = fP.lodOffset ?? 0, this._loaderOptions = fP.loaderOptions, this._useSRGBBuffer = fP.useSRGBBuffer, this._sphericalPolynomialTargetSize = fP.sphericalPolynomialTargetSize ?? 0, wP = fP.onLoad ?? null, gP = fP.onError ?? null), (PP || GP) && this.updateURL(PP, nP, wP, ZP, gP, RP, this.YM()?.useDelayedTextureLoading, GP, BP)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = PP), this.url = PP, JP && (this._forcedExtension = JP);
            const wP = PP.lastIndexOf("."),
              IP = JP || (wP > -1 ? PP.substring(wP).toLowerCase() : ""),
              gP = 0 === IP.indexOf(".dds"),
              jP = 0 === IP.indexOf(".env"),
              vP = 0 === IP.indexOf(".basis");
            if (jP ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = AP, AP && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), GP) this._files = GP;
            else if (vP || jP || gP || sP || (sP = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, sP) {
              for (let JP = 0; JP < sP.length; JP++) this._files.push(PP + sP[JP]);
              this._extensions = sP
            }
            this._buffer = lP, SP ? (this.delayLoadState = 4, this._delayedOnLoad = RP, this._delayedOnError = fP) : this._loadTexture(RP, fP)
          }
          delayLoad(PP) {
            4 === this.delayLoadState && (PP && (this._forcedExtension = PP), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(PP) {
            if (PP.updateFlag === this._textureMatrix.updateFlag) return;
            if (PP.isIdentity() !== this._textureMatrix.isIdentity() && this.YM()?.markAllMaterialsAsDirty(1, (PP => -1 !== PP.getActiveTextures().indexOf(this))), this._textureMatrix = PP, !this.YM()?.useRightHandedSystem) return;
            const JP = SP.m.Cy[0],
              RP = SP.m.Quaternion[0],
              AP = SP.m.Cy[1];
            this._textureMatrix.decompose(JP, RP, AP), RP.z *= -1, RP.w *= -1, SP.d.ComposeToRef(JP, RP, AP, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.YM()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const RP = this.YM(),
              AP = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const fP = () => {
                this.onLoadObservable.notifyObservers(this), AP && (AP.dispose(), this.YM()?.markAllMaterialsAsDirty(1)), PP && PP()
              },
              SP = (PP, RP) => {
                this._loadingError = !0, this._errorObject = {
                  message: PP,
                  exception: RP
                }, JP && JP(PP, RP), lP.h.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? sP.b.SetImmediate((() => fP())) : this._texture.onLoadedObservable.add((() => fP())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, RP, this._lodScale, this._lodOffset, PP, SP, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, RP, this._files, this._noMipmap, PP, SP, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let JP = 0;
            const RP = this.irradianceTexture,
              AP = gP.d.Clone((() => {
                const RP = new PP(this.url, this.YM() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return JP = RP.uniqueId, RP
              }), this);
            return AP.uniqueId = JP, RP && !this.irradianceTexture && (this.irradianceTexture = RP), AP
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(aP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.D)()], wP = [(0, fP.D)()], HP = [(0, fP.F)("rotationY")], ZP = [(0, fP.F)("files")], nP = [(0, fP.F)("forcedExtension")], DP = [(0, fP.F)("extensions")], TP = [(0, fP.s)("textureMatrix")], hP = [(0, fP.s)("textureMatrixRefraction")], (0, AP.j)(PP, null, wP, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: PP => "boundingBoxSize" in PP,
              get: PP => PP.boundingBoxSize
            },
            metadata: sP
          }, null, YP), (0, AP.j)(PP, null, HP, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: PP => "rotationY" in PP,
              set: (PP, JP) => {
                PP.rotationY = JP
              }
            },
            metadata: sP
          }, null, YP), (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: PP => "url" in PP,
              get: PP => PP.url,
              set: (PP, JP) => {
                PP.url = JP
              }
            },
            metadata: sP
          }, iP, WP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: PP => "boundingBoxPosition" in PP,
              get: PP => PP.boundingBoxPosition,
              set: (PP, JP) => {
                PP.boundingBoxPosition = JP
              }
            },
            metadata: sP
          }, mP, OP), (0, AP.j)(null, null, ZP, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: PP => "_files" in PP,
              get: PP => PP._files,
              set: (PP, JP) => {
                PP._files = JP
              }
            },
            metadata: sP
          }, rP, XP), (0, AP.j)(null, null, nP, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: PP => "_forcedExtension" in PP,
              get: PP => PP._forcedExtension,
              set: (PP, JP) => {
                PP._forcedExtension = JP
              }
            },
            metadata: sP
          }, oP, NP), (0, AP.j)(null, null, DP, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: PP => "_extensions" in PP,
              get: PP => PP._extensions,
              set: (PP, JP) => {
                PP._extensions = JP
              }
            },
            metadata: sP
          }, cP, FP), (0, AP.j)(null, null, TP, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: PP => "_textureMatrix" in PP,
              get: PP => PP._textureMatrix,
              set: (PP, JP) => {
                PP._textureMatrix = JP
              }
            },
            metadata: sP
          }, kP, qP), (0, AP.j)(null, null, hP, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: PP => "_textureMatrixRefraction" in PP,
              get: PP => PP._textureMatrixRefraction,
              set: (PP, JP) => {
                PP._textureMatrixRefraction = JP
              }
            },
            metadata: sP
          }, eP, dP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      ZP = !1;

    function nP(PP, JP, RP) {
      let AP = "";
      for (const fP of PP) AP += fP;
      return new HP(AP, JP, null, RP, PP)
    }

    function DP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const fP = JP.useDelayedTextureLoading;
      JP.useDelayedTextureLoading = !1;
      const sP = new HP(PP, JP, null, !1, null, null, null, void 0, !0, RP, AP);
      return JP.useDelayedTextureLoading = fP, sP
    }

    function TP(PP, JP, RP) {
      const AP = gP.d.Parse((() => {
        let AP = !1;
        return PP.prefiltered && (AP = PP.prefiltered), new HP(RP + (PP.url ?? PP.name), JP, PP.extensions, !1, PP.files || null, null, null, void 0, AP, PP.forcedExtension)
      }), PP, JP);
      if (PP.boundingBoxPosition && (AP.boundingBoxPosition = SP.s.FromArray(PP.boundingBoxPosition)), PP.boundingBoxSize && (AP.boundingBoxSize = SP.s.FromArray(PP.boundingBoxSize)), PP.animations)
        for (let fP = 0; fP < PP.animations.length; fP++) {
          const JP = PP.animations[fP],
            RP = (0, wP.c)("BABYLON.Animation");
          RP && AP.animations.push(RP.Parse(JP))
        }
      return AP
    }
    ZP || (ZP = !0, HP.CreateFromImages = nP, HP.CreateFromPrefilteredData = DP, HP.Parse = TP, lP.h._CubeTextureParser = TP, (0, wP.f)("BABYLON.CubeTexture", HP))
  },
  45692: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(42702),
      fP = RP(45023),
      sP = RP(44483),
      SP = RP(44395),
      GP = RP(44389);
    let lP = !1;
    class wP extends fP.h {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          wP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          IP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          gP = arguments.length > 6 ? arguments[6] : void 0;
        const jP = !RP || RP._isScene;
        super(null, jP ? RP : RP?.Rp, jP ? !AP : RP, gP, wP, void 0, void 0, void 0, void 0, IP), lP || (lP = !0, SP.ThinEngine.prototype.createDynamicTexture = function(PP, JP, RP, AP) {
          const fP = new GP.d(this, 4);
          return fP.baseWidth = PP, fP.baseHeight = JP, RP && (PP = this.needPOTTextures ? (0, sP.i)(PP, this._caps.maxTextureSize) : PP, JP = this.needPOTTextures ? (0, sP.i)(JP, this._caps.maxTextureSize) : JP), fP.width = PP, fP.height = JP, fP.isReady = !1, fP.generateMipMaps = RP, fP.samplingMode = AP, this.updateTextureSamplingMode(AP, fP), this._internalTexturesCache.push(fP), fP
        }, SP.ThinEngine.prototype.updateDynamicTexture = function(PP, JP, RP) {
          let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            fP = arguments.length > 4 ? arguments[4] : void 0,
            sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!PP) return;
          const SP = this._gl,
            GP = SP.TEXTURE_2D,
            lP = this._bindTextureDirectly(GP, PP, !0, sP);
          this._unpackFlipY(void 0 === RP ? PP.invertY : RP), AP && SP.pixelStorei(SP.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const wP = this._getWebGLTextureType(PP.type),
            IP = this._getInternalFormat(fP || PP.format),
            gP = this._getRGBABufferInternalSizedFormat(PP.type, IP);
          SP.texImage2D(GP, 0, gP, IP, wP, JP), PP.generateMipMaps && SP.generateMipmap(GP), lP || this._bindTextureDirectly(GP, null), AP && SP.pixelStorei(SP.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), fP && (PP.format = fP), PP._dynamicTextureSource = JP, PP._premulAlpha = AP, PP.invertY = RP || !1, PP.isReady = !0
        }), this.name = PP, this.wrapU = fP.h.CLAMP_ADDRESSMODE, this.wrapV = fP.h.CLAMP_ADDRESSMODE, this._generateMipMaps = AP;
        const vP = this._getEngine();
        if (!vP) return;
        if (JP.getContext) this._canvas = JP, this._ownCanvas = !1, this._texture = vP.createDynamicTexture(this._canvas.width, this._canvas.height, AP, wP);
        else {
          this._canvas = vP.createCanvas(1, 1), this._ownCanvas = !0;
          const PP = JP;
          PP.width || 0 === PP.width ? this._texture = vP.createDynamicTexture(PP.width, PP.height, AP, wP) : this._texture = vP.createDynamicTexture(JP, JP, AP, wP)
        }
        const yP = this.getSize();
        this._canvas.width !== yP.width && (this._canvas.width = yP.width), this._canvas.height !== yP.height && (this._canvas.height = yP.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(PP) {
        this._canvas.width = PP.width, this._canvas.height = PP.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(PP.width, PP.height, this._generateMipMaps, this.samplingMode)
      }
      scale(PP) {
        const JP = this.getSize();
        JP.width *= PP, JP.height *= PP, this._recreate(JP)
      }
      scaleTo(PP, JP) {
        const RP = this.getSize();
        RP.width = PP, RP.height = JP, this._recreate(RP)
      }
      getContext() {
        return this._context
      }
      clear(PP) {
        const JP = this.getSize();
        PP && (this._context.fillStyle = PP), this._context.clearRect(0, 0, JP.width, JP.height)
      }
      update(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === PP || PP, JP, this._format || void 0, void 0, RP)
      }
      drawText(PP, JP, RP, AP, fP, sP, SP) {
        let GP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const lP = this.getSize();
        if (sP && (this._context.fillStyle = sP, this._context.fillRect(0, 0, lP.width, lP.height)), this._context.font = AP, null === JP || void 0 === JP) {
          const RP = this._context.measureText(PP);
          JP = (lP.width - RP.width) / 2
        }
        if (null === RP || void 0 === RP) {
          const PP = parseInt(AP.replace(/\D/g, ""));
          RP = lP.height / 2 + PP / 3.65
        }
        this._context.fillStyle = fP || "", this._context.fillText(PP, JP, RP), GP && this.update(SP)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const PP = this.YM();
        if (!PP) return this;
        const JP = this.getSize(),
          RP = new wP(this.name, JP, PP, this._generateMipMaps);
        return RP.hasAlpha = this.hasAlpha, RP.level = this.level, RP.wrapU = this.wrapU, RP.wrapV = this.wrapV, RP
      }
      serialize() {
        const PP = this.YM();
        PP && !PP.isReady() && AP.e.Warn("The scene must be ready before serializing the dynamic texture");
        const JP = super.serialize();
        return wP._IsCanvasElement(this._canvas) && (JP.base64String = this._canvas.toDataURL()), JP.invertY = this._invertY, JP.samplingMode = this.samplingMode, JP
      }
      static _IsCanvasElement(PP) {
        return void 0 !== PP.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45666: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(45023);
    class fP extends AP.h {
      get depth() {
        return this._depth
      }
      constructor(PP, JP, RP, fP, sP, SP) {
        let GP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : AP.h.TRILINEAR_SAMPLINGMODE,
          IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          gP = arguments.length > 10 ? arguments[10] : void 0,
          jP = arguments.length > 11 ? arguments[11] : void 0;
        super(null, SP, !GP, lP), this.format = sP, this._texture = SP.Ky().createRawTexture2DArray(PP, JP, RP, fP, sP, GP, lP, wP, null, IP, gP ?? 0, jP), this._depth = fP, this.is2DArray = !0
      }
      update(PP) {
        this.updateMipLevel(PP, 0)
      }
      updateMipLevel(PP, JP) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, PP, this._texture.format, this._texture.invertY, null, this._texture.type, JP)
      }
      static CreateRGBATexture(PP, JP, RP, AP, sP) {
        return new fP(PP, JP, RP, AP, 5, sP, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45657: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP.b
    });
    var AP = RP(44912);
    (0, AP.c)()
  },
  44638: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP.f
    });
    var AP = RP(44646);
    (0, AP.b)()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);