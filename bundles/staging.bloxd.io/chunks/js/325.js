export const id = 325;
export const ids = [325];
export const modules = {
  44347: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Fx
    });
    var Zx = gx(42401),
      Px = gx(44143),
      Ux = gx(44319),
      bx = {};
    class Fx {
      constructor(xx) {
        this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
      }
      add(xx) {
        const px = xx.getSimpleName();
        this.attached[px] ? Zx.c.Warn("camera input of type " + px + " already exists on camera") : (this.attached[px] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(this.noPreventDefault))
      }
      remove(xx) {
        for (const px in this.attached) {
          const gx = this.attached[px];
          if (gx === xx) return gx.detachControl(), gx.camera = null, delete this.attached[px], void this.rebuildInputCheck()
        }
      }
      removeByType(xx) {
        for (const px in this.attached) {
          const gx = this.attached[px];
          gx.getClassName() === xx && (gx.detachControl(), gx.camera = null, delete this.attached[px], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(xx) {
        const px = this.checkInputs;
        return () => {
          px(), xx()
        }
      }
      attachInput(xx) {
        this.attachedToElement && xx.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          xx = !Ux.b.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
          for (const px in this.attached) this.attached[px].attachControl(xx)
        }
      }
      detachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const px in this.attached) this.attached[px].detachControl(), xx && (this.attached[px].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const xx in this.attached) {
          const px = this.attached[xx];
          px.checkInputs && (this.checkInputs = this._addCheckInputs(px.checkInputs.bind(px)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(xx) {
        const px = {};
        for (const gx in this.attached) {
          const xx = this.attached[gx],
            Zx = Px.e.Serialize(xx);
          px[xx.getClassName()] = Zx
        }
        xx.inputsmgr = px
      }
      parse(xx) {
        const px = xx.inputsmgr;
        if (px) {
          this.clear();
          for (const xx in px) {
            const gx = bx[xx];
            if (gx) {
              const Zx = px[xx],
                Ux = Px.e.Parse((() => new gx), Zx, null);
              this.add(Ux)
            }
          }
        } else
          for (const gx in this.attached) {
            const px = bx[this.attached[gx].getClassName()];
            if (px) {
              const Zx = Px.e.Parse((() => new px), xx, null);
              this.remove(this.attached[gx]), this.add(Zx)
            }
          }
      }
    }
  },
  45208: (xx, px, gx) => {
    gx.d(px, {
      d: () => dx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44018),
      bx = gx(40666),
      Fx = gx(44114),
      fx = gx(44572),
      zx = gx(40711),
      kx = gx(40693),
      sx = gx(44143),
      ax = gx(43959),
      wx = gx(42401),
      Nx = gx(44160),
      lx = gx(41539),
      Ix = gx(44202);
    var cx = gx(44021);
    let vx = !1;
    let dx = (() => {
        var xx;
        let px, gx, zx, dx, Yx, qx, hx, nx, ox, Lx = Fx.d,
          Tx = [],
          Cx = [],
          Hx = [],
          Bx = [],
          ex = [],
          Xx = [],
          yx = [],
          Dx = [],
          Jx = [],
          Qx = [],
          Kx = [],
          Wx = [],
          tx = [],
          Ox = [],
          Vx = [];
        return xx = class extends Lx {
          set boundingBoxSize(xx) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
            this._boundingBoxSize = xx;
            const px = this.pG();
            px && px.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(xx) {
            this._rotationY = xx, this.setReflectionTextureMatrix(bx.b.RotationY(this._rotationY))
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
          constructor(xx, px) {
            let gx, Px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ux = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              zx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              dx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Yx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              qx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              hx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              nx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              ox = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Lx = arguments.length > 13 ? arguments[13] : void 0,
              Mx = arguments.length > 14 ? arguments[14] : void 0;
            super(px), this._delayedOnLoad = (0, Zx.l)(this, Tx), this.onLoadObservable = new kx.d, this.url = (0, Zx.l)(this, Cx, void 0), this.boundingBoxPosition = ((0, Zx.l)(this, Hx), (0, Zx.l)(this, Bx, bx.o.Zero())), this._boundingBoxSize = (0, Zx.l)(this, ex), this._rotationY = 0, this._files = (0, Zx.l)(this, Xx, null), this._forcedExtension = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, null)), this._extensions = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, null)), this._textureMatrix = ((0, Zx.l)(this, Kx), (0, Zx.l)(this, Wx, void 0)), this._textureMatrixRefraction = ((0, Zx.l)(this, tx), (0, Zx.l)(this, Ox, new bx.b)), this._format = (0, Zx.l)(this, Vx), this._buffer = null, vx || (vx = !0, cx.c.prototype._partialLoadFile = function(xx, px, gx, Zx) {
              let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(xx, (xx => {
                gx[px] = xx, gx._internalCount++, 6 === gx._internalCount && Zx(gx)
              }), void 0, void 0, !0, ((xx, px) => {
                Px && xx && Px(xx.status + " " + xx.statusText, px)
              }))
            }, cx.c.prototype._cascadeLoadFiles = function(xx, px, gx) {
              let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Px = [];
              Px._internalCount = 0;
              for (let Ux = 0; Ux < 6; Ux++) this._partialLoadFile(gx[Ux], Ux, Px, px, Zx)
            }, cx.c.prototype._cascadeLoadImgs = function(xx, px, gx, Zx) {
              let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ux = arguments.length > 5 ? arguments[5] : void 0;
              const bx = [];
              bx._internalCount = 0;
              for (let Fx = 0; Fx < 6; Fx++) this._partialLoadImg(Zx[Fx], Fx, bx, xx, px, gx, Px, Ux)
            }, cx.c.prototype._partialLoadImg = function(xx, px, gx, Zx, Px, Ux) {
              let bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Fx = arguments.length > 7 ? arguments[7] : void 0;
              const fx = (0, lx.d)();
              (0, Nx.q)(xx, (xx => {
                gx[px] = xx, gx._internalCount++, Zx && Zx.removePendingData(fx), 6 === gx._internalCount && Ux && Ux(Px, gx)
              }), ((xx, px) => {
                Zx && Zx.removePendingData(fx), bx && bx(xx, px)
              }), Zx ? Zx.offlineProvider : null, Fx), Zx && Zx.addPendingData(fx)
            }, cx.c.prototype.createCubeTextureBase = function(xx, px, gx, Zx) {
              let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                bx = arguments.length > 6 ? arguments[6] : void 0,
                Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                zx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                kx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                sx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Nx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                lx = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                cx = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                vx = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const dx = sx || new ax.d(this, 7);
              dx.isCube = !0, dx.url = xx, dx.generateMipMaps = !Zx, dx._lodGenerationScale = zx, dx._lodGenerationOffset = kx, dx._useSRGBBuffer = !!cx && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Zx), dx !== sx && (dx.label = xx.substring(0, 60)), this._doNotHandleContextLost || (dx._extension = Fx, dx._files = gx, dx._buffer = vx);
              const Yx = xx;
              this._transformTextureUrl && !sx && (xx = this._transformTextureUrl(xx));
              const qx = Fx ?? function(xx) {
                  const px = xx.split("?")[0],
                    gx = px.lastIndexOf(".");
                  return gx > -1 ? px.substring(gx).toLowerCase() : ""
                }(xx),
                hx = (0, Ix.e)(qx),
                nx = (xx, px) => {
                  dx.dispose(), Ux ? Ux(xx, px) : xx && wx.c.Warn(xx)
                },
                ox = (Ux, sx) => {
                  xx === Yx ? Ux && nx(Ux.status + " " + Ux.statusText, sx) : (wx.c.Warn(`Failed to load ${xx}, falling back to the ${Yx}`), this.createCubeTextureBase(Yx, px, gx, !!Zx, Px, nx, bx, Fx, fx, zx, kx, dx, Nx, lx, cx, vx))
                };
              if (hx) hx.then((Zx => {
                const Ux = xx => {
                  Nx && Nx(dx, xx), Zx.loadCubeData(xx, dx, fx, Px, ((xx, px) => {
                    nx(xx, px)
                  }))
                };
                vx ? Ux(vx) : gx && 6 === gx.length ? Zx.supportCascades ? this._cascadeLoadFiles(px, (xx => Ux(xx.map((xx => new Uint8Array(xx))))), gx, nx) : nx("Textures type does not support cascades.") : this._loadFile(xx, (xx => Ux(new Uint8Array(xx))), void 0, px ? px.offlineProvider || null : void 0, !0, ox)
              }));
              else {
                if (!gx || 0 === gx.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(px, dx, ((xx, px) => {
                  lx && lx(xx, px)
                }), gx, nx)
              }
              return this._internalTexturesCache.push(dx), dx
            }), this.name = xx, this.url = xx, this._noMipmap = Ux, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = bx.b.Identity(), this.coordinatesMode = fx.e.CUBIC_MODE;
            let Gx = null;
            null === Px || Array.isArray(Px) ? (this._noMipmap = Ux, this._format = dx, this._createPolynomials = hx, gx = Px, this._loaderOptions = Lx, this._useSRGBBuffer = Mx, this._lodScale = nx, this._lodOffset = ox) : (gx = Px.extensions ?? null, this._noMipmap = Px.noMipmap ?? !1, Fx = Px.files ?? null, Gx = Px.buffer ?? null, this._format = Px.format ?? 5, Yx = Px.prefiltered ?? !1, qx = Px.forcedExtension ?? null, this._createPolynomials = Px.createPolynomials ?? !1, this._lodScale = Px.lodScale ?? .8, this._lodOffset = Px.lodOffset ?? 0, this._loaderOptions = Px.loaderOptions, this._useSRGBBuffer = Px.useSRGBBuffer, this._sphericalPolynomialTargetSize = Px.sphericalPolynomialTargetSize ?? 0, zx = Px.onLoad ?? null, sx = Px.onError ?? null), (xx || Fx) && this.updateURL(xx, qx, zx, Yx, sx, gx, this.pG()?.useDelayedTextureLoading, Fx, Gx)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, px && (this._forcedExtension = px);
            const zx = xx.lastIndexOf("."),
              kx = px || (zx > -1 ? xx.substring(zx).toLowerCase() : ""),
              sx = 0 === kx.indexOf(".dds"),
              ax = 0 === kx.indexOf(".env"),
              wx = 0 === kx.indexOf(".basis");
            if (ax ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Zx, Zx && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Fx) this._files = Fx;
            else if (wx || ax || sx || Ux || (Ux = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Ux) {
              for (let px = 0; px < Ux.length; px++) this._files.push(xx + Ux[px]);
              this._extensions = Ux
            }
            this._buffer = fx, bx ? (this.delayLoadState = 4, this._delayedOnLoad = gx, this._delayedOnError = Px) : this._loadTexture(gx, Px)
          }
          delayLoad(xx) {
            4 === this.delayLoadState && (xx && (this._forcedExtension = xx), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(xx) {
            if (xx.updateFlag === this._textureMatrix.updateFlag) return;
            if (xx.isIdentity() !== this._textureMatrix.isIdentity() && this.pG()?.markAllMaterialsAsDirty(1, (xx => -1 !== xx.getActiveTextures().indexOf(this))), this._textureMatrix = xx, !this.pG()?.useRightHandedSystem) return;
            const px = bx.i.rN[0],
              gx = bx.i.Quaternion[0],
              Zx = bx.i.rN[1];
            this._textureMatrix.decompose(px, gx, Zx), gx.z *= -1, gx.w *= -1, bx.b.ComposeToRef(px, gx, Zx, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.pG()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const gx = this.pG(),
              Zx = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Px = () => {
                this.onLoadObservable.notifyObservers(this), Zx && (Zx.dispose(), this.pG()?.markAllMaterialsAsDirty(1)), xx && xx()
              },
              bx = (xx, gx) => {
                this._loadingError = !0, this._errorObject = {
                  message: xx,
                  exception: gx
                }, px && px(xx, gx), fx.e.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Ux.b.SetImmediate((() => Px())) : this._texture.onLoadedObservable.add((() => Px())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, gx, this._lodScale, this._lodOffset, xx, bx, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, gx, this._files, this._noMipmap, xx, bx, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let px = 0;
            const gx = this.irradianceTexture,
              Zx = sx.e.Clone((() => {
                const gx = new xx(this.url, this.pG() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return px = gx.uniqueId, gx
              }), this);
            return Zx.uniqueId = px, gx && !this.irradianceTexture && (this.irradianceTexture = gx), Zx
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(Lx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.H)()], zx = [(0, Px.H)()], dx = [(0, Px.L)("rotationY")], Yx = [(0, Px.L)("files")], qx = [(0, Px.L)("forcedExtension")], hx = [(0, Px.L)("extensions")], nx = [(0, Px.v)("textureMatrix")], ox = [(0, Px.v)("textureMatrixRefraction")], (0, Zx.h)(xx, null, zx, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxSize" in xx,
              get: xx => xx.boundingBoxSize
            },
            metadata: Ux
          }, null, Tx), (0, Zx.h)(xx, null, dx, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: xx => "rotationY" in xx,
              set: (xx, px) => {
                xx.rotationY = px
              }
            },
            metadata: Ux
          }, null, Tx), (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, px) => {
                xx.url = px
              }
            },
            metadata: Ux
          }, Cx, Hx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxPosition" in xx,
              get: xx => xx.boundingBoxPosition,
              set: (xx, px) => {
                xx.boundingBoxPosition = px
              }
            },
            metadata: Ux
          }, Bx, ex), (0, Zx.h)(null, null, Yx, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: xx => "_files" in xx,
              get: xx => xx._files,
              set: (xx, px) => {
                xx._files = px
              }
            },
            metadata: Ux
          }, Xx, yx), (0, Zx.h)(null, null, qx, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: xx => "_forcedExtension" in xx,
              get: xx => xx._forcedExtension,
              set: (xx, px) => {
                xx._forcedExtension = px
              }
            },
            metadata: Ux
          }, Dx, Jx), (0, Zx.h)(null, null, hx, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "_extensions" in xx,
              get: xx => xx._extensions,
              set: (xx, px) => {
                xx._extensions = px
              }
            },
            metadata: Ux
          }, Qx, Kx), (0, Zx.h)(null, null, nx, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrix" in xx,
              get: xx => xx._textureMatrix,
              set: (xx, px) => {
                xx._textureMatrix = px
              }
            },
            metadata: Ux
          }, Wx, tx), (0, Zx.h)(null, null, ox, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrixRefraction" in xx,
              get: xx => xx._textureMatrixRefraction,
              set: (xx, px) => {
                xx._textureMatrixRefraction = px
              }
            },
            metadata: Ux
          }, Ox, Vx), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      Yx = !1;

    function qx(xx, px, gx) {
      let Zx = "";
      for (const Px of xx) Zx += Px;
      return new dx(Zx, px, null, gx, xx)
    }

    function hx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Px = px.useDelayedTextureLoading;
      px.useDelayedTextureLoading = !1;
      const Ux = new dx(xx, px, null, !1, null, null, null, void 0, !0, gx, Zx);
      return px.useDelayedTextureLoading = Px, Ux
    }

    function nx(xx, px, gx) {
      const Zx = sx.e.Parse((() => {
        let Zx = !1;
        return xx.prefiltered && (Zx = xx.prefiltered), new dx(gx + (xx.url ?? xx.name), px, xx.extensions, !1, xx.files || null, null, null, void 0, Zx, xx.forcedExtension)
      }), xx, px);
      if (xx.boundingBoxPosition && (Zx.boundingBoxPosition = bx.o.FromArray(xx.boundingBoxPosition)), xx.boundingBoxSize && (Zx.boundingBoxSize = bx.o.FromArray(xx.boundingBoxSize)), xx.animations)
        for (let Px = 0; Px < xx.animations.length; Px++) {
          const px = xx.animations[Px],
            gx = (0, zx.e)("BABYLON.Animation");
          gx && Zx.animations.push(gx.Parse(px))
        }
      return Zx
    }
    Yx || (Yx = !0, dx.CreateFromImages = qx, dx.CreateFromPrefilteredData = hx, dx.Parse = nx, fx.e._CubeTextureParser = nx, (0, zx.f)("BABYLON.CubeTexture", dx))
  },
  45262: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx
    });
    var Zx = gx(42401),
      Px = gx(44572),
      Ux = gx(44051),
      bx = gx(43970),
      Fx = gx(43959);
    let fx = !1;
    class zx extends Px.e {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          zx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          kx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          sx = arguments.length > 6 ? arguments[6] : void 0;
        const ax = !gx || gx._isScene;
        super(null, ax ? gx : gx?.Rl, ax ? !Zx : gx, sx, zx, void 0, void 0, void 0, void 0, kx), fx || (fx = !0, bx.ThinEngine.prototype.createDynamicTexture = function(xx, px, gx, Zx) {
          const Px = new Fx.d(this, 4);
          return Px.baseWidth = xx, Px.baseHeight = px, gx && (xx = this.needPOTTextures ? (0, Ux.g)(xx, this._caps.maxTextureSize) : xx, px = this.needPOTTextures ? (0, Ux.g)(px, this._caps.maxTextureSize) : px), Px.width = xx, Px.height = px, Px.isReady = !1, Px.generateMipMaps = gx, Px.samplingMode = Zx, this.updateTextureSamplingMode(Zx, Px), this._internalTexturesCache.push(Px), Px
        }, bx.ThinEngine.prototype.updateDynamicTexture = function(xx, px, gx) {
          let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Px = arguments.length > 4 ? arguments[4] : void 0,
            Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!xx) return;
          const bx = this._gl,
            Fx = bx.TEXTURE_2D,
            fx = this._bindTextureDirectly(Fx, xx, !0, Ux);
          this._unpackFlipY(void 0 === gx ? xx.invertY : gx), Zx && bx.pixelStorei(bx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const zx = this._getWebGLTextureType(xx.type),
            kx = this._getInternalFormat(Px || xx.format),
            sx = this._getRGBABufferInternalSizedFormat(xx.type, kx);
          bx.texImage2D(Fx, 0, sx, kx, zx, px), xx.generateMipMaps && bx.generateMipmap(Fx), fx || this._bindTextureDirectly(Fx, null), Zx && bx.pixelStorei(bx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Px && (xx.format = Px), xx._dynamicTextureSource = px, xx._premulAlpha = Zx, xx.invertY = gx || !1, xx.isReady = !0
        }), this.name = xx, this.wrapU = Px.e.CLAMP_ADDRESSMODE, this.wrapV = Px.e.CLAMP_ADDRESSMODE, this._generateMipMaps = Zx;
        const wx = this._getEngine();
        if (!wx) return;
        if (px.getContext) this._canvas = px, this._ownCanvas = !1, this._texture = wx.createDynamicTexture(this._canvas.width, this._canvas.height, Zx, zx);
        else {
          this._canvas = wx.createCanvas(1, 1), this._ownCanvas = !0;
          const xx = px;
          xx.width || 0 === xx.width ? this._texture = wx.createDynamicTexture(xx.width, xx.height, Zx, zx) : this._texture = wx.createDynamicTexture(px, px, Zx, zx)
        }
        const Nx = this.getSize();
        this._canvas.width !== Nx.width && (this._canvas.width = Nx.width), this._canvas.height !== Nx.height && (this._canvas.height = Nx.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(xx) {
        this._canvas.width = xx.width, this._canvas.height = xx.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(xx.width, xx.height, this._generateMipMaps, this.samplingMode)
      }
      scale(xx) {
        const px = this.getSize();
        px.width *= xx, px.height *= xx, this._recreate(px)
      }
      scaleTo(xx, px) {
        const gx = this.getSize();
        gx.width = xx, gx.height = px, this._recreate(gx)
      }
      getContext() {
        return this._context
      }
      clear(xx) {
        const px = this.getSize();
        xx && (this._context.fillStyle = xx), this._context.clearRect(0, 0, px.width, px.height)
      }
      update(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === xx || xx, px, this._format || void 0, void 0, gx)
      }
      drawText(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const fx = this.getSize();
        if (Ux && (this._context.fillStyle = Ux, this._context.fillRect(0, 0, fx.width, fx.height)), this._context.font = Zx, null === px || void 0 === px) {
          const gx = this._context.measureText(xx);
          px = (fx.width - gx.width) / 2
        }
        if (null === gx || void 0 === gx) {
          const xx = parseInt(Zx.replace(/\D/g, ""));
          gx = fx.height / 2 + xx / 3.65
        }
        this._context.fillStyle = Px || "", this._context.fillText(xx, px, gx), Fx && this.update(bx)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const xx = this.pG();
        if (!xx) return this;
        const px = this.getSize(),
          gx = new zx(this.name, px, xx, this._generateMipMaps);
        return gx.hasAlpha = this.hasAlpha, gx.level = this.level, gx.wrapU = this.wrapU, gx.wrapV = this.wrapV, gx
      }
      serialize() {
        const xx = this.pG();
        xx && !xx.isReady() && Zx.c.Warn("The scene must be ready before serializing the dynamic texture");
        const px = super.serialize();
        return zx._IsCanvasElement(this._canvas) && (px.base64String = this._canvas.toDataURL()), px.invertY = this._invertY, px.samplingMode = this.samplingMode, px
      }
      static _IsCanvasElement(xx) {
        return void 0 !== xx.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45228: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(44572);
    class Px extends Zx.e {
      get depth() {
        return this._depth
      }
      constructor(xx, px, gx, Px, Ux, bx) {
        let Fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Zx.e.TRILINEAR_SAMPLINGMODE,
          kx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          sx = arguments.length > 10 ? arguments[10] : void 0,
          ax = arguments.length > 11 ? arguments[11] : void 0;
        super(null, bx, !Fx, fx), this.format = Ux, this._texture = bx.uN().createRawTexture2DArray(xx, px, gx, Px, Ux, Fx, fx, zx, null, kx, sx ?? 0, ax), this._depth = Px, this.is2DArray = !0
      }
      update(xx) {
        this.updateMipLevel(xx, 0)
      }
      updateMipLevel(xx, px) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, px)
      }
      static CreateRGBATexture(xx, px, gx, Zx, Ux) {
        return new Px(xx, px, gx, Zx, 5, Ux, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45219: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.d
    });
    var Zx = gx(44466);
    (0, Zx.h)()
  },
  44206: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx.d
    });
    var Zx = gx(44208);
    (0, Zx.b)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);