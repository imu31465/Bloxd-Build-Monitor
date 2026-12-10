export const id = 331;
export const ids = [331];
export const modules = {
  45016: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      f: () => KN
    });
    var tN = eN(42991),
      ON = eN(44795),
      VN = eN(44986),
      uN = {};
    class KN {
      constructor(NN) {
        this.attachedToElement = !1, this.attached = {}, this.camera = NN, this.checkInputs = () => {}
      }
      add(NN) {
        const nN = NN.getSimpleName();
        this.attached[nN] ? tN.c.Warn("camera input of type " + nN + " already exists on camera") : (this.attached[nN] = NN, NN.camera = this.camera, NN.checkInputs && (this.checkInputs = this._addCheckInputs(NN.checkInputs.bind(NN))), this.attachedToElement && NN.attachControl(this.noPreventDefault))
      }
      remove(NN) {
        for (const nN in this.attached) {
          const eN = this.attached[nN];
          if (eN === NN) return eN.detachControl(), eN.camera = null, delete this.attached[nN], void this.rebuildInputCheck()
        }
      }
      removeByType(NN) {
        for (const nN in this.attached) {
          const eN = this.attached[nN];
          eN.getClassName() === NN && (eN.detachControl(), eN.camera = null, delete this.attached[nN], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(NN) {
        const nN = this.checkInputs;
        return () => {
          nN(), NN()
        }
      }
      attachInput(NN) {
        this.attachedToElement && NN.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          NN = !VN.d.ForceAttachControlToAlwaysPreventDefault && NN, this.attachedToElement = !0, this.noPreventDefault = NN;
          for (const nN in this.attached) this.attached[nN].attachControl(NN)
        }
      }
      detachElement() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const nN in this.attached) this.attached[nN].detachControl(), NN && (this.attached[nN].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const NN in this.attached) {
          const nN = this.attached[NN];
          nN.checkInputs && (this.checkInputs = this._addCheckInputs(nN.checkInputs.bind(nN)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(NN) {
        const nN = {};
        for (const eN in this.attached) {
          const NN = this.attached[eN],
            tN = ON.b.Serialize(NN);
          nN[NN.getClassName()] = tN
        }
        NN.inputsmgr = nN
      }
      parse(NN) {
        const nN = NN.inputsmgr;
        if (nN) {
          this.clear();
          for (const NN in nN) {
            const eN = uN[NN];
            if (eN) {
              const tN = nN[NN],
                VN = ON.b.Parse((() => new eN), tN, null);
              this.add(VN)
            }
          }
        } else
          for (const eN in this.attached) {
            const nN = uN[this.attached[eN].getClassName()];
            if (nN) {
              const tN = ON.b.Parse((() => new nN), NN, null);
              this.remove(this.attached[eN]), this.add(tN)
            }
          }
      }
    }
  },
  45848: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => XN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44668),
      uN = eN(41256),
      KN = eN(44778),
      HN = eN(45237),
      FN = eN(41304),
      fN = eN(41280),
      rN = eN(44795),
      dN = eN(44616),
      LN = eN(42991),
      BN = eN(44810),
      jN = eN(42121),
      TN = eN(44857);
    var hN = eN(44672);
    let RN = !1;
    let XN = (() => {
        var NN;
        let nN, eN, FN, XN, YN, gN, JN, iN, wN, ZN = KN.c,
          bN = [],
          GN = [],
          sN = [],
          cN = [],
          oN = [],
          yN = [],
          CN = [],
          MN = [],
          DN = [],
          pN = [],
          vN = [],
          IN = [],
          SN = [],
          kN = [],
          UN = [];
        return NN = class extends ZN {
          set boundingBoxSize(NN) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(NN)) return;
            this._boundingBoxSize = NN;
            const nN = this.UW();
            nN && nN.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(NN) {
            this._rotationY = NN, this.setReflectionTextureMatrix(uN.d.RotationY(this._rotationY))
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
          constructor(NN, nN) {
            let eN, ON = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              VN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              FN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              rN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              XN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              YN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              gN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              JN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              iN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              wN = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ZN = arguments.length > 13 ? arguments[13] : void 0,
              QN = arguments.length > 14 ? arguments[14] : void 0;
            super(nN), this._delayedOnLoad = (0, tN.m)(this, bN), this.onLoadObservable = new fN.c, this.url = (0, tN.m)(this, GN, void 0), this.boundingBoxPosition = ((0, tN.m)(this, sN), (0, tN.m)(this, cN, uN.q.Zero())), this._boundingBoxSize = (0, tN.m)(this, oN), this._rotationY = 0, this._files = (0, tN.m)(this, yN, null), this._forcedExtension = ((0, tN.m)(this, CN), (0, tN.m)(this, MN, null)), this._extensions = ((0, tN.m)(this, DN), (0, tN.m)(this, pN, null)), this._textureMatrix = ((0, tN.m)(this, vN), (0, tN.m)(this, IN, void 0)), this._textureMatrixRefraction = ((0, tN.m)(this, SN), (0, tN.m)(this, kN, new uN.d)), this._format = (0, tN.m)(this, UN), this._buffer = null, RN || (RN = !0, hN.d.prototype._partialLoadFile = function(NN, nN, eN, tN) {
              let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(NN, (NN => {
                eN[nN] = NN, eN._internalCount++, 6 === eN._internalCount && tN(eN)
              }), void 0, void 0, !0, ((NN, nN) => {
                ON && NN && ON(NN.status + " " + NN.statusText, nN)
              }))
            }, hN.d.prototype._cascadeLoadFiles = function(NN, nN, eN) {
              let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const ON = [];
              ON._internalCount = 0;
              for (let VN = 0; VN < 6; VN++) this._partialLoadFile(eN[VN], VN, ON, nN, tN)
            }, hN.d.prototype._cascadeLoadImgs = function(NN, nN, eN, tN) {
              let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                VN = arguments.length > 5 ? arguments[5] : void 0;
              const uN = [];
              uN._internalCount = 0;
              for (let KN = 0; KN < 6; KN++) this._partialLoadImg(tN[KN], KN, uN, NN, nN, eN, ON, VN)
            }, hN.d.prototype._partialLoadImg = function(NN, nN, eN, tN, ON, VN) {
              let uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                KN = arguments.length > 7 ? arguments[7] : void 0;
              const HN = (0, jN.c)();
              (0, BN.t)(NN, (NN => {
                eN[nN] = NN, eN._internalCount++, tN && tN.removePendingData(HN), 6 === eN._internalCount && VN && VN(ON, eN)
              }), ((NN, nN) => {
                tN && tN.removePendingData(HN), uN && uN(NN, nN)
              }), tN ? tN.offlineProvider : null, KN), tN && tN.addPendingData(HN)
            }, hN.d.prototype.createCubeTextureBase = function(NN, nN, eN, tN) {
              let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                uN = arguments.length > 6 ? arguments[6] : void 0,
                KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                FN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                fN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                rN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                BN = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                jN = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                hN = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                RN = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const XN = rN || new dN.c(this, 7);
              XN.isCube = !0, XN.url = NN, XN.generateMipMaps = !tN, XN._lodGenerationScale = FN, XN._lodGenerationOffset = fN, XN._useSRGBBuffer = !!hN && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!tN), XN !== rN && (XN.label = NN.substring(0, 60)), this._doNotHandleContextLost || (XN._extension = KN, XN._files = eN, XN._buffer = RN);
              const YN = NN;
              this._transformTextureUrl && !rN && (NN = this._transformTextureUrl(NN));
              const gN = KN ?? function(NN) {
                  const nN = NN.split("?")[0],
                    eN = nN.lastIndexOf(".");
                  return eN > -1 ? nN.substring(eN).toLowerCase() : ""
                }(NN),
                JN = (0, TN.e)(gN),
                iN = (NN, nN) => {
                  XN.dispose(), VN ? VN(NN, nN) : NN && LN.c.Warn(NN)
                },
                wN = (VN, rN) => {
                  NN === YN ? VN && iN(VN.status + " " + VN.statusText, rN) : (LN.c.Warn(`Failed to load ${NN}, falling back to the ${YN}`), this.createCubeTextureBase(YN, nN, eN, !!tN, ON, iN, uN, KN, HN, FN, fN, XN, BN, jN, hN, RN))
                };
              if (JN) JN.then((tN => {
                const VN = NN => {
                  BN && BN(XN, NN), tN.loadCubeData(NN, XN, HN, ON, ((NN, nN) => {
                    iN(NN, nN)
                  }))
                };
                RN ? VN(RN) : eN && 6 === eN.length ? tN.supportCascades ? this._cascadeLoadFiles(nN, (NN => VN(NN.map((NN => new Uint8Array(NN))))), eN, iN) : iN("Textures type does not support cascades.") : this._loadFile(NN, (NN => VN(new Uint8Array(NN))), void 0, nN ? nN.offlineProvider || null : void 0, !0, wN)
              }));
              else {
                if (!eN || 0 === eN.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(nN, XN, ((NN, nN) => {
                  jN && jN(NN, nN)
                }), eN, iN)
              }
              return this._internalTexturesCache.push(XN), XN
            }), this.name = NN, this.url = NN, this._noMipmap = VN, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = uN.d.Identity(), this.coordinatesMode = HN.d.CUBIC_MODE;
            let lN = null;
            null === ON || Array.isArray(ON) ? (this._noMipmap = VN, this._format = XN, this._createPolynomials = JN, eN = ON, this._loaderOptions = ZN, this._useSRGBBuffer = QN, this._lodScale = iN, this._lodOffset = wN) : (eN = ON.extensions ?? null, this._noMipmap = ON.noMipmap ?? !1, KN = ON.files ?? null, lN = ON.buffer ?? null, this._format = ON.format ?? 5, YN = ON.prefiltered ?? !1, gN = ON.forcedExtension ?? null, this._createPolynomials = ON.createPolynomials ?? !1, this._lodScale = ON.lodScale ?? .8, this._lodOffset = ON.lodOffset ?? 0, this._loaderOptions = ON.loaderOptions, this._useSRGBBuffer = ON.useSRGBBuffer, this._sphericalPolynomialTargetSize = ON.sphericalPolynomialTargetSize ?? 0, FN = ON.onLoad ?? null, rN = ON.onError ?? null), (NN || KN) && this.updateURL(NN, gN, FN, YN, rN, eN, this.UW()?.useDelayedTextureLoading, KN, lN)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = NN), this.url = NN, nN && (this._forcedExtension = nN);
            const FN = NN.lastIndexOf("."),
              fN = nN || (FN > -1 ? NN.substring(FN).toLowerCase() : ""),
              rN = 0 === fN.indexOf(".dds"),
              dN = 0 === fN.indexOf(".env"),
              LN = 0 === fN.indexOf(".basis");
            if (dN ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = tN, tN && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), KN) this._files = KN;
            else if (LN || dN || rN || VN || (VN = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, VN) {
              for (let nN = 0; nN < VN.length; nN++) this._files.push(NN + VN[nN]);
              this._extensions = VN
            }
            this._buffer = HN, uN ? (this.delayLoadState = 4, this._delayedOnLoad = eN, this._delayedOnError = ON) : this._loadTexture(eN, ON)
          }
          delayLoad(NN) {
            4 === this.delayLoadState && (NN && (this._forcedExtension = NN), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(NN) {
            if (NN.updateFlag === this._textureMatrix.updateFlag) return;
            if (NN.isIdentity() !== this._textureMatrix.isIdentity() && this.UW()?.markAllMaterialsAsDirty(1, (NN => -1 !== NN.getActiveTextures().indexOf(this))), this._textureMatrix = NN, !this.UW()?.useRightHandedSystem) return;
            const nN = uN.m.AB[0],
              eN = uN.m.Quaternion[0],
              tN = uN.m.AB[1];
            this._textureMatrix.decompose(nN, eN, tN), eN.z *= -1, eN.w *= -1, uN.d.ComposeToRef(nN, eN, tN, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.UW()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const eN = this.UW(),
              tN = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const ON = () => {
                this.onLoadObservable.notifyObservers(this), tN && (tN.dispose(), this.UW()?.markAllMaterialsAsDirty(1)), NN && NN()
              },
              uN = (NN, eN) => {
                this._loadingError = !0, this._errorObject = {
                  message: NN,
                  exception: eN
                }, nN && nN(NN, eN), HN.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? VN.e.SetImmediate((() => ON())) : this._texture.onLoadedObservable.add((() => ON())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, eN, this._lodScale, this._lodOffset, NN, uN, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, eN, this._files, this._noMipmap, NN, uN, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let nN = 0;
            const eN = this.irradianceTexture,
              tN = rN.b.Clone((() => {
                const eN = new NN(this.url, this.UW() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return nN = eN.uniqueId, eN
              }), this);
            return tN.uniqueId = nN, eN && !this.irradianceTexture && (this.irradianceTexture = eN), tN
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.w)()], FN = [(0, ON.w)()], XN = [(0, ON.A)("rotationY")], YN = [(0, ON.A)("files")], gN = [(0, ON.A)("forcedExtension")], JN = [(0, ON.A)("extensions")], iN = [(0, ON.m)("textureMatrix")], wN = [(0, ON.m)("textureMatrixRefraction")], (0, tN.i)(NN, null, FN, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: NN => "boundingBoxSize" in NN,
              get: NN => NN.boundingBoxSize
            },
            metadata: VN
          }, null, bN), (0, tN.i)(NN, null, XN, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: NN => "rotationY" in NN,
              set: (NN, nN) => {
                NN.rotationY = nN
              }
            },
            metadata: VN
          }, null, bN), (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: NN => "url" in NN,
              get: NN => NN.url,
              set: (NN, nN) => {
                NN.url = nN
              }
            },
            metadata: VN
          }, GN, sN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: NN => "boundingBoxPosition" in NN,
              get: NN => NN.boundingBoxPosition,
              set: (NN, nN) => {
                NN.boundingBoxPosition = nN
              }
            },
            metadata: VN
          }, cN, oN), (0, tN.i)(null, null, YN, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: NN => "_files" in NN,
              get: NN => NN._files,
              set: (NN, nN) => {
                NN._files = nN
              }
            },
            metadata: VN
          }, yN, CN), (0, tN.i)(null, null, gN, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: NN => "_forcedExtension" in NN,
              get: NN => NN._forcedExtension,
              set: (NN, nN) => {
                NN._forcedExtension = nN
              }
            },
            metadata: VN
          }, MN, DN), (0, tN.i)(null, null, JN, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: NN => "_extensions" in NN,
              get: NN => NN._extensions,
              set: (NN, nN) => {
                NN._extensions = nN
              }
            },
            metadata: VN
          }, pN, vN), (0, tN.i)(null, null, iN, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: NN => "_textureMatrix" in NN,
              get: NN => NN._textureMatrix,
              set: (NN, nN) => {
                NN._textureMatrix = nN
              }
            },
            metadata: VN
          }, IN, SN), (0, tN.i)(null, null, wN, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: NN => "_textureMatrixRefraction" in NN,
              get: NN => NN._textureMatrixRefraction,
              set: (NN, nN) => {
                NN._textureMatrixRefraction = nN
              }
            },
            metadata: VN
          }, kN, UN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      YN = !1;

    function gN(NN, nN, eN) {
      let tN = "";
      for (const ON of NN) tN += ON;
      return new XN(tN, nN, null, eN, NN)
    }

    function JN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const ON = nN.useDelayedTextureLoading;
      nN.useDelayedTextureLoading = !1;
      const VN = new XN(NN, nN, null, !1, null, null, null, void 0, !0, eN, tN);
      return nN.useDelayedTextureLoading = ON, VN
    }

    function iN(NN, nN, eN) {
      const tN = rN.b.Parse((() => {
        let tN = !1;
        return NN.prefiltered && (tN = NN.prefiltered), new XN(eN + (NN.url ?? NN.name), nN, NN.extensions, !1, NN.files || null, null, null, void 0, tN, NN.forcedExtension)
      }), NN, nN);
      if (NN.boundingBoxPosition && (tN.boundingBoxPosition = uN.q.FromArray(NN.boundingBoxPosition)), NN.boundingBoxSize && (tN.boundingBoxSize = uN.q.FromArray(NN.boundingBoxSize)), NN.animations)
        for (let ON = 0; ON < NN.animations.length; ON++) {
          const nN = NN.animations[ON],
            eN = (0, FN.c)("BABYLON.Animation");
          eN && tN.animations.push(eN.Parse(nN))
        }
      return tN
    }
    YN || (YN = !0, XN.CreateFromImages = gN, XN.CreateFromPrefilteredData = JN, XN.Parse = iN, HN.d._CubeTextureParser = iN, (0, FN.e)("BABYLON.CubeTexture", XN))
  },
  45894: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN
    });
    var tN = eN(42991),
      ON = eN(45237),
      VN = eN(44715),
      uN = eN(44623),
      KN = eN(44616);
    let HN = !1;
    class FN extends ON.d {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          FN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          fN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          rN = arguments.length > 6 ? arguments[6] : void 0;
        const dN = !eN || eN._isScene;
        super(null, dN ? eN : eN?.VT, dN ? !tN : eN, rN, FN, void 0, void 0, void 0, void 0, fN), HN || (HN = !0, uN.ThinEngine.prototype.createDynamicTexture = function(NN, nN, eN, tN) {
          const ON = new KN.c(this, 4);
          return ON.baseWidth = NN, ON.baseHeight = nN, eN && (NN = this.needPOTTextures ? (0, VN.f)(NN, this._caps.maxTextureSize) : NN, nN = this.needPOTTextures ? (0, VN.f)(nN, this._caps.maxTextureSize) : nN), ON.width = NN, ON.height = nN, ON.isReady = !1, ON.generateMipMaps = eN, ON.samplingMode = tN, this.updateTextureSamplingMode(tN, ON), this._internalTexturesCache.push(ON), ON
        }, uN.ThinEngine.prototype.updateDynamicTexture = function(NN, nN, eN) {
          let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ON = arguments.length > 4 ? arguments[4] : void 0,
            VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!NN) return;
          const uN = this._gl,
            KN = uN.TEXTURE_2D,
            HN = this._bindTextureDirectly(KN, NN, !0, VN);
          this._unpackFlipY(void 0 === eN ? NN.invertY : eN), tN && uN.pixelStorei(uN.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const FN = this._getWebGLTextureType(NN.type),
            fN = this._getInternalFormat(ON || NN.format),
            rN = this._getRGBABufferInternalSizedFormat(NN.type, fN);
          uN.texImage2D(KN, 0, rN, fN, FN, nN), NN.generateMipMaps && uN.generateMipmap(KN), HN || this._bindTextureDirectly(KN, null), tN && uN.pixelStorei(uN.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), ON && (NN.format = ON), NN._dynamicTextureSource = nN, NN._premulAlpha = tN, NN.invertY = eN || !1, NN.isReady = !0
        }), this.name = NN, this.wrapU = ON.d.CLAMP_ADDRESSMODE, this.wrapV = ON.d.CLAMP_ADDRESSMODE, this._generateMipMaps = tN;
        const LN = this._getEngine();
        if (!LN) return;
        if (nN.getContext) this._canvas = nN, this._ownCanvas = !1, this._texture = LN.createDynamicTexture(this._canvas.width, this._canvas.height, tN, FN);
        else {
          this._canvas = LN.createCanvas(1, 1), this._ownCanvas = !0;
          const NN = nN;
          NN.width || 0 === NN.width ? this._texture = LN.createDynamicTexture(NN.width, NN.height, tN, FN) : this._texture = LN.createDynamicTexture(nN, nN, tN, FN)
        }
        const BN = this.getSize();
        this._canvas.width !== BN.width && (this._canvas.width = BN.width), this._canvas.height !== BN.height && (this._canvas.height = BN.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(NN) {
        this._canvas.width = NN.width, this._canvas.height = NN.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(NN.width, NN.height, this._generateMipMaps, this.samplingMode)
      }
      scale(NN) {
        const nN = this.getSize();
        nN.width *= NN, nN.height *= NN, this._recreate(nN)
      }
      scaleTo(NN, nN) {
        const eN = this.getSize();
        eN.width = NN, eN.height = nN, this._recreate(eN)
      }
      getContext() {
        return this._context
      }
      clear(NN) {
        const nN = this.getSize();
        NN && (this._context.fillStyle = NN), this._context.clearRect(0, 0, nN.width, nN.height)
      }
      update(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === NN || NN, nN, this._format || void 0, void 0, eN)
      }
      drawText(NN, nN, eN, tN, ON, VN, uN) {
        let KN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const HN = this.getSize();
        if (VN && (this._context.fillStyle = VN, this._context.fillRect(0, 0, HN.width, HN.height)), this._context.font = tN, null === nN || void 0 === nN) {
          const eN = this._context.measureText(NN);
          nN = (HN.width - eN.width) / 2
        }
        if (null === eN || void 0 === eN) {
          const NN = parseInt(tN.replace(/\D/g, ""));
          eN = HN.height / 2 + NN / 3.65
        }
        this._context.fillStyle = ON || "", this._context.fillText(NN, nN, eN), KN && this.update(uN)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const NN = this.UW();
        if (!NN) return this;
        const nN = this.getSize(),
          eN = new FN(this.name, nN, NN, this._generateMipMaps);
        return eN.hasAlpha = this.hasAlpha, eN.level = this.level, eN.wrapU = this.wrapU, eN.wrapV = this.wrapV, eN
      }
      serialize() {
        const NN = this.UW();
        NN && !NN.isReady() && tN.c.Warn("The scene must be ready before serializing the dynamic texture");
        const nN = super.serialize();
        return FN._IsCanvasElement(this._canvas) && (nN.base64String = this._canvas.toDataURL()), nN.invertY = this._invertY, nN.samplingMode = this.samplingMode, nN
      }
      static _IsCanvasElement(NN) {
        return void 0 !== NN.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45867: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(45237);
    class ON extends tN.d {
      get depth() {
        return this._depth
      }
      constructor(NN, nN, eN, ON, VN, uN) {
        let KN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          HN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : tN.d.TRILINEAR_SAMPLINGMODE,
          fN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          rN = arguments.length > 10 ? arguments[10] : void 0,
          dN = arguments.length > 11 ? arguments[11] : void 0;
        super(null, uN, !KN, HN), this.format = VN, this._texture = uN.zB().createRawTexture2DArray(NN, nN, eN, ON, VN, KN, HN, FN, null, fN, rN ?? 0, dN), this._depth = ON, this.is2DArray = !0
      }
      update(NN) {
        this.updateMipLevel(NN, 0)
      }
      updateMipLevel(NN, nN) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, NN, this._texture.format, this._texture.invertY, null, this._texture.type, nN)
      }
      static CreateRGBATexture(NN, nN, eN, tN, VN) {
        return new ON(NN, nN, eN, tN, 5, VN, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45861: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN.b
    });
    var tN = eN(45132);
    (0, tN.d)()
  },
  44862: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN.h
    });
    var tN = eN(44867);
    (0, tN.d)()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);