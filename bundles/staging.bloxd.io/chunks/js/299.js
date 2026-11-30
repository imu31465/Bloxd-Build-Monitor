export const id = 299;
export const ids = [299];
export const modules = {
  42624: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => ls
    });
    var Ts = fs(40759),
      ws = fs(42422),
      Ds = fs(42593),
      Ks = {};
    class ls {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Qs = ss.getSimpleName();
        this.attached[Qs] ? Ts.e.Warn("camera input of type " + Qs + " already exists on camera") : (this.attached[Qs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Qs in this.attached) {
          const fs = this.attached[Qs];
          if (fs === ss) return fs.detachControl(), fs.camera = null, delete this.attached[Qs], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Qs in this.attached) {
          const fs = this.attached[Qs];
          fs.getClassName() === ss && (fs.detachControl(), fs.camera = null, delete this.attached[Qs], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Qs = this.checkInputs;
        return () => {
          Qs(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Ds.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Qs in this.attached) this.attached[Qs].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qs in this.attached) this.attached[Qs].detachControl(), ss && (this.attached[Qs].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Qs = this.attached[ss];
          Qs.checkInputs && (this.checkInputs = this._addCheckInputs(Qs.checkInputs.bind(Qs)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Qs = {};
        for (const fs in this.attached) {
          const ss = this.attached[fs],
            Ts = ws.e.Serialize(ss);
          Qs[ss.getClassName()] = Ts
        }
        ss.inputsmgr = Qs
      }
      parse(ss) {
        const Qs = ss.inputsmgr;
        if (Qs) {
          this.clear();
          for (const ss in Qs) {
            const fs = Ks[ss];
            if (fs) {
              const Ts = Qs[ss],
                Ds = ws.e.Parse((() => new fs), Ts, null);
              this.add(Ds)
            }
          }
        } else
          for (const fs in this.attached) {
            const Qs = Ks[this.attached[fs].getClassName()];
            if (Qs) {
              const Ts = ws.e.Parse((() => new Qs), ss, null);
              this.remove(this.attached[fs]), this.add(Ts)
            }
          }
      }
    }
  },
  43347: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ns
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42290),
      Ks = fs(39049),
      ls = fs(42393),
      Fs = fs(42862),
      vs = fs(39095),
      Us = fs(39081),
      Hs = fs(42422),
      as = fs(42234),
      Bs = fs(40759),
      Os = fs(42441),
      As = fs(39913),
      Ms = fs(42481);
    var ys = fs(42294);
    let es = !1;
    let ns = (() => {
        var ss;
        let Qs, fs, vs, ns, Ns, cs, Gs, Cs, ks, hs = ls.d,
          Zs = [],
          Ls = [],
          ds = [],
          ts = [],
          rs = [],
          us = [],
          Is = [],
          ps = [],
          xs = [],
          qs = [],
          ms = [],
          is = [],
          Vs = [],
          Es = [],
          zs = [];
        return ss = class extends hs {
          set boundingBoxSize(ss) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
            this._boundingBoxSize = ss;
            const Qs = this.Rm();
            Qs && Qs.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ss) {
            this._rotationY = ss, this.setReflectionTextureMatrix(Ks.c.RotationY(this._rotationY))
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
          constructor(ss, Qs) {
            let fs, ws = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ds = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ns = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Ns = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              cs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Gs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Cs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              ks = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              hs = arguments.length > 13 ? arguments[13] : void 0,
              Ys = arguments.length > 14 ? arguments[14] : void 0;
            super(Qs), this._delayedOnLoad = (0, Ts.l)(this, Zs), this.onLoadObservable = new Us.e, this.url = (0, Ts.l)(this, Ls, void 0), this.boundingBoxPosition = ((0, Ts.l)(this, ds), (0, Ts.l)(this, ts, Ks.m.Zero())), this._boundingBoxSize = (0, Ts.l)(this, rs), this._rotationY = 0, this._files = (0, Ts.l)(this, us, null), this._forcedExtension = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, null)), this._extensions = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, null)), this._textureMatrix = ((0, Ts.l)(this, ms), (0, Ts.l)(this, is, void 0)), this._textureMatrixRefraction = ((0, Ts.l)(this, Vs), (0, Ts.l)(this, Es, new Ks.c)), this._format = (0, Ts.l)(this, zs), this._buffer = null, es || (es = !0, ys.c.prototype._partialLoadFile = function(ss, Qs, fs, Ts) {
              let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ss, (ss => {
                fs[Qs] = ss, fs._internalCount++, 6 === fs._internalCount && Ts(fs)
              }), void 0, void 0, !0, ((ss, Qs) => {
                ws && ss && ws(ss.status + " " + ss.statusText, Qs)
              }))
            }, ys.c.prototype._cascadeLoadFiles = function(ss, Qs, fs) {
              let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const ws = [];
              ws._internalCount = 0;
              for (let Ds = 0; Ds < 6; Ds++) this._partialLoadFile(fs[Ds], Ds, ws, Qs, Ts)
            }, ys.c.prototype._cascadeLoadImgs = function(ss, Qs, fs, Ts) {
              let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ds = arguments.length > 5 ? arguments[5] : void 0;
              const Ks = [];
              Ks._internalCount = 0;
              for (let ls = 0; ls < 6; ls++) this._partialLoadImg(Ts[ls], ls, Ks, ss, Qs, fs, ws, Ds)
            }, ys.c.prototype._partialLoadImg = function(ss, Qs, fs, Ts, ws, Ds) {
              let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                ls = arguments.length > 7 ? arguments[7] : void 0;
              const Fs = (0, As.e)();
              (0, Os.i)(ss, (ss => {
                fs[Qs] = ss, fs._internalCount++, Ts && Ts.removePendingData(Fs), 6 === fs._internalCount && Ds && Ds(ws, fs)
              }), ((ss, Qs) => {
                Ts && Ts.removePendingData(Fs), Ks && Ks(ss, Qs)
              }), Ts ? Ts.offlineProvider : null, ls), Ts && Ts.addPendingData(Fs)
            }, ys.c.prototype.createCubeTextureBase = function(ss, Qs, fs, Ts) {
              let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Ks = arguments.length > 6 ? arguments[6] : void 0,
                ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                vs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Us = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Hs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Os = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                As = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                ys = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                es = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const ns = Hs || new as.c(this, 7);
              ns.isCube = !0, ns.url = ss, ns.generateMipMaps = !Ts, ns._lodGenerationScale = vs, ns._lodGenerationOffset = Us, ns._useSRGBBuffer = !!ys && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Ts), ns !== Hs && (ns.label = ss.substring(0, 60)), this._doNotHandleContextLost || (ns._extension = ls, ns._files = fs, ns._buffer = es);
              const Ns = ss;
              this._transformTextureUrl && !Hs && (ss = this._transformTextureUrl(ss));
              const cs = ls ?? function(ss) {
                  const Qs = ss.split("?")[0],
                    fs = Qs.lastIndexOf(".");
                  return fs > -1 ? Qs.substring(fs).toLowerCase() : ""
                }(ss),
                Gs = (0, Ms.b)(cs),
                Cs = (ss, Qs) => {
                  ns.dispose(), Ds ? Ds(ss, Qs) : ss && Bs.e.Warn(ss)
                },
                ks = (Ds, Hs) => {
                  ss === Ns ? Ds && Cs(Ds.status + " " + Ds.statusText, Hs) : (Bs.e.Warn(`Failed to load ${ss}, falling back to the ${Ns}`), this.createCubeTextureBase(Ns, Qs, fs, !!Ts, ws, Cs, Ks, ls, Fs, vs, Us, ns, Os, As, ys, es))
                };
              if (Gs) Gs.then((Ts => {
                const Ds = ss => {
                  Os && Os(ns, ss), Ts.loadCubeData(ss, ns, Fs, ws, ((ss, Qs) => {
                    Cs(ss, Qs)
                  }))
                };
                es ? Ds(es) : fs && 6 === fs.length ? Ts.supportCascades ? this._cascadeLoadFiles(Qs, (ss => Ds(ss.map((ss => new Uint8Array(ss))))), fs, Cs) : Cs("Textures type does not support cascades.") : this._loadFile(ss, (ss => Ds(new Uint8Array(ss))), void 0, Qs ? Qs.offlineProvider || null : void 0, !0, ks)
              }));
              else {
                if (!fs || 0 === fs.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Qs, ns, ((ss, Qs) => {
                  As && As(ss, Qs)
                }), fs, Cs)
              }
              return this._internalTexturesCache.push(ns), ns
            }), this.name = ss, this.url = ss, this._noMipmap = Ds, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ks.c.Identity(), this.coordinatesMode = Fs.f.CUBIC_MODE;
            let gs = null;
            null === ws || Array.isArray(ws) ? (this._noMipmap = Ds, this._format = ns, this._createPolynomials = Gs, fs = ws, this._loaderOptions = hs, this._useSRGBBuffer = Ys, this._lodScale = Cs, this._lodOffset = ks) : (fs = ws.extensions ?? null, this._noMipmap = ws.noMipmap ?? !1, ls = ws.files ?? null, gs = ws.buffer ?? null, this._format = ws.format ?? 5, Ns = ws.prefiltered ?? !1, cs = ws.forcedExtension ?? null, this._createPolynomials = ws.createPolynomials ?? !1, this._lodScale = ws.lodScale ?? .8, this._lodOffset = ws.lodOffset ?? 0, this._loaderOptions = ws.loaderOptions, this._useSRGBBuffer = ws.useSRGBBuffer, this._sphericalPolynomialTargetSize = ws.sphericalPolynomialTargetSize ?? 0, vs = ws.onLoad ?? null, Hs = ws.onError ?? null), (ss || ls) && this.updateURL(ss, cs, vs, Ns, Hs, fs, this.Rm()?.useDelayedTextureLoading, ls, gs)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, Qs && (this._forcedExtension = Qs);
            const vs = ss.lastIndexOf("."),
              Us = Qs || (vs > -1 ? ss.substring(vs).toLowerCase() : ""),
              Hs = 0 === Us.indexOf(".dds"),
              as = 0 === Us.indexOf(".env"),
              Bs = 0 === Us.indexOf(".basis");
            if (as ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Ts, Ts && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), ls) this._files = ls;
            else if (Bs || as || Hs || Ds || (Ds = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Ds) {
              for (let Qs = 0; Qs < Ds.length; Qs++) this._files.push(ss + Ds[Qs]);
              this._extensions = Ds
            }
            this._buffer = Fs, Ks ? (this.delayLoadState = 4, this._delayedOnLoad = fs, this._delayedOnError = ws) : this._loadTexture(fs, ws)
          }
          delayLoad(ss) {
            4 === this.delayLoadState && (ss && (this._forcedExtension = ss), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ss) {
            if (ss.updateFlag === this._textureMatrix.updateFlag) return;
            if (ss.isIdentity() !== this._textureMatrix.isIdentity() && this.Rm()?.markAllMaterialsAsDirty(1, (ss => -1 !== ss.getActiveTextures().indexOf(this))), this._textureMatrix = ss, !this.Rm()?.useRightHandedSystem) return;
            const Qs = Ks.i.rO[0],
              fs = Ks.i.Quaternion[0],
              Ts = Ks.i.rO[1];
            this._textureMatrix.decompose(Qs, fs, Ts), fs.z *= -1, fs.w *= -1, Ks.c.ComposeToRef(Qs, fs, Ts, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.Rm()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const fs = this.Rm(),
              Ts = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const ws = () => {
                this.onLoadObservable.notifyObservers(this), Ts && (Ts.dispose(), this.Rm()?.markAllMaterialsAsDirty(1)), ss && ss()
              },
              Ks = (ss, fs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ss,
                  exception: fs
                }, Qs && Qs(ss, fs), Fs.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Ds.c.SetImmediate((() => ws())) : this._texture.onLoadedObservable.add((() => ws())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, fs, this._lodScale, this._lodOffset, ss, Ks, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, fs, this._files, this._noMipmap, ss, Ks, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Qs = 0;
            const fs = this.irradianceTexture,
              Ts = Hs.e.Clone((() => {
                const fs = new ss(this.url, this.Rm() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Qs = fs.uniqueId, fs
              }), this);
            return Ts.uniqueId = Qs, fs && !this.irradianceTexture && (this.irradianceTexture = fs), Ts
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(hs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.F)()], vs = [(0, ws.F)()], ns = [(0, ws.J)("rotationY")], Ns = [(0, ws.J)("files")], cs = [(0, ws.J)("forcedExtension")], Gs = [(0, ws.J)("extensions")], Cs = [(0, ws.x)("textureMatrix")], ks = [(0, ws.x)("textureMatrixRefraction")], (0, Ts.i)(ss, null, vs, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxSize" in ss,
              get: ss => ss.boundingBoxSize
            },
            metadata: Ds
          }, null, Zs), (0, Ts.i)(ss, null, ns, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotationY" in ss,
              set: (ss, Qs) => {
                ss.rotationY = Qs
              }
            },
            metadata: Ds
          }, null, Zs), (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Qs) => {
                ss.url = Qs
              }
            },
            metadata: Ds
          }, Ls, ds), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxPosition" in ss,
              get: ss => ss.boundingBoxPosition,
              set: (ss, Qs) => {
                ss.boundingBoxPosition = Qs
              }
            },
            metadata: Ds
          }, ts, rs), (0, Ts.i)(null, null, Ns, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ss => "_files" in ss,
              get: ss => ss._files,
              set: (ss, Qs) => {
                ss._files = Qs
              }
            },
            metadata: Ds
          }, us, Is), (0, Ts.i)(null, null, cs, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ss => "_forcedExtension" in ss,
              get: ss => ss._forcedExtension,
              set: (ss, Qs) => {
                ss._forcedExtension = Qs
              }
            },
            metadata: Ds
          }, ps, xs), (0, Ts.i)(null, null, Gs, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "_extensions" in ss,
              get: ss => ss._extensions,
              set: (ss, Qs) => {
                ss._extensions = Qs
              }
            },
            metadata: Ds
          }, qs, ms), (0, Ts.i)(null, null, Cs, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrix" in ss,
              get: ss => ss._textureMatrix,
              set: (ss, Qs) => {
                ss._textureMatrix = Qs
              }
            },
            metadata: Ds
          }, is, Vs), (0, Ts.i)(null, null, ks, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrixRefraction" in ss,
              get: ss => ss._textureMatrixRefraction,
              set: (ss, Qs) => {
                ss._textureMatrixRefraction = Qs
              }
            },
            metadata: Ds
          }, Es, zs), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Ns = !1;

    function cs(ss, Qs, fs) {
      let Ts = "";
      for (const ws of ss) Ts += ws;
      return new ns(Ts, Qs, null, fs, ss)
    }

    function Gs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const ws = Qs.useDelayedTextureLoading;
      Qs.useDelayedTextureLoading = !1;
      const Ds = new ns(ss, Qs, null, !1, null, null, null, void 0, !0, fs, Ts);
      return Qs.useDelayedTextureLoading = ws, Ds
    }

    function Cs(ss, Qs, fs) {
      const Ts = Hs.e.Parse((() => {
        let Ts = !1;
        return ss.prefiltered && (Ts = ss.prefiltered), new ns(fs + (ss.url ?? ss.name), Qs, ss.extensions, !1, ss.files || null, null, null, void 0, Ts, ss.forcedExtension)
      }), ss, Qs);
      if (ss.boundingBoxPosition && (Ts.boundingBoxPosition = Ks.m.FromArray(ss.boundingBoxPosition)), ss.boundingBoxSize && (Ts.boundingBoxSize = Ks.m.FromArray(ss.boundingBoxSize)), ss.animations)
        for (let ws = 0; ws < ss.animations.length; ws++) {
          const Qs = ss.animations[ws],
            fs = (0, vs.d)("BABYLON.Animation");
          fs && Ts.animations.push(fs.Parse(Qs))
        }
      return Ts
    }
    Ns || (Ns = !0, ns.CreateFromImages = cs, ns.CreateFromPrefilteredData = Gs, ns.Parse = Cs, Fs.f._CubeTextureParser = Cs, (0, vs.h)("BABYLON.CubeTexture", ns))
  },
  43387: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs
    });
    var Ts = fs(40759),
      ws = fs(42862),
      Ds = fs(42326),
      Ks = fs(42244),
      ls = fs(42234);
    let Fs = !1;
    class vs extends ws.f {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Us = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Hs = arguments.length > 6 ? arguments[6] : void 0;
        const as = !fs || fs._isScene;
        super(null, as ? fs : fs?.qA, as ? !Ts : fs, Hs, vs, void 0, void 0, void 0, void 0, Us), Fs || (Fs = !0, Ks.ThinEngine.prototype.createDynamicTexture = function(ss, Qs, fs, Ts) {
          const ws = new ls.c(this, 4);
          return ws.baseWidth = ss, ws.baseHeight = Qs, fs && (ss = this.needPOTTextures ? (0, Ds.e)(ss, this._caps.maxTextureSize) : ss, Qs = this.needPOTTextures ? (0, Ds.e)(Qs, this._caps.maxTextureSize) : Qs), ws.width = ss, ws.height = Qs, ws.isReady = !1, ws.generateMipMaps = fs, ws.samplingMode = Ts, this.updateTextureSamplingMode(Ts, ws), this._internalTexturesCache.push(ws), ws
        }, Ks.ThinEngine.prototype.updateDynamicTexture = function(ss, Qs, fs) {
          let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ws = arguments.length > 4 ? arguments[4] : void 0,
            Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ss) return;
          const Ks = this._gl,
            ls = Ks.TEXTURE_2D,
            Fs = this._bindTextureDirectly(ls, ss, !0, Ds);
          this._unpackFlipY(void 0 === fs ? ss.invertY : fs), Ts && Ks.pixelStorei(Ks.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const vs = this._getWebGLTextureType(ss.type),
            Us = this._getInternalFormat(ws || ss.format),
            Hs = this._getRGBABufferInternalSizedFormat(ss.type, Us);
          Ks.texImage2D(ls, 0, Hs, Us, vs, Qs), ss.generateMipMaps && Ks.generateMipmap(ls), Fs || this._bindTextureDirectly(ls, null), Ts && Ks.pixelStorei(Ks.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), ws && (ss.format = ws), ss._dynamicTextureSource = Qs, ss._premulAlpha = Ts, ss.invertY = fs || !1, ss.isReady = !0
        }), this.name = ss, this.wrapU = ws.f.CLAMP_ADDRESSMODE, this.wrapV = ws.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Ts;
        const Bs = this._getEngine();
        if (!Bs) return;
        if (Qs.getContext) this._canvas = Qs, this._ownCanvas = !1, this._texture = Bs.createDynamicTexture(this._canvas.width, this._canvas.height, Ts, vs);
        else {
          this._canvas = Bs.createCanvas(1, 1), this._ownCanvas = !0;
          const ss = Qs;
          ss.width || 0 === ss.width ? this._texture = Bs.createDynamicTexture(ss.width, ss.height, Ts, vs) : this._texture = Bs.createDynamicTexture(Qs, Qs, Ts, vs)
        }
        const Os = this.getSize();
        this._canvas.width !== Os.width && (this._canvas.width = Os.width), this._canvas.height !== Os.height && (this._canvas.height = Os.height), this._context = this._canvas.getContext("2d")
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
        const Qs = this.getSize();
        Qs.width *= ss, Qs.height *= ss, this._recreate(Qs)
      }
      scaleTo(ss, Qs) {
        const fs = this.getSize();
        fs.width = ss, fs.height = Qs, this._recreate(fs)
      }
      getContext() {
        return this._context
      }
      clear(ss) {
        const Qs = this.getSize();
        ss && (this._context.fillStyle = ss), this._context.clearRect(0, 0, Qs.width, Qs.height)
      }
      update(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ss || ss, Qs, this._format || void 0, void 0, fs)
      }
      drawText(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Fs = this.getSize();
        if (Ds && (this._context.fillStyle = Ds, this._context.fillRect(0, 0, Fs.width, Fs.height)), this._context.font = Ts, null === Qs || void 0 === Qs) {
          const fs = this._context.measureText(ss);
          Qs = (Fs.width - fs.width) / 2
        }
        if (null === fs || void 0 === fs) {
          const ss = parseInt(Ts.replace(/\D/g, ""));
          fs = Fs.height / 2 + ss / 3.65
        }
        this._context.fillStyle = ws || "", this._context.fillText(ss, Qs, fs), ls && this.update(Ks)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ss = this.Rm();
        if (!ss) return this;
        const Qs = this.getSize(),
          fs = new vs(this.name, Qs, ss, this._generateMipMaps);
        return fs.hasAlpha = this.hasAlpha, fs.level = this.level, fs.wrapU = this.wrapU, fs.wrapV = this.wrapV, fs
      }
      serialize() {
        const ss = this.Rm();
        ss && !ss.isReady() && Ts.e.Warn("The scene must be ready before serializing the dynamic texture");
        const Qs = super.serialize();
        return vs._IsCanvasElement(this._canvas) && (Qs.base64String = this._canvas.toDataURL()), Qs.invertY = this._invertY, Qs.samplingMode = this.samplingMode, Qs
      }
      static _IsCanvasElement(ss) {
        return void 0 !== ss.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43364: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(42862);
    class ws extends Ts.f {
      get depth() {
        return this._depth
      }
      constructor(ss, Qs, fs, ws, Ds, Ks) {
        let ls = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Fs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Ts.f.TRILINEAR_SAMPLINGMODE,
          Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Hs = arguments.length > 10 ? arguments[10] : void 0,
          as = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Ks, !ls, Fs), this.format = Ds, this._texture = Ks.tO().createRawTexture2DArray(ss, Qs, fs, ws, Ds, ls, Fs, vs, null, Us, Hs ?? 0, as), this._depth = ws, this.is2DArray = !0
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, Qs) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, Qs)
      }
      static CreateRGBATexture(ss, Qs, fs, Ts, Ds) {
        return new ws(ss, Qs, fs, Ts, 5, Ds, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43356: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.b
    });
    var Ts = fs(42755);
    (0, Ts.e)()
  },
  42484: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.d
    });
    var Ts = fs(42486);
    (0, Ts.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);