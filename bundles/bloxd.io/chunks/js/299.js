export const id = 299;
export const ids = [299];
export const modules = {
  43003: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Jx
    });
    var rx = Ox(41066),
      Kx = Ox(42758),
      hx = Ox(42986),
      cx = {};
    class Jx {
      constructor(xx) {
        this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
      }
      add(xx) {
        const Hx = xx.getSimpleName();
        this.attached[Hx] ? rx.d.Warn("camera input of type " + Hx + " already exists on camera") : (this.attached[Hx] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(this.noPreventDefault))
      }
      remove(xx) {
        for (const Hx in this.attached) {
          const Ox = this.attached[Hx];
          if (Ox === xx) return Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], void this.rebuildInputCheck()
        }
      }
      removeByType(xx) {
        for (const Hx in this.attached) {
          const Ox = this.attached[Hx];
          Ox.getClassName() === xx && (Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(xx) {
        const Hx = this.checkInputs;
        return () => {
          Hx(), xx()
        }
      }
      attachInput(xx) {
        this.attachedToElement && xx.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          xx = !hx.d.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
          for (const Hx in this.attached) this.attached[Hx].attachControl(xx)
        }
      }
      detachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Hx in this.attached) this.attached[Hx].detachControl(), xx && (this.attached[Hx].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const xx in this.attached) {
          const Hx = this.attached[xx];
          Hx.checkInputs && (this.checkInputs = this._addCheckInputs(Hx.checkInputs.bind(Hx)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(xx) {
        const Hx = {};
        for (const Ox in this.attached) {
          const xx = this.attached[Ox],
            rx = Kx.c.Serialize(xx);
          Hx[xx.getClassName()] = rx
        }
        xx.inputsmgr = Hx
      }
      parse(xx) {
        const Hx = xx.inputsmgr;
        if (Hx) {
          this.clear();
          for (const xx in Hx) {
            const Ox = cx[xx];
            if (Ox) {
              const rx = Hx[xx],
                hx = Kx.c.Parse((() => new Ox), rx, null);
              this.add(hx)
            }
          }
        } else
          for (const Ox in this.attached) {
            const Hx = cx[this.attached[Ox].getClassName()];
            if (Hx) {
              const rx = Kx.c.Parse((() => new Hx), xx, null);
              this.remove(this.attached[Ox]), this.add(rx)
            }
          }
      }
    }
  },
  43731: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Tx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42610),
      cx = Ox(39428),
      Jx = Ox(42727),
      tx = Ox(43225),
      Sx = Ox(39478),
      Dx = Ox(39463),
      ox = Ox(42758),
      ix = Ox(42540),
      Xx = Ox(41066),
      Ix = Ox(42780),
      jx = Ox(40270),
      Nx = Ox(42833);
    var Ax = Ox(42617);
    let fx = !1;
    let Tx = (() => {
        var xx;
        let Hx, Ox, Sx, Tx, ax, Px, zx, Wx, Yx, Fx = Jx.d,
          ux = [],
          dx = [],
          Gx = [],
          bx = [],
          Mx = [],
          Qx = [],
          mx = [],
          sx = [],
          nx = [],
          lx = [],
          ex = [],
          px = [],
          Ex = [],
          Rx = [],
          Ux = [];
        return xx = class extends Fx {
          set boundingBoxSize(xx) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
            this._boundingBoxSize = xx;
            const Hx = this.qL();
            Hx && Hx.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(xx) {
            this._rotationY = xx, this.setReflectionTextureMatrix(cx.b.RotationY(this._rotationY))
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
          constructor(xx, Hx) {
            let Ox, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              hx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Sx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Tx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              ax = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Px = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              zx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Wx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Yx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Fx = arguments.length > 13 ? arguments[13] : void 0,
              qx = arguments.length > 14 ? arguments[14] : void 0;
            super(Hx), this._delayedOnLoad = (0, rx.k)(this, ux), this.onLoadObservable = new Dx.c, this.url = (0, rx.k)(this, dx, void 0), this.boundingBoxPosition = ((0, rx.k)(this, Gx), (0, rx.k)(this, bx, cx.n.Zero())), this._boundingBoxSize = (0, rx.k)(this, Mx), this._rotationY = 0, this._files = (0, rx.k)(this, Qx, null), this._forcedExtension = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, null)), this._extensions = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, null)), this._textureMatrix = ((0, rx.k)(this, ex), (0, rx.k)(this, px, void 0)), this._textureMatrixRefraction = ((0, rx.k)(this, Ex), (0, rx.k)(this, Rx, new cx.b)), this._format = (0, rx.k)(this, Ux), this._buffer = null, fx || (fx = !0, Ax.d.prototype._partialLoadFile = function(xx, Hx, Ox, rx) {
              let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(xx, (xx => {
                Ox[Hx] = xx, Ox._internalCount++, 6 === Ox._internalCount && rx(Ox)
              }), void 0, void 0, !0, ((xx, Hx) => {
                Kx && xx && Kx(xx.status + " " + xx.statusText, Hx)
              }))
            }, Ax.d.prototype._cascadeLoadFiles = function(xx, Hx, Ox) {
              let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Kx = [];
              Kx._internalCount = 0;
              for (let hx = 0; hx < 6; hx++) this._partialLoadFile(Ox[hx], hx, Kx, Hx, rx)
            }, Ax.d.prototype._cascadeLoadImgs = function(xx, Hx, Ox, rx) {
              let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                hx = arguments.length > 5 ? arguments[5] : void 0;
              const cx = [];
              cx._internalCount = 0;
              for (let Jx = 0; Jx < 6; Jx++) this._partialLoadImg(rx[Jx], Jx, cx, xx, Hx, Ox, Kx, hx)
            }, Ax.d.prototype._partialLoadImg = function(xx, Hx, Ox, rx, Kx, hx) {
              let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Jx = arguments.length > 7 ? arguments[7] : void 0;
              const tx = (0, jx.d)();
              (0, Ix.p)(xx, (xx => {
                Ox[Hx] = xx, Ox._internalCount++, rx && rx.removePendingData(tx), 6 === Ox._internalCount && hx && hx(Kx, Ox)
              }), ((xx, Hx) => {
                rx && rx.removePendingData(tx), cx && cx(xx, Hx)
              }), rx ? rx.offlineProvider : null, Jx), rx && rx.addPendingData(tx)
            }, Ax.d.prototype.createCubeTextureBase = function(xx, Hx, Ox, rx) {
              let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                cx = arguments.length > 6 ? arguments[6] : void 0,
                Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Dx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                ox = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Ix = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                jx = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Ax = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                fx = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Tx = ox || new ix.c(this, 7);
              Tx.isCube = !0, Tx.url = xx, Tx.generateMipMaps = !rx, Tx._lodGenerationScale = Sx, Tx._lodGenerationOffset = Dx, Tx._useSRGBBuffer = !!Ax && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!rx), Tx !== ox && (Tx.label = xx.substring(0, 60)), this._doNotHandleContextLost || (Tx._extension = Jx, Tx._files = Ox, Tx._buffer = fx);
              const ax = xx;
              this._transformTextureUrl && !ox && (xx = this._transformTextureUrl(xx));
              const Px = Jx ?? function(xx) {
                  const Hx = xx.split("?")[0],
                    Ox = Hx.lastIndexOf(".");
                  return Ox > -1 ? Hx.substring(Ox).toLowerCase() : ""
                }(xx),
                zx = (0, Nx.d)(Px),
                Wx = (xx, Hx) => {
                  Tx.dispose(), hx ? hx(xx, Hx) : xx && Xx.d.Warn(xx)
                },
                Yx = (hx, ox) => {
                  xx === ax ? hx && Wx(hx.status + " " + hx.statusText, ox) : (Xx.d.Warn(`Failed to load ${xx}, falling back to the ${ax}`), this.createCubeTextureBase(ax, Hx, Ox, !!rx, Kx, Wx, cx, Jx, tx, Sx, Dx, Tx, Ix, jx, Ax, fx))
                };
              if (zx) zx.then((rx => {
                const hx = xx => {
                  Ix && Ix(Tx, xx), rx.loadCubeData(xx, Tx, tx, Kx, ((xx, Hx) => {
                    Wx(xx, Hx)
                  }))
                };
                fx ? hx(fx) : Ox && 6 === Ox.length ? rx.supportCascades ? this._cascadeLoadFiles(Hx, (xx => hx(xx.map((xx => new Uint8Array(xx))))), Ox, Wx) : Wx("Textures type does not support cascades.") : this._loadFile(xx, (xx => hx(new Uint8Array(xx))), void 0, Hx ? Hx.offlineProvider || null : void 0, !0, Yx)
              }));
              else {
                if (!Ox || 0 === Ox.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Hx, Tx, ((xx, Hx) => {
                  jx && jx(xx, Hx)
                }), Ox, Wx)
              }
              return this._internalTexturesCache.push(Tx), Tx
            }), this.name = xx, this.url = xx, this._noMipmap = hx, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = cx.b.Identity(), this.coordinatesMode = tx.c.CUBIC_MODE;
            let Lx = null;
            null === Kx || Array.isArray(Kx) ? (this._noMipmap = hx, this._format = Tx, this._createPolynomials = zx, Ox = Kx, this._loaderOptions = Fx, this._useSRGBBuffer = qx, this._lodScale = Wx, this._lodOffset = Yx) : (Ox = Kx.extensions ?? null, this._noMipmap = Kx.noMipmap ?? !1, Jx = Kx.files ?? null, Lx = Kx.buffer ?? null, this._format = Kx.format ?? 5, ax = Kx.prefiltered ?? !1, Px = Kx.forcedExtension ?? null, this._createPolynomials = Kx.createPolynomials ?? !1, this._lodScale = Kx.lodScale ?? .8, this._lodOffset = Kx.lodOffset ?? 0, this._loaderOptions = Kx.loaderOptions, this._useSRGBBuffer = Kx.useSRGBBuffer, this._sphericalPolynomialTargetSize = Kx.sphericalPolynomialTargetSize ?? 0, Sx = Kx.onLoad ?? null, ox = Kx.onError ?? null), (xx || Jx) && this.updateURL(xx, Px, Sx, ax, ox, Ox, this.qL()?.useDelayedTextureLoading, Jx, Lx)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, Hx && (this._forcedExtension = Hx);
            const Sx = xx.lastIndexOf("."),
              Dx = Hx || (Sx > -1 ? xx.substring(Sx).toLowerCase() : ""),
              ox = 0 === Dx.indexOf(".dds"),
              ix = 0 === Dx.indexOf(".env"),
              Xx = 0 === Dx.indexOf(".basis");
            if (ix ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = rx, rx && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Jx) this._files = Jx;
            else if (Xx || ix || ox || hx || (hx = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, hx) {
              for (let Hx = 0; Hx < hx.length; Hx++) this._files.push(xx + hx[Hx]);
              this._extensions = hx
            }
            this._buffer = tx, cx ? (this.delayLoadState = 4, this._delayedOnLoad = Ox, this._delayedOnError = Kx) : this._loadTexture(Ox, Kx)
          }
          delayLoad(xx) {
            4 === this.delayLoadState && (xx && (this._forcedExtension = xx), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(xx) {
            if (xx.updateFlag === this._textureMatrix.updateFlag) return;
            if (xx.isIdentity() !== this._textureMatrix.isIdentity() && this.qL()?.markAllMaterialsAsDirty(1, (xx => -1 !== xx.getActiveTextures().indexOf(this))), this._textureMatrix = xx, !this.qL()?.useRightHandedSystem) return;
            const Hx = cx.j.hj[0],
              Ox = cx.j.Quaternion[0],
              rx = cx.j.hj[1];
            this._textureMatrix.decompose(Hx, Ox, rx), Ox.z *= -1, Ox.w *= -1, cx.b.ComposeToRef(Hx, Ox, rx, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.qL()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Ox = this.qL(),
              rx = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Kx = () => {
                this.onLoadObservable.notifyObservers(this), rx && (rx.dispose(), this.qL()?.markAllMaterialsAsDirty(1)), xx && xx()
              },
              cx = (xx, Ox) => {
                this._loadingError = !0, this._errorObject = {
                  message: xx,
                  exception: Ox
                }, Hx && Hx(xx, Ox), tx.c.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? hx.c.SetImmediate((() => Kx())) : this._texture.onLoadedObservable.add((() => Kx())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Ox, this._lodScale, this._lodOffset, xx, cx, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Ox, this._files, this._noMipmap, xx, cx, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Hx = 0;
            const Ox = this.irradianceTexture,
              rx = ox.c.Clone((() => {
                const Ox = new xx(this.url, this.qL() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Hx = Ox.uniqueId, Ox
              }), this);
            return rx.uniqueId = Hx, Ox && !this.irradianceTexture && (this.irradianceTexture = Ox), rx
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.J)()], Sx = [(0, Kx.J)()], Tx = [(0, Kx.L)("rotationY")], ax = [(0, Kx.L)("files")], Px = [(0, Kx.L)("forcedExtension")], zx = [(0, Kx.L)("extensions")], Wx = [(0, Kx.x)("textureMatrix")], Yx = [(0, Kx.x)("textureMatrixRefraction")], (0, rx.h)(xx, null, Sx, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxSize" in xx,
              get: xx => xx.boundingBoxSize
            },
            metadata: hx
          }, null, ux), (0, rx.h)(xx, null, Tx, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: xx => "rotationY" in xx,
              set: (xx, Hx) => {
                xx.rotationY = Hx
              }
            },
            metadata: hx
          }, null, ux), (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, Hx) => {
                xx.url = Hx
              }
            },
            metadata: hx
          }, dx, Gx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxPosition" in xx,
              get: xx => xx.boundingBoxPosition,
              set: (xx, Hx) => {
                xx.boundingBoxPosition = Hx
              }
            },
            metadata: hx
          }, bx, Mx), (0, rx.h)(null, null, ax, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: xx => "_files" in xx,
              get: xx => xx._files,
              set: (xx, Hx) => {
                xx._files = Hx
              }
            },
            metadata: hx
          }, Qx, mx), (0, rx.h)(null, null, Px, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: xx => "_forcedExtension" in xx,
              get: xx => xx._forcedExtension,
              set: (xx, Hx) => {
                xx._forcedExtension = Hx
              }
            },
            metadata: hx
          }, sx, nx), (0, rx.h)(null, null, zx, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "_extensions" in xx,
              get: xx => xx._extensions,
              set: (xx, Hx) => {
                xx._extensions = Hx
              }
            },
            metadata: hx
          }, lx, ex), (0, rx.h)(null, null, Wx, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrix" in xx,
              get: xx => xx._textureMatrix,
              set: (xx, Hx) => {
                xx._textureMatrix = Hx
              }
            },
            metadata: hx
          }, px, Ex), (0, rx.h)(null, null, Yx, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrixRefraction" in xx,
              get: xx => xx._textureMatrixRefraction,
              set: (xx, Hx) => {
                xx._textureMatrixRefraction = Hx
              }
            },
            metadata: hx
          }, Rx, Ux), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      ax = !1;

    function Px(xx, Hx, Ox) {
      let rx = "";
      for (const Kx of xx) rx += Kx;
      return new Tx(rx, Hx, null, Ox, xx)
    }

    function zx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Kx = Hx.useDelayedTextureLoading;
      Hx.useDelayedTextureLoading = !1;
      const hx = new Tx(xx, Hx, null, !1, null, null, null, void 0, !0, Ox, rx);
      return Hx.useDelayedTextureLoading = Kx, hx
    }

    function Wx(xx, Hx, Ox) {
      const rx = ox.c.Parse((() => {
        let rx = !1;
        return xx.prefiltered && (rx = xx.prefiltered), new Tx(Ox + (xx.url ?? xx.name), Hx, xx.extensions, !1, xx.files || null, null, null, void 0, rx, xx.forcedExtension)
      }), xx, Hx);
      if (xx.boundingBoxPosition && (rx.boundingBoxPosition = cx.n.FromArray(xx.boundingBoxPosition)), xx.boundingBoxSize && (rx.boundingBoxSize = cx.n.FromArray(xx.boundingBoxSize)), xx.animations)
        for (let Kx = 0; Kx < xx.animations.length; Kx++) {
          const Hx = xx.animations[Kx],
            Ox = (0, Sx.d)("BABYLON.Animation");
          Ox && rx.animations.push(Ox.Parse(Hx))
        }
      return rx
    }
    ax || (ax = !0, Tx.CreateFromImages = Px, Tx.CreateFromPrefilteredData = zx, Tx.Parse = Wx, tx.c._CubeTextureParser = Wx, (0, Sx.f)("BABYLON.CubeTexture", Tx))
  },
  43772: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(41066),
      Kx = Ox(43225),
      hx = Ox(42651),
      cx = Ox(42556),
      Jx = Ox(42540);
    let tx = !1;
    class Sx extends Kx.c {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Sx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Dx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          ox = arguments.length > 6 ? arguments[6] : void 0;
        const ix = !Ox || Ox._isScene;
        super(null, ix ? Ox : Ox?.oN, ix ? !rx : Ox, ox, Sx, void 0, void 0, void 0, void 0, Dx), tx || (tx = !0, cx.ThinEngine.prototype.createDynamicTexture = function(xx, Hx, Ox, rx) {
          const Kx = new Jx.c(this, 4);
          return Kx.baseWidth = xx, Kx.baseHeight = Hx, Ox && (xx = this.needPOTTextures ? (0, hx.e)(xx, this._caps.maxTextureSize) : xx, Hx = this.needPOTTextures ? (0, hx.e)(Hx, this._caps.maxTextureSize) : Hx), Kx.width = xx, Kx.height = Hx, Kx.isReady = !1, Kx.generateMipMaps = Ox, Kx.samplingMode = rx, this.updateTextureSamplingMode(rx, Kx), this._internalTexturesCache.push(Kx), Kx
        }, cx.ThinEngine.prototype.updateDynamicTexture = function(xx, Hx, Ox) {
          let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Kx = arguments.length > 4 ? arguments[4] : void 0,
            hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!xx) return;
          const cx = this._gl,
            Jx = cx.TEXTURE_2D,
            tx = this._bindTextureDirectly(Jx, xx, !0, hx);
          this._unpackFlipY(void 0 === Ox ? xx.invertY : Ox), rx && cx.pixelStorei(cx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Sx = this._getWebGLTextureType(xx.type),
            Dx = this._getInternalFormat(Kx || xx.format),
            ox = this._getRGBABufferInternalSizedFormat(xx.type, Dx);
          cx.texImage2D(Jx, 0, ox, Dx, Sx, Hx), xx.generateMipMaps && cx.generateMipmap(Jx), tx || this._bindTextureDirectly(Jx, null), rx && cx.pixelStorei(cx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Kx && (xx.format = Kx), xx._dynamicTextureSource = Hx, xx._premulAlpha = rx, xx.invertY = Ox || !1, xx.isReady = !0
        }), this.name = xx, this.wrapU = Kx.c.CLAMP_ADDRESSMODE, this.wrapV = Kx.c.CLAMP_ADDRESSMODE, this._generateMipMaps = rx;
        const Xx = this._getEngine();
        if (!Xx) return;
        if (Hx.getContext) this._canvas = Hx, this._ownCanvas = !1, this._texture = Xx.createDynamicTexture(this._canvas.width, this._canvas.height, rx, Sx);
        else {
          this._canvas = Xx.createCanvas(1, 1), this._ownCanvas = !0;
          const xx = Hx;
          xx.width || 0 === xx.width ? this._texture = Xx.createDynamicTexture(xx.width, xx.height, rx, Sx) : this._texture = Xx.createDynamicTexture(Hx, Hx, rx, Sx)
        }
        const Ix = this.getSize();
        this._canvas.width !== Ix.width && (this._canvas.width = Ix.width), this._canvas.height !== Ix.height && (this._canvas.height = Ix.height), this._context = this._canvas.getContext("2d")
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
        const Hx = this.getSize();
        Hx.width *= xx, Hx.height *= xx, this._recreate(Hx)
      }
      scaleTo(xx, Hx) {
        const Ox = this.getSize();
        Ox.width = xx, Ox.height = Hx, this._recreate(Ox)
      }
      getContext() {
        return this._context
      }
      clear(xx) {
        const Hx = this.getSize();
        xx && (this._context.fillStyle = xx), this._context.clearRect(0, 0, Hx.width, Hx.height)
      }
      update(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === xx || xx, Hx, this._format || void 0, void 0, Ox)
      }
      drawText(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const tx = this.getSize();
        if (hx && (this._context.fillStyle = hx, this._context.fillRect(0, 0, tx.width, tx.height)), this._context.font = rx, null === Hx || void 0 === Hx) {
          const Ox = this._context.measureText(xx);
          Hx = (tx.width - Ox.width) / 2
        }
        if (null === Ox || void 0 === Ox) {
          const xx = parseInt(rx.replace(/\D/g, ""));
          Ox = tx.height / 2 + xx / 3.65
        }
        this._context.fillStyle = Kx || "", this._context.fillText(xx, Hx, Ox), Jx && this.update(cx)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const xx = this.qL();
        if (!xx) return this;
        const Hx = this.getSize(),
          Ox = new Sx(this.name, Hx, xx, this._generateMipMaps);
        return Ox.hasAlpha = this.hasAlpha, Ox.level = this.level, Ox.wrapU = this.wrapU, Ox.wrapV = this.wrapV, Ox
      }
      serialize() {
        const xx = this.qL();
        xx && !xx.isReady() && rx.d.Warn("The scene must be ready before serializing the dynamic texture");
        const Hx = super.serialize();
        return Sx._IsCanvasElement(this._canvas) && (Hx.base64String = this._canvas.toDataURL()), Hx.invertY = this._invertY, Hx.samplingMode = this.samplingMode, Hx
      }
      static _IsCanvasElement(xx) {
        return void 0 !== xx.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43747: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(43225);
    class Kx extends rx.c {
      get depth() {
        return this._depth
      }
      constructor(xx, Hx, Ox, Kx, hx, cx) {
        let Jx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : rx.c.TRILINEAR_SAMPLINGMODE,
          Dx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ox = arguments.length > 10 ? arguments[10] : void 0,
          ix = arguments.length > 11 ? arguments[11] : void 0;
        super(null, cx, !Jx, tx), this.format = hx, this._texture = cx.rj().createRawTexture2DArray(xx, Hx, Ox, Kx, hx, Jx, tx, Sx, null, Dx, ox ?? 0, ix), this._depth = Kx, this.is2DArray = !0
      }
      update(xx) {
        this.updateMipLevel(xx, 0)
      }
      updateMipLevel(xx, Hx) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, Hx)
      }
      static CreateRGBATexture(xx, Hx, Ox, rx, hx) {
        return new Kx(xx, Hx, Ox, rx, 5, hx, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43742: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx.c
    });
    var rx = Ox(43108);
    (0, rx.g)()
  },
  42841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx.i
    });
    var rx = Ox(42849);
    (0, rx.e)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);