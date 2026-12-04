export const id = 319;
export const ids = [319];
export const modules = {
  43957: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Xs
    });
    var fs = xs(42004),
      Bs = xs(43740),
      Gs = xs(43928),
      Ys = {};
    class Xs {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const ds = ss.getSimpleName();
        this.attached[ds] ? fs.d.Warn("camera input of type " + ds + " already exists on camera") : (this.attached[ds] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const ds in this.attached) {
          const xs = this.attached[ds];
          if (xs === ss) return xs.detachControl(), xs.camera = null, delete this.attached[ds], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const ds in this.attached) {
          const xs = this.attached[ds];
          xs.getClassName() === ss && (xs.detachControl(), xs.camera = null, delete this.attached[ds], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const ds = this.checkInputs;
        return () => {
          ds(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Gs.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const ds in this.attached) this.attached[ds].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ds in this.attached) this.attached[ds].detachControl(), ss && (this.attached[ds].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const ds = this.attached[ss];
          ds.checkInputs && (this.checkInputs = this._addCheckInputs(ds.checkInputs.bind(ds)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const ds = {};
        for (const xs in this.attached) {
          const ss = this.attached[xs],
            fs = Bs.b.Serialize(ss);
          ds[ss.getClassName()] = fs
        }
        ss.inputsmgr = ds
      }
      parse(ss) {
        const ds = ss.inputsmgr;
        if (ds) {
          this.clear();
          for (const ss in ds) {
            const xs = Ys[ss];
            if (xs) {
              const fs = ds[ss],
                Gs = Bs.b.Parse((() => new xs), fs, null);
              this.add(Gs)
            }
          }
        } else
          for (const xs in this.attached) {
            const ds = Ys[this.attached[xs].getClassName()];
            if (ds) {
              const fs = Bs.b.Parse((() => new ds), ss, null);
              this.remove(this.attached[xs]), this.add(fs)
            }
          }
      }
    }
  },
  44862: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ps
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43621),
      Ys = xs(40273),
      Xs = xs(43715),
      rs = xs(44225),
      Es = xs(40317),
      qs = xs(40298),
      Ns = xs(43740),
      Ks = xs(43560),
      ws = xs(42004),
      Ls = xs(43763),
      Vs = xs(41150),
      Fs = xs(43804);
    var is = xs(43623);
    let Os = !1;
    let ps = (() => {
        var ss;
        let ds, xs, Es, ps, us, gs, es, Rs, Ss, bs = Xs.e,
          Ws = [],
          cs = [],
          Hs = [],
          vs = [],
          Us = [],
          Ts = [],
          ys = [],
          Zs = [],
          Cs = [],
          As = [],
          zs = [],
          as = [],
          ls = [],
          os = [],
          ms = [];
        return ss = class extends bs {
          set boundingBoxSize(ss) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
            this._boundingBoxSize = ss;
            const ds = this.x_();
            ds && ds.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ss) {
            this._rotationY = ss, this.setReflectionTextureMatrix(Ys.d.RotationY(this._rotationY))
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
          constructor(ss, ds) {
            let xs, Bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Gs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ns = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              us = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              gs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              es = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Rs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Ss = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              bs = arguments.length > 13 ? arguments[13] : void 0,
              Is = arguments.length > 14 ? arguments[14] : void 0;
            super(ds), this._delayedOnLoad = (0, fs.l)(this, Ws), this.onLoadObservable = new qs.c, this.url = (0, fs.l)(this, cs, void 0), this.boundingBoxPosition = ((0, fs.l)(this, Hs), (0, fs.l)(this, vs, Ys.o.Zero())), this._boundingBoxSize = (0, fs.l)(this, Us), this._rotationY = 0, this._files = (0, fs.l)(this, Ts, null), this._forcedExtension = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, null)), this._extensions = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, null)), this._textureMatrix = ((0, fs.l)(this, zs), (0, fs.l)(this, as, void 0)), this._textureMatrixRefraction = ((0, fs.l)(this, ls), (0, fs.l)(this, os, new Ys.d)), this._format = (0, fs.l)(this, ms), this._buffer = null, Os || (Os = !0, is.e.prototype._partialLoadFile = function(ss, ds, xs, fs) {
              let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ss, (ss => {
                xs[ds] = ss, xs._internalCount++, 6 === xs._internalCount && fs(xs)
              }), void 0, void 0, !0, ((ss, ds) => {
                Bs && ss && Bs(ss.status + " " + ss.statusText, ds)
              }))
            }, is.e.prototype._cascadeLoadFiles = function(ss, ds, xs) {
              let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Bs = [];
              Bs._internalCount = 0;
              for (let Gs = 0; Gs < 6; Gs++) this._partialLoadFile(xs[Gs], Gs, Bs, ds, fs)
            }, is.e.prototype._cascadeLoadImgs = function(ss, ds, xs, fs) {
              let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Gs = arguments.length > 5 ? arguments[5] : void 0;
              const Ys = [];
              Ys._internalCount = 0;
              for (let Xs = 0; Xs < 6; Xs++) this._partialLoadImg(fs[Xs], Xs, Ys, ss, ds, xs, Bs, Gs)
            }, is.e.prototype._partialLoadImg = function(ss, ds, xs, fs, Bs, Gs) {
              let Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Xs = arguments.length > 7 ? arguments[7] : void 0;
              const rs = (0, Vs.d)();
              (0, Ls.n)(ss, (ss => {
                xs[ds] = ss, xs._internalCount++, fs && fs.removePendingData(rs), 6 === xs._internalCount && Gs && Gs(Bs, xs)
              }), ((ss, ds) => {
                fs && fs.removePendingData(rs), Ys && Ys(ss, ds)
              }), fs ? fs.offlineProvider : null, Xs), fs && fs.addPendingData(rs)
            }, is.e.prototype.createCubeTextureBase = function(ss, ds, xs, fs) {
              let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Ys = arguments.length > 6 ? arguments[6] : void 0,
                Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Es = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                qs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Ns = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Ls = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Vs = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                is = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Os = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const ps = Ns || new Ks.b(this, 7);
              ps.isCube = !0, ps.url = ss, ps.generateMipMaps = !fs, ps._lodGenerationScale = Es, ps._lodGenerationOffset = qs, ps._useSRGBBuffer = !!is && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!fs), ps !== Ns && (ps.label = ss.substring(0, 60)), this._doNotHandleContextLost || (ps._extension = Xs, ps._files = xs, ps._buffer = Os);
              const us = ss;
              this._transformTextureUrl && !Ns && (ss = this._transformTextureUrl(ss));
              const gs = Xs ?? function(ss) {
                  const ds = ss.split("?")[0],
                    xs = ds.lastIndexOf(".");
                  return xs > -1 ? ds.substring(xs).toLowerCase() : ""
                }(ss),
                es = (0, Fs.b)(gs),
                Rs = (ss, ds) => {
                  ps.dispose(), Gs ? Gs(ss, ds) : ss && ws.d.Warn(ss)
                },
                Ss = (Gs, Ns) => {
                  ss === us ? Gs && Rs(Gs.status + " " + Gs.statusText, Ns) : (ws.d.Warn(`Failed to load ${ss}, falling back to the ${us}`), this.createCubeTextureBase(us, ds, xs, !!fs, Bs, Rs, Ys, Xs, rs, Es, qs, ps, Ls, Vs, is, Os))
                };
              if (es) es.then((fs => {
                const Gs = ss => {
                  Ls && Ls(ps, ss), fs.loadCubeData(ss, ps, rs, Bs, ((ss, ds) => {
                    Rs(ss, ds)
                  }))
                };
                Os ? Gs(Os) : xs && 6 === xs.length ? fs.supportCascades ? this._cascadeLoadFiles(ds, (ss => Gs(ss.map((ss => new Uint8Array(ss))))), xs, Rs) : Rs("Textures type does not support cascades.") : this._loadFile(ss, (ss => Gs(new Uint8Array(ss))), void 0, ds ? ds.offlineProvider || null : void 0, !0, Ss)
              }));
              else {
                if (!xs || 0 === xs.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(ds, ps, ((ss, ds) => {
                  Vs && Vs(ss, ds)
                }), xs, Rs)
              }
              return this._internalTexturesCache.push(ps), ps
            }), this.name = ss, this.url = ss, this._noMipmap = Gs, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ys.d.Identity(), this.coordinatesMode = rs.i.CUBIC_MODE;
            let Qs = null;
            null === Bs || Array.isArray(Bs) ? (this._noMipmap = Gs, this._format = ps, this._createPolynomials = es, xs = Bs, this._loaderOptions = bs, this._useSRGBBuffer = Is, this._lodScale = Rs, this._lodOffset = Ss) : (xs = Bs.extensions ?? null, this._noMipmap = Bs.noMipmap ?? !1, Xs = Bs.files ?? null, Qs = Bs.buffer ?? null, this._format = Bs.format ?? 5, us = Bs.prefiltered ?? !1, gs = Bs.forcedExtension ?? null, this._createPolynomials = Bs.createPolynomials ?? !1, this._lodScale = Bs.lodScale ?? .8, this._lodOffset = Bs.lodOffset ?? 0, this._loaderOptions = Bs.loaderOptions, this._useSRGBBuffer = Bs.useSRGBBuffer, this._sphericalPolynomialTargetSize = Bs.sphericalPolynomialTargetSize ?? 0, Es = Bs.onLoad ?? null, Ns = Bs.onError ?? null), (ss || Xs) && this.updateURL(ss, gs, Es, us, Ns, xs, this.x_()?.useDelayedTextureLoading, Xs, Qs)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, ds && (this._forcedExtension = ds);
            const Es = ss.lastIndexOf("."),
              qs = ds || (Es > -1 ? ss.substring(Es).toLowerCase() : ""),
              Ns = 0 === qs.indexOf(".dds"),
              Ks = 0 === qs.indexOf(".env"),
              ws = 0 === qs.indexOf(".basis");
            if (Ks ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = fs, fs && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Xs) this._files = Xs;
            else if (ws || Ks || Ns || Gs || (Gs = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Gs) {
              for (let ds = 0; ds < Gs.length; ds++) this._files.push(ss + Gs[ds]);
              this._extensions = Gs
            }
            this._buffer = rs, Ys ? (this.delayLoadState = 4, this._delayedOnLoad = xs, this._delayedOnError = Bs) : this._loadTexture(xs, Bs)
          }
          delayLoad(ss) {
            4 === this.delayLoadState && (ss && (this._forcedExtension = ss), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ss) {
            if (ss.updateFlag === this._textureMatrix.updateFlag) return;
            if (ss.isIdentity() !== this._textureMatrix.isIdentity() && this.x_()?.markAllMaterialsAsDirty(1, (ss => -1 !== ss.getActiveTextures().indexOf(this))), this._textureMatrix = ss, !this.x_()?.useRightHandedSystem) return;
            const ds = Ys.k.kK[0],
              xs = Ys.k.Quaternion[0],
              fs = Ys.k.kK[1];
            this._textureMatrix.decompose(ds, xs, fs), xs.z *= -1, xs.w *= -1, Ys.d.ComposeToRef(ds, xs, fs, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.x_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const xs = this.x_(),
              fs = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Bs = () => {
                this.onLoadObservable.notifyObservers(this), fs && (fs.dispose(), this.x_()?.markAllMaterialsAsDirty(1)), ss && ss()
              },
              Ys = (ss, xs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ss,
                  exception: xs
                }, ds && ds(ss, xs), rs.i.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Gs.b.SetImmediate((() => Bs())) : this._texture.onLoadedObservable.add((() => Bs())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, xs, this._lodScale, this._lodOffset, ss, Ys, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, xs, this._files, this._noMipmap, ss, Ys, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let ds = 0;
            const xs = this.irradianceTexture,
              fs = Ns.b.Clone((() => {
                const xs = new ss(this.url, this.x_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return ds = xs.uniqueId, xs
              }), this);
            return fs.uniqueId = ds, xs && !this.irradianceTexture && (this.irradianceTexture = xs), fs
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.H)()], Es = [(0, Bs.H)()], ps = [(0, Bs.I)("rotationY")], us = [(0, Bs.I)("files")], gs = [(0, Bs.I)("forcedExtension")], es = [(0, Bs.I)("extensions")], Rs = [(0, Bs.t)("textureMatrix")], Ss = [(0, Bs.t)("textureMatrixRefraction")], (0, fs.h)(ss, null, Es, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxSize" in ss,
              get: ss => ss.boundingBoxSize
            },
            metadata: Gs
          }, null, Ws), (0, fs.h)(ss, null, ps, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotationY" in ss,
              set: (ss, ds) => {
                ss.rotationY = ds
              }
            },
            metadata: Gs
          }, null, Ws), (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, ds) => {
                ss.url = ds
              }
            },
            metadata: Gs
          }, cs, Hs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxPosition" in ss,
              get: ss => ss.boundingBoxPosition,
              set: (ss, ds) => {
                ss.boundingBoxPosition = ds
              }
            },
            metadata: Gs
          }, vs, Us), (0, fs.h)(null, null, us, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ss => "_files" in ss,
              get: ss => ss._files,
              set: (ss, ds) => {
                ss._files = ds
              }
            },
            metadata: Gs
          }, Ts, ys), (0, fs.h)(null, null, gs, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ss => "_forcedExtension" in ss,
              get: ss => ss._forcedExtension,
              set: (ss, ds) => {
                ss._forcedExtension = ds
              }
            },
            metadata: Gs
          }, Zs, Cs), (0, fs.h)(null, null, es, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "_extensions" in ss,
              get: ss => ss._extensions,
              set: (ss, ds) => {
                ss._extensions = ds
              }
            },
            metadata: Gs
          }, As, zs), (0, fs.h)(null, null, Rs, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrix" in ss,
              get: ss => ss._textureMatrix,
              set: (ss, ds) => {
                ss._textureMatrix = ds
              }
            },
            metadata: Gs
          }, as, ls), (0, fs.h)(null, null, Ss, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrixRefraction" in ss,
              get: ss => ss._textureMatrixRefraction,
              set: (ss, ds) => {
                ss._textureMatrixRefraction = ds
              }
            },
            metadata: Gs
          }, os, ms), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      us = !1;

    function gs(ss, ds, xs) {
      let fs = "";
      for (const Bs of ss) fs += Bs;
      return new ps(fs, ds, null, xs, ss)
    }

    function es(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Bs = ds.useDelayedTextureLoading;
      ds.useDelayedTextureLoading = !1;
      const Gs = new ps(ss, ds, null, !1, null, null, null, void 0, !0, xs, fs);
      return ds.useDelayedTextureLoading = Bs, Gs
    }

    function Rs(ss, ds, xs) {
      const fs = Ns.b.Parse((() => {
        let fs = !1;
        return ss.prefiltered && (fs = ss.prefiltered), new ps(xs + (ss.url ?? ss.name), ds, ss.extensions, !1, ss.files || null, null, null, void 0, fs, ss.forcedExtension)
      }), ss, ds);
      if (ss.boundingBoxPosition && (fs.boundingBoxPosition = Ys.o.FromArray(ss.boundingBoxPosition)), ss.boundingBoxSize && (fs.boundingBoxSize = Ys.o.FromArray(ss.boundingBoxSize)), ss.animations)
        for (let Bs = 0; Bs < ss.animations.length; Bs++) {
          const ds = ss.animations[Bs],
            xs = (0, Es.c)("BABYLON.Animation");
          xs && fs.animations.push(xs.Parse(ds))
        }
      return fs
    }
    us || (us = !0, ps.CreateFromImages = gs, ps.CreateFromPrefilteredData = es, ps.Parse = Rs, rs.i._CubeTextureParser = Rs, (0, Es.e)("BABYLON.CubeTexture", ps))
  },
  44909: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(42004),
      Bs = xs(44225),
      Gs = xs(43652),
      Ys = xs(43569),
      Xs = xs(43560);
    let rs = !1;
    class Es extends Bs.i {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          qs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Ns = arguments.length > 6 ? arguments[6] : void 0;
        const Ks = !xs || xs._isScene;
        super(null, Ks ? xs : xs?.Dw, Ks ? !fs : xs, Ns, Es, void 0, void 0, void 0, void 0, qs), rs || (rs = !0, Ys.ThinEngine.prototype.createDynamicTexture = function(ss, ds, xs, fs) {
          const Bs = new Xs.b(this, 4);
          return Bs.baseWidth = ss, Bs.baseHeight = ds, xs && (ss = this.needPOTTextures ? (0, Gs.i)(ss, this._caps.maxTextureSize) : ss, ds = this.needPOTTextures ? (0, Gs.i)(ds, this._caps.maxTextureSize) : ds), Bs.width = ss, Bs.height = ds, Bs.isReady = !1, Bs.generateMipMaps = xs, Bs.samplingMode = fs, this.updateTextureSamplingMode(fs, Bs), this._internalTexturesCache.push(Bs), Bs
        }, Ys.ThinEngine.prototype.updateDynamicTexture = function(ss, ds, xs) {
          let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Bs = arguments.length > 4 ? arguments[4] : void 0,
            Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ss) return;
          const Ys = this._gl,
            Xs = Ys.TEXTURE_2D,
            rs = this._bindTextureDirectly(Xs, ss, !0, Gs);
          this._unpackFlipY(void 0 === xs ? ss.invertY : xs), fs && Ys.pixelStorei(Ys.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Es = this._getWebGLTextureType(ss.type),
            qs = this._getInternalFormat(Bs || ss.format),
            Ns = this._getRGBABufferInternalSizedFormat(ss.type, qs);
          Ys.texImage2D(Xs, 0, Ns, qs, Es, ds), ss.generateMipMaps && Ys.generateMipmap(Xs), rs || this._bindTextureDirectly(Xs, null), fs && Ys.pixelStorei(Ys.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Bs && (ss.format = Bs), ss._dynamicTextureSource = ds, ss._premulAlpha = fs, ss.invertY = xs || !1, ss.isReady = !0
        }), this.name = ss, this.wrapU = Bs.i.CLAMP_ADDRESSMODE, this.wrapV = Bs.i.CLAMP_ADDRESSMODE, this._generateMipMaps = fs;
        const ws = this._getEngine();
        if (!ws) return;
        if (ds.getContext) this._canvas = ds, this._ownCanvas = !1, this._texture = ws.createDynamicTexture(this._canvas.width, this._canvas.height, fs, Es);
        else {
          this._canvas = ws.createCanvas(1, 1), this._ownCanvas = !0;
          const ss = ds;
          ss.width || 0 === ss.width ? this._texture = ws.createDynamicTexture(ss.width, ss.height, fs, Es) : this._texture = ws.createDynamicTexture(ds, ds, fs, Es)
        }
        const Ls = this.getSize();
        this._canvas.width !== Ls.width && (this._canvas.width = Ls.width), this._canvas.height !== Ls.height && (this._canvas.height = Ls.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(ss) {
        this._canvas.width = ss.width, this._canvas.height = ss.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ss.width, ss.height, this._generateMipMaps, this.samplingMode)
      }
      scale(ss) {
        const ds = this.getSize();
        ds.width *= ss, ds.height *= ss, this._recreate(ds)
      }
      scaleTo(ss, ds) {
        const xs = this.getSize();
        xs.width = ss, xs.height = ds, this._recreate(xs)
      }
      getContext() {
        return this._context
      }
      clear(ss) {
        const ds = this.getSize();
        ss && (this._context.fillStyle = ss), this._context.clearRect(0, 0, ds.width, ds.height)
      }
      update(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ss || ss, ds, this._format || void 0, void 0, xs)
      }
      drawText(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const rs = this.getSize();
        if (Gs && (this._context.fillStyle = Gs, this._context.fillRect(0, 0, rs.width, rs.height)), this._context.font = fs, null === ds || void 0 === ds) {
          const xs = this._context.measureText(ss);
          ds = (rs.width - xs.width) / 2
        }
        if (null === xs || void 0 === xs) {
          const ss = parseInt(fs.replace(/\D/g, ""));
          xs = rs.height / 2 + ss / 3.65
        }
        this._context.fillStyle = Bs || "", this._context.fillText(ss, ds, xs), Xs && this.update(Ys)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ss = this.x_();
        if (!ss) return this;
        const ds = this.getSize(),
          xs = new Es(this.name, ds, ss, this._generateMipMaps);
        return xs.hasAlpha = this.hasAlpha, xs.level = this.level, xs.wrapU = this.wrapU, xs.wrapV = this.wrapV, xs
      }
      serialize() {
        const ss = this.x_();
        ss && !ss.isReady() && fs.d.Warn("The scene must be ready before serializing the dynamic texture");
        const ds = super.serialize();
        return Es._IsCanvasElement(this._canvas) && (ds.base64String = this._canvas.toDataURL()), ds.invertY = this._invertY, ds.samplingMode = this.samplingMode, ds
      }
      static _IsCanvasElement(ss) {
        return void 0 !== ss.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44883: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(44225);
    class Bs extends fs.i {
      get depth() {
        return this._depth
      }
      constructor(ss, ds, xs, Bs, Gs, Ys) {
        let Xs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          rs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : fs.i.TRILINEAR_SAMPLINGMODE,
          qs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ns = arguments.length > 10 ? arguments[10] : void 0,
          Ks = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Ys, !Xs, rs), this.format = Gs, this._texture = Ys.IK().createRawTexture2DArray(ss, ds, xs, Bs, Gs, Xs, rs, Es, null, qs, Ns ?? 0, Ks), this._depth = Bs, this.is2DArray = !0
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, ds) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, ds)
      }
      static CreateRGBATexture(ss, ds, xs, fs, Gs) {
        return new Bs(ss, ds, xs, fs, 5, Gs, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44879: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.b
    });
    var fs = xs(44098);
    (0, fs.e)()
  },
  43812: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs.h
    });
    var fs = xs(43818);
    (0, fs.e)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);