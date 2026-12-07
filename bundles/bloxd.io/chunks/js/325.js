export const id = 325;
export const ids = [325];
export const modules = {
  44437: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      e: () => rb
    });
    var Yb = Qb(42366),
      Vb = Qb(44202),
      Hb = Qb(44413),
      Sb = {};
    class rb {
      constructor(bb) {
        this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
      }
      add(bb) {
        const Lb = bb.getSimpleName();
        this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(this.noPreventDefault))
      }
      remove(bb) {
        for (const Lb in this.attached) {
          const Qb = this.attached[Lb];
          if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
        }
      }
      removeByType(bb) {
        for (const Lb in this.attached) {
          const Qb = this.attached[Lb];
          Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(bb) {
        const Lb = this.checkInputs;
        return () => {
          Lb(), bb()
        }
      }
      attachInput(bb) {
        this.attachedToElement && bb.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
          for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
        }
      }
      detachElement() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const bb in this.attached) {
          const Lb = this.attached[bb];
          Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(bb) {
        const Lb = {};
        for (const Qb in this.attached) {
          const bb = this.attached[Qb],
            Yb = Vb.b.Serialize(bb);
          Lb[bb.getClassName()] = Yb
        }
        bb.inputsmgr = Lb
      }
      parse(bb) {
        const Lb = bb.inputsmgr;
        if (Lb) {
          this.clear();
          for (const bb in Lb) {
            const Qb = Sb[bb];
            if (Qb) {
              const Yb = Lb[bb],
                Hb = Vb.b.Parse((() => new Qb), Yb, null);
              this.add(Hb)
            }
          }
        } else
          for (const Qb in this.attached) {
            const Lb = Sb[this.attached[Qb].getClassName()];
            if (Lb) {
              const Yb = Vb.b.Parse((() => new Lb), bb, null);
              this.remove(this.attached[Qb]), this.add(Yb)
            }
          }
      }
    }
  },
  45239: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => lb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44076),
      Sb = Qb(40628),
      rb = Qb(44180),
      fb = Qb(44671),
      mb = Qb(40674),
      Ab = Qb(40655),
      Fb = Qb(44202),
      wb = Qb(44007),
      Xb = Qb(42366),
      Gb = Qb(44226),
      Tb = Qb(41507),
      kb = Qb(44268);
    var ib = Qb(44085);
    let ab = !1;
    let lb = (() => {
        var bb;
        let Lb, Qb, mb, lb, Nb, sb, xb, zb, Pb, gb = rb.e,
          Jb = [],
          eb = [],
          Kb = [],
          pb = [],
          Mb = [],
          ob = [],
          jb = [],
          Ib = [],
          Eb = [],
          Ob = [],
          Bb = [],
          hb = [],
          tb = [],
          Cb = [],
          qb = [];
        return bb = class extends gb {
          set boundingBoxSize(bb) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(bb)) return;
            this._boundingBoxSize = bb;
            const Lb = this.N_();
            Lb && Lb.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(bb) {
            this._rotationY = bb, this.setReflectionTextureMatrix(Sb.c.RotationY(this._rotationY))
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
          constructor(bb, Lb) {
            let Qb, Vb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Hb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              lb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Nb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              sb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              xb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              zb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Pb = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              gb = arguments.length > 13 ? arguments[13] : void 0,
              ub = arguments.length > 14 ? arguments[14] : void 0;
            super(Lb), this._delayedOnLoad = (0, Yb.l)(this, Jb), this.onLoadObservable = new Ab.c, this.url = (0, Yb.l)(this, eb, void 0), this.boundingBoxPosition = ((0, Yb.l)(this, Kb), (0, Yb.l)(this, pb, Sb.l.Zero())), this._boundingBoxSize = (0, Yb.l)(this, Mb), this._rotationY = 0, this._files = (0, Yb.l)(this, ob, null), this._forcedExtension = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, null)), this._extensions = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, null)), this._textureMatrix = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, void 0)), this._textureMatrixRefraction = ((0, Yb.l)(this, tb), (0, Yb.l)(this, Cb, new Sb.c)), this._format = (0, Yb.l)(this, qb), this._buffer = null, ab || (ab = !0, ib.e.prototype._partialLoadFile = function(bb, Lb, Qb, Yb) {
              let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(bb, (bb => {
                Qb[Lb] = bb, Qb._internalCount++, 6 === Qb._internalCount && Yb(Qb)
              }), void 0, void 0, !0, ((bb, Lb) => {
                Vb && bb && Vb(bb.status + " " + bb.statusText, Lb)
              }))
            }, ib.e.prototype._cascadeLoadFiles = function(bb, Lb, Qb) {
              let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Vb = [];
              Vb._internalCount = 0;
              for (let Hb = 0; Hb < 6; Hb++) this._partialLoadFile(Qb[Hb], Hb, Vb, Lb, Yb)
            }, ib.e.prototype._cascadeLoadImgs = function(bb, Lb, Qb, Yb) {
              let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Hb = arguments.length > 5 ? arguments[5] : void 0;
              const Sb = [];
              Sb._internalCount = 0;
              for (let rb = 0; rb < 6; rb++) this._partialLoadImg(Yb[rb], rb, Sb, bb, Lb, Qb, Vb, Hb)
            }, ib.e.prototype._partialLoadImg = function(bb, Lb, Qb, Yb, Vb, Hb) {
              let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                rb = arguments.length > 7 ? arguments[7] : void 0;
              const fb = (0, Tb.b)();
              (0, Gb.n)(bb, (bb => {
                Qb[Lb] = bb, Qb._internalCount++, Yb && Yb.removePendingData(fb), 6 === Qb._internalCount && Hb && Hb(Vb, Qb)
              }), ((bb, Lb) => {
                Yb && Yb.removePendingData(fb), Sb && Sb(bb, Lb)
              }), Yb ? Yb.offlineProvider : null, rb), Yb && Yb.addPendingData(fb)
            }, ib.e.prototype.createCubeTextureBase = function(bb, Lb, Qb, Yb) {
              let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Sb = arguments.length > 6 ? arguments[6] : void 0,
                rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                mb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Ab = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Fb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Gb = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Tb = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                ib = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                ab = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const lb = Fb || new wb.e(this, 7);
              lb.isCube = !0, lb.url = bb, lb.generateMipMaps = !Yb, lb._lodGenerationScale = mb, lb._lodGenerationOffset = Ab, lb._useSRGBBuffer = !!ib && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Yb), lb !== Fb && (lb.label = bb.substring(0, 60)), this._doNotHandleContextLost || (lb._extension = rb, lb._files = Qb, lb._buffer = ab);
              const Nb = bb;
              this._transformTextureUrl && !Fb && (bb = this._transformTextureUrl(bb));
              const sb = rb ?? function(bb) {
                  const Lb = bb.split("?")[0],
                    Qb = Lb.lastIndexOf(".");
                  return Qb > -1 ? Lb.substring(Qb).toLowerCase() : ""
                }(bb),
                xb = (0, kb.b)(sb),
                zb = (bb, Lb) => {
                  lb.dispose(), Hb ? Hb(bb, Lb) : bb && Xb.d.Warn(bb)
                },
                Pb = (Hb, Fb) => {
                  bb === Nb ? Hb && zb(Hb.status + " " + Hb.statusText, Fb) : (Xb.d.Warn(`Failed to load ${bb}, falling back to the ${Nb}`), this.createCubeTextureBase(Nb, Lb, Qb, !!Yb, Vb, zb, Sb, rb, fb, mb, Ab, lb, Gb, Tb, ib, ab))
                };
              if (xb) xb.then((Yb => {
                const Hb = bb => {
                  Gb && Gb(lb, bb), Yb.loadCubeData(bb, lb, fb, Vb, ((bb, Lb) => {
                    zb(bb, Lb)
                  }))
                };
                ab ? Hb(ab) : Qb && 6 === Qb.length ? Yb.supportCascades ? this._cascadeLoadFiles(Lb, (bb => Hb(bb.map((bb => new Uint8Array(bb))))), Qb, zb) : zb("Textures type does not support cascades.") : this._loadFile(bb, (bb => Hb(new Uint8Array(bb))), void 0, Lb ? Lb.offlineProvider || null : void 0, !0, Pb)
              }));
              else {
                if (!Qb || 0 === Qb.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Lb, lb, ((bb, Lb) => {
                  Tb && Tb(bb, Lb)
                }), Qb, zb)
              }
              return this._internalTexturesCache.push(lb), lb
            }), this.name = bb, this.url = bb, this._noMipmap = Hb, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Sb.c.Identity(), this.coordinatesMode = fb.f.CUBIC_MODE;
            let cb = null;
            null === Vb || Array.isArray(Vb) ? (this._noMipmap = Hb, this._format = lb, this._createPolynomials = xb, Qb = Vb, this._loaderOptions = gb, this._useSRGBBuffer = ub, this._lodScale = zb, this._lodOffset = Pb) : (Qb = Vb.extensions ?? null, this._noMipmap = Vb.noMipmap ?? !1, rb = Vb.files ?? null, cb = Vb.buffer ?? null, this._format = Vb.format ?? 5, Nb = Vb.prefiltered ?? !1, sb = Vb.forcedExtension ?? null, this._createPolynomials = Vb.createPolynomials ?? !1, this._lodScale = Vb.lodScale ?? .8, this._lodOffset = Vb.lodOffset ?? 0, this._loaderOptions = Vb.loaderOptions, this._useSRGBBuffer = Vb.useSRGBBuffer, this._sphericalPolynomialTargetSize = Vb.sphericalPolynomialTargetSize ?? 0, mb = Vb.onLoad ?? null, Fb = Vb.onError ?? null), (bb || rb) && this.updateURL(bb, sb, mb, Nb, Fb, Qb, this.N_()?.useDelayedTextureLoading, rb, cb)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = bb), this.url = bb, Lb && (this._forcedExtension = Lb);
            const mb = bb.lastIndexOf("."),
              Ab = Lb || (mb > -1 ? bb.substring(mb).toLowerCase() : ""),
              Fb = 0 === Ab.indexOf(".dds"),
              wb = 0 === Ab.indexOf(".env"),
              Xb = 0 === Ab.indexOf(".basis");
            if (wb ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Yb, Yb && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), rb) this._files = rb;
            else if (Xb || wb || Fb || Hb || (Hb = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Hb) {
              for (let Lb = 0; Lb < Hb.length; Lb++) this._files.push(bb + Hb[Lb]);
              this._extensions = Hb
            }
            this._buffer = fb, Sb ? (this.delayLoadState = 4, this._delayedOnLoad = Qb, this._delayedOnError = Vb) : this._loadTexture(Qb, Vb)
          }
          delayLoad(bb) {
            4 === this.delayLoadState && (bb && (this._forcedExtension = bb), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(bb) {
            if (bb.updateFlag === this._textureMatrix.updateFlag) return;
            if (bb.isIdentity() !== this._textureMatrix.isIdentity() && this.N_()?.markAllMaterialsAsDirty(1, (bb => -1 !== bb.getActiveTextures().indexOf(this))), this._textureMatrix = bb, !this.N_()?.useRightHandedSystem) return;
            const Lb = Sb.h.jG[0],
              Qb = Sb.h.Quaternion[0],
              Yb = Sb.h.jG[1];
            this._textureMatrix.decompose(Lb, Qb, Yb), Qb.z *= -1, Qb.w *= -1, Sb.c.ComposeToRef(Lb, Qb, Yb, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.N_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Qb = this.N_(),
              Yb = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Vb = () => {
                this.onLoadObservable.notifyObservers(this), Yb && (Yb.dispose(), this.N_()?.markAllMaterialsAsDirty(1)), bb && bb()
              },
              Sb = (bb, Qb) => {
                this._loadingError = !0, this._errorObject = {
                  message: bb,
                  exception: Qb
                }, Lb && Lb(bb, Qb), fb.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Hb.d.SetImmediate((() => Vb())) : this._texture.onLoadedObservable.add((() => Vb())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Qb, this._lodScale, this._lodOffset, bb, Sb, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Qb, this._files, this._noMipmap, bb, Sb, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Lb = 0;
            const Qb = this.irradianceTexture,
              Yb = Fb.b.Clone((() => {
                const Qb = new bb(this.url, this.N_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Lb = Qb.uniqueId, Qb
              }), this);
            return Yb.uniqueId = Lb, Qb && !this.irradianceTexture && (this.irradianceTexture = Qb), Yb
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(gb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.A)()], mb = [(0, Vb.A)()], lb = [(0, Vb.E)("rotationY")], Nb = [(0, Vb.E)("files")], sb = [(0, Vb.E)("forcedExtension")], xb = [(0, Vb.E)("extensions")], zb = [(0, Vb.r)("textureMatrix")], Pb = [(0, Vb.r)("textureMatrixRefraction")], (0, Yb.i)(bb, null, mb, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: bb => "boundingBoxSize" in bb,
              get: bb => bb.boundingBoxSize
            },
            metadata: Hb
          }, null, Jb), (0, Yb.i)(bb, null, lb, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: bb => "rotationY" in bb,
              set: (bb, Lb) => {
                bb.rotationY = Lb
              }
            },
            metadata: Hb
          }, null, Jb), (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: bb => "url" in bb,
              get: bb => bb.url,
              set: (bb, Lb) => {
                bb.url = Lb
              }
            },
            metadata: Hb
          }, eb, Kb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: bb => "boundingBoxPosition" in bb,
              get: bb => bb.boundingBoxPosition,
              set: (bb, Lb) => {
                bb.boundingBoxPosition = Lb
              }
            },
            metadata: Hb
          }, pb, Mb), (0, Yb.i)(null, null, Nb, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: bb => "_files" in bb,
              get: bb => bb._files,
              set: (bb, Lb) => {
                bb._files = Lb
              }
            },
            metadata: Hb
          }, ob, jb), (0, Yb.i)(null, null, sb, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: bb => "_forcedExtension" in bb,
              get: bb => bb._forcedExtension,
              set: (bb, Lb) => {
                bb._forcedExtension = Lb
              }
            },
            metadata: Hb
          }, Ib, Eb), (0, Yb.i)(null, null, xb, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: bb => "_extensions" in bb,
              get: bb => bb._extensions,
              set: (bb, Lb) => {
                bb._extensions = Lb
              }
            },
            metadata: Hb
          }, Ob, Bb), (0, Yb.i)(null, null, zb, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: bb => "_textureMatrix" in bb,
              get: bb => bb._textureMatrix,
              set: (bb, Lb) => {
                bb._textureMatrix = Lb
              }
            },
            metadata: Hb
          }, hb, tb), (0, Yb.i)(null, null, Pb, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: bb => "_textureMatrixRefraction" in bb,
              get: bb => bb._textureMatrixRefraction,
              set: (bb, Lb) => {
                bb._textureMatrixRefraction = Lb
              }
            },
            metadata: Hb
          }, Cb, qb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      Nb = !1;

    function sb(bb, Lb, Qb) {
      let Yb = "";
      for (const Vb of bb) Yb += Vb;
      return new lb(Yb, Lb, null, Qb, bb)
    }

    function xb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Vb = Lb.useDelayedTextureLoading;
      Lb.useDelayedTextureLoading = !1;
      const Hb = new lb(bb, Lb, null, !1, null, null, null, void 0, !0, Qb, Yb);
      return Lb.useDelayedTextureLoading = Vb, Hb
    }

    function zb(bb, Lb, Qb) {
      const Yb = Fb.b.Parse((() => {
        let Yb = !1;
        return bb.prefiltered && (Yb = bb.prefiltered), new lb(Qb + (bb.url ?? bb.name), Lb, bb.extensions, !1, bb.files || null, null, null, void 0, Yb, bb.forcedExtension)
      }), bb, Lb);
      if (bb.boundingBoxPosition && (Yb.boundingBoxPosition = Sb.l.FromArray(bb.boundingBoxPosition)), bb.boundingBoxSize && (Yb.boundingBoxSize = Sb.l.FromArray(bb.boundingBoxSize)), bb.animations)
        for (let Vb = 0; Vb < bb.animations.length; Vb++) {
          const Lb = bb.animations[Vb],
            Qb = (0, mb.c)("BABYLON.Animation");
          Qb && Yb.animations.push(Qb.Parse(Lb))
        }
      return Yb
    }
    Nb || (Nb = !0, lb.CreateFromImages = sb, lb.CreateFromPrefilteredData = xb, lb.Parse = zb, fb.f._CubeTextureParser = zb, (0, mb.e)("BABYLON.CubeTexture", lb))
  },
  45284: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(42366),
      Vb = Qb(44671),
      Hb = Qb(44115),
      Sb = Qb(44018),
      rb = Qb(44007);
    let fb = !1;
    class mb extends Vb.f {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          mb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ab = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Fb = arguments.length > 6 ? arguments[6] : void 0;
        const wb = !Qb || Qb._isScene;
        super(null, wb ? Qb : Qb?.hT, wb ? !Yb : Qb, Fb, mb, void 0, void 0, void 0, void 0, Ab), fb || (fb = !0, Sb.ThinEngine.prototype.createDynamicTexture = function(bb, Lb, Qb, Yb) {
          const Vb = new rb.e(this, 4);
          return Vb.baseWidth = bb, Vb.baseHeight = Lb, Qb && (bb = this.needPOTTextures ? (0, Hb.g)(bb, this._caps.maxTextureSize) : bb, Lb = this.needPOTTextures ? (0, Hb.g)(Lb, this._caps.maxTextureSize) : Lb), Vb.width = bb, Vb.height = Lb, Vb.isReady = !1, Vb.generateMipMaps = Qb, Vb.samplingMode = Yb, this.updateTextureSamplingMode(Yb, Vb), this._internalTexturesCache.push(Vb), Vb
        }, Sb.ThinEngine.prototype.updateDynamicTexture = function(bb, Lb, Qb) {
          let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Vb = arguments.length > 4 ? arguments[4] : void 0,
            Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!bb) return;
          const Sb = this._gl,
            rb = Sb.TEXTURE_2D,
            fb = this._bindTextureDirectly(rb, bb, !0, Hb);
          this._unpackFlipY(void 0 === Qb ? bb.invertY : Qb), Yb && Sb.pixelStorei(Sb.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const mb = this._getWebGLTextureType(bb.type),
            Ab = this._getInternalFormat(Vb || bb.format),
            Fb = this._getRGBABufferInternalSizedFormat(bb.type, Ab);
          Sb.texImage2D(rb, 0, Fb, Ab, mb, Lb), bb.generateMipMaps && Sb.generateMipmap(rb), fb || this._bindTextureDirectly(rb, null), Yb && Sb.pixelStorei(Sb.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Vb && (bb.format = Vb), bb._dynamicTextureSource = Lb, bb._premulAlpha = Yb, bb.invertY = Qb || !1, bb.isReady = !0
        }), this.name = bb, this.wrapU = Vb.f.CLAMP_ADDRESSMODE, this.wrapV = Vb.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Yb;
        const Xb = this._getEngine();
        if (!Xb) return;
        if (Lb.getContext) this._canvas = Lb, this._ownCanvas = !1, this._texture = Xb.createDynamicTexture(this._canvas.width, this._canvas.height, Yb, mb);
        else {
          this._canvas = Xb.createCanvas(1, 1), this._ownCanvas = !0;
          const bb = Lb;
          bb.width || 0 === bb.width ? this._texture = Xb.createDynamicTexture(bb.width, bb.height, Yb, mb) : this._texture = Xb.createDynamicTexture(Lb, Lb, Yb, mb)
        }
        const Gb = this.getSize();
        this._canvas.width !== Gb.width && (this._canvas.width = Gb.width), this._canvas.height !== Gb.height && (this._canvas.height = Gb.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(bb) {
        this._canvas.width = bb.width, this._canvas.height = bb.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(bb.width, bb.height, this._generateMipMaps, this.samplingMode)
      }
      scale(bb) {
        const Lb = this.getSize();
        Lb.width *= bb, Lb.height *= bb, this._recreate(Lb)
      }
      scaleTo(bb, Lb) {
        const Qb = this.getSize();
        Qb.width = bb, Qb.height = Lb, this._recreate(Qb)
      }
      getContext() {
        return this._context
      }
      clear(bb) {
        const Lb = this.getSize();
        bb && (this._context.fillStyle = bb), this._context.clearRect(0, 0, Lb.width, Lb.height)
      }
      update(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === bb || bb, Lb, this._format || void 0, void 0, Qb)
      }
      drawText(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const fb = this.getSize();
        if (Hb && (this._context.fillStyle = Hb, this._context.fillRect(0, 0, fb.width, fb.height)), this._context.font = Yb, null === Lb || void 0 === Lb) {
          const Qb = this._context.measureText(bb);
          Lb = (fb.width - Qb.width) / 2
        }
        if (null === Qb || void 0 === Qb) {
          const bb = parseInt(Yb.replace(/\D/g, ""));
          Qb = fb.height / 2 + bb / 3.65
        }
        this._context.fillStyle = Vb || "", this._context.fillText(bb, Lb, Qb), rb && this.update(Sb)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const bb = this.N_();
        if (!bb) return this;
        const Lb = this.getSize(),
          Qb = new mb(this.name, Lb, bb, this._generateMipMaps);
        return Qb.hasAlpha = this.hasAlpha, Qb.level = this.level, Qb.wrapU = this.wrapU, Qb.wrapV = this.wrapV, Qb
      }
      serialize() {
        const bb = this.N_();
        bb && !bb.isReady() && Yb.d.Warn("The scene must be ready before serializing the dynamic texture");
        const Lb = super.serialize();
        return mb._IsCanvasElement(this._canvas) && (Lb.base64String = this._canvas.toDataURL()), Lb.invertY = this._invertY, Lb.samplingMode = this.samplingMode, Lb
      }
      static _IsCanvasElement(bb) {
        return void 0 !== bb.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45254: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb
    });
    var Yb = Qb(44671);
    class Vb extends Yb.f {
      get depth() {
        return this._depth
      }
      constructor(bb, Lb, Qb, Vb, Hb, Sb) {
        let rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Yb.f.TRILINEAR_SAMPLINGMODE,
          Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Fb = arguments.length > 10 ? arguments[10] : void 0,
          wb = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Sb, !rb, fb), this.format = Hb, this._texture = Sb.MG().createRawTexture2DArray(bb, Lb, Qb, Vb, Hb, rb, fb, mb, null, Ab, Fb ?? 0, wb), this._depth = Vb, this.is2DArray = !0
      }
      update(bb) {
        this.updateMipLevel(bb, 0)
      }
      updateMipLevel(bb, Lb) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, Lb)
      }
      static CreateRGBATexture(bb, Lb, Qb, Yb, Hb) {
        return new Vb(bb, Lb, Qb, Yb, 5, Hb, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45250: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.c
    });
    var Yb = Qb(44556);
    (0, Yb.g)()
  },
  44275: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.g
    });
    var Yb = Qb(44283);
    (0, Yb.c)()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);