export const id = 293;
export const ids = [293];
export const modules = {
  42054: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => Dt
    });
    var dt = bt(40187),
      qt = bt(41818),
      Kt = bt(42030),
      Wt = {};
    class Dt {
      constructor(tt) {
        this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
      }
      add(tt) {
        const jt = tt.getSimpleName();
        this.attached[jt] ? dt.d.Warn("camera input of type " + jt + " already exists on camera") : (this.attached[jt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(this.noPreventDefault))
      }
      remove(tt) {
        for (const jt in this.attached) {
          const bt = this.attached[jt];
          if (bt === tt) return bt.detachControl(), bt.camera = null, delete this.attached[jt], void this.rebuildInputCheck()
        }
      }
      removeByType(tt) {
        for (const jt in this.attached) {
          const bt = this.attached[jt];
          bt.getClassName() === tt && (bt.detachControl(), bt.camera = null, delete this.attached[jt], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(tt) {
        const jt = this.checkInputs;
        return () => {
          jt(), tt()
        }
      }
      attachInput(tt) {
        this.attachedToElement && tt.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          tt = !Kt.d.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
          for (const jt in this.attached) this.attached[jt].attachControl(tt)
        }
      }
      detachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jt in this.attached) this.attached[jt].detachControl(), tt && (this.attached[jt].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const tt in this.attached) {
          const jt = this.attached[tt];
          jt.checkInputs && (this.checkInputs = this._addCheckInputs(jt.checkInputs.bind(jt)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(tt) {
        const jt = {};
        for (const bt in this.attached) {
          const tt = this.attached[bt],
            dt = qt.e.Serialize(tt);
          jt[tt.getClassName()] = dt
        }
        tt.inputsmgr = jt
      }
      parse(tt) {
        const jt = tt.inputsmgr;
        if (jt) {
          this.clear();
          for (const tt in jt) {
            const bt = Wt[tt];
            if (bt) {
              const dt = jt[tt],
                Kt = qt.e.Parse((() => new bt), dt, null);
              this.add(Kt)
            }
          }
        } else
          for (const bt in this.attached) {
            const jt = Wt[this.attached[bt].getClassName()];
            if (jt) {
              const dt = qt.e.Parse((() => new jt), tt, null);
              this.remove(this.attached[bt]), this.add(dt)
            }
          }
      }
    }
  },
  42974: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Rt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41713),
      Wt = bt(38548),
      Dt = bt(41796),
      Qt = bt(42298),
      Ct = bt(38591),
      Jt = bt(38578),
      Vt = bt(41818),
      pt = bt(41653),
      It = bt(40187),
      Tt = bt(41846),
      nt = bt(39409),
      ot = bt(41889);
    var rt = bt(41720);
    let it = !1;
    let Rt = (() => {
        var tt;
        let jt, bt, Ct, Rt, zt, lt, Bt, Yt, Nt, vt = Dt.d,
          Ot = [],
          St = [],
          Mt = [],
          Ht = [],
          ct = [],
          st = [],
          mt = [],
          et = [],
          Ut = [],
          Gt = [],
          xt = [],
          ht = [],
          Zt = [],
          Pt = [],
          ut = [];
        return tt = class extends vt {
          set boundingBoxSize(tt) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(tt)) return;
            this._boundingBoxSize = tt;
            const jt = this.Hx();
            jt && jt.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(tt) {
            this._rotationY = tt, this.setReflectionTextureMatrix(Wt.c.RotationY(this._rotationY))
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
          constructor(tt, jt) {
            let bt, qt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ct = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Vt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Rt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              zt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              lt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Bt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Yt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Nt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              vt = arguments.length > 13 ? arguments[13] : void 0,
              gt = arguments.length > 14 ? arguments[14] : void 0;
            super(jt), this._delayedOnLoad = (0, dt.l)(this, Ot), this.onLoadObservable = new Jt.d, this.url = (0, dt.l)(this, St, void 0), this.boundingBoxPosition = ((0, dt.l)(this, Mt), (0, dt.l)(this, Ht, Wt.o.Zero())), this._boundingBoxSize = (0, dt.l)(this, ct), this._rotationY = 0, this._files = (0, dt.l)(this, st, null), this._forcedExtension = ((0, dt.l)(this, mt), (0, dt.l)(this, et, null)), this._extensions = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, null)), this._textureMatrix = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, void 0)), this._textureMatrixRefraction = ((0, dt.l)(this, Zt), (0, dt.l)(this, Pt, new Wt.c)), this._format = (0, dt.l)(this, ut), this._buffer = null, it || (it = !0, rt.e.prototype._partialLoadFile = function(tt, jt, bt, dt) {
              let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(tt, (tt => {
                bt[jt] = tt, bt._internalCount++, 6 === bt._internalCount && dt(bt)
              }), void 0, void 0, !0, ((tt, jt) => {
                qt && tt && qt(tt.status + " " + tt.statusText, jt)
              }))
            }, rt.e.prototype._cascadeLoadFiles = function(tt, jt, bt) {
              let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const qt = [];
              qt._internalCount = 0;
              for (let Kt = 0; Kt < 6; Kt++) this._partialLoadFile(bt[Kt], Kt, qt, jt, dt)
            }, rt.e.prototype._cascadeLoadImgs = function(tt, jt, bt, dt) {
              let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Kt = arguments.length > 5 ? arguments[5] : void 0;
              const Wt = [];
              Wt._internalCount = 0;
              for (let Dt = 0; Dt < 6; Dt++) this._partialLoadImg(dt[Dt], Dt, Wt, tt, jt, bt, qt, Kt)
            }, rt.e.prototype._partialLoadImg = function(tt, jt, bt, dt, qt, Kt) {
              let Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Dt = arguments.length > 7 ? arguments[7] : void 0;
              const Qt = (0, nt.d)();
              (0, Tt.q)(tt, (tt => {
                bt[jt] = tt, bt._internalCount++, dt && dt.removePendingData(Qt), 6 === bt._internalCount && Kt && Kt(qt, bt)
              }), ((tt, jt) => {
                dt && dt.removePendingData(Qt), Wt && Wt(tt, jt)
              }), dt ? dt.offlineProvider : null, Dt), dt && dt.addPendingData(Qt)
            }, rt.e.prototype.createCubeTextureBase = function(tt, jt, bt, dt) {
              let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Wt = arguments.length > 6 ? arguments[6] : void 0,
                Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Ct = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Jt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Vt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Tt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                nt = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                rt = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                it = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Rt = Vt || new pt.d(this, 7);
              Rt.isCube = !0, Rt.url = tt, Rt.generateMipMaps = !dt, Rt._lodGenerationScale = Ct, Rt._lodGenerationOffset = Jt, Rt._useSRGBBuffer = !!rt && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!dt), Rt !== Vt && (Rt.label = tt.substring(0, 60)), this._doNotHandleContextLost || (Rt._extension = Dt, Rt._files = bt, Rt._buffer = it);
              const zt = tt;
              this._transformTextureUrl && !Vt && (tt = this._transformTextureUrl(tt));
              const lt = Dt ?? function(tt) {
                  const jt = tt.split("?")[0],
                    bt = jt.lastIndexOf(".");
                  return bt > -1 ? jt.substring(bt).toLowerCase() : ""
                }(tt),
                Bt = (0, ot.c)(lt),
                Yt = (tt, jt) => {
                  Rt.dispose(), Kt ? Kt(tt, jt) : tt && It.d.Warn(tt)
                },
                Nt = (Kt, Vt) => {
                  tt === zt ? Kt && Yt(Kt.status + " " + Kt.statusText, Vt) : (It.d.Warn(`Failed to load ${tt}, falling back to the ${zt}`), this.createCubeTextureBase(zt, jt, bt, !!dt, qt, Yt, Wt, Dt, Qt, Ct, Jt, Rt, Tt, nt, rt, it))
                };
              if (Bt) Bt.then((dt => {
                const Kt = tt => {
                  Tt && Tt(Rt, tt), dt.loadCubeData(tt, Rt, Qt, qt, ((tt, jt) => {
                    Yt(tt, jt)
                  }))
                };
                it ? Kt(it) : bt && 6 === bt.length ? dt.supportCascades ? this._cascadeLoadFiles(jt, (tt => Kt(tt.map((tt => new Uint8Array(tt))))), bt, Yt) : Yt("Textures type does not support cascades.") : this._loadFile(tt, (tt => Kt(new Uint8Array(tt))), void 0, jt ? jt.offlineProvider || null : void 0, !0, Nt)
              }));
              else {
                if (!bt || 0 === bt.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(jt, Rt, ((tt, jt) => {
                  nt && nt(tt, jt)
                }), bt, Yt)
              }
              return this._internalTexturesCache.push(Rt), Rt
            }), this.name = tt, this.url = tt, this._noMipmap = Kt, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Wt.c.Identity(), this.coordinatesMode = Qt.g.CUBIC_MODE;
            let Xt = null;
            null === qt || Array.isArray(qt) ? (this._noMipmap = Kt, this._format = Rt, this._createPolynomials = Bt, bt = qt, this._loaderOptions = vt, this._useSRGBBuffer = gt, this._lodScale = Yt, this._lodOffset = Nt) : (bt = qt.extensions ?? null, this._noMipmap = qt.noMipmap ?? !1, Dt = qt.files ?? null, Xt = qt.buffer ?? null, this._format = qt.format ?? 5, zt = qt.prefiltered ?? !1, lt = qt.forcedExtension ?? null, this._createPolynomials = qt.createPolynomials ?? !1, this._lodScale = qt.lodScale ?? .8, this._lodOffset = qt.lodOffset ?? 0, this._loaderOptions = qt.loaderOptions, this._useSRGBBuffer = qt.useSRGBBuffer, this._sphericalPolynomialTargetSize = qt.sphericalPolynomialTargetSize ?? 0, Ct = qt.onLoad ?? null, Vt = qt.onError ?? null), (tt || Dt) && this.updateURL(tt, lt, Ct, zt, Vt, bt, this.Hx()?.useDelayedTextureLoading, Dt, Xt)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, jt && (this._forcedExtension = jt);
            const Ct = tt.lastIndexOf("."),
              Jt = jt || (Ct > -1 ? tt.substring(Ct).toLowerCase() : ""),
              Vt = 0 === Jt.indexOf(".dds"),
              pt = 0 === Jt.indexOf(".env"),
              It = 0 === Jt.indexOf(".basis");
            if (pt ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = dt, dt && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Dt) this._files = Dt;
            else if (It || pt || Vt || Kt || (Kt = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Kt) {
              for (let jt = 0; jt < Kt.length; jt++) this._files.push(tt + Kt[jt]);
              this._extensions = Kt
            }
            this._buffer = Qt, Wt ? (this.delayLoadState = 4, this._delayedOnLoad = bt, this._delayedOnError = qt) : this._loadTexture(bt, qt)
          }
          delayLoad(tt) {
            4 === this.delayLoadState && (tt && (this._forcedExtension = tt), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(tt) {
            if (tt.updateFlag === this._textureMatrix.updateFlag) return;
            if (tt.isIdentity() !== this._textureMatrix.isIdentity() && this.Hx()?.markAllMaterialsAsDirty(1, (tt => -1 !== tt.getActiveTextures().indexOf(this))), this._textureMatrix = tt, !this.Hx()?.useRightHandedSystem) return;
            const jt = Wt.j.sI[0],
              bt = Wt.j.Quaternion[0],
              dt = Wt.j.sI[1];
            this._textureMatrix.decompose(jt, bt, dt), bt.z *= -1, bt.w *= -1, Wt.c.ComposeToRef(jt, bt, dt, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.Hx()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const bt = this.Hx(),
              dt = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const qt = () => {
                this.onLoadObservable.notifyObservers(this), dt && (dt.dispose(), this.Hx()?.markAllMaterialsAsDirty(1)), tt && tt()
              },
              Wt = (tt, bt) => {
                this._loadingError = !0, this._errorObject = {
                  message: tt,
                  exception: bt
                }, jt && jt(tt, bt), Qt.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Kt.e.SetImmediate((() => qt())) : this._texture.onLoadedObservable.add((() => qt())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, bt, this._lodScale, this._lodOffset, tt, Wt, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, bt, this._files, this._noMipmap, tt, Wt, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let jt = 0;
            const bt = this.irradianceTexture,
              dt = Vt.e.Clone((() => {
                const bt = new tt(this.url, this.Hx() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return jt = bt.uniqueId, bt
              }), this);
            return dt.uniqueId = jt, bt && !this.irradianceTexture && (this.irradianceTexture = bt), dt
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(vt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.I)()], Ct = [(0, qt.I)()], Rt = [(0, qt.J)("rotationY")], zt = [(0, qt.J)("files")], lt = [(0, qt.J)("forcedExtension")], Bt = [(0, qt.J)("extensions")], Yt = [(0, qt.s)("textureMatrix")], Nt = [(0, qt.s)("textureMatrixRefraction")], (0, dt.i)(tt, null, Ct, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: tt => "boundingBoxSize" in tt,
              get: tt => tt.boundingBoxSize
            },
            metadata: Kt
          }, null, Ot), (0, dt.i)(tt, null, Rt, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: tt => "rotationY" in tt,
              set: (tt, jt) => {
                tt.rotationY = jt
              }
            },
            metadata: Kt
          }, null, Ot), (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: tt => "url" in tt,
              get: tt => tt.url,
              set: (tt, jt) => {
                tt.url = jt
              }
            },
            metadata: Kt
          }, St, Mt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: tt => "boundingBoxPosition" in tt,
              get: tt => tt.boundingBoxPosition,
              set: (tt, jt) => {
                tt.boundingBoxPosition = jt
              }
            },
            metadata: Kt
          }, Ht, ct), (0, dt.i)(null, null, zt, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: tt => "_files" in tt,
              get: tt => tt._files,
              set: (tt, jt) => {
                tt._files = jt
              }
            },
            metadata: Kt
          }, st, mt), (0, dt.i)(null, null, lt, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: tt => "_forcedExtension" in tt,
              get: tt => tt._forcedExtension,
              set: (tt, jt) => {
                tt._forcedExtension = jt
              }
            },
            metadata: Kt
          }, et, Ut), (0, dt.i)(null, null, Bt, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "_extensions" in tt,
              get: tt => tt._extensions,
              set: (tt, jt) => {
                tt._extensions = jt
              }
            },
            metadata: Kt
          }, Gt, xt), (0, dt.i)(null, null, Yt, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: tt => "_textureMatrix" in tt,
              get: tt => tt._textureMatrix,
              set: (tt, jt) => {
                tt._textureMatrix = jt
              }
            },
            metadata: Kt
          }, ht, Zt), (0, dt.i)(null, null, Nt, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: tt => "_textureMatrixRefraction" in tt,
              get: tt => tt._textureMatrixRefraction,
              set: (tt, jt) => {
                tt._textureMatrixRefraction = jt
              }
            },
            metadata: Kt
          }, Pt, ut), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      zt = !1;

    function lt(tt, jt, bt) {
      let dt = "";
      for (const qt of tt) dt += qt;
      return new Rt(dt, jt, null, bt, tt)
    }

    function Bt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const qt = jt.useDelayedTextureLoading;
      jt.useDelayedTextureLoading = !1;
      const Kt = new Rt(tt, jt, null, !1, null, null, null, void 0, !0, bt, dt);
      return jt.useDelayedTextureLoading = qt, Kt
    }

    function Yt(tt, jt, bt) {
      const dt = Vt.e.Parse((() => {
        let dt = !1;
        return tt.prefiltered && (dt = tt.prefiltered), new Rt(bt + (tt.url ?? tt.name), jt, tt.extensions, !1, tt.files || null, null, null, void 0, dt, tt.forcedExtension)
      }), tt, jt);
      if (tt.boundingBoxPosition && (dt.boundingBoxPosition = Wt.o.FromArray(tt.boundingBoxPosition)), tt.boundingBoxSize && (dt.boundingBoxSize = Wt.o.FromArray(tt.boundingBoxSize)), tt.animations)
        for (let qt = 0; qt < tt.animations.length; qt++) {
          const jt = tt.animations[qt],
            bt = (0, Ct.c)("BABYLON.Animation");
          bt && dt.animations.push(bt.Parse(jt))
        }
      return dt
    }
    zt || (zt = !0, Rt.CreateFromImages = lt, Rt.CreateFromPrefilteredData = Bt, Rt.Parse = Yt, Qt.g._CubeTextureParser = Yt, (0, Ct.g)("BABYLON.CubeTexture", Rt))
  },
  43010: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct
    });
    var dt = bt(40187),
      qt = bt(42298),
      Kt = bt(41754),
      Wt = bt(41665),
      Dt = bt(41653);
    let Qt = !1;
    class Ct extends qt.g {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ct = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Jt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Vt = arguments.length > 6 ? arguments[6] : void 0;
        const pt = !bt || bt._isScene;
        super(null, pt ? bt : bt?.xT, pt ? !dt : bt, Vt, Ct, void 0, void 0, void 0, void 0, Jt), Qt || (Qt = !0, Wt.ThinEngine.prototype.createDynamicTexture = function(tt, jt, bt, dt) {
          const qt = new Dt.d(this, 4);
          return qt.baseWidth = tt, qt.baseHeight = jt, bt && (tt = this.needPOTTextures ? (0, Kt.e)(tt, this._caps.maxTextureSize) : tt, jt = this.needPOTTextures ? (0, Kt.e)(jt, this._caps.maxTextureSize) : jt), qt.width = tt, qt.height = jt, qt.isReady = !1, qt.generateMipMaps = bt, qt.samplingMode = dt, this.updateTextureSamplingMode(dt, qt), this._internalTexturesCache.push(qt), qt
        }, Wt.ThinEngine.prototype.updateDynamicTexture = function(tt, jt, bt) {
          let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            qt = arguments.length > 4 ? arguments[4] : void 0,
            Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!tt) return;
          const Wt = this._gl,
            Dt = Wt.TEXTURE_2D,
            Qt = this._bindTextureDirectly(Dt, tt, !0, Kt);
          this._unpackFlipY(void 0 === bt ? tt.invertY : bt), dt && Wt.pixelStorei(Wt.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Ct = this._getWebGLTextureType(tt.type),
            Jt = this._getInternalFormat(qt || tt.format),
            Vt = this._getRGBABufferInternalSizedFormat(tt.type, Jt);
          Wt.texImage2D(Dt, 0, Vt, Jt, Ct, jt), tt.generateMipMaps && Wt.generateMipmap(Dt), Qt || this._bindTextureDirectly(Dt, null), dt && Wt.pixelStorei(Wt.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), qt && (tt.format = qt), tt._dynamicTextureSource = jt, tt._premulAlpha = dt, tt.invertY = bt || !1, tt.isReady = !0
        }), this.name = tt, this.wrapU = qt.g.CLAMP_ADDRESSMODE, this.wrapV = qt.g.CLAMP_ADDRESSMODE, this._generateMipMaps = dt;
        const It = this._getEngine();
        if (!It) return;
        if (jt.getContext) this._canvas = jt, this._ownCanvas = !1, this._texture = It.createDynamicTexture(this._canvas.width, this._canvas.height, dt, Ct);
        else {
          this._canvas = It.createCanvas(1, 1), this._ownCanvas = !0;
          const tt = jt;
          tt.width || 0 === tt.width ? this._texture = It.createDynamicTexture(tt.width, tt.height, dt, Ct) : this._texture = It.createDynamicTexture(jt, jt, dt, Ct)
        }
        const Tt = this.getSize();
        this._canvas.width !== Tt.width && (this._canvas.width = Tt.width), this._canvas.height !== Tt.height && (this._canvas.height = Tt.height), this._context = this._canvas.getContext("2d")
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
        const jt = this.getSize();
        jt.width *= tt, jt.height *= tt, this._recreate(jt)
      }
      scaleTo(tt, jt) {
        const bt = this.getSize();
        bt.width = tt, bt.height = jt, this._recreate(bt)
      }
      getContext() {
        return this._context
      }
      clear(tt) {
        const jt = this.getSize();
        tt && (this._context.fillStyle = tt), this._context.clearRect(0, 0, jt.width, jt.height)
      }
      update(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === tt || tt, jt, this._format || void 0, void 0, bt)
      }
      drawText(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Qt = this.getSize();
        if (Kt && (this._context.fillStyle = Kt, this._context.fillRect(0, 0, Qt.width, Qt.height)), this._context.font = dt, null === jt || void 0 === jt) {
          const bt = this._context.measureText(tt);
          jt = (Qt.width - bt.width) / 2
        }
        if (null === bt || void 0 === bt) {
          const tt = parseInt(dt.replace(/\D/g, ""));
          bt = Qt.height / 2 + tt / 3.65
        }
        this._context.fillStyle = qt || "", this._context.fillText(tt, jt, bt), Dt && this.update(Wt)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const tt = this.Hx();
        if (!tt) return this;
        const jt = this.getSize(),
          bt = new Ct(this.name, jt, tt, this._generateMipMaps);
        return bt.hasAlpha = this.hasAlpha, bt.level = this.level, bt.wrapU = this.wrapU, bt.wrapV = this.wrapV, bt
      }
      serialize() {
        const tt = this.Hx();
        tt && !tt.isReady() && dt.d.Warn("The scene must be ready before serializing the dynamic texture");
        const jt = super.serialize();
        return Ct._IsCanvasElement(this._canvas) && (jt.base64String = this._canvas.toDataURL()), jt.invertY = this._invertY, jt.samplingMode = this.samplingMode, jt
      }
      static _IsCanvasElement(tt) {
        return void 0 !== tt.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  42985: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(42298);
    class qt extends dt.g {
      get depth() {
        return this._depth
      }
      constructor(tt, jt, bt, qt, Kt, Wt) {
        let Dt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Qt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : dt.g.TRILINEAR_SAMPLINGMODE,
          Jt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Vt = arguments.length > 10 ? arguments[10] : void 0,
          pt = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Wt, !Dt, Qt), this.format = Kt, this._texture = Wt.HI().createRawTexture2DArray(tt, jt, bt, qt, Kt, Dt, Qt, Ct, null, Jt, Vt ?? 0, pt), this._depth = qt, this.is2DArray = !0
      }
      update(tt) {
        this.updateMipLevel(tt, 0)
      }
      updateMipLevel(tt, jt) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, tt, this._texture.format, this._texture.invertY, null, this._texture.type, jt)
      }
      static CreateRGBATexture(tt, jt, bt, dt, Kt) {
        return new qt(tt, jt, bt, dt, 5, Kt, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  42981: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt.e
    });
    var dt = bt(42170);
    (0, dt.f)()
  },
  41896: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.f
    });
    var dt = bt(41904);
    (0, dt.c)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);