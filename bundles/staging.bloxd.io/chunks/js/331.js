export const id = 331;
export const ids = [331];
export const modules = {
  44759: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => Ks
    });
    var us = Gs(42727),
      ns = Gs(44535),
      cs = Gs(44732),
      Es = {};
    class Ks {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const ws = ss.getSimpleName();
        this.attached[ws] ? us.c.Warn("camera input of type " + ws + " already exists on camera") : (this.attached[ws] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const ws in this.attached) {
          const Gs = this.attached[ws];
          if (Gs === ss) return Gs.detachControl(), Gs.camera = null, delete this.attached[ws], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const ws in this.attached) {
          const Gs = this.attached[ws];
          Gs.getClassName() === ss && (Gs.detachControl(), Gs.camera = null, delete this.attached[ws], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const ws = this.checkInputs;
        return () => {
          ws(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !cs.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const ws in this.attached) this.attached[ws].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ws in this.attached) this.attached[ws].detachControl(), ss && (this.attached[ws].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const ws = this.attached[ss];
          ws.checkInputs && (this.checkInputs = this._addCheckInputs(ws.checkInputs.bind(ws)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const ws = {};
        for (const Gs in this.attached) {
          const ss = this.attached[Gs],
            us = ns.b.Serialize(ss);
          ws[ss.getClassName()] = us
        }
        ss.inputsmgr = ws
      }
      parse(ss) {
        const ws = ss.inputsmgr;
        if (ws) {
          this.clear();
          for (const ss in ws) {
            const Gs = Es[ss];
            if (Gs) {
              const us = ws[ss],
                cs = ns.b.Parse((() => new Gs), us, null);
              this.add(cs)
            }
          }
        } else
          for (const Gs in this.attached) {
            const ws = Es[this.attached[Gs].getClassName()];
            if (ws) {
              const us = ns.b.Parse((() => new ws), ss, null);
              this.remove(this.attached[Gs]), this.add(us)
            }
          }
      }
    }
  },
  45574: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44398),
      Es = Gs(41092),
      Ks = Gs(44504),
      bs = Gs(44985),
      os = Gs(41135),
      Zs = Gs(41119),
      Us = Gs(44535),
      Ps = Gs(44356),
      xs = Gs(42727),
      qs = Gs(44550),
      ks = Gs(41901),
      Qs = Gs(44585);
    var Ms = Gs(44402);
    let ls = !1;
    let Cs = (() => {
        var ss;
        let ws, Gs, os, Cs, ms, gs, rs, Ds, ys, Fs = Ks.d,
          zs = [],
          Os = [],
          Is = [],
          es = [],
          Bs = [],
          Hs = [],
          Ts = [],
          hs = [],
          Ss = [],
          ts = [],
          Rs = [],
          Ws = [],
          Vs = [],
          Ls = [],
          ps = [];
        return ss = class extends Fs {
          set boundingBoxSize(ss) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
            this._boundingBoxSize = ss;
            const ws = this.RY();
            ws && ws.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ss) {
            this._rotationY = ss, this.setReflectionTextureMatrix(Es.d.RotationY(this._rotationY))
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
          constructor(ss, ws) {
            let Gs, ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              cs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Us = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Cs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              ms = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              gs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              rs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Ds = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              ys = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Fs = arguments.length > 13 ? arguments[13] : void 0,
              vs = arguments.length > 14 ? arguments[14] : void 0;
            super(ws), this._delayedOnLoad = (0, us.g)(this, zs), this.onLoadObservable = new Zs.b, this.url = (0, us.g)(this, Os, void 0), this.boundingBoxPosition = ((0, us.g)(this, Is), (0, us.g)(this, es, Es.o.Zero())), this._boundingBoxSize = (0, us.g)(this, Bs), this._rotationY = 0, this._files = (0, us.g)(this, Hs, null), this._forcedExtension = ((0, us.g)(this, Ts), (0, us.g)(this, hs, null)), this._extensions = ((0, us.g)(this, Ss), (0, us.g)(this, ts, null)), this._textureMatrix = ((0, us.g)(this, Rs), (0, us.g)(this, Ws, void 0)), this._textureMatrixRefraction = ((0, us.g)(this, Vs), (0, us.g)(this, Ls, new Es.d)), this._format = (0, us.g)(this, ps), this._buffer = null, ls || (ls = !0, Ms.c.prototype._partialLoadFile = function(ss, ws, Gs, us) {
              let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ss, (ss => {
                Gs[ws] = ss, Gs._internalCount++, 6 === Gs._internalCount && us(Gs)
              }), void 0, void 0, !0, ((ss, ws) => {
                ns && ss && ns(ss.status + " " + ss.statusText, ws)
              }))
            }, Ms.c.prototype._cascadeLoadFiles = function(ss, ws, Gs) {
              let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const ns = [];
              ns._internalCount = 0;
              for (let cs = 0; cs < 6; cs++) this._partialLoadFile(Gs[cs], cs, ns, ws, us)
            }, Ms.c.prototype._cascadeLoadImgs = function(ss, ws, Gs, us) {
              let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                cs = arguments.length > 5 ? arguments[5] : void 0;
              const Es = [];
              Es._internalCount = 0;
              for (let Ks = 0; Ks < 6; Ks++) this._partialLoadImg(us[Ks], Ks, Es, ss, ws, Gs, ns, cs)
            }, Ms.c.prototype._partialLoadImg = function(ss, ws, Gs, us, ns, cs) {
              let Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Ks = arguments.length > 7 ? arguments[7] : void 0;
              const bs = (0, ks.e)();
              (0, qs.q)(ss, (ss => {
                Gs[ws] = ss, Gs._internalCount++, us && us.removePendingData(bs), 6 === Gs._internalCount && cs && cs(ns, Gs)
              }), ((ss, ws) => {
                us && us.removePendingData(bs), Es && Es(ss, ws)
              }), us ? us.offlineProvider : null, Ks), us && us.addPendingData(bs)
            }, Ms.c.prototype.createCubeTextureBase = function(ss, ws, Gs, us) {
              let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Es = arguments.length > 6 ? arguments[6] : void 0,
                Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Zs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Us = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                qs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                ks = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Ms = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                ls = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Cs = Us || new Ps.d(this, 7);
              Cs.isCube = !0, Cs.url = ss, Cs.generateMipMaps = !us, Cs._lodGenerationScale = os, Cs._lodGenerationOffset = Zs, Cs._useSRGBBuffer = !!Ms && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!us), Cs !== Us && (Cs.label = ss.substring(0, 60)), this._doNotHandleContextLost || (Cs._extension = Ks, Cs._files = Gs, Cs._buffer = ls);
              const ms = ss;
              this._transformTextureUrl && !Us && (ss = this._transformTextureUrl(ss));
              const gs = Ks ?? function(ss) {
                  const ws = ss.split("?")[0],
                    Gs = ws.lastIndexOf(".");
                  return Gs > -1 ? ws.substring(Gs).toLowerCase() : ""
                }(ss),
                rs = (0, Qs.c)(gs),
                Ds = (ss, ws) => {
                  Cs.dispose(), cs ? cs(ss, ws) : ss && xs.c.Warn(ss)
                },
                ys = (cs, Us) => {
                  ss === ms ? cs && Ds(cs.status + " " + cs.statusText, Us) : (xs.c.Warn(`Failed to load ${ss}, falling back to the ${ms}`), this.createCubeTextureBase(ms, ws, Gs, !!us, ns, Ds, Es, Ks, bs, os, Zs, Cs, qs, ks, Ms, ls))
                };
              if (rs) rs.then((us => {
                const cs = ss => {
                  qs && qs(Cs, ss), us.loadCubeData(ss, Cs, bs, ns, ((ss, ws) => {
                    Ds(ss, ws)
                  }))
                };
                ls ? cs(ls) : Gs && 6 === Gs.length ? us.supportCascades ? this._cascadeLoadFiles(ws, (ss => cs(ss.map((ss => new Uint8Array(ss))))), Gs, Ds) : Ds("Textures type does not support cascades.") : this._loadFile(ss, (ss => cs(new Uint8Array(ss))), void 0, ws ? ws.offlineProvider || null : void 0, !0, ys)
              }));
              else {
                if (!Gs || 0 === Gs.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(ws, Cs, ((ss, ws) => {
                  ks && ks(ss, ws)
                }), Gs, Ds)
              }
              return this._internalTexturesCache.push(Cs), Cs
            }), this.name = ss, this.url = ss, this._noMipmap = cs, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Es.d.Identity(), this.coordinatesMode = bs.d.CUBIC_MODE;
            let Ys = null;
            null === ns || Array.isArray(ns) ? (this._noMipmap = cs, this._format = Cs, this._createPolynomials = rs, Gs = ns, this._loaderOptions = Fs, this._useSRGBBuffer = vs, this._lodScale = Ds, this._lodOffset = ys) : (Gs = ns.extensions ?? null, this._noMipmap = ns.noMipmap ?? !1, Ks = ns.files ?? null, Ys = ns.buffer ?? null, this._format = ns.format ?? 5, ms = ns.prefiltered ?? !1, gs = ns.forcedExtension ?? null, this._createPolynomials = ns.createPolynomials ?? !1, this._lodScale = ns.lodScale ?? .8, this._lodOffset = ns.lodOffset ?? 0, this._loaderOptions = ns.loaderOptions, this._useSRGBBuffer = ns.useSRGBBuffer, this._sphericalPolynomialTargetSize = ns.sphericalPolynomialTargetSize ?? 0, os = ns.onLoad ?? null, Us = ns.onError ?? null), (ss || Ks) && this.updateURL(ss, gs, os, ms, Us, Gs, this.RY()?.useDelayedTextureLoading, Ks, Ys)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, ws && (this._forcedExtension = ws);
            const os = ss.lastIndexOf("."),
              Zs = ws || (os > -1 ? ss.substring(os).toLowerCase() : ""),
              Us = 0 === Zs.indexOf(".dds"),
              Ps = 0 === Zs.indexOf(".env"),
              xs = 0 === Zs.indexOf(".basis");
            if (Ps ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = us, us && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Ks) this._files = Ks;
            else if (xs || Ps || Us || cs || (cs = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, cs) {
              for (let ws = 0; ws < cs.length; ws++) this._files.push(ss + cs[ws]);
              this._extensions = cs
            }
            this._buffer = bs, Es ? (this.delayLoadState = 4, this._delayedOnLoad = Gs, this._delayedOnError = ns) : this._loadTexture(Gs, ns)
          }
          delayLoad(ss) {
            4 === this.delayLoadState && (ss && (this._forcedExtension = ss), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ss) {
            if (ss.updateFlag === this._textureMatrix.updateFlag) return;
            if (ss.isIdentity() !== this._textureMatrix.isIdentity() && this.RY()?.markAllMaterialsAsDirty(1, (ss => -1 !== ss.getActiveTextures().indexOf(this))), this._textureMatrix = ss, !this.RY()?.useRightHandedSystem) return;
            const ws = Es.l.AP[0],
              Gs = Es.l.Quaternion[0],
              us = Es.l.AP[1];
            this._textureMatrix.decompose(ws, Gs, us), Gs.z *= -1, Gs.w *= -1, Es.d.ComposeToRef(ws, Gs, us, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.RY()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Gs = this.RY(),
              us = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const ns = () => {
                this.onLoadObservable.notifyObservers(this), us && (us.dispose(), this.RY()?.markAllMaterialsAsDirty(1)), ss && ss()
              },
              Es = (ss, Gs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ss,
                  exception: Gs
                }, ws && ws(ss, Gs), bs.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? cs.b.SetImmediate((() => ns())) : this._texture.onLoadedObservable.add((() => ns())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Gs, this._lodScale, this._lodOffset, ss, Es, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Gs, this._files, this._noMipmap, ss, Es, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let ws = 0;
            const Gs = this.irradianceTexture,
              us = Us.b.Clone((() => {
                const Gs = new ss(this.url, this.RY() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return ws = Gs.uniqueId, Gs
              }), this);
            return us.uniqueId = ws, Gs && !this.irradianceTexture && (this.irradianceTexture = Gs), us
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.L)()], os = [(0, ns.L)()], Cs = [(0, ns.P)("rotationY")], ms = [(0, ns.P)("files")], gs = [(0, ns.P)("forcedExtension")], rs = [(0, ns.P)("extensions")], Ds = [(0, ns.v)("textureMatrix")], ys = [(0, ns.v)("textureMatrixRefraction")], (0, us.f)(ss, null, os, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxSize" in ss,
              get: ss => ss.boundingBoxSize
            },
            metadata: cs
          }, null, zs), (0, us.f)(ss, null, Cs, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotationY" in ss,
              set: (ss, ws) => {
                ss.rotationY = ws
              }
            },
            metadata: cs
          }, null, zs), (0, us.f)(null, null, ws, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, ws) => {
                ss.url = ws
              }
            },
            metadata: cs
          }, Os, Is), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ss => "boundingBoxPosition" in ss,
              get: ss => ss.boundingBoxPosition,
              set: (ss, ws) => {
                ss.boundingBoxPosition = ws
              }
            },
            metadata: cs
          }, es, Bs), (0, us.f)(null, null, ms, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ss => "_files" in ss,
              get: ss => ss._files,
              set: (ss, ws) => {
                ss._files = ws
              }
            },
            metadata: cs
          }, Hs, Ts), (0, us.f)(null, null, gs, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ss => "_forcedExtension" in ss,
              get: ss => ss._forcedExtension,
              set: (ss, ws) => {
                ss._forcedExtension = ws
              }
            },
            metadata: cs
          }, hs, Ss), (0, us.f)(null, null, rs, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "_extensions" in ss,
              get: ss => ss._extensions,
              set: (ss, ws) => {
                ss._extensions = ws
              }
            },
            metadata: cs
          }, ts, Rs), (0, us.f)(null, null, Ds, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrix" in ss,
              get: ss => ss._textureMatrix,
              set: (ss, ws) => {
                ss._textureMatrix = ws
              }
            },
            metadata: cs
          }, Ws, Vs), (0, us.f)(null, null, ys, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "_textureMatrixRefraction" in ss,
              get: ss => ss._textureMatrixRefraction,
              set: (ss, ws) => {
                ss._textureMatrixRefraction = ws
              }
            },
            metadata: cs
          }, Ls, ps), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      ms = !1;

    function gs(ss, ws, Gs) {
      let us = "";
      for (const ns of ss) us += ns;
      return new Cs(us, ws, null, Gs, ss)
    }

    function rs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const ns = ws.useDelayedTextureLoading;
      ws.useDelayedTextureLoading = !1;
      const cs = new Cs(ss, ws, null, !1, null, null, null, void 0, !0, Gs, us);
      return ws.useDelayedTextureLoading = ns, cs
    }

    function Ds(ss, ws, Gs) {
      const us = Us.b.Parse((() => {
        let us = !1;
        return ss.prefiltered && (us = ss.prefiltered), new Cs(Gs + (ss.url ?? ss.name), ws, ss.extensions, !1, ss.files || null, null, null, void 0, us, ss.forcedExtension)
      }), ss, ws);
      if (ss.boundingBoxPosition && (us.boundingBoxPosition = Es.o.FromArray(ss.boundingBoxPosition)), ss.boundingBoxSize && (us.boundingBoxSize = Es.o.FromArray(ss.boundingBoxSize)), ss.animations)
        for (let ns = 0; ns < ss.animations.length; ns++) {
          const ws = ss.animations[ns],
            Gs = (0, os.b)("BABYLON.Animation");
          Gs && us.animations.push(Gs.Parse(ws))
        }
      return us
    }
    ms || (ms = !0, Cs.CreateFromImages = gs, Cs.CreateFromPrefilteredData = rs, Cs.Parse = Ds, bs.d._CubeTextureParser = Ds, (0, os.c)("BABYLON.CubeTexture", Cs))
  },
  45616: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(42727),
      ns = Gs(44985),
      cs = Gs(44436),
      Es = Gs(44363),
      Ks = Gs(44356);
    let bs = !1;
    class os extends ns.d {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Us = arguments.length > 6 ? arguments[6] : void 0;
        const Ps = !Gs || Gs._isScene;
        super(null, Ps ? Gs : Gs?.Zq, Ps ? !us : Gs, Us, os, void 0, void 0, void 0, void 0, Zs), bs || (bs = !0, Es.ThinEngine.prototype.createDynamicTexture = function(ss, ws, Gs, us) {
          const ns = new Ks.d(this, 4);
          return ns.baseWidth = ss, ns.baseHeight = ws, Gs && (ss = this.needPOTTextures ? (0, cs.e)(ss, this._caps.maxTextureSize) : ss, ws = this.needPOTTextures ? (0, cs.e)(ws, this._caps.maxTextureSize) : ws), ns.width = ss, ns.height = ws, ns.isReady = !1, ns.generateMipMaps = Gs, ns.samplingMode = us, this.updateTextureSamplingMode(us, ns), this._internalTexturesCache.push(ns), ns
        }, Es.ThinEngine.prototype.updateDynamicTexture = function(ss, ws, Gs) {
          let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ns = arguments.length > 4 ? arguments[4] : void 0,
            cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ss) return;
          const Es = this._gl,
            Ks = Es.TEXTURE_2D,
            bs = this._bindTextureDirectly(Ks, ss, !0, cs);
          this._unpackFlipY(void 0 === Gs ? ss.invertY : Gs), us && Es.pixelStorei(Es.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const os = this._getWebGLTextureType(ss.type),
            Zs = this._getInternalFormat(ns || ss.format),
            Us = this._getRGBABufferInternalSizedFormat(ss.type, Zs);
          Es.texImage2D(Ks, 0, Us, Zs, os, ws), ss.generateMipMaps && Es.generateMipmap(Ks), bs || this._bindTextureDirectly(Ks, null), us && Es.pixelStorei(Es.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), ns && (ss.format = ns), ss._dynamicTextureSource = ws, ss._premulAlpha = us, ss.invertY = Gs || !1, ss.isReady = !0
        }), this.name = ss, this.wrapU = ns.d.CLAMP_ADDRESSMODE, this.wrapV = ns.d.CLAMP_ADDRESSMODE, this._generateMipMaps = us;
        const xs = this._getEngine();
        if (!xs) return;
        if (ws.getContext) this._canvas = ws, this._ownCanvas = !1, this._texture = xs.createDynamicTexture(this._canvas.width, this._canvas.height, us, os);
        else {
          this._canvas = xs.createCanvas(1, 1), this._ownCanvas = !0;
          const ss = ws;
          ss.width || 0 === ss.width ? this._texture = xs.createDynamicTexture(ss.width, ss.height, us, os) : this._texture = xs.createDynamicTexture(ws, ws, us, os)
        }
        const qs = this.getSize();
        this._canvas.width !== qs.width && (this._canvas.width = qs.width), this._canvas.height !== qs.height && (this._canvas.height = qs.height), this._context = this._canvas.getContext("2d")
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
        const ws = this.getSize();
        ws.width *= ss, ws.height *= ss, this._recreate(ws)
      }
      scaleTo(ss, ws) {
        const Gs = this.getSize();
        Gs.width = ss, Gs.height = ws, this._recreate(Gs)
      }
      getContext() {
        return this._context
      }
      clear(ss) {
        const ws = this.getSize();
        ss && (this._context.fillStyle = ss), this._context.clearRect(0, 0, ws.width, ws.height)
      }
      update(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ss || ss, ws, this._format || void 0, void 0, Gs)
      }
      drawText(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const bs = this.getSize();
        if (cs && (this._context.fillStyle = cs, this._context.fillRect(0, 0, bs.width, bs.height)), this._context.font = us, null === ws || void 0 === ws) {
          const Gs = this._context.measureText(ss);
          ws = (bs.width - Gs.width) / 2
        }
        if (null === Gs || void 0 === Gs) {
          const ss = parseInt(us.replace(/\D/g, ""));
          Gs = bs.height / 2 + ss / 3.65
        }
        this._context.fillStyle = ns || "", this._context.fillText(ss, ws, Gs), Ks && this.update(Es)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ss = this.RY();
        if (!ss) return this;
        const ws = this.getSize(),
          Gs = new os(this.name, ws, ss, this._generateMipMaps);
        return Gs.hasAlpha = this.hasAlpha, Gs.level = this.level, Gs.wrapU = this.wrapU, Gs.wrapV = this.wrapV, Gs
      }
      serialize() {
        const ss = this.RY();
        ss && !ss.isReady() && us.c.Warn("The scene must be ready before serializing the dynamic texture");
        const ws = super.serialize();
        return os._IsCanvasElement(this._canvas) && (ws.base64String = this._canvas.toDataURL()), ws.invertY = this._invertY, ws.samplingMode = this.samplingMode, ws
      }
      static _IsCanvasElement(ss) {
        return void 0 !== ss.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45585: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(44985);
    class ns extends us.d {
      get depth() {
        return this._depth
      }
      constructor(ss, ws, Gs, ns, cs, Es) {
        let Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          os = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : us.d.TRILINEAR_SAMPLINGMODE,
          Zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Us = arguments.length > 10 ? arguments[10] : void 0,
          Ps = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Es, !Ks, bs), this.format = cs, this._texture = Es.NP().createRawTexture2DArray(ss, ws, Gs, ns, cs, Ks, bs, os, null, Zs, Us ?? 0, Ps), this._depth = ns, this.is2DArray = !0
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, ws) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, ws)
      }
      static CreateRGBATexture(ss, ws, Gs, us, cs) {
        return new ns(ss, ws, Gs, us, 5, cs, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45583: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.b
    });
    var us = Gs(44865);
    (0, us.f)()
  },
  44588: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us.c
    });
    var us = Gs(44595);
    (0, us.b)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);