export const id = 306;
export const ids = [306];
export const modules = {
  43019: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => br
    });
    var pr = tr(41029),
      sr = tr(42797),
      Kr = tr(42982),
      Cr = {};
    class br {
      constructor(rr) {
        this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
      }
      add(rr) {
        const Lr = rr.getSimpleName();
        this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(this.noPreventDefault))
      }
      remove(rr) {
        for (const Lr in this.attached) {
          const tr = this.attached[Lr];
          if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
        }
      }
      removeByType(rr) {
        for (const Lr in this.attached) {
          const tr = this.attached[Lr];
          tr.getClassName() === rr && (tr.detachControl(), tr.camera = null, delete this.attached[Lr], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(rr) {
        const Lr = this.checkInputs;
        return () => {
          Lr(), rr()
        }
      }
      attachInput(rr) {
        this.attachedToElement && rr.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          rr = !Kr.d.ForceAttachControlToAlwaysPreventDefault && rr, this.attachedToElement = !0, this.noPreventDefault = rr;
          for (const Lr in this.attached) this.attached[Lr].attachControl(rr)
        }
      }
      detachElement() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lr in this.attached) this.attached[Lr].detachControl(), rr && (this.attached[Lr].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const rr in this.attached) {
          const Lr = this.attached[rr];
          Lr.checkInputs && (this.checkInputs = this._addCheckInputs(Lr.checkInputs.bind(Lr)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(rr) {
        const Lr = {};
        for (const tr in this.attached) {
          const rr = this.attached[tr],
            pr = sr.e.Serialize(rr);
          Lr[rr.getClassName()] = pr
        }
        rr.inputsmgr = Lr
      }
      parse(rr) {
        const Lr = rr.inputsmgr;
        if (Lr) {
          this.clear();
          for (const rr in Lr) {
            const tr = Cr[rr];
            if (tr) {
              const pr = Lr[rr],
                Kr = sr.e.Parse((() => new tr), pr, null);
              this.add(Kr)
            }
          }
        } else
          for (const tr in this.attached) {
            const Lr = Cr[this.attached[tr].getClassName()];
            if (Lr) {
              const pr = sr.e.Parse((() => new Lr), rr, null);
              this.remove(this.attached[tr]), this.add(pr)
            }
          }
      }
    }
  },
  43736: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => wr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42678),
      Cr = tr(39282),
      br = tr(42771),
      kr = tr(43254),
      Sr = tr(39332),
      Rr = tr(39312),
      Nr = tr(42797),
      yr = tr(42611),
      qr = tr(41029),
      Br = tr(42811),
      ar = tr(40150),
      er = tr(42853);
    var Zr = tr(42680);
    let vr = !1;
    let wr = (() => {
        var rr;
        let Lr, tr, Sr, wr, xr, jr, gr, cr, lr, fr = br.c,
          ur = [],
          Hr = [],
          Er = [],
          Yr = [],
          Fr = [],
          ir = [],
          nr = [],
          Dr = [],
          Tr = [],
          Jr = [],
          Wr = [],
          Pr = [],
          or = [],
          Or = [],
          Ar = [];
        return rr = class extends fr {
          set boundingBoxSize(rr) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(rr)) return;
            this._boundingBoxSize = rr;
            const Lr = this.rM();
            Lr && Lr.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(rr) {
            this._rotationY = rr, this.setReflectionTextureMatrix(Cr.c.RotationY(this._rotationY))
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
          constructor(rr, Lr) {
            let tr, sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              wr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              xr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              jr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              gr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              cr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              lr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              fr = arguments.length > 13 ? arguments[13] : void 0,
              dr = arguments.length > 14 ? arguments[14] : void 0;
            super(Lr), this._delayedOnLoad = (0, pr.j)(this, ur), this.onLoadObservable = new Rr.c, this.url = (0, pr.j)(this, Hr, void 0), this.boundingBoxPosition = ((0, pr.j)(this, Er), (0, pr.j)(this, Yr, Cr.r.Zero())), this._boundingBoxSize = (0, pr.j)(this, Fr), this._rotationY = 0, this._files = (0, pr.j)(this, ir, null), this._forcedExtension = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, null)), this._extensions = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, null)), this._textureMatrix = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, void 0)), this._textureMatrixRefraction = ((0, pr.j)(this, or), (0, pr.j)(this, Or, new Cr.c)), this._format = (0, pr.j)(this, Ar), this._buffer = null, vr || (vr = !0, Zr.e.prototype._partialLoadFile = function(rr, Lr, tr, pr) {
              let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(rr, (rr => {
                tr[Lr] = rr, tr._internalCount++, 6 === tr._internalCount && pr(tr)
              }), void 0, void 0, !0, ((rr, Lr) => {
                sr && rr && sr(rr.status + " " + rr.statusText, Lr)
              }))
            }, Zr.e.prototype._cascadeLoadFiles = function(rr, Lr, tr) {
              let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const sr = [];
              sr._internalCount = 0;
              for (let Kr = 0; Kr < 6; Kr++) this._partialLoadFile(tr[Kr], Kr, sr, Lr, pr)
            }, Zr.e.prototype._cascadeLoadImgs = function(rr, Lr, tr, pr) {
              let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Kr = arguments.length > 5 ? arguments[5] : void 0;
              const Cr = [];
              Cr._internalCount = 0;
              for (let br = 0; br < 6; br++) this._partialLoadImg(pr[br], br, Cr, rr, Lr, tr, sr, Kr)
            }, Zr.e.prototype._partialLoadImg = function(rr, Lr, tr, pr, sr, Kr) {
              let Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                br = arguments.length > 7 ? arguments[7] : void 0;
              const kr = (0, ar.d)();
              (0, Br.u)(rr, (rr => {
                tr[Lr] = rr, tr._internalCount++, pr && pr.removePendingData(kr), 6 === tr._internalCount && Kr && Kr(sr, tr)
              }), ((rr, Lr) => {
                pr && pr.removePendingData(kr), Cr && Cr(rr, Lr)
              }), pr ? pr.offlineProvider : null, br), pr && pr.addPendingData(kr)
            }, Zr.e.prototype.createCubeTextureBase = function(rr, Lr, tr, pr) {
              let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Cr = arguments.length > 6 ? arguments[6] : void 0,
                br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Sr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Rr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Nr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Br = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                ar = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Zr = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                vr = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const wr = Nr || new yr.b(this, 7);
              wr.isCube = !0, wr.url = rr, wr.generateMipMaps = !pr, wr._lodGenerationScale = Sr, wr._lodGenerationOffset = Rr, wr._useSRGBBuffer = !!Zr && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!pr), wr !== Nr && (wr.label = rr.substring(0, 60)), this._doNotHandleContextLost || (wr._extension = br, wr._files = tr, wr._buffer = vr);
              const xr = rr;
              this._transformTextureUrl && !Nr && (rr = this._transformTextureUrl(rr));
              const jr = br ?? function(rr) {
                  const Lr = rr.split("?")[0],
                    tr = Lr.lastIndexOf(".");
                  return tr > -1 ? Lr.substring(tr).toLowerCase() : ""
                }(rr),
                gr = (0, er.c)(jr),
                cr = (rr, Lr) => {
                  wr.dispose(), Kr ? Kr(rr, Lr) : rr && qr.b.Warn(rr)
                },
                lr = (Kr, Nr) => {
                  rr === xr ? Kr && cr(Kr.status + " " + Kr.statusText, Nr) : (qr.b.Warn(`Failed to load ${rr}, falling back to the ${xr}`), this.createCubeTextureBase(xr, Lr, tr, !!pr, sr, cr, Cr, br, kr, Sr, Rr, wr, Br, ar, Zr, vr))
                };
              if (gr) gr.then((pr => {
                const Kr = rr => {
                  Br && Br(wr, rr), pr.loadCubeData(rr, wr, kr, sr, ((rr, Lr) => {
                    cr(rr, Lr)
                  }))
                };
                vr ? Kr(vr) : tr && 6 === tr.length ? pr.supportCascades ? this._cascadeLoadFiles(Lr, (rr => Kr(rr.map((rr => new Uint8Array(rr))))), tr, cr) : cr("Textures type does not support cascades.") : this._loadFile(rr, (rr => Kr(new Uint8Array(rr))), void 0, Lr ? Lr.offlineProvider || null : void 0, !0, lr)
              }));
              else {
                if (!tr || 0 === tr.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Lr, wr, ((rr, Lr) => {
                  ar && ar(rr, Lr)
                }), tr, cr)
              }
              return this._internalTexturesCache.push(wr), wr
            }), this.name = rr, this.url = rr, this._noMipmap = Kr, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Cr.c.Identity(), this.coordinatesMode = kr.f.CUBIC_MODE;
            let Ir = null;
            null === sr || Array.isArray(sr) ? (this._noMipmap = Kr, this._format = wr, this._createPolynomials = gr, tr = sr, this._loaderOptions = fr, this._useSRGBBuffer = dr, this._lodScale = cr, this._lodOffset = lr) : (tr = sr.extensions ?? null, this._noMipmap = sr.noMipmap ?? !1, br = sr.files ?? null, Ir = sr.buffer ?? null, this._format = sr.format ?? 5, xr = sr.prefiltered ?? !1, jr = sr.forcedExtension ?? null, this._createPolynomials = sr.createPolynomials ?? !1, this._lodScale = sr.lodScale ?? .8, this._lodOffset = sr.lodOffset ?? 0, this._loaderOptions = sr.loaderOptions, this._useSRGBBuffer = sr.useSRGBBuffer, this._sphericalPolynomialTargetSize = sr.sphericalPolynomialTargetSize ?? 0, Sr = sr.onLoad ?? null, Nr = sr.onError ?? null), (rr || br) && this.updateURL(rr, jr, Sr, xr, Nr, tr, this.rM()?.useDelayedTextureLoading, br, Ir)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, Lr && (this._forcedExtension = Lr);
            const Sr = rr.lastIndexOf("."),
              Rr = Lr || (Sr > -1 ? rr.substring(Sr).toLowerCase() : ""),
              Nr = 0 === Rr.indexOf(".dds"),
              yr = 0 === Rr.indexOf(".env"),
              qr = 0 === Rr.indexOf(".basis");
            if (yr ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = pr, pr && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), br) this._files = br;
            else if (qr || yr || Nr || Kr || (Kr = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Kr) {
              for (let Lr = 0; Lr < Kr.length; Lr++) this._files.push(rr + Kr[Lr]);
              this._extensions = Kr
            }
            this._buffer = kr, Cr ? (this.delayLoadState = 4, this._delayedOnLoad = tr, this._delayedOnError = sr) : this._loadTexture(tr, sr)
          }
          delayLoad(rr) {
            4 === this.delayLoadState && (rr && (this._forcedExtension = rr), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(rr) {
            if (rr.updateFlag === this._textureMatrix.updateFlag) return;
            if (rr.isIdentity() !== this._textureMatrix.isIdentity() && this.rM()?.markAllMaterialsAsDirty(1, (rr => -1 !== rr.getActiveTextures().indexOf(this))), this._textureMatrix = rr, !this.rM()?.useRightHandedSystem) return;
            const Lr = Cr.k.ra[0],
              tr = Cr.k.Quaternion[0],
              pr = Cr.k.ra[1];
            this._textureMatrix.decompose(Lr, tr, pr), tr.z *= -1, tr.w *= -1, Cr.c.ComposeToRef(Lr, tr, pr, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.rM()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const tr = this.rM(),
              pr = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const sr = () => {
                this.onLoadObservable.notifyObservers(this), pr && (pr.dispose(), this.rM()?.markAllMaterialsAsDirty(1)), rr && rr()
              },
              Cr = (rr, tr) => {
                this._loadingError = !0, this._errorObject = {
                  message: rr,
                  exception: tr
                }, Lr && Lr(rr, tr), kr.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Kr.c.SetImmediate((() => sr())) : this._texture.onLoadedObservable.add((() => sr())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, tr, this._lodScale, this._lodOffset, rr, Cr, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, tr, this._files, this._noMipmap, rr, Cr, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Lr = 0;
            const tr = this.irradianceTexture,
              pr = Nr.e.Clone((() => {
                const tr = new rr(this.url, this.rM() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Lr = tr.uniqueId, tr
              }), this);
            return pr.uniqueId = Lr, tr && !this.irradianceTexture && (this.irradianceTexture = tr), pr
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(fr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.P)()], Sr = [(0, sr.P)()], wr = [(0, sr.T)("rotationY")], xr = [(0, sr.T)("files")], jr = [(0, sr.T)("forcedExtension")], gr = [(0, sr.T)("extensions")], cr = [(0, sr.y)("textureMatrix")], lr = [(0, sr.y)("textureMatrixRefraction")], (0, pr.h)(rr, null, Sr, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: rr => "boundingBoxSize" in rr,
              get: rr => rr.boundingBoxSize
            },
            metadata: Kr
          }, null, ur), (0, pr.h)(rr, null, wr, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: rr => "rotationY" in rr,
              set: (rr, Lr) => {
                rr.rotationY = Lr
              }
            },
            metadata: Kr
          }, null, ur), (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: rr => "url" in rr,
              get: rr => rr.url,
              set: (rr, Lr) => {
                rr.url = Lr
              }
            },
            metadata: Kr
          }, Hr, Er), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: rr => "boundingBoxPosition" in rr,
              get: rr => rr.boundingBoxPosition,
              set: (rr, Lr) => {
                rr.boundingBoxPosition = Lr
              }
            },
            metadata: Kr
          }, Yr, Fr), (0, pr.h)(null, null, xr, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: rr => "_files" in rr,
              get: rr => rr._files,
              set: (rr, Lr) => {
                rr._files = Lr
              }
            },
            metadata: Kr
          }, ir, nr), (0, pr.h)(null, null, jr, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: rr => "_forcedExtension" in rr,
              get: rr => rr._forcedExtension,
              set: (rr, Lr) => {
                rr._forcedExtension = Lr
              }
            },
            metadata: Kr
          }, Dr, Tr), (0, pr.h)(null, null, gr, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: rr => "_extensions" in rr,
              get: rr => rr._extensions,
              set: (rr, Lr) => {
                rr._extensions = Lr
              }
            },
            metadata: Kr
          }, Jr, Wr), (0, pr.h)(null, null, cr, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: rr => "_textureMatrix" in rr,
              get: rr => rr._textureMatrix,
              set: (rr, Lr) => {
                rr._textureMatrix = Lr
              }
            },
            metadata: Kr
          }, Pr, or), (0, pr.h)(null, null, lr, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: rr => "_textureMatrixRefraction" in rr,
              get: rr => rr._textureMatrixRefraction,
              set: (rr, Lr) => {
                rr._textureMatrixRefraction = Lr
              }
            },
            metadata: Kr
          }, Or, Ar), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      xr = !1;

    function jr(rr, Lr, tr) {
      let pr = "";
      for (const sr of rr) pr += sr;
      return new wr(pr, Lr, null, tr, rr)
    }

    function gr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const sr = Lr.useDelayedTextureLoading;
      Lr.useDelayedTextureLoading = !1;
      const Kr = new wr(rr, Lr, null, !1, null, null, null, void 0, !0, tr, pr);
      return Lr.useDelayedTextureLoading = sr, Kr
    }

    function cr(rr, Lr, tr) {
      const pr = Nr.e.Parse((() => {
        let pr = !1;
        return rr.prefiltered && (pr = rr.prefiltered), new wr(tr + (rr.url ?? rr.name), Lr, rr.extensions, !1, rr.files || null, null, null, void 0, pr, rr.forcedExtension)
      }), rr, Lr);
      if (rr.boundingBoxPosition && (pr.boundingBoxPosition = Cr.r.FromArray(rr.boundingBoxPosition)), rr.boundingBoxSize && (pr.boundingBoxSize = Cr.r.FromArray(rr.boundingBoxSize)), rr.animations)
        for (let sr = 0; sr < rr.animations.length; sr++) {
          const Lr = rr.animations[sr],
            tr = (0, Sr.d)("BABYLON.Animation");
          tr && pr.animations.push(tr.Parse(Lr))
        }
      return pr
    }
    xr || (xr = !0, wr.CreateFromImages = jr, wr.CreateFromPrefilteredData = gr, wr.Parse = cr, kr.f._CubeTextureParser = cr, (0, Sr.h)("BABYLON.CubeTexture", wr))
  },
  43779: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr
    });
    var pr = tr(41029),
      sr = tr(43254),
      Kr = tr(42704),
      Cr = tr(42622),
      br = tr(42611);
    let kr = !1;
    class Sr extends sr.f {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Nr = arguments.length > 6 ? arguments[6] : void 0;
        const yr = !tr || tr._isScene;
        super(null, yr ? tr : tr?.Se, yr ? !pr : tr, Nr, Sr, void 0, void 0, void 0, void 0, Rr), kr || (kr = !0, Cr.ThinEngine.prototype.createDynamicTexture = function(rr, Lr, tr, pr) {
          const sr = new br.b(this, 4);
          return sr.baseWidth = rr, sr.baseHeight = Lr, tr && (rr = this.needPOTTextures ? (0, Kr.d)(rr, this._caps.maxTextureSize) : rr, Lr = this.needPOTTextures ? (0, Kr.d)(Lr, this._caps.maxTextureSize) : Lr), sr.width = rr, sr.height = Lr, sr.isReady = !1, sr.generateMipMaps = tr, sr.samplingMode = pr, this.updateTextureSamplingMode(pr, sr), this._internalTexturesCache.push(sr), sr
        }, Cr.ThinEngine.prototype.updateDynamicTexture = function(rr, Lr, tr) {
          let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sr = arguments.length > 4 ? arguments[4] : void 0,
            Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!rr) return;
          const Cr = this._gl,
            br = Cr.TEXTURE_2D,
            kr = this._bindTextureDirectly(br, rr, !0, Kr);
          this._unpackFlipY(void 0 === tr ? rr.invertY : tr), pr && Cr.pixelStorei(Cr.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Sr = this._getWebGLTextureType(rr.type),
            Rr = this._getInternalFormat(sr || rr.format),
            Nr = this._getRGBABufferInternalSizedFormat(rr.type, Rr);
          Cr.texImage2D(br, 0, Nr, Rr, Sr, Lr), rr.generateMipMaps && Cr.generateMipmap(br), kr || this._bindTextureDirectly(br, null), pr && Cr.pixelStorei(Cr.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), sr && (rr.format = sr), rr._dynamicTextureSource = Lr, rr._premulAlpha = pr, rr.invertY = tr || !1, rr.isReady = !0
        }), this.name = rr, this.wrapU = sr.f.CLAMP_ADDRESSMODE, this.wrapV = sr.f.CLAMP_ADDRESSMODE, this._generateMipMaps = pr;
        const qr = this._getEngine();
        if (!qr) return;
        if (Lr.getContext) this._canvas = Lr, this._ownCanvas = !1, this._texture = qr.createDynamicTexture(this._canvas.width, this._canvas.height, pr, Sr);
        else {
          this._canvas = qr.createCanvas(1, 1), this._ownCanvas = !0;
          const rr = Lr;
          rr.width || 0 === rr.width ? this._texture = qr.createDynamicTexture(rr.width, rr.height, pr, Sr) : this._texture = qr.createDynamicTexture(Lr, Lr, pr, Sr)
        }
        const Br = this.getSize();
        this._canvas.width !== Br.width && (this._canvas.width = Br.width), this._canvas.height !== Br.height && (this._canvas.height = Br.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(rr) {
        this._canvas.width = rr.width, this._canvas.height = rr.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(rr.width, rr.height, this._generateMipMaps, this.samplingMode)
      }
      scale(rr) {
        const Lr = this.getSize();
        Lr.width *= rr, Lr.height *= rr, this._recreate(Lr)
      }
      scaleTo(rr, Lr) {
        const tr = this.getSize();
        tr.width = rr, tr.height = Lr, this._recreate(tr)
      }
      getContext() {
        return this._context
      }
      clear(rr) {
        const Lr = this.getSize();
        rr && (this._context.fillStyle = rr), this._context.clearRect(0, 0, Lr.width, Lr.height)
      }
      update(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === rr || rr, Lr, this._format || void 0, void 0, tr)
      }
      drawText(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const kr = this.getSize();
        if (Kr && (this._context.fillStyle = Kr, this._context.fillRect(0, 0, kr.width, kr.height)), this._context.font = pr, null === Lr || void 0 === Lr) {
          const tr = this._context.measureText(rr);
          Lr = (kr.width - tr.width) / 2
        }
        if (null === tr || void 0 === tr) {
          const rr = parseInt(pr.replace(/\D/g, ""));
          tr = kr.height / 2 + rr / 3.65
        }
        this._context.fillStyle = sr || "", this._context.fillText(rr, Lr, tr), br && this.update(Cr)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const rr = this.rM();
        if (!rr) return this;
        const Lr = this.getSize(),
          tr = new Sr(this.name, Lr, rr, this._generateMipMaps);
        return tr.hasAlpha = this.hasAlpha, tr.level = this.level, tr.wrapU = this.wrapU, tr.wrapV = this.wrapV, tr
      }
      serialize() {
        const rr = this.rM();
        rr && !rr.isReady() && pr.b.Warn("The scene must be ready before serializing the dynamic texture");
        const Lr = super.serialize();
        return Sr._IsCanvasElement(this._canvas) && (Lr.base64String = this._canvas.toDataURL()), Lr.invertY = this._invertY, Lr.samplingMode = this.samplingMode, Lr
      }
      static _IsCanvasElement(rr) {
        return void 0 !== rr.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43750: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(43254);
    class sr extends pr.f {
      get depth() {
        return this._depth
      }
      constructor(rr, Lr, tr, sr, Kr, Cr) {
        let br = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : pr.f.TRILINEAR_SAMPLINGMODE,
          Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Nr = arguments.length > 10 ? arguments[10] : void 0,
          yr = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Cr, !br, kr), this.format = Kr, this._texture = Cr.zB().createRawTexture2DArray(rr, Lr, tr, sr, Kr, br, kr, Sr, null, Rr, Nr ?? 0, yr), this._depth = sr, this.is2DArray = !0
      }
      update(rr) {
        this.updateMipLevel(rr, 0)
      }
      updateMipLevel(rr, Lr) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, rr, this._texture.format, this._texture.invertY, null, this._texture.type, Lr)
      }
      static CreateRGBATexture(rr, Lr, tr, pr, Kr) {
        return new sr(rr, Lr, tr, pr, 5, Kr, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43747: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr.c
    });
    var pr = tr(43147);
    (0, pr.d)()
  },
  42860: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr.f
    });
    var pr = tr(42863);
    (0, pr.e)()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);