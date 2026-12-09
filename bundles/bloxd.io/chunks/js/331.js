export const id = 331;
export const ids = [331];
export const modules = {
  45069: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      g: () => Ut
    });
    var Lt = ht(42964),
      Rt = ht(44854),
      At = ht(45044),
      bt = {};
    class Ut {
      constructor(tt) {
        this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
      }
      add(tt) {
        const pt = tt.getSimpleName();
        this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(this.noPreventDefault))
      }
      remove(tt) {
        for (const pt in this.attached) {
          const ht = this.attached[pt];
          if (ht === tt) return ht.detachControl(), ht.camera = null, delete this.attached[pt], void this.rebuildInputCheck()
        }
      }
      removeByType(tt) {
        for (const pt in this.attached) {
          const ht = this.attached[pt];
          ht.getClassName() === tt && (ht.detachControl(), ht.camera = null, delete this.attached[pt], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(tt) {
        const pt = this.checkInputs;
        return () => {
          pt(), tt()
        }
      }
      attachInput(tt) {
        this.attachedToElement && tt.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          tt = !At.c.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
          for (const pt in this.attached) this.attached[pt].attachControl(tt)
        }
      }
      detachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const pt in this.attached) this.attached[pt].detachControl(), tt && (this.attached[pt].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const tt in this.attached) {
          const pt = this.attached[tt];
          pt.checkInputs && (this.checkInputs = this._addCheckInputs(pt.checkInputs.bind(pt)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(tt) {
        const pt = {};
        for (const ht in this.attached) {
          const tt = this.attached[ht],
            Lt = Rt.d.Serialize(tt);
          pt[tt.getClassName()] = Lt
        }
        tt.inputsmgr = pt
      }
      parse(tt) {
        const pt = tt.inputsmgr;
        if (pt) {
          this.clear();
          for (const tt in pt) {
            const ht = bt[tt];
            if (ht) {
              const Lt = pt[tt],
                At = Rt.d.Parse((() => new ht), Lt, null);
              this.add(At)
            }
          }
        } else
          for (const ht in this.attached) {
            const pt = bt[this.attached[ht].getClassName()];
            if (pt) {
              const Lt = Rt.d.Parse((() => new pt), tt, null);
              this.remove(this.attached[ht]), this.add(Lt)
            }
          }
      }
    }
  },
  45931: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ot
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44734),
      bt = ht(41225),
      Ut = ht(44821),
      Gt = ht(45318),
      et = ht(41278),
      kt = ht(41258),
      mt = ht(44854),
      Tt = ht(44681),
      Ot = ht(42964),
      rt = ht(44872),
      ft = ht(42119),
      Kt = ht(44916);
    var it = ht(44738);
    let qt = !1;
    let ot = (() => {
        var tt;
        let pt, ht, et, ot, It, Qt, Yt, Bt, Dt, Mt = Ut.c,
          Ct = [],
          jt = [],
          lt = [],
          Xt = [],
          st = [],
          dt = [],
          Wt = [],
          ut = [],
          Pt = [],
          gt = [],
          Ft = [],
          nt = [],
          vt = [],
          Zt = [],
          yt = [];
        return tt = class extends Mt {
          set boundingBoxSize(tt) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(tt)) return;
            this._boundingBoxSize = tt;
            const pt = this.bJ();
            pt && pt.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(tt) {
            this._rotationY = tt, this.setReflectionTextureMatrix(bt.c.RotationY(this._rotationY))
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
          constructor(tt, pt) {
            let ht, Rt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              At = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              et = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ot = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              It = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Qt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Yt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Bt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Dt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Mt = arguments.length > 13 ? arguments[13] : void 0,
              Nt = arguments.length > 14 ? arguments[14] : void 0;
            super(pt), this._delayedOnLoad = (0, Lt.l)(this, Ct), this.onLoadObservable = new kt.c, this.url = (0, Lt.l)(this, jt, void 0), this.boundingBoxPosition = ((0, Lt.l)(this, lt), (0, Lt.l)(this, Xt, bt.s.Zero())), this._boundingBoxSize = (0, Lt.l)(this, st), this._rotationY = 0, this._files = (0, Lt.l)(this, dt, null), this._forcedExtension = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, null)), this._extensions = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, null)), this._textureMatrix = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, void 0)), this._textureMatrixRefraction = ((0, Lt.l)(this, vt), (0, Lt.l)(this, Zt, new bt.c)), this._format = (0, Lt.l)(this, yt), this._buffer = null, qt || (qt = !0, it.b.prototype._partialLoadFile = function(tt, pt, ht, Lt) {
              let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(tt, (tt => {
                ht[pt] = tt, ht._internalCount++, 6 === ht._internalCount && Lt(ht)
              }), void 0, void 0, !0, ((tt, pt) => {
                Rt && tt && Rt(tt.status + " " + tt.statusText, pt)
              }))
            }, it.b.prototype._cascadeLoadFiles = function(tt, pt, ht) {
              let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Rt = [];
              Rt._internalCount = 0;
              for (let At = 0; At < 6; At++) this._partialLoadFile(ht[At], At, Rt, pt, Lt)
            }, it.b.prototype._cascadeLoadImgs = function(tt, pt, ht, Lt) {
              let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                At = arguments.length > 5 ? arguments[5] : void 0;
              const bt = [];
              bt._internalCount = 0;
              for (let Ut = 0; Ut < 6; Ut++) this._partialLoadImg(Lt[Ut], Ut, bt, tt, pt, ht, Rt, At)
            }, it.b.prototype._partialLoadImg = function(tt, pt, ht, Lt, Rt, At) {
              let bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Ut = arguments.length > 7 ? arguments[7] : void 0;
              const Gt = (0, ft.e)();
              (0, rt.t)(tt, (tt => {
                ht[pt] = tt, ht._internalCount++, Lt && Lt.removePendingData(Gt), 6 === ht._internalCount && At && At(Rt, ht)
              }), ((tt, pt) => {
                Lt && Lt.removePendingData(Gt), bt && bt(tt, pt)
              }), Lt ? Lt.offlineProvider : null, Ut), Lt && Lt.addPendingData(Gt)
            }, it.b.prototype.createCubeTextureBase = function(tt, pt, ht, Lt) {
              let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                bt = arguments.length > 6 ? arguments[6] : void 0,
                Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                et = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                kt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                mt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                rt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                ft = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                it = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                qt = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const ot = mt || new Tt.d(this, 7);
              ot.isCube = !0, ot.url = tt, ot.generateMipMaps = !Lt, ot._lodGenerationScale = et, ot._lodGenerationOffset = kt, ot._useSRGBBuffer = !!it && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Lt), ot !== mt && (ot.label = tt.substring(0, 60)), this._doNotHandleContextLost || (ot._extension = Ut, ot._files = ht, ot._buffer = qt);
              const It = tt;
              this._transformTextureUrl && !mt && (tt = this._transformTextureUrl(tt));
              const Qt = Ut ?? function(tt) {
                  const pt = tt.split("?")[0],
                    ht = pt.lastIndexOf(".");
                  return ht > -1 ? pt.substring(ht).toLowerCase() : ""
                }(tt),
                Yt = (0, Kt.c)(Qt),
                Bt = (tt, pt) => {
                  ot.dispose(), At ? At(tt, pt) : tt && Ot.c.Warn(tt)
                },
                Dt = (At, mt) => {
                  tt === It ? At && Bt(At.status + " " + At.statusText, mt) : (Ot.c.Warn(`Failed to load ${tt}, falling back to the ${It}`), this.createCubeTextureBase(It, pt, ht, !!Lt, Rt, Bt, bt, Ut, Gt, et, kt, ot, rt, ft, it, qt))
                };
              if (Yt) Yt.then((Lt => {
                const At = tt => {
                  rt && rt(ot, tt), Lt.loadCubeData(tt, ot, Gt, Rt, ((tt, pt) => {
                    Bt(tt, pt)
                  }))
                };
                qt ? At(qt) : ht && 6 === ht.length ? Lt.supportCascades ? this._cascadeLoadFiles(pt, (tt => At(tt.map((tt => new Uint8Array(tt))))), ht, Bt) : Bt("Textures type does not support cascades.") : this._loadFile(tt, (tt => At(new Uint8Array(tt))), void 0, pt ? pt.offlineProvider || null : void 0, !0, Dt)
              }));
              else {
                if (!ht || 0 === ht.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(pt, ot, ((tt, pt) => {
                  ft && ft(tt, pt)
                }), ht, Bt)
              }
              return this._internalTexturesCache.push(ot), ot
            }), this.name = tt, this.url = tt, this._noMipmap = At, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = bt.c.Identity(), this.coordinatesMode = Gt.d.CUBIC_MODE;
            let wt = null;
            null === Rt || Array.isArray(Rt) ? (this._noMipmap = At, this._format = ot, this._createPolynomials = Yt, ht = Rt, this._loaderOptions = Mt, this._useSRGBBuffer = Nt, this._lodScale = Bt, this._lodOffset = Dt) : (ht = Rt.extensions ?? null, this._noMipmap = Rt.noMipmap ?? !1, Ut = Rt.files ?? null, wt = Rt.buffer ?? null, this._format = Rt.format ?? 5, It = Rt.prefiltered ?? !1, Qt = Rt.forcedExtension ?? null, this._createPolynomials = Rt.createPolynomials ?? !1, this._lodScale = Rt.lodScale ?? .8, this._lodOffset = Rt.lodOffset ?? 0, this._loaderOptions = Rt.loaderOptions, this._useSRGBBuffer = Rt.useSRGBBuffer, this._sphericalPolynomialTargetSize = Rt.sphericalPolynomialTargetSize ?? 0, et = Rt.onLoad ?? null, mt = Rt.onError ?? null), (tt || Ut) && this.updateURL(tt, Qt, et, It, mt, ht, this.bJ()?.useDelayedTextureLoading, Ut, wt)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, pt && (this._forcedExtension = pt);
            const et = tt.lastIndexOf("."),
              kt = pt || (et > -1 ? tt.substring(et).toLowerCase() : ""),
              mt = 0 === kt.indexOf(".dds"),
              Tt = 0 === kt.indexOf(".env"),
              Ot = 0 === kt.indexOf(".basis");
            if (Tt ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Lt, Lt && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Ut) this._files = Ut;
            else if (Ot || Tt || mt || At || (At = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, At) {
              for (let pt = 0; pt < At.length; pt++) this._files.push(tt + At[pt]);
              this._extensions = At
            }
            this._buffer = Gt, bt ? (this.delayLoadState = 4, this._delayedOnLoad = ht, this._delayedOnError = Rt) : this._loadTexture(ht, Rt)
          }
          delayLoad(tt) {
            4 === this.delayLoadState && (tt && (this._forcedExtension = tt), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(tt) {
            if (tt.updateFlag === this._textureMatrix.updateFlag) return;
            if (tt.isIdentity() !== this._textureMatrix.isIdentity() && this.bJ()?.markAllMaterialsAsDirty(1, (tt => -1 !== tt.getActiveTextures().indexOf(this))), this._textureMatrix = tt, !this.bJ()?.useRightHandedSystem) return;
            const pt = bt.n.ar[0],
              ht = bt.n.Quaternion[0],
              Lt = bt.n.ar[1];
            this._textureMatrix.decompose(pt, ht, Lt), ht.z *= -1, ht.w *= -1, bt.c.ComposeToRef(pt, ht, Lt, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.bJ()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const ht = this.bJ(),
              Lt = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Rt = () => {
                this.onLoadObservable.notifyObservers(this), Lt && (Lt.dispose(), this.bJ()?.markAllMaterialsAsDirty(1)), tt && tt()
              },
              bt = (tt, ht) => {
                this._loadingError = !0, this._errorObject = {
                  message: tt,
                  exception: ht
                }, pt && pt(tt, ht), Gt.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? At.d.SetImmediate((() => Rt())) : this._texture.onLoadedObservable.add((() => Rt())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, ht, this._lodScale, this._lodOffset, tt, bt, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, ht, this._files, this._noMipmap, tt, bt, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let pt = 0;
            const ht = this.irradianceTexture,
              Lt = mt.d.Clone((() => {
                const ht = new tt(this.url, this.bJ() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return pt = ht.uniqueId, ht
              }), this);
            return Lt.uniqueId = pt, ht && !this.irradianceTexture && (this.irradianceTexture = ht), Lt
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Mt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.H)()], et = [(0, Rt.H)()], ot = [(0, Rt.I)("rotationY")], It = [(0, Rt.I)("files")], Qt = [(0, Rt.I)("forcedExtension")], Yt = [(0, Rt.I)("extensions")], Bt = [(0, Rt.q)("textureMatrix")], Dt = [(0, Rt.q)("textureMatrixRefraction")], (0, Lt.h)(tt, null, et, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: tt => "boundingBoxSize" in tt,
              get: tt => tt.boundingBoxSize
            },
            metadata: At
          }, null, Ct), (0, Lt.h)(tt, null, ot, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: tt => "rotationY" in tt,
              set: (tt, pt) => {
                tt.rotationY = pt
              }
            },
            metadata: At
          }, null, Ct), (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: tt => "url" in tt,
              get: tt => tt.url,
              set: (tt, pt) => {
                tt.url = pt
              }
            },
            metadata: At
          }, jt, lt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: tt => "boundingBoxPosition" in tt,
              get: tt => tt.boundingBoxPosition,
              set: (tt, pt) => {
                tt.boundingBoxPosition = pt
              }
            },
            metadata: At
          }, Xt, st), (0, Lt.h)(null, null, It, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: tt => "_files" in tt,
              get: tt => tt._files,
              set: (tt, pt) => {
                tt._files = pt
              }
            },
            metadata: At
          }, dt, Wt), (0, Lt.h)(null, null, Qt, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: tt => "_forcedExtension" in tt,
              get: tt => tt._forcedExtension,
              set: (tt, pt) => {
                tt._forcedExtension = pt
              }
            },
            metadata: At
          }, ut, Pt), (0, Lt.h)(null, null, Yt, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "_extensions" in tt,
              get: tt => tt._extensions,
              set: (tt, pt) => {
                tt._extensions = pt
              }
            },
            metadata: At
          }, gt, Ft), (0, Lt.h)(null, null, Bt, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: tt => "_textureMatrix" in tt,
              get: tt => tt._textureMatrix,
              set: (tt, pt) => {
                tt._textureMatrix = pt
              }
            },
            metadata: At
          }, nt, vt), (0, Lt.h)(null, null, Dt, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: tt => "_textureMatrixRefraction" in tt,
              get: tt => tt._textureMatrixRefraction,
              set: (tt, pt) => {
                tt._textureMatrixRefraction = pt
              }
            },
            metadata: At
          }, Zt, yt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      It = !1;

    function Qt(tt, pt, ht) {
      let Lt = "";
      for (const Rt of tt) Lt += Rt;
      return new ot(Lt, pt, null, ht, tt)
    }

    function Yt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Rt = pt.useDelayedTextureLoading;
      pt.useDelayedTextureLoading = !1;
      const At = new ot(tt, pt, null, !1, null, null, null, void 0, !0, ht, Lt);
      return pt.useDelayedTextureLoading = Rt, At
    }

    function Bt(tt, pt, ht) {
      const Lt = mt.d.Parse((() => {
        let Lt = !1;
        return tt.prefiltered && (Lt = tt.prefiltered), new ot(ht + (tt.url ?? tt.name), pt, tt.extensions, !1, tt.files || null, null, null, void 0, Lt, tt.forcedExtension)
      }), tt, pt);
      if (tt.boundingBoxPosition && (Lt.boundingBoxPosition = bt.s.FromArray(tt.boundingBoxPosition)), tt.boundingBoxSize && (Lt.boundingBoxSize = bt.s.FromArray(tt.boundingBoxSize)), tt.animations)
        for (let Rt = 0; Rt < tt.animations.length; Rt++) {
          const pt = tt.animations[Rt],
            ht = (0, et.d)("BABYLON.Animation");
          ht && Lt.animations.push(ht.Parse(pt))
        }
      return Lt
    }
    It || (It = !0, ot.CreateFromImages = Qt, ot.CreateFromPrefilteredData = Yt, ot.Parse = Bt, Gt.d._CubeTextureParser = Bt, (0, et.e)("BABYLON.CubeTexture", ot))
  },
  45983: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et
    });
    var Lt = ht(42964),
      Rt = ht(45318),
      At = ht(44771),
      bt = ht(44689),
      Ut = ht(44681);
    let Gt = !1;
    class et extends Rt.d {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          et = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          mt = arguments.length > 6 ? arguments[6] : void 0;
        const Tt = !ht || ht._isScene;
        super(null, Tt ? ht : ht?.bK, Tt ? !Lt : ht, mt, et, void 0, void 0, void 0, void 0, kt), Gt || (Gt = !0, bt.ThinEngine.prototype.createDynamicTexture = function(tt, pt, ht, Lt) {
          const Rt = new Ut.d(this, 4);
          return Rt.baseWidth = tt, Rt.baseHeight = pt, ht && (tt = this.needPOTTextures ? (0, At.f)(tt, this._caps.maxTextureSize) : tt, pt = this.needPOTTextures ? (0, At.f)(pt, this._caps.maxTextureSize) : pt), Rt.width = tt, Rt.height = pt, Rt.isReady = !1, Rt.generateMipMaps = ht, Rt.samplingMode = Lt, this.updateTextureSamplingMode(Lt, Rt), this._internalTexturesCache.push(Rt), Rt
        }, bt.ThinEngine.prototype.updateDynamicTexture = function(tt, pt, ht) {
          let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Rt = arguments.length > 4 ? arguments[4] : void 0,
            At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!tt) return;
          const bt = this._gl,
            Ut = bt.TEXTURE_2D,
            Gt = this._bindTextureDirectly(Ut, tt, !0, At);
          this._unpackFlipY(void 0 === ht ? tt.invertY : ht), Lt && bt.pixelStorei(bt.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const et = this._getWebGLTextureType(tt.type),
            kt = this._getInternalFormat(Rt || tt.format),
            mt = this._getRGBABufferInternalSizedFormat(tt.type, kt);
          bt.texImage2D(Ut, 0, mt, kt, et, pt), tt.generateMipMaps && bt.generateMipmap(Ut), Gt || this._bindTextureDirectly(Ut, null), Lt && bt.pixelStorei(bt.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Rt && (tt.format = Rt), tt._dynamicTextureSource = pt, tt._premulAlpha = Lt, tt.invertY = ht || !1, tt.isReady = !0
        }), this.name = tt, this.wrapU = Rt.d.CLAMP_ADDRESSMODE, this.wrapV = Rt.d.CLAMP_ADDRESSMODE, this._generateMipMaps = Lt;
        const Ot = this._getEngine();
        if (!Ot) return;
        if (pt.getContext) this._canvas = pt, this._ownCanvas = !1, this._texture = Ot.createDynamicTexture(this._canvas.width, this._canvas.height, Lt, et);
        else {
          this._canvas = Ot.createCanvas(1, 1), this._ownCanvas = !0;
          const tt = pt;
          tt.width || 0 === tt.width ? this._texture = Ot.createDynamicTexture(tt.width, tt.height, Lt, et) : this._texture = Ot.createDynamicTexture(pt, pt, Lt, et)
        }
        const rt = this.getSize();
        this._canvas.width !== rt.width && (this._canvas.width = rt.width), this._canvas.height !== rt.height && (this._canvas.height = rt.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(tt) {
        this._canvas.width = tt.width, this._canvas.height = tt.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(tt.width, tt.height, this._generateMipMaps, this.samplingMode)
      }
      scale(tt) {
        const pt = this.getSize();
        pt.width *= tt, pt.height *= tt, this._recreate(pt)
      }
      scaleTo(tt, pt) {
        const ht = this.getSize();
        ht.width = tt, ht.height = pt, this._recreate(ht)
      }
      getContext() {
        return this._context
      }
      clear(tt) {
        const pt = this.getSize();
        tt && (this._context.fillStyle = tt), this._context.clearRect(0, 0, pt.width, pt.height)
      }
      update(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === tt || tt, pt, this._format || void 0, void 0, ht)
      }
      drawText(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Gt = this.getSize();
        if (At && (this._context.fillStyle = At, this._context.fillRect(0, 0, Gt.width, Gt.height)), this._context.font = Lt, null === pt || void 0 === pt) {
          const ht = this._context.measureText(tt);
          pt = (Gt.width - ht.width) / 2
        }
        if (null === ht || void 0 === ht) {
          const tt = parseInt(Lt.replace(/\D/g, ""));
          ht = Gt.height / 2 + tt / 3.65
        }
        this._context.fillStyle = Rt || "", this._context.fillText(tt, pt, ht), Ut && this.update(bt)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const tt = this.bJ();
        if (!tt) return this;
        const pt = this.getSize(),
          ht = new et(this.name, pt, tt, this._generateMipMaps);
        return ht.hasAlpha = this.hasAlpha, ht.level = this.level, ht.wrapU = this.wrapU, ht.wrapV = this.wrapV, ht
      }
      serialize() {
        const tt = this.bJ();
        tt && !tt.isReady() && Lt.c.Warn("The scene must be ready before serializing the dynamic texture");
        const pt = super.serialize();
        return et._IsCanvasElement(this._canvas) && (pt.base64String = this._canvas.toDataURL()), pt.invertY = this._invertY, pt.samplingMode = this.samplingMode, pt
      }
      static _IsCanvasElement(tt) {
        return void 0 !== tt.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45954: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    var Lt = ht(45318);
    class Rt extends Lt.d {
      get depth() {
        return this._depth
      }
      constructor(tt, pt, ht, Rt, At, bt) {
        let Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Lt.d.TRILINEAR_SAMPLINGMODE,
          kt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          mt = arguments.length > 10 ? arguments[10] : void 0,
          Tt = arguments.length > 11 ? arguments[11] : void 0;
        super(null, bt, !Ut, Gt), this.format = At, this._texture = bt.Vr().createRawTexture2DArray(tt, pt, ht, Rt, At, Ut, Gt, et, null, kt, mt ?? 0, Tt), this._depth = Rt, this.is2DArray = !0
      }
      update(tt) {
        this.updateMipLevel(tt, 0)
      }
      updateMipLevel(tt, pt) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, tt, this._texture.format, this._texture.invertY, null, this._texture.type, pt)
      }
      static CreateRGBATexture(tt, pt, ht, Lt, At) {
        return new Rt(tt, pt, ht, Lt, 5, At, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45947: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt.d
    });
    var Lt = ht(45200);
    (0, Lt.g)()
  },
  44918: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.g
    });
    var Lt = ht(44923);
    (0, Lt.c)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);