export const id = 327;
export const ids = [327];
export const modules = {
  44665: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ne
    });
    var le = je(42668),
      Me = je(44441),
      ae = je(44635),
      Re = {};
    class ne {
      constructor(ee) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
      }
      add(ee) {
        const Qe = ee.getSimpleName();
        this.attached[Qe] ? le.d.Warn("camera input of type " + Qe + " already exists on camera") : (this.attached[Qe] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(this.noPreventDefault))
      }
      remove(ee) {
        for (const Qe in this.attached) {
          const je = this.attached[Qe];
          if (je === ee) return je.detachControl(), je.camera = null, delete this.attached[Qe], void this.rebuildInputCheck()
        }
      }
      removeByType(ee) {
        for (const Qe in this.attached) {
          const je = this.attached[Qe];
          je.getClassName() === ee && (je.detachControl(), je.camera = null, delete this.attached[Qe], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ee) {
        const Qe = this.checkInputs;
        return () => {
          Qe(), ee()
        }
      }
      attachInput(ee) {
        this.attachedToElement && ee.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ee = !ae.b.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
          for (const Qe in this.attached) this.attached[Qe].attachControl(ee)
        }
      }
      detachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qe in this.attached) this.attached[Qe].detachControl(), ee && (this.attached[Qe].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ee in this.attached) {
          const Qe = this.attached[ee];
          Qe.checkInputs && (this.checkInputs = this._addCheckInputs(Qe.checkInputs.bind(Qe)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ee) {
        const Qe = {};
        for (const je in this.attached) {
          const ee = this.attached[je],
            le = Me.c.Serialize(ee);
          Qe[ee.getClassName()] = le
        }
        ee.inputsmgr = Qe
      }
      parse(ee) {
        const Qe = ee.inputsmgr;
        if (Qe) {
          this.clear();
          for (const ee in Qe) {
            const je = Re[ee];
            if (je) {
              const le = Qe[ee],
                ae = Me.c.Parse((() => new je), le, null);
              this.add(ae)
            }
          }
        } else
          for (const je in this.attached) {
            const Qe = Re[this.attached[je].getClassName()];
            if (Qe) {
              const le = Me.c.Parse((() => new Qe), ee, null);
              this.remove(this.attached[je]), this.add(le)
            }
          }
      }
    }
  },
  45550: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => pe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44319),
      Re = je(40916),
      ne = je(44410),
      Ye = je(44912),
      re = je(40959),
      oe = je(40942),
      Ke = je(44441),
      ie = je(44266),
      Ae = je(42668),
      we = je(44462),
      fe = je(41789),
      Ne = je(44499);
    var Pe = je(44325);
    let me = !1;
    let pe = (() => {
        var ee;
        let Qe, je, re, pe, ce, ve, Se, he, Ge, Fe = ne.c,
          ge = [],
          te = [],
          Be = [],
          ze = [],
          Le = [],
          Te = [],
          Ue = [],
          qe = [],
          Je = [],
          We = [],
          Ce = [],
          ye = [],
          Ie = [],
          He = [],
          se = [];
        return ee = class extends Fe {
          set boundingBoxSize(ee) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
            this._boundingBoxSize = ee;
            const Qe = this.yE();
            Qe && Qe.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ee) {
            this._rotationY = ee, this.setReflectionTextureMatrix(Re.b.RotationY(this._rotationY))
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
          constructor(ee, Qe) {
            let je, Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ae = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              pe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              ce = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              ve = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Se = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              he = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Ge = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Fe = arguments.length > 13 ? arguments[13] : void 0,
              be = arguments.length > 14 ? arguments[14] : void 0;
            super(Qe), this._delayedOnLoad = (0, le.k)(this, ge), this.onLoadObservable = new oe.e, this.url = (0, le.k)(this, te, void 0), this.boundingBoxPosition = ((0, le.k)(this, Be), (0, le.k)(this, ze, Re.q.Zero())), this._boundingBoxSize = (0, le.k)(this, Le), this._rotationY = 0, this._files = (0, le.k)(this, Te, null), this._forcedExtension = ((0, le.k)(this, Ue), (0, le.k)(this, qe, null)), this._extensions = ((0, le.k)(this, Je), (0, le.k)(this, We, null)), this._textureMatrix = ((0, le.k)(this, Ce), (0, le.k)(this, ye, void 0)), this._textureMatrixRefraction = ((0, le.k)(this, Ie), (0, le.k)(this, He, new Re.b)), this._format = (0, le.k)(this, se), this._buffer = null, me || (me = !0, Pe.c.prototype._partialLoadFile = function(ee, Qe, je, le) {
              let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ee, (ee => {
                je[Qe] = ee, je._internalCount++, 6 === je._internalCount && le(je)
              }), void 0, void 0, !0, ((ee, Qe) => {
                Me && ee && Me(ee.status + " " + ee.statusText, Qe)
              }))
            }, Pe.c.prototype._cascadeLoadFiles = function(ee, Qe, je) {
              let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Me = [];
              Me._internalCount = 0;
              for (let ae = 0; ae < 6; ae++) this._partialLoadFile(je[ae], ae, Me, Qe, le)
            }, Pe.c.prototype._cascadeLoadImgs = function(ee, Qe, je, le) {
              let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                ae = arguments.length > 5 ? arguments[5] : void 0;
              const Re = [];
              Re._internalCount = 0;
              for (let ne = 0; ne < 6; ne++) this._partialLoadImg(le[ne], ne, Re, ee, Qe, je, Me, ae)
            }, Pe.c.prototype._partialLoadImg = function(ee, Qe, je, le, Me, ae) {
              let Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                ne = arguments.length > 7 ? arguments[7] : void 0;
              const Ye = (0, fe.d)();
              (0, we.p)(ee, (ee => {
                je[Qe] = ee, je._internalCount++, le && le.removePendingData(Ye), 6 === je._internalCount && ae && ae(Me, je)
              }), ((ee, Qe) => {
                le && le.removePendingData(Ye), Re && Re(ee, Qe)
              }), le ? le.offlineProvider : null, ne), le && le.addPendingData(Ye)
            }, Pe.c.prototype.createCubeTextureBase = function(ee, Qe, je, le) {
              let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Re = arguments.length > 6 ? arguments[6] : void 0,
                ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                oe = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Ke = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                we = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                fe = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Pe = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                me = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const pe = Ke || new ie.c(this, 7);
              pe.isCube = !0, pe.url = ee, pe.generateMipMaps = !le, pe._lodGenerationScale = re, pe._lodGenerationOffset = oe, pe._useSRGBBuffer = !!Pe && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!le), pe !== Ke && (pe.label = ee.substring(0, 60)), this._doNotHandleContextLost || (pe._extension = ne, pe._files = je, pe._buffer = me);
              const ce = ee;
              this._transformTextureUrl && !Ke && (ee = this._transformTextureUrl(ee));
              const ve = ne ?? function(ee) {
                  const Qe = ee.split("?")[0],
                    je = Qe.lastIndexOf(".");
                  return je > -1 ? Qe.substring(je).toLowerCase() : ""
                }(ee),
                Se = (0, Ne.d)(ve),
                he = (ee, Qe) => {
                  pe.dispose(), ae ? ae(ee, Qe) : ee && Ae.d.Warn(ee)
                },
                Ge = (ae, Ke) => {
                  ee === ce ? ae && he(ae.status + " " + ae.statusText, Ke) : (Ae.d.Warn(`Failed to load ${ee}, falling back to the ${ce}`), this.createCubeTextureBase(ce, Qe, je, !!le, Me, he, Re, ne, Ye, re, oe, pe, we, fe, Pe, me))
                };
              if (Se) Se.then((le => {
                const ae = ee => {
                  we && we(pe, ee), le.loadCubeData(ee, pe, Ye, Me, ((ee, Qe) => {
                    he(ee, Qe)
                  }))
                };
                me ? ae(me) : je && 6 === je.length ? le.supportCascades ? this._cascadeLoadFiles(Qe, (ee => ae(ee.map((ee => new Uint8Array(ee))))), je, he) : he("Textures type does not support cascades.") : this._loadFile(ee, (ee => ae(new Uint8Array(ee))), void 0, Qe ? Qe.offlineProvider || null : void 0, !0, Ge)
              }));
              else {
                if (!je || 0 === je.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Qe, pe, ((ee, Qe) => {
                  fe && fe(ee, Qe)
                }), je, he)
              }
              return this._internalTexturesCache.push(pe), pe
            }), this.name = ee, this.url = ee, this._noMipmap = ae, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Re.b.Identity(), this.coordinatesMode = Ye.d.CUBIC_MODE;
            let de = null;
            null === Me || Array.isArray(Me) ? (this._noMipmap = ae, this._format = pe, this._createPolynomials = Se, je = Me, this._loaderOptions = Fe, this._useSRGBBuffer = be, this._lodScale = he, this._lodOffset = Ge) : (je = Me.extensions ?? null, this._noMipmap = Me.noMipmap ?? !1, ne = Me.files ?? null, de = Me.buffer ?? null, this._format = Me.format ?? 5, ce = Me.prefiltered ?? !1, ve = Me.forcedExtension ?? null, this._createPolynomials = Me.createPolynomials ?? !1, this._lodScale = Me.lodScale ?? .8, this._lodOffset = Me.lodOffset ?? 0, this._loaderOptions = Me.loaderOptions, this._useSRGBBuffer = Me.useSRGBBuffer, this._sphericalPolynomialTargetSize = Me.sphericalPolynomialTargetSize ?? 0, re = Me.onLoad ?? null, Ke = Me.onError ?? null), (ee || ne) && this.updateURL(ee, ve, re, ce, Ke, je, this.yE()?.useDelayedTextureLoading, ne, de)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, Qe && (this._forcedExtension = Qe);
            const re = ee.lastIndexOf("."),
              oe = Qe || (re > -1 ? ee.substring(re).toLowerCase() : ""),
              Ke = 0 === oe.indexOf(".dds"),
              ie = 0 === oe.indexOf(".env"),
              Ae = 0 === oe.indexOf(".basis");
            if (ie ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = le, le && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), ne) this._files = ne;
            else if (Ae || ie || Ke || ae || (ae = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, ae) {
              for (let Qe = 0; Qe < ae.length; Qe++) this._files.push(ee + ae[Qe]);
              this._extensions = ae
            }
            this._buffer = Ye, Re ? (this.delayLoadState = 4, this._delayedOnLoad = je, this._delayedOnError = Me) : this._loadTexture(je, Me)
          }
          delayLoad(ee) {
            4 === this.delayLoadState && (ee && (this._forcedExtension = ee), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ee) {
            if (ee.updateFlag === this._textureMatrix.updateFlag) return;
            if (ee.isIdentity() !== this._textureMatrix.isIdentity() && this.yE()?.markAllMaterialsAsDirty(1, (ee => -1 !== ee.getActiveTextures().indexOf(this))), this._textureMatrix = ee, !this.yE()?.useRightHandedSystem) return;
            const Qe = Re.m.Qf[0],
              je = Re.m.Quaternion[0],
              le = Re.m.Qf[1];
            this._textureMatrix.decompose(Qe, je, le), je.z *= -1, je.w *= -1, Re.b.ComposeToRef(Qe, je, le, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.yE()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const je = this.yE(),
              le = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Me = () => {
                this.onLoadObservable.notifyObservers(this), le && (le.dispose(), this.yE()?.markAllMaterialsAsDirty(1)), ee && ee()
              },
              Re = (ee, je) => {
                this._loadingError = !0, this._errorObject = {
                  message: ee,
                  exception: je
                }, Qe && Qe(ee, je), Ye.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? ae.e.SetImmediate((() => Me())) : this._texture.onLoadedObservable.add((() => Me())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, je, this._lodScale, this._lodOffset, ee, Re, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, je, this._files, this._noMipmap, ee, Re, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Qe = 0;
            const je = this.irradianceTexture,
              le = Ke.c.Clone((() => {
                const je = new ee(this.url, this.yE() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Qe = je.uniqueId, je
              }), this);
            return le.uniqueId = Qe, je && !this.irradianceTexture && (this.irradianceTexture = je), le
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.G)()], re = [(0, Me.G)()], pe = [(0, Me.J)("rotationY")], ce = [(0, Me.J)("files")], ve = [(0, Me.J)("forcedExtension")], Se = [(0, Me.J)("extensions")], he = [(0, Me.u)("textureMatrix")], Ge = [(0, Me.u)("textureMatrixRefraction")], (0, le.h)(ee, null, re, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxSize" in ee,
              get: ee => ee.boundingBoxSize
            },
            metadata: ae
          }, null, ge), (0, le.h)(ee, null, pe, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ee => "rotationY" in ee,
              set: (ee, Qe) => {
                ee.rotationY = Qe
              }
            },
            metadata: ae
          }, null, ge), (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Qe) => {
                ee.url = Qe
              }
            },
            metadata: ae
          }, te, Be), (0, le.h)(null, null, je, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxPosition" in ee,
              get: ee => ee.boundingBoxPosition,
              set: (ee, Qe) => {
                ee.boundingBoxPosition = Qe
              }
            },
            metadata: ae
          }, ze, Le), (0, le.h)(null, null, ce, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ee => "_files" in ee,
              get: ee => ee._files,
              set: (ee, Qe) => {
                ee._files = Qe
              }
            },
            metadata: ae
          }, Te, Ue), (0, le.h)(null, null, ve, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ee => "_forcedExtension" in ee,
              get: ee => ee._forcedExtension,
              set: (ee, Qe) => {
                ee._forcedExtension = Qe
              }
            },
            metadata: ae
          }, qe, Je), (0, le.h)(null, null, Se, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "_extensions" in ee,
              get: ee => ee._extensions,
              set: (ee, Qe) => {
                ee._extensions = Qe
              }
            },
            metadata: ae
          }, We, Ce), (0, le.h)(null, null, he, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrix" in ee,
              get: ee => ee._textureMatrix,
              set: (ee, Qe) => {
                ee._textureMatrix = Qe
              }
            },
            metadata: ae
          }, ye, Ie), (0, le.h)(null, null, Ge, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrixRefraction" in ee,
              get: ee => ee._textureMatrixRefraction,
              set: (ee, Qe) => {
                ee._textureMatrixRefraction = Qe
              }
            },
            metadata: ae
          }, He, se), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      ce = !1;

    function ve(ee, Qe, je) {
      let le = "";
      for (const Me of ee) le += Me;
      return new pe(le, Qe, null, je, ee)
    }

    function Se(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Me = Qe.useDelayedTextureLoading;
      Qe.useDelayedTextureLoading = !1;
      const ae = new pe(ee, Qe, null, !1, null, null, null, void 0, !0, je, le);
      return Qe.useDelayedTextureLoading = Me, ae
    }

    function he(ee, Qe, je) {
      const le = Ke.c.Parse((() => {
        let le = !1;
        return ee.prefiltered && (le = ee.prefiltered), new pe(je + (ee.url ?? ee.name), Qe, ee.extensions, !1, ee.files || null, null, null, void 0, le, ee.forcedExtension)
      }), ee, Qe);
      if (ee.boundingBoxPosition && (le.boundingBoxPosition = Re.q.FromArray(ee.boundingBoxPosition)), ee.boundingBoxSize && (le.boundingBoxSize = Re.q.FromArray(ee.boundingBoxSize)), ee.animations)
        for (let Me = 0; Me < ee.animations.length; Me++) {
          const Qe = ee.animations[Me],
            je = (0, re.c)("BABYLON.Animation");
          je && le.animations.push(je.Parse(Qe))
        }
      return le
    }
    ce || (ce = !0, pe.CreateFromImages = ve, pe.CreateFromPrefilteredData = Se, pe.Parse = he, Ye.d._CubeTextureParser = he, (0, re.e)("BABYLON.CubeTexture", pe))
  },
  45585: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re
    });
    var le = je(42668),
      Me = je(44912),
      ae = je(44362),
      Re = je(44273),
      ne = je(44266);
    let Ye = !1;
    class re extends Me.d {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          oe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Ke = arguments.length > 6 ? arguments[6] : void 0;
        const ie = !je || je._isScene;
        super(null, ie ? je : je?.KN, ie ? !le : je, Ke, re, void 0, void 0, void 0, void 0, oe), Ye || (Ye = !0, Re.ThinEngine.prototype.createDynamicTexture = function(ee, Qe, je, le) {
          const Me = new ne.c(this, 4);
          return Me.baseWidth = ee, Me.baseHeight = Qe, je && (ee = this.needPOTTextures ? (0, ae.g)(ee, this._caps.maxTextureSize) : ee, Qe = this.needPOTTextures ? (0, ae.g)(Qe, this._caps.maxTextureSize) : Qe), Me.width = ee, Me.height = Qe, Me.isReady = !1, Me.generateMipMaps = je, Me.samplingMode = le, this.updateTextureSamplingMode(le, Me), this._internalTexturesCache.push(Me), Me
        }, Re.ThinEngine.prototype.updateDynamicTexture = function(ee, Qe, je) {
          let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Me = arguments.length > 4 ? arguments[4] : void 0,
            ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ee) return;
          const Re = this._gl,
            ne = Re.TEXTURE_2D,
            Ye = this._bindTextureDirectly(ne, ee, !0, ae);
          this._unpackFlipY(void 0 === je ? ee.invertY : je), le && Re.pixelStorei(Re.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const re = this._getWebGLTextureType(ee.type),
            oe = this._getInternalFormat(Me || ee.format),
            Ke = this._getRGBABufferInternalSizedFormat(ee.type, oe);
          Re.texImage2D(ne, 0, Ke, oe, re, Qe), ee.generateMipMaps && Re.generateMipmap(ne), Ye || this._bindTextureDirectly(ne, null), le && Re.pixelStorei(Re.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Me && (ee.format = Me), ee._dynamicTextureSource = Qe, ee._premulAlpha = le, ee.invertY = je || !1, ee.isReady = !0
        }), this.name = ee, this.wrapU = Me.d.CLAMP_ADDRESSMODE, this.wrapV = Me.d.CLAMP_ADDRESSMODE, this._generateMipMaps = le;
        const Ae = this._getEngine();
        if (!Ae) return;
        if (Qe.getContext) this._canvas = Qe, this._ownCanvas = !1, this._texture = Ae.createDynamicTexture(this._canvas.width, this._canvas.height, le, re);
        else {
          this._canvas = Ae.createCanvas(1, 1), this._ownCanvas = !0;
          const ee = Qe;
          ee.width || 0 === ee.width ? this._texture = Ae.createDynamicTexture(ee.width, ee.height, le, re) : this._texture = Ae.createDynamicTexture(Qe, Qe, le, re)
        }
        const we = this.getSize();
        this._canvas.width !== we.width && (this._canvas.width = we.width), this._canvas.height !== we.height && (this._canvas.height = we.height), this._context = this._canvas.getContext("2d")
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
        const Qe = this.getSize();
        Qe.width *= ee, Qe.height *= ee, this._recreate(Qe)
      }
      scaleTo(ee, Qe) {
        const je = this.getSize();
        je.width = ee, je.height = Qe, this._recreate(je)
      }
      getContext() {
        return this._context
      }
      clear(ee) {
        const Qe = this.getSize();
        ee && (this._context.fillStyle = ee), this._context.clearRect(0, 0, Qe.width, Qe.height)
      }
      update(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ee || ee, Qe, this._format || void 0, void 0, je)
      }
      drawText(ee, Qe, je, le, Me, ae, Re) {
        let ne = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Ye = this.getSize();
        if (ae && (this._context.fillStyle = ae, this._context.fillRect(0, 0, Ye.width, Ye.height)), this._context.font = le, null === Qe || void 0 === Qe) {
          const je = this._context.measureText(ee);
          Qe = (Ye.width - je.width) / 2
        }
        if (null === je || void 0 === je) {
          const ee = parseInt(le.replace(/\D/g, ""));
          je = Ye.height / 2 + ee / 3.65
        }
        this._context.fillStyle = Me || "", this._context.fillText(ee, Qe, je), ne && this.update(Re)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ee = this.yE();
        if (!ee) return this;
        const Qe = this.getSize(),
          je = new re(this.name, Qe, ee, this._generateMipMaps);
        return je.hasAlpha = this.hasAlpha, je.level = this.level, je.wrapU = this.wrapU, je.wrapV = this.wrapV, je
      }
      serialize() {
        const ee = this.yE();
        ee && !ee.isReady() && le.d.Warn("The scene must be ready before serializing the dynamic texture");
        const Qe = super.serialize();
        return re._IsCanvasElement(this._canvas) && (Qe.base64String = this._canvas.toDataURL()), Qe.invertY = this._invertY, Qe.samplingMode = this.samplingMode, Qe
      }
      static _IsCanvasElement(ee) {
        return void 0 !== ee.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45565: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(44912);
    class Me extends le.d {
      get depth() {
        return this._depth
      }
      constructor(ee, Qe, je, Me, ae, Re) {
        let ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          re = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : le.d.TRILINEAR_SAMPLINGMODE,
          oe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ke = arguments.length > 10 ? arguments[10] : void 0,
          ie = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Re, !ne, Ye), this.format = ae, this._texture = Re.Dw().createRawTexture2DArray(ee, Qe, je, Me, ae, ne, Ye, re, null, oe, Ke ?? 0, ie), this._depth = Me, this.is2DArray = !0
      }
      update(ee) {
        this.updateMipLevel(ee, 0)
      }
      updateMipLevel(ee, Qe) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, Qe)
      }
      static CreateRGBATexture(ee, Qe, je, le, ae) {
        return new Me(ee, Qe, je, le, 5, ae, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45563: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.c
    });
    var le = je(44786);
    (0, le.g)()
  },
  44504: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le.i
    });
    var le = je(44513);
    (0, le.e)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);