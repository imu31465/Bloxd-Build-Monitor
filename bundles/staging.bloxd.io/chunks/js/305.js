export const id = 305;
export const ids = [305];
export const modules = {
  43251: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => Qe
    });
    var Be = Pe(41287),
      fe = Pe(43032),
      Ee = Pe(43218),
      Ne = {};
    class Qe {
      constructor(ee) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
      }
      add(ee) {
        const Me = ee.getSimpleName();
        this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(this.noPreventDefault))
      }
      remove(ee) {
        for (const Me in this.attached) {
          const Pe = this.attached[Me];
          if (Pe === ee) return Pe.detachControl(), Pe.camera = null, delete this.attached[Me], void this.rebuildInputCheck()
        }
      }
      removeByType(ee) {
        for (const Me in this.attached) {
          const Pe = this.attached[Me];
          Pe.getClassName() === ee && (Pe.detachControl(), Pe.camera = null, delete this.attached[Me], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ee) {
        const Me = this.checkInputs;
        return () => {
          Me(), ee()
        }
      }
      attachInput(ee) {
        this.attachedToElement && ee.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ee = !Ee.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
          for (const Me in this.attached) this.attached[Me].attachControl(ee)
        }
      }
      detachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Me in this.attached) this.attached[Me].detachControl(), ee && (this.attached[Me].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ee in this.attached) {
          const Me = this.attached[ee];
          Me.checkInputs && (this.checkInputs = this._addCheckInputs(Me.checkInputs.bind(Me)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ee) {
        const Me = {};
        for (const Pe in this.attached) {
          const ee = this.attached[Pe],
            Be = fe.e.Serialize(ee);
          Me[ee.getClassName()] = Be
        }
        ee.inputsmgr = Me
      }
      parse(ee) {
        const Me = ee.inputsmgr;
        if (Me) {
          this.clear();
          for (const ee in Me) {
            const Pe = Ne[ee];
            if (Pe) {
              const Be = Me[ee],
                Ee = fe.e.Parse((() => new Pe), Be, null);
              this.add(Ee)
            }
          }
        } else
          for (const Pe in this.attached) {
            const Me = Ne[this.attached[Pe].getClassName()];
            if (Me) {
              const Be = fe.e.Parse((() => new Me), ee, null);
              this.remove(this.attached[Pe]), this.add(Be)
            }
          }
      }
    }
  },
  43926: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ze
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(42909),
      Ne = Pe(39549),
      Qe = Pe(43001),
      Fe = Pe(43489),
      ge = Pe(39593),
      Ue = Pe(39579),
      Ke = Pe(43032),
      ke = Pe(42853),
      ie = Pe(41287),
      de = Pe(43056),
      me = Pe(40391),
      Oe = Pe(43094);
    var Re = Pe(42912);
    let ue = !1;
    let Ze = (() => {
        var ee;
        let Me, Pe, ge, Ze, Se, re, Ie, De, be, ve = Qe.b,
          ne = [],
          Ae = [],
          ae = [],
          oe = [],
          we = [],
          Je = [],
          Xe = [],
          le = [],
          Ge = [],
          Ve = [],
          ye = [],
          Le = [],
          Ce = [],
          We = [],
          Ye = [];
        return ee = class extends ve {
          set boundingBoxSize(ee) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
            this._boundingBoxSize = ee;
            const Me = this.oW();
            Me && Me.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ee) {
            this._rotationY = ee, this.setReflectionTextureMatrix(Ne.e.RotationY(this._rotationY))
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
          constructor(ee, Me) {
            let Pe, fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ee = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              ge = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ze = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Se = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ie = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              De = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              be = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ve = arguments.length > 13 ? arguments[13] : void 0,
              Te = arguments.length > 14 ? arguments[14] : void 0;
            super(Me), this._delayedOnLoad = (0, Be.m)(this, ne), this.onLoadObservable = new Ue.d, this.url = (0, Be.m)(this, Ae, void 0), this.boundingBoxPosition = ((0, Be.m)(this, ae), (0, Be.m)(this, oe, Ne.v.Zero())), this._boundingBoxSize = (0, Be.m)(this, we), this._rotationY = 0, this._files = (0, Be.m)(this, Je, null), this._forcedExtension = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, null)), this._extensions = ((0, Be.m)(this, Ge), (0, Be.m)(this, Ve, null)), this._textureMatrix = ((0, Be.m)(this, ye), (0, Be.m)(this, Le, void 0)), this._textureMatrixRefraction = ((0, Be.m)(this, Ce), (0, Be.m)(this, We, new Ne.e)), this._format = (0, Be.m)(this, Ye), this._buffer = null, ue || (ue = !0, Re.b.prototype._partialLoadFile = function(ee, Me, Pe, Be) {
              let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ee, (ee => {
                Pe[Me] = ee, Pe._internalCount++, 6 === Pe._internalCount && Be(Pe)
              }), void 0, void 0, !0, ((ee, Me) => {
                fe && ee && fe(ee.status + " " + ee.statusText, Me)
              }))
            }, Re.b.prototype._cascadeLoadFiles = function(ee, Me, Pe) {
              let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const fe = [];
              fe._internalCount = 0;
              for (let Ee = 0; Ee < 6; Ee++) this._partialLoadFile(Pe[Ee], Ee, fe, Me, Be)
            }, Re.b.prototype._cascadeLoadImgs = function(ee, Me, Pe, Be) {
              let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ee = arguments.length > 5 ? arguments[5] : void 0;
              const Ne = [];
              Ne._internalCount = 0;
              for (let Qe = 0; Qe < 6; Qe++) this._partialLoadImg(Be[Qe], Qe, Ne, ee, Me, Pe, fe, Ee)
            }, Re.b.prototype._partialLoadImg = function(ee, Me, Pe, Be, fe, Ee) {
              let Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Qe = arguments.length > 7 ? arguments[7] : void 0;
              const Fe = (0, me.e)();
              (0, de.n)(ee, (ee => {
                Pe[Me] = ee, Pe._internalCount++, Be && Be.removePendingData(Fe), 6 === Pe._internalCount && Ee && Ee(fe, Pe)
              }), ((ee, Me) => {
                Be && Be.removePendingData(Fe), Ne && Ne(ee, Me)
              }), Be ? Be.offlineProvider : null, Qe), Be && Be.addPendingData(Fe)
            }, Re.b.prototype.createCubeTextureBase = function(ee, Me, Pe, Be) {
              let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Ne = arguments.length > 6 ? arguments[6] : void 0,
                Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                ge = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Ue = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Ke = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                de = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                me = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Re = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                ue = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Ze = Ke || new ke.b(this, 7);
              Ze.isCube = !0, Ze.url = ee, Ze.generateMipMaps = !Be, Ze._lodGenerationScale = ge, Ze._lodGenerationOffset = Ue, Ze._useSRGBBuffer = !!Re && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Be), Ze !== Ke && (Ze.label = ee.substring(0, 60)), this._doNotHandleContextLost || (Ze._extension = Qe, Ze._files = Pe, Ze._buffer = ue);
              const Se = ee;
              this._transformTextureUrl && !Ke && (ee = this._transformTextureUrl(ee));
              const re = Qe ?? function(ee) {
                  const Me = ee.split("?")[0],
                    Pe = Me.lastIndexOf(".");
                  return Pe > -1 ? Me.substring(Pe).toLowerCase() : ""
                }(ee),
                Ie = (0, Oe.d)(re),
                De = (ee, Me) => {
                  Ze.dispose(), Ee ? Ee(ee, Me) : ee && ie.d.Warn(ee)
                },
                be = (Ee, Ke) => {
                  ee === Se ? Ee && De(Ee.status + " " + Ee.statusText, Ke) : (ie.d.Warn(`Failed to load ${ee}, falling back to the ${Se}`), this.createCubeTextureBase(Se, Me, Pe, !!Be, fe, De, Ne, Qe, Fe, ge, Ue, Ze, de, me, Re, ue))
                };
              if (Ie) Ie.then((Be => {
                const Ee = ee => {
                  de && de(Ze, ee), Be.loadCubeData(ee, Ze, Fe, fe, ((ee, Me) => {
                    De(ee, Me)
                  }))
                };
                ue ? Ee(ue) : Pe && 6 === Pe.length ? Be.supportCascades ? this._cascadeLoadFiles(Me, (ee => Ee(ee.map((ee => new Uint8Array(ee))))), Pe, De) : De("Textures type does not support cascades.") : this._loadFile(ee, (ee => Ee(new Uint8Array(ee))), void 0, Me ? Me.offlineProvider || null : void 0, !0, be)
              }));
              else {
                if (!Pe || 0 === Pe.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Me, Ze, ((ee, Me) => {
                  me && me(ee, Me)
                }), Pe, De)
              }
              return this._internalTexturesCache.push(Ze), Ze
            }), this.name = ee, this.url = ee, this._noMipmap = Ee, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ne.e.Identity(), this.coordinatesMode = Fe.d.CUBIC_MODE;
            let xe = null;
            null === fe || Array.isArray(fe) ? (this._noMipmap = Ee, this._format = Ze, this._createPolynomials = Ie, Pe = fe, this._loaderOptions = ve, this._useSRGBBuffer = Te, this._lodScale = De, this._lodOffset = be) : (Pe = fe.extensions ?? null, this._noMipmap = fe.noMipmap ?? !1, Qe = fe.files ?? null, xe = fe.buffer ?? null, this._format = fe.format ?? 5, Se = fe.prefiltered ?? !1, re = fe.forcedExtension ?? null, this._createPolynomials = fe.createPolynomials ?? !1, this._lodScale = fe.lodScale ?? .8, this._lodOffset = fe.lodOffset ?? 0, this._loaderOptions = fe.loaderOptions, this._useSRGBBuffer = fe.useSRGBBuffer, this._sphericalPolynomialTargetSize = fe.sphericalPolynomialTargetSize ?? 0, ge = fe.onLoad ?? null, Ke = fe.onError ?? null), (ee || Qe) && this.updateURL(ee, re, ge, Se, Ke, Pe, this.oW()?.useDelayedTextureLoading, Qe, xe)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, Me && (this._forcedExtension = Me);
            const ge = ee.lastIndexOf("."),
              Ue = Me || (ge > -1 ? ee.substring(ge).toLowerCase() : ""),
              Ke = 0 === Ue.indexOf(".dds"),
              ke = 0 === Ue.indexOf(".env"),
              ie = 0 === Ue.indexOf(".basis");
            if (ke ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Be, Be && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Qe) this._files = Qe;
            else if (ie || ke || Ke || Ee || (Ee = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Ee) {
              for (let Me = 0; Me < Ee.length; Me++) this._files.push(ee + Ee[Me]);
              this._extensions = Ee
            }
            this._buffer = Fe, Ne ? (this.delayLoadState = 4, this._delayedOnLoad = Pe, this._delayedOnError = fe) : this._loadTexture(Pe, fe)
          }
          delayLoad(ee) {
            4 === this.delayLoadState && (ee && (this._forcedExtension = ee), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ee) {
            if (ee.updateFlag === this._textureMatrix.updateFlag) return;
            if (ee.isIdentity() !== this._textureMatrix.isIdentity() && this.oW()?.markAllMaterialsAsDirty(1, (ee => -1 !== ee.getActiveTextures().indexOf(this))), this._textureMatrix = ee, !this.oW()?.useRightHandedSystem) return;
            const Me = Ne.o.qd[0],
              Pe = Ne.o.Quaternion[0],
              Be = Ne.o.qd[1];
            this._textureMatrix.decompose(Me, Pe, Be), Pe.z *= -1, Pe.w *= -1, Ne.e.ComposeToRef(Me, Pe, Be, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.oW()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Pe = this.oW(),
              Be = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const fe = () => {
                this.onLoadObservable.notifyObservers(this), Be && (Be.dispose(), this.oW()?.markAllMaterialsAsDirty(1)), ee && ee()
              },
              Ne = (ee, Pe) => {
                this._loadingError = !0, this._errorObject = {
                  message: ee,
                  exception: Pe
                }, Me && Me(ee, Pe), Fe.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Ee.e.SetImmediate((() => fe())) : this._texture.onLoadedObservable.add((() => fe())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Pe, this._lodScale, this._lodOffset, ee, Ne, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Pe, this._files, this._noMipmap, ee, Ne, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Me = 0;
            const Pe = this.irradianceTexture,
              Be = Ke.e.Clone((() => {
                const Pe = new ee(this.url, this.oW() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Me = Pe.uniqueId, Pe
              }), this);
            return Be.uniqueId = Me, Pe && !this.irradianceTexture && (this.irradianceTexture = Pe), Be
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(ve[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.H)()], ge = [(0, fe.H)()], Ze = [(0, fe.L)("rotationY")], Se = [(0, fe.L)("files")], re = [(0, fe.L)("forcedExtension")], Ie = [(0, fe.L)("extensions")], De = [(0, fe.q)("textureMatrix")], be = [(0, fe.q)("textureMatrixRefraction")], (0, Be.j)(ee, null, ge, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxSize" in ee,
              get: ee => ee.boundingBoxSize
            },
            metadata: Ee
          }, null, ne), (0, Be.j)(ee, null, Ze, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ee => "rotationY" in ee,
              set: (ee, Me) => {
                ee.rotationY = Me
              }
            },
            metadata: Ee
          }, null, ne), (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Me) => {
                ee.url = Me
              }
            },
            metadata: Ee
          }, Ae, ae), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxPosition" in ee,
              get: ee => ee.boundingBoxPosition,
              set: (ee, Me) => {
                ee.boundingBoxPosition = Me
              }
            },
            metadata: Ee
          }, oe, we), (0, Be.j)(null, null, Se, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ee => "_files" in ee,
              get: ee => ee._files,
              set: (ee, Me) => {
                ee._files = Me
              }
            },
            metadata: Ee
          }, Je, Xe), (0, Be.j)(null, null, re, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ee => "_forcedExtension" in ee,
              get: ee => ee._forcedExtension,
              set: (ee, Me) => {
                ee._forcedExtension = Me
              }
            },
            metadata: Ee
          }, le, Ge), (0, Be.j)(null, null, Ie, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "_extensions" in ee,
              get: ee => ee._extensions,
              set: (ee, Me) => {
                ee._extensions = Me
              }
            },
            metadata: Ee
          }, Ve, ye), (0, Be.j)(null, null, De, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrix" in ee,
              get: ee => ee._textureMatrix,
              set: (ee, Me) => {
                ee._textureMatrix = Me
              }
            },
            metadata: Ee
          }, Le, Ce), (0, Be.j)(null, null, be, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrixRefraction" in ee,
              get: ee => ee._textureMatrixRefraction,
              set: (ee, Me) => {
                ee._textureMatrixRefraction = Me
              }
            },
            metadata: Ee
          }, We, Ye), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Se = !1;

    function re(ee, Me, Pe) {
      let Be = "";
      for (const fe of ee) Be += fe;
      return new Ze(Be, Me, null, Pe, ee)
    }

    function Ie(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const fe = Me.useDelayedTextureLoading;
      Me.useDelayedTextureLoading = !1;
      const Ee = new Ze(ee, Me, null, !1, null, null, null, void 0, !0, Pe, Be);
      return Me.useDelayedTextureLoading = fe, Ee
    }

    function De(ee, Me, Pe) {
      const Be = Ke.e.Parse((() => {
        let Be = !1;
        return ee.prefiltered && (Be = ee.prefiltered), new Ze(Pe + (ee.url ?? ee.name), Me, ee.extensions, !1, ee.files || null, null, null, void 0, Be, ee.forcedExtension)
      }), ee, Me);
      if (ee.boundingBoxPosition && (Be.boundingBoxPosition = Ne.v.FromArray(ee.boundingBoxPosition)), ee.boundingBoxSize && (Be.boundingBoxSize = Ne.v.FromArray(ee.boundingBoxSize)), ee.animations)
        for (let fe = 0; fe < ee.animations.length; fe++) {
          const Me = ee.animations[fe],
            Pe = (0, ge.e)("BABYLON.Animation");
          Pe && Be.animations.push(Pe.Parse(Me))
        }
      return Be
    }
    Se || (Se = !0, Ze.CreateFromImages = re, Ze.CreateFromPrefilteredData = Ie, Ze.Parse = De, Fe.d._CubeTextureParser = De, (0, ge.h)("BABYLON.CubeTexture", Ze))
  },
  43964: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge
    });
    var Be = Pe(41287),
      fe = Pe(43489),
      Ee = Pe(42944),
      Ne = Pe(42864),
      Qe = Pe(42853);
    let Fe = !1;
    class ge extends fe.d {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ge = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Ke = arguments.length > 6 ? arguments[6] : void 0;
        const ke = !Pe || Pe._isScene;
        super(null, ke ? Pe : Pe?.PO, ke ? !Be : Pe, Ke, ge, void 0, void 0, void 0, void 0, Ue), Fe || (Fe = !0, Ne.ThinEngine.prototype.createDynamicTexture = function(ee, Me, Pe, Be) {
          const fe = new Qe.b(this, 4);
          return fe.baseWidth = ee, fe.baseHeight = Me, Pe && (ee = this.needPOTTextures ? (0, Ee.f)(ee, this._caps.maxTextureSize) : ee, Me = this.needPOTTextures ? (0, Ee.f)(Me, this._caps.maxTextureSize) : Me), fe.width = ee, fe.height = Me, fe.isReady = !1, fe.generateMipMaps = Pe, fe.samplingMode = Be, this.updateTextureSamplingMode(Be, fe), this._internalTexturesCache.push(fe), fe
        }, Ne.ThinEngine.prototype.updateDynamicTexture = function(ee, Me, Pe) {
          let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            fe = arguments.length > 4 ? arguments[4] : void 0,
            Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ee) return;
          const Ne = this._gl,
            Qe = Ne.TEXTURE_2D,
            Fe = this._bindTextureDirectly(Qe, ee, !0, Ee);
          this._unpackFlipY(void 0 === Pe ? ee.invertY : Pe), Be && Ne.pixelStorei(Ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const ge = this._getWebGLTextureType(ee.type),
            Ue = this._getInternalFormat(fe || ee.format),
            Ke = this._getRGBABufferInternalSizedFormat(ee.type, Ue);
          Ne.texImage2D(Qe, 0, Ke, Ue, ge, Me), ee.generateMipMaps && Ne.generateMipmap(Qe), Fe || this._bindTextureDirectly(Qe, null), Be && Ne.pixelStorei(Ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), fe && (ee.format = fe), ee._dynamicTextureSource = Me, ee._premulAlpha = Be, ee.invertY = Pe || !1, ee.isReady = !0
        }), this.name = ee, this.wrapU = fe.d.CLAMP_ADDRESSMODE, this.wrapV = fe.d.CLAMP_ADDRESSMODE, this._generateMipMaps = Be;
        const ie = this._getEngine();
        if (!ie) return;
        if (Me.getContext) this._canvas = Me, this._ownCanvas = !1, this._texture = ie.createDynamicTexture(this._canvas.width, this._canvas.height, Be, ge);
        else {
          this._canvas = ie.createCanvas(1, 1), this._ownCanvas = !0;
          const ee = Me;
          ee.width || 0 === ee.width ? this._texture = ie.createDynamicTexture(ee.width, ee.height, Be, ge) : this._texture = ie.createDynamicTexture(Me, Me, Be, ge)
        }
        const de = this.getSize();
        this._canvas.width !== de.width && (this._canvas.width = de.width), this._canvas.height !== de.height && (this._canvas.height = de.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(ee) {
        this._canvas.width = ee.width, this._canvas.height = ee.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ee.width, ee.height, this._generateMipMaps, this.samplingMode)
      }
      scale(ee) {
        const Me = this.getSize();
        Me.width *= ee, Me.height *= ee, this._recreate(Me)
      }
      scaleTo(ee, Me) {
        const Pe = this.getSize();
        Pe.width = ee, Pe.height = Me, this._recreate(Pe)
      }
      getContext() {
        return this._context
      }
      clear(ee) {
        const Me = this.getSize();
        ee && (this._context.fillStyle = ee), this._context.clearRect(0, 0, Me.width, Me.height)
      }
      update(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ee || ee, Me, this._format || void 0, void 0, Pe)
      }
      drawText(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Fe = this.getSize();
        if (Ee && (this._context.fillStyle = Ee, this._context.fillRect(0, 0, Fe.width, Fe.height)), this._context.font = Be, null === Me || void 0 === Me) {
          const Pe = this._context.measureText(ee);
          Me = (Fe.width - Pe.width) / 2
        }
        if (null === Pe || void 0 === Pe) {
          const ee = parseInt(Be.replace(/\D/g, ""));
          Pe = Fe.height / 2 + ee / 3.65
        }
        this._context.fillStyle = fe || "", this._context.fillText(ee, Me, Pe), Qe && this.update(Ne)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ee = this.oW();
        if (!ee) return this;
        const Me = this.getSize(),
          Pe = new ge(this.name, Me, ee, this._generateMipMaps);
        return Pe.hasAlpha = this.hasAlpha, Pe.level = this.level, Pe.wrapU = this.wrapU, Pe.wrapV = this.wrapV, Pe
      }
      serialize() {
        const ee = this.oW();
        ee && !ee.isReady() && Be.d.Warn("The scene must be ready before serializing the dynamic texture");
        const Me = super.serialize();
        return ge._IsCanvasElement(this._canvas) && (Me.base64String = this._canvas.toDataURL()), Me.invertY = this._invertY, Me.samplingMode = this.samplingMode, Me
      }
      static _IsCanvasElement(ee) {
        return void 0 !== ee.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43939: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    var Be = Pe(43489);
    class fe extends Be.d {
      get depth() {
        return this._depth
      }
      constructor(ee, Me, Pe, fe, Ee, Ne) {
        let Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Be.d.TRILINEAR_SAMPLINGMODE,
          Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ke = arguments.length > 10 ? arguments[10] : void 0,
          ke = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Ne, !Qe, Fe), this.format = Ee, this._texture = Ne.xd().createRawTexture2DArray(ee, Me, Pe, fe, Ee, Qe, Fe, ge, null, Ue, Ke ?? 0, ke), this._depth = fe, this.is2DArray = !0
      }
      update(ee) {
        this.updateMipLevel(ee, 0)
      }
      updateMipLevel(ee, Me) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, Me)
      }
      static CreateRGBATexture(ee, Me, Pe, Be, Ee) {
        return new fe(ee, Me, Pe, Be, 5, Ee, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43936: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be.d
    });
    var Be = Pe(43365);
    (0, Be.e)()
  },
  43098: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.d
    });
    var Be = Pe(43100);
    (0, Be.b)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);