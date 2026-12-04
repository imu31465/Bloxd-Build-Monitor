export const id = 318;
export const ids = [318];
export const modules = {
  43766: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => gs
    });
    var Ps = qs(41789),
      as = qs(43552),
      Ys = qs(43751),
      bs = {};
    class gs {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Ms = ss.getSimpleName();
        this.attached[Ms] ? Ps.e.Warn("camera input of type " + Ms + " already exists on camera") : (this.attached[Ms] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Ms in this.attached) {
          const qs = this.attached[Ms];
          if (qs === ss) return qs.detachControl(), qs.camera = null, delete this.attached[Ms], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Ms in this.attached) {
          const qs = this.attached[Ms];
          qs.getClassName() === ss && (qs.detachControl(), qs.camera = null, delete this.attached[Ms], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Ms = this.checkInputs;
        return () => {
          Ms(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Ys.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Ms in this.attached) this.attached[Ms].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Ms in this.attached) this.attached[Ms].detachControl(), ss && (this.attached[Ms].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Ms = this.attached[ss];
          Ms.checkInputs && (this.checkInputs = this._addCheckInputs(Ms.checkInputs.bind(Ms)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Ms = {};
        for (const qs in this.attached) {
          const ss = this.attached[qs],
            Ps = as.e.Serialize(ss);
          Ms[ss.getClassName()] = Ps
        }
        ss.inputsmgr = Ms
      }
      parse(ss) {
        const Ms = ss.inputsmgr;
        if (Ms) {
          this.clear();
          for (const ss in Ms) {
            const qs = bs[ss];
            if (qs) {
              const Ps = Ms[ss],
                Ys = as.e.Parse((() => new qs), Ps, null);
              this.add(Ys)
            }
          }
        } else
          for (const qs in this.attached) {
            const Ms = bs[this.attached[qs].getClassName()];
            if (Ms) {
              const Ps = as.e.Parse((() => new Ms), ss, null);
              this.remove(this.attached[qs]), this.add(Ps)
            }
          }
      }
    }
  },
  44620: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Gs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43419),
      bs = qs(40067),
      gs = qs(43527),
      vs = qs(44014),
      Fs = qs(40115),
      zs = qs(40093),
      Xs = qs(43552),
      ds = qs(43358),
      os = qs(41789),
      Bs = qs(43580),
      Os = qs(40945),
      is = qs(43619);
    var Ds = qs(43425);
    let ts = !1;
    let Gs = (() => {
        var ss;
        let Ms, qs, Fs, Gs, Zs, Us, Qs, Ws, Es, cs = gs.d,
          Ss = [],
          ps = [],
          Hs = [],
          Ks = [],
          ns = [],
          Is = [],
          ks = [],
          xs = [],
          Ls = [],
          Ts = [],
          ls = [],
          As = [],
          fs = [],
          Rs = [],
          ys = [];
        return ss = class extends cs {
          set boundingBoxSize(ss) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
            this._boundingBoxSize = ss;
            const Ms = this.kN();
            Ms && Ms.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ss) {
            this._rotationY = ss, this.setReflectionTextureMatrix(bs.c.RotationY(this._rotationY))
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
          constructor(ss, Ms) {
            let qs, as = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ys = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Qs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Ws = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Es = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              cs = arguments.length > 13 ? arguments[13] : void 0,
              Cs = arguments.length > 14 ? arguments[14] : void 0;
            super(Ms), this._delayedOnLoad = (0, Ps.m)(this, Ss), this.onLoadObservable = new zs.d, this.url = (0, Ps.m)(this, ps, void 0), this.boundingBoxPosition = ((0, Ps.m)(this, Hs), (0, Ps.m)(this, Ks, bs.l.Zero())), this._boundingBoxSize = (0, Ps.m)(this, ns), this._rotationY = 0, this._files = (0, Ps.m)(this, Is, null), this._forcedExtension = ((0, Ps.m)(this, ks), (0, Ps.m)(this, xs, null)), this._extensions = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, null)), this._textureMatrix = ((0, Ps.m)(this, ls), (0, Ps.m)(this, As, void 0)), this._textureMatrixRefraction = ((0, Ps.m)(this, fs), (0, Ps.m)(this, Rs, new bs.c)), this._format = (0, Ps.m)(this, ys), this._buffer = null, ts || (ts = !0, Ds.d.prototype._partialLoadFile = function(ss, Ms, qs, Ps) {
              let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ss, (ss => {
                qs[Ms] = ss, qs._internalCount++, 6 === qs._internalCount && Ps(qs)
              }), void 0, void 0, !0, ((ss, Ms) => {
                as && ss && as(ss.status + " " + ss.statusText, Ms)
              }))
            }, Ds.d.prototype._cascadeLoadFiles = function(ss, Ms, qs) {
              let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const as = [];
              as._internalCount = 0;
              for (let Ys = 0; Ys < 6; Ys++) this._partialLoadFile(qs[Ys], Ys, as, Ms, Ps)
            }, Ds.d.prototype._cascadeLoadImgs = function(ss, Ms, qs, Ps) {
              let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ys = arguments.length > 5 ? arguments[5] : void 0;
              const bs = [];
              bs._internalCount = 0;
              for (let gs = 0; gs < 6; gs++) this._partialLoadImg(Ps[gs], gs, bs, ss, Ms, qs, as, Ys)
            }, Ds.d.prototype._partialLoadImg = function(ss, Ms, qs, Ps, as, Ys) {
              let bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                gs = arguments.length > 7 ? arguments[7] : void 0;
              const vs = (0, Os.b)();
              (0, Bs.p)(ss, (ss => {
                qs[Ms] = ss, qs._internalCount++, Ps && Ps.removePendingData(vs), 6 === qs._internalCount && Ys && Ys(as, qs)
              }), ((ss, Ms) => {
                Ps && Ps.removePendingData(vs), bs && bs(ss, Ms)
              }), Ps ? Ps.offlineProvider : null, gs), Ps && Ps.addPendingData(vs)
            }, Ds.d.prototype.createCubeTextureBase = function(ss, Ms, qs, Ps) {
              let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                bs = arguments.length > 6 ? arguments[6] : void 0,
                gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Fs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                zs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Xs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Bs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Os = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Ds = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                ts = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Gs = Xs || new ds.e(this, 7);
              Gs.isCube = !0, Gs.url = ss, Gs.generateMipMaps = !Ps, Gs._lodGenerationScale = Fs, Gs._lodGenerationOffset = zs, Gs._useSRGBBuffer = !!Ds && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Ps), Gs !== Xs && (Gs.label = ss.substring(0, 60)), this._doNotHandleContextLost || (Gs._extension = gs, Gs._files = qs, Gs._buffer = ts);
              const Zs = ss;
              this._transformTextureUrl && !Xs && (ss = this._transformTextureUrl(ss));
              const Us = gs ?? function(ss) {
                  const Ms = ss.split("?")[0],
                    qs = Ms.lastIndexOf(".");
                  return qs > -1 ? Ms.substring(qs).toLowerCase() : ""
                }(ss),
                Qs = (0, is.e)(Us),
                Ws = (ss, Ms) => {
                  Gs.dispose(), Ys ? Ys(ss, Ms) : ss && os.e.Warn(ss)
                },
                Es = (Ys, Xs) => {
                  ss === Zs ? Ys && Ws(Ys.status + " " + Ys.statusText, Xs) : (os.e.Warn(`Failed to load ${ss}, falling back to the ${Zs}`), this.createCubeTextureBase(Zs, Ms, qs, !!Ps, as, Ws, bs, gs, vs, Fs, zs, Gs, Bs, Os, Ds, ts))
                };
              if (Qs) Qs.then((Ps => {
                const Ys = ss => {
                  Bs && Bs(Gs, ss), Ps.loadCubeData(ss, Gs, vs, as, ((ss, Ms) => {
                    Ws(ss, Ms)
                  }))
                };
                ts ? Ys(ts) : qs && 6 === qs.length ? Ps.supportCascades ? this._cascadeLoadFiles(Ms, (ss => Ys(ss.map((ss => new Uint8Array(ss))))), qs, Ws) : Ws("Textures type does not support cascades.") : this._loadFile(ss, (ss => Ys(new Uint8Array(ss))), void 0, Ms ? Ms.offlineProvider || null : void 0, !0, Es)
              }));
              else {
                if (!qs || 0 === qs.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Ms, Gs, ((ss, Ms) => {
                  Os && Os(ss, Ms)
                }), qs, Ws)
              }
              return this._internalTexturesCache.push(Gs), Gs
            }), this.name = ss, this.url = ss, this._noMipmap = Ys, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = bs.c.Identity(), this.coordinatesMode = vs.e.CUBIC_MODE;
            let es = null;
            null === as || Array.isArray(as) ? (this._noMipmap = Ys, this._format = Gs, this._createPolynomials = Qs, qs = as, this._loaderOptions = cs, this._useSRGBBuffer = Cs, this._lodScale = Ws, this._lodOffset = Es) : (qs = as.extensions ?? null, this._noMipmap = as.noMipmap ?? !1, gs = as.files ?? null, es = as.buffer ?? null, this._format = as.format ?? 5, Zs = as.prefiltered ?? !1, Us = as.forcedExtension ?? null, this._createPolynomials = as.createPolynomials ?? !1, this._lodScale = as.lodScale ?? .8, this._lodOffset = as.lodOffset ?? 0, this._loaderOptions = as.loaderOptions, this._useSRGBBuffer = as.useSRGBBuffer, this._sphericalPolynomialTargetSize = as.sphericalPolynomialTargetSize ?? 0, Fs = as.onLoad ?? null, Xs = as.onError ?? null), (ss || gs) && this.updateURL(ss, Us, Fs, Zs, Xs, qs, this.kN()?.useDelayedTextureLoading, gs, es)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, Ms && (this._forcedExtension = Ms);
            const Fs = ss.lastIndexOf("."),
              zs = Ms || (Fs > -1 ? ss.substring(Fs).toLowerCase() : ""),
              Xs = 0 === zs.indexOf(".dds"),
              ds = 0 === zs.indexOf(".env"),
              os = 0 === zs.indexOf(".basis");
            if (ds ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Ps, Ps && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), gs) this._files = gs;
            else if (os || ds || Xs || Ys || (Ys = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Ys) {
              for (let Ms = 0; Ms < Ys.length; Ms++) this._files.push(ss + Ys[Ms]);
              this._extensions = Ys
            }
            this._buffer = vs, bs ? (this.delayLoadState = 4, this._delayedOnLoad = qs, this._delayedOnError = as) : this._loadTexture(qs, as)
          }
          delayLoad(ss) {
            4 === this.delayLoadState && (ss && (this._forcedExtension = ss), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ss) {
            if (ss.updateFlag === this._textureMatrix.updateFlag) return;
            if (ss.isIdentity() !== this._textureMatrix.isIdentity() && this.kN()?.markAllMaterialsAsDirty(1, (ss => -1 !== ss.getActiveTextures().indexOf(this))), this._textureMatrix = ss, !this.kN()?.useRightHandedSystem) return;
            const Ms = bs.i.uB[0],
              qs = bs.i.Quaternion[0],
              Ps = bs.i.uB[1];
            this._textureMatrix.decompose(Ms, qs, Ps), qs.z *= -1, qs.w *= -1, bs.c.ComposeToRef(Ms, qs, Ps, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.kN()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const qs = this.kN(),
              Ps = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const as = () => {
                this.onLoadObservable.notifyObservers(this), Ps && (Ps.dispose(), this.kN()?.markAllMaterialsAsDirty(1)), ss && ss()
              },
              bs = (ss, qs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ss,
                  exception: qs
                }, Ms && Ms(ss, qs), vs.e.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Ys.c.SetImmediate((() => as())) : this._texture.onLoadedObservable.add((() => as())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, qs, this._lodScale, this._lodOffset, ss, bs, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, qs, this._files, this._noMipmap, ss, bs, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Ms = 0;
            const qs = this.irradianceTexture,
              Ps = Xs.e.Clone((() => {
                const qs = new ss(this.url, this.kN() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Ms = qs.uniqueId, qs
              }), this);
            return Ps.uniqueId = Ms, qs && !this.irradianceTexture && (this.irradianceTexture = qs), Ps
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(cs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.L)()], Fs = [(0, as.L)()], Gs = [(0, as.M)("rotationY")], Zs = [(0, as.M)("files")], Us = [(0, as.M)("forcedExtension")], Qs = [(0, as.M)("extensions")], Ws = [(0, as.y)("textureMatrix")], Es = [(0, as.y)("textureMatrixRefraction")], (0, Ps.i)(ss, null, Fs, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxSize" in ss,
              get: ss => ss.boundingBoxSize
            },
            metadata: Ys
          }, null, Ss), (0, Ps.i)(ss, null, Gs, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotationY" in ss,
              set: (ss, Ms) => {
                ss.rotationY = Ms
              }
            },
            metadata: Ys
          }, null, Ss), (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Ms) => {
                ss.url = Ms
              }
            },
            metadata: Ys
          }, ps, Hs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxPosition" in ss,
              get: ss => ss.boundingBoxPosition,
              set: (ss, Ms) => {
                ss.boundingBoxPosition = Ms
              }
            },
            metadata: Ys
          }, Ks, ns), (0, Ps.i)(null, null, Zs, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ss => "_files" in ss,
              get: ss => ss._files,
              set: (ss, Ms) => {
                ss._files = Ms
              }
            },
            metadata: Ys
          }, Is, ks), (0, Ps.i)(null, null, Us, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ss => "_forcedExtension" in ss,
              get: ss => ss._forcedExtension,
              set: (ss, Ms) => {
                ss._forcedExtension = Ms
              }
            },
            metadata: Ys
          }, xs, Ls), (0, Ps.i)(null, null, Qs, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "_extensions" in ss,
              get: ss => ss._extensions,
              set: (ss, Ms) => {
                ss._extensions = Ms
              }
            },
            metadata: Ys
          }, Ts, ls), (0, Ps.i)(null, null, Ws, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrix" in ss,
              get: ss => ss._textureMatrix,
              set: (ss, Ms) => {
                ss._textureMatrix = Ms
              }
            },
            metadata: Ys
          }, As, fs), (0, Ps.i)(null, null, Es, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrixRefraction" in ss,
              get: ss => ss._textureMatrixRefraction,
              set: (ss, Ms) => {
                ss._textureMatrixRefraction = Ms
              }
            },
            metadata: Ys
          }, Rs, ys), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Zs = !1;

    function Us(ss, Ms, qs) {
      let Ps = "";
      for (const as of ss) Ps += as;
      return new Gs(Ps, Ms, null, qs, ss)
    }

    function Qs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const as = Ms.useDelayedTextureLoading;
      Ms.useDelayedTextureLoading = !1;
      const Ys = new Gs(ss, Ms, null, !1, null, null, null, void 0, !0, qs, Ps);
      return Ms.useDelayedTextureLoading = as, Ys
    }

    function Ws(ss, Ms, qs) {
      const Ps = Xs.e.Parse((() => {
        let Ps = !1;
        return ss.prefiltered && (Ps = ss.prefiltered), new Gs(qs + (ss.url ?? ss.name), Ms, ss.extensions, !1, ss.files || null, null, null, void 0, Ps, ss.forcedExtension)
      }), ss, Ms);
      if (ss.boundingBoxPosition && (Ps.boundingBoxPosition = bs.l.FromArray(ss.boundingBoxPosition)), ss.boundingBoxSize && (Ps.boundingBoxSize = bs.l.FromArray(ss.boundingBoxSize)), ss.animations)
        for (let as = 0; as < ss.animations.length; as++) {
          const Ms = ss.animations[as],
            qs = (0, Fs.b)("BABYLON.Animation");
          qs && Ps.animations.push(qs.Parse(Ms))
        }
      return Ps
    }
    Zs || (Zs = !0, Gs.CreateFromImages = Us, Gs.CreateFromPrefilteredData = Qs, Gs.Parse = Ws, vs.e._CubeTextureParser = Ws, (0, Fs.e)("BABYLON.CubeTexture", Gs))
  },
  44655: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs
    });
    var Ps = qs(41789),
      as = qs(44014),
      Ys = qs(43453),
      bs = qs(43364),
      gs = qs(43358);
    let vs = !1;
    class Fs extends as.e {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Xs = arguments.length > 6 ? arguments[6] : void 0;
        const ds = !qs || qs._isScene;
        super(null, ds ? qs : qs?.mO, ds ? !Ps : qs, Xs, Fs, void 0, void 0, void 0, void 0, zs), vs || (vs = !0, bs.ThinEngine.prototype.createDynamicTexture = function(ss, Ms, qs, Ps) {
          const as = new gs.e(this, 4);
          return as.baseWidth = ss, as.baseHeight = Ms, qs && (ss = this.needPOTTextures ? (0, Ys.e)(ss, this._caps.maxTextureSize) : ss, Ms = this.needPOTTextures ? (0, Ys.e)(Ms, this._caps.maxTextureSize) : Ms), as.width = ss, as.height = Ms, as.isReady = !1, as.generateMipMaps = qs, as.samplingMode = Ps, this.updateTextureSamplingMode(Ps, as), this._internalTexturesCache.push(as), as
        }, bs.ThinEngine.prototype.updateDynamicTexture = function(ss, Ms, qs) {
          let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            as = arguments.length > 4 ? arguments[4] : void 0,
            Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ss) return;
          const bs = this._gl,
            gs = bs.TEXTURE_2D,
            vs = this._bindTextureDirectly(gs, ss, !0, Ys);
          this._unpackFlipY(void 0 === qs ? ss.invertY : qs), Ps && bs.pixelStorei(bs.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Fs = this._getWebGLTextureType(ss.type),
            zs = this._getInternalFormat(as || ss.format),
            Xs = this._getRGBABufferInternalSizedFormat(ss.type, zs);
          bs.texImage2D(gs, 0, Xs, zs, Fs, Ms), ss.generateMipMaps && bs.generateMipmap(gs), vs || this._bindTextureDirectly(gs, null), Ps && bs.pixelStorei(bs.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), as && (ss.format = as), ss._dynamicTextureSource = Ms, ss._premulAlpha = Ps, ss.invertY = qs || !1, ss.isReady = !0
        }), this.name = ss, this.wrapU = as.e.CLAMP_ADDRESSMODE, this.wrapV = as.e.CLAMP_ADDRESSMODE, this._generateMipMaps = Ps;
        const os = this._getEngine();
        if (!os) return;
        if (Ms.getContext) this._canvas = Ms, this._ownCanvas = !1, this._texture = os.createDynamicTexture(this._canvas.width, this._canvas.height, Ps, Fs);
        else {
          this._canvas = os.createCanvas(1, 1), this._ownCanvas = !0;
          const ss = Ms;
          ss.width || 0 === ss.width ? this._texture = os.createDynamicTexture(ss.width, ss.height, Ps, Fs) : this._texture = os.createDynamicTexture(Ms, Ms, Ps, Fs)
        }
        const Bs = this.getSize();
        this._canvas.width !== Bs.width && (this._canvas.width = Bs.width), this._canvas.height !== Bs.height && (this._canvas.height = Bs.height), this._context = this._canvas.getContext("2d")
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
        const Ms = this.getSize();
        Ms.width *= ss, Ms.height *= ss, this._recreate(Ms)
      }
      scaleTo(ss, Ms) {
        const qs = this.getSize();
        qs.width = ss, qs.height = Ms, this._recreate(qs)
      }
      getContext() {
        return this._context
      }
      clear(ss) {
        const Ms = this.getSize();
        ss && (this._context.fillStyle = ss), this._context.clearRect(0, 0, Ms.width, Ms.height)
      }
      update(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ss || ss, Ms, this._format || void 0, void 0, qs)
      }
      drawText(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const vs = this.getSize();
        if (Ys && (this._context.fillStyle = Ys, this._context.fillRect(0, 0, vs.width, vs.height)), this._context.font = Ps, null === Ms || void 0 === Ms) {
          const qs = this._context.measureText(ss);
          Ms = (vs.width - qs.width) / 2
        }
        if (null === qs || void 0 === qs) {
          const ss = parseInt(Ps.replace(/\D/g, ""));
          qs = vs.height / 2 + ss / 3.65
        }
        this._context.fillStyle = as || "", this._context.fillText(ss, Ms, qs), gs && this.update(bs)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ss = this.kN();
        if (!ss) return this;
        const Ms = this.getSize(),
          qs = new Fs(this.name, Ms, ss, this._generateMipMaps);
        return qs.hasAlpha = this.hasAlpha, qs.level = this.level, qs.wrapU = this.wrapU, qs.wrapV = this.wrapV, qs
      }
      serialize() {
        const ss = this.kN();
        ss && !ss.isReady() && Ps.e.Warn("The scene must be ready before serializing the dynamic texture");
        const Ms = super.serialize();
        return Fs._IsCanvasElement(this._canvas) && (Ms.base64String = this._canvas.toDataURL()), Ms.invertY = this._invertY, Ms.samplingMode = this.samplingMode, Ms
      }
      static _IsCanvasElement(ss) {
        return void 0 !== ss.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44631: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(44014);
    class as extends Ps.e {
      get depth() {
        return this._depth
      }
      constructor(ss, Ms, qs, as, Ys, bs) {
        let gs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          vs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Ps.e.TRILINEAR_SAMPLINGMODE,
          zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Xs = arguments.length > 10 ? arguments[10] : void 0,
          ds = arguments.length > 11 ? arguments[11] : void 0;
        super(null, bs, !gs, vs), this.format = Ys, this._texture = bs.hB().createRawTexture2DArray(ss, Ms, qs, as, Ys, gs, vs, Fs, null, zs, Xs ?? 0, ds), this._depth = as, this.is2DArray = !0
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, Ms) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, Ms)
      }
      static CreateRGBATexture(ss, Ms, qs, Ps, Ys) {
        return new as(ss, Ms, qs, Ps, 5, Ys, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44628: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps.e
    });
    var Ps = qs(43900);
    (0, Ps.f)()
  },
  43624: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps.g
    });
    var Ps = qs(43633);
    (0, Ps.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);