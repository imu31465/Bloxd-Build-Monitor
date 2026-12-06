export const id = 318;
export const ids = [318];
export const modules = {
  43799: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      f: () => Os
    });
    var ks = ts(41872),
      os = ts(43608),
      Es = ts(43782),
      Ps = {};
    class Os {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Cs = ss.getSimpleName();
        this.attached[Cs] ? ks.e.Warn("camera input of type " + Cs + " already exists on camera") : (this.attached[Cs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Cs in this.attached) {
          const ts = this.attached[Cs];
          if (ts === ss) return ts.detachControl(), ts.camera = null, delete this.attached[Cs], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Cs in this.attached) {
          const ts = this.attached[Cs];
          ts.getClassName() === ss && (ts.detachControl(), ts.camera = null, delete this.attached[Cs], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Cs = this.checkInputs;
        return () => {
          Cs(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Es.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Cs in this.attached) this.attached[Cs].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Cs in this.attached) this.attached[Cs].detachControl(), ss && (this.attached[Cs].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Cs = this.attached[ss];
          Cs.checkInputs && (this.checkInputs = this._addCheckInputs(Cs.checkInputs.bind(Cs)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Cs = {};
        for (const ts in this.attached) {
          const ss = this.attached[ts],
            ks = os.c.Serialize(ss);
          Cs[ss.getClassName()] = ks
        }
        ss.inputsmgr = Cs
      }
      parse(ss) {
        const Cs = ss.inputsmgr;
        if (Cs) {
          this.clear();
          for (const ss in Cs) {
            const ts = Ps[ss];
            if (ts) {
              const ks = Cs[ss],
                Es = os.c.Parse((() => new ts), ks, null);
              this.add(Es)
            }
          }
        } else
          for (const ts in this.attached) {
            const Cs = Ps[this.attached[ts].getClassName()];
            if (Cs) {
              const ks = os.c.Parse((() => new Cs), ss, null);
              this.remove(this.attached[ts]), this.add(ks)
            }
          }
      }
    }
  },
  44666: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Xs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43478),
      Ps = ts(40170),
      Os = ts(43579),
      zs = ts(44036),
      hs = ts(40220),
      ps = ts(40199),
      xs = ts(43608),
      Ds = ts(43417),
      qs = ts(41872),
      fs = ts(43632),
      Hs = ts(40984),
      Ts = ts(43671);
    var Ms = ts(43484);
    let ws = !1;
    let Xs = (() => {
        var ss;
        let Cs, ts, hs, Xs, As, Ss, us, ns, vs, ls = Os.c,
          Vs = [],
          Gs = [],
          as = [],
          Fs = [],
          Bs = [],
          bs = [],
          cs = [],
          Ks = [],
          Rs = [],
          Ls = [],
          gs = [],
          Us = [],
          ys = [],
          Ws = [],
          is = [];
        return ss = class extends ls {
          set boundingBoxSize(ss) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
            this._boundingBoxSize = ss;
            const Cs = this.JY();
            Cs && Cs.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ss) {
            this._rotationY = ss, this.setReflectionTextureMatrix(Ps.b.RotationY(this._rotationY))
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
          constructor(ss, Cs) {
            let ts, os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Es = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              hs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              As = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Ss = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              us = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              ns = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              vs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ls = arguments.length > 13 ? arguments[13] : void 0,
              rs = arguments.length > 14 ? arguments[14] : void 0;
            super(Cs), this._delayedOnLoad = (0, ks.k)(this, Vs), this.onLoadObservable = new ps.e, this.url = (0, ks.k)(this, Gs, void 0), this.boundingBoxPosition = ((0, ks.k)(this, as), (0, ks.k)(this, Fs, Ps.r.Zero())), this._boundingBoxSize = (0, ks.k)(this, Bs), this._rotationY = 0, this._files = (0, ks.k)(this, bs, null), this._forcedExtension = ((0, ks.k)(this, cs), (0, ks.k)(this, Ks, null)), this._extensions = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, null)), this._textureMatrix = ((0, ks.k)(this, gs), (0, ks.k)(this, Us, void 0)), this._textureMatrixRefraction = ((0, ks.k)(this, ys), (0, ks.k)(this, Ws, new Ps.b)), this._format = (0, ks.k)(this, is), this._buffer = null, ws || (ws = !0, Ms.d.prototype._partialLoadFile = function(ss, Cs, ts, ks) {
              let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ss, (ss => {
                ts[Cs] = ss, ts._internalCount++, 6 === ts._internalCount && ks(ts)
              }), void 0, void 0, !0, ((ss, Cs) => {
                os && ss && os(ss.status + " " + ss.statusText, Cs)
              }))
            }, Ms.d.prototype._cascadeLoadFiles = function(ss, Cs, ts) {
              let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const os = [];
              os._internalCount = 0;
              for (let Es = 0; Es < 6; Es++) this._partialLoadFile(ts[Es], Es, os, Cs, ks)
            }, Ms.d.prototype._cascadeLoadImgs = function(ss, Cs, ts, ks) {
              let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Es = arguments.length > 5 ? arguments[5] : void 0;
              const Ps = [];
              Ps._internalCount = 0;
              for (let Os = 0; Os < 6; Os++) this._partialLoadImg(ks[Os], Os, Ps, ss, Cs, ts, os, Es)
            }, Ms.d.prototype._partialLoadImg = function(ss, Cs, ts, ks, os, Es) {
              let Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Os = arguments.length > 7 ? arguments[7] : void 0;
              const zs = (0, Hs.d)();
              (0, fs.q)(ss, (ss => {
                ts[Cs] = ss, ts._internalCount++, ks && ks.removePendingData(zs), 6 === ts._internalCount && Es && Es(os, ts)
              }), ((ss, Cs) => {
                ks && ks.removePendingData(zs), Ps && Ps(ss, Cs)
              }), ks ? ks.offlineProvider : null, Os), ks && ks.addPendingData(zs)
            }, Ms.d.prototype.createCubeTextureBase = function(ss, Cs, ts, ks) {
              let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Ps = arguments.length > 6 ? arguments[6] : void 0,
                Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                ps = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                xs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                fs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Hs = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Ms = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                ws = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Xs = xs || new Ds.e(this, 7);
              Xs.isCube = !0, Xs.url = ss, Xs.generateMipMaps = !ks, Xs._lodGenerationScale = hs, Xs._lodGenerationOffset = ps, Xs._useSRGBBuffer = !!Ms && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!ks), Xs !== xs && (Xs.label = ss.substring(0, 60)), this._doNotHandleContextLost || (Xs._extension = Os, Xs._files = ts, Xs._buffer = ws);
              const As = ss;
              this._transformTextureUrl && !xs && (ss = this._transformTextureUrl(ss));
              const Ss = Os ?? function(ss) {
                  const Cs = ss.split("?")[0],
                    ts = Cs.lastIndexOf(".");
                  return ts > -1 ? Cs.substring(ts).toLowerCase() : ""
                }(ss),
                us = (0, Ts.c)(Ss),
                ns = (ss, Cs) => {
                  Xs.dispose(), Es ? Es(ss, Cs) : ss && qs.e.Warn(ss)
                },
                vs = (Es, xs) => {
                  ss === As ? Es && ns(Es.status + " " + Es.statusText, xs) : (qs.e.Warn(`Failed to load ${ss}, falling back to the ${As}`), this.createCubeTextureBase(As, Cs, ts, !!ks, os, ns, Ps, Os, zs, hs, ps, Xs, fs, Hs, Ms, ws))
                };
              if (us) us.then((ks => {
                const Es = ss => {
                  fs && fs(Xs, ss), ks.loadCubeData(ss, Xs, zs, os, ((ss, Cs) => {
                    ns(ss, Cs)
                  }))
                };
                ws ? Es(ws) : ts && 6 === ts.length ? ks.supportCascades ? this._cascadeLoadFiles(Cs, (ss => Es(ss.map((ss => new Uint8Array(ss))))), ts, ns) : ns("Textures type does not support cascades.") : this._loadFile(ss, (ss => Es(new Uint8Array(ss))), void 0, Cs ? Cs.offlineProvider || null : void 0, !0, vs)
              }));
              else {
                if (!ts || 0 === ts.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Cs, Xs, ((ss, Cs) => {
                  Hs && Hs(ss, Cs)
                }), ts, ns)
              }
              return this._internalTexturesCache.push(Xs), Xs
            }), this.name = ss, this.url = ss, this._noMipmap = Es, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ps.b.Identity(), this.coordinatesMode = zs.f.CUBIC_MODE;
            let Zs = null;
            null === os || Array.isArray(os) ? (this._noMipmap = Es, this._format = Xs, this._createPolynomials = us, ts = os, this._loaderOptions = ls, this._useSRGBBuffer = rs, this._lodScale = ns, this._lodOffset = vs) : (ts = os.extensions ?? null, this._noMipmap = os.noMipmap ?? !1, Os = os.files ?? null, Zs = os.buffer ?? null, this._format = os.format ?? 5, As = os.prefiltered ?? !1, Ss = os.forcedExtension ?? null, this._createPolynomials = os.createPolynomials ?? !1, this._lodScale = os.lodScale ?? .8, this._lodOffset = os.lodOffset ?? 0, this._loaderOptions = os.loaderOptions, this._useSRGBBuffer = os.useSRGBBuffer, this._sphericalPolynomialTargetSize = os.sphericalPolynomialTargetSize ?? 0, hs = os.onLoad ?? null, xs = os.onError ?? null), (ss || Os) && this.updateURL(ss, Ss, hs, As, xs, ts, this.JY()?.useDelayedTextureLoading, Os, Zs)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, Cs && (this._forcedExtension = Cs);
            const hs = ss.lastIndexOf("."),
              ps = Cs || (hs > -1 ? ss.substring(hs).toLowerCase() : ""),
              xs = 0 === ps.indexOf(".dds"),
              Ds = 0 === ps.indexOf(".env"),
              qs = 0 === ps.indexOf(".basis");
            if (Ds ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = ks, ks && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Os) this._files = Os;
            else if (qs || Ds || xs || Es || (Es = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Es) {
              for (let Cs = 0; Cs < Es.length; Cs++) this._files.push(ss + Es[Cs]);
              this._extensions = Es
            }
            this._buffer = zs, Ps ? (this.delayLoadState = 4, this._delayedOnLoad = ts, this._delayedOnError = os) : this._loadTexture(ts, os)
          }
          delayLoad(ss) {
            4 === this.delayLoadState && (ss && (this._forcedExtension = ss), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ss) {
            if (ss.updateFlag === this._textureMatrix.updateFlag) return;
            if (ss.isIdentity() !== this._textureMatrix.isIdentity() && this.JY()?.markAllMaterialsAsDirty(1, (ss => -1 !== ss.getActiveTextures().indexOf(this))), this._textureMatrix = ss, !this.JY()?.useRightHandedSystem) return;
            const Cs = Ps.j.pH[0],
              ts = Ps.j.Quaternion[0],
              ks = Ps.j.pH[1];
            this._textureMatrix.decompose(Cs, ts, ks), ts.z *= -1, ts.w *= -1, Ps.b.ComposeToRef(Cs, ts, ks, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.JY()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const ts = this.JY(),
              ks = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const os = () => {
                this.onLoadObservable.notifyObservers(this), ks && (ks.dispose(), this.JY()?.markAllMaterialsAsDirty(1)), ss && ss()
              },
              Ps = (ss, ts) => {
                this._loadingError = !0, this._errorObject = {
                  message: ss,
                  exception: ts
                }, Cs && Cs(ss, ts), zs.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Es.b.SetImmediate((() => os())) : this._texture.onLoadedObservable.add((() => os())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, ts, this._lodScale, this._lodOffset, ss, Ps, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, ts, this._files, this._noMipmap, ss, Ps, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Cs = 0;
            const ts = this.irradianceTexture,
              ks = xs.c.Clone((() => {
                const ts = new ss(this.url, this.JY() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Cs = ts.uniqueId, ts
              }), this);
            return ks.uniqueId = Cs, ts && !this.irradianceTexture && (this.irradianceTexture = ts), ks
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(ls[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.A)()], hs = [(0, os.A)()], Xs = [(0, os.C)("rotationY")], As = [(0, os.C)("files")], Ss = [(0, os.C)("forcedExtension")], us = [(0, os.C)("extensions")], ns = [(0, os.l)("textureMatrix")], vs = [(0, os.l)("textureMatrixRefraction")], (0, ks.h)(ss, null, hs, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxSize" in ss,
              get: ss => ss.boundingBoxSize
            },
            metadata: Es
          }, null, Vs), (0, ks.h)(ss, null, Xs, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotationY" in ss,
              set: (ss, Cs) => {
                ss.rotationY = Cs
              }
            },
            metadata: Es
          }, null, Vs), (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Cs) => {
                ss.url = Cs
              }
            },
            metadata: Es
          }, Gs, as), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxPosition" in ss,
              get: ss => ss.boundingBoxPosition,
              set: (ss, Cs) => {
                ss.boundingBoxPosition = Cs
              }
            },
            metadata: Es
          }, Fs, Bs), (0, ks.h)(null, null, As, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ss => "_files" in ss,
              get: ss => ss._files,
              set: (ss, Cs) => {
                ss._files = Cs
              }
            },
            metadata: Es
          }, bs, cs), (0, ks.h)(null, null, Ss, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ss => "_forcedExtension" in ss,
              get: ss => ss._forcedExtension,
              set: (ss, Cs) => {
                ss._forcedExtension = Cs
              }
            },
            metadata: Es
          }, Ks, Rs), (0, ks.h)(null, null, us, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "_extensions" in ss,
              get: ss => ss._extensions,
              set: (ss, Cs) => {
                ss._extensions = Cs
              }
            },
            metadata: Es
          }, Ls, gs), (0, ks.h)(null, null, ns, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrix" in ss,
              get: ss => ss._textureMatrix,
              set: (ss, Cs) => {
                ss._textureMatrix = Cs
              }
            },
            metadata: Es
          }, Us, ys), (0, ks.h)(null, null, vs, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrixRefraction" in ss,
              get: ss => ss._textureMatrixRefraction,
              set: (ss, Cs) => {
                ss._textureMatrixRefraction = Cs
              }
            },
            metadata: Es
          }, Ws, is), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      As = !1;

    function Ss(ss, Cs, ts) {
      let ks = "";
      for (const os of ss) ks += os;
      return new Xs(ks, Cs, null, ts, ss)
    }

    function us(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const os = Cs.useDelayedTextureLoading;
      Cs.useDelayedTextureLoading = !1;
      const Es = new Xs(ss, Cs, null, !1, null, null, null, void 0, !0, ts, ks);
      return Cs.useDelayedTextureLoading = os, Es
    }

    function ns(ss, Cs, ts) {
      const ks = xs.c.Parse((() => {
        let ks = !1;
        return ss.prefiltered && (ks = ss.prefiltered), new Xs(ts + (ss.url ?? ss.name), Cs, ss.extensions, !1, ss.files || null, null, null, void 0, ks, ss.forcedExtension)
      }), ss, Cs);
      if (ss.boundingBoxPosition && (ks.boundingBoxPosition = Ps.r.FromArray(ss.boundingBoxPosition)), ss.boundingBoxSize && (ks.boundingBoxSize = Ps.r.FromArray(ss.boundingBoxSize)), ss.animations)
        for (let os = 0; os < ss.animations.length; os++) {
          const Cs = ss.animations[os],
            ts = (0, hs.e)("BABYLON.Animation");
          ts && ks.animations.push(ts.Parse(Cs))
        }
      return ks
    }
    As || (As = !0, Xs.CreateFromImages = Ss, Xs.CreateFromPrefilteredData = us, Xs.Parse = ns, zs.f._CubeTextureParser = ns, (0, hs.g)("BABYLON.CubeTexture", Xs))
  },
  44707: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs
    });
    var ks = ts(41872),
      os = ts(44036),
      Es = ts(43524),
      Ps = ts(43433),
      Os = ts(43417);
    let zs = !1;
    class hs extends os.f {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          hs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          xs = arguments.length > 6 ? arguments[6] : void 0;
        const Ds = !ts || ts._isScene;
        super(null, Ds ? ts : ts?.fT, Ds ? !ks : ts, xs, hs, void 0, void 0, void 0, void 0, ps), zs || (zs = !0, Ps.ThinEngine.prototype.createDynamicTexture = function(ss, Cs, ts, ks) {
          const os = new Os.e(this, 4);
          return os.baseWidth = ss, os.baseHeight = Cs, ts && (ss = this.needPOTTextures ? (0, Es.e)(ss, this._caps.maxTextureSize) : ss, Cs = this.needPOTTextures ? (0, Es.e)(Cs, this._caps.maxTextureSize) : Cs), os.width = ss, os.height = Cs, os.isReady = !1, os.generateMipMaps = ts, os.samplingMode = ks, this.updateTextureSamplingMode(ks, os), this._internalTexturesCache.push(os), os
        }, Ps.ThinEngine.prototype.updateDynamicTexture = function(ss, Cs, ts) {
          let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            os = arguments.length > 4 ? arguments[4] : void 0,
            Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ss) return;
          const Ps = this._gl,
            Os = Ps.TEXTURE_2D,
            zs = this._bindTextureDirectly(Os, ss, !0, Es);
          this._unpackFlipY(void 0 === ts ? ss.invertY : ts), ks && Ps.pixelStorei(Ps.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const hs = this._getWebGLTextureType(ss.type),
            ps = this._getInternalFormat(os || ss.format),
            xs = this._getRGBABufferInternalSizedFormat(ss.type, ps);
          Ps.texImage2D(Os, 0, xs, ps, hs, Cs), ss.generateMipMaps && Ps.generateMipmap(Os), zs || this._bindTextureDirectly(Os, null), ks && Ps.pixelStorei(Ps.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), os && (ss.format = os), ss._dynamicTextureSource = Cs, ss._premulAlpha = ks, ss.invertY = ts || !1, ss.isReady = !0
        }), this.name = ss, this.wrapU = os.f.CLAMP_ADDRESSMODE, this.wrapV = os.f.CLAMP_ADDRESSMODE, this._generateMipMaps = ks;
        const qs = this._getEngine();
        if (!qs) return;
        if (Cs.getContext) this._canvas = Cs, this._ownCanvas = !1, this._texture = qs.createDynamicTexture(this._canvas.width, this._canvas.height, ks, hs);
        else {
          this._canvas = qs.createCanvas(1, 1), this._ownCanvas = !0;
          const ss = Cs;
          ss.width || 0 === ss.width ? this._texture = qs.createDynamicTexture(ss.width, ss.height, ks, hs) : this._texture = qs.createDynamicTexture(Cs, Cs, ks, hs)
        }
        const fs = this.getSize();
        this._canvas.width !== fs.width && (this._canvas.width = fs.width), this._canvas.height !== fs.height && (this._canvas.height = fs.height), this._context = this._canvas.getContext("2d")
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
        const Cs = this.getSize();
        Cs.width *= ss, Cs.height *= ss, this._recreate(Cs)
      }
      scaleTo(ss, Cs) {
        const ts = this.getSize();
        ts.width = ss, ts.height = Cs, this._recreate(ts)
      }
      getContext() {
        return this._context
      }
      clear(ss) {
        const Cs = this.getSize();
        ss && (this._context.fillStyle = ss), this._context.clearRect(0, 0, Cs.width, Cs.height)
      }
      update(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ss || ss, Cs, this._format || void 0, void 0, ts)
      }
      drawText(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const zs = this.getSize();
        if (Es && (this._context.fillStyle = Es, this._context.fillRect(0, 0, zs.width, zs.height)), this._context.font = ks, null === Cs || void 0 === Cs) {
          const ts = this._context.measureText(ss);
          Cs = (zs.width - ts.width) / 2
        }
        if (null === ts || void 0 === ts) {
          const ss = parseInt(ks.replace(/\D/g, ""));
          ts = zs.height / 2 + ss / 3.65
        }
        this._context.fillStyle = os || "", this._context.fillText(ss, Cs, ts), Os && this.update(Ps)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ss = this.JY();
        if (!ss) return this;
        const Cs = this.getSize(),
          ts = new hs(this.name, Cs, ss, this._generateMipMaps);
        return ts.hasAlpha = this.hasAlpha, ts.level = this.level, ts.wrapU = this.wrapU, ts.wrapV = this.wrapV, ts
      }
      serialize() {
        const ss = this.JY();
        ss && !ss.isReady() && ks.e.Warn("The scene must be ready before serializing the dynamic texture");
        const Cs = super.serialize();
        return hs._IsCanvasElement(this._canvas) && (Cs.base64String = this._canvas.toDataURL()), Cs.invertY = this._invertY, Cs.samplingMode = this.samplingMode, Cs
      }
      static _IsCanvasElement(ss) {
        return void 0 !== ss.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44681: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(44036);
    class os extends ks.f {
      get depth() {
        return this._depth
      }
      constructor(ss, Cs, ts, os, Es, Ps) {
        let Os = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          zs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : ks.f.TRILINEAR_SAMPLINGMODE,
          ps = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          xs = arguments.length > 10 ? arguments[10] : void 0,
          Ds = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Ps, !Os, zs), this.format = Es, this._texture = Ps.zH().createRawTexture2DArray(ss, Cs, ts, os, Es, Os, zs, hs, null, ps, xs ?? 0, Ds), this._depth = os, this.is2DArray = !0
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, Cs) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, Cs)
      }
      static CreateRGBATexture(ss, Cs, ts, ks, Es) {
        return new os(ss, Cs, ts, ks, 5, Es, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44678: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks.b
    });
    var ks = ts(43908);
    (0, ks.c)()
  },
  43675: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks.h
    });
    var ks = ts(43680);
    (0, ks.d)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);