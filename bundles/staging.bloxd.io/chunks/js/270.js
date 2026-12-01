export const id = 270;
export const ids = [270, 275];
export const modules = {
  55223: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(55148),
      Kx = Ox(42727);
    let hx = !1;

    function cx() {
      hx || (hx = !0, Kx.d.prototype._sphericalPolynomialTargetSize = 0, Kx.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Kx.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = rx.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((xx => {
              this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(xx) {
          this._texture && (this._texture._sphericalPolynomial = xx)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  39549: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      Color3: () => rx.e,
      e: () => rx.g
    });
    var rx = Ox(39555);
    (0, rx.h)()
  },
  40111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40114);
    class Kx {
      static GetPlanes(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
        return Kx.GetPlanesToRef(xx, Hx), Hx
      }
      static GetNearPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
      }
      static GetFarPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
      }
      static GetLeftPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
      }
      static GetRightPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
      }
      static GetTopPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
      }
      static GetBottomPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
      }
      static GetPlanesToRef(xx, Hx) {
        Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
      }
      static IsPointInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; Ox++)
          if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  40114: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox, Kx) {
        this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
      }
      Jhx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Hx = 0;
        return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
      }
      transform(xx) {
        const Hx = Kx._TmpMatrix;
        xx.invertToRef(Hx);
        const Ox = Hx.m,
          rx = this.normal.x,
          hx = this.normal.y,
          cx = this.normal.z,
          Jx = this.d,
          tx = rx * Ox[0] + hx * Ox[1] + cx * Ox[2] + Jx * Ox[3],
          Sx = rx * Ox[4] + hx * Ox[5] + cx * Ox[6] + Jx * Ox[7],
          Dx = rx * Ox[8] + hx * Ox[9] + cx * Ox[10] + Jx * Ox[11],
          ox = rx * Ox[12] + hx * Ox[13] + cx * Ox[14] + Jx * Ox[15];
        return new Kx(tx, Sx, Dx, ox)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, Hx, Ox) {
        const rx = Hx.x - xx.x,
          Kx = Hx.y - xx.y,
          hx = Hx.z - xx.z,
          cx = Ox.x - xx.x,
          Jx = Ox.y - xx.y,
          tx = Ox.z - xx.z,
          Sx = Kx * tx - hx * Jx,
          Dx = hx * cx - rx * tx,
          ox = rx * Jx - Kx * cx,
          ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
        let Xx;
        return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, Hx) {
        return rx.n.Dot(this.normal, xx) <= Hx
      }
      signedDistanceTo(xx) {
        return rx.n.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Kx(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, Hx, Ox) {
        const rx = new Kx(0, 0, 0, 0);
        return rx.copyFromPoints(xx, Hx, Ox), rx
      }
      static FromPositionAndNormal(xx, Hx) {
        const Ox = new Kx(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, Hx, Ox)
      }
      static FromPositionAndNormalToRef(xx, Hx, Ox) {
        return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
        const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
        return rx.n.Dot(Ox, Hx) + Kx
      }
    }
    Kx._TmpMatrix = rx.b.Identity()
  },
  39424: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Matrix: () => rx.b,
      Quaternion: () => rx.f,
      RegisterMathVector: () => rx.i,
      TmpVectors: () => rx.j,
      Vector2: () => rx.m,
      hj: () => rx.n,
      Vector4: () => rx.o
    });
    var rx = Ox(39428);
    (0, rx.i)()
  },
  40448: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox, rx) {
        this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
      }
      toGlobal(xx, Hx) {
        return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
      }
      toGlobalToRef(xx, Hx, Ox) {
        return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
      }
      clone() {
        return new rx(this.x, this.y, this.width, this.height)
      }
    }
  },
  55148: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(42718),
      cx = Ox(39437),
      Jx = Ox(39555);
    class tx {
      constructor(xx, Hx, Ox, rx) {
        this.name = xx, this.worldAxisForNormal = Hx, this.worldAxisForFileX = Ox, this.worldAxisForFileY = rx
      }
    }
    class Sx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.qL()?.rj().flushFramebuffer();
        const Hx = xx.getSize().width,
          Ox = xx._sphericalPolynomialTargetSize,
          rx = Ox > 0 ? this._NearestPow2Floor(Ox) : 0,
          Kx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          hx = rx > 0 && rx < Hx && Kx,
          cx = hx ? Math.max(0, Math.round(Math.log2(Hx / rx))) : 0,
          Jx = hx ? Math.max(1, Math.floor(Hx / Math.pow(2, cx))) : Hx,
          tx = xx.readPixels(0, cx, void 0, !1),
          Sx = xx.readPixels(1, cx, void 0, !1);
        let Dx, ox;
        xx.isRenderTarget ? (Dx = xx.readPixels(3, cx, void 0, !1), ox = xx.readPixels(2, cx, void 0, !1)) : (Dx = xx.readPixels(2, cx, void 0, !1), ox = xx.readPixels(3, cx, void 0, !1));
        const ix = xx.readPixels(4, cx, void 0, !1),
          Xx = xx.readPixels(5, cx, void 0, !1),
          Ix = xx.gammaSpace,
          jx = rx > 0 && rx < Hx && !hx;
        return new Promise((xx => {
          Promise.all([Sx, tx, Dx, ox, ix, Xx]).then((Ox => {
            let [Kx, hx, cx, tx, Sx, Dx] = Ox, ox = Jx;
            if (jx) {
              const xx = 4;
              Kx = this._DownsampleFace(Kx, Hx, rx, xx), hx = this._DownsampleFace(hx, Hx, rx, xx), cx = this._DownsampleFace(cx, Hx, rx, xx), tx = this._DownsampleFace(tx, Hx, rx, xx), Sx = this._DownsampleFace(Sx, Hx, rx, xx), Dx = this._DownsampleFace(Dx, Hx, rx, xx), ox = rx
            }
            const ix = {
              size: ox,
              right: hx,
              left: Kx,
              up: cx,
              down: tx,
              front: Sx,
              back: Dx,
              format: 5,
              type: Kx instanceof Float32Array ? 1 : 0,
              gammaSpace: Ix
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(ix))
          }))
        }))
      }
      static _AreaElement(xx, Hx) {
        return Math.atan2(xx * Hx, Math.sqrt(xx * xx + Hx * Hx + 1))
      }
      static _DownsampleFace(xx, Hx, Ox, rx) {
        const Kx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          hx = Ox * Ox * rx,
          cx = new Float32Array(hx),
          Jx = Hx / Ox,
          tx = 1 / (Jx * Jx);
        for (let Dx = 0; Dx < Ox; Dx++) {
          const xx = Math.floor(Dx * Jx),
            hx = Math.floor((Dx + 1) * Jx);
          for (let Sx = 0; Sx < Ox; Sx++) {
            const ox = Math.floor(Sx * Jx),
              ix = Math.floor((Sx + 1) * Jx),
              Xx = (Dx * Ox + Sx) * rx;
            for (let Ox = 0; Ox < rx; Ox++) {
              let Jx = 0;
              for (let cx = xx; cx < hx; cx++)
                for (let xx = ox; xx < ix; xx++) Jx += Kx[(cx * Hx + xx) * rx + Ox];
              cx[Xx + Ox] = Jx * tx
            }
          }
        }
        if (xx instanceof Float32Array) return cx;
        const Sx = new(0, xx.constructor)(hx);
        for (let Dx = 0; Dx < hx; Dx++) Sx[Dx] = cx[Dx] + .5 | 0;
        return Sx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = Hx > 0 ? this._NearestPow2Floor(Hx) : 0;
        if (Ox > 0 && xx.size > Ox) {
          const Hx = 5 === xx.format ? 4 : 3,
            rx = ["right", "left", "up", "down", "front", "back"],
            Kx = {};
          for (const hx of rx) Kx[hx] = this._DownsampleFace(xx[hx], xx.size, Ox, Hx);
          xx = {
            ...xx,
            ...Kx,
            size: Ox
          }
        }
        const rx = new hx.d;
        let tx = 0;
        const Sx = 2 / xx.size,
          Dx = Sx,
          ox = .5 * Sx,
          ix = ox - 1;
        for (let hx = 0; hx < 6; hx++) {
          const Hx = this._FileFaces[hx],
            Ox = xx[Hx.name];
          let Xx = ix;
          const Ix = 5 === xx.format ? 4 : 3;
          for (let hx = 0; hx < xx.size; hx++) {
            let jx = ix;
            for (let Dx = 0; Dx < xx.size; Dx++) {
              const ix = Hx.worldAxisForFileX.scale(jx).add(Hx.worldAxisForFileY.scale(Xx)).add(Hx.worldAxisForNormal);
              ix.normalize();
              const Nx = this._AreaElement(jx - ox, Xx - ox) - this._AreaElement(jx - ox, Xx + ox) - this._AreaElement(jx + ox, Xx - ox) + this._AreaElement(jx + ox, Xx + ox);
              let Ax = Ox[hx * xx.size * Ix + Dx * Ix + 0],
                fx = Ox[hx * xx.size * Ix + Dx * Ix + 1],
                Tx = Ox[hx * xx.size * Ix + Dx * Ix + 2];
              isNaN(Ax) && (Ax = 0), isNaN(fx) && (fx = 0), isNaN(Tx) && (Tx = 0), 0 === xx.type && (Ax /= 255, fx /= 255, Tx /= 255), xx.gammaSpace && (Ax = Math.pow((0, Kx.Clamp)(Ax), cx.h), fx = Math.pow((0, Kx.Clamp)(fx), cx.h), Tx = Math.pow((0, Kx.Clamp)(Tx), cx.h));
              const ax = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(Ax, fx, Tx);
                if (xx > ax) {
                  const Hx = ax / xx;
                  Ax *= Hx, fx *= Hx, Tx *= Hx
                }
              } else Ax = (0, Kx.Clamp)(Ax, 0, ax), fx = (0, Kx.Clamp)(fx, 0, ax), Tx = (0, Kx.Clamp)(Tx, 0, ax);
              const Px = new Jx.e(Ax, fx, Tx);
              rx.addLight(ix, Px, Nx), tx += Nx, jx += Sx
            }
            Xx += Dx
          }
        }
        const Xx = 6 * (4 * Math.PI) / 6 / tx;
        return rx.scaleInPlace(Xx), rx.convertIncidentRadianceToIrradiance(), rx.convertIrradianceToLambertianRadiance(), hx.g.FromHarmonics(rx)
      }
    }
    Sx._FileFaces = [new tx("right", new rx.n(1, 0, 0), new rx.n(0, 0, -1), new rx.n(0, -1, 0)), new tx("left", new rx.n(-1, 0, 0), new rx.n(0, 0, 1), new rx.n(0, -1, 0)), new tx("up", new rx.n(0, 1, 0), new rx.n(1, 0, 0), new rx.n(0, 0, 1)), new tx("down", new rx.n(0, -1, 0), new rx.n(1, 0, 0), new rx.n(0, 0, -1)), new tx("front", new rx.n(0, 0, 1), new rx.n(1, 0, 0), new rx.n(0, -1, 0)), new tx("back", new rx.n(0, 0, -1), new rx.n(-1, 0, 0), new rx.n(0, -1, 0))], Sx.MAX_HDRI_VALUE = 4096, Sx.PRESERVE_CLAMPED_COLORS = !1
  },
  54995: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.h,
      g: () => rx.p
    });
    var rx = Ox(42780);
    (0, rx.u)()
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  55195: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(55181),
      Kx = Ox(55201);
    class hx {
      static ExpandRGBDTexture(xx) {
        const Hx = xx._texture;
        if (!Hx || !xx.isRGBD) return;
        const Kx = Hx.rj(),
          hx = Kx.getCaps(),
          cx = Hx.isReady;
        let Jx = !1;
        hx.textureHalfFloatRender && hx.textureHalfFloatLinearFiltering ? (Jx = !0, Hx.type = 2) : hx.textureFloatRender && hx.textureFloatLinearFiltering && (Jx = !0, Hx.type = 1), Jx && (Hx.isReady = !1, Hx._isRGBD = !1, Hx.invertY = !1);
        const tx = async () => {
          const hx = Kx.isWebGPU,
            cx = hx ? 1 : 0;
          Hx.isReady = !1, hx ? await Ox.e(666).then((() => Ox(65608))) : await Ox.e(648).then((() => Ox(65611)));
          const Jx = new rx.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Kx, !1, void 0, Hx.type, void 0, null, !1, void 0, cx);
          Jx.externalTextureSamplerBinding = !0;
          const tx = Kx.createRenderTargetTexture(Hx.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Hx.samplingMode,
            type: Hx.type,
            format: 5
          });
          Jx.onEffectCreatedObservable.addOnce((Ox => {
            Ox.executeWhenCompiled((() => {
              Jx.onApply = xx => {
                xx._bindTexture("textureSampler", Hx), xx.setFloat2("scale", 1, 1)
              }, xx.qL()?.postProcessManager.directRender([Jx], tx, !0), Kx.restoreDefaultFramebuffer(), Kx._releaseTexture(Hx), Jx && Jx.dispose(), tx._swapAndDie(Hx), Hx.isReady = !0
            }))
          }))
        };
        Jx && (cx ? tx() : xx.onLoadObservable.addOnce(tx))
      }
      static async EncodeTextureToRGBD(xx, Hx) {
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Hx.rj().isWebGPU ? await Ox.e(667).then((() => Ox(65622))) : await Ox.e(649).then((() => Ox(65618))), await (0, Kx.e)("rgbdEncode", xx, Hx, rx, 1, 5)
      }
    }
  },
  65459: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AsyncLoop: () => rx.d,
      RegisterTools: () => rx.g,
      Tools: () => rx.h,
      className: () => rx.j
    });
    var rx = Ox(42853);
    (0, rx.g)()
  },
  55238: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    class rx {
      constructor(xx) {
        this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
          workerPromise: Promise.resolve(xx),
          idle: !0
        })))
      }
      dispose() {
        for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
          xx.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(xx) {
        this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
      }
      _executeOnIdleWorker(xx) {
        for (const Hx of this._workerInfos)
          if (Hx.idle) return this._execute(Hx, xx), !0;
        return !1
      }
      _execute(xx, Hx) {
        xx.idle = !1, xx.workerPromise.then((Ox => {
          Hx(Ox, (() => {
            const Hx = this._pendingActions.shift();
            Hx ? this._execute(xx, Hx) : xx.idle = !0
          }))
        }))
      }
    }
    class Kx extends rx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.DefaultOptions;
        super([]), this._maxWorkers = xx, this._createWorkerAsync = Hx, this._options = Ox
      }
      push(xx) {
        if (!this._executeOnIdleWorker(xx))
          if (this._workerInfos.length < this._maxWorkers) {
            const Hx = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Hx), this._execute(Hx, xx)
          } else this._pendingActions.push(xx)
      }
      _execute(xx, Hx) {
        xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((Ox, rx) => {
          Hx(Ox, (() => {
            rx(), xx.idle && (xx.timeoutId = setTimeout((() => {
              xx.workerPromise.then((xx => {
                xx.terminate()
              }));
              const Hx = this._workerInfos.indexOf(xx); - 1 !== Hx && this._workerInfos.splice(Hx, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Kx.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65486: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AbstractThreeMfSerializer: () => wJ,
      BVHExporter: () => Fc,
      ContentTypeFileName: () => XJ,
      DefaultXmlSerializerFormatOptions: () => Uc,
      DefaultXmlSerializerNumberOptions: () => Rc,
      EXT_lights_area: () => NK,
      EXT_mesh_gpu_instancing: () => pr,
      EXT_texture_avif: () => Kc,
      EXT_texture_webp: () => xc,
      GLTF2Export: () => nr,
      GLTFData: () => Sx,
      GetXmlFieldMeta: () => nc,
      GetXmlName: () => lc,
      IsQualifiedName: () => uc,
      KHR_draco_mesh_compression: () => kr,
      KHR_interactivity: () => SK,
      KHR_lights_punctual: () => hK,
      KHR_materials_anisotropy: () => aK,
      KHR_materials_clearcoat: () => FK,
      KHR_materials_coat: () => QK,
      KHR_materials_diffuse_roughness: () => lh,
      KHR_materials_diffuse_transmission: () => pK,
      KHR_materials_dispersion: () => qK,
      KHR_materials_emissive_strength: () => BK,
      KHR_materials_fuzz: () => Dh,
      KHR_materials_ior: () => kK,
      KHR_materials_iridescence: () => Hh,
      KHR_materials_openpbr: () => Rh,
      KHR_materials_sheen: () => hh,
      KHR_materials_specular: () => Ih,
      KHR_materials_transmission: () => fh,
      KHR_materials_unlit: () => Wh,
      KHR_materials_volume: () => dh,
      KHR_materials_volume_scatter: () => Qh,
      KHR_texture_basisu: () => Ch,
      KHR_texture_transform: () => Vh,
      Known3mfRelationshipTypes: () => IJ,
      KnownI3mfContentType: () => tJ,
      Matrix3d: () => aJ,
      MatrixFormatter: () => PJ,
      ModelFileName: () => oJ,
      NumberFormatter: () => Vc,
      OBJExport: () => cx,
      Object3dDirName: () => DJ,
      OpenXmlContentTypesNamespace: () => cJ,
      OpenXmlRelationshipsNamespace: () => JJ,
      RegisterEXT_lights_area: () => fK,
      RegisterEXT_mesh_gpu_instancing: () => Rr,
      RegisterEXT_texture_avif: () => cc,
      RegisterEXT_texture_webp: () => Oc,
      RegisterKHR_draco_mesh_compression: () => vr,
      RegisterKHR_interactivity: () => oK,
      RegisterKHR_lights_punctual: () => JK,
      RegisterKHR_materials_anisotropy: () => zK,
      RegisterKHR_materials_clearcoat: () => dK,
      RegisterKHR_materials_coat: () => sK,
      RegisterKHR_materials_diffuse_roughness: () => ph,
      RegisterKHR_materials_diffuse_transmission: () => RK,
      RegisterKHR_materials_dispersion: () => VK,
      RegisterKHR_materials_emissive_strength: () => gK,
      RegisterKHR_materials_fuzz: () => ih,
      RegisterKHR_materials_ior: () => vK,
      RegisterKHR_materials_iridescence: () => rh,
      RegisterKHR_materials_openpbr: () => qh,
      RegisterKHR_materials_sheen: () => Jh,
      RegisterKHR_materials_specular: () => Nh,
      RegisterKHR_materials_transmission: () => ah,
      RegisterKHR_materials_unlit: () => Fh,
      RegisterKHR_materials_volume: () => bh,
      RegisterKHR_materials_volume_scatter: () => sh,
      RegisterKHR_texture_basisu: () => yh,
      RegisterKHR_texture_transform: () => Bh,
      RelationshipDirName: () => SJ,
      RelationshipFileName: () => iJ,
      ResolveFormatOptions: () => Lc,
      ResolveNumberOptions: () => qc,
      STLExport: () => Jc,
      ST_ObjectType: () => hJ,
      ST_Unit: () => KJ,
      StringXmlWriter: () => xJ,
      ThreeDimModelNamespace: () => OJ,
      ThreeMf: () => BJ,
      ThreeMfBase: () => lJ,
      ThreeMfBaseMaterials: () => nJ,
      ThreeMfBuild: () => eJ,
      ThreeMfComponent: () => sJ,
      ThreeMfComponents: () => mJ,
      ThreeMfComponentsBuilder: () => RJ,
      ThreeMfContentType: () => NJ,
      ThreeMfContentTypes: () => jJ,
      ThreeMfDocument: () => TJ,
      ThreeMfDocumentBuilder: () => VJ,
      ThreeMfItem: () => pJ,
      ThreeMfMaterialBuilder: () => qJ,
      ThreeMfMesh: () => dJ,
      ThreeMfMeshBuilder: () => UJ,
      ThreeMfMeta: () => WJ,
      ThreeMfMetadataGroup: () => YJ,
      ThreeMfModel: () => zJ,
      ThreeMfModelBuilder: () => LJ,
      ThreeMfObject: () => uJ,
      ThreeMfObjectBuilder: () => EJ,
      ThreeMfRelationship: () => fJ,
      ThreeMfRelationships: () => AJ,
      ThreeMfResources: () => FJ,
      ThreeMfSerializer: () => CJ,
      ThreeMfSerializerGlobalConfiguration: () => ZJ,
      ThreeMfTriangle: () => QJ,
      ThreeMfTriangles: () => MJ,
      ThreeMfVertex: () => bJ,
      ThreeMfVertices: () => GJ,
      ToQualifiedString: () => Ec,
      TokenType: () => yc,
      TriangleSetsNamespace: () => rJ,
      USDZExportAsync: () => Wc,
      Utf8XmlWriterToBytes: () => HJ,
      XmlAttr: () => mc,
      XmlBuilder: () => vc,
      XmlElem: () => sc,
      XmlIgnore: () => Qc,
      XmlName: () => Mc,
      XmlNameToParts: () => pc,
      XmlSerializer: () => Cc,
      _ConvertToGLTFPBRMetallicRoughness: () => FO,
      _SolveMetallic: () => YO,
      __IGLTFExporterExtension: () => Jx
    });
    var rx = Ox(39424),
      Kx = Ox(65459),
      hx = Ox(43039);
    class cx {
      static OBJ(xx, Hx, Ox, cx) {
        const Jx = [];
        let tx = 1,
          Sx = 1;
        Hx && (Ox || (Ox = "mat"), Jx.push("mtllib " + Ox + ".mtl"));
        for (let Dx = 0; Dx < xx.length; Dx++) {
          const Ox = xx[Dx],
            ox = Ox.name || `mesh${Dx}}`;
          Jx.push(`o ${ox}`);
          let ix = null;
          if (cx) {
            const xx = Ox.computeWorldMatrix(!0);
            ix = new rx.Matrix, xx.invertToRef(ix), Ox.bakeTransformIntoVertices(xx)
          }
          if (Hx) {
            const xx = Ox.material;
            xx && Jx.push("usemtl " + xx.id)
          }
          const Xx = Ox.geometry;
          if (!Xx) {
            Kx.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Ix = Xx.getVerticesData("position"),
            jx = Xx.getVerticesData("normal"),
            Nx = Xx.getVerticesData("uv"),
            Ax = Xx.thx();
          let fx = 0,
            Tx = 0;
          if (!Ix || !Ax) {
            Kx.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const ax = xx[0].qL().useRightHandedSystem ? 1 : -1;
          for (let xx = 0; xx < Ix.length; xx += 3) Jx.push("v " + Ix[xx] * ax + " " + Ix[xx + 1] + " " + Ix[xx + 2]), fx++;
          if (null != jx)
            for (let xx = 0; xx < jx.length; xx += 3) Jx.push("vn " + jx[xx] * ax + " " + jx[xx + 1] + " " + jx[xx + 2]);
          if (null != Nx)
            for (let xx = 0; xx < Nx.length; xx += 2) Jx.push("vt " + Nx[xx] + " " + Nx[xx + 1]), Tx++;
          const Px = ["", "", ""],
            zx = (Ox.material || Ox.qL().defaultMaterial)._getEffectiveOrientation(Ox),
            [Wx, Yx] = zx === hx.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let xx = 0; xx < Ax.length; xx += 3) {
            const Hx = [String(Ax[xx] + tx), String(Ax[xx + Wx] + tx), String(Ax[xx + Yx] + tx)],
              Ox = [String(Ax[xx] + Sx), String(Ax[xx + Wx] + Sx), String(Ax[xx + Yx] + Sx)],
              rx = Hx,
              Kx = null != Nx ? Ox : Px,
              hx = null != jx ? Hx : Px;
            Jx.push("f " + rx[0] + "/" + Kx[0] + "/" + hx[0] + " " + rx[1] + "/" + Kx[1] + "/" + hx[1] + " " + rx[2] + "/" + Kx[2] + "/" + hx[2])
          }
          cx && ix && Ox.bakeTransformIntoVertices(ix), tx += fx, Sx += Tx
        }
        return Jx.join("\n")
      }
      static MTL(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const Ox = [],
          rx = xx.material;
        Ox.push("newmtl " + Hx), Ox.push("  Ns " + rx.specularPower.toFixed(4)), Ox.push("  Ni 1.5000"), Ox.push("  d " + rx.alpha.toFixed(4)), Ox.push("  Tr 0.0000"), Ox.push("  Tf 1.0000 1.0000 1.0000"), Ox.push("  illum 2"), Ox.push("  Ka " + rx.ambientColor.r.toFixed(4) + " " + rx.ambientColor.g.toFixed(4) + " " + rx.ambientColor.b.toFixed(4)), Ox.push("  Kd " + rx.diffuseColor.r.toFixed(4) + " " + rx.diffuseColor.g.toFixed(4) + " " + rx.diffuseColor.b.toFixed(4)), Ox.push("  Ks " + rx.specularColor.r.toFixed(4) + " " + rx.specularColor.g.toFixed(4) + " " + rx.specularColor.b.toFixed(4)), Ox.push("  Ke " + rx.emissiveColor.r.toFixed(4) + " " + rx.emissiveColor.g.toFixed(4) + " " + rx.emissiveColor.b.toFixed(4));
        rx.ambientTexture && Ox.push("  map_Ka " + rx.ambientTexture.name), rx.diffuseTexture && Ox.push("  map_Kd " + rx.diffuseTexture.name), rx.specularTexture && Ox.push("  map_Ks " + rx.specularTexture.name), rx.bumpTexture && Ox.push("  map_bump -imfchan z " + rx.bumpTexture.name), rx.opacityTexture && Ox.push("  map_d " + rx.opacityTexture.name);
        return Ox.join("\n")
      }
    }
    var Jx = 0,
      tx = Ox(54995);
    class Sx {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const xx in this.files) {
          const Hx = this.files[xx],
            Ox = new Blob([Hx], {
              type: (0, tx.e)(xx)
            });
          Kx.Tools.Download(Ox, xx)
        }
      }
    }
    var Dx = Ox(43756),
      ox = Ox(43704),
      ix = Ox(54982),
      Xx = Ox(43719),
      Ix = Ox(42528),
      jx = Ox(39456),
      Nx = Ox(39549),
      Ax = Ox(39472);
    const fx = Ax.HighestCommonFactor,
      Tx = {
        ...Ax,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: fx
      };
    var ax = Ox(55201),
      Px = Ox(43736),
      zx = Ox(54941),
      Wx = Ox(54943),
      Yx = Ox(55215);
    (0, Yx.RegisterDumpTools)();
    var Fx = Ox(42735),
      ux = Ox(42738),
      dx = Ox(41066),
      Gx = Ox(42867),
      bx = Ox(43225),
      Mx = Ox(55195);
    let Qx = 0;
    const mx = (xx, Hx, Ox, rx) => {
        if (!xx[Ox]) {
          const Kx = xx.useDelayedTextureLoading;
          xx.useDelayedTextureLoading = !1;
          const hx = xx._blockEntityCollection;
          xx._blockEntityCollection = !1;
          const cx = bx.c.CreateFromBase64String(Hx, rx + Qx++, xx, !0, !1, bx.c.BILINEAR_SAMPLINGMODE);
          xx._blockEntityCollection = hx;
          const Jx = xx.rj().getLoadedTexturesCache(),
            tx = Jx.indexOf(cx.getInternalTexture()); - 1 !== tx && Jx.splice(tx, 1), cx.isRGBD = !0, cx.wrapU = bx.c.CLAMP_ADDRESSMODE, cx.wrapV = bx.c.CLAMP_ADDRESSMODE, xx[Ox] = cx, xx.useDelayedTextureLoading = Kx, Mx.b.ExpandRGBDTexture(cx);
          const Sx = xx.rj().Oj.add((() => {
            cx.isRGBD = !0;
            const Hx = xx.onBeforeRenderObservable.add((() => {
              cx.isReady() && (xx.onBeforeRenderObservable.remove(Hx), Mx.b.ExpandRGBDTexture(cx))
            }))
          }));
          xx.gL.add((() => {
            xx.rj().Oj.remove(Sx)
          }))
        }
        return xx[Ox]
      },
      sx = xx => mx(xx, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      nx = xx => mx(xx, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      lx = xx => mx(xx, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var ex = Ox(42849),
      px = Ox(39428),
      Ex = Ox(42912),
      Rx = Ox(43036),
      Ux = Ox(43108);
    class qx extends Rx.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Lx = (() => {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
      let Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx = Ux.c,
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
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
        Rx = [];
      return xx = class extends Tx {
        get useEnergyConservation() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set useEnergyConservation(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set useSmithVisibilityHeightCorrelated(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get useSphericalHarmonics() {
          return (0, Fx.d)(this, rx, "f")
        }
        set useSphericalHarmonics(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, Fx.d)(this, Kx, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(xx) {
          (0, Fx.e)(this, Kx, xx, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, Fx.d)(this, hx, "f")
        }
        set mixIblRadianceWithIrradiance(xx) {
          (0, Fx.e)(this, hx, xx, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, Fx.d)(this, cx, "f")
        }
        set useLegacySpecularEnergyConservation(xx) {
          (0, Fx.e)(this, cx, xx, "f")
        }
        get baseDiffuseModel() {
          return (0, Fx.d)(this, Jx, "f")
        }
        set baseDiffuseModel(xx) {
          (0, Fx.e)(this, Jx, xx, "f")
        }
        get dielectricSpecularModel() {
          return (0, Fx.d)(this, tx, "f")
        }
        set dielectricSpecularModel(xx) {
          (0, Fx.e)(this, tx, xx, "f")
        }
        get conductorSpecularModel() {
          return (0, Fx.d)(this, Sx, "f")
        }
        set conductorSpecularModel(xx) {
          (0, Fx.e)(this, Sx, xx, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Dx) {
          let ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Dx, "PBRBRDF", 90, new qx, ox), this._useEnergyConservation = xx.DEFAULT_USE_ENERGY_CONSERVATION, Hx.set(this, (0, Fx.k)(this, ax, xx.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, Fx.k)(this, Px), xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), Ox.set(this, (0, Fx.k)(this, zx, xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, Fx.k)(this, Wx), xx.DEFAULT_USE_SPHERICAL_HARMONICS), rx.set(this, (0, Fx.k)(this, Yx, xx.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, Fx.k)(this, dx), xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Kx.set(this, (0, Fx.k)(this, Gx, xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, Fx.k)(this, bx), xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), hx.set(this, (0, Fx.k)(this, Mx, xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, Fx.k)(this, Qx), xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), cx.set(this, (0, Fx.k)(this, mx, xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, Fx.k)(this, sx), xx.DEFAULT_DIFFUSE_MODEL), Jx.set(this, (0, Fx.k)(this, nx, xx.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, Fx.k)(this, lx), xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL), tx.set(this, (0, Fx.k)(this, ex, xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, Fx.k)(this, px), xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL), Sx.set(this, (0, Fx.k)(this, Ex, xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, Fx.k)(this, Rx), this._internalMarkAllSubMeshesAsMiscDirty = Dx._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(xx) {
          xx.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, xx.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, xx.SPHERICAL_HARMONICS = this._useSphericalHarmonics, xx.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, xx.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, xx.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, xx.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, xx.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, xx.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, Kx = new WeakMap, hx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, tx = new WeakMap, Sx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tx[Symbol.metadata] ?? null) : void 0;
        Dx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], ox = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], ix = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], Xx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], Ix = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], jx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], Nx = [(0, ux.L)("baseDiffuseModel"), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], Ax = [(0, ux.L)("dielectricSpecularModel"), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], fx = [(0, ux.L)("conductorSpecularModel"), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], (0, Fx.h)(xx, null, Dx, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useEnergyConservation" in xx,
            get: xx => xx.useEnergyConservation,
            set: (xx, Hx) => {
              xx.useEnergyConservation = Hx
            }
          },
          metadata: Hx
        }, ax, Px), (0, Fx.h)(xx, null, ox, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSmithVisibilityHeightCorrelated" in xx,
            get: xx => xx.useSmithVisibilityHeightCorrelated,
            set: (xx, Hx) => {
              xx.useSmithVisibilityHeightCorrelated = Hx
            }
          },
          metadata: Hx
        }, zx, Wx), (0, Fx.h)(xx, null, ix, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSphericalHarmonics" in xx,
            get: xx => xx.useSphericalHarmonics,
            set: (xx, Hx) => {
              xx.useSphericalHarmonics = Hx
            }
          },
          metadata: Hx
        }, Yx, dx), (0, Fx.h)(xx, null, Xx, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSpecularGlossinessInputEnergyConservation" in xx,
            get: xx => xx.useSpecularGlossinessInputEnergyConservation,
            set: (xx, Hx) => {
              xx.useSpecularGlossinessInputEnergyConservation = Hx
            }
          },
          metadata: Hx
        }, Gx, bx), (0, Fx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: xx => "mixIblRadianceWithIrradiance" in xx,
            get: xx => xx.mixIblRadianceWithIrradiance,
            set: (xx, Hx) => {
              xx.mixIblRadianceWithIrradiance = Hx
            }
          },
          metadata: Hx
        }, Mx, Qx), (0, Fx.h)(xx, null, jx, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLegacySpecularEnergyConservation" in xx,
            get: xx => xx.useLegacySpecularEnergyConservation,
            set: (xx, Hx) => {
              xx.useLegacySpecularEnergyConservation = Hx
            }
          },
          metadata: Hx
        }, mx, sx), (0, Fx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseModel" in xx,
            get: xx => xx.baseDiffuseModel,
            set: (xx, Hx) => {
              xx.baseDiffuseModel = Hx
            }
          },
          metadata: Hx
        }, nx, lx), (0, Fx.h)(xx, null, Ax, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "dielectricSpecularModel" in xx,
            get: xx => xx.dielectricSpecularModel,
            set: (xx, Hx) => {
              xx.dielectricSpecularModel = Hx
            }
          },
          metadata: Hx
        }, ex, px), (0, Fx.h)(xx, null, fx, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "conductorSpecularModel" in xx,
            get: xx => xx.conductorSpecularModel,
            set: (xx, Hx) => {
              xx.conductorSpecularModel = Hx
            }
          },
          metadata: Hx
        }, Ex, Rx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx.DEFAULT_USE_ENERGY_CONSERVATION = !0, xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, xx.DEFAULT_USE_SPHERICAL_HARMONICS = !0, xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, xx.DEFAULT_DIFFUSE_MODEL = 0, xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, xx
    })();
    var Vx = Ox(43029),
      wx = Ox(39555),
      Bx = Ox(43032),
      Zx = Ox(42876),
      gx = Ox(43093),
      Cx = Ox(43087),
      kx = Ox(43098),
      yx = Ox(43083);
    class vx extends Rx.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let xH = (() => {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
      let Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx = Ux.c,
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
        qx = [],
        Lx = [],
        Vx = [],
        Bx = [],
        Zx = [],
        gx = [],
        kx = [],
        xH = [],
        HH = [],
        OH = [],
        rH = [],
        KH = [],
        hH = [],
        cH = [],
        JH = [];
      return xx = class extends Yx {
        get isEnabled() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set isEnabled(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get indexOfRefraction() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set indexOfRefraction(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get texture() {
          return (0, Fx.d)(this, rx, "f")
        }
        set texture(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fx.d)(this, Kx, "f")
        }
        set useRoughnessFromMainTexture(xx) {
          (0, Fx.e)(this, Kx, xx, "f")
        }
        get textureRoughness() {
          return (0, Fx.d)(this, hx, "f")
        }
        set textureRoughness(xx) {
          (0, Fx.e)(this, hx, xx, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, Fx.d)(this, cx, "f")
        }
        set remapF0OnInterfaceChange(xx) {
          (0, Fx.e)(this, cx, xx, "f")
        }
        get bumpTexture() {
          return (0, Fx.d)(this, Jx, "f")
        }
        set bumpTexture(xx) {
          (0, Fx.e)(this, Jx, xx, "f")
        }
        get isTintEnabled() {
          return (0, Fx.d)(this, tx, "f")
        }
        set isTintEnabled(xx) {
          (0, Fx.e)(this, tx, xx, "f")
        }
        get tintTexture() {
          return (0, Fx.d)(this, Sx, "f")
        }
        set tintTexture(xx) {
          (0, Fx.e)(this, Sx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Dx) {
          let ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Dx, "PBRClearCoat", 100, new vx, ox), this._isEnabled = !1, Hx.set(this, (0, Fx.k)(this, dx, !1)), this.intensity = ((0, Fx.k)(this, Gx), (0, Fx.k)(this, bx, 1)), this.roughness = ((0, Fx.k)(this, Mx), (0, Fx.k)(this, Qx, 0)), this._indexOfRefraction = ((0, Fx.k)(this, mx), xx._DefaultIndexOfRefraction), Ox.set(this, (0, Fx.k)(this, sx, xx._DefaultIndexOfRefraction)), this._texture = ((0, Fx.k)(this, nx), null), rx.set(this, (0, Fx.k)(this, lx, null)), this._useRoughnessFromMainTexture = ((0, Fx.k)(this, ex), !0), Kx.set(this, (0, Fx.k)(this, px, !0)), this._textureRoughness = ((0, Fx.k)(this, Ex), null), hx.set(this, (0, Fx.k)(this, Rx, null)), this._remapF0OnInterfaceChange = ((0, Fx.k)(this, qx), !0), cx.set(this, (0, Fx.k)(this, Lx, !0)), this._bumpTexture = ((0, Fx.k)(this, Vx), null), Jx.set(this, (0, Fx.k)(this, Bx, null)), this._isTintEnabled = ((0, Fx.k)(this, Zx), !1), tx.set(this, (0, Fx.k)(this, gx, !1)), this.tintColor = ((0, Fx.k)(this, kx), (0, Fx.k)(this, xH, wx.e.White())), this.tintColorAtDistance = ((0, Fx.k)(this, HH), (0, Fx.k)(this, OH, 1)), this.tintThickness = ((0, Fx.k)(this, rH), (0, Fx.k)(this, KH, 1)), this._tintTexture = ((0, Fx.k)(this, hH), null), Sx.set(this, (0, Fx.k)(this, cH, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fx.k)(this, JH), this._internalMarkAllSubMeshesAsTexturesDirty = Dx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, Hx, Ox) {
          if (!this._isEnabled) return !0;
          const rx = this._material._disableBumpMap;
          if (xx._areTexturesDirty && Hx.texturesEnabled) {
            if (this._texture && Cx.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Cx.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (Ox.getCaps().standardDerivatives && this._bumpTexture && Cx.b.ClearCoatBumpTextureEnabled && !rx && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Cx.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Hx, Ox) {
          this._isEnabled ? (Hx.CLEARCOAT = !0, Hx.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Hx.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Hx._areTexturesDirty && Ox.texturesEnabled && (this._texture && Cx.b.ClearCoatTextureEnabled ? (0, yx.db)(this._texture, Hx, "CLEARCOAT_TEXTURE") : Hx.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Cx.b.ClearCoatTextureEnabled ? (0, yx.db)(this._textureRoughness, Hx, "CLEARCOAT_TEXTURE_ROUGHNESS") : Hx.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Cx.b.ClearCoatBumpTextureEnabled ? (0, yx.db)(this._bumpTexture, Hx, "CLEARCOAT_BUMP") : Hx.CLEARCOAT_BUMP = !1, Hx.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === xx._DefaultIndexOfRefraction, this._isTintEnabled ? (Hx.CLEARCOAT_TINT = !0, this._tintTexture && Cx.b.ClearCoatTintTextureEnabled ? ((0, yx.db)(this._tintTexture, Hx, "CLEARCOAT_TINT_TEXTURE"), Hx.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Hx.CLEARCOAT_TINT_TEXTURE = !1) : (Hx.CLEARCOAT_TINT = !1, Hx.CLEARCOAT_TINT_TEXTURE = !1))) : (Hx.CLEARCOAT = !1, Hx.CLEARCOAT_TEXTURE = !1, Hx.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Hx.CLEARCOAT_BUMP = !1, Hx.CLEARCOAT_TINT = !1, Hx.CLEARCOAT_TINT_TEXTURE = !1, Hx.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Hx.CLEARCOAT_DEFAULTIOR = !1, Hx.CLEARCOAT_TEXTUREDIRECTUV = 0, Hx.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Hx.CLEARCOAT_BUMPDIRECTUV = 0, Hx.CLEARCOAT_REMAP_F0 = !1, Hx.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Hx.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(xx, Hx, Ox, rx) {
          if (!this._isEnabled) return;
          const Kx = rx.materialDefines,
            hx = this._material.isFrozen,
            cx = this._material._disableBumpMap,
            Jx = this._material._invertNormalMapX,
            tx = this._material._invertNormalMapY;
          if (!xx.useUbo || !hx || !xx.isSync) {
            (this._texture || this._textureRoughness) && Cx.b.ClearCoatTextureEnabled && (xx.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, yx.x)(this._texture, xx, "clearCoat"), this._textureRoughness && !Kx.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, yx.x)(this._textureRoughness, xx, "clearCoatRoughness")), this._bumpTexture && Ox.getCaps().standardDerivatives && Cx.b.ClearCoatTextureEnabled && !cx && (xx.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, yx.x)(this._bumpTexture, xx, "clearCoatBump"), Hx._mirroredCameraPosition ? xx.updateFloat2("vClearCoatTangentSpaceParams", Jx ? 1 : -1, tx ? 1 : -1) : xx.updateFloat2("vClearCoatTangentSpaceParams", Jx ? -1 : 1, tx ? -1 : 1)), this._tintTexture && Cx.b.ClearCoatTintTextureEnabled && (xx.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, yx.x)(this._tintTexture, xx, "clearCoatTint")), xx.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const rx = 1 - this._indexOfRefraction,
              hx = 1 + this._indexOfRefraction,
              Sx = Math.pow(-rx / hx, 2),
              Dx = 1 / this._indexOfRefraction;
            xx.updateFloat4("vClearCoatRefractionParams", Sx, Dx, rx, hx), this._isTintEnabled && (xx.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), xx.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Hx.texturesEnabled && (this._texture && Cx.b.ClearCoatTextureEnabled && xx.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Kx.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Cx.b.ClearCoatTextureEnabled && xx.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && Ox.getCaps().standardDerivatives && Cx.b.ClearCoatBumpTextureEnabled && !cx && xx.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Cx.b.ClearCoatTintTextureEnabled && xx.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(xx) {
          return this._texture === xx || (this._textureRoughness === xx || (this._bumpTexture === xx || this._tintTexture === xx))
        }
        getActiveTextures(xx) {
          this._texture && xx.push(this._texture), this._textureRoughness && xx.push(this._textureRoughness), this._bumpTexture && xx.push(this._bumpTexture), this._tintTexture && xx.push(this._tintTexture)
        }
        getAnimatables(xx) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && xx.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && xx.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && xx.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && xx.push(this._tintTexture)
        }
        dispose(xx) {
          xx && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(xx, Hx, Ox) {
          return xx.CLEARCOAT_BUMP && Hx.addFallback(Ox++, "CLEARCOAT_BUMP"), xx.CLEARCOAT_TINT && Hx.addFallback(Ox++, "CLEARCOAT_TINT"), xx.CLEARCOAT && Hx.addFallback(Ox++, "CLEARCOAT"), Ox
        }
        getSamplers(xx) {
          xx.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vClearCoatParams",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatRefractionParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vClearCoatInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "clearCoatRoughnessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatBumpInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatTangentSpaceParams",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatBumpMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatTintParams",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatColorAtDistance",
              size: 1,
              type: "float"
            }, {
              name: "vClearCoatTintInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatTintMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, Kx = new WeakMap, hx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, tx = new WeakMap, Sx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Yx[Symbol.metadata] ?? null) : void 0;
        Dx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], ox = [(0, ux.L)()], ix = [(0, ux.L)()], Xx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], jx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Ax = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], fx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Tx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], ax = [(0, ux.p)()], Px = [(0, ux.L)()], zx = [(0, ux.L)()], Wx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], (0, Fx.h)(xx, null, Dx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Hx
        }, dx, Gx), (0, Fx.h)(xx, null, Xx, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, Hx) => {
              xx.indexOfRefraction = Hx
            }
          },
          metadata: Hx
        }, sx, nx), (0, Fx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, Hx) => {
              xx.texture = Hx
            }
          },
          metadata: Hx
        }, lx, ex), (0, Fx.h)(xx, null, jx, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMainTexture" in xx,
            get: xx => xx.useRoughnessFromMainTexture,
            set: (xx, Hx) => {
              xx.useRoughnessFromMainTexture = Hx
            }
          },
          metadata: Hx
        }, px, Ex), (0, Fx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRoughness" in xx,
            get: xx => xx.textureRoughness,
            set: (xx, Hx) => {
              xx.textureRoughness = Hx
            }
          },
          metadata: Hx
        }, Rx, qx), (0, Fx.h)(xx, null, Ax, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: xx => "remapF0OnInterfaceChange" in xx,
            get: xx => xx.remapF0OnInterfaceChange,
            set: (xx, Hx) => {
              xx.remapF0OnInterfaceChange = Hx
            }
          },
          metadata: Hx
        }, Lx, Vx), (0, Fx.h)(xx, null, fx, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpTexture" in xx,
            get: xx => xx.bumpTexture,
            set: (xx, Hx) => {
              xx.bumpTexture = Hx
            }
          },
          metadata: Hx
        }, Bx, Zx), (0, Fx.h)(xx, null, Tx, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isTintEnabled" in xx,
            get: xx => xx.isTintEnabled,
            set: (xx, Hx) => {
              xx.isTintEnabled = Hx
            }
          },
          metadata: Hx
        }, gx, kx), (0, Fx.h)(xx, null, Wx, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintTexture" in xx,
            get: xx => xx.tintTexture,
            set: (xx, Hx) => {
              xx.tintTexture = Hx
            }
          },
          metadata: Hx
        }, cH, JH), (0, Fx.h)(null, null, ox, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, Hx) => {
              xx.intensity = Hx
            }
          },
          metadata: Hx
        }, bx, Mx), (0, Fx.h)(null, null, ix, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, Hx) => {
              xx.roughness = Hx
            }
          },
          metadata: Hx
        }, Qx, mx), (0, Fx.h)(null, null, ax, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColor" in xx,
            get: xx => xx.tintColor,
            set: (xx, Hx) => {
              xx.tintColor = Hx
            }
          },
          metadata: Hx
        }, xH, HH), (0, Fx.h)(null, null, Px, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColorAtDistance" in xx,
            get: xx => xx.tintColorAtDistance,
            set: (xx, Hx) => {
              xx.tintColorAtDistance = Hx
            }
          },
          metadata: Hx
        }, OH, rH), (0, Fx.h)(null, null, zx, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintThickness" in xx,
            get: xx => xx.tintThickness,
            set: (xx, Hx) => {
              xx.tintThickness = Hx
            }
          },
          metadata: Hx
        }, KH, hH), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx._DefaultIndexOfRefraction = 1.5, xx
    })();
    class HH extends Rx.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let OH = (() => {
      var xx, Hx, Ox, rx;
      let Kx, hx, cx, Jx, tx, Sx, Dx, ox = Ux.c,
        ix = [],
        Xx = [],
        Ix = [],
        jx = [],
        Nx = [],
        Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
        dx = [];
      return xx = class extends ox {
        get isEnabled() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set isEnabled(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get texture() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set texture(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get thicknessTexture() {
          return (0, Fx.d)(this, rx, "f")
        }
        set thicknessTexture(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Kx) {
          let hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Kx, "PBRIridescence", 110, new HH, hx), this._isEnabled = !1, Hx.set(this, (0, Fx.k)(this, ix, !1)), this.intensity = ((0, Fx.k)(this, Xx), (0, Fx.k)(this, Ix, 1)), this.minimumThickness = ((0, Fx.k)(this, jx), (0, Fx.k)(this, Nx, xx._DefaultMinimumThickness)), this.maximumThickness = ((0, Fx.k)(this, Ax), (0, Fx.k)(this, fx, xx._DefaultMaximumThickness)), this.indexOfRefraction = ((0, Fx.k)(this, Tx), (0, Fx.k)(this, ax, xx._DefaultIndexOfRefraction)), this._texture = ((0, Fx.k)(this, Px), null), Ox.set(this, (0, Fx.k)(this, zx, null)), this._thicknessTexture = ((0, Fx.k)(this, Wx), null), rx.set(this, (0, Fx.k)(this, Yx, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fx.k)(this, dx), this._internalMarkAllSubMeshesAsTexturesDirty = Kx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, Hx) {
          if (!this._isEnabled) return !0;
          if (xx._areTexturesDirty && Hx.texturesEnabled) {
            if (this._texture && Cx.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Cx.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, Hx) {
          this._isEnabled ? (xx.IRIDESCENCE = !0, xx._areTexturesDirty && Hx.texturesEnabled && (this._texture && Cx.b.IridescenceTextureEnabled ? (0, yx.db)(this._texture, xx, "IRIDESCENCE_TEXTURE") : xx.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Cx.b.IridescenceTextureEnabled ? (0, yx.db)(this._thicknessTexture, xx, "IRIDESCENCE_THICKNESS_TEXTURE") : xx.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (xx.IRIDESCENCE = !1, xx.IRIDESCENCE_TEXTURE = !1, xx.IRIDESCENCE_THICKNESS_TEXTURE = !1, xx.IRIDESCENCE_TEXTUREDIRECTUV = 0, xx.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(xx, Hx) {
          if (!this._isEnabled) return;
          const Ox = this._material.isFrozen;
          xx.useUbo && Ox && xx.isSync || ((this._texture || this._thicknessTexture) && Cx.b.IridescenceTextureEnabled && (xx.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, yx.x)(this._texture, xx, "iridescence"), this._thicknessTexture && (0, yx.x)(this._thicknessTexture, xx, "iridescenceThickness")), xx.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Hx.texturesEnabled && (this._texture && Cx.b.IridescenceTextureEnabled && xx.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Cx.b.IridescenceTextureEnabled && xx.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(xx) {
          return this._texture === xx || this._thicknessTexture === xx
        }
        getActiveTextures(xx) {
          this._texture && xx.push(this._texture), this._thicknessTexture && xx.push(this._thicknessTexture)
        }
        getAnimatables(xx) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && xx.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && xx.push(this._thicknessTexture)
        }
        dispose(xx) {
          xx && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(xx, Hx, Ox) {
          return xx.IRIDESCENCE && Hx.addFallback(Ox++, "IRIDESCENCE"), Ox
        }
        getSamplers(xx) {
          xx.push("iridescenceSampler", "iridescenceThicknessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vIridescenceParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vIridescenceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "iridescenceMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "iridescenceThicknessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(ox[Symbol.metadata] ?? null) : void 0;
        Kx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], hx = [(0, ux.L)()], cx = [(0, ux.L)()], Jx = [(0, ux.L)()], tx = [(0, ux.L)()], Sx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Dx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], (0, Fx.h)(xx, null, Kx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Hx
        }, ix, Xx), (0, Fx.h)(xx, null, Sx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, Hx) => {
              xx.texture = Hx
            }
          },
          metadata: Hx
        }, zx, Wx), (0, Fx.h)(xx, null, Dx, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "thicknessTexture" in xx,
            get: xx => xx.thicknessTexture,
            set: (xx, Hx) => {
              xx.thicknessTexture = Hx
            }
          },
          metadata: Hx
        }, Yx, dx), (0, Fx.h)(null, null, hx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, Hx) => {
              xx.intensity = Hx
            }
          },
          metadata: Hx
        }, Ix, jx), (0, Fx.h)(null, null, cx, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "minimumThickness" in xx,
            get: xx => xx.minimumThickness,
            set: (xx, Hx) => {
              xx.minimumThickness = Hx
            }
          },
          metadata: Hx
        }, Nx, Ax), (0, Fx.h)(null, null, Jx, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "maximumThickness" in xx,
            get: xx => xx.maximumThickness,
            set: (xx, Hx) => {
              xx.maximumThickness = Hx
            }
          },
          metadata: Hx
        }, fx, Tx), (0, Fx.h)(null, null, tx, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, Hx) => {
              xx.indexOfRefraction = Hx
            }
          },
          metadata: Hx
        }, ax, Px), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx._DefaultMinimumThickness = 100, xx._DefaultMaximumThickness = 400, xx._DefaultIndexOfRefraction = 1.3, xx
    })();
    class rH extends Rx.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let KH = (() => {
      var xx, Hx, Ox, rx;
      let Kx, hx, cx, Jx, tx, Sx = Ux.c,
        Dx = [],
        ox = [],
        ix = [],
        Xx = [],
        Ix = [],
        jx = [],
        Nx = [],
        Ax = [],
        fx = [],
        Tx = [];
      return xx = class extends Sx {
        get isEnabled() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set isEnabled(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        set angle(xx) {
          this.direction.x = Math.cos(xx), this.direction.y = Math.sin(xx)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set texture(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get legacy() {
          return (0, Fx.d)(this, rx, "f")
        }
        set legacy(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markAllSubMeshesAsMiscDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(xx) {
          let Kx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "PBRAnisotropic", 110, new rH, Kx), this._isEnabled = !1, Hx.set(this, (0, Fx.k)(this, Dx, !1)), this.intensity = ((0, Fx.k)(this, ox), (0, Fx.k)(this, ix, 1)), this.direction = ((0, Fx.k)(this, Xx), (0, Fx.k)(this, Ix, new px.m(1, 0))), this._texture = ((0, Fx.k)(this, jx), null), Ox.set(this, (0, Fx.k)(this, Nx, null)), this._legacy = ((0, Fx.k)(this, Ax), !1), rx.set(this, (0, Fx.k)(this, fx, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fx.k)(this, Tx), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = xx._dirtyCallbacks[16]
        }
        isReadyForSubMesh(xx, Hx) {
          return !this._isEnabled || !(xx._areTexturesDirty && Hx.texturesEnabled && this._texture && Cx.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(xx, Hx, Ox) {
          this._isEnabled ? (xx.ANISOTROPIC = this._isEnabled, this._isEnabled && !Ox.isVerticesDataPresent(Ex.k.TangentKind) && (xx._needUVs = !0, xx.MAINUV1 = !0), xx._areTexturesDirty && Hx.texturesEnabled && (this._texture && Cx.b.AnisotropicTextureEnabled ? (0, yx.db)(this._texture, xx, "ANISOTROPIC_TEXTURE") : xx.ANISOTROPIC_TEXTURE = !1), xx._areMiscDirty && (xx.ANISOTROPIC_LEGACY = this._legacy)) : (xx.ANISOTROPIC = !1, xx.ANISOTROPIC_TEXTURE = !1, xx.ANISOTROPIC_TEXTUREDIRECTUV = 0, xx.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(xx, Hx) {
          if (!this._isEnabled) return;
          const Ox = this._material.isFrozen;
          xx.useUbo && Ox && xx.isSync || (this._texture && Cx.b.AnisotropicTextureEnabled && (xx.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, yx.x)(this._texture, xx, "anisotropy")), xx.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Hx.texturesEnabled && this._texture && Cx.b.AnisotropicTextureEnabled && xx.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(xx) {
          return this._texture === xx
        }
        getActiveTextures(xx) {
          this._texture && xx.push(this._texture)
        }
        getAnimatables(xx) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && xx.push(this._texture)
        }
        dispose(xx) {
          xx && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(xx, Hx, Ox) {
          return xx.ANISOTROPIC && Hx.addFallback(Ox++, "ANISOTROPIC"), Ox
        }
        getSamplers(xx) {
          xx.push("anisotropySampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vAnisotropy",
              size: 3,
              type: "vec3"
            }, {
              name: "vAnisotropyInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "anisotropyMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
        parse(xx, Hx, Ox) {
          super.parse(xx, Hx, Ox), void 0 === xx.legacy && (this.legacy = !0)
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sx[Symbol.metadata] ?? null) : void 0;
        Kx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], hx = [(0, ux.L)()], cx = [(0, ux.H)()], Jx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], tx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], (0, Fx.h)(xx, null, Kx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Hx
        }, Dx, ox), (0, Fx.h)(xx, null, Jx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, Hx) => {
              xx.texture = Hx
            }
          },
          metadata: Hx
        }, Nx, Ax), (0, Fx.h)(xx, null, tx, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: xx => "legacy" in xx,
            get: xx => xx.legacy,
            set: (xx, Hx) => {
              xx.legacy = Hx
            }
          },
          metadata: Hx
        }, fx, Tx), (0, Fx.h)(null, null, hx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, Hx) => {
              xx.intensity = Hx
            }
          },
          metadata: Hx
        }, ix, Xx), (0, Fx.h)(null, null, cx, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: xx => "direction" in xx,
            get: xx => xx.direction,
            set: (xx, Hx) => {
              xx.direction = Hx
            }
          },
          metadata: Hx
        }, Ix, jx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx
    })();
    class hH extends Rx.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let cH = (() => {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx;
      let tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax = Ux.c,
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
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
        px = [];
      return xx = class extends Ax {
        get isEnabled() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set isEnabled(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set linkSheenWithAlbedo(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get texture() {
          return (0, Fx.d)(this, rx, "f")
        }
        set texture(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fx.d)(this, Kx, "f")
        }
        set useRoughnessFromMainTexture(xx) {
          (0, Fx.e)(this, Kx, xx, "f")
        }
        get roughness() {
          return (0, Fx.d)(this, hx, "f")
        }
        set roughness(xx) {
          (0, Fx.e)(this, hx, xx, "f")
        }
        get textureRoughness() {
          return (0, Fx.d)(this, cx, "f")
        }
        set textureRoughness(xx) {
          (0, Fx.e)(this, cx, xx, "f")
        }
        get albedoScaling() {
          return (0, Fx.d)(this, Jx, "f")
        }
        set albedoScaling(xx) {
          (0, Fx.e)(this, Jx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(xx) {
          let tx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "Sheen", 120, new hH, tx), this._isEnabled = !1, Hx.set(this, (0, Fx.k)(this, fx, !1)), this._linkSheenWithAlbedo = ((0, Fx.k)(this, Tx), !1), Ox.set(this, (0, Fx.k)(this, ax, !1)), this.intensity = ((0, Fx.k)(this, Px), (0, Fx.k)(this, zx, 1)), this.color = ((0, Fx.k)(this, Wx), (0, Fx.k)(this, Yx, wx.e.White())), this._texture = ((0, Fx.k)(this, dx), null), rx.set(this, (0, Fx.k)(this, Gx, null)), this._useRoughnessFromMainTexture = ((0, Fx.k)(this, bx), !0), Kx.set(this, (0, Fx.k)(this, Mx, !0)), this._roughness = ((0, Fx.k)(this, Qx), null), hx.set(this, (0, Fx.k)(this, mx, null)), this._textureRoughness = ((0, Fx.k)(this, sx), null), cx.set(this, (0, Fx.k)(this, nx, null)), this._albedoScaling = ((0, Fx.k)(this, lx), !1), Jx.set(this, (0, Fx.k)(this, ex, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fx.k)(this, px), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, Hx) {
          if (!this._isEnabled) return !0;
          if (xx._areTexturesDirty && Hx.texturesEnabled) {
            if (this._texture && Cx.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Cx.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, Hx) {
          this._isEnabled ? (xx.SHEEN = !0, xx.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, xx.SHEEN_ROUGHNESS = null !== this._roughness, xx.SHEEN_ALBEDOSCALING = this._albedoScaling, xx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, xx._areTexturesDirty && Hx.texturesEnabled && (this._texture && Cx.b.SheenTextureEnabled ? ((0, yx.db)(this._texture, xx, "SHEEN_TEXTURE"), xx.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : xx.SHEEN_TEXTURE = !1, this._textureRoughness && Cx.b.SheenTextureEnabled ? (0, yx.db)(this._textureRoughness, xx, "SHEEN_TEXTURE_ROUGHNESS") : xx.SHEEN_TEXTURE_ROUGHNESS = !1)) : (xx.SHEEN = !1, xx.SHEEN_TEXTURE = !1, xx.SHEEN_TEXTURE_ROUGHNESS = !1, xx.SHEEN_LINKWITHALBEDO = !1, xx.SHEEN_ROUGHNESS = !1, xx.SHEEN_ALBEDOSCALING = !1, xx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, xx.SHEEN_GAMMATEXTURE = !1, xx.SHEEN_TEXTUREDIRECTUV = 0, xx.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(xx, Hx, Ox, rx) {
          if (!this._isEnabled) return;
          const Kx = rx.materialDefines,
            hx = this._material.isFrozen;
          xx.useUbo && hx && xx.isSync || ((this._texture || this._textureRoughness) && Cx.b.SheenTextureEnabled && (xx.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, yx.x)(this._texture, xx, "sheen"), this._textureRoughness && !Kx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, yx.x)(this._textureRoughness, xx, "sheenRoughness")), xx.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && xx.updateFloat("vSheenRoughness", this._roughness)), Hx.texturesEnabled && (this._texture && Cx.b.SheenTextureEnabled && xx.setTexture("sheenSampler", this._texture), this._textureRoughness && !Kx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Cx.b.SheenTextureEnabled && xx.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(xx) {
          return this._texture === xx || this._textureRoughness === xx
        }
        getActiveTextures(xx) {
          this._texture && xx.push(this._texture), this._textureRoughness && xx.push(this._textureRoughness)
        }
        getAnimatables(xx) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && xx.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && xx.push(this._textureRoughness)
        }
        dispose(xx) {
          xx && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(xx, Hx, Ox) {
          return xx.SHEEN && Hx.addFallback(Ox++, "SHEEN"), Ox
        }
        getSamplers(xx) {
          xx.push("sheenSampler", "sheenRoughnessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vSheenColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSheenRoughness",
              size: 1,
              type: "float"
            }, {
              name: "vSheenInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "sheenMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "sheenRoughnessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, Kx = new WeakMap, hx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ax[Symbol.metadata] ?? null) : void 0;
        tx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Sx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Dx = [(0, ux.L)()], ox = [(0, ux.p)()], ix = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Xx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], jx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], (0, Fx.h)(xx, null, tx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Hx
        }, fx, Tx), (0, Fx.h)(xx, null, Sx, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: xx => "linkSheenWithAlbedo" in xx,
            get: xx => xx.linkSheenWithAlbedo,
            set: (xx, Hx) => {
              xx.linkSheenWithAlbedo = Hx
            }
          },
          metadata: Hx
        }, ax, Px), (0, Fx.h)(xx, null, ix, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, Hx) => {
              xx.texture = Hx
            }
          },
          metadata: Hx
        }, Gx, bx), (0, Fx.h)(xx, null, Xx, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMainTexture" in xx,
            get: xx => xx.useRoughnessFromMainTexture,
            set: (xx, Hx) => {
              xx.useRoughnessFromMainTexture = Hx
            }
          },
          metadata: Hx
        }, Mx, Qx), (0, Fx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, Hx) => {
              xx.roughness = Hx
            }
          },
          metadata: Hx
        }, mx, sx), (0, Fx.h)(xx, null, jx, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRoughness" in xx,
            get: xx => xx.textureRoughness,
            set: (xx, Hx) => {
              xx.textureRoughness = Hx
            }
          },
          metadata: Hx
        }, nx, lx), (0, Fx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoScaling" in xx,
            get: xx => xx.albedoScaling,
            set: (xx, Hx) => {
              xx.albedoScaling = Hx
            }
          },
          metadata: Hx
        }, ex, px), (0, Fx.h)(null, null, Dx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, Hx) => {
              xx.intensity = Hx
            }
          },
          metadata: Hx
        }, zx, Wx), (0, Fx.h)(null, null, ox, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: xx => "color" in xx,
            get: xx => xx.color,
            set: (xx, Hx) => {
              xx.color = Hx
            }
          },
          metadata: Hx
        }, Yx, dx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx
    })();
    class JH extends Rx.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let tH = (() => {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx;
      let Ax, fx, Tx, ax, Px, zx, Wx, Yx, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, Ex, Rx, qx, Lx, Vx, Bx, Zx, gx, kx, vx, xH, HH, OH = Ux.c,
        rH = [],
        KH = [],
        hH = [],
        cH = [],
        tH = [],
        SH = [],
        DH = [],
        oH = [],
        iH = [],
        XH = [],
        IH = [],
        jH = [],
        NH = [],
        AH = [],
        fH = [],
        TH = [],
        aH = [],
        PH = [],
        zH = [],
        WH = [],
        YH = [],
        FH = [],
        uH = [],
        dH = [],
        GH = [],
        bH = [],
        MH = [],
        QH = [],
        mH = [],
        sH = [],
        nH = [],
        lH = [],
        eH = [],
        pH = [],
        EH = [],
        RH = [],
        UH = [],
        qH = [],
        LH = [],
        VH = [],
        wH = [],
        BH = [],
        ZH = [],
        gH = [],
        CH = [],
        kH = [],
        yH = [],
        vH = [],
        xO = [],
        HO = [],
        OO = [],
        rO = [],
        KO = [],
        hO = [],
        cO = [],
        JO = [],
        tO = [],
        SO = [],
        DO = [],
        oO = [];
      return xx = class extends OH {
        get isRefractionEnabled() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set isRefractionEnabled(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get isTranslucencyEnabled() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set isTranslucencyEnabled(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get isDispersionEnabled() {
          return (0, Fx.d)(this, rx, "f")
        }
        set isDispersionEnabled(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        get isScatteringEnabled() {
          return (0, Fx.d)(this, Kx, "f")
        }
        set isScatteringEnabled(xx) {
          (0, Fx.e)(this, Kx, xx, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(xx) {
          this._scene.enableSubSurfaceForPrePass() && xx && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(xx))
        }
        get useAlbedoToTintRefraction() {
          return (0, Fx.d)(this, hx, "f")
        }
        set useAlbedoToTintRefraction(xx) {
          (0, Fx.e)(this, hx, xx, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, Fx.d)(this, cx, "f")
        }
        set useAlbedoToTintTranslucency(xx) {
          (0, Fx.e)(this, cx, xx, "f")
        }
        get thicknessTexture() {
          return (0, Fx.d)(this, Jx, "f")
        }
        set thicknessTexture(xx) {
          (0, Fx.e)(this, Jx, xx, "f")
        }
        get refractionTexture() {
          return (0, Fx.d)(this, tx, "f")
        }
        set refractionTexture(xx) {
          (0, Fx.e)(this, tx, xx, "f")
        }
        get indexOfRefraction() {
          return (0, Fx.d)(this, Sx, "f")
        }
        set indexOfRefraction(xx) {
          (0, Fx.e)(this, Sx, xx, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(xx) {
          const Hx = xx >= 1 ? xx : -1;
          this._volumeIndexOfRefraction !== Hx && (this._volumeIndexOfRefraction = Hx, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, Fx.d)(this, Dx, "f")
        }
        set invertRefractionY(xx) {
          (0, Fx.e)(this, Dx, xx, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, Fx.d)(this, ox, "f")
        }
        set linkRefractionWithTransparency(xx) {
          (0, Fx.e)(this, ox, xx, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, Fx.d)(this, ix, "f")
        }
        set useMaskFromThicknessTexture(xx) {
          (0, Fx.e)(this, ix, xx, "f")
        }
        get refractionIntensityTexture() {
          return (0, Fx.d)(this, Xx, "f")
        }
        set refractionIntensityTexture(xx) {
          (0, Fx.e)(this, Xx, xx, "f")
        }
        get translucencyIntensityTexture() {
          return (0, Fx.d)(this, Ix, "f")
        }
        set translucencyIntensityTexture(xx) {
          (0, Fx.e)(this, Ix, xx, "f")
        }
        get translucencyColorTexture() {
          return (0, Fx.d)(this, jx, "f")
        }
        set translucencyColorTexture(xx) {
          (0, Fx.e)(this, jx, xx, "f")
        }
        get useGltfStyleTextures() {
          return (0, Fx.d)(this, Nx, "f")
        }
        set useGltfStyleTextures(xx) {
          (0, Fx.e)(this, Nx, xx, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(xx) {
          this.legacyTranslucency = xx
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markScenePrePassDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty(), this._internalMarkScenePrePassDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Ax) {
          let fx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ax, "PBRSubSurface", 130, new JH, fx), this._isRefractionEnabled = !1, Hx.set(this, (0, Fx.k)(this, rH, !1)), this._isTranslucencyEnabled = ((0, Fx.k)(this, KH), !1), Ox.set(this, (0, Fx.k)(this, hH, !1)), this._isDispersionEnabled = ((0, Fx.k)(this, cH), !1), rx.set(this, (0, Fx.k)(this, tH, !1)), this._isScatteringEnabled = ((0, Fx.k)(this, SH), !1), Kx.set(this, (0, Fx.k)(this, DH, !1)), this._scatteringDiffusionProfileIndex = ((0, Fx.k)(this, oH), (0, Fx.k)(this, iH, 0)), this.refractionIntensity = ((0, Fx.k)(this, XH), (0, Fx.k)(this, IH, 1)), this.translucencyIntensity = ((0, Fx.k)(this, jH), (0, Fx.k)(this, NH, 1)), this._useAlbedoToTintRefraction = ((0, Fx.k)(this, AH), !1), hx.set(this, (0, Fx.k)(this, fH, !1)), this._useAlbedoToTintTranslucency = ((0, Fx.k)(this, TH), !1), cx.set(this, (0, Fx.k)(this, aH, !1)), this._thicknessTexture = ((0, Fx.k)(this, PH), null), Jx.set(this, (0, Fx.k)(this, zH, null)), this._refractionTexture = ((0, Fx.k)(this, WH), null), tx.set(this, (0, Fx.k)(this, YH, null)), this._indexOfRefraction = ((0, Fx.k)(this, FH), 1.5), Sx.set(this, (0, Fx.k)(this, uH, 1.5)), this._volumeIndexOfRefraction = ((0, Fx.k)(this, dH), (0, Fx.k)(this, GH, -1)), this._invertRefractionY = ((0, Fx.k)(this, bH), !1), Dx.set(this, (0, Fx.k)(this, MH, !1)), this._linkRefractionWithTransparency = ((0, Fx.k)(this, QH), !1), ox.set(this, (0, Fx.k)(this, mH, !1)), this.minimumThickness = ((0, Fx.k)(this, sH), (0, Fx.k)(this, nH, 0)), this.maximumThickness = ((0, Fx.k)(this, lH), (0, Fx.k)(this, eH, 1)), this.useThicknessAsDepth = ((0, Fx.k)(this, pH), (0, Fx.k)(this, EH, !1)), this.tintColor = ((0, Fx.k)(this, RH), (0, Fx.k)(this, UH, wx.e.White())), this.tintColorAtDistance = ((0, Fx.k)(this, qH), (0, Fx.k)(this, LH, 1)), this.dispersion = ((0, Fx.k)(this, VH), (0, Fx.k)(this, wH, 0)), this.diffusionDistance = ((0, Fx.k)(this, BH), (0, Fx.k)(this, ZH, wx.e.White())), this._useMaskFromThicknessTexture = ((0, Fx.k)(this, gH), !1), ix.set(this, (0, Fx.k)(this, CH, !1)), this._refractionIntensityTexture = ((0, Fx.k)(this, kH), null), Xx.set(this, (0, Fx.k)(this, yH, null)), this._translucencyIntensityTexture = ((0, Fx.k)(this, vH), null), Ix.set(this, (0, Fx.k)(this, xO, null)), this.translucencyColor = ((0, Fx.k)(this, HO), (0, Fx.k)(this, OO, null)), this._translucencyColorTexture = ((0, Fx.k)(this, rO), null), jx.set(this, (0, Fx.k)(this, KO, null)), this._useGltfStyleTextures = ((0, Fx.k)(this, hO), !0), Nx.set(this, (0, Fx.k)(this, cO, !0)), this.applyAlbedoAfterSubSurface = ((0, Fx.k)(this, JO), (0, Fx.k)(this, tO, xx.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, Fx.k)(this, SO), (0, Fx.k)(this, DO, xx.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, Fx.k)(this, oO), this._scene = Ax.qL(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Ax._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Ax._dirtyCallbacks[32]
        }
        isReadyForSubMesh(xx, Hx) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (xx._areTexturesDirty && Hx.texturesEnabled) {
            if (this._thicknessTexture && Cx.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Cx.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Cx.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Cx.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const xx = this._getRefractionTexture(Hx);
            if (xx && Cx.b.RefractionTextureEnabled && !xx.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, Hx) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return xx.SUBSURFACE = !1, xx.SS_DISPERSION = !1, xx.SS_TRANSLUCENCY = !1, xx.SS_SCATTERING = !1, xx.SS_REFRACTION = !1, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_THICKNESSANDMASK_TEXTURE = !1, xx.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, xx.SS_HAS_THICKNESS = !1, xx.SS_REFRACTIONINTENSITY_TEXTURE = !1, xx.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, xx.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, xx.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, xx.SS_REFRACTIONMAP_3D = !1, xx.SS_REFRACTIONMAP_OPPOSITEZ = !1, xx.SS_LODINREFRACTIONALPHA = !1, xx.SS_GAMMAREFRACTION = !1, xx.SS_RGBDREFRACTION = !1, xx.SS_LINEARSPECULARREFRACTION = !1, xx.SS_LINKREFRACTIONTOTRANSPARENCY = !1, xx.SS_ALBEDOFORREFRACTIONTINT = !1, xx.SS_ALBEDOFORTRANSLUCENCYTINT = !1, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, xx.SS_USE_THICKNESS_AS_DEPTH = !1, xx.SS_USE_GLTF_TEXTURES = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, xx.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(xx.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (xx._areTexturesDirty) {
            if (xx.SUBSURFACE = !0, xx.SS_DISPERSION = this._isDispersionEnabled, xx.SS_TRANSLUCENCY = this._isTranslucencyEnabled, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, xx.SS_SCATTERING = this._isScatteringEnabled, xx.SS_THICKNESSANDMASK_TEXTURE = !1, xx.SS_REFRACTIONINTENSITY_TEXTURE = !1, xx.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, xx.SS_HAS_THICKNESS = !1, xx.SS_USE_GLTF_TEXTURES = !1, xx.SS_REFRACTION = !1, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_REFRACTIONMAP_3D = !1, xx.SS_GAMMAREFRACTION = !1, xx.SS_RGBDREFRACTION = !1, xx.SS_LINEARSPECULARREFRACTION = !1, xx.SS_REFRACTIONMAP_OPPOSITEZ = !1, xx.SS_LODINREFRACTIONALPHA = !1, xx.SS_LINKREFRACTIONTOTRANSPARENCY = !1, xx.SS_ALBEDOFORREFRACTIONTINT = !1, xx.SS_ALBEDOFORTRANSLUCENCYTINT = !1, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, xx.SS_USE_THICKNESS_AS_DEPTH = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, xx.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, xx._areTexturesDirty && Hx.texturesEnabled && (this._thicknessTexture && Cx.b.ThicknessTextureEnabled && (0, yx.db)(this._thicknessTexture, xx, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Cx.b.RefractionIntensityTextureEnabled && (0, yx.db)(this._refractionIntensityTexture, xx, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Cx.b.TranslucencyIntensityTextureEnabled && (0, yx.db)(this._translucencyIntensityTexture, xx, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Cx.b.TranslucencyColorTextureEnabled && ((0, yx.db)(this._translucencyColorTexture, xx, "SS_TRANSLUCENCYCOLOR_TEXTURE"), xx.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), xx.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, xx.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Hx.texturesEnabled) {
              const Ox = this._getRefractionTexture(Hx);
              Ox && Cx.b.RefractionTextureEnabled && (xx.SS_REFRACTION = !0, xx.SS_REFRACTIONMAP_3D = Ox.isCube, xx.SS_GAMMAREFRACTION = Ox.gammaSpace, xx.SS_RGBDREFRACTION = Ox.isRGBD, xx.SS_LINEARSPECULARREFRACTION = Ox.linearSpecularLOD, xx.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && Ox.isCube ? !Ox.invertZ : Ox.invertZ, xx.SS_LODINREFRACTIONALPHA = Ox.lodLevelInAlpha, xx.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, xx.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = Ox.isCube && Ox.boundingBoxSize, xx.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (xx.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(xx, Hx, Ox, rx) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) xx.updateFloat2("vThicknessParam", 0, 0);
            else {
              rx.getRenderingMesh().getWorldMatrix().decompose(px.j.hj[0]);
              const Hx = Math.max(Math.abs(px.j.hj[0].x), Math.abs(px.j.hj[0].y), Math.abs(px.j.hj[0].z));
              xx.updateFloat2("vThicknessParam", this.minimumThickness * Hx, (this.maximumThickness - this.minimumThickness) * Hx)
            }
        }
        bindForSubMesh(xx, Hx, Ox, rx) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Kx = rx.materialDefines,
            hx = this._material.isFrozen,
            cx = this._material.realTimeFiltering,
            Jx = Kx.LODBASEDMICROSFURACE,
            tx = this._getRefractionTexture(Hx);
          if (!xx.useUbo || !hx || !xx.isSync) {
            if (this._thicknessTexture && Cx.b.ThicknessTextureEnabled && (xx.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, yx.x)(this._thicknessTexture, xx, "thickness")), this._refractionIntensityTexture && Cx.b.RefractionIntensityTextureEnabled && Kx.SS_REFRACTIONINTENSITY_TEXTURE && (xx.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, yx.x)(this._refractionIntensityTexture, xx, "refractionIntensity")), this._translucencyColorTexture && Cx.b.TranslucencyColorTextureEnabled && Kx.SS_TRANSLUCENCYCOLOR_TEXTURE && (xx.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, yx.x)(this._translucencyColorTexture, xx, "translucencyColor")), this._translucencyIntensityTexture && Cx.b.TranslucencyIntensityTextureEnabled && Kx.SS_TRANSLUCENCYINTENSITY_TEXTURE && (xx.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, yx.x)(this._translucencyIntensityTexture, xx, "translucencyIntensity")), tx && Cx.b.RefractionTextureEnabled) {
              xx.MHx("refractionMatrix", tx.getRefractionTextureMatrix());
              let Hx = 1;
              tx.isCube || tx.depth && (Hx = tx.depth);
              const Ox = tx.getSize().width,
                rx = this.volumeIndexOfRefraction;
              if (xx.updateFloat4("vRefractionInfos", tx.level, 1 / rx, Hx, this._invertRefractionY ? -1 : 1), xx.updateFloat4("vRefractionMicrosurfaceInfos", Ox, tx.lodGenerationScale, tx.lodGenerationOffset, 1 / this.indexOfRefraction), cx && xx.updateFloat2("vRefractionFilteringInfo", Ox, Math.log2(Ox)), tx.boundingBoxSize) {
                const Hx = tx;
                xx.updateVector3("vRefractionPosition", Hx.boundingBoxPosition), xx.updateVector3("vRefractionSize", Hx.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && xx.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), xx.updateColor3("vDiffusionDistance", this.diffusionDistance), xx.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), xx.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), xx.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), xx.updateFloat("dispersion", this.dispersion)
          }
          Hx.texturesEnabled && (this._thicknessTexture && Cx.b.ThicknessTextureEnabled && xx.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Cx.b.RefractionIntensityTextureEnabled && Kx.SS_REFRACTIONINTENSITY_TEXTURE && xx.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Cx.b.TranslucencyIntensityTextureEnabled && Kx.SS_TRANSLUCENCYINTENSITY_TEXTURE && xx.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Cx.b.TranslucencyColorTextureEnabled && Kx.SS_TRANSLUCENCYCOLOR_TEXTURE && xx.setTexture("translucencyColorSampler", this._translucencyColorTexture), tx && Cx.b.RefractionTextureEnabled && (Jx ? xx.setTexture("refractionSampler", tx) : (xx.setTexture("refractionSampler", tx._lodTextureMid || tx), xx.setTexture("refractionSamplerLow", tx._lodTextureLow || tx), xx.setTexture("refractionSamplerHigh", tx._lodTextureHigh || tx))))
        }
        _getRefractionTexture(xx) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? xx.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(xx) {
          Cx.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && xx.push(this._refractionTexture)
        }
        hasTexture(xx) {
          return this._thicknessTexture === xx || (this._refractionTexture === xx || (this._refractionIntensityTexture === xx || (this._translucencyIntensityTexture === xx || this._translucencyColorTexture === xx)))
        }
        hasRenderTargetTextures() {
          return !!(Cx.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(xx) {
          this._thicknessTexture && xx.push(this._thicknessTexture), this._refractionTexture && xx.push(this._refractionTexture), this._refractionIntensityTexture && xx.push(this._refractionIntensityTexture), this._translucencyColorTexture && xx.push(this._translucencyColorTexture), this._translucencyIntensityTexture && xx.push(this._translucencyIntensityTexture)
        }
        getAnimatables(xx) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && xx.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && xx.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && xx.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && xx.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && xx.push(this._translucencyIntensityTexture)
        }
        dispose(xx) {
          xx && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(xx, Hx, Ox) {
          return xx.SS_SCATTERING && Hx.addFallback(Ox++, "SS_SCATTERING"), xx.SS_TRANSLUCENCY && Hx.addFallback(Ox++, "SS_TRANSLUCENCY"), Ox
        }
        getSamplers(xx) {
          xx.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vRefractionMicrosurfaceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "vRefractionFilteringInfo",
              size: 2,
              type: "vec2"
            }, {
              name: "vTranslucencyIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "refractionMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "thicknessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "refractionIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "translucencyIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessParam",
              size: 2,
              type: "vec2"
            }, {
              name: "vDiffusionDistance",
              size: 3,
              type: "vec3"
            }, {
              name: "vTintColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSubSurfaceIntensity",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionPosition",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionSize",
              size: 3,
              type: "vec3"
            }, {
              name: "scatteringDiffusionProfile",
              size: 1,
              type: "float"
            }, {
              name: "dispersion",
              size: 1,
              type: "float"
            }, {
              name: "vTranslucencyColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vTranslucencyColorInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "translucencyColorMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, Kx = new WeakMap, hx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, tx = new WeakMap, Sx = new WeakMap, Dx = new WeakMap, ox = new WeakMap, ix = new WeakMap, Xx = new WeakMap, Ix = new WeakMap, jx = new WeakMap, Nx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(OH[Symbol.metadata] ?? null) : void 0;
        Ax = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], fx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Tx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], ax = [(0, ux.L)(), (0, ux.g)("_markScenePrePassDirty")], Px = [(0, ux.L)()], zx = [(0, ux.L)()], Wx = [(0, ux.L)()], Yx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], dx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Gx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], bx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Mx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Qx = [(0, ux.L)()], mx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], sx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], nx = [(0, ux.L)()], lx = [(0, ux.L)()], ex = [(0, ux.L)()], Ex = [(0, ux.p)()], Rx = [(0, ux.L)()], qx = [(0, ux.L)()], Lx = [(0, ux.p)()], Vx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Bx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], Zx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], gx = [(0, ux.p)()], kx = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], vx = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], xH = [(0, ux.L)()], HH = [(0, ux.L)()], (0, Fx.h)(xx, null, Ax, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isRefractionEnabled" in xx,
            get: xx => xx.isRefractionEnabled,
            set: (xx, Hx) => {
              xx.isRefractionEnabled = Hx
            }
          },
          metadata: Hx
        }, rH, KH), (0, Fx.h)(xx, null, fx, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isTranslucencyEnabled" in xx,
            get: xx => xx.isTranslucencyEnabled,
            set: (xx, Hx) => {
              xx.isTranslucencyEnabled = Hx
            }
          },
          metadata: Hx
        }, hH, cH), (0, Fx.h)(xx, null, Tx, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isDispersionEnabled" in xx,
            get: xx => xx.isDispersionEnabled,
            set: (xx, Hx) => {
              xx.isDispersionEnabled = Hx
            }
          },
          metadata: Hx
        }, tH, SH), (0, Fx.h)(xx, null, ax, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isScatteringEnabled" in xx,
            get: xx => xx.isScatteringEnabled,
            set: (xx, Hx) => {
              xx.isScatteringEnabled = Hx
            }
          },
          metadata: Hx
        }, DH, oH), (0, Fx.h)(xx, null, Yx, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlbedoToTintRefraction" in xx,
            get: xx => xx.useAlbedoToTintRefraction,
            set: (xx, Hx) => {
              xx.useAlbedoToTintRefraction = Hx
            }
          },
          metadata: Hx
        }, fH, TH), (0, Fx.h)(xx, null, dx, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlbedoToTintTranslucency" in xx,
            get: xx => xx.useAlbedoToTintTranslucency,
            set: (xx, Hx) => {
              xx.useAlbedoToTintTranslucency = Hx
            }
          },
          metadata: Hx
        }, aH, PH), (0, Fx.h)(xx, null, Gx, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "thicknessTexture" in xx,
            get: xx => xx.thicknessTexture,
            set: (xx, Hx) => {
              xx.thicknessTexture = Hx
            }
          },
          metadata: Hx
        }, zH, WH), (0, Fx.h)(xx, null, bx, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionTexture" in xx,
            get: xx => xx.refractionTexture,
            set: (xx, Hx) => {
              xx.refractionTexture = Hx
            }
          },
          metadata: Hx
        }, YH, FH), (0, Fx.h)(xx, null, Mx, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, Hx) => {
              xx.indexOfRefraction = Hx
            }
          },
          metadata: Hx
        }, uH, dH), (0, Fx.h)(xx, null, mx, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertRefractionY" in xx,
            get: xx => xx.invertRefractionY,
            set: (xx, Hx) => {
              xx.invertRefractionY = Hx
            }
          },
          metadata: Hx
        }, MH, QH), (0, Fx.h)(xx, null, sx, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: xx => "linkRefractionWithTransparency" in xx,
            get: xx => xx.linkRefractionWithTransparency,
            set: (xx, Hx) => {
              xx.linkRefractionWithTransparency = Hx
            }
          },
          metadata: Hx
        }, mH, sH), (0, Fx.h)(xx, null, Vx, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMaskFromThicknessTexture" in xx,
            get: xx => xx.useMaskFromThicknessTexture,
            set: (xx, Hx) => {
              xx.useMaskFromThicknessTexture = Hx
            }
          },
          metadata: Hx
        }, CH, kH), (0, Fx.h)(xx, null, Bx, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionIntensityTexture" in xx,
            get: xx => xx.refractionIntensityTexture,
            set: (xx, Hx) => {
              xx.refractionIntensityTexture = Hx
            }
          },
          metadata: Hx
        }, yH, vH), (0, Fx.h)(xx, null, Zx, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyIntensityTexture" in xx,
            get: xx => xx.translucencyIntensityTexture,
            set: (xx, Hx) => {
              xx.translucencyIntensityTexture = Hx
            }
          },
          metadata: Hx
        }, xO, HO), (0, Fx.h)(xx, null, kx, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyColorTexture" in xx,
            get: xx => xx.translucencyColorTexture,
            set: (xx, Hx) => {
              xx.translucencyColorTexture = Hx
            }
          },
          metadata: Hx
        }, KO, hO), (0, Fx.h)(xx, null, vx, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: xx => "useGltfStyleTextures" in xx,
            get: xx => xx.useGltfStyleTextures,
            set: (xx, Hx) => {
              xx.useGltfStyleTextures = Hx
            }
          },
          metadata: Hx
        }, cO, JO), (0, Fx.h)(null, null, Px, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: xx => "_scatteringDiffusionProfileIndex" in xx,
            get: xx => xx._scatteringDiffusionProfileIndex,
            set: (xx, Hx) => {
              xx._scatteringDiffusionProfileIndex = Hx
            }
          },
          metadata: Hx
        }, iH, XH), (0, Fx.h)(null, null, zx, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionIntensity" in xx,
            get: xx => xx.refractionIntensity,
            set: (xx, Hx) => {
              xx.refractionIntensity = Hx
            }
          },
          metadata: Hx
        }, IH, jH), (0, Fx.h)(null, null, Wx, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyIntensity" in xx,
            get: xx => xx.translucencyIntensity,
            set: (xx, Hx) => {
              xx.translucencyIntensity = Hx
            }
          },
          metadata: Hx
        }, NH, AH), (0, Fx.h)(null, null, Qx, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "_volumeIndexOfRefraction" in xx,
            get: xx => xx._volumeIndexOfRefraction,
            set: (xx, Hx) => {
              xx._volumeIndexOfRefraction = Hx
            }
          },
          metadata: Hx
        }, GH, bH), (0, Fx.h)(null, null, nx, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "minimumThickness" in xx,
            get: xx => xx.minimumThickness,
            set: (xx, Hx) => {
              xx.minimumThickness = Hx
            }
          },
          metadata: Hx
        }, nH, lH), (0, Fx.h)(null, null, lx, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "maximumThickness" in xx,
            get: xx => xx.maximumThickness,
            set: (xx, Hx) => {
              xx.maximumThickness = Hx
            }
          },
          metadata: Hx
        }, eH, pH), (0, Fx.h)(null, null, ex, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: xx => "useThicknessAsDepth" in xx,
            get: xx => xx.useThicknessAsDepth,
            set: (xx, Hx) => {
              xx.useThicknessAsDepth = Hx
            }
          },
          metadata: Hx
        }, EH, RH), (0, Fx.h)(null, null, Ex, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColor" in xx,
            get: xx => xx.tintColor,
            set: (xx, Hx) => {
              xx.tintColor = Hx
            }
          },
          metadata: Hx
        }, UH, qH), (0, Fx.h)(null, null, Rx, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColorAtDistance" in xx,
            get: xx => xx.tintColorAtDistance,
            set: (xx, Hx) => {
              xx.tintColorAtDistance = Hx
            }
          },
          metadata: Hx
        }, LH, VH), (0, Fx.h)(null, null, qx, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: xx => "dispersion" in xx,
            get: xx => xx.dispersion,
            set: (xx, Hx) => {
              xx.dispersion = Hx
            }
          },
          metadata: Hx
        }, wH, BH), (0, Fx.h)(null, null, Lx, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffusionDistance" in xx,
            get: xx => xx.diffusionDistance,
            set: (xx, Hx) => {
              xx.diffusionDistance = Hx
            }
          },
          metadata: Hx
        }, ZH, gH), (0, Fx.h)(null, null, gx, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyColor" in xx,
            get: xx => xx.translucencyColor,
            set: (xx, Hx) => {
              xx.translucencyColor = Hx
            }
          },
          metadata: Hx
        }, OO, rO), (0, Fx.h)(null, null, xH, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: xx => "applyAlbedoAfterSubSurface" in xx,
            get: xx => xx.applyAlbedoAfterSubSurface,
            set: (xx, Hx) => {
              xx.applyAlbedoAfterSubSurface = Hx
            }
          },
          metadata: Hx
        }, tO, SO), (0, Fx.h)(null, null, HH, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: xx => "legacyTranslucency" in xx,
            get: xx => xx.legacyTranslucency,
            set: (xx, Hx) => {
              xx.legacyTranslucency = Hx
            }
          },
          metadata: Hx
        }, DO, oO), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, xx.DEFAULT_LEGACY_TRANSLUCENCY = !1, xx
    })();
    var SH = Ox(43101),
      DH = Ox(43085),
      oH = Ox(43113),
      iH = Ox(43117),
      XH = Ox(43124),
      IH = Ox(43127),
      jH = Ox(43135),
      NH = Ox(43144),
      AH = Ox(42595);
    const fH = {
      effect: null,
      subMesh: null
    };
    class TH extends((0, jH.c)((0, IH.e)(Rx.b))) {}
    class aH extends((0, Bx.d)(TH)) {
      constructor(xx) {
        super(xx), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class PH extends((0, NH.b)(gx.d)) {}
    let zH = (() => {
      var xx, Hx;
      let rx, Kx = PH,
        cx = [],
        Jx = [];
      return xx = class extends Kx {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(xx) {
          this._realTimeFiltering = xx, this.prx(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(xx) {
          this._realTimeFilteringQuality = xx, this.prx(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set debugMode(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        constructor(Ox, rx) {
          super(Ox, rx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new px.o(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = wx.e.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new wx.e(0, 0, 0), this._albedoColor = new wx.e(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new wx.e(1, 1, 1), this._reflectionColor = new wx.e(1, 1, 1), this._emissiveColor = new wx.e(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = xx.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Gx.i(16), this._globalAmbientColor = new wx.e(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Hx.set(this, (0, Fx.k)(this, cx, 0)), this.debugLimit = ((0, Fx.k)(this, Jx), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Lx(this), this.clearCoat = new xH(this), this.iridescence = new OH(this), this.anisotropy = new KH(this), this.sheen = new cH(this), this.subSurface = new tH(this), this.detailMap = new SH.e(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Cx.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = sx(this.qL()), this.prePassConfiguration = new Vx.c
        }
        get hasRenderTargetTextures() {
          return !!(Cx.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === xx.PBRMATERIAL_OPAQUE || this._transparencyMode === xx.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === xx.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== xx.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(xx, Hx, Ox) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const rx = Hx._drawWrapper;
          if (rx.effect && this.isFrozen && rx._wasPreviouslyReady && rx._wasPreviouslyUsingInstances === Ox) return !0;
          Hx.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Hx.materialDefines = new aH(this._eventInfo.defineNames));
          const Kx = Hx.materialDefines;
          if (this._isReadyForSubMesh(Hx)) return !0;
          const hx = this.qL(),
            cx = hx.rj();
          if (Kx._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, hx.texturesEnabled)) {
            if (this._albedoTexture && Cx.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Cx.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Cx.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Cx.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Cx.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const xx = this._getReflectionTexture();
            if (xx && Cx.b.ReflectionTextureEnabled) {
              if (!xx.isReadyOrNotBlocking()) return !1;
              if (xx.irradianceTexture) {
                if (!xx.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!xx.sphericalPolynomial && xx.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Cx.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Cx.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Cx.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (cx.getCaps().standardDerivatives && this._bumpTexture && Cx.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Cx.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Kx, this._eventInfo.subMesh = Hx, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Kx._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Kx.AREALIGHTUSED || Kx.CLUSTLIGHT_BATCH)
            for (let ox = 0; ox < xx.lightSources.length; ox++)
              if (!xx.lightSources[ox]._isReady()) return !1;
          if (cx.getCaps().standardDerivatives || xx.isVerticesDataPresent(Ex.k.NormalKind) || (xx.createNormals(!0), dx.d.Warn("PBRMaterial: Normals have been created for the mesh: " + xx.name)), !(0, yx.c)(hx, xx, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Jx = Hx.effect,
            tx = Kx._areLightsDisposed,
            Sx = this._prepareEffect(xx, Hx.getRenderingMesh(), Kx, this.onCompiled, this.onError, Ox, null);
          let Dx = !1;
          if (Sx)
            if (this._onEffectCreatedObservable && (fH.effect = Sx, fH.subMesh = Hx, this._onEffectCreatedObservable.notifyObservers(fH)), this.allowShaderHotSwapping && Jx && !Sx.isReady()) {
              if (Kx.markAsUnprocessed(), Dx = this.isFrozen, tx) return Kx._areLightsDisposed = !0, !1
            } else hx.resetCachedMaterial(), Hx.setEffect(Sx, Kx, this._materialContext);
          return !(!Hx.effect || !Hx.effect.isReady()) && (Kx._renderId = hx.getRenderId(), rx._wasPreviouslyReady = !Dx, rx._wasPreviouslyUsingInstances = !!Ox, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Hx, Ox, rx) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Hx, Ox, rx, cx, Jx), !rx.isDirty) return null;
          rx.markAsProcessed();
          const tx = this.qL().rj(),
            Sx = new kx.b;
          let Dx = 0;
          rx.USESPHERICALINVERTEX && Sx.addFallback(Dx++, "USESPHERICALINVERTEX"), rx.FOG && Sx.addFallback(Dx, "FOG"), rx.SPECULARAA && Sx.addFallback(Dx, "SPECULARAA"), rx.POINTSIZE && Sx.addFallback(Dx, "POINTSIZE"), rx.LOGARITHMICDEPTH && Sx.addFallback(Dx, "LOGARITHMICDEPTH"), rx.PARALLAX && Sx.addFallback(Dx, "PARALLAX"), rx.PARALLAX_RHS && Sx.addFallback(Dx, "PARALLAX_RHS"), rx.PARALLAXOCCLUSION && Sx.addFallback(Dx++, "PARALLAXOCCLUSION"), rx.ENVIRONMENTBRDF && Sx.addFallback(Dx++, "ENVIRONMENTBRDF"), rx.TANGENT && Sx.addFallback(Dx++, "TANGENT"), rx.BUMP && Sx.addFallback(Dx++, "BUMP"), Dx = (0, yx.B)(rx, Sx, this._maxSimultaneousLights, Dx), rx.SPECULARTERM && Sx.addFallback(Dx++, "SPECULARTERM"), rx.USESPHERICALFROMREFLECTIONMAP && Sx.addFallback(Dx++, "USESPHERICALFROMREFLECTIONMAP"), rx.USEIRRADIANCEMAP && Sx.addFallback(Dx++, "USEIRRADIANCEMAP"), rx.LIGHTMAP && Sx.addFallback(Dx++, "LIGHTMAP"), rx.NORMAL && Sx.addFallback(Dx++, "NORMAL"), rx.AMBIENT && Sx.addFallback(Dx++, "AMBIENT"), rx.EMISSIVE && Sx.addFallback(Dx++, "EMISSIVE"), rx.VERTEXCOLOR && Sx.addFallback(Dx++, "VERTEXCOLOR"), rx.MORPHTARGETS && Sx.addFallback(Dx++, "MORPHTARGETS"), rx.MULTIVIEW && Sx.addFallback(0, "MULTIVIEW");
          const ox = [Ex.k.PositionKind];
          rx.NORMAL && ox.push(Ex.k.NormalKind), rx.TANGENT && ox.push(Ex.k.TangentKind);
          for (let xx = 1; xx <= 6; ++xx) rx["UV" + xx] && ox.push(`uv${1===xx?"":xx}`);
          rx.VERTEXCOLOR && ox.push(Ex.k.ColorKind), (0, yx.I)(ox, Hx, rx, Sx), (0, yx.J)(ox, rx), (0, yx.N)(ox, Hx, rx), (0, yx.F)(ox, Hx, rx);
          let ix = "pbr";
          const Xx = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Ix = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, yx.tb)(Xx, Ix, !0);
          const jx = ["Material", "Scene", "Mesh"],
            Nx = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: rx.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = Sx, this._eventInfo.fallbackRank = Dx, this._eventInfo.defines = rx, this._eventInfo.uniforms = Xx, this._eventInfo.attributes = ox, this._eventInfo.samplers = Ix, this._eventInfo.uniformBuffersNames = jx, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Hx, this._eventInfo.indexParameters = Nx, this._callbackPluginEventGeneric(128, this._eventInfo), XH.c.AddUniformsAndSamplers(Xx, Ix), Vx.c.AddUniforms(Xx), Vx.c.AddSamplers(Ix), (0, DH.e)(Xx), this._useVertexPulling) {
            const xx = Ox?.geometry;
            xx && (this._vertexPullingMetadata = (0, oH.f)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, Hx) => {
              Xx.push(`vp_${Hx}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Zx.c && (Zx.c.PrepareUniforms(Xx, rx), Zx.c.PrepareSamplers(Ix, rx)), (0, yx.wb)({
            uniformsNames: Xx,
            uniformBuffersNames: jx,
            samplers: Ix,
            defines: rx,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Ax = {};
          this.customShaderNameResolve && (ix = this.customShaderNameResolve(ix, Xx, jx, Ix, rx, ox, Ax));
          const fx = rx.toString(),
            Tx = tx.createEffect(ix, {
              attributes: ox,
              uniformsNames: Xx,
              uniformBuffersNames: jx,
              samplers: Ix,
              defines: fx,
              fallbacks: Sx,
              onCompiled: Kx,
              onError: hx,
              indexParameters: Nx,
              processFinalCode: Ax.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: rx.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, tx);
          return this._eventInfo.customCode = void 0, Tx
        }
        _prepareDefines(Hx, Ox, rx) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const cx = Ox.hasThinInstances,
            Jx = this.qL(),
            tx = Jx.rj();
          (0, yx.bb)(Jx, Hx, rx, !0, this._maxSimultaneousLights, this._disableLighting), rx._needNormals = !0, (0, yx.ib)(Jx, rx);
          const Sx = this.needAlphaBlendingForMesh(Hx) && this.qL().useOrderIndependentTransparency;
          if ((0, yx.ob)(Jx, rx, this.canRenderToMRT && !Sx), (0, yx.lb)(Jx, rx, Sx), XH.c.PrepareDefines(tx.currentRenderPassId, Hx, rx), rx.METALLICWORKFLOW = this.isMetallicWorkflow(), rx._areTexturesDirty) {
            rx._needUVs = !1;
            for (let xx = 1; xx <= 6; ++xx) rx["MAINUV" + xx] = !1;
            if (Jx.texturesEnabled) {
              rx.ALBEDODIRECTUV = 0, rx.BASE_WEIGHTDIRECTUV = 0, rx.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, rx.AMBIENTDIRECTUV = 0, rx.OPACITYDIRECTUV = 0, rx.EMISSIVEDIRECTUV = 0, rx.REFLECTIVITYDIRECTUV = 0, rx.MICROSURFACEMAPDIRECTUV = 0, rx.METALLIC_REFLECTANCEDIRECTUV = 0, rx.REFLECTANCEDIRECTUV = 0, rx.BUMPDIRECTUV = 0, rx.LIGHTMAPDIRECTUV = 0, tx.getCaps().textureLOD && (rx.LODBASEDMICROSFURACE = !0), this._albedoTexture && Cx.b.DiffuseTextureEnabled ? ((0, yx.db)(this._albedoTexture, rx, "ALBEDO"), rx.GAMMAALBEDO = this._albedoTexture.gammaSpace) : rx.ALBEDO = !1, this._baseWeightTexture && Cx.b.BaseWeightTextureEnabled ? (0, yx.db)(this._baseWeightTexture, rx, "BASE_WEIGHT") : rx.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Cx.b.BaseDiffuseRoughnessTextureEnabled ? (0, yx.db)(this._baseDiffuseRoughnessTexture, rx, "BASE_DIFFUSE_ROUGHNESS") : rx.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Cx.b.AmbientTextureEnabled ? ((0, yx.db)(this._ambientTexture, rx, "AMBIENT"), rx.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : rx.AMBIENT = !1, this._opacityTexture && Cx.b.OpacityTextureEnabled ? ((0, yx.db)(this._opacityTexture, rx, "OPACITY"), rx.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : rx.OPACITY = !1;
              const xx = this._getReflectionTexture(),
                Hx = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || tx.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, yx.Z)(Jx, xx, rx, this.realTimeFiltering, this.realTimeFilteringQuality, !Hx), this._lightmapTexture && Cx.b.LightmapTextureEnabled ? ((0, yx.db)(this._lightmapTexture, rx, "LIGHTMAP"), rx.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, rx.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, rx.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : rx.LIGHTMAP = !1, this._emissiveTexture && Cx.b.EmissiveTextureEnabled ? ((0, yx.db)(this._emissiveTexture, rx, "EMISSIVE"), rx.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : rx.EMISSIVE = !1, Cx.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, yx.db)(this._metallicTexture, rx, "REFLECTIVITY"), rx.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, rx.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, rx.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, rx.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, rx.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, yx.db)(this._reflectivityTexture, rx, "REFLECTIVITY"), rx.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, rx.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, rx.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : rx.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (rx.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, yx.db)(this._metallicReflectanceTexture, rx, "METALLIC_REFLECTANCE"), rx.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : rx.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, yx.db)(this._reflectanceTexture, rx, "REFLECTANCE"), rx.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : rx.REFLECTANCE = !1) : (rx.METALLIC_REFLECTANCE = !1, rx.REFLECTANCE = !1), this._microSurfaceTexture ? (0, yx.db)(this._microSurfaceTexture, rx, "MICROSURFACEMAP") : rx.MICROSURFACEMAP = !1) : (rx.REFLECTIVITY = !1, rx.MICROSURFACEMAP = !1), tx.getCaps().standardDerivatives && this._bumpTexture && Cx.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, yx.db)(this._bumpTexture, rx, "BUMP"), this._useParallax && this._albedoTexture && Cx.b.DiffuseTextureEnabled ? (rx.PARALLAX = !0, rx.PARALLAX_RHS = Jx.useRightHandedSystem, rx.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : rx.PARALLAX = !1, rx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (rx.BUMP = !1, rx.PARALLAX = !1, rx.PARALLAX_RHS = !1, rx.PARALLAXOCCLUSION = !1, rx.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Cx.b.ReflectionTextureEnabled ? (rx.ENVIRONMENTBRDF = !0, rx.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (rx.ENVIRONMENTBRDF = !1, rx.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? rx.ALPHAFROMALBEDO = !0 : rx.ALPHAFROMALBEDO = !1
            }
            rx.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === xx.LIGHTFALLOFF_STANDARD ? (rx.USEPHYSICALLIGHTFALLOFF = !1, rx.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === xx.LIGHTFALLOFF_GLTF ? (rx.USEPHYSICALLIGHTFALLOFF = !1, rx.USEGLTFLIGHTFALLOFF = !0) : (rx.USEPHYSICALLIGHTFALLOFF = !0, rx.USEGLTFLIGHTFALLOFF = !1), rx.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? rx.TWOSIDEDLIGHTING = !0 : rx.TWOSIDEDLIGHTING = !1, rx.MIRRORED = !!Jx._mirroredCameraPosition, rx.SPECULARAA = tx.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(rx._areTexturesDirty || rx._areMiscDirty) && (rx.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, rx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, rx.ALPHABLEND = this.needAlphaBlendingForMesh(Hx), rx.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, rx.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), rx._areTexturesDirty && (rx.TEXTURE_REPETITION_MODE = tx.version > 1 || tx.isWebGPU ? this.textureRepetitionMode : 0), rx._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(rx), rx.FORCENORMALFORWARD = this._forceNormalForward, rx.RADIANCEOCCLUSION = this._useRadianceOcclusion, rx.HORIZONOCCLUSION = this._useHorizonOcclusion, rx._areMiscDirty && ((0, yx.eb)(Hx, Jx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Hx), rx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Ox, this._isVertexOutputInvariant), rx.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Hx.isVerticesDataPresent(Ex.k.NormalKind), rx.DEBUGMODE = this._debugMode), (0, yx.W)(Jx, tx, this, rx, !!Kx, hx, cx), this._eventInfo.defines = rx, this._eventInfo.mesh = Hx, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, yx.U)(Hx, rx, !0, !0, !0, this._transparencyMode !== xx.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(xx, Hx, Ox) {
          const rx = {
            clipPlane: !1,
            useInstances: !1,
            ...Ox
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const Ox = new aH(this._eventInfo.defineNames),
              Kx = this._prepareEffect(xx, xx, Ox, void 0, void 0, rx.useInstances, rx.clipPlane);
            this._onEffectCreatedObservable && (fH.effect = Kx, fH.subMesh = null, this._onEffectCreatedObservable.notifyObservers(fH)), Kx.isReady() ? Hx && Hx(this) : Kx.onCompileObservable.add((() => {
              Hx && Hx(this)
            }))
          })()
        }
        buildUniformLayout() {
          const xx = this._uniformBuffer;
          xx.addUniform("vAlbedoInfos", 2), xx.addUniform("vBaseWeightInfos", 2), xx.addUniform("vBaseDiffuseRoughnessInfos", 2), xx.addUniform("vAmbientInfos", 4), xx.addUniform("vOpacityInfos", 2), xx.addUniform("vEmissiveInfos", 2), xx.addUniform("vLightmapInfos", 2), xx.addUniform("vReflectivityInfos", 3), xx.addUniform("vMicroSurfaceSamplerInfos", 2), xx.addUniform("vBumpInfos", 3), xx.addUniform("albedoMatrix", 16), xx.addUniform("baseWeightMatrix", 16), xx.addUniform("baseDiffuseRoughnessMatrix", 16), xx.addUniform("ambientMatrix", 16), xx.addUniform("opacityMatrix", 16), xx.addUniform("emissiveMatrix", 16), xx.addUniform("lightmapMatrix", 16), xx.addUniform("reflectivityMatrix", 16), xx.addUniform("microSurfaceSamplerMatrix", 16), xx.addUniform("bumpMatrix", 16), xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("vAlbedoColor", 4), xx.addUniform("baseWeight", 1), xx.addUniform("baseDiffuseRoughness", 1), xx.addUniform("vLightingIntensity", 4), xx.addUniform("pointSize", 1), xx.addUniform("vReflectivityColor", 4), xx.addUniform("vEmissiveColor", 3), xx.addUniform("vAmbientColor", 3), xx.addUniform("vDebugMode", 2), xx.addUniform("vMetallicReflectanceFactors", 4), xx.addUniform("vMetallicReflectanceInfos", 2), xx.addUniform("metallicReflectanceMatrix", 16), xx.addUniform("vReflectanceInfos", 2), xx.addUniform("reflectanceMatrix", 16), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), (0, yx.qb)(xx, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(xx, Hx, Ox) {
          const rx = this.qL(),
            Kx = Ox.materialDefines;
          if (!Kx) return;
          const hx = Ox.effect;
          if (!hx) return;
          this._activeEffect = hx, Hx.getMeshUniformBuffer().bindToEffect(hx, "Mesh"), Hx.transferToEffect(xx);
          const cx = rx.rj();
          this._uniformBuffer.bindToEffect(hx, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, rx, Hx, xx, this.isFrozen), XH.c.Bind(cx.currentRenderPassId, this._activeEffect, Hx, xx, this);
          const Jx = rx.activeCamera;
          Jx ? this._uniformBuffer.updateFloat4("cameraInfo", Jx.minZ, Jx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const tx = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", tx[0], tx[1], tx[2], tx[3]), this._eventInfo.subMesh = Ox, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Kx.OBJECTSPACE_NORMALMAP && (xx.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const Sx = this._mustRebind(rx, hx, Ox, Hx.visibility),
            Dx = cx._features.needToAlwaysBindUniformBuffers;
          (0, yx.f)(Hx, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, oH.c)(this._activeEffect, this._vertexPullingMetadata);
          let ox = null;
          const ix = this._uniformBuffer;
          if (Sx) {
            if (this.bindViewProjection(hx), ox = this._getReflectionTexture(), !ix.useUbo || !this.isFrozen || !ix.isSync || Ox._drawWrapper._forceRebindOnNextCall) {
              if (rx.texturesEnabled && (this._albedoTexture && Cx.b.DiffuseTextureEnabled && (ix.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, yx.x)(this._albedoTexture, ix, "albedo")), this._baseWeightTexture && Cx.b.BaseWeightTextureEnabled && (ix.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, yx.x)(this._baseWeightTexture, ix, "baseWeight")), this._baseDiffuseRoughnessTexture && Cx.b.BaseDiffuseRoughnessTextureEnabled && (ix.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, yx.x)(this._baseDiffuseRoughnessTexture, ix, "baseDiffuseRoughness")), this._ambientTexture && Cx.b.AmbientTextureEnabled && (ix.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, yx.x)(this._ambientTexture, ix, "ambient")), this._opacityTexture && Cx.b.OpacityTextureEnabled && (ix.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, yx.x)(this._opacityTexture, ix, "opacity")), this._emissiveTexture && Cx.b.EmissiveTextureEnabled && (ix.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, yx.x)(this._emissiveTexture, ix, "emissive")), this._lightmapTexture && Cx.b.LightmapTextureEnabled && (ix.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, yx.x)(this._lightmapTexture, ix, "lightmap")), Cx.b.SpecularTextureEnabled && (this._metallicTexture ? (ix.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, yx.x)(this._metallicTexture, ix, "reflectivity")) : this._reflectivityTexture && (ix.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, yx.x)(this._reflectivityTexture, ix, "reflectivity")), this._metallicReflectanceTexture && (ix.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, yx.x)(this._metallicReflectanceTexture, ix, "metallicReflectance")), this._reflectanceTexture && Kx.REFLECTANCE && (ix.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, yx.x)(this._reflectanceTexture, ix, "reflectance")), this._microSurfaceTexture && (ix.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, yx.x)(this._microSurfaceTexture, ix, "microSurfaceSampler"))), this._bumpTexture && cx.getCaps().standardDerivatives && Cx.b.BumpTextureEnabled && !this._disableBumpMap && (ix.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, yx.x)(this._bumpTexture, ix, "bump"), rx._mirroredCameraPosition ? ix.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ix.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, yx.i)(rx, Kx, ix, this._reflectionColor, ox, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && ix.updateFloat("pointSize", this.pointSize), Kx.METALLICWORKFLOW) {
                wx.j.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, wx.j.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const xx = this.subSurface?._indexOfRefraction ?? 1.5,
                  Hx = 1;
                wx.j.Color4[0].b = xx;
                const Ox = Math.pow((xx - Hx) / (xx + Hx), 2);
                wx.j.Color4[0].a = Ox, ix.updateDirectColor4("vReflectivityColor", wx.j.Color4[0]), ix.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else ix.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              ix.updateColor3("vEmissiveColor", Cx.b.EmissiveTextureEnabled ? this._emissiveColor : wx.e.BlackReadOnly), !Kx.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? ix.updateColor4("vAlbedoColor", this._albedoColor, 1) : ix.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), ix.updateFloat("baseWeight", this._baseWeight), ix.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * rx.environmentIntensity, this._lightingInfos.w = this._specularIntensity, ix.updateVector4("vLightingIntensity", this._lightingInfos), rx.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), ix.updateColor3("vAmbientColor", this._globalAmbientColor), ix.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            rx.texturesEnabled && (this._albedoTexture && Cx.b.DiffuseTextureEnabled && ix.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Cx.b.BaseWeightTextureEnabled && ix.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Cx.b.BaseDiffuseRoughnessTextureEnabled && ix.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Cx.b.AmbientTextureEnabled && ix.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Cx.b.OpacityTextureEnabled && ix.setTexture("opacitySampler", this._opacityTexture), (0, yx.j)(rx, Kx, ix, ox, this.realTimeFiltering), Kx.ENVIRONMENTBRDF && ix.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Cx.b.EmissiveTextureEnabled && ix.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Cx.b.LightmapTextureEnabled && ix.setTexture("lightmapSampler", this._lightmapTexture), Cx.b.SpecularTextureEnabled && (this._metallicTexture ? ix.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && ix.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && ix.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Kx.REFLECTANCE && ix.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && ix.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && cx.getCaps().standardDerivatives && Cx.b.BumpTextureEnabled && !this._disableBumpMap && ix.setTexture("bumpSampler", this._bumpTexture)), this.qL().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Hx) && this.qL().depthPeelingRenderer.bind(hx), this._eventInfo.subMesh = Ox, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, DH.h)(this._activeEffect, this, rx), this.bindEyePosition(hx)
          } else Dx && (this._needToBindSceneUbo = !0);
          !Sx && this.isFrozen && !Dx || !rx.lightsEnabled || this._disableLighting || (0, yx.k)(rx, Hx, this._activeEffect, Kx, this._maxSimultaneousLights), !Sx && this.isFrozen || ((rx.fogEnabled && Hx.applyFog && rx.fogMode !== ex.i.FOGMODE_NONE || ox || this.subSurface.refractionTexture || Hx.receiveShadows || Kx.PREPASS || Kx.CLUSTLIGHT_BATCH) && this.bindView(hx), (0, yx.g)(rx, Hx, this._activeEffect, !0), Kx.NUM_MORPH_INFLUENCERS && (0, yx.q)(Hx, this._activeEffect), Kx.BAKED_VERTEX_ANIMATION_TEXTURE && Hx.bakedVertexAnimationManager?.bind(hx, Kx.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, yx.m)(Kx, this._activeEffect, rx)), this._afterBind(Hx, this._activeEffect, Ox), ix.update()
        }
        getAnimatables() {
          const xx = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && xx.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && xx.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && xx.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && xx.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && xx.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && xx.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && xx.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? xx.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && xx.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && xx.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && xx.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && xx.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && xx.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && xx.push(this._microSurfaceTexture), xx
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.qL().environmentTexture
        }
        getActiveTextures() {
          const xx = super.getActiveTextures();
          return this._albedoTexture && xx.push(this._albedoTexture), this._baseWeightTexture && xx.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && xx.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && xx.push(this._ambientTexture), this._opacityTexture && xx.push(this._opacityTexture), this._reflectionTexture && xx.push(this._reflectionTexture), this._emissiveTexture && xx.push(this._emissiveTexture), this._reflectivityTexture && xx.push(this._reflectivityTexture), this._metallicTexture && xx.push(this._metallicTexture), this._metallicReflectanceTexture && xx.push(this._metallicReflectanceTexture), this._reflectanceTexture && xx.push(this._reflectanceTexture), this._microSurfaceTexture && xx.push(this._microSurfaceTexture), this._bumpTexture && xx.push(this._bumpTexture), this._lightmapTexture && xx.push(this._lightmapTexture), xx
        }
        hasTexture(xx) {
          return !!super.hasTexture(xx) || (this._albedoTexture === xx || (this._baseWeightTexture === xx || (this._baseDiffuseRoughnessTexture === xx || (this._ambientTexture === xx || (this._opacityTexture === xx || (this._reflectionTexture === xx || (this._emissiveTexture === xx || (this._reflectivityTexture === xx || (this._metallicTexture === xx || (this._metallicReflectanceTexture === xx || (this._reflectanceTexture === xx || (this._microSurfaceTexture === xx || (this._bumpTexture === xx || this._lightmapTexture === xx)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const xx = this.qL().enableSubSurfaceForPrePass();
          return xx && (xx.enabled = !0), !0
        }
        dispose(xx, Hx) {
          this._breakShaderLoadedCheck = !0, Hx && (this._environmentBRDFTexture && this.qL().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, Hx)
        }
      }, Hx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kx[Symbol.metadata] ?? null) : void 0;
        rx = [(0, ux.g)("_markAllSubMeshesAsMiscDirty")], (0, Fx.h)(xx, null, rx, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "debugMode" in xx,
            get: xx => xx.debugMode,
            set: (xx, Hx) => {
              xx.debugMode = Hx
            }
          },
          metadata: Hx
        }, cx, Jx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx.PBRMATERIAL_OPAQUE = hx.b.MATERIAL_OPAQUE, xx.PBRMATERIAL_ALPHATEST = hx.b.MATERIAL_ALPHATEST, xx.PBRMATERIAL_ALPHABLEND = hx.b.MATERIAL_ALPHABLEND, xx.PBRMATERIAL_ALPHATESTANDBLEND = hx.b.MATERIAL_ALPHATESTANDBLEND, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, xx.LIGHTFALLOFF_PHYSICAL = 0, xx.LIGHTFALLOFF_GLTF = 1, xx.LIGHTFALLOFF_STANDARD = 2, xx.ForceGLSL = !1, xx._ShaderLoader = new iH.b((() => [Promise.all([Ox.e(641), Ox.e(652)]).then((() => Ox(65714))), Promise.all([Ox.e(646), Ox.e(642), Ox.e(703), Ox.e(655), Ox.e(702)]).then((() => Ox(65743)))]), (() => [Promise.all([Ox.e(660), Ox.e(662), Ox.e(669)]).then((() => Ox(65824))), Promise.all([Ox.e(660), Ox.e(663), Ox.e(706), Ox.e(673), Ox.e(705)]).then((() => Ox(65850)))])), xx
    })();
    Object.getOwnPropertyDescriptor(zH.prototype, "decalMap") || Object.defineProperty(zH.prototype, "decalMap", (0, AH.f)("PBRBaseMaterial", "decalMap")), (0, Ox(55223).e)();
    var WH = Ox(42758);
    var YH = Ox(42853),
      FH = Ox(55208),
      uH = Ox(42540),
      dH = Ox(42556),
      GH = Ox(42658);
    let bH = !1;
    const MH = new wx.g,
      QH = new wx.g;
    class mH extends FH.b {
      get isSupported() {
        return this._engine?.getCaps().drawBuffersExtension ?? !1
      }
      get textures() {
        return this._textures
      }
      get count() {
        return this._count
      }
      get depthTexture() {
        return this._textures[this._textures.length - 1]
      }
      set wrapU(xx) {
        if (this._textures)
          for (let Hx = 0; Hx < this._textures.length; Hx++) this._textures[Hx].wrapU = xx
      }
      set wrapV(xx) {
        if (this._textures)
          for (let Hx = 0; Hx < this._textures.length; Hx++) this._textures[Hx].wrapV = xx
      }
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        const cx = !(!Kx || !Kx.generateMipMaps) && Kx.generateMipMaps,
          Jx = !(!Kx || !Kx.generateDepthTexture) && Kx.generateDepthTexture,
          tx = Kx && Kx.depthTextureFormat ? Kx.depthTextureFormat : 15,
          Sx = !Kx || void 0 === Kx.doNotChangeAspectRatio || Kx.doNotChangeAspectRatio,
          Dx = !(!Kx || !Kx.drawOnlyOnFirstAttachmentByDefault) && Kx.drawOnlyOnFirstAttachmentByDefault;
        if (super(xx, Hx, rx, cx, Sx, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), bH || (bH = !0, dH.ThinEngine.prototype.restoreSingleAttachment = function() {
            const xx = this._gl;
            this.bindAttachments([xx.BACK])
          }, dH.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const xx = this._gl;
            this.bindAttachments([xx.COLOR_ATTACHMENT0])
          }, dH.ThinEngine.prototype.buildTextureLayout = function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Ox = this._gl,
              rx = [];
            if (Hx) rx.push(Ox.BACK);
            else
              for (let Kx = 0; Kx < xx.length; Kx++) xx[Kx] ? rx.push(Ox["COLOR_ATTACHMENT" + Kx]) : rx.push(Ox.NONE);
            return rx
          }, dH.ThinEngine.prototype.bindAttachments = function(xx) {
            const Hx = this._gl,
              Ox = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, Ox)
              for (let rx = 0; rx < xx.length; rx++) xx[rx] !== Hx.NONE && Ox[rx] && (0, GH.h)(Ox[rx].format) && (this._integerMRTAttachmentsMask |= 1 << rx);
            Hx.drawBuffers(xx)
          }, dH.ThinEngine.prototype.clearAttachments = function(xx, Hx, Ox, rx) {
            let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const cx = this._currentRenderTarget?.textures;
            let Jx = !1;
            if (Ox && xx && cx)
              for (let tx = 0; tx < Hx.length; tx++) {
                const xx = cx[tx];
                if (Hx[tx] !== this._gl.NONE && xx && (0, GH.h)(xx.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Jx = !0;
                  break
                }
              }
            if (!Jx || !xx || !cx) return this.bindAttachments(Hx), void this.clear(xx, Ox, rx, Kx, hx);
            this.bindAttachments(Hx), this._applyColorWriteState();
            for (let tx = 0; tx < Hx.length; tx++) {
              const Ox = cx[tx];
              if (Hx[tx] !== this._gl.NONE && Ox) {
                let Hx = xx;
                if ((0, GH.h)(Ox.format)) {
                  const rx = (0, GH.k)(Ox.type);
                  Hx = rx ? MH : QH;
                  const Kx = rx ? 255 : 1;
                  Hx.r = Math.round(xx.r * Kx), Hx.g = Math.round(xx.g * Kx), Hx.b = Math.round(xx.b * Kx), Hx.a = Math.round(xx.a * Kx)
                }
                this._clearColorAttachment(tx, Hx, Ox.format, Ox.type)
              }
            }
            if (rx || Kx) {
              const xx = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, rx, Kx, hx)
              } finally {
                this._integerMRTAttachmentsMask = xx
              }
            }
          }, dH.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, xx.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(xx), Hx || this.generateMipMapsMultiFramebuffer(xx), Ox && (xx._MSAAFramebuffer && this._bindUnboundFramebuffer(xx._framebuffer), Ox()), this._bindUnboundFramebuffer(null)
          }, dH.ThinEngine.prototype.createMultipleRenderTarget = function(xx, Hx) {
            let Ox, rx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Kx = !1,
              hx = !0,
              cx = !1,
              Jx = !1,
              tx = 1,
              Sx = 1,
              Dx = [],
              ox = [],
              ix = [],
              Xx = [],
              Ix = [],
              jx = [],
              Nx = [],
              Ax = [],
              fx = [],
              Tx = !1;
            const ax = this._createHardwareRenderTargetWrapper(!0, !1, xx);
            void 0 !== Hx && (Kx = void 0 !== Hx.generateMipMaps && Hx.generateMipMaps, hx = void 0 === Hx.generateDepthBuffer || Hx.generateDepthBuffer, cx = void 0 !== Hx.generateStencilBuffer && Hx.generateStencilBuffer, Jx = void 0 !== Hx.generateDepthTexture && Hx.generateDepthTexture, tx = Hx.wtx ?? 1, Sx = Hx.samples ?? Sx, Dx = Hx.types || Dx, ox = Hx.samplingModes || ox, ix = Hx.useSRGBBuffers || ix, Xx = Hx.formats || Xx, Ix = Hx.targetTypes || Ix, jx = Hx.faceIndex || jx, Nx = Hx.layerIndex || Nx, Ax = Hx.layerCounts || Ax, fx = Hx.labels || fx, Tx = Hx.dontCreateTextures ?? !1, this.mj > 1 && (13 === Hx.depthTextureFormat || 17 === Hx.depthTextureFormat || 16 === Hx.depthTextureFormat || 14 === Hx.depthTextureFormat || 18 === Hx.depthTextureFormat) && (Ox = Hx.depthTextureFormat)), void 0 === Ox && (Ox = cx ? 13 : 14);
            const Px = this._gl,
              zx = this._currentFramebuffer,
              Wx = Px.createFramebuffer();
            this._bindUnboundFramebuffer(Wx);
            const Yx = xx.width ?? xx,
              Fx = xx.height ?? xx,
              ux = [],
              Gx = [],
              bx = this.mj > 1 && (13 === Ox || 17 === Ox || 18 === Ox);
            ax.label = Hx?.label ?? "MultiRenderTargetWrapper", ax._framebuffer = Wx, ax._generateDepthBuffer = Jx || hx, ax._generateStencilBuffer = Jx ? bx : cx, ax._depthStencilBuffer = this._setupFramebufferDepthAttachments(ax._generateStencilBuffer, ax._generateDepthBuffer, Yx, Fx, 1, Ox), ax._attachments = Gx;
            for (let Mx = 0; Mx < tx; Mx++) {
              let xx = ox[Mx] || 3,
                Hx = Dx[Mx] || 0,
                Ox = ix[Mx] || !1;
              const rx = Xx[Mx] || 5,
                hx = Ix[Mx] || 3553,
                cx = Ax[Mx] ?? 1;
              (1 !== Hx || this._caps.textureFloatLinearFiltering) && (2 !== Hx || this._caps.textureHalfFloatLinearFiltering) || (xx = 1);
              const Jx = this._getSamplingParameters(xx, Kx);
              1 !== Hx || this._caps.textureFloat || (Hx = 0, dx.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), Ox = Ox && this._caps.supportSRGBBuffers && (this.mj > 1 || this.isWebGPU);
              const tx = this.mj > 1,
                Sx = Px[tx ? "COLOR_ATTACHMENT" + Mx : "COLOR_ATTACHMENT" + Mx + "_WEBGL"];
              if (Gx.push(Sx), -1 === hx || Tx) continue;
              const jx = new uH.c(this, 6);
              ux[Mx] = jx, Px.activeTexture(Px["TEXTURE" + Mx]), Px.bindTexture(hx, jx._hardwareTexture.underlyingResource), Px.texParameteri(hx, Px.TEXTURE_MAG_FILTER, Jx.mag), Px.texParameteri(hx, Px.TEXTURE_MIN_FILTER, Jx.min), Px.texParameteri(hx, Px.TEXTURE_WRAP_S, Px.CLAMP_TO_EDGE), Px.texParameteri(hx, Px.TEXTURE_WRAP_T, Px.CLAMP_TO_EDGE);
              const Nx = this._getRGBABufferInternalSizedFormat(Hx, rx, Ox),
                zx = this._getInternalFormat(rx),
                Wx = this._getWebGLTextureType(Hx);
              if (!tx || 35866 !== hx && 32879 !== hx)
                if (34067 === hx) {
                  for (let xx = 0; xx < 6; xx++) Px.texImage2D(Px.TEXTURE_CUBE_MAP_POSITIVE_X + xx, 0, Nx, Yx, Fx, 0, zx, Wx, null);
                  jx.isCube = !0
                } else Px.texImage2D(Px.TEXTURE_2D, 0, Nx, Yx, Fx, 0, zx, Wx, null);
              else 35866 === hx ? jx.is2DArray = !0 : jx.is3D = !0, jx.baseDepth = jx.depth = cx, Px.texImage3D(hx, 0, Nx, Yx, Fx, cx, 0, zx, Wx, null);
              Kx && Px.generateMipmap(hx), this._bindTextureDirectly(hx, null), jx.baseWidth = Yx, jx.baseHeight = Fx, jx.width = Yx, jx.height = Fx, jx.isReady = !0, jx.samples = 1, jx.generateMipMaps = Kx, jx.samplingMode = xx, jx.type = Hx, jx._useSRGBBuffer = Ox, jx.format = rx, jx.label = fx[Mx] ?? ax.label + "-Texture" + Mx, this._internalTexturesCache.push(jx)
            }
            if (Jx && this._caps.depthTextureExtension && !Tx) {
              const xx = new uH.c(this, 14);
              let Hx = 5,
                rx = Px.DEPTH_COMPONENT16,
                hx = Px.DEPTH_COMPONENT,
                cx = Px.UNSIGNED_SHORT,
                Jx = Px.DEPTH_ATTACHMENT;
              this.mj < 2 ? rx = Px.DEPTH_COMPONENT : 14 === Ox ? (Hx = 1, cx = Px.FLOAT, rx = Px.DEPTH_COMPONENT32F) : 18 === Ox ? (Hx = 0, cx = Px.FLOAT_32_UNSIGNED_INT_24_8_REV, rx = Px.DEPTH32F_STENCIL8, hx = Px.DEPTH_STENCIL, Jx = Px.DEPTH_STENCIL_ATTACHMENT) : 16 === Ox ? (Hx = 0, cx = Px.UNSIGNED_INT, rx = Px.DEPTH_COMPONENT24, Jx = Px.DEPTH_ATTACHMENT) : 13 !== Ox && 17 !== Ox || (Hx = 12, cx = Px.UNSIGNED_INT_24_8, rx = Px.DEPTH24_STENCIL8, hx = Px.DEPTH_STENCIL, Jx = Px.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(Px.TEXTURE_2D, xx, !0), Px.texParameteri(Px.TEXTURE_2D, Px.TEXTURE_MAG_FILTER, Px.NEAREST), Px.texParameteri(Px.TEXTURE_2D, Px.TEXTURE_MIN_FILTER, Px.NEAREST), Px.texParameteri(Px.TEXTURE_2D, Px.TEXTURE_WRAP_S, Px.CLAMP_TO_EDGE), Px.texParameteri(Px.TEXTURE_2D, Px.TEXTURE_WRAP_T, Px.CLAMP_TO_EDGE), Px.texImage2D(Px.TEXTURE_2D, 0, rx, Yx, Fx, 0, hx, cx, null), Px.framebufferTexture2D(Px.FRAMEBUFFER, Jx, Px.TEXTURE_2D, xx._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(Px.TEXTURE_2D, null), ax._depthStencilTexture = xx, ax._depthStencilTextureWithStencil = bx, xx.baseWidth = Yx, xx.baseHeight = Fx, xx.width = Yx, xx.height = Fx, xx.isReady = !0, xx.samples = 1, xx.generateMipMaps = Kx, xx.samplingMode = 1, xx.format = Ox, xx.type = Hx, xx.label = ax.label + "-DepthStencil", ux[tx] = xx, this._internalTexturesCache.push(xx)
            }
            if (ax.setTextures(ux), rx && Px.drawBuffers(Gx), this._bindUnboundFramebuffer(zx), ax.setLayerAndFaceIndices(Nx, jx), this.resetTextureCache(), Tx) {
              if (Sx > 1) {
                const xx = Px.createFramebuffer();
                if (!xx) throw new Error("Unable to create multi sampled framebuffer");
                ax._samples = Sx, ax._MSAAFramebuffer = xx, tx > 0 && rx && (this._bindUnboundFramebuffer(xx), Px.drawBuffers(Gx), this._bindUnboundFramebuffer(zx))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(ax, Sx, rx);
            return ax
          }, dH.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(xx, Hx) {
            let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.mj < 2 || !xx) return 1;
            if (xx.samples === Hx) return Hx;
            const rx = this._gl;
            Hx = Math.min(Hx, this.getCaps().maxMSAASamples), xx._depthStencilBuffer && (rx.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = null), xx._MSAAFramebuffer && (rx.deleteFramebuffer(xx._MSAAFramebuffer), xx._MSAAFramebuffer = null);
            const Kx = xx._attachments.length;
            for (let cx = 0; cx < Kx; cx++) {
              const Hx = xx.textures[cx]._hardwareTexture;
              Hx?.releaseMSAARenderBuffers()
            }
            if (Hx > 1 && "function" === typeof rx.renderbufferStorageMultisample) {
              const hx = rx.createFramebuffer();
              if (!hx) throw new Error("Unable to create multi sampled framebuffer");
              xx._MSAAFramebuffer = hx, this._bindUnboundFramebuffer(hx);
              const cx = [];
              for (let Ox = 0; Ox < Kx; Ox++) {
                const Kx = xx.textures[Ox],
                  hx = Kx._hardwareTexture,
                  Jx = rx[this.mj > 1 ? "COLOR_ATTACHMENT" + Ox : "COLOR_ATTACHMENT" + Ox + "_WEBGL"],
                  tx = this._createRenderBuffer(Kx.width, Kx.height, Hx, -1, this._getRGBABufferInternalSizedFormat(Kx.type, Kx.format, Kx._useSRGBBuffer), Jx);
                if (!tx) throw new Error("Unable to create multi sampled framebuffer");
                hx.addMSAARenderBuffer(tx), Kx.samples = Hx, cx.push(Jx)
              }
              Ox && rx.drawBuffers(cx)
            } else this._bindUnboundFramebuffer(xx._framebuffer);
            const hx = xx._depthStencilTexture ? xx._depthStencilTexture.format : void 0;
            return xx._depthStencilBuffer = this._setupFramebufferDepthAttachments(xx._generateStencilBuffer, xx._generateDepthBuffer, xx.width, xx.height, Hx, hx), this._bindUnboundFramebuffer(null), xx._samples = Hx, Hx
          }, dH.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(xx) {
            const Hx = xx,
              Ox = this._gl;
            if (Hx.isMulti)
              for (let rx = 0; rx < Hx._attachments.length; rx++) {
                const xx = Hx.textures[rx];
                !xx?.generateMipMaps || xx?.isCube || xx?.is3D || (this._bindTextureDirectly(Ox.TEXTURE_2D, xx, !0), Ox.generateMipmap(Ox.TEXTURE_2D), this._bindTextureDirectly(Ox.TEXTURE_2D, null))
              }
          }, dH.ThinEngine.prototype.resolveMultiFramebuffer = function(xx) {
            const Hx = xx,
              Ox = this._gl;
            if (!Hx._MSAAFramebuffer || !Hx.isMulti) return;
            let rx = Hx.resolveMSAAColors ? Ox.COLOR_BUFFER_BIT : 0;
            rx |= Hx._generateDepthBuffer && Hx.resolveMSAADepth ? Ox.DEPTH_BUFFER_BIT : 0, rx |= Hx._generateStencilBuffer && Hx.resolveMSAAStencil ? Ox.STENCIL_BUFFER_BIT : 0;
            const Kx = Hx._attachments,
              hx = Kx.length;
            Ox.bindFramebuffer(Ox.READ_FRAMEBUFFER, Hx._MSAAFramebuffer), Ox.bindFramebuffer(Ox.DRAW_FRAMEBUFFER, Hx._framebuffer);
            for (let cx = 0; cx < hx; cx++) {
              const xx = Hx.textures[cx];
              for (let Hx = 0; Hx < hx; Hx++) Kx[Hx] = Ox.NONE;
              Kx[cx] = Ox[this.mj > 1 ? "COLOR_ATTACHMENT" + cx : "COLOR_ATTACHMENT" + cx + "_WEBGL"], Ox.readBuffer(Kx[cx]), Ox.drawBuffers(Kx), Ox.blitFramebuffer(0, 0, xx.width, xx.height, 0, 0, xx.width, xx.height, rx, Ox.NEAREST)
            }
            for (let cx = 0; cx < hx; cx++) Kx[cx] = Ox[this.mj > 1 ? "COLOR_ATTACHMENT" + cx : "COLOR_ATTACHMENT" + cx + "_WEBGL"];
            Ox.drawBuffers(Kx), Ox.bindFramebuffer(this._gl.FRAMEBUFFER, Hx._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = hx;
        const ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [],
          Ax = [],
          fx = [];
        this._initTypes(Ox, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Kx);
        const Tx = !Kx || void 0 === Kx.generateDepthBuffer || Kx.generateDepthBuffer,
          ax = !(!Kx || void 0 === Kx.generateStencilBuffer) && Kx.generateStencilBuffer,
          Px = Kx && Kx.samples ? Kx.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: ix,
          generateMipMaps: cx,
          generateDepthBuffer: Tx,
          generateStencilBuffer: ax,
          generateDepthTexture: Jx,
          depthTextureFormat: tx,
          types: ox,
          wtx: Ox,
          useSRGBBuffers: Xx,
          samples: Px,
          formats: Ix,
          targetTypes: jx,
          faceIndex: Nx,
          layerIndex: Ax,
          layerCounts: fx,
          labels: hx,
          label: xx
        }, this._count = Ox, this._drawOnlyOnFirstAttachmentByDefault = Dx, Ox > 0 && (this._createInternalTextures(), this._createTextures(hx))
      }
      _initTypes(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        for (let Dx = 0; Dx < xx; Dx++) Sx && Sx.types && void 0 !== Sx.types[Dx] ? Hx.push(Sx.types[Dx]) : Hx.push(Sx && Sx.defaultType ? Sx.defaultType : 0), Sx && Sx.samplingModes && void 0 !== Sx.samplingModes[Dx] ? Ox.push(Sx.samplingModes[Dx]) : Ox.push(bx.c.BILINEAR_SAMPLINGMODE), Sx && Sx.useSRGBBuffers && void 0 !== Sx.useSRGBBuffers[Dx] ? rx.push(Sx.useSRGBBuffers[Dx]) : rx.push(!1), Sx && Sx.formats && void 0 !== Sx.formats[Dx] ? Kx.push(Sx.formats[Dx]) : Kx.push(5), Sx && Sx.targetTypes && void 0 !== Sx.targetTypes[Dx] ? hx.push(Sx.targetTypes[Dx]) : hx.push(3553), Sx && Sx.faceIndex && void 0 !== Sx.faceIndex[Dx] ? cx.push(Sx.faceIndex[Dx]) : cx.push(0), Sx && Sx.layerIndex && void 0 !== Sx.layerIndex[Dx] ? Jx.push(Sx.layerIndex[Dx]) : Jx.push(0), Sx && Sx.layerCounts && void 0 !== Sx.layerCounts[Dx] ? tx.push(Sx.layerCounts[Dx]) : tx.push(1)
      }
      _createInternaTextureIndexMapping() {
        const xx = {},
          Hx = [];
        if (!this._renderTarget) return Hx;
        const Ox = this._renderTarget.textures;
        for (let rx = 0; rx < Ox.length; rx++) {
          const Kx = Ox[rx];
          if (!Kx) continue;
          const hx = xx[Kx.uniqueId];
          void 0 !== hx ? Hx[rx] = hx : xx[Kx.uniqueId] = rx
        }
        return Hx
      }
      _rebuild() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || xx) return;
        const rx = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Hx && (this._releaseTextures(), this._createTextures(Ox));
        const Kx = this._renderTarget.textures;
        for (let hx = 0; hx < Kx.length; hx++) {
          const xx = this._textures[hx];
          void 0 !== rx[hx] && this._renderTarget.setTexture(Kx[rx[hx]], hx), xx._texture = Kx[hx], xx._texture && (xx._noMipmap = !xx._texture.useMipMaps, xx._useSRGBBuffer = xx._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let xx = 0; xx < this._textures.length; xx++) this._textures[xx]._texture = null, this._textures[xx].dispose()
      }
      _createTextures(xx) {
        const Hx = this._renderTarget.textures;
        this._textures = [];
        for (let Ox = 0; Ox < Hx.length; Ox++) {
          const rx = new bx.c(null, this.qL());
          xx?.[Ox] && (rx.name = xx[Ox]), rx._texture = Hx[Ox], rx._texture && (rx._noMipmap = !rx._texture.useMipMaps, rx._useSRGBBuffer = rx._texture._useSRGBBuffer), this._textures.push(rx)
        }
      }
      setInternalTexture(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Hx && (this._texture = xx), this.renderTarget.setTexture(xx, Hx, Ox), this.textures[Hx] || (this.textures[Hx] = new bx.c(null, this.qL()), this.textures[Hx].name = this._textureNames?.[Hx] ?? this.textures[Hx].name), this.textures[Hx]._texture = xx, this.textures[Hx]._noMipmap = !xx.useMipMaps, this.textures[Hx]._useSRGBBuffer = xx._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Hx] = xx.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Hx] = xx.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Hx] = xx._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Hx])) {
          let Ox;
          Ox = xx.is2DArray ? 35866 : xx.isCube ? 34067 : xx.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Hx] = Ox
        }
      }
      setLayerAndFaceIndex(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[xx] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[xx] = Hx), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[xx] = Ox), this.renderTarget.setLayerAndFaceIndex(xx, Hx, Ox))
      }
      setLayerAndFaceIndices(xx, Hx) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = xx, this._multiRenderTargetOptions.faceIndex = Hx, this.renderTarget.setLayerAndFaceIndices(xx, Hx))
      }
      get samples() {
        return this._samples
      }
      set samples(xx) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(xx) : this._samples = xx
      }
      resize(xx) {
        this._processSizeParameter(xx), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(xx, Hx, Ox) {
        this._multiRenderTargetOptions.wtx = xx, this._count = xx;
        const rx = [],
          Kx = [],
          hx = [],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [];
        this._textureNames = Ox, this._initTypes(xx, rx, Kx, hx, cx, Jx, tx, Sx, Dx, Hx), this._multiRenderTargetOptions.types = rx, this._multiRenderTargetOptions.samplingModes = Kx, this._multiRenderTargetOptions.useSRGBBuffers = hx, this._multiRenderTargetOptions.formats = cx, this._multiRenderTargetOptions.targetTypes = Jx, this._multiRenderTargetOptions.faceIndex = tx, this._multiRenderTargetOptions.layerIndex = Sx, this._multiRenderTargetOptions.layerCounts = Dx, this._multiRenderTargetOptions.labels = Ox, this._rebuild(!1, !0, Ox)
      }
      _unbindFrameBuffer(xx, Hx) {
        this._renderTarget && xx.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Hx)
        }))
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), xx ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const xx = this._renderTarget?.textures;
        if (xx) {
          for (let Hx = xx.length - 1; Hx >= 0; Hx--) this._textures[Hx]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var sH = Ox(42937);
    class nH {
      constructor(xx) {
        this.name = sH.b.NAME_GEOMETRYBUFFERRENDERER, this.oN = xx
      }
      register() {
        this.oN._gatherRenderTargetsStage.registerStep(sH.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(xx) {
        this.oN._geometryBufferRenderer && xx.push(this.oN._geometryBufferRenderer.getGBuffer())
      }
    }
    let lH = !1;
    var eH;
    ! function(xx) {
      xx[xx.Small = 0] = "Small", xx[xx.Medium = 1] = "Medium", xx[xx.Large = 2] = "Large", xx[xx.ExtraLarge = 3] = "ExtraLarge"
    }(eH || (eH = {}));
    const pH = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      EH = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class RH {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(xx) {
        if (xx && this._enableMeshBlendTag && !this._scene.rj().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = xx
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(xx) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = xx, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(xx, Hx) {
        xx === RH.POSITION_TEXTURE_TYPE ? (this._positionIndex = Hx, this._enablePosition = !0) : xx === RH.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Hx, this._enableVelocity = !0) : xx === RH.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Hx, this._enableVelocityLinear = !0) : xx === RH.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Hx, this._enableReflectivity = !0) : xx === RH.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Hx, this._enableDepth = !0) : xx === RH.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Hx, this._enableNormal = !0) : xx === RH.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Hx, this._enableScreenspaceDepth = !0) : xx === RH.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Hx, this._enableIrradiance = !0) : xx === RH.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Hx, this._enableObjectId = !0) : xx === RH.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Hx, this._enableMeshBlendTag = !0)
      }
      _setAttachments(xx) {
        this._attachmentsFromPrePass = xx
      }
      _linkInternalTexture(xx) {
        this._multiRenderTarget.setInternalTexture(xx, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(xx) {
        this._multiRenderTarget.renderList = xx
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(xx) {
        switch (xx) {
          case RH.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case RH.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case RH.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case RH.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case RH.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case RH.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case RH.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case RH.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case RH.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case RH.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(xx) {
        this._enableDepth = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(xx) {
        this._enableNormal = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(xx) {
        this._enablePosition = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(xx) {
        this._enableVelocity = xx, xx || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = xx
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(xx) {
        this._enableVelocityLinear = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(xx) {
        this._enableReflectivity = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(xx) {
        this._enableScreenspaceDepth = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(xx) {
        this._enableIrradiance = xx, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(xx) {
        if (xx && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (xx && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (xx && !this._enableObjectId && !this._linkedWithPrePass) {
          const xx = this._scene.rj(),
            Hx = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8),
            Ox = this._assignRenderTargetIndices()[0] + 1;
          if (xx.getCaps().drawBuffersExtension && Ox > Hx) throw new Error(`GeometryBufferRenderer: ${Ox} color attachments were requested, but this engine supports at most ${Hx}`)
        }
        this._enableObjectId = xx, xx || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(xx) {
        if (this._enableMeshBlendTag !== xx) {
          if (xx) {
            const xx = this._scene.rj();
            if (! function(xx) {
                return "NATIVE" !== xx.shaderPlatformName && (xx.isWebGPU || 2 === xx.mj)
              }(xx)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !xx.isWebGPU && !xx.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Hx = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8),
                Ox = this._assignRenderTargetIndices()[0] + 1;
              if (xx.getCaps().drawBuffersExtension && Ox > Hx) throw new Error(`GeometryBufferRenderer: ${Ox} color attachments were requested, but this engine supports at most ${Hx}`)
            }
          }
          this._enableMeshBlendTag = xx, xx || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get oN() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        var Kx;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new wx.g(0, 0, 0, 0), this._clearDepthColor = new wx.g(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = xx, this._ratioOrDimensions = Hx, this._useUbo = xx.rj().supportsUniformBuffers, this._depthFormat = Ox, this._textureTypesAndFormats = rx || {}, this._initShaderSourceAsync(), Kx = RH, lH || (lH = !0, Object.defineProperty(ex.i.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(xx) {
            xx && xx.isSupported && (this._geometryBufferRenderer = xx)
          },
          enumerable: !0,
          configurable: !0
        }), ex.i.prototype.enableGeometryBufferRenderer = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Kx(this, xx, Hx, Ox), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, ex.i.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Kx._SceneComponentInitialization = xx => {
          let Hx = xx._getComponent(sH.b.NAME_GEOMETRYBUFFERRENDERER);
          Hx || (Hx = new nH(xx), xx.gKx(Hx))
        }), RH._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.rj().isWebGPU && !RH.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Ox.e(661).then((() => Ox(66045))), Promise.all([Ox.e(660), Ox.e(672)]).then((() => Ox(66053)))])) : await Promise.all([Ox.e(644).then((() => Ox(66060))), Ox.e(643).then((() => Ox(66069)))]), this._shadersLoaded = !0
      }
      isReady(xx, Hx) {
        if (!this._shadersLoaded) return !1;
        const Ox = xx.Sj();
        if (Ox && Ox.disableDepthWrite) return !1;
        if (function(xx) {
            return xx._isGaussianSplatting || "GaussianSplattingMesh" === (Hx = xx.getClassName()) || "GaussianSplattingStream" === Hx;
            var Hx
          }(xx.getMesh())) return !1;
        const rx = [],
          Kx = [Ex.k.PositionKind],
          hx = xx.getMesh();
        hx.isVerticesDataPresent(Ex.k.NormalKind) && (rx.push("#define HAS_NORMAL_ATTRIBUTE"), Kx.push(Ex.k.NormalKind));
        let cx = !1,
          Jx = !1;
        if (Ox) {
          let xx = !1;
          if (Ox.needAlphaTestingForMesh(hx) && Ox.getAlphaTestTexture() && (rx.push("#define ALPHATEST"), rx.push(`#define ALPHATEST_UV${Ox.getAlphaTestTexture().coordinatesIndex+1}`), xx = !0), (Ox.bumpTexture || Ox.normalTexture || Ox.geometryNormalTexture) && Cx.b.BumpTextureEnabled) {
            const Hx = Ox.bumpTexture || Ox.normalTexture || Ox.geometryNormalTexture;
            rx.push("#define BUMP"), rx.push(`#define BUMP_UV${Hx.coordinatesIndex+1}`), xx = !0
          }
          if (this._enableReflectivity) {
            let Hx = !1;
            if ("PBRMetallicRoughnessMaterial" === Ox.getClassName()) Ox.metallicRoughnessTexture && (rx.push("#define ORMTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Ox.metallicRoughnessTexture.coordinatesIndex+1}`), rx.push("#define METALLICWORKFLOW"), xx = !0, Hx = !0), null != Ox.metallic && (rx.push("#define METALLIC"), rx.push("#define METALLICWORKFLOW"), Hx = !0), null != Ox.roughness && (rx.push("#define ROUGHNESS"), rx.push("#define METALLICWORKFLOW"), Hx = !0), Hx && (Ox.baseTexture && (rx.push("#define ALBEDOTEXTURE"), rx.push(`#define ALBEDO_UV${Ox.baseTexture.coordinatesIndex+1}`), Ox.baseTexture.gammaSpace && rx.push("#define GAMMAALBEDO"), xx = !0), Ox.baseColor && rx.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === Ox.getClassName()) Ox.specularGlossinessTexture ? (rx.push("#define SPECULARGLOSSINESSTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Ox.specularGlossinessTexture.coordinatesIndex+1}`), xx = !0, Ox.specularGlossinessTexture.gammaSpace && rx.push("#define GAMMAREFLECTIVITYTEXTURE")) : Ox.specularColor && rx.push("#define REFLECTIVITYCOLOR"), null != Ox.glossiness && rx.push("#define GLOSSINESS");
            else if ("PBRMaterial" === Ox.getClassName()) Ox.metallicTexture && (rx.push("#define ORMTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Ox.metallicTexture.coordinatesIndex+1}`), rx.push("#define METALLICWORKFLOW"), xx = !0, Hx = !0), null != Ox.metallic && (rx.push("#define METALLIC"), rx.push("#define METALLICWORKFLOW"), Hx = !0), null != Ox.roughness && (rx.push("#define ROUGHNESS"), rx.push("#define METALLICWORKFLOW"), Hx = !0), Hx ? (Ox.albedoTexture && (rx.push("#define ALBEDOTEXTURE"), rx.push(`#define ALBEDO_UV${Ox.albedoTexture.coordinatesIndex+1}`), Ox.albedoTexture.gammaSpace && rx.push("#define GAMMAALBEDO"), xx = !0), Ox.albedoColor && rx.push("#define ALBEDOCOLOR")) : (Ox.reflectivityTexture ? (rx.push("#define SPECULARGLOSSINESSTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Ox.reflectivityTexture.coordinatesIndex+1}`), Ox.reflectivityTexture.gammaSpace && rx.push("#define GAMMAREFLECTIVITYTEXTURE"), xx = !0) : Ox.reflectivityColor && rx.push("#define REFLECTIVITYCOLOR"), null != Ox.microSurface && rx.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === Ox.getClassName()) Ox.specularTexture && (rx.push("#define REFLECTIVITYTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Ox.specularTexture.coordinatesIndex+1}`), Ox.specularTexture.gammaSpace && rx.push("#define GAMMAREFLECTIVITYTEXTURE"), xx = !0), Ox.specularColor && rx.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === Ox.getClassName()) {
              const Hx = Ox;
              rx.push("#define METALLIC"), rx.push("#define ROUGHNESS"), Hx._useRoughnessFromMetallicTextureGreen && Hx.baseMetalnessTexture ? (rx.push("#define ORMTEXTURE"), rx.push(`#define REFLECTIVITY_UV${Hx.baseMetalnessTexture.coordinatesIndex+1}`), xx = !0) : Hx.baseMetalnessTexture ? (rx.push("#define METALLIC_TEXTURE"), rx.push(`#define METALLIC_UV${Hx.baseMetalnessTexture.coordinatesIndex+1}`), xx = !0) : Hx.specularRoughnessTexture && (rx.push("#define ROUGHNESS_TEXTURE"), rx.push(`#define ROUGHNESS_UV${Hx.specularRoughnessTexture.coordinatesIndex+1}`), xx = !0), Hx.baseColorTexture && (rx.push("#define ALBEDOTEXTURE"), rx.push(`#define ALBEDO_UV${Hx.baseColorTexture.coordinatesIndex+1}`), Hx.baseColorTexture.gammaSpace && rx.push("#define GAMMAALBEDO"), xx = !0), Hx.baseColor && rx.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (rx.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === Ox.getClassName())) {
            const Hx = Ox;
            Hx.subsurfaceWeight > 0 && Hx.subsurfaceWeightTexture && (rx.push("#define SUBSURFACE_WEIGHT"), rx.push(`#define SUBSURFACEWEIGHT_UV${Hx.subsurfaceWeightTexture.coordinatesIndex+1}`), xx = !0), Hx.transmissionWeight > 0 && Hx.transmissionWeightTexture && (rx.push("#define TRANSMISSION_WEIGHT"), rx.push(`#define TRANSMISSIONWEIGHT_UV${Hx.transmissionWeightTexture.coordinatesIndex+1}`), xx = !0)
          }
          xx && (rx.push("#define NEED_UV"), hx.isVerticesDataPresent(Ex.k.UVKind) && (Kx.push(Ex.k.UVKind), rx.push("#define UV1"), cx = !0), hx.isVerticesDataPresent(Ex.k.UV2Kind) && (Kx.push(Ex.k.UV2Kind), rx.push("#define UV2"), Jx = !0))
        }
        if (this._enableDepth && (rx.push("#define DEPTH"), rx.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (rx.push("#define NORMAL"), rx.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (rx.push("#define POSITION"), rx.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (rx.push("#define VELOCITY"), rx.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(hx) && rx.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (rx.push("#define VELOCITY_LINEAR"), rx.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(hx) && rx.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (rx.push("#define REFLECTIVITY"), rx.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (rx.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), rx.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          rx.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), rx.push("#define IRRADIANCE");
          const xx = this._scene;
          if (xx.environmentTexture) {
            const Hx = {};
            let Kx = !1,
              hx = 0;
            "OpenPBRMaterial" !== Ox.getClassName() && "StandardMaterial" !== Ox.getClassName() && "PBRMetallicRoughnessMaterial" !== Ox.getClassName() && "PBRSpecularGlossinessMaterial" !== Ox.getClassName() && "PBRMaterial" !== Ox.getClassName() || (Kx = !!Ox.realtimeFiltering, hx = Ox.realtimeFilteringQuality || 0), (0, yx.Z)(xx, xx.environmentTexture, Hx, Kx, hx, !0);
            for (const xx in Hx) Hx[xx] && rx.push("#define " + xx);
            Hx.USEIRRADIANCEMAP || rx.push("#define SPHERICAL_HARMONICS");
            const cx = xx.postProcessRenderPipelineManager.supportedPipelines.find((xx => "IBLShadowsRenderPipeline" === xx.getClassName()));
            if (cx) {
              const xx = cx;
              xx._getAccumulatedTexture() && (rx.push("#define IBL_SHADOW_TEXTURE"), xx.coloredShadows && rx.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (rx.push("#define OBJECT_ID"), rx.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (rx.push("#define MESH_BLEND_TAG"), rx.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && rx.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && rx.push("#define ENCODE_NORMAL"), hx.useBones && hx.computeBonesUsingShaders && hx.skeleton ? (Kx.push(Ex.k.MatricesIndicesKind), Kx.push(Ex.k.MatricesWeightsKind), hx.numBoneInfluencers > 4 && (Kx.push(Ex.k.MatricesIndicesExtraKind), Kx.push(Ex.k.MatricesWeightsExtraKind)), rx.push("#define NUM_BONE_INFLUENCERS " + hx.numBoneInfluencers), rx.push("#define BONETEXTURE " + hx.skeleton.isUsingTextureForMatrices), rx.push("#define BonesPerMesh " + (hx.skeleton.bones.length + 1))) : (rx.push("#define NUM_BONE_INFLUENCERS 0"), rx.push("#define BONETEXTURE false"), rx.push("#define BonesPerMesh 0"));
        const tx = hx.morphTargetManager ? (0, yx.R)(hx.morphTargetManager, rx, Kx, hx, !0, !0, !1, cx, Jx, !1) : 0;
        Hx && (rx.push("#define INSTANCES"), (0, yx.Ab)(Kx, this._enableVelocity || this._enableVelocityLinear), xx.getRenderingMesh().hasThinInstances && rx.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? rx.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : rx.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, DH.k)(Ox, this._scene, rx);
        const Sx = this._scene.rj(),
          Dx = xx._getDrawWrapper(void 0, !0),
          ox = Dx.defines,
          ix = rx.join("\n");
        return ox !== ix && Dx.setEffect(Sx.createEffect("geometry", {
          attributes: Kx,
          uniformsNames: EH,
          samplers: pH,
          defines: ix,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: tx
          },
          shaderLanguage: this.shaderLanguage
        }, Sx), ix), Dx.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(xx) {
        if (this._enableObjectId && 1 !== xx) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== xx) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = xx
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.rj().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.oN.rj()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.oN.rj().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const xx = [],
          Hx = [];
        let Ox = 0;
        return this._enableDepth && (this._depthIndex = Ox, Ox++, xx.push("gBuffer_Depth"), Hx.push(this._textureTypesAndFormats[RH.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = Ox, Ox++, xx.push("gBuffer_Normal"), Hx.push(this._textureTypesAndFormats[RH.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = Ox, Ox++, xx.push("gBuffer_Position"), Hx.push(this._textureTypesAndFormats[RH.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = Ox, Ox++, xx.push("gBuffer_Velocity"), Hx.push(this._textureTypesAndFormats[RH.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = Ox, Ox++, xx.push("gBuffer_VelocityLinear"), Hx.push(this._textureTypesAndFormats[RH.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = Ox, Ox++, xx.push("gBuffer_Reflectivity"), Hx.push(this._textureTypesAndFormats[RH.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = Ox, Ox++, xx.push("gBuffer_ScreenspaceDepth"), Hx.push(this._textureTypesAndFormats[RH.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = Ox, Ox++, xx.push("gBuffer_Irradiance"), Hx.push(this._textureTypesAndFormats[RH.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = Ox, Ox++, xx.push("gBuffer_ObjectId"), Hx.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = Ox, Ox++, xx.push("gBuffer_MeshBlendTag"), Hx.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [Ox, xx, Hx]
      }
      _createRenderTargets() {
        const xx = this._scene.rj(),
          [Hx, Ox, rx] = this._assignRenderTargetIndices(),
          Kx = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8);
        if (xx.getCaps().drawBuffersExtension && Hx > Kx) throw new Error(`GeometryBufferRenderer: ${Hx} color attachments were requested, but this engine supports at most ${Kx}`);
        let cx = 0;
        xx._caps.textureFloat && xx._caps.textureFloatLinearFiltering ? cx = 1 : xx._caps.textureHalfFloat && xx._caps.textureHalfFloatLinearFiltering && (cx = 2);
        const Jx = this._getRenderTargetDimensions(),
          tx = [],
          Sx = [],
          Dx = [];
        for (const hx of rx) hx ? (tx.push(hx.textureType), Sx.push(hx.textureFormat), Dx.push(hx.samplingMode ?? 2)) : (tx.push(cx), Sx.push(5), Dx.push(2));
        if (this._normalsAreUnsigned = 11 === tx[RH.NORMAL_TEXTURE_TYPE] || 13 === tx[RH.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new mH("gBuffer", Jx, Hx, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: tx,
            formats: Sx,
            samplingModes: Dx,
            depthTextureFormat: this._depthFormat
          }, Ox.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = bx.c.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = bx.c.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const ox = [!0],
          ix = [!1],
          Xx = [!0];
        for (let hx = 1; hx < Hx; ++hx) ox.push(!0), Xx.push(!1), ix.push(!0);
        const Ix = xx.buildTextureLayout(ox),
          jx = xx.buildTextureLayout(ix),
          Nx = xx.buildTextureLayout(Xx);
        this._multiRenderTarget.onClearObservable.add((xx => {
          const Hx = this.useSpecificClearForDepthTexture ? jx : Ix;
          xx.clearAttachments(this._clearColor, Hx, !0, !0, !0), this.useSpecificClearForDepthTexture && xx.clearAttachments(this._clearDepthColor, Nx, !0, !1, !1), xx.bindAttachments(Ix)
        })), this._resizeObserver = xx.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Ax = xx => {
          const Hx = xx.getRenderingMesh(),
            Ox = xx.getEffectiveMesh(),
            rx = this._scene,
            Kx = rx.rj(),
            cx = xx.Sj();
          if (!cx) return;
          if (Ox._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[Ox.uniqueId] && (this._previousTransformationMatrices[Ox.uniqueId] = {
              Ki: px.b.Identity(),
              viewProjection: rx.getTransformMatrix()
            }, Hx.skeleton)) {
            const xx = Hx.skeleton.getTransformMatrices(Hx);
            this._previousBonesTransformationMatrices[Hx.uniqueId] = this._copyBonesTransformationMatrices(xx, new Float32Array(xx.length))
          }
          const Jx = Hx._getInstancesRenderList(xx._id, !!xx.getReplacementMesh());
          if (Jx.mustReturn) return;
          const tx = Kx.getCaps().instancedArrays && (null !== Jx.visibleInstances[xx._id] || Hx.hasThinInstances),
            Sx = Ox.getWorldMatrix();
          if (this.isReady(xx, tx)) {
            const Dx = xx._getDrawWrapper();
            if (!Dx) return;
            const ox = Dx.effect;
            let ix;
            Kx.enableEffect(Dx), tx || Hx._bind(xx, ox, cx.fillMode), this._useUbo ? ((0, yx.u)(ox, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (ox.setMatrix("viewProjection", rx.getTransformMatrix()), ox.setMatrix("view", rx.getViewMatrix()), this._scene.bindEyePosition(ox, "vEyePosition"));
            if (Hx._instanceDataStorage.isFrozen || !cx.backFaceCulling && null === cx.sideOrientation) ix = Hx._effectiveSideOrientation;
            else {
              const xx = Ox._getWorldMatrixDeterminant();
              ix = cx._getEffectiveOrientation(Hx), xx < 0 && (ix = ix === hx.b.ClockWiseSideOrientation ? hx.b.CounterClockWiseSideOrientation : hx.b.ClockWiseSideOrientation)
            }
            if (cx._preBind(Dx, ix), cx.needAlphaTestingForMesh(Ox)) {
              const xx = cx.getAlphaTestTexture();
              xx && (ox.setTexture("diffuseSampler", xx), ox.setMatrix("diffuseMatrix", xx.getTextureMatrix()), ox.setFloat("alphaCutOff", cx.alphaCutOff ?? .4))
            }
            if ((cx.bumpTexture || cx.normalTexture || cx.geometryNormalTexture) && rx.rj().getCaps().standardDerivatives && Cx.b.BumpTextureEnabled) {
              const xx = cx.bumpTexture || cx.normalTexture || cx.geometryNormalTexture;
              ox.setFloat3("vBumpInfos", xx.coordinatesIndex, 1 / xx.level, cx.parallaxScaleBias), ox.setMatrix("bumpMatrix", xx.getTextureMatrix()), ox.setTexture("bumpSampler", xx), ox.setFloat2("vTangentSpaceParams", cx.invertNormalMapX ? -1 : 1, cx.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === cx.getClassName()) null !== cx.metallicRoughnessTexture && (ox.setTexture("reflectivitySampler", cx.metallicRoughnessTexture), ox.setMatrix("reflectivityMatrix", cx.metallicRoughnessTexture.getTextureMatrix())), null !== cx.metallic && ox.setFloat("metallic", cx.metallic), null !== cx.roughness && ox.setFloat("glossiness", 1 - cx.roughness), null !== cx.baseTexture && (ox.setTexture("albedoSampler", cx.baseTexture), ox.setMatrix("albedoMatrix", cx.baseTexture.getTextureMatrix())), null !== cx.baseColor && ox.setColor3("albedoColor", cx.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === cx.getClassName()) null !== cx.specularGlossinessTexture ? (ox.setTexture("reflectivitySampler", cx.specularGlossinessTexture), ox.setMatrix("reflectivityMatrix", cx.specularGlossinessTexture.getTextureMatrix())) : null !== cx.specularColor && ox.setColor3("reflectivityColor", cx.specularColor), null !== cx.glossiness && ox.setFloat("glossiness", cx.glossiness);
            else if ("PBRMaterial" === cx.getClassName()) null !== cx.metallicTexture && (ox.setTexture("reflectivitySampler", cx.metallicTexture), ox.setMatrix("reflectivityMatrix", cx.metallicTexture.getTextureMatrix())), null !== cx.metallic && ox.setFloat("metallic", cx.metallic), null !== cx.roughness && ox.setFloat("glossiness", 1 - cx.roughness), null !== cx.roughness || null !== cx.metallic || null !== cx.metallicTexture ? (null !== cx.albedoTexture && (ox.setTexture("albedoSampler", cx.albedoTexture), ox.setMatrix("albedoMatrix", cx.albedoTexture.getTextureMatrix())), null !== cx.albedoColor && ox.setColor3("albedoColor", cx.albedoColor)) : (null !== cx.reflectivityTexture ? (ox.setTexture("reflectivitySampler", cx.reflectivityTexture), ox.setMatrix("reflectivityMatrix", cx.reflectivityTexture.getTextureMatrix())) : null !== cx.reflectivityColor && ox.setColor3("reflectivityColor", cx.reflectivityColor), null !== cx.microSurface && ox.setFloat("glossiness", cx.microSurface));
            else if ("StandardMaterial" === cx.getClassName()) null !== cx.specularTexture && (ox.setTexture("reflectivitySampler", cx.specularTexture), ox.setMatrix("reflectivityMatrix", cx.specularTexture.getTextureMatrix())), null !== cx.specularColor && ox.setColor3("reflectivityColor", cx.specularColor);
            else if ("OpenPBRMaterial" === cx.getClassName()) {
              const xx = cx;
              xx._useRoughnessFromMetallicTextureGreen && xx.baseMetalnessTexture ? (ox.setTexture("reflectivitySampler", xx.baseMetalnessTexture), ox.setMatrix("reflectivityMatrix", xx.baseMetalnessTexture.getTextureMatrix())) : xx.baseMetalnessTexture ? (ox.setTexture("metallicSampler", xx.baseMetalnessTexture), ox.setMatrix("metallicMatrix", xx.baseMetalnessTexture.getTextureMatrix())) : xx.specularRoughnessTexture && (ox.setTexture("roughnessSampler", xx.specularRoughnessTexture), ox.setMatrix("roughnessMatrix", xx.specularRoughnessTexture.getTextureMatrix())), ox.setFloat("metallic", xx.baseMetalness), ox.setFloat("glossiness", 1 - xx.specularRoughness), null !== xx.baseColorTexture && (ox.setTexture("albedoSampler", xx.baseColorTexture), ox.setMatrix("albedoMatrix", xx.baseColorTexture.getTextureMatrix())), null !== xx.baseColor && ox.setColor3("albedoColor", xx.baseColor)
            }
            if (this._enableIrradiance && rx.environmentTexture) {
              const xx = rx.environmentTexture,
                Hx = rx.postProcessRenderPipelineManager.supportedPipelines.find((xx => "IBLShadowsRenderPipeline" === xx.getClassName()));
              if (Hx) {
                const xx = Hx._getAccumulatedTexture();
                xx && (ox.setTexture("iblShadowSampler", xx), ox.setFloat2("shadowTextureSize", xx.getSize().width, xx.getSize().height))
              }
              if (ox.setMatrix("reflectionMatrix", xx.getReflectionTextureMatrix()), ox.setFloat2("vReflectionInfos", xx.level * rx.iblIntensity, 0), ox.setTexture("reflectionSampler", xx), xx.irradianceTexture && (ox.setTexture("irradianceSampler", xx.irradianceTexture), xx.irradianceTexture._dominantDirection && ox.setVector3("vReflectionDominantDirection", xx.irradianceTexture._dominantDirection)), xx.sphericalPolynomial) {
                const Hx = xx.sphericalPolynomial;
                if (Hx.preScaledHarmonics) {
                  const xx = Hx.preScaledHarmonics;
                  ox.setVector3("vSphericalL00", xx.l00), ox.setVector3("vSphericalL1_1", xx.l1_1), ox.setVector3("vSphericalL10", xx.l10), ox.setVector3("vSphericalL11", xx.l11), ox.setVector3("vSphericalL2_2", xx.l2_2), ox.setVector3("vSphericalL2_1", xx.l2_1), ox.setVector3("vSphericalL20", xx.l20), ox.setVector3("vSphericalL21", xx.l21), ox.setVector3("vSphericalL22", xx.l22)
                } else ox.setFloat3("vSphericalX", Hx.x.x, Hx.x.y, Hx.x.z), ox.setFloat3("vSphericalY", Hx.y.x, Hx.y.y, Hx.y.z), ox.setFloat3("vSphericalZ", Hx.z.x, Hx.z.y, Hx.z.z), ox.setFloat3("vSphericalXX_ZZ", Hx.xx.x - Hx.zz.x, Hx.xx.y - Hx.zz.y, Hx.xx.z - Hx.zz.z), ox.setFloat3("vSphericalYY_ZZ", Hx.yy.x - Hx.zz.x, Hx.yy.y - Hx.zz.y, Hx.yy.z - Hx.zz.z), ox.setFloat3("vSphericalZZ", Hx.zz.x, Hx.zz.y, Hx.zz.z), ox.setFloat3("vSphericalXY", Hx.xy.x, Hx.xy.y, Hx.xy.z), ox.setFloat3("vSphericalYZ", Hx.yz.x, Hx.yz.y, Hx.yz.z), ox.setFloat3("vSphericalZX", Hx.zx.x, Hx.zx.y, Hx.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === cx.getClassName()) {
                const xx = cx;
                ox.setFloat("vSubsurfaceWeight", xx.subsurfaceWeight), xx.subsurfaceWeightTexture && (ox.setTexture("subsurfaceWeightSampler", xx.subsurfaceWeightTexture), ox.setMatrix("subsurfaceWeightMatrix", xx.subsurfaceWeightTexture.getTextureMatrix())), ox.setFloat("vTransmissionWeight", xx.transmissionWeight), xx.transmissionWeightTexture && (ox.setTexture("transmissionWeightSampler", xx.transmissionWeightTexture), ox.setMatrix("transmissionWeightMatrix", xx.transmissionWeightTexture.getTextureMatrix())), ox.setFloat("vTransmissionScatterAnisotropy", xx.transmissionScatterAnisotropy), ox.setFloat("vSubsurfaceScatterAnisotropy", xx.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, DH.h)(ox, cx, this._scene), Hx.useBones && Hx.computeBonesUsingShaders && Hx.skeleton) {
              const xx = Hx.skeleton;
              if (xx.isUsingTextureForMatrices && ox.getUniformIndex("boneTextureInfo") > -1) {
                const Ox = xx.getTransformMatrixTexture(Hx);
                ox.setTexture("boneSampler", Ox), ox.setFloat2("boneTextureInfo", xx._textureWidth, xx._textureHeight)
              } else ox.setMatrices("mBones", Hx.skeleton.getTransformMatrices(Hx));
              (this._enableVelocity || this._enableVelocityLinear) && ox.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Hx.uniqueId])
            }
            if ((0, yx.q)(Hx, ox), Hx.morphTargetManager && Hx.morphTargetManager.isUsingTextureForTargets && Hx.morphTargetManager._bind(ox), (this._enableVelocity || this._enableVelocityLinear) && (ox.setMatrix("previousWorld", this._previousTransformationMatrices[Ox.uniqueId].Ki), ox.setMatrix("previousViewProjection", this._previousTransformationMatrices[Ox.uniqueId].viewProjection)), this._enableObjectId) {
              let xx = Hx.uniqueId;
              if (this.objectIdProvider) xx = (0, XH.h)(Hx, this.objectIdProvider);
              else if (xx > 16777215) throw new Error(`Invalid geometry object ID ${xx} for mesh "${Hx.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              ox.setFloat("objectId", xx)
            }
            if (this._enableMeshBlendTag) {
              const xx = this.meshBlendTagProvider ? (0, XH.e)(Hx, this.meshBlendTagProvider) : Hx.meshBlendingTag;
              ox.setInt("meshBlendTag", xx)
            }
            tx && Hx.hasThinInstances && ox.setMatrix("world", Sx), Hx._processRendering(Ox, xx, ox, cx.fillMode, Jx, tx, ((xx, Hx) => {
              xx || ox.setMatrix("world", Hx)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[Ox.uniqueId].Ki = Sx.clone(), this._previousTransformationMatrices[Ox.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Hx.skeleton && this._copyBonesTransformationMatrices(Hx.skeleton.getTransformMatrices(Hx), this._previousBonesTransformationMatrices[Ox.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Hx, Ox, rx) => {
          if ((rx || 0 === Ox) && Hx.YG)
            for (let Kx = 0; Kx < Hx.YG.length; ++Kx) {
              const Ox = Hx.YG[Kx],
                rx = Ox.Sj(),
                hx = Ox.getRenderingMesh();
              if (!rx) continue;
              const cx = hx._getInstancesRenderList(Ox._id, !!Ox.getReplacementMesh()),
                Jx = xx.getCaps().instancedArrays && (null !== cx.visibleInstances[Ox._id] || hx.hasThinInstances);
              if (!this.isReady(Ox, Jx)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Hx, Ox, rx, Kx) => {
          let hx;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.rj().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Kx.length) {
            for (xx.setColorWrite(!1), hx = 0; hx < Kx.length; hx++) Ax(Kx.data[hx]);
            xx.setColorWrite(!0)
          }
          for (hx = 0; hx < Hx.length; hx++) Ax(Hx.data[hx]);
          for (xx.setDepthWrite(!1), hx = 0; hx < Ox.length; hx++) Ax(Ox.data[hx]);
          if (this.renderTransparentMeshes)
            for (hx = 0; hx < rx.length; hx++) Ax(rx.data[hx]);
          xx.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const xx = this._scene.rj();
        return {
          width: Math.max(1, Math.floor(xx.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(xx.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(xx, Hx) {
        for (let Ox = 0; Ox < xx.length; Ox++) Hx[Ox] = xx[Ox];
        return Hx
      }
    }
    RH.ForceGLSL = !1, RH.DEPTH_TEXTURE_TYPE = 0, RH.NORMAL_TEXTURE_TYPE = 1, RH.POSITION_TEXTURE_TYPE = 2, RH.VELOCITY_TEXTURE_TYPE = 3, RH.REFLECTIVITY_TEXTURE_TYPE = 4, RH.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, RH.VELOCITY_LINEAR_TEXTURE_TYPE = 6, RH.IRRADIANCE_TEXTURE_TYPE = 7, RH.OBJECT_ID_TEXTURE_TYPE = 8, RH.MESH_BLEND_TAG_TEXTURE_TYPE = 9, RH._SceneComponentInitialization = xx => {
      throw (0, AH.k)("GeometryBufferRendererSceneComponent")
    };
    var UH = Ox(39478);
    const qH = {
      effect: null,
      subMesh: null
    };

    function LH(xx) {
      if ("number" === typeof xx) return 1;
      if (xx instanceof px.m) return 2;
      if (xx instanceof px.n || xx instanceof wx.e) return 3;
      if (xx instanceof px.o || xx instanceof wx.g) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class VH {
      populateVectorFromLinkedProperties(xx) {
        const Hx = LH(xx);
        for (const Ox in this.linkedProperties) {
          const xx = this.linkedProperties[Ox],
            rx = xx.numComponents;
          if (Hx < rx || xx.targetUniformComponentOffset > Hx - rx) return void(1 == rx ? dx.d.Error(`Float property ${xx.name} has an offset that is too large.`) : dx.d.Error(`Vector${rx} property ${xx.name} won't fit in Vector${Hx} or has an offset that is too large.`));
          "number" === typeof xx.value ? VH._tmpArray[xx.targetUniformComponentOffset] = xx.value : xx.value.toArray(VH._tmpArray, xx.targetUniformComponentOffset)
        }
        xx.zo(VH._tmpArray)
      }
      constructor(xx, Hx) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = xx, this.numComponents = Hx
      }
    }
    VH._tmpArray = [0, 0, 0, 0];
    class wH {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = xx, this.targetUniformName = Ox, this.defaultValue = Hx, this.value = Hx, this.targetUniformComponentNum = rx, this.targetUniformComponentOffset = Kx, this.requiredDefine = hx
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : LH(this.defaultValue)
      }
    }
    class BH {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(xx, Hx, Ox) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = xx, this.samplerPrefix = Hx, this.textureDefine = Ox
      }
    }
    class ZH extends((0, jH.c)((0, IH.e)(Rx.b))) {}
    class gH extends(function(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(ZH)) {}
    class CH extends((0, Bx.d)(gH)) {
      constructor(xx) {
        super(xx), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class kH extends((0, NH.b)(gx.d)) {}
    let yH = (() => {
        var xx, Hx, rx, Kx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Mx, Qx, mx, sx, ex, Rx, Ux, qx, Lx, Bx, gx, vx, xH, HH, OH, rH, KH, hH, cH, JH, tH, SH, IH, jH, NH, AH, fH, TH, aH, PH, zH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, UH, LH, ZH, gH, yH, vH, xO, HO, OO, rO, KO, hO, cO, JO, tO, SO, DO, oO, iO, XO, IO, jO, NO, AO, fO, TO, aO, PO, zO, WO, YO, FO, uO, dO, GO;
        let bO, MO, QO, mO, sO, nO, lO, eO, pO, EO, RO, UO, qO, LO, VO, wO, BO, ZO, gO, CO, kO, yO, vO, xr, Hr, Or, rr, Kr, hr, cr, Jr, tr, Sr, Dr, or, ir, Xr, Ir, jr, Nr, Ar, fr, Tr, ar, Pr, zr, Wr, Yr, Fr, ur, dr, Gr, br, Mr, Qr, mr, sr, nr, lr, er, pr, Er, Rr, Ur, qr, Lr, Vr, wr, Br, Zr, gr, Cr, kr, yr, vr, xK, HK, OK, rK, KK, hK, cK, JK, tK, SK, DK, oK, iK, XK, IK, jK, NK, AK, fK, TK, aK, PK, zK, WK, YK, FK, uK, dK, GK, bK, MK = kH,
          QK = [],
          mK = [],
          sK = [],
          nK = [],
          lK = [],
          eK = [],
          pK = [],
          EK = [],
          RK = [],
          UK = [],
          qK = [],
          LK = [],
          VK = [],
          wK = [],
          BK = [],
          ZK = [],
          gK = [],
          CK = [],
          kK = [],
          yK = [],
          vK = [],
          xh = [],
          Hh = [],
          Oh = [],
          rh = [],
          Kh = [],
          hh = [],
          ch = [],
          Jh = [],
          th = [],
          Sh = [],
          Dh = [],
          oh = [],
          ih = [],
          Xh = [],
          Ih = [],
          jh = [],
          Nh = [],
          Ah = [],
          fh = [],
          Th = [],
          ah = [],
          Ph = [],
          zh = [],
          Wh = [],
          Yh = [],
          Fh = [],
          uh = [],
          dh = [],
          Gh = [],
          bh = [],
          Mh = [],
          Qh = [],
          mh = [],
          sh = [],
          nh = [],
          lh = [],
          eh = [],
          ph = [],
          Eh = [],
          Rh = [],
          Uh = [],
          qh = [],
          Lh = [],
          Vh = [],
          wh = [],
          Bh = [],
          Zh = [],
          gh = [],
          Ch = [],
          kh = [],
          yh = [],
          vh = [],
          xc = [],
          Hc = [],
          Oc = [],
          rc = [],
          Kc = [],
          hc = [],
          cc = [],
          Jc = [],
          tc = [],
          Sc = [],
          Dc = [],
          oc = [],
          ic = [],
          Xc = [],
          Ic = [],
          jc = [],
          Nc = [],
          Ac = [],
          fc = [],
          Tc = [],
          ac = [],
          Pc = [],
          zc = [],
          Wc = [],
          Yc = [],
          Fc = [],
          uc = [],
          dc = [],
          Gc = [],
          bc = [],
          Mc = [],
          Qc = [],
          mc = [],
          sc = [],
          nc = [],
          lc = [],
          ec = [],
          pc = [],
          Ec = [],
          Rc = [],
          Uc = [],
          qc = [],
          Lc = [],
          Vc = [],
          wc = [],
          Bc = [],
          Zc = [],
          gc = [],
          Cc = [],
          kc = [],
          yc = [],
          vc = [],
          xJ = [],
          HJ = [],
          OJ = [],
          rJ = [],
          KJ = [],
          hJ = [],
          cJ = [],
          JJ = [],
          tJ = [],
          SJ = [],
          DJ = [],
          oJ = [],
          iJ = [],
          XJ = [],
          IJ = [],
          jJ = [],
          NJ = [],
          AJ = [],
          fJ = [],
          TJ = [],
          aJ = [],
          PJ = [],
          zJ = [],
          WJ = [],
          YJ = [],
          FJ = [],
          uJ = [],
          dJ = [],
          GJ = [],
          bJ = [],
          MJ = [],
          QJ = [],
          mJ = [],
          sJ = [],
          nJ = [],
          lJ = [],
          eJ = [],
          pJ = [],
          EJ = [],
          RJ = [],
          UJ = [],
          qJ = [],
          LJ = [],
          VJ = [],
          wJ = [],
          BJ = [],
          ZJ = [],
          gJ = [],
          CJ = [],
          kJ = [],
          yJ = [],
          vJ = [],
          xt = [],
          Ht = [],
          Ot = [],
          rt = [],
          Kt = [],
          ht = [],
          ct = [],
          Jt = [],
          tt = [],
          St = [],
          Dt = [],
          ot = [],
          it = [],
          Xt = [],
          It = [],
          jt = [],
          Nt = [],
          At = [],
          ft = [],
          Tt = [],
          Pt = [],
          zt = [],
          Wt = [],
          Yt = [],
          Ft = [],
          ut = [],
          dt = [],
          Gt = [];
        return xx = class extends MK {
          get baseWeight() {
            return (0, Fx.d)(this, Hx, "f")
          }
          set baseWeight(xx) {
            (0, Fx.e)(this, Hx, xx, "f")
          }
          get baseWeightTexture() {
            return (0, Fx.d)(this, rx, "f")
          }
          set baseWeightTexture(xx) {
            (0, Fx.e)(this, rx, xx, "f")
          }
          get baseColor() {
            return (0, Fx.d)(this, Kx, "f")
          }
          set baseColor(xx) {
            (0, Fx.e)(this, Kx, xx, "f")
          }
          get baseColorTexture() {
            return (0, Fx.d)(this, cx, "f")
          }
          set baseColorTexture(xx) {
            (0, Fx.e)(this, cx, xx, "f")
          }
          get baseDiffuseRoughness() {
            return (0, Fx.d)(this, Jx, "f")
          }
          set baseDiffuseRoughness(xx) {
            (0, Fx.e)(this, Jx, xx, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, Fx.d)(this, tx, "f")
          }
          set baseDiffuseRoughnessTexture(xx) {
            (0, Fx.e)(this, tx, xx, "f")
          }
          get baseMetalness() {
            return (0, Fx.d)(this, Sx, "f")
          }
          set baseMetalness(xx) {
            (0, Fx.e)(this, Sx, xx, "f")
          }
          get baseMetalnessTexture() {
            return (0, Fx.d)(this, Dx, "f")
          }
          set baseMetalnessTexture(xx) {
            (0, Fx.e)(this, Dx, xx, "f")
          }
          get specularWeight() {
            return (0, Fx.d)(this, ox, "f")
          }
          set specularWeight(xx) {
            (0, Fx.e)(this, ox, xx, "f")
          }
          get specularWeightTexture() {
            return (0, Fx.d)(this, ix, "f")
          }
          set specularWeightTexture(xx) {
            (0, Fx.e)(this, ix, xx, "f")
          }
          get specularColor() {
            return (0, Fx.d)(this, Xx, "f")
          }
          set specularColor(xx) {
            (0, Fx.e)(this, Xx, xx, "f")
          }
          get specularColorTexture() {
            return (0, Fx.d)(this, Ix, "f")
          }
          set specularColorTexture(xx) {
            (0, Fx.e)(this, Ix, xx, "f")
          }
          get specularRoughness() {
            return (0, Fx.d)(this, jx, "f")
          }
          set specularRoughness(xx) {
            (0, Fx.e)(this, jx, xx, "f")
          }
          get specularRoughnessTexture() {
            return (0, Fx.d)(this, Nx, "f")
          }
          set specularRoughnessTexture(xx) {
            (0, Fx.e)(this, Nx, xx, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, Fx.d)(this, Ax, "f")
          }
          set specularRoughnessAnisotropy(xx) {
            (0, Fx.e)(this, Ax, xx, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, Fx.d)(this, fx, "f")
          }
          set specularRoughnessAnisotropyTexture(xx) {
            (0, Fx.e)(this, fx, xx, "f")
          }
          get specularIor() {
            return (0, Fx.d)(this, Tx, "f")
          }
          set specularIor(xx) {
            (0, Fx.e)(this, Tx, xx, "f")
          }
          get transmissionWeight() {
            return (0, Fx.d)(this, ax, "f")
          }
          set transmissionWeight(xx) {
            (0, Fx.e)(this, ax, xx, "f")
          }
          get transmissionWeightTexture() {
            return (0, Fx.d)(this, Px, "f")
          }
          set transmissionWeightTexture(xx) {
            (0, Fx.e)(this, Px, xx, "f")
          }
          get transmissionColor() {
            return (0, Fx.d)(this, zx, "f")
          }
          set transmissionColor(xx) {
            (0, Fx.e)(this, zx, xx, "f")
          }
          get transmissionColorTexture() {
            return (0, Fx.d)(this, Wx, "f")
          }
          set transmissionColorTexture(xx) {
            (0, Fx.e)(this, Wx, xx, "f")
          }
          get transmissionDepth() {
            return (0, Fx.d)(this, Yx, "f")
          }
          set transmissionDepth(xx) {
            (0, Fx.e)(this, Yx, xx, "f")
          }
          get transmissionDepthTexture() {
            return (0, Fx.d)(this, Mx, "f")
          }
          set transmissionDepthTexture(xx) {
            (0, Fx.e)(this, Mx, xx, "f")
          }
          get transmissionScatter() {
            return (0, Fx.d)(this, Qx, "f")
          }
          set transmissionScatter(xx) {
            (0, Fx.e)(this, Qx, xx, "f")
          }
          get transmissionScatterTexture() {
            return (0, Fx.d)(this, mx, "f")
          }
          set transmissionScatterTexture(xx) {
            (0, Fx.e)(this, mx, xx, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, Fx.d)(this, sx, "f")
          }
          set transmissionScatterAnisotropy(xx) {
            (0, Fx.e)(this, sx, xx, "f")
          }
          get transmissionDispersionScale() {
            return (0, Fx.d)(this, ex, "f")
          }
          set transmissionDispersionScale(xx) {
            (0, Fx.e)(this, ex, xx, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, Fx.d)(this, Rx, "f")
          }
          set transmissionDispersionScaleTexture(xx) {
            (0, Fx.e)(this, Rx, xx, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, Fx.d)(this, Ux, "f")
          }
          set transmissionDispersionAbbeNumber(xx) {
            (0, Fx.e)(this, Ux, xx, "f")
          }
          get subsurfaceWeight() {
            return (0, Fx.d)(this, qx, "f")
          }
          set subsurfaceWeight(xx) {
            (0, Fx.e)(this, qx, xx, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, Fx.d)(this, Lx, "f")
          }
          set subsurfaceWeightTexture(xx) {
            (0, Fx.e)(this, Lx, xx, "f")
          }
          get subsurfaceColor() {
            return (0, Fx.d)(this, Bx, "f")
          }
          set subsurfaceColor(xx) {
            (0, Fx.e)(this, Bx, xx, "f")
          }
          get subsurfaceColorTexture() {
            return (0, Fx.d)(this, gx, "f")
          }
          set subsurfaceColorTexture(xx) {
            (0, Fx.e)(this, gx, xx, "f")
          }
          get subsurfaceRadius() {
            return (0, Fx.d)(this, vx, "f")
          }
          set subsurfaceRadius(xx) {
            (0, Fx.e)(this, vx, xx, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, Fx.d)(this, xH, "f")
          }
          set subsurfaceRadiusScale(xx) {
            (0, Fx.e)(this, xH, xx, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, Fx.d)(this, HH, "f")
          }
          set subsurfaceRadiusScaleTexture(xx) {
            (0, Fx.e)(this, HH, xx, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, Fx.d)(this, OH, "f")
          }
          set subsurfaceScatterAnisotropy(xx) {
            (0, Fx.e)(this, OH, xx, "f")
          }
          get coatWeight() {
            return (0, Fx.d)(this, rH, "f")
          }
          set coatWeight(xx) {
            (0, Fx.e)(this, rH, xx, "f")
          }
          get coatWeightTexture() {
            return (0, Fx.d)(this, KH, "f")
          }
          set coatWeightTexture(xx) {
            (0, Fx.e)(this, KH, xx, "f")
          }
          get coatColor() {
            return (0, Fx.d)(this, hH, "f")
          }
          set coatColor(xx) {
            (0, Fx.e)(this, hH, xx, "f")
          }
          get coatColorTexture() {
            return (0, Fx.d)(this, cH, "f")
          }
          set coatColorTexture(xx) {
            (0, Fx.e)(this, cH, xx, "f")
          }
          get coatRoughness() {
            return (0, Fx.d)(this, JH, "f")
          }
          set coatRoughness(xx) {
            (0, Fx.e)(this, JH, xx, "f")
          }
          get coatRoughnessTexture() {
            return (0, Fx.d)(this, tH, "f")
          }
          set coatRoughnessTexture(xx) {
            (0, Fx.e)(this, tH, xx, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, Fx.d)(this, SH, "f")
          }
          set coatRoughnessAnisotropy(xx) {
            (0, Fx.e)(this, SH, xx, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, Fx.d)(this, IH, "f")
          }
          set coatRoughnessAnisotropyTexture(xx) {
            (0, Fx.e)(this, IH, xx, "f")
          }
          get coatIor() {
            return (0, Fx.d)(this, jH, "f")
          }
          set coatIor(xx) {
            (0, Fx.e)(this, jH, xx, "f")
          }
          get coatDarkening() {
            return (0, Fx.d)(this, NH, "f")
          }
          set coatDarkening(xx) {
            (0, Fx.e)(this, NH, xx, "f")
          }
          get coatDarkeningTexture() {
            return (0, Fx.d)(this, AH, "f")
          }
          set coatDarkeningTexture(xx) {
            (0, Fx.e)(this, AH, xx, "f")
          }
          get fuzzWeight() {
            return (0, Fx.d)(this, fH, "f")
          }
          set fuzzWeight(xx) {
            (0, Fx.e)(this, fH, xx, "f")
          }
          get fuzzWeightTexture() {
            return (0, Fx.d)(this, TH, "f")
          }
          set fuzzWeightTexture(xx) {
            (0, Fx.e)(this, TH, xx, "f")
          }
          get fuzzColor() {
            return (0, Fx.d)(this, aH, "f")
          }
          set fuzzColor(xx) {
            (0, Fx.e)(this, aH, xx, "f")
          }
          get fuzzColorTexture() {
            return (0, Fx.d)(this, PH, "f")
          }
          set fuzzColorTexture(xx) {
            (0, Fx.e)(this, PH, xx, "f")
          }
          get fuzzRoughness() {
            return (0, Fx.d)(this, zH, "f")
          }
          set fuzzRoughness(xx) {
            (0, Fx.e)(this, zH, xx, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, Fx.d)(this, FH, "f")
          }
          set fuzzRoughnessTexture(xx) {
            (0, Fx.e)(this, FH, xx, "f")
          }
          get geometryThinWalled() {
            return (0, Fx.d)(this, uH, "f")
          }
          set geometryThinWalled(xx) {
            (0, Fx.e)(this, uH, xx, "f")
          }
          get geometryNormalTexture() {
            return (0, Fx.d)(this, dH, "f")
          }
          set geometryNormalTexture(xx) {
            (0, Fx.e)(this, dH, xx, "f")
          }
          get geometryTangent() {
            return (0, Fx.d)(this, GH, "f")
          }
          set geometryTangent(xx) {
            (0, Fx.e)(this, GH, xx, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(xx) {
            this.geometryTangent = new px.m(Math.cos(xx), Math.sin(xx))
          }
          get geometryTangentTexture() {
            return (0, Fx.d)(this, bH, "f")
          }
          set geometryTangentTexture(xx) {
            (0, Fx.e)(this, bH, xx, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, Fx.d)(this, MH, "f")
          }
          set geometryCoatNormalTexture(xx) {
            (0, Fx.e)(this, MH, xx, "f")
          }
          get geometryCoatTangent() {
            return (0, Fx.d)(this, QH, "f")
          }
          set geometryCoatTangent(xx) {
            (0, Fx.e)(this, QH, xx, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(xx) {
            this.geometryCoatTangent = new px.m(Math.cos(xx), Math.sin(xx))
          }
          get geometryCoatTangentTexture() {
            return (0, Fx.d)(this, mH, "f")
          }
          set geometryCoatTangentTexture(xx) {
            (0, Fx.e)(this, mH, xx, "f")
          }
          get geometryOpacity() {
            return (0, Fx.d)(this, sH, "f")
          }
          set geometryOpacity(xx) {
            (0, Fx.e)(this, sH, xx, "f")
          }
          get geometryOpacityTexture() {
            return (0, Fx.d)(this, nH, "f")
          }
          set geometryOpacityTexture(xx) {
            (0, Fx.e)(this, nH, xx, "f")
          }
          get geometryThickness() {
            return (0, Fx.d)(this, lH, "f")
          }
          set geometryThickness(xx) {
            (0, Fx.e)(this, lH, xx, "f")
          }
          get geometryThicknessTexture() {
            return (0, Fx.d)(this, eH, "f")
          }
          set geometryThicknessTexture(xx) {
            (0, Fx.e)(this, eH, xx, "f")
          }
          get emissionLuminance() {
            return (0, Fx.d)(this, pH, "f")
          }
          set emissionLuminance(xx) {
            (0, Fx.e)(this, pH, xx, "f")
          }
          get emissionColor() {
            return (0, Fx.d)(this, EH, "f")
          }
          set emissionColor(xx) {
            (0, Fx.e)(this, EH, xx, "f")
          }
          get emissionColorTexture() {
            return (0, Fx.d)(this, UH, "f")
          }
          set emissionColorTexture(xx) {
            (0, Fx.e)(this, UH, xx, "f")
          }
          get thinFilmWeight() {
            return (0, Fx.d)(this, LH, "f")
          }
          set thinFilmWeight(xx) {
            (0, Fx.e)(this, LH, xx, "f")
          }
          get thinFilmWeightTexture() {
            return (0, Fx.d)(this, ZH, "f")
          }
          set thinFilmWeightTexture(xx) {
            (0, Fx.e)(this, ZH, xx, "f")
          }
          get thinFilmThickness() {
            return (0, Fx.d)(this, gH, "f")
          }
          set thinFilmThickness(xx) {
            (0, Fx.e)(this, gH, xx, "f")
          }
          get thinFilmThicknessMin() {
            return (0, Fx.d)(this, yH, "f")
          }
          set thinFilmThicknessMin(xx) {
            (0, Fx.e)(this, yH, xx, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, Fx.d)(this, vH, "f")
          }
          set thinFilmThicknessTexture(xx) {
            (0, Fx.e)(this, vH, xx, "f")
          }
          get thinFilmIor() {
            return (0, Fx.d)(this, xO, "f")
          }
          set thinFilmIor(xx) {
            (0, Fx.e)(this, xO, xx, "f")
          }
          get ambientOcclusionTexture() {
            return (0, Fx.d)(this, HO, "f")
          }
          set ambientOcclusionTexture(xx) {
            (0, Fx.e)(this, HO, xx, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(xx) {
            this._sssQuality !== xx && (this._sssQuality = xx, this.prx(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(xx) {
            this._sssIrradianceTexture !== xx && (this._sssIrradianceTexture = xx, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(xx) {
            this._sssDepthTexture !== xx && (this._sssDepthTexture = xx, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, Fx.d)(this, OO, "f")
          }
          set directIntensity(xx) {
            (0, Fx.e)(this, OO, xx, "f")
          }
          get environmentIntensity() {
            return (0, Fx.d)(this, rO, "f")
          }
          set environmentIntensity(xx) {
            (0, Fx.e)(this, rO, xx, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, Fx.d)(this, KO, "f")
          }
          set useSpecularWeightFromTextureAlpha(xx) {
            (0, Fx.e)(this, KO, xx, "f")
          }
          get forceAlphaTest() {
            return (0, Fx.d)(this, hO, "f")
          }
          set forceAlphaTest(xx) {
            (0, Fx.e)(this, hO, xx, "f")
          }
          get alphaCutOff() {
            return (0, Fx.d)(this, cO, "f")
          }
          set alphaCutOff(xx) {
            (0, Fx.e)(this, cO, xx, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, Fx.d)(this, JO, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(xx) {
            (0, Fx.e)(this, JO, xx, "f")
          }
          get useAmbientInGrayScale() {
            return (0, Fx.d)(this, tO, "f")
          }
          set useAmbientInGrayScale(xx) {
            (0, Fx.e)(this, tO, xx, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(wx.e.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === hx.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(xx) {
            xx !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? hx.b.LIGHTFALLOFF_PHYSICAL : hx.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === hx.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(xx) {
            xx !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? hx.b.LIGHTFALLOFF_GLTF : hx.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, Fx.d)(this, SO, "f")
          }
          set useObjectSpaceNormalMap(xx) {
            (0, Fx.e)(this, SO, xx, "f")
          }
          get useParallax() {
            return (0, Fx.d)(this, DO, "f")
          }
          set useParallax(xx) {
            (0, Fx.e)(this, DO, xx, "f")
          }
          get useParallaxOcclusion() {
            return (0, Fx.d)(this, oO, "f")
          }
          set useParallaxOcclusion(xx) {
            (0, Fx.e)(this, oO, xx, "f")
          }
          get parallaxScaleBias() {
            return (0, Fx.d)(this, iO, "f")
          }
          set parallaxScaleBias(xx) {
            (0, Fx.e)(this, iO, xx, "f")
          }
          get disableLighting() {
            return (0, Fx.d)(this, XO, "f")
          }
          set disableLighting(xx) {
            (0, Fx.e)(this, XO, xx, "f")
          }
          get forceIrradianceInFragment() {
            return (0, Fx.d)(this, IO, "f")
          }
          set forceIrradianceInFragment(xx) {
            (0, Fx.e)(this, IO, xx, "f")
          }
          get maxSimultaneousLights() {
            return (0, Fx.d)(this, jO, "f")
          }
          set maxSimultaneousLights(xx) {
            (0, Fx.e)(this, jO, xx, "f")
          }
          get invertNormalMapX() {
            return (0, Fx.d)(this, NO, "f")
          }
          set invertNormalMapX(xx) {
            (0, Fx.e)(this, NO, xx, "f")
          }
          get invertNormalMapY() {
            return (0, Fx.d)(this, AO, "f")
          }
          set invertNormalMapY(xx) {
            (0, Fx.e)(this, AO, xx, "f")
          }
          get twoSidedLighting() {
            return (0, Fx.d)(this, fO, "f")
          }
          set twoSidedLighting(xx) {
            (0, Fx.e)(this, fO, xx, "f")
          }
          get useAlphaFresnel() {
            return (0, Fx.d)(this, TO, "f")
          }
          set useAlphaFresnel(xx) {
            (0, Fx.e)(this, TO, xx, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, Fx.d)(this, aO, "f")
          }
          set useLinearAlphaFresnel(xx) {
            (0, Fx.e)(this, aO, xx, "f")
          }
          get environmentBRDFTexture() {
            return (0, Fx.d)(this, PO, "f")
          }
          set environmentBRDFTexture(xx) {
            (0, Fx.e)(this, PO, xx, "f")
          }
          get forceNormalForward() {
            return (0, Fx.d)(this, zO, "f")
          }
          set forceNormalForward(xx) {
            (0, Fx.e)(this, zO, xx, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, Fx.d)(this, WO, "f")
          }
          set enableSpecularAntiAliasing(xx) {
            (0, Fx.e)(this, WO, xx, "f")
          }
          get useHorizonOcclusion() {
            return (0, Fx.d)(this, YO, "f")
          }
          set useHorizonOcclusion(xx) {
            (0, Fx.e)(this, YO, xx, "f")
          }
          get useRadianceOcclusion() {
            return (0, Fx.d)(this, FO, "f")
          }
          set useRadianceOcclusion(xx) {
            (0, Fx.e)(this, FO, xx, "f")
          }
          get unlit() {
            return (0, Fx.d)(this, uO, "f")
          }
          set unlit(xx) {
            (0, Fx.e)(this, uO, xx, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Fx.d)(this, dO, "f")
          }
          set applyDecalMapAfterDetailMap(xx) {
            (0, Fx.e)(this, dO, xx, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(xx) {
            this._backgroundRefractionTexture = xx, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(xx) {
            this._refractionHighQualityBlur !== xx && (this._refractionHighQualityBlur = xx, this.prx(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(xx) {
            this._realTimeFiltering = xx, this.prx(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(xx) {
            this._realTimeFilteringQuality = xx, this.prx(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(xx) {
            this._fuzzSampleNumber = xx, this.prx(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, Fx.d)(this, GO, "f")
          }
          set debugMode(xx) {
            (0, Fx.e)(this, GO, xx, "f")
          }
          constructor(Ox, ux) {
            super(Ox, ux, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), Hx.set(this, ((0, Fx.k)(this, QK), (0, Fx.k)(this, mK, void 0))), this._baseWeight = ((0, Fx.k)(this, sK), new wH("base_weight", 1, "vBaseWeight", 1)), rx.set(this, (0, Fx.k)(this, nK, void 0)), this._baseWeightTexture = ((0, Fx.k)(this, lK), new BH("base_weight", "baseWeight", "BASE_WEIGHT")), Kx.set(this, (0, Fx.k)(this, eK, void 0)), this._baseColor = ((0, Fx.k)(this, pK), new wH("base_color", wx.e.White(), "vBaseColor", 4)), cx.set(this, (0, Fx.k)(this, EK, void 0)), this._baseColorTexture = ((0, Fx.k)(this, RK), new BH("base_color", "baseColor", "BASE_COLOR")), Jx.set(this, (0, Fx.k)(this, UK, void 0)), this._baseDiffuseRoughness = ((0, Fx.k)(this, qK), new wH("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), tx.set(this, (0, Fx.k)(this, LK, void 0)), this._baseDiffuseRoughnessTexture = ((0, Fx.k)(this, VK), new BH("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), Sx.set(this, (0, Fx.k)(this, wK, void 0)), this._baseMetalness = ((0, Fx.k)(this, BK), new wH("base_metalness", 0, "vReflectanceInfo", 4, 0)), Dx.set(this, (0, Fx.k)(this, ZK, void 0)), this._baseMetalnessTexture = ((0, Fx.k)(this, gK), new BH("base_metalness", "baseMetalness", "BASE_METALNESS")), ox.set(this, (0, Fx.k)(this, CK, void 0)), this._specularWeight = ((0, Fx.k)(this, kK), new wH("specular_weight", 1, "vReflectanceInfo", 4, 3)), ix.set(this, (0, Fx.k)(this, yK, void 0)), this._specularWeightTexture = ((0, Fx.k)(this, vK), new BH("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), Xx.set(this, (0, Fx.k)(this, xh, void 0)), this._specularColor = ((0, Fx.k)(this, Hh), new wH("specular_color", wx.e.White(), "vSpecularColor", 4)), Ix.set(this, (0, Fx.k)(this, Oh, void 0)), this._specularColorTexture = ((0, Fx.k)(this, rh), new BH("specular_color", "specularColor", "SPECULAR_COLOR")), jx.set(this, (0, Fx.k)(this, Kh, void 0)), this._specularRoughness = ((0, Fx.k)(this, hh), new wH("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Nx.set(this, (0, Fx.k)(this, ch, void 0)), this._specularRoughnessTexture = ((0, Fx.k)(this, Jh), new BH("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Ax.set(this, (0, Fx.k)(this, th, void 0)), this._specularRoughnessAnisotropy = ((0, Fx.k)(this, Sh), new wH("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), fx.set(this, (0, Fx.k)(this, Dh, void 0)), this._specularRoughnessAnisotropyTexture = ((0, Fx.k)(this, oh), new BH("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Tx.set(this, (0, Fx.k)(this, ih, void 0)), this._specularIor = ((0, Fx.k)(this, Xh), new wH("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), ax.set(this, (0, Fx.k)(this, Ih, void 0)), this._transmissionWeight = ((0, Fx.k)(this, jh), new wH("transmission_weight", 0, "vTransmissionWeight", 1)), Px.set(this, (0, Fx.k)(this, Nh, void 0)), this._transmissionWeightTexture = ((0, Fx.k)(this, Ah), new BH("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), zx.set(this, (0, Fx.k)(this, fh, void 0)), this._transmissionColor = ((0, Fx.k)(this, Th), new wH("transmission_color", wx.e.White(), "vTransmissionColor", 3, 0)), Wx.set(this, (0, Fx.k)(this, ah, void 0)), this._transmissionColorTexture = ((0, Fx.k)(this, Ph), new BH("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Yx.set(this, (0, Fx.k)(this, zh, void 0)), this._transmissionDepth = ((0, Fx.k)(this, Wh), new wH("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Mx.set(this, (0, Fx.k)(this, Yh, void 0)), this._transmissionDepthTexture = ((0, Fx.k)(this, Fh), new BH("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Qx.set(this, (0, Fx.k)(this, uh, void 0)), this._transmissionScatter = ((0, Fx.k)(this, dh), new wH("transmission_scatter", wx.e.Black(), "vTransmissionScatter", 3, 0)), mx.set(this, (0, Fx.k)(this, Gh, void 0)), this._transmissionScatterTexture = ((0, Fx.k)(this, bh), new BH("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), sx.set(this, (0, Fx.k)(this, Mh, void 0)), this._transmissionScatterAnisotropy = ((0, Fx.k)(this, Qh), new wH("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), ex.set(this, (0, Fx.k)(this, mh, void 0)), this._transmissionDispersionScale = ((0, Fx.k)(this, sh), new wH("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Rx.set(this, (0, Fx.k)(this, nh, void 0)), this._transmissionDispersionScaleTexture = ((0, Fx.k)(this, lh), new BH("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), Ux.set(this, (0, Fx.k)(this, eh, void 0)), this._transmissionDispersionAbbeNumber = ((0, Fx.k)(this, ph), new wH("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), qx.set(this, (0, Fx.k)(this, Eh, void 0)), this._subsurfaceWeight = ((0, Fx.k)(this, Rh), new wH("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Lx.set(this, (0, Fx.k)(this, Uh, void 0)), this._subsurfaceWeightTexture = ((0, Fx.k)(this, qh), new BH("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Bx.set(this, (0, Fx.k)(this, Lh, void 0)), this._subsurfaceColor = ((0, Fx.k)(this, Vh), new wH("subsurface_color", new wx.e(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), gx.set(this, (0, Fx.k)(this, wh, void 0)), this._subsurfaceColorTexture = ((0, Fx.k)(this, Bh), new BH("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), vx.set(this, (0, Fx.k)(this, Zh, void 0)), this._subsurfaceRadius = ((0, Fx.k)(this, gh), new wH("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), xH.set(this, (0, Fx.k)(this, Ch, void 0)), this._subsurfaceRadiusScale = ((0, Fx.k)(this, kh), new wH("subsurface_radius_scale", new wx.e(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), HH.set(this, (0, Fx.k)(this, yh, void 0)), this._subsurfaceRadiusScaleTexture = ((0, Fx.k)(this, vh), new BH("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), OH.set(this, (0, Fx.k)(this, xc, void 0)), this._subsurfaceScatterAnisotropy = ((0, Fx.k)(this, Hc), new wH("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), rH.set(this, (0, Fx.k)(this, Oc, void 0)), this._coatWeight = ((0, Fx.k)(this, rc), new wH("coat_weight", 0, "vCoatWeight", 1, 0)), KH.set(this, (0, Fx.k)(this, Kc, void 0)), this._coatWeightTexture = ((0, Fx.k)(this, hc), new BH("coat_weight", "coatWeight", "COAT_WEIGHT")), hH.set(this, (0, Fx.k)(this, cc, void 0)), this._coatColor = ((0, Fx.k)(this, Jc), new wH("coat_color", wx.e.White(), "vCoatColor", 3, 0)), cH.set(this, (0, Fx.k)(this, tc, void 0)), this._coatColorTexture = ((0, Fx.k)(this, Sc), new BH("coat_color", "coatColor", "COAT_COLOR")), JH.set(this, (0, Fx.k)(this, Dc, void 0)), this._coatRoughness = ((0, Fx.k)(this, oc), new wH("coat_roughness", 0, "vCoatRoughness", 1, 0)), tH.set(this, (0, Fx.k)(this, ic, void 0)), this._coatRoughnessTexture = ((0, Fx.k)(this, Xc), new BH("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), SH.set(this, (0, Fx.k)(this, Ic, void 0)), this._coatRoughnessAnisotropy = ((0, Fx.k)(this, jc), new wH("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), IH.set(this, (0, Fx.k)(this, Nc, void 0)), this._coatRoughnessAnisotropyTexture = ((0, Fx.k)(this, Ac), new BH("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), jH.set(this, (0, Fx.k)(this, fc, void 0)), this._coatIor = ((0, Fx.k)(this, Tc), new wH("coat_ior", 1.5, "vCoatIor", 1, 0)), NH.set(this, (0, Fx.k)(this, ac, void 0)), this._coatDarkening = ((0, Fx.k)(this, Pc), new wH("coat_darkening", 1, "vCoatDarkening", 1, 0)), AH.set(this, (0, Fx.k)(this, zc, void 0)), this._coatDarkeningTexture = ((0, Fx.k)(this, Wc), new BH("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, fH.set(this, (0, Fx.k)(this, Yc, void 0)), this._fuzzWeight = ((0, Fx.k)(this, Fc), new wH("fuzz_weight", 0, "vFuzzWeight", 1, 0)), TH.set(this, (0, Fx.k)(this, uc, void 0)), this._fuzzWeightTexture = ((0, Fx.k)(this, dc), new BH("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), aH.set(this, (0, Fx.k)(this, Gc, void 0)), this._fuzzColor = ((0, Fx.k)(this, bc), new wH("fuzz_color", wx.e.White(), "vFuzzColor", 3, 0)), PH.set(this, (0, Fx.k)(this, Mc, void 0)), this._fuzzColorTexture = ((0, Fx.k)(this, Qc), new BH("fuzz_color", "fuzzColor", "FUZZ_COLOR")), zH.set(this, (0, Fx.k)(this, mc, void 0)), this._fuzzRoughness = ((0, Fx.k)(this, sc), new wH("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), FH.set(this, (0, Fx.k)(this, nc, void 0)), this._fuzzRoughnessTexture = ((0, Fx.k)(this, lc), new BH("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), uH.set(this, (0, Fx.k)(this, ec, void 0)), this._geometryThinWalled = ((0, Fx.k)(this, pc), new wH("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), dH.set(this, (0, Fx.k)(this, Ec, void 0)), this._geometryNormalTexture = ((0, Fx.k)(this, Rc), new BH("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), GH.set(this, (0, Fx.k)(this, Uc, void 0)), this._geometryTangent = ((0, Fx.k)(this, qc), new wH("geometry_tangent", new px.m(1, 0), "vSpecularAnisotropy", 3, 0)), bH.set(this, (0, Fx.k)(this, Lc, void 0)), this._geometryTangentTexture = ((0, Fx.k)(this, Vc), new BH("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), MH.set(this, (0, Fx.k)(this, wc, void 0)), this._geometryCoatNormalTexture = ((0, Fx.k)(this, Bc), new BH("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), QH.set(this, (0, Fx.k)(this, Zc, void 0)), this._geometryCoatTangent = ((0, Fx.k)(this, gc), new wH("geometry_coat_tangent", new px.m(1, 0), "vGeometryCoatTangent", 2, 0)), mH.set(this, (0, Fx.k)(this, Cc, void 0)), this._geometryCoatTangentTexture = ((0, Fx.k)(this, kc), new BH("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), sH.set(this, (0, Fx.k)(this, yc, void 0)), this._geometryOpacity = ((0, Fx.k)(this, vc), new wH("geometry_opacity", 1, "vBaseColor", 4, 3)), nH.set(this, (0, Fx.k)(this, xJ, void 0)), this._geometryOpacityTexture = ((0, Fx.k)(this, HJ), new BH("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), lH.set(this, (0, Fx.k)(this, OJ, void 0)), this._geometryThickness = ((0, Fx.k)(this, rJ), new wH("geometry_thickness", 0, "vGeometryThickness", 1, 0)), eH.set(this, (0, Fx.k)(this, KJ, void 0)), this._geometryThicknessTexture = ((0, Fx.k)(this, hJ), new BH("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), pH.set(this, (0, Fx.k)(this, cJ, void 0)), this._emissionLuminance = ((0, Fx.k)(this, JJ), new wH("emission_luminance", 1, "vLightingIntensity", 4, 1)), EH.set(this, (0, Fx.k)(this, tJ, void 0)), this._emissionColor = ((0, Fx.k)(this, SJ), new wH("emission_color", wx.e.Black(), "vEmissionColor", 3)), UH.set(this, (0, Fx.k)(this, DJ, void 0)), this._emissionColorTexture = ((0, Fx.k)(this, oJ), new BH("emission_color", "emissionColor", "EMISSION_COLOR")), LH.set(this, (0, Fx.k)(this, iJ, void 0)), this._thinFilmWeight = ((0, Fx.k)(this, XJ), new wH("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), ZH.set(this, (0, Fx.k)(this, IJ, void 0)), this._thinFilmWeightTexture = ((0, Fx.k)(this, jJ), new BH("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), gH.set(this, (0, Fx.k)(this, NJ, void 0)), this._thinFilmThickness = ((0, Fx.k)(this, AJ), new wH("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), yH.set(this, (0, Fx.k)(this, fJ, void 0)), this._thinFilmThicknessMin = ((0, Fx.k)(this, TJ), new wH("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), vH.set(this, (0, Fx.k)(this, aJ, void 0)), this._thinFilmThicknessTexture = ((0, Fx.k)(this, PJ), new BH("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), xO.set(this, (0, Fx.k)(this, zJ, void 0)), this._thinFilmIor = ((0, Fx.k)(this, WJ), new wH("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), HO.set(this, (0, Fx.k)(this, YJ, void 0)), this._ambientOcclusionTexture = ((0, Fx.k)(this, FJ), new BH("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = xx.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, OO.set(this, (0, Fx.k)(this, uJ, 1)), rO.set(this, ((0, Fx.k)(this, dJ), (0, Fx.k)(this, GJ, 1))), KO.set(this, ((0, Fx.k)(this, bJ), (0, Fx.k)(this, MJ, !1))), hO.set(this, ((0, Fx.k)(this, QJ), (0, Fx.k)(this, mJ, !1))), cO.set(this, ((0, Fx.k)(this, sJ), (0, Fx.k)(this, nJ, .4))), JO.set(this, ((0, Fx.k)(this, lJ), (0, Fx.k)(this, eJ, !1))), tO.set(this, ((0, Fx.k)(this, pJ), (0, Fx.k)(this, EJ, !1))), SO.set(this, ((0, Fx.k)(this, RJ), (0, Fx.k)(this, UJ, !1))), DO.set(this, ((0, Fx.k)(this, qJ), (0, Fx.k)(this, LJ, !1))), oO.set(this, ((0, Fx.k)(this, VJ), (0, Fx.k)(this, wJ, !1))), iO.set(this, ((0, Fx.k)(this, BJ), (0, Fx.k)(this, ZJ, .05))), XO.set(this, ((0, Fx.k)(this, gJ), (0, Fx.k)(this, CJ, !1))), IO.set(this, ((0, Fx.k)(this, kJ), (0, Fx.k)(this, yJ, !1))), jO.set(this, ((0, Fx.k)(this, vJ), (0, Fx.k)(this, xt, 4))), NO.set(this, ((0, Fx.k)(this, Ht), (0, Fx.k)(this, Ot, !1))), AO.set(this, ((0, Fx.k)(this, rt), (0, Fx.k)(this, Kt, !1))), fO.set(this, ((0, Fx.k)(this, ht), (0, Fx.k)(this, ct, !1))), TO.set(this, ((0, Fx.k)(this, Jt), (0, Fx.k)(this, tt, !1))), aO.set(this, ((0, Fx.k)(this, St), (0, Fx.k)(this, Dt, !1))), PO.set(this, ((0, Fx.k)(this, ot), (0, Fx.k)(this, it, null))), zO.set(this, ((0, Fx.k)(this, Xt), (0, Fx.k)(this, It, !1))), WO.set(this, ((0, Fx.k)(this, jt), (0, Fx.k)(this, Nt, !1))), YO.set(this, ((0, Fx.k)(this, At), (0, Fx.k)(this, ft, !0))), FO.set(this, ((0, Fx.k)(this, Tt), (0, Fx.k)(this, Pt, !0))), uO.set(this, ((0, Fx.k)(this, zt), (0, Fx.k)(this, Wt, !1))), dO.set(this, ((0, Fx.k)(this, Yt), (0, Fx.k)(this, Ft, !1))), this._lightingInfos = ((0, Fx.k)(this, ut), new px.o(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = hx.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Gx.i(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, GO.set(this, (0, Fx.k)(this, dt, 0)), this.debugLimit = ((0, Fx.k)(this, Gt), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = hx.b.MATERIAL_OPAQUE, this.qL() && !this.qL()?.rj().isWebGPU && this.qL().rj().mj < 2 && dx.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), xx._noiseTextures[this.qL().uniqueId] || (xx._noiseTextures[this.qL().uniqueId] = new bx.c(YH.h.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.qL(), !1, !0, 1), this.qL().gL.addOnce((() => {
              xx._noiseTextures[this.qL().uniqueId]?.dispose(), delete xx._noiseTextures[this.qL().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Cx.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Cx.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = lx(this.qL()), this._environmentFuzzBRDFTexture = nx(this.qL()), this.prePassConfiguration = new Vx.c, this._propertyList = {};
            for (const xx of Object.getOwnPropertyNames(this)) {
              const Hx = this[xx];
              Hx instanceof wH && (this._propertyList[xx] = Hx)
            }
            Object.keys(this._propertyList).forEach((xx => {
              const Hx = this._propertyList[xx];
              let Ox = this._uniformsList[Hx.targetUniformName];
              Ox ? Ox.numComponents !== Hx.targetUniformComponentNum ? dx.d.Error(`Uniform ${Hx.targetUniformName} already exists of size ${Ox.numComponents}, but trying to set it to ${Hx.targetUniformComponentNum}.`) : Ox.requiredDefine !== Hx.requiredDefine && (Ox.requiredDefine = void 0) : (Ox = new VH(Hx.targetUniformName, Hx.targetUniformComponentNum), Ox.requiredDefine = Hx.requiredDefine, this._uniformsList[Hx.targetUniformName] = Ox), "" === Ox.firstLinkedKey && (Ox.firstLinkedKey = Hx.name), Ox.linkedProperties[Hx.name] = Hx
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const xx of Object.getOwnPropertyNames(this)) {
              const Hx = this[xx];
              Hx instanceof BH && (this._samplersList[xx] = Hx)
            }
            for (const xx in this._samplersList) {
              const Hx = this._samplersList[xx].textureDefine;
              this._samplerDefines[Hx] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Hx + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Hx + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Cx.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Cx.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          getClassName() {
            return "OpenPBRMaterial"
          }
          get transparencyMode() {
            return this._transparencyMode
          }
          set transparencyMode(xx) {
            this._transparencyMode !== xx && (this._transparencyMode = xx, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== hx.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(xx) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(xx)
          }
          clone(Hx) {
            let Ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Kx = WH.c.Clone((() => new xx(Hx, this.qL())), this, {
              cloneTexturesOnlyOnce: Ox
            });
            return Kx.id = Hx, Kx.name = Hx, this.stencil.copyTo(Kx.stencil), this._clonePlugins(Kx, rx), Kx
          }
          serialize() {
            const xx = super.serialize();
            return xx.customType = "BABYLON.OpenPBRMaterial", xx
          }
          static Parse(Hx, Ox, rx) {
            const Kx = WH.c.Parse((() => new xx(Hx.name, Ox)), Hx, Ox, rx);
            return Hx.stencil && Kx.stencil.parse(Hx.stencil, Ox, rx), hx.b._ParsePlugins(Hx, Kx, Ox, rx), Kx
          }
          forceCompilation(xx, Hx, Ox) {
            const rx = {
              clipPlane: !1,
              useInstances: !1,
              ...Ox
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const Ox = new CH({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Kx = this._prepareEffect(xx, xx, Ox, void 0, void 0, rx.useInstances, rx.clipPlane);
              this._onEffectCreatedObservable && (qH.effect = Kx, qH.subMesh = null, this._onEffectCreatedObservable.notifyObservers(qH)), Kx.isReady() ? Hx && Hx(this) : Kx.onCompileObservable.add((() => {
                Hx && Hx(this)
              }))
            })()
          }
          isReadyForSubMesh(Hx, Ox, rx) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Kx = Ox._drawWrapper;
            if (Kx.effect && this.isFrozen && Kx._wasPreviouslyReady && Kx._wasPreviouslyUsingInstances === rx) return !0;
            Ox.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Ox.materialDefines = new CH({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const hx = Ox.materialDefines;
            if (this._isReadyForSubMesh(Ox)) return !0;
            const cx = this.qL(),
              Jx = cx.rj();
            if (hx._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, cx.texturesEnabled)) {
              for (const xx in this._samplersList) {
                const Hx = this._samplersList[xx];
                if (Hx.value && !Hx.value.isReadyOrNotBlocking()) return !1
              }
              const Hx = this._getRadianceTexture();
              if (Hx && Cx.b.ReflectionTextureEnabled) {
                if (!Hx.isReadyOrNotBlocking()) return !1;
                if (Hx.irradianceTexture) {
                  if (!Hx.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Hx.sphericalPolynomial && Hx.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Cx.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Cx.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Cx.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (xx._noiseTextures[cx.uniqueId] && !xx._noiseTextures[cx.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = hx, this._eventInfo.subMesh = Ox, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (hx._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (hx.AREALIGHTUSED)
              for (let xx = 0; xx < Hx.lightSources.length; xx++)
                if (!Hx.lightSources[xx]._isReady()) return !1;
            if (Jx.getCaps().standardDerivatives || Hx.isVerticesDataPresent(Ex.k.NormalKind) || (Hx.createNormals(!0), dx.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Hx.name)), !(0, yx.c)(cx, Hx, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const tx = Ox.effect,
              Sx = hx._areLightsDisposed,
              Dx = this._prepareEffect(Hx, Ox.getRenderingMesh(), hx, this.onCompiled, this.onError, rx, null);
            let ox = !1;
            if (Dx)
              if (this._onEffectCreatedObservable && (qH.effect = Dx, qH.subMesh = Ox, this._onEffectCreatedObservable.notifyObservers(qH)), this.allowShaderHotSwapping && tx && !Dx.isReady()) {
                if (hx.markAsUnprocessed(), ox = this.isFrozen, Sx) return hx._areLightsDisposed = !0, !1
              } else cx.resetCachedMaterial(), Ox.setEffect(Dx, hx, this._materialContext);
            return !(!Ox.effect || !Ox.effect.isReady()) && (hx._renderId = cx.getRenderId(), Kx._wasPreviouslyReady = !ox, Kx._wasPreviouslyUsingInstances = !!rx, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const xx = this._uniformBuffer;
            xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("vLightingIntensity", 4), xx.addUniform("pointSize", 1), xx.addUniform("vDebugMode", 2), xx.addUniform("renderTargetSize", 2), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), xx.addUniform("backgroundRefractionMatrix", 16), xx.addUniform("vBackgroundRefractionInfos", 3), (0, yx.qb)(xx, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Hx => {
              xx.addUniform(Hx.name, Hx.numComponents)
            })), Object.values(this._samplersList).forEach((Hx => {
              xx.addUniform(Hx.samplerInfoName, 2), xx.addUniform(Hx.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(xx, Hx, Ox, rx) {
            if (0 === this.geometryThickness) xx.updateFloat("vGeometryThickness", 0);
            else {
              rx.getRenderingMesh().getWorldMatrix().decompose(px.j.hj[0]);
              const Hx = Math.max(Math.abs(px.j.hj[0].x), Math.abs(px.j.hj[0].y), Math.abs(px.j.hj[0].z));
              xx.updateFloat("vGeometryThickness", this.geometryThickness * Hx)
            }
          }
          bindForSubMesh(Hx, Ox, rx) {
            const Kx = this.qL(),
              hx = rx.materialDefines;
            if (!hx) return;
            const cx = rx.effect;
            if (!cx) return;
            this._activeEffect = cx, Ox.getMeshUniformBuffer().bindToEffect(cx, "Mesh"), Ox.transferToEffect(Hx);
            const Jx = Kx.rj();
            this._uniformBuffer.bindToEffect(cx, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Kx, Ox, Hx, this.isFrozen), XH.c.Bind(Jx.currentRenderPassId, this._activeEffect, Ox, Hx, this);
            const tx = Kx.activeCamera;
            tx ? this._uniformBuffer.updateFloat4("cameraInfo", tx.minZ, tx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Sx = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Sx[0], Sx[1], Sx[2], Sx[3]), this._eventInfo.subMesh = rx, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), hx.OBJECTSPACE_NORMALMAP && (Hx.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Dx = this._mustRebind(Kx, cx, rx, Ox.visibility),
              ox = Jx._features.needToAlwaysBindUniformBuffers;
            (0, yx.f)(Ox, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, oH.c)(this._activeEffect, this._vertexPullingMetadata);
            const ix = this._uniformBuffer;
            if (Dx) {
              this.bindViewProjection(cx);
              const Hx = this._getRadianceTexture();
              if (!ix.useUbo || !this.isFrozen || !ix.isSync || rx._drawWrapper._forceRebindOnNextCall) {
                if (Kx.texturesEnabled) {
                  for (const xx in this._samplersList) {
                    const Hx = this._samplersList[xx];
                    Hx.value && (ix.updateFloat2(Hx.samplerInfoName, Hx.value.coordinatesIndex, Hx.value.level), (0, yx.x)(Hx.value, ix, Hx.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Kx._mirroredCameraPosition ? ix.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ix.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, yx.i)(Kx, hx, ix, wx.e.White(), Hx, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && ix.updateFloat("pointSize", this.pointSize);
                const xx = this._uniformsArray;
                for (let Hx = 0, Ox = xx.length; Hx < Ox; Hx++) {
                  const Ox = xx[Hx];
                  (void 0 === Ox.requiredDefine || hx[Ox.requiredDefine]) && (4 === Ox.numComponents ? (Ox.populateVectorFromLinkedProperties(px.j.Vector4[0]), ix.updateVector4(Ox.name, px.j.Vector4[0])) : 3 === Ox.numComponents ? (Ox.populateVectorFromLinkedProperties(px.j.hj[0]), ix.updateVector3(Ox.name, px.j.hj[0])) : 2 === Ox.numComponents ? (Ox.populateVectorFromLinkedProperties(px.j.Vector2[0]), ix.updateFloat2(Ox.name, px.j.Vector2[0].x, px.j.Vector2[0].y)) : 1 === Ox.numComponents && ix.updateFloat(Ox.name, Ox.linkedProperties[Ox.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Kx.environmentIntensity, this._lightingInfos.w = 1, ix.updateVector4("vLightingIntensity", this._lightingInfos), ix.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Kx.texturesEnabled) {
                for (const xx in this._samplersList) {
                  const Hx = this._samplersList[xx];
                  Hx.value && ix.setTexture(Hx.samplerName, Hx.value)
                }
                if ((0, yx.j)(Kx, hx, ix, Hx, this.realTimeFiltering), hx.ENVIRONMENTBRDF && ix.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), hx.FUZZENVIRONMENTBRDF && ix.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), hx.REFRACTED_BACKGROUND && (ix.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), ix.MHx("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), px.j.hj[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), ix.updateVector3("vBackgroundRefractionInfos", px.j.hj[1])), (hx.ANISOTROPIC || hx.FUZZ || hx.REFRACTED_BACKGROUND || hx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && ix.setTexture("blueNoiseSampler", xx._noiseTextures[this.qL().uniqueId]), hx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const xx = this.sssIrradianceTexture.getSize().width,
                    Hx = this.sssIrradianceTexture.getSize().height;
                  ix.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), ix.setTexture("sceneDepthSampler", this.sssDepthTexture), ix.updateFloat2("renderTargetSize", xx, Hx)
                }
              }
              this.qL().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Ox) && this.qL().depthPeelingRenderer.bind(cx), this._eventInfo.subMesh = rx, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, DH.h)(this._activeEffect, this, Kx), this.bindEyePosition(cx)
            } else ox && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Kx, Kx.rj(), rx), !Dx && this.isFrozen && !ox || !Kx.lightsEnabled || this._disableLighting || (0, yx.k)(Kx, Ox, this._activeEffect, hx, this._maxSimultaneousLights), !Dx && this.isFrozen || (this.bindView(cx), (0, yx.g)(Kx, Ox, this._activeEffect, !0), hx.NUM_MORPH_INFLUENCERS && (0, yx.q)(Ox, this._activeEffect), hx.BAKED_VERTEX_ANIMATION_TEXTURE && Ox.bakedVertexAnimationManager?.bind(cx, hx.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, yx.m)(hx, this._activeEffect, Kx)), this._afterBind(Ox, this._activeEffect, rx), ix.update()
          }
          getAnimatables() {
            const xx = super.getAnimatables();
            for (const Hx in this._samplersList) {
              const Ox = this._samplersList[Hx];
              Ox.value && Ox.value.animations && Ox.value.animations.length > 0 && xx.push(Ox.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && xx.push(this._radianceTexture), xx
          }
          getActiveTextures() {
            const xx = super.getActiveTextures();
            for (const Hx in this._samplersList) {
              const Ox = this._samplersList[Hx];
              Ox.value && xx.push(Ox.value)
            }
            return this._radianceTexture && xx.push(this._radianceTexture), xx
          }
          hasTexture(xx) {
            if (super.hasTexture(xx)) return !0;
            for (const Hx in this._samplersList) {
              if (this._samplersList[Hx].value === xx) return !0
            }
            return this._radianceTexture === xx
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(xx, Hx) {
            if (this._breakShaderLoadedCheck = !0, Hx) {
              this._environmentBRDFTexture && this.qL().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.qL().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const xx in this._samplersList) {
                const Hx = this._samplersList[xx];
                Hx.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, Hx)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.qL().environmentTexture
          }
          _prepareEffect(Hx, Ox, rx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Hx, Ox, rx, cx, Jx), !rx.isDirty) return null;
            rx.markAsProcessed();
            const tx = this.qL().rj(),
              Sx = new kx.b;
            let Dx = 0;
            rx.USESPHERICALINVERTEX && Sx.addFallback(Dx++, "USESPHERICALINVERTEX"), rx.FOG && Sx.addFallback(Dx, "FOG"), rx.SPECULARAA && Sx.addFallback(Dx, "SPECULARAA"), rx.POINTSIZE && Sx.addFallback(Dx, "POINTSIZE"), rx.LOGARITHMICDEPTH && Sx.addFallback(Dx, "LOGARITHMICDEPTH"), rx.PARALLAX && Sx.addFallback(Dx, "PARALLAX"), rx.PARALLAX_RHS && Sx.addFallback(Dx, "PARALLAX_RHS"), rx.PARALLAXOCCLUSION && Sx.addFallback(Dx++, "PARALLAXOCCLUSION"), rx.ENVIRONMENTBRDF && Sx.addFallback(Dx++, "ENVIRONMENTBRDF"), rx.TANGENT && Sx.addFallback(Dx++, "TANGENT"), Dx = (0, yx.B)(rx, Sx, this._maxSimultaneousLights, Dx), rx.SPECULARTERM && Sx.addFallback(Dx++, "SPECULARTERM"), rx.USESPHERICALFROMREFLECTIONMAP && Sx.addFallback(Dx++, "USESPHERICALFROMREFLECTIONMAP"), rx.USEIRRADIANCEMAP && Sx.addFallback(Dx++, "USEIRRADIANCEMAP"), rx.NORMAL && Sx.addFallback(Dx++, "NORMAL"), rx.VERTEXCOLOR && Sx.addFallback(Dx++, "VERTEXCOLOR"), rx.MORPHTARGETS && Sx.addFallback(Dx++, "MORPHTARGETS"), rx.MULTIVIEW && Sx.addFallback(0, "MULTIVIEW");
            const ox = [Ex.k.PositionKind];
            rx.NORMAL && ox.push(Ex.k.NormalKind), rx.TANGENT && ox.push(Ex.k.TangentKind);
            for (let xx = 1; xx <= 6; ++xx) rx["UV" + xx] && ox.push(`uv${1===xx?"":xx}`);
            rx.VERTEXCOLOR && ox.push(Ex.k.ColorKind), (0, yx.I)(ox, Hx, rx, Sx), (0, yx.J)(ox, rx), (0, yx.N)(ox, Hx, rx), (0, yx.F)(ox, Hx, rx);
            let ix = "openpbr";
            const Xx = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const xx in this._uniformsList) Xx.push(xx);
            const Ix = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            rx.FUZZENVIRONMENTBRDF && Ix.push("environmentFuzzBrdfSampler"), rx.REFRACTED_BACKGROUND && Ix.push("backgroundRefractionSampler"), (rx.ANISOTROPIC || rx.FUZZ || rx.REFRACTED_BACKGROUND || rx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Ix.push("blueNoiseSampler"), rx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Ix.push("sceneIrradianceSampler"), Ix.push("sceneDepthSampler"));
            for (const xx in this._samplersList) {
              const Hx = this._samplersList[xx];
              Ix.push(Hx.samplerName), Xx.push(Hx.samplerInfoName), Xx.push(Hx.samplerMatrixName)
            }(0, yx.tb)(Xx, Ix, !0);
            const jx = ["Material", "Scene", "Mesh"],
              Nx = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: rx.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = Sx, this._eventInfo.fallbackRank = Dx, this._eventInfo.defines = rx, this._eventInfo.uniforms = Xx, this._eventInfo.attributes = ox, this._eventInfo.samplers = Ix, this._eventInfo.uniformBuffersNames = jx, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Hx, this._eventInfo.indexParameters = Nx, this._callbackPluginEventGeneric(128, this._eventInfo), XH.c.AddUniformsAndSamplers(Xx, Ix), Vx.c.AddUniforms(Xx), Vx.c.AddSamplers(Ix), (0, DH.e)(Xx), this._useVertexPulling) {
              const xx = Ox?.geometry;
              xx && (this._vertexPullingMetadata = (0, oH.f)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, Hx) => {
                Xx.push(`vp_${Hx}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Zx.c && (Zx.c.PrepareUniforms(Xx, rx), Zx.c.PrepareSamplers(Ix, rx)), (0, yx.wb)({
              uniformsNames: Xx,
              uniformBuffersNames: jx,
              samplers: Ix,
              defines: rx,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Ax = {};
            this.customShaderNameResolve && (ix = this.customShaderNameResolve(ix, Xx, jx, Ix, rx, ox, Ax));
            const fx = rx.toString(),
              Tx = tx.createEffect(ix, {
                attributes: ox,
                uniformsNames: Xx,
                uniformBuffersNames: jx,
                samplers: Ix,
                defines: fx,
                fallbacks: Sx,
                onCompiled: Kx,
                onError: hx,
                indexParameters: Nx,
                processFinalCode: Ax.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: rx.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, tx);
            return this._eventInfo.customCode = void 0, Tx
          }
          _prepareDefines(Hx, Ox, rx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              cx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Jx = Ox.hasThinInstances,
              tx = this.qL(),
              Sx = tx.rj();
            (0, yx.bb)(tx, Hx, rx, !0, this._maxSimultaneousLights, this._disableLighting), rx._needNormals = !0, (0, yx.ib)(tx, rx);
            const Dx = this.needAlphaBlendingForMesh(Hx) && this.qL().useOrderIndependentTransparency;
            if ((0, yx.ob)(tx, rx, this.canRenderToMRT && !Dx), (0, yx.lb)(tx, rx, Dx), XH.c.PrepareDefines(Sx.currentRenderPassId, Hx, rx), rx._areTexturesDirty) {
              rx._needUVs = !1;
              for (let xx = 1; xx <= 6; ++xx) rx["MAINUV" + xx] = !1;
              if (tx.texturesEnabled) {
                for (const Ox in this._samplersList) {
                  const xx = this._samplersList[Ox];
                  xx.value ? ((0, yx.db)(xx.value, rx, xx.textureDefine), rx[xx.textureDefine + "_GAMMA"] = xx.value.gammaSpace) : rx[xx.textureDefine] = !1
                }
                const xx = this._getRadianceTexture(),
                  Hx = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Sx.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, yx.Z)(tx, xx, rx, this.realTimeFiltering, this.realTimeFilteringQuality, !Hx), this._baseMetalnessTexture && (rx.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), rx.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, rx.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, rx.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, rx.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, rx.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, rx.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, rx.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, rx.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, rx.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, rx.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, rx.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Cx.b.DiffuseTextureEnabled ? (rx.PARALLAX = !0, rx.PARALLAX_RHS = tx.useRightHandedSystem, rx.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : rx.PARALLAX = !1, rx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (rx.PARALLAX = !1, rx.PARALLAX_RHS = !1, rx.PARALLAXOCCLUSION = !1, rx.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Cx.b.ReflectionTextureEnabled ? (rx.ENVIRONMENTBRDF = !0, rx.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (rx.ENVIRONMENTBRDF = !1, rx.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? rx.FUZZENVIRONMENTBRDF = !0 : rx.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  rx.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Cx.b.RefractionTextureEnabled, rx.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, rx.REFRACTED_LIGHTS = !0;
                  const xx = this._getRadianceTexture();
                  xx ? (rx.REFRACTED_ENVIRONMENT = Cx.b.RefractionTextureEnabled, rx.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.qL().useRightHandedSystem ? !xx.invertZ : xx.invertZ, rx.REFRACTED_ENVIRONMENT_LOCAL_CUBE = xx.isCube && xx.boundingBoxSize) : rx.REFRACTED_ENVIRONMENT = !1
                } else rx.REFRACTED_BACKGROUND = !1, rx.REFRACTED_LIGHTS = !1, rx.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? rx.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : rx.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === hx.b.LIGHTFALLOFF_STANDARD ? (rx.USEPHYSICALLIGHTFALLOFF = !1, rx.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === hx.b.LIGHTFALLOFF_GLTF ? (rx.USEPHYSICALLIGHTFALLOFF = !1, rx.USEGLTFLIGHTFALLOFF = !0) : (rx.USEPHYSICALLIGHTFALLOFF = !0, rx.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? rx.TWOSIDEDLIGHTING = !0 : rx.TWOSIDEDLIGHTING = !1, rx.MIRRORED = !!tx._mirroredCameraPosition, rx.SPECULARAA = Sx.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(rx._areTexturesDirty || rx._areMiscDirty) && (rx.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, rx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, rx.ALPHABLEND = this.needAlphaBlendingForMesh(Hx)), rx._areTexturesDirty && (rx.TEXTURE_REPETITION_MODE = Sx.version > 1 || Sx.isWebGPU ? this.textureRepetitionMode : 0), rx._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(rx), rx.FORCENORMALFORWARD = this._forceNormalForward, rx.RADIANCEOCCLUSION = this._useRadianceOcclusion, rx.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && xx._noiseTextures[tx.uniqueId] && Cx.b.ReflectionTextureEnabled ? (rx.ANISOTROPIC = !0, Hx.isVerticesDataPresent(Ex.k.TangentKind) || (rx._needUVs = !0, rx.MAINUV1 = !0), this._useGltfStyleAnisotropy && (rx.USE_GLTF_STYLE_ANISOTROPY = !0), rx.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, rx.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (rx.ANISOTROPIC = !1, rx.USE_GLTF_STYLE_ANISOTROPY = !1, rx.ANISOTROPIC_BASE = !1, rx.ANISOTROPIC_COAT = !1), rx.THIN_FILM = this.thinFilmWeight > 0, rx.IRIDESCENCE = this.thinFilmWeight > 0, rx.DISPERSION = this.transmissionDispersionScale > 0, rx.SCATTERING = this.hasScattering;
            if (rx.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, rx.TRANSMISSION_SLAB = this.transmissionWeight > 0, rx.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, rx.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !rx.PREPASS && (rx.SUBSURFACE_SLAB || rx.TRANSMISSION_SLAB_VOLUME)) {
              let xx = !1;
              if (!this.sssIrradianceTexture && tx.geometryBufferRenderer) {
                const Hx = tx.geometryBufferRenderer.getTextureIndex(RH.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = tx.geometryBufferRenderer.getGBuffer().textures[Hx], xx = !0
              }
              if (!this.sssDepthTexture && tx.geometryBufferRenderer) {
                const Hx = tx.geometryBufferRenderer.getTextureIndex(RH.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = tx.geometryBufferRenderer.getGBuffer().textures[Hx], xx = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (rx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, xx && (rx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            rx.FUZZ = this.fuzzWeight > 0 && Cx.b.ReflectionTextureEnabled, rx.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, rx.FUZZ ? (Hx.isVerticesDataPresent(Ex.k.TangentKind) || (rx._needUVs = !0, rx.MAINUV1 = !0), this._environmentFuzzBRDFTexture = nx(this.qL()), rx.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, rx.FUZZENVIRONMENTBRDF = !1, rx.FUZZ_IBL_SAMPLES = 0), rx._areMiscDirty && ((0, yx.eb)(Hx, tx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Hx), rx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Ox, this._isVertexOutputInvariant), rx.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Hx.isVerticesDataPresent(Ex.k.NormalKind), rx.DEBUGMODE = this._debugMode), (0, yx.W)(tx, Sx, this, rx, !!Kx, cx, Jx), this._eventInfo.defines = rx, this._eventInfo.mesh = Hx, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, yx.U)(Hx, rx, !0, !0, !0, this._transparencyMode !== hx.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Hx = new WeakMap, rx = new WeakMap, Kx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, tx = new WeakMap, Sx = new WeakMap, Dx = new WeakMap, ox = new WeakMap, ix = new WeakMap, Xx = new WeakMap, Ix = new WeakMap, jx = new WeakMap, Nx = new WeakMap, Ax = new WeakMap, fx = new WeakMap, Tx = new WeakMap, ax = new WeakMap, Px = new WeakMap, zx = new WeakMap, Wx = new WeakMap, Yx = new WeakMap, Mx = new WeakMap, Qx = new WeakMap, mx = new WeakMap, sx = new WeakMap, ex = new WeakMap, Rx = new WeakMap, Ux = new WeakMap, qx = new WeakMap, Lx = new WeakMap, Bx = new WeakMap, gx = new WeakMap, vx = new WeakMap, xH = new WeakMap, HH = new WeakMap, OH = new WeakMap, rH = new WeakMap, KH = new WeakMap, hH = new WeakMap, cH = new WeakMap, JH = new WeakMap, tH = new WeakMap, SH = new WeakMap, IH = new WeakMap, jH = new WeakMap, NH = new WeakMap, AH = new WeakMap, fH = new WeakMap, TH = new WeakMap, aH = new WeakMap, PH = new WeakMap, zH = new WeakMap, FH = new WeakMap, uH = new WeakMap, dH = new WeakMap, GH = new WeakMap, bH = new WeakMap, MH = new WeakMap, QH = new WeakMap, mH = new WeakMap, sH = new WeakMap, nH = new WeakMap, lH = new WeakMap, eH = new WeakMap, pH = new WeakMap, EH = new WeakMap, UH = new WeakMap, LH = new WeakMap, ZH = new WeakMap, gH = new WeakMap, yH = new WeakMap, vH = new WeakMap, xO = new WeakMap, HO = new WeakMap, OO = new WeakMap, rO = new WeakMap, KO = new WeakMap, hO = new WeakMap, cO = new WeakMap, JO = new WeakMap, tO = new WeakMap, SO = new WeakMap, DO = new WeakMap, oO = new WeakMap, iO = new WeakMap, XO = new WeakMap, IO = new WeakMap, jO = new WeakMap, NO = new WeakMap, AO = new WeakMap, fO = new WeakMap, TO = new WeakMap, aO = new WeakMap, PO = new WeakMap, zO = new WeakMap, WO = new WeakMap, YO = new WeakMap, FO = new WeakMap, uO = new WeakMap, dO = new WeakMap, GO = new WeakMap, (() => {
          const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(MK[Symbol.metadata] ?? null) : void 0;
          bO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], MO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], QO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], mO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], sO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], nO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], lO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], eO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], pO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], EO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], RO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], UO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], qO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], LO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], VO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], wO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], BO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], ZO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], gO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], CO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], kO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], yO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], vO = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], xr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Hr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Or = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], rr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Kr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], hr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], cr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Jr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], tr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Sr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Dr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], or = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], ir = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Xr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Ir = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], jr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Nr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Ar = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], fr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Tr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], ar = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Pr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], zr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Wr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Yr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Fr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], ur = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], dr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Gr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], br = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Mr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Qr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], mr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], sr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], nr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], lr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], er = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], pr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Er = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Rr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Ur = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], qr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Lr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Vr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], wr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Br = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Zr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], gr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], Cr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], kr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], yr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], vr = [(0, ux.c)("_markAllSubMeshesAsTexturesDirty")], xK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], HK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], OK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], rK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], KK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], hK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], cK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], JK = [(0, ux.L)()], tK = [(0, ux.L)()], SK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], DK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], oK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], iK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], XK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsLightsDirty")], IK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], jK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsLightsDirty")], NK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], AK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], fK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], TK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], aK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], PK = [(0, ux.g)("_markAllSubMeshesAsTexturesDirty")], zK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], WK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], YK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], FK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], uK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], dK = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], GK = [(0, ux.g)("_markAllSubMeshesAsMiscDirty")], bK = [(0, ux.L)()], (0, Fx.h)(xx, null, bO, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseWeight" in xx,
              get: xx => xx.baseWeight,
              set: (xx, Hx) => {
                xx.baseWeight = Hx
              }
            },
            metadata: Hx
          }, mK, sK), (0, Fx.h)(xx, null, MO, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseWeightTexture" in xx,
              get: xx => xx.baseWeightTexture,
              set: (xx, Hx) => {
                xx.baseWeightTexture = Hx
              }
            },
            metadata: Hx
          }, nK, lK), (0, Fx.h)(xx, null, QO, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseColor" in xx,
              get: xx => xx.baseColor,
              set: (xx, Hx) => {
                xx.baseColor = Hx
              }
            },
            metadata: Hx
          }, eK, pK), (0, Fx.h)(xx, null, mO, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseColorTexture" in xx,
              get: xx => xx.baseColorTexture,
              set: (xx, Hx) => {
                xx.baseColorTexture = Hx
              }
            },
            metadata: Hx
          }, EK, RK), (0, Fx.h)(xx, null, sO, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseDiffuseRoughness" in xx,
              get: xx => xx.baseDiffuseRoughness,
              set: (xx, Hx) => {
                xx.baseDiffuseRoughness = Hx
              }
            },
            metadata: Hx
          }, UK, qK), (0, Fx.h)(xx, null, nO, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseDiffuseRoughnessTexture" in xx,
              get: xx => xx.baseDiffuseRoughnessTexture,
              set: (xx, Hx) => {
                xx.baseDiffuseRoughnessTexture = Hx
              }
            },
            metadata: Hx
          }, LK, VK), (0, Fx.h)(xx, null, lO, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseMetalness" in xx,
              get: xx => xx.baseMetalness,
              set: (xx, Hx) => {
                xx.baseMetalness = Hx
              }
            },
            metadata: Hx
          }, wK, BK), (0, Fx.h)(xx, null, eO, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseMetalnessTexture" in xx,
              get: xx => xx.baseMetalnessTexture,
              set: (xx, Hx) => {
                xx.baseMetalnessTexture = Hx
              }
            },
            metadata: Hx
          }, ZK, gK), (0, Fx.h)(xx, null, pO, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularWeight" in xx,
              get: xx => xx.specularWeight,
              set: (xx, Hx) => {
                xx.specularWeight = Hx
              }
            },
            metadata: Hx
          }, CK, kK), (0, Fx.h)(xx, null, EO, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularWeightTexture" in xx,
              get: xx => xx.specularWeightTexture,
              set: (xx, Hx) => {
                xx.specularWeightTexture = Hx
              }
            },
            metadata: Hx
          }, yK, vK), (0, Fx.h)(xx, null, RO, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColor" in xx,
              get: xx => xx.specularColor,
              set: (xx, Hx) => {
                xx.specularColor = Hx
              }
            },
            metadata: Hx
          }, xh, Hh), (0, Fx.h)(xx, null, UO, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColorTexture" in xx,
              get: xx => xx.specularColorTexture,
              set: (xx, Hx) => {
                xx.specularColorTexture = Hx
              }
            },
            metadata: Hx
          }, Oh, rh), (0, Fx.h)(xx, null, qO, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughness" in xx,
              get: xx => xx.specularRoughness,
              set: (xx, Hx) => {
                xx.specularRoughness = Hx
              }
            },
            metadata: Hx
          }, Kh, hh), (0, Fx.h)(xx, null, LO, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessTexture" in xx,
              get: xx => xx.specularRoughnessTexture,
              set: (xx, Hx) => {
                xx.specularRoughnessTexture = Hx
              }
            },
            metadata: Hx
          }, ch, Jh), (0, Fx.h)(xx, null, VO, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessAnisotropy" in xx,
              get: xx => xx.specularRoughnessAnisotropy,
              set: (xx, Hx) => {
                xx.specularRoughnessAnisotropy = Hx
              }
            },
            metadata: Hx
          }, th, Sh), (0, Fx.h)(xx, null, wO, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessAnisotropyTexture" in xx,
              get: xx => xx.specularRoughnessAnisotropyTexture,
              set: (xx, Hx) => {
                xx.specularRoughnessAnisotropyTexture = Hx
              }
            },
            metadata: Hx
          }, Dh, oh), (0, Fx.h)(xx, null, BO, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularIor" in xx,
              get: xx => xx.specularIor,
              set: (xx, Hx) => {
                xx.specularIor = Hx
              }
            },
            metadata: Hx
          }, ih, Xh), (0, Fx.h)(xx, null, ZO, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionWeight" in xx,
              get: xx => xx.transmissionWeight,
              set: (xx, Hx) => {
                xx.transmissionWeight = Hx
              }
            },
            metadata: Hx
          }, Ih, jh), (0, Fx.h)(xx, null, gO, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionWeightTexture" in xx,
              get: xx => xx.transmissionWeightTexture,
              set: (xx, Hx) => {
                xx.transmissionWeightTexture = Hx
              }
            },
            metadata: Hx
          }, Nh, Ah), (0, Fx.h)(xx, null, CO, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionColor" in xx,
              get: xx => xx.transmissionColor,
              set: (xx, Hx) => {
                xx.transmissionColor = Hx
              }
            },
            metadata: Hx
          }, fh, Th), (0, Fx.h)(xx, null, kO, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionColorTexture" in xx,
              get: xx => xx.transmissionColorTexture,
              set: (xx, Hx) => {
                xx.transmissionColorTexture = Hx
              }
            },
            metadata: Hx
          }, ah, Ph), (0, Fx.h)(xx, null, yO, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDepth" in xx,
              get: xx => xx.transmissionDepth,
              set: (xx, Hx) => {
                xx.transmissionDepth = Hx
              }
            },
            metadata: Hx
          }, zh, Wh), (0, Fx.h)(xx, null, vO, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDepthTexture" in xx,
              get: xx => xx.transmissionDepthTexture,
              set: (xx, Hx) => {
                xx.transmissionDepthTexture = Hx
              }
            },
            metadata: Hx
          }, Yh, Fh), (0, Fx.h)(xx, null, xr, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatter" in xx,
              get: xx => xx.transmissionScatter,
              set: (xx, Hx) => {
                xx.transmissionScatter = Hx
              }
            },
            metadata: Hx
          }, uh, dh), (0, Fx.h)(xx, null, Hr, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatterTexture" in xx,
              get: xx => xx.transmissionScatterTexture,
              set: (xx, Hx) => {
                xx.transmissionScatterTexture = Hx
              }
            },
            metadata: Hx
          }, Gh, bh), (0, Fx.h)(xx, null, Or, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatterAnisotropy" in xx,
              get: xx => xx.transmissionScatterAnisotropy,
              set: (xx, Hx) => {
                xx.transmissionScatterAnisotropy = Hx
              }
            },
            metadata: Hx
          }, Mh, Qh), (0, Fx.h)(xx, null, rr, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionScale" in xx,
              get: xx => xx.transmissionDispersionScale,
              set: (xx, Hx) => {
                xx.transmissionDispersionScale = Hx
              }
            },
            metadata: Hx
          }, mh, sh), (0, Fx.h)(xx, null, Kr, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionScaleTexture" in xx,
              get: xx => xx.transmissionDispersionScaleTexture,
              set: (xx, Hx) => {
                xx.transmissionDispersionScaleTexture = Hx
              }
            },
            metadata: Hx
          }, nh, lh), (0, Fx.h)(xx, null, hr, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionAbbeNumber" in xx,
              get: xx => xx.transmissionDispersionAbbeNumber,
              set: (xx, Hx) => {
                xx.transmissionDispersionAbbeNumber = Hx
              }
            },
            metadata: Hx
          }, eh, ph), (0, Fx.h)(xx, null, cr, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceWeight" in xx,
              get: xx => xx.subsurfaceWeight,
              set: (xx, Hx) => {
                xx.subsurfaceWeight = Hx
              }
            },
            metadata: Hx
          }, Eh, Rh), (0, Fx.h)(xx, null, Jr, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceWeightTexture" in xx,
              get: xx => xx.subsurfaceWeightTexture,
              set: (xx, Hx) => {
                xx.subsurfaceWeightTexture = Hx
              }
            },
            metadata: Hx
          }, Uh, qh), (0, Fx.h)(xx, null, tr, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceColor" in xx,
              get: xx => xx.subsurfaceColor,
              set: (xx, Hx) => {
                xx.subsurfaceColor = Hx
              }
            },
            metadata: Hx
          }, Lh, Vh), (0, Fx.h)(xx, null, Sr, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceColorTexture" in xx,
              get: xx => xx.subsurfaceColorTexture,
              set: (xx, Hx) => {
                xx.subsurfaceColorTexture = Hx
              }
            },
            metadata: Hx
          }, wh, Bh), (0, Fx.h)(xx, null, Dr, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadius" in xx,
              get: xx => xx.subsurfaceRadius,
              set: (xx, Hx) => {
                xx.subsurfaceRadius = Hx
              }
            },
            metadata: Hx
          }, Zh, gh), (0, Fx.h)(xx, null, or, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadiusScale" in xx,
              get: xx => xx.subsurfaceRadiusScale,
              set: (xx, Hx) => {
                xx.subsurfaceRadiusScale = Hx
              }
            },
            metadata: Hx
          }, Ch, kh), (0, Fx.h)(xx, null, ir, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadiusScaleTexture" in xx,
              get: xx => xx.subsurfaceRadiusScaleTexture,
              set: (xx, Hx) => {
                xx.subsurfaceRadiusScaleTexture = Hx
              }
            },
            metadata: Hx
          }, yh, vh), (0, Fx.h)(xx, null, Xr, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceScatterAnisotropy" in xx,
              get: xx => xx.subsurfaceScatterAnisotropy,
              set: (xx, Hx) => {
                xx.subsurfaceScatterAnisotropy = Hx
              }
            },
            metadata: Hx
          }, xc, Hc), (0, Fx.h)(xx, null, Ir, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatWeight" in xx,
              get: xx => xx.coatWeight,
              set: (xx, Hx) => {
                xx.coatWeight = Hx
              }
            },
            metadata: Hx
          }, Oc, rc), (0, Fx.h)(xx, null, jr, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatWeightTexture" in xx,
              get: xx => xx.coatWeightTexture,
              set: (xx, Hx) => {
                xx.coatWeightTexture = Hx
              }
            },
            metadata: Hx
          }, Kc, hc), (0, Fx.h)(xx, null, Nr, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatColor" in xx,
              get: xx => xx.coatColor,
              set: (xx, Hx) => {
                xx.coatColor = Hx
              }
            },
            metadata: Hx
          }, cc, Jc), (0, Fx.h)(xx, null, Ar, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatColorTexture" in xx,
              get: xx => xx.coatColorTexture,
              set: (xx, Hx) => {
                xx.coatColorTexture = Hx
              }
            },
            metadata: Hx
          }, tc, Sc), (0, Fx.h)(xx, null, fr, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughness" in xx,
              get: xx => xx.coatRoughness,
              set: (xx, Hx) => {
                xx.coatRoughness = Hx
              }
            },
            metadata: Hx
          }, Dc, oc), (0, Fx.h)(xx, null, Tr, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessTexture" in xx,
              get: xx => xx.coatRoughnessTexture,
              set: (xx, Hx) => {
                xx.coatRoughnessTexture = Hx
              }
            },
            metadata: Hx
          }, ic, Xc), (0, Fx.h)(xx, null, ar, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessAnisotropy" in xx,
              get: xx => xx.coatRoughnessAnisotropy,
              set: (xx, Hx) => {
                xx.coatRoughnessAnisotropy = Hx
              }
            },
            metadata: Hx
          }, Ic, jc), (0, Fx.h)(xx, null, Pr, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessAnisotropyTexture" in xx,
              get: xx => xx.coatRoughnessAnisotropyTexture,
              set: (xx, Hx) => {
                xx.coatRoughnessAnisotropyTexture = Hx
              }
            },
            metadata: Hx
          }, Nc, Ac), (0, Fx.h)(xx, null, zr, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatIor" in xx,
              get: xx => xx.coatIor,
              set: (xx, Hx) => {
                xx.coatIor = Hx
              }
            },
            metadata: Hx
          }, fc, Tc), (0, Fx.h)(xx, null, Wr, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatDarkening" in xx,
              get: xx => xx.coatDarkening,
              set: (xx, Hx) => {
                xx.coatDarkening = Hx
              }
            },
            metadata: Hx
          }, ac, Pc), (0, Fx.h)(xx, null, Yr, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatDarkeningTexture" in xx,
              get: xx => xx.coatDarkeningTexture,
              set: (xx, Hx) => {
                xx.coatDarkeningTexture = Hx
              }
            },
            metadata: Hx
          }, zc, Wc), (0, Fx.h)(xx, null, Fr, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzWeight" in xx,
              get: xx => xx.fuzzWeight,
              set: (xx, Hx) => {
                xx.fuzzWeight = Hx
              }
            },
            metadata: Hx
          }, Yc, Fc), (0, Fx.h)(xx, null, ur, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzWeightTexture" in xx,
              get: xx => xx.fuzzWeightTexture,
              set: (xx, Hx) => {
                xx.fuzzWeightTexture = Hx
              }
            },
            metadata: Hx
          }, uc, dc), (0, Fx.h)(xx, null, dr, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzColor" in xx,
              get: xx => xx.fuzzColor,
              set: (xx, Hx) => {
                xx.fuzzColor = Hx
              }
            },
            metadata: Hx
          }, Gc, bc), (0, Fx.h)(xx, null, Gr, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzColorTexture" in xx,
              get: xx => xx.fuzzColorTexture,
              set: (xx, Hx) => {
                xx.fuzzColorTexture = Hx
              }
            },
            metadata: Hx
          }, Mc, Qc), (0, Fx.h)(xx, null, br, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzRoughness" in xx,
              get: xx => xx.fuzzRoughness,
              set: (xx, Hx) => {
                xx.fuzzRoughness = Hx
              }
            },
            metadata: Hx
          }, mc, sc), (0, Fx.h)(xx, null, Mr, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzRoughnessTexture" in xx,
              get: xx => xx.fuzzRoughnessTexture,
              set: (xx, Hx) => {
                xx.fuzzRoughnessTexture = Hx
              }
            },
            metadata: Hx
          }, nc, lc), (0, Fx.h)(xx, null, Qr, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThinWalled" in xx,
              get: xx => xx.geometryThinWalled,
              set: (xx, Hx) => {
                xx.geometryThinWalled = Hx
              }
            },
            metadata: Hx
          }, ec, pc), (0, Fx.h)(xx, null, mr, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryNormalTexture" in xx,
              get: xx => xx.geometryNormalTexture,
              set: (xx, Hx) => {
                xx.geometryNormalTexture = Hx
              }
            },
            metadata: Hx
          }, Ec, Rc), (0, Fx.h)(xx, null, sr, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryTangent" in xx,
              get: xx => xx.geometryTangent,
              set: (xx, Hx) => {
                xx.geometryTangent = Hx
              }
            },
            metadata: Hx
          }, Uc, qc), (0, Fx.h)(xx, null, nr, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryTangentTexture" in xx,
              get: xx => xx.geometryTangentTexture,
              set: (xx, Hx) => {
                xx.geometryTangentTexture = Hx
              }
            },
            metadata: Hx
          }, Lc, Vc), (0, Fx.h)(xx, null, lr, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatNormalTexture" in xx,
              get: xx => xx.geometryCoatNormalTexture,
              set: (xx, Hx) => {
                xx.geometryCoatNormalTexture = Hx
              }
            },
            metadata: Hx
          }, wc, Bc), (0, Fx.h)(xx, null, er, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatTangent" in xx,
              get: xx => xx.geometryCoatTangent,
              set: (xx, Hx) => {
                xx.geometryCoatTangent = Hx
              }
            },
            metadata: Hx
          }, Zc, gc), (0, Fx.h)(xx, null, pr, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatTangentTexture" in xx,
              get: xx => xx.geometryCoatTangentTexture,
              set: (xx, Hx) => {
                xx.geometryCoatTangentTexture = Hx
              }
            },
            metadata: Hx
          }, Cc, kc), (0, Fx.h)(xx, null, Er, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryOpacity" in xx,
              get: xx => xx.geometryOpacity,
              set: (xx, Hx) => {
                xx.geometryOpacity = Hx
              }
            },
            metadata: Hx
          }, yc, vc), (0, Fx.h)(xx, null, Rr, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryOpacityTexture" in xx,
              get: xx => xx.geometryOpacityTexture,
              set: (xx, Hx) => {
                xx.geometryOpacityTexture = Hx
              }
            },
            metadata: Hx
          }, xJ, HJ), (0, Fx.h)(xx, null, Ur, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThickness" in xx,
              get: xx => xx.geometryThickness,
              set: (xx, Hx) => {
                xx.geometryThickness = Hx
              }
            },
            metadata: Hx
          }, OJ, rJ), (0, Fx.h)(xx, null, qr, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThicknessTexture" in xx,
              get: xx => xx.geometryThicknessTexture,
              set: (xx, Hx) => {
                xx.geometryThicknessTexture = Hx
              }
            },
            metadata: Hx
          }, KJ, hJ), (0, Fx.h)(xx, null, Lr, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionLuminance" in xx,
              get: xx => xx.emissionLuminance,
              set: (xx, Hx) => {
                xx.emissionLuminance = Hx
              }
            },
            metadata: Hx
          }, cJ, JJ), (0, Fx.h)(xx, null, Vr, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionColor" in xx,
              get: xx => xx.emissionColor,
              set: (xx, Hx) => {
                xx.emissionColor = Hx
              }
            },
            metadata: Hx
          }, tJ, SJ), (0, Fx.h)(xx, null, wr, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionColorTexture" in xx,
              get: xx => xx.emissionColorTexture,
              set: (xx, Hx) => {
                xx.emissionColorTexture = Hx
              }
            },
            metadata: Hx
          }, DJ, oJ), (0, Fx.h)(xx, null, Br, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmWeight" in xx,
              get: xx => xx.thinFilmWeight,
              set: (xx, Hx) => {
                xx.thinFilmWeight = Hx
              }
            },
            metadata: Hx
          }, iJ, XJ), (0, Fx.h)(xx, null, Zr, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmWeightTexture" in xx,
              get: xx => xx.thinFilmWeightTexture,
              set: (xx, Hx) => {
                xx.thinFilmWeightTexture = Hx
              }
            },
            metadata: Hx
          }, IJ, jJ), (0, Fx.h)(xx, null, gr, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThickness" in xx,
              get: xx => xx.thinFilmThickness,
              set: (xx, Hx) => {
                xx.thinFilmThickness = Hx
              }
            },
            metadata: Hx
          }, NJ, AJ), (0, Fx.h)(xx, null, Cr, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThicknessMin" in xx,
              get: xx => xx.thinFilmThicknessMin,
              set: (xx, Hx) => {
                xx.thinFilmThicknessMin = Hx
              }
            },
            metadata: Hx
          }, fJ, TJ), (0, Fx.h)(xx, null, kr, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThicknessTexture" in xx,
              get: xx => xx.thinFilmThicknessTexture,
              set: (xx, Hx) => {
                xx.thinFilmThicknessTexture = Hx
              }
            },
            metadata: Hx
          }, aJ, PJ), (0, Fx.h)(xx, null, yr, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmIor" in xx,
              get: xx => xx.thinFilmIor,
              set: (xx, Hx) => {
                xx.thinFilmIor = Hx
              }
            },
            metadata: Hx
          }, zJ, WJ), (0, Fx.h)(xx, null, vr, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientOcclusionTexture" in xx,
              get: xx => xx.ambientOcclusionTexture,
              set: (xx, Hx) => {
                xx.ambientOcclusionTexture = Hx
              }
            },
            metadata: Hx
          }, YJ, FJ), (0, Fx.h)(xx, null, xK, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "directIntensity" in xx,
              get: xx => xx.directIntensity,
              set: (xx, Hx) => {
                xx.directIntensity = Hx
              }
            },
            metadata: Hx
          }, uJ, dJ), (0, Fx.h)(xx, null, HK, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "environmentIntensity" in xx,
              get: xx => xx.environmentIntensity,
              set: (xx, Hx) => {
                xx.environmentIntensity = Hx
              }
            },
            metadata: Hx
          }, GJ, bJ), (0, Fx.h)(xx, null, OK, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useSpecularWeightFromTextureAlpha" in xx,
              get: xx => xx.useSpecularWeightFromTextureAlpha,
              set: (xx, Hx) => {
                xx.useSpecularWeightFromTextureAlpha = Hx
              }
            },
            metadata: Hx
          }, MJ, QJ), (0, Fx.h)(xx, null, rK, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceAlphaTest" in xx,
              get: xx => xx.forceAlphaTest,
              set: (xx, Hx) => {
                xx.forceAlphaTest = Hx
              }
            },
            metadata: Hx
          }, mJ, sJ), (0, Fx.h)(xx, null, KK, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaCutOff" in xx,
              get: xx => xx.alphaCutOff,
              set: (xx, Hx) => {
                xx.alphaCutOff = Hx
              }
            },
            metadata: Hx
          }, nJ, lJ), (0, Fx.h)(xx, null, hK, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAmbientOcclusionFromMetallicTextureRed" in xx,
              get: xx => xx.useAmbientOcclusionFromMetallicTextureRed,
              set: (xx, Hx) => {
                xx.useAmbientOcclusionFromMetallicTextureRed = Hx
              }
            },
            metadata: Hx
          }, eJ, pJ), (0, Fx.h)(xx, null, cK, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAmbientInGrayScale" in xx,
              get: xx => xx.useAmbientInGrayScale,
              set: (xx, Hx) => {
                xx.useAmbientInGrayScale = Hx
              }
            },
            metadata: Hx
          }, EJ, RJ), (0, Fx.h)(xx, null, JK, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: xx => "usePhysicalLightFalloff" in xx,
              get: xx => xx.usePhysicalLightFalloff
            },
            metadata: Hx
          }, null, QK), (0, Fx.h)(xx, null, tK, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: xx => "useGLTFLightFalloff" in xx,
              get: xx => xx.useGLTFLightFalloff
            },
            metadata: Hx
          }, null, QK), (0, Fx.h)(xx, null, SK, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useObjectSpaceNormalMap" in xx,
              get: xx => xx.useObjectSpaceNormalMap,
              set: (xx, Hx) => {
                xx.useObjectSpaceNormalMap = Hx
              }
            },
            metadata: Hx
          }, UJ, qJ), (0, Fx.h)(xx, null, DK, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallax" in xx,
              get: xx => xx.useParallax,
              set: (xx, Hx) => {
                xx.useParallax = Hx
              }
            },
            metadata: Hx
          }, LJ, VJ), (0, Fx.h)(xx, null, oK, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallaxOcclusion" in xx,
              get: xx => xx.useParallaxOcclusion,
              set: (xx, Hx) => {
                xx.useParallaxOcclusion = Hx
              }
            },
            metadata: Hx
          }, wJ, BJ), (0, Fx.h)(xx, null, iK, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: xx => "parallaxScaleBias" in xx,
              get: xx => xx.parallaxScaleBias,
              set: (xx, Hx) => {
                xx.parallaxScaleBias = Hx
              }
            },
            metadata: Hx
          }, ZJ, gJ), (0, Fx.h)(xx, null, XK, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "disableLighting" in xx,
              get: xx => xx.disableLighting,
              set: (xx, Hx) => {
                xx.disableLighting = Hx
              }
            },
            metadata: Hx
          }, CJ, kJ), (0, Fx.h)(xx, null, IK, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceIrradianceInFragment" in xx,
              get: xx => xx.forceIrradianceInFragment,
              set: (xx, Hx) => {
                xx.forceIrradianceInFragment = Hx
              }
            },
            metadata: Hx
          }, yJ, vJ), (0, Fx.h)(xx, null, jK, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "maxSimultaneousLights" in xx,
              get: xx => xx.maxSimultaneousLights,
              set: (xx, Hx) => {
                xx.maxSimultaneousLights = Hx
              }
            },
            metadata: Hx
          }, xt, Ht), (0, Fx.h)(xx, null, NK, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapX" in xx,
              get: xx => xx.invertNormalMapX,
              set: (xx, Hx) => {
                xx.invertNormalMapX = Hx
              }
            },
            metadata: Hx
          }, Ot, rt), (0, Fx.h)(xx, null, AK, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapY" in xx,
              get: xx => xx.invertNormalMapY,
              set: (xx, Hx) => {
                xx.invertNormalMapY = Hx
              }
            },
            metadata: Hx
          }, Kt, ht), (0, Fx.h)(xx, null, fK, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "twoSidedLighting" in xx,
              get: xx => xx.twoSidedLighting,
              set: (xx, Hx) => {
                xx.twoSidedLighting = Hx
              }
            },
            metadata: Hx
          }, ct, Jt), (0, Fx.h)(xx, null, TK, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAlphaFresnel" in xx,
              get: xx => xx.useAlphaFresnel,
              set: (xx, Hx) => {
                xx.useAlphaFresnel = Hx
              }
            },
            metadata: Hx
          }, tt, St), (0, Fx.h)(xx, null, aK, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: xx => "useLinearAlphaFresnel" in xx,
              get: xx => xx.useLinearAlphaFresnel,
              set: (xx, Hx) => {
                xx.useLinearAlphaFresnel = Hx
              }
            },
            metadata: Hx
          }, Dt, ot), (0, Fx.h)(xx, null, PK, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "environmentBRDFTexture" in xx,
              get: xx => xx.environmentBRDFTexture,
              set: (xx, Hx) => {
                xx.environmentBRDFTexture = Hx
              }
            },
            metadata: Hx
          }, it, Xt), (0, Fx.h)(xx, null, zK, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceNormalForward" in xx,
              get: xx => xx.forceNormalForward,
              set: (xx, Hx) => {
                xx.forceNormalForward = Hx
              }
            },
            metadata: Hx
          }, It, jt), (0, Fx.h)(xx, null, WK, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: xx => "enableSpecularAntiAliasing" in xx,
              get: xx => xx.enableSpecularAntiAliasing,
              set: (xx, Hx) => {
                xx.enableSpecularAntiAliasing = Hx
              }
            },
            metadata: Hx
          }, Nt, At), (0, Fx.h)(xx, null, YK, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useHorizonOcclusion" in xx,
              get: xx => xx.useHorizonOcclusion,
              set: (xx, Hx) => {
                xx.useHorizonOcclusion = Hx
              }
            },
            metadata: Hx
          }, ft, Tt), (0, Fx.h)(xx, null, FK, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useRadianceOcclusion" in xx,
              get: xx => xx.useRadianceOcclusion,
              set: (xx, Hx) => {
                xx.useRadianceOcclusion = Hx
              }
            },
            metadata: Hx
          }, Pt, zt), (0, Fx.h)(xx, null, uK, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: xx => "unlit" in xx,
              get: xx => xx.unlit,
              set: (xx, Hx) => {
                xx.unlit = Hx
              }
            },
            metadata: Hx
          }, Wt, Yt), (0, Fx.h)(xx, null, dK, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyDecalMapAfterDetailMap" in xx,
              get: xx => xx.applyDecalMapAfterDetailMap,
              set: (xx, Hx) => {
                xx.applyDecalMapAfterDetailMap = Hx
              }
            },
            metadata: Hx
          }, Ft, ut), (0, Fx.h)(xx, null, GK, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "debugMode" in xx,
              get: xx => xx.debugMode,
              set: (xx, Hx) => {
                xx.debugMode = Hx
              }
            },
            metadata: Hx
          }, dt, Gt), (0, Fx.h)(xx, null, bK, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "transparencyMode" in xx,
              get: xx => xx.transparencyMode
            },
            metadata: Hx
          }, null, QK), Hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hx
          })
        })(), xx.SSS_QUALITY_LOW = 0, xx.SSS_QUALITY_MEDIUM = 1, xx.SSS_QUALITY_HIGH = 2, xx._noiseTextures = {}, xx.ForceGLSL = !1, xx._ShaderLoader = new iH.b((() => [Promise.all([Ox.e(641), Ox.e(704)]).then((() => Ox(65939))), Promise.all([Ox.e(646), Ox.e(642), Ox.e(703), Ox.e(708)]).then((() => Ox(65954)))]), (() => [Promise.all([Ox.e(660), Ox.e(662), Ox.e(707)]).then((() => Ox(66007))), Promise.all([Ox.e(660), Ox.e(663), Ox.e(706), Ox.e(709)]).then((() => Ox(66017)))])), xx
      })(),
      vH = !1;
    vH || (vH = !0, (0, Zx.f)(), (0, UH.f)("BABYLON.OpenPBRMaterial", yH));
    var xO = Ox(39463);
    class HO {
      constructor(xx) {
        this.name = sH.b.NAME_PROCEDURALTEXTURE, this.oN = xx
      }
      register() {
        this.oN._beforeClearStage.registerStep(sH.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.oN.proceduralTexturesEnabled) {
          YH.h.StartPerformanceCounter("Procedural textures", this.oN.proceduralTextures.length > 0);
          for (let xx = 0; xx < this.oN.proceduralTextures.length; xx++) {
            const Hx = this.oN.proceduralTextures[xx];
            Hx._shouldRender() && Hx.render()
          }
          YH.h.EndPerformanceCounter("Procedural textures", this.oN.proceduralTextures.length > 0)
        }
      }
    }
    var OO = Ox(43078);
    let rO = (() => {
      var xx;
      let Hx, rx, Kx, cx, Jx, tx = bx.c,
        Sx = [],
        Dx = [],
        ox = [],
        ix = [],
        Xx = [],
        Ix = [],
        Nx = [],
        Ax = [],
        fx = [];
      return xx = class extends tx {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(xx, Hx, Ox, rx) {
          let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, rx, !hx), this.isEnabled = ((0, Fx.k)(this, Sx), (0, Fx.k)(this, Dx, !0)), this.autoClear = ((0, Fx.k)(this, ox), (0, Fx.k)(this, ix, !0)), this.onGenerated = (0, Fx.k)(this, Xx), this.onGeneratedObservable = new xO.c, this.onBeforeGenerationObservable = new xO.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, Fx.k)(this, Ix, void 0), this._drawWrapper = (0, Fx.k)(this, Nx), this._textures = {}, this._size = (0, Fx.k)(this, Ax, void 0), this._textureType = (0, Fx.k)(this, fx), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Kx || Kx instanceof bx.c ? (this._options = {}, this._fallbackTexture = Kx) : (this._options = Kx, this._fallbackTexture = Kx.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let tx = (rx = this.qL() || jx.c.LastCreatedScene)._getComponent(sH.b.NAME_PROCEDURALTEXTURE);
          tx || (tx = new HO(rx), rx.gKx(tx)), this._options.skipSceneRegistration || rx.proceduralTextures.push(this), this._fullEngine = rx.rj(), this.name = xx, this.isRenderTarget = !0, this._size = Hx, this._textureType = Jx, this._generateMipMaps = hx, this._drawWrapper = new OO.b(this._fullEngine), this.setFragment(Ox);
          const Tx = this._createRtWrapper(cx, Hx, hx, Jx);
          this._texture = Tx.texture;
          const ax = [];
          ax.push(1, 1), ax.push(-1, 1), ax.push(-1, -1), ax.push(1, -1), this._vertexBuffers[Ex.k.PositionKind] = new Ex.k(this._fullEngine, ax, Ex.k.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(xx, Hx, Ox, rx) {
          return xx ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Hx, {
            generateMipMaps: Ox,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: rx,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Hx, {
            generateMipMaps: Ox,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: rx,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(xx) {
          this._drawWrapper.effect = xx
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((xx => {
            this._contentData = this.readPixels(0, 0, xx), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const xx = this._fullEngine,
            Hx = [];
          Hx.push(0), Hx.push(1), Hx.push(2), Hx.push(0), Hx.push(2), Hx.push(3), this._indexBuffer = xx.createIndexBuffer(Hx)
        }
        _rebuild() {
          const xx = this._vertexBuffers[Ex.k.PositionKind];
          xx && xx._rebuild(), this._createIndexBuffer(), this.refreshRate === FH.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = FH.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(xx) {
          if (this.isReady()) return void xx(this);
          const Hx = this.getEffect();
          Hx && Hx.executeWhenCompiled((() => {
            xx(this)
          }))
        }
        isReady() {
          const xx = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Hx = this._getDefines();
          if (this._drawWrapper.effect && Hx === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const rx = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Hx && (this._cachedDefines = Hx, this._drawWrapper.effect = xx.createEffect(rx, [Ex.k.PositionKind], this._uniforms, this._samplers, Hx, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([Ox.e(712).then((() => Ox(66088))), this._options.extraInitializationsAsync()]) : await Promise.all([Ox.e(713).then((() => Ox(66091))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await Ox.e(712).then((() => Ox(66088))) : await Ox.e(713).then((() => Ox(66091)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(xx) {
          this._fragment = xx
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(xx) {
          this._refreshRate = xx, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(xx, Hx) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const Ox = this._texture.isCube;
          this._rtWrapper.dispose();
          const rx = this._createRtWrapper(Ox, xx, Hx, this._textureType);
          this._texture = rx.texture, this._size = xx, this._generateMipMaps = Hx
        }
        _checkUniform(xx) {
          -1 === this._uniforms.indexOf(xx) && this._uniforms.push(xx)
        }
        setTexture(xx, Hx) {
          return -1 === this._samplers.indexOf(xx) && this._samplers.push(xx), this._textures[xx] = Hx, this
        }
        setFloat(xx, Hx) {
          return this._checkUniform(xx), this._floats[xx] = Hx, this
        }
        setInt(xx, Hx) {
          return this._checkUniform(xx), this._ints[xx] = Hx, this
        }
        setFloats(xx, Hx) {
          return this._checkUniform(xx), this._floatsArrays[xx] = Hx, this
        }
        setColor3(xx, Hx) {
          return this._checkUniform(xx), this._colors3[xx] = Hx, this
        }
        setColor4(xx, Hx) {
          return this._checkUniform(xx), this._colors4[xx] = Hx, this
        }
        setVector2(xx, Hx) {
          return this._checkUniform(xx), this._vectors2[xx] = Hx, this
        }
        setVector3(xx, Hx) {
          return this._checkUniform(xx), this._vectors3[xx] = Hx, this
        }
        setVector4(xx, Hx) {
          return this._checkUniform(xx), this._vectors4[xx] = Hx, this
        }
        setMatrix(xx, Hx) {
          return this._checkUniform(xx), this._matrices[xx] = Hx, this
        }
        render(xx) {
          const Hx = this.qL();
          if (!Hx) return;
          const Ox = this._fullEngine;
          if (Ox.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), Ox.setState(!1), !this.nodeMaterialSource) {
            for (const xx in this._textures) this._drawWrapper.effect.setTexture(xx, this._textures[xx]);
            for (const xx in this._ints) this._drawWrapper.effect.setInt(xx, this._ints[xx]);
            for (const xx in this._floats) this._drawWrapper.effect.setFloat(xx, this._floats[xx]);
            for (const xx in this._floatsArrays) this._drawWrapper.effect.setArray(xx, this._floatsArrays[xx]);
            for (const xx in this._colors3) this._drawWrapper.effect.setColor3(xx, this._colors3[xx]);
            for (const xx in this._colors4) {
              const Hx = this._colors4[xx];
              this._drawWrapper.effect.setFloat4(xx, Hx.r, Hx.g, Hx.b, Hx.a)
            }
            for (const xx in this._vectors2) this._drawWrapper.effect.setVector2(xx, this._vectors2[xx]);
            for (const xx in this._vectors3) this._drawWrapper.effect.setVector3(xx, this._vectors3[xx]);
            for (const xx in this._vectors4) this._drawWrapper.effect.setVector4(xx, this._vectors4[xx]);
            for (const xx in this._matrices) this._drawWrapper.effect.setMatrix(xx, this._matrices[xx])
          }
          if (!this._texture || !this._rtWrapper) return;
          Ox._enableGPUDebugMarkers && Ox._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const rx = Ox.currentViewport;
          if (this.isCube)
            for (let Kx = 0; Kx < 6; Kx++) Ox.bindFramebuffer(this._rtWrapper, Kx, void 0, void 0, !0), Ox.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Kx), this.autoClear && Ox.clear(Hx.clearColor, !0, !1, !1), Ox.drawElementsType(hx.b.TriangleFillMode, 0, 6), Ox.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let xx = 1;
            this._rtWrapper.is3D ? xx = this._rtWrapper.depth : this._rtWrapper.is2DArray && (xx = this._rtWrapper.layers);
            for (let rx = 0; rx < xx; rx++) {
              if (Ox.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, rx), Ox.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== xx ? rx / (xx - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", rx);
                for (const xx in this._textures) this._drawWrapper.effect.setTexture(xx, this._textures[xx])
              }
              this.autoClear && Ox.clear(Hx.clearColor, !0, !1, !1), Ox.drawElementsType(hx.b.TriangleFillMode, 0, 6), Ox.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          rx && Ox.setViewport(rx), this.isCube && Ox.generateMipMapsForCubemap(this._texture, !0), Ox._enableGPUDebugMarkers && Ox._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Hx = this.getSize(),
            Ox = new xx(this.name, Hx.width, this._fragment, this.qL(), this._fallbackTexture, this._generateMipMaps);
          return Ox.hasAlpha = this.hasAlpha, Ox.level = this.level, Ox.coordinatesMode = this.coordinatesMode, Ox
        }
        dispose() {
          const xx = this.qL();
          if (!xx) return;
          const Hx = xx.proceduralTextures.indexOf(this);
          Hx >= 0 && xx.proceduralTextures.splice(Hx, 1);
          const Ox = this._vertexBuffers[Ex.k.PositionKind];
          Ox && (Ox.dispose(), this._vertexBuffers[Ex.k.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const Ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(tx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, ux.L)()], rx = [(0, ux.L)()], Kx = [(0, ux.L)()], cx = [(0, ux.L)()], Jx = [(0, ux.L)()], (0, Fx.h)(xx, null, Jx, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: xx => "refreshRate" in xx,
            get: xx => xx.refreshRate
          },
          metadata: Ox
        }, null, Sx), (0, Fx.h)(null, null, Hx, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Ox
        }, Dx, ox), (0, Fx.h)(null, null, rx, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: xx => "autoClear" in xx,
            get: xx => xx.autoClear,
            set: (xx, Hx) => {
              xx.autoClear = Hx
            }
          },
          metadata: Ox
        }, ix, Xx), (0, Fx.h)(null, null, Kx, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: xx => "_generateMipMaps" in xx,
            get: xx => xx._generateMipMaps,
            set: (xx, Hx) => {
              xx._generateMipMaps = Hx
            }
          },
          metadata: Ox
        }, Ix, Nx), (0, Fx.h)(null, null, cx, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: xx => "_size" in xx,
            get: xx => xx._size,
            set: (xx, Hx) => {
              xx._size = Hx
            }
          },
          metadata: Ox
        }, Ax, fx), Ox && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ox
        })
      })(), xx
    })();

    function KO(xx) {
      return "texture" in xx
    }

    function hO(xx) {
      return "value" in xx
    }
    async function cO(xx, Hx, rx) {
      const Kx = [Hx.red, Hx.green, Hx.blue, Hx.alpha],
        hx = [],
        cx = [];
      for (let Ox = 0; Ox < 4; Ox++) {
        const xx = Kx[Ox];
        if (xx)
          if (KO(xx)) {
            if (xx.sourceChannel < 0 || xx.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Hx = hx.indexOf(xx.texture); - 1 === Hx && (Hx = hx.length, hx.push(xx.texture)), cx[Ox] = Hx
          } else {
            if (!hO(xx)) throw new Error("Invalid channel input configuration");
            if (xx.value < 0 || xx.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            cx[Ox] = -1
          }
        else cx[Ox] = -1
      }
      let Jx = Hx.outputSize;
      if (!Jx && hx.length > 0) {
        let xx = 0;
        for (const Hx of hx) {
          const Ox = Hx.getSize(),
            rx = Math.max(Ox.width, Ox.height);
          rx > xx && (xx = rx, Jx = Ox.width === Ox.height ? xx : Ox)
        }
      }
      Jx = Jx || 512;
      const tx = [],
        Sx = new Set;
      for (let Ox = 0; Ox < 4; Ox++) {
        const xx = Kx[Ox],
          Hx = ["RED", "GREEN", "BLUE", "ALPHA"][Ox];
        if (xx && KO(xx)) {
          tx.push(`${Hx}_FROM_TEXTURE`);
          const xx = cx[Ox];
          Sx.add(xx)
        }
      }
      Sx.forEach((xx => {
        tx.push(`USE_TEXTURE${xx}`)
      }));
      const Dx = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: rx.rj().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            rx.rj().isWebGPU ? await Promise.all([Ox.e(710).then((() => Ox(66077)))]) : await Promise.all([Ox.e(711).then((() => Ox(66082)))])
          },
          skipSceneRegistration: !0
        },
        ox = new rO(xx, Jx, "textureMerger", rx, Dx);
      ox.refreshRate = -1, ox.defines = tx.length > 0 ? "#define " + tx.join("\n#define ") + "\n" : "";
      for (let Ox = 0; Ox < hx.length; Ox++) ix = hx[Ox], (Xx = ox).uOffset = ix.uOffset, Xx.vOffset = ix.vOffset, Xx.uScale = ix.uScale, Xx.vScale = ix.vScale, Xx.uAng = ix.uAng, Xx.vAng = ix.vAng, Xx.wAng = ix.wAng, Xx.uRotationCenter = ix.uRotationCenter, Xx.vRotationCenter = ix.vRotationCenter, ox.setTexture(`inputTexture${Ox}`, hx[Ox]);
      var ix, Xx;
      for (let Ox = 0; Ox < 4; Ox++) {
        const xx = Kx[Ox],
          Hx = ["red", "green", "blue", "alpha"][Ox];
        if (xx && KO(xx)) {
          const rx = cx[Ox];
          ox.setInt(`${Hx}TextureIndex`, rx), ox.setInt(`${Hx}SourceChannel`, xx.sourceChannel)
        } else {
          let rx;
          rx = xx && hO(xx) ? xx.value : 3 === Ox ? 1 : 0, ox.setFloat(`${Hx}ConstantValue`, rx)
        }
      }
      return await new Promise(((xx, Hx) => {
        ox.executeWhenReady((() => {
          try {
            ox.render(), xx(ox)
          } catch (Ox) {
            Hx(Ox instanceof Error ? Ox : new Error(String(Ox)))
          }
        }))
      }))
    }

    function JO(xx, Hx) {
      return {
        texture: xx,
        sourceChannel: Hx
      }
    }

    function tO(xx) {
      return {
        value: xx
      }
    }

    function SO(xx, Hx, Ox, rx) {
      return {
        red: xx,
        green: Hx,
        blue: Ox,
        alpha: rx
      }
    }
    var DO = Ox(42531),
      oO = Ox(42648),
      iO = Ox(39450),
      XO = Ox(42710),
      IO = Ox(42639);
    class jO {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class NO extends DO.c {
      isDeterministicLockStep() {
        return this._options.deterministicLockstep
      }
      getLockstepMaxSteps() {
        return this._options.lockstepMaxSteps
      }
      getHardwareScalingLevel() {
        return 1
      }
      get supportsUniformBuffers() {
        return !!this._options?.enableMultiview || this.mj > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new jO;
        super(null), void 0 === xx.deterministicLockstep && (xx.deterministicLockstep = !1), void 0 !== xx.timeStep && (this._timeStep = xx.timeStep), void 0 === xx.lockstepMaxSteps && (xx.lockstepMaxSteps = 4), this._options = xx, iO.e.SetMatrixPrecision(!!xx.useHighPrecisionMatrix), this._caps = {
          maxTexturesImageUnits: 16,
          maxVertexTextureImageUnits: 16,
          maxCombinedTexturesImageUnits: 32,
          maxTextureSize: 512,
          maxCubemapTextureSize: 512,
          maxDrawBuffers: 0,
          maxRenderTextureSize: 512,
          maxVertexAttribs: 16,
          maxVaryingVectors: 16,
          maxFragmentUniformVectors: 16,
          maxVertexUniformVectors: 16,
          shaderFloatPrecision: 10,
          standardDerivatives: !1,
          astc: null,
          pvrtc: null,
          etc1: null,
          etc2: null,
          bptc: null,
          maxAnisotropy: 0,
          uintIndices: !1,
          fragmentDepthSupported: !1,
          highPrecisionShaderSupported: !0,
          colorBufferFloat: !1,
          blendFloat: !1,
          supportFloatTexturesResolve: !1,
          rg11b10ufColorRenderable: !1,
          textureFloat: !1,
          textureFloatLinearFiltering: !1,
          textureFloatRender: !1,
          textureHalfFloat: !1,
          textureHalfFloatLinearFiltering: !1,
          textureHalfFloatRender: !1,
          textureLOD: !1,
          texelFetch: !1,
          drawBuffersExtension: !1,
          depthTextureExtension: !1,
          vertexArrayObject: !1,
          instancedArrays: !1,
          supportOcclusionQuery: !1,
          canUseTimestampForTimerQuery: !1,
          maxMSAASamples: 1,
          blendMinMax: !1,
          canUseGLInstanceID: !1,
          canUseGLVertexID: !1,
          supportComputeShaders: !1,
          supportSRGBBuffers: !1,
          supportTransformFeedbacks: !1,
          textureMaxLevel: !1,
          texture2DArrayMaxLayerCount: 128,
          disableMorphTargetTexture: !1,
          textureNorm16: !1,
          blendParametersPerTarget: !1,
          dualSourceBlending: !1,
          supportReadWriteStorageTextures: !1
        }, xx.enableMultiview && (this._caps.multiview = {
          framebufferTextureMultiviewOVR: () => {}
        }), this._features = {
          forceBitmapOverHTMLImageElement: !1,
          supportRenderAndCopyToLodForFloatTextures: !1,
          supportDepthStencilTexture: !1,
          supportShadowSamplers: !1,
          uniformBufferHardCheckMatrix: !1,
          allowTexturePrefiltering: !1,
          trackUbosInFrame: !1,
          checkUbosContentBeforeUpload: !1,
          supportCSM: !1,
          basisNeedsPOT: !1,
          support3DTextures: !1,
          needTypeSuffixInShaderConstants: !1,
          supportMSAA: !1,
          supportSSAO2: !1,
          supportIBLShadows: !1,
          supportExtendedTextureFormats: !1,
          supportSwitchCaseInShader: !1,
          supportSyncTextureRead: !1,
          needsInvertingBitmap: !1,
          useUBOBindingCache: !1,
          needShaderCodeInlining: !1,
          needToAlwaysBindUniformBuffers: !1,
          supportRenderPasses: !0,
          supportSpriteInstancing: !1,
          forceVertexBufferStrideAndOffsetMultiple4Bytes: !1,
          _checkNonFloatVertexBuffersDontRecreatePipelineContext: !1
        }, xx.renderingCanvas && (this._renderingCanvas = xx.renderingCanvas), dx.d.Log(`Babylon.js v${DO.c.Version} - Null engine`);
        const Hx = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Hx.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Hx.Blob = function() {})
      }
      createVertexBuffer(xx) {
        const Hx = new oO.d;
        return Hx.references = 1, Hx
      }
      createIndexBuffer(xx) {
        const Hx = new oO.d;
        return Hx.references = 1, Hx
      }
      clear(xx, Hx, Ox) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(xx, Hx, Ox) {
        this._cachedViewport = xx
      }
      createUniformBuffer(xx) {
        const Hx = new oO.d;
        return Hx.references = 1, Hx.ji = xx instanceof Array ? xx.length * Float32Array.BYTES_PER_ELEMENT : xx.byteLength, Hx
      }
      createDynamicUniformBuffer(xx) {
        return this.createUniformBuffer(xx)
      }
      updateUniformBuffer(xx, Hx, Ox, rx) {}
      bindUniformBufferBase(xx, Hx, Ox) {}
      bindUniformBlock(xx, Hx, Ox) {}
      createShaderProgram(xx, Hx, Ox, rx, Kx) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(xx, Hx) {
        return []
      }
      getAttributes(xx, Hx) {
        return []
      }
      bindSamplers(xx) {
        this._currentEffect = null
      }
      enableEffect(xx) {
        xx = null !== xx && (0, IO.d)(xx) ? xx.effect : xx, this._currentEffect = xx, xx && (xx.onBind && xx.onBind(xx), xx._onBindObservable && xx._onBindObservable.notifyObservers(xx))
      }
      setStateCullFaceType(xx, Hx) {}
      setState(xx) {}
      setIntArray(xx, Hx) {
        return !0
      }
      setIntArray2(xx, Hx) {
        return !0
      }
      setIntArray3(xx, Hx) {
        return !0
      }
      setIntArray4(xx, Hx) {
        return !0
      }
      setFloatArray(xx, Hx) {
        return !0
      }
      setFloatArray2(xx, Hx) {
        return !0
      }
      setFloatArray3(xx, Hx) {
        return !0
      }
      setFloatArray4(xx, Hx) {
        return !0
      }
      setArray(xx, Hx) {
        return !0
      }
      setArray2(xx, Hx) {
        return !0
      }
      setArray3(xx, Hx) {
        return !0
      }
      setArray4(xx, Hx) {
        return !0
      }
      setMatrices(xx, Hx) {
        return !0
      }
      setMatrix3x3(xx, Hx) {
        return !0
      }
      setMatrix2x2(xx, Hx) {
        return !0
      }
      setFloat(xx, Hx) {
        return !0
      }
      setFloat2(xx, Hx, Ox) {
        return !0
      }
      setFloat3(xx, Hx, Ox, rx) {
        return !0
      }
      setBool(xx, Hx) {
        return !0
      }
      setFloat4(xx, Hx, Ox, rx, Kx) {
        return !0
      }
      setAlphaMode(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[Ox] !== xx && (this.alphaState.setAlphaBlend(0 !== xx, 0), Hx || this.setDepthWrite(0 === xx), this._alphaMode[Ox] = xx)
      }
      bindBuffers(xx, Hx, Ox) {}
      wipeCaches(xx) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, xx && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(xx, Hx, Ox, rx) {}
      drawElementsType(xx, Hx, Ox, rx) {}
      drawArraysType(xx, Hx, Ox, rx) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(xx) {}
      createTexture(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          cx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Jx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const tx = new uH.c(this, 1),
          Sx = String(xx);
        return tx.url = Sx, tx.generateMipMaps = !Hx, tx.samplingMode = Kx, tx.invertY = Ox, tx.baseWidth = this._options.textureSize, tx.baseHeight = this._options.textureSize, tx.width = this._options.textureSize, tx.height = this._options.textureSize, Jx && (tx.format = Jx), cx && (tx._buffer = cx), tx.isReady = !0, hx && setTimeout((() => {
          hx(tx)
        })), this._internalTexturesCache.push(tx), tx
      }
      _createHardwareRenderTargetWrapper(xx, Hx, Ox) {
        const rx = new XO.e(xx, Hx, Ox, this);
        return this._renderTargetWrapperCache.push(rx), rx
      }
      createRenderTargetTexture(xx, Hx) {
        const Ox = this._createHardwareRenderTargetWrapper(!1, !1, xx),
          rx = {};
        void 0 !== Hx && "object" === typeof Hx ? (rx.generateMipMaps = Hx.generateMipMaps, rx.generateDepthBuffer = void 0 === Hx.generateDepthBuffer || Hx.generateDepthBuffer, rx.generateStencilBuffer = rx.generateDepthBuffer && Hx.generateStencilBuffer, rx.type = void 0 === Hx.type ? 0 : Hx.type, rx.samplingMode = void 0 === Hx.samplingMode ? 3 : Hx.samplingMode) : (rx.generateMipMaps = Hx, rx.generateDepthBuffer = !0, rx.generateStencilBuffer = !1, rx.type = 0, rx.samplingMode = 3);
        const Kx = new uH.c(this, 5);
        Ox.setTexture(Kx);
        const hx = xx.width || xx,
          cx = xx.height || xx;
        return Ox._generateDepthBuffer = rx.generateDepthBuffer, Ox._generateStencilBuffer = !!rx.generateStencilBuffer, Kx.baseWidth = hx, Kx.baseHeight = cx, Kx.width = hx, Kx.height = cx, Kx.isReady = !0, Kx.samples = 1, Kx.generateMipMaps = !!rx.generateMipMaps, Kx.samplingMode = rx.samplingMode, Kx.type = rx.type, this._internalTexturesCache.push(Kx), Ox
      }
      createMultiviewRenderTargetTexture(xx, Hx) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const Ox = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: xx,
            height: Hx
          }),
          rx = new uH.c(this, 5, !0);
        return rx.baseWidth = xx, rx.baseHeight = Hx, rx.width = xx, rx.height = Hx, rx.isMultiview = !0, rx.isReady = !0, rx.format = 5, rx.samples = 1, Ox.setTextures(rx), Ox
      }
      bindMultiviewFramebuffer(xx) {
        this.bindFramebuffer(xx, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(xx, Hx) {
        const Ox = this._createHardwareRenderTargetWrapper(!1, !0, xx),
          rx = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Hx
          };
        rx.generateStencilBuffer = rx.generateDepthBuffer && rx.generateStencilBuffer, (1 !== rx.type || this._caps.textureFloatLinearFiltering) && (2 !== rx.type || this._caps.textureHalfFloatLinearFiltering) || (rx.samplingMode = 1), Ox._generateDepthBuffer = rx.generateDepthBuffer, Ox._generateStencilBuffer = !!rx.generateStencilBuffer;
        const Kx = new uH.c(this, 5);
        return Kx.baseWidth = xx, Kx.baseHeight = xx, Kx.width = xx, Kx.height = xx, Kx.isReady = !0, Kx.isCube = !0, Kx.samples = 1, Kx.generateMipMaps = !!rx.generateMipMaps, Kx.samplingMode = rx.samplingMode, Kx.type = rx.type, this._internalTexturesCache.push(Kx), Ox
      }
      updateTextureSamplingMode(xx, Hx) {
        Hx.samplingMode = xx
      }
      createRawTexture(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Sx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Dx = new uH.c(this, 3);
        return Dx.baseWidth = Hx, Dx.baseHeight = Ox, Dx.width = Hx, Dx.height = Ox, Dx.format = rx, Dx.generateMipMaps = Kx, Dx.samplingMode = cx, Dx.invertY = hx, Dx._compression = Jx, Dx.type = tx, Dx._useSRGBBuffer = Sx, this._doNotHandleContextLost || (Dx._bufferView = xx), Dx
      }
      updateRawTexture(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        xx && (xx._bufferView = Hx, xx.format = Ox, xx.invertY = rx, xx._compression = Kx, xx.type = hx, xx._useSRGBBuffer = cx)
      }
      bindFramebuffer(xx, Hx, Ox, rx, Kx) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = xx, this._currentFramebuffer = null, this._cachedViewport && !Kx && this.setViewport(this._cachedViewport, Ox, rx)
      }
      unBindFramebuffer(xx) {
        let Hx = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Hx && Hx(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(xx) {
        const Hx = new oO.d;
        return Hx.references = 1, Hx.ji = 1, Hx
      }
      updateDynamicTexture(xx, Hx, Ox) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(xx) {}
      updateDynamicIndexBuffer(xx, Hx) {}
      updateDynamicVertexBuffer(xx, Hx, Ox, rx) {}
      _bindTextureDirectly(xx, Hx) {
        return this._boundTexturesCache[this._activeChannel] !== Hx && (this._boundTexturesCache[this._activeChannel] = Hx, !0)
      }
      _bindTexture(xx, Hx) {
        xx < 0 || this._bindTextureDirectly(0, Hx)
      }
      _deleteBuffer(xx) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(xx) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(xx, Hx, Ox, rx, Kx) {}
      _uploadDataToTextureDirectly(xx, Hx) {}
      _uploadArrayBufferViewToTexture(xx, Hx) {}
      _uploadImageToTexture(xx, Hx) {}
    }
    Ox(42773), Ox(42827), Ox(42765);
    async function AO(xx) {
      const Hx = xx.getInternalTexture();
      if (!Hx || 1 !== Hx.source) return null;
      if (Hx.invertY) {
        const Hx = xx.qL()?.rj();
        if (!(Hx instanceof NO)) return null
      }
      const Ox = Hx._buffer;
      let rx, hx = xx.mimeType;
      try {
        Ox ? ArrayBuffer.isView(Ox) ? rx = Ox.buffer.slice(Ox.byteOffset, Ox.byteOffset + Ox.byteLength) : Ox instanceof ArrayBuffer ? rx = Ox : Ox instanceof Blob ? (rx = await Ox.arrayBuffer(), hx = Ox.type || hx) : "string" === typeof Ox ? (rx = await Kx.Tools.LoadFileAsync(Ox), hx = (0, tx.e)(Ox) || hx) : "undefined" !== typeof HTMLImageElement && Ox instanceof HTMLImageElement && (rx = await Kx.Tools.LoadFileAsync(Ox.src), hx = (0, tx.e)(Ox.src) || hx) : (rx = await Kx.Tools.LoadFileAsync(Hx.url), hx = (0, tx.e)(Hx.url) || hx)
      } catch {
        return null
      }
      if (rx && !hx && Hx.url) {
        const xx = Hx.url.match(/^data:([^;,]+)/);
        hx = xx ? xx[1] : (0, tx.e)(Hx.url)
      }
      return rx && hx ? {
        data: rx,
        mimeType: hx
      } : null
    }
    const fO = 1e-6,
      TO = new Nx.Color3(.04, .04, .04),
      aO = 1024,
      PO = Nx.Color3.White(),
      zO = Nx.Color3.BlackReadOnly;

    function WO(xx) {
      switch (xx) {
        case "image/jpeg":
        case "image/png":
        case "image/webp":
        case "image/avif":
        case "image/ktx2":
          return !0;
        default:
          return !1
      }
    }

    function YO(xx, Hx, Ox) {
      if (Hx < TO.r) return 0;
      const rx = TO.r,
        Kx = xx * Ox / (1 - TO.r) + Hx - 2 * TO.r,
        hx = Kx * Kx - 4 * rx * (TO.r - Hx);
      return Tx.Clamp((-Kx + Math.sqrt(hx)) / (2 * rx), 0, 1)
    }

    function FO(xx) {
      const Hx = xx.diffuseColor.toLinearSpace(xx.qL().rj().useExactSrgbConversions).scale(.5),
        Ox = xx.alpha,
        rx = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new px.m(0, 1),
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new px.m(0, .1),
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new px.m(0, .1),
            Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new px.m(1300, .1);
          return function(xx, Hx, Ox, rx, Kx) {
            return (1 - xx) * (1 - xx) * (1 - xx) * Hx + 3 * (1 - xx) * (1 - xx) * xx * Ox + 3 * (1 - xx) * xx * xx * rx + xx * xx * xx * Kx
          }(Math.pow(xx / Kx.x, .333333), Hx.y, Ox.y, rx.y, Kx.y)
        }(Tx.Clamp(xx.specularPower, 0, aO));
      return {
        baseColorFactor: [Hx.r, Hx.g, Hx.b, Ox],
        metallicFactor: 0,
        roughnessFactor: rx
      }
    }

    function uO(xx, Hx) {
      Hx.needAlphaBlending() ? xx.alphaMode = "BLEND" : Hx.needAlphaTesting() && (xx.alphaMode = "MASK", xx.alphaCutoff = Hx.alphaCutOff)
    }

    function dO(xx, Hx, Ox) {
      const rx = new Uint8Array(xx * Hx * 4);
      for (let Kx = 0; Kx < rx.length; Kx += 4) rx[Kx] = rx[Kx + 1] = rx[Kx + 2] = rx[Kx + 3] = 255;
      return zx.d.CreateRGBATexture(rx, xx, Hx, Ox)
    }

    function GO(xx) {
      if (xx instanceof Uint8Array) {
        const Hx = xx.length,
          Ox = new Float32Array(xx.length);
        for (let rx = 0; rx < Hx; ++rx) Ox[rx] = xx[rx] / 255;
        return Ox
      }
      if (xx instanceof Float32Array) return xx;
      throw new Error("Unsupported pixel format!")
    }
    class bO {
      constructor(xx) {
        this._exporter = xx, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(xx) {
        return xx ? this._textureMap.get(xx.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(xx, Hx) {
        const Ox = FO(xx),
          rx = {
            name: xx.name
          };
        if (null == xx.backFaceCulling || xx.backFaceCulling || (xx.twoSidedLighting || Kx.Tools.Warn(xx.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), rx.doubleSided = !0), Hx) {
          const Hx = [],
            Kx = xx.diffuseTexture;
          Kx && Hx.push(this.exportTextureAsync(Kx).then((xx => {
            xx && (Ox.baseColorTexture = xx)
          })));
          const hx = xx.bumpTexture;
          hx && Hx.push(this.exportTextureAsync(hx).then((xx => {
            xx && (rx.normalTexture = xx, 1 !== hx.level && (rx.normalTexture.scale = hx.level))
          })));
          const cx = xx.emissiveTexture;
          cx && (rx.emissiveFactor = [1, 1, 1], Hx.push(this.exportTextureAsync(cx).then((xx => {
            xx && (rx.emissiveTexture = xx)
          }))));
          const Jx = xx.ambientTexture;
          Jx && Hx.push(this.exportTextureAsync(Jx).then((xx => {
            if (xx) {
              const Hx = {
                index: xx.index
              };
              rx.occlusionTexture = Hx
            }
          }))), Hx.length > 0 && (this._exporter._materialNeedsUVsSet.add(xx), await Promise.all(Hx))
        }(xx.alpha < 1 || xx.opacityTexture) && (xx.alphaMode === Wx.e.ALPHA_COMBINE ? rx.alphaMode = "BLEND" : Kx.Tools.Warn(xx.name + ": glTF 2.0 does not support alpha mode: " + xx.alphaMode.toString())), xx.emissiveColor && !xx.emissiveColor.equalsWithEpsilon(zO, fO) && (rx.emissiveFactor = xx.emissiveColor.Jhx()), rx.pbrMetallicRoughness = Ox, uO(rx, xx), await this._finishMaterialAsync(rx, xx);
        const hx = this._exporter._materials;
        return hx.push(rx), hx.length - 1
      }
      async _finishMaterialAsync(xx, Hx) {
        const Ox = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", xx, Hx),
          rx = [];
        for (const Kx of Ox) rx.push(this.exportTextureAsync(Kx));
        await Promise.all(rx), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", xx, Hx)
      }
      _resizeTexturesToSameDimensions(xx, Hx, Ox) {
        const rx = xx ? xx.getSize() : {
            width: 0,
            height: 0
          },
          Kx = Hx ? Hx.getSize() : {
            width: 0,
            height: 0
          };
        let hx, cx;
        return rx.width < Kx.width ? (hx = xx && xx instanceof Px.d ? ax.j.CreateResizedCopy(xx, Kx.width, Kx.height, !0) : dO(Kx.width, Kx.height, Ox), cx = Hx) : rx.width > Kx.width ? (cx = Hx && Hx instanceof Px.d ? ax.j.CreateResizedCopy(Hx, rx.width, rx.height, !0) : dO(rx.width, rx.height, Ox), hx = xx) : (hx = xx, cx = Hx), {
          texture1: hx,
          texture2: cx
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(xx, Hx, Ox) {
        const rx = new Array;
        if (!xx && !Hx) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Kx = xx ? xx.qL() : Hx ? Hx.qL() : null;
        if (Kx) {
          const hx = this._resizeTexturesToSameDimensions(xx, Hx, Kx),
            cx = hx.texture1?.getSize();
          let Jx, tx;
          const Sx = cx.width,
            Dx = cx.height,
            ox = await hx.texture1.readPixels(),
            ix = await hx.texture2.readPixels();
          if (!ox) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Jx = GO(ox), !ix) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          tx = GO(ix);
          const Xx = tx.byteLength,
            Ix = new Uint8Array(Xx),
            jx = new Uint8Array(Xx),
            Ax = 4,
            fx = new Nx.Color3(0, 0, 0);
          let Tx = 0,
            ax = 0;
          for (let xx = 0; xx < Dx; ++xx)
            for (let Hx = 0; Hx < Sx; ++Hx) {
              const rx = (Sx * xx + Hx) * Ax,
                cx = {
                  diffuseColor: new Nx.Color3(Jx[rx], Jx[rx + 1], Jx[rx + 2]).toLinearSpace(Kx.rj().useExactSrgbConversions).multiply(Ox.diffuseColor),
                  specularColor: new Nx.Color3(tx[rx], tx[rx + 1], tx[rx + 2]).toLinearSpace(Kx.rj().useExactSrgbConversions).multiply(Ox.specularColor),
                  glossiness: tx[rx + 3] * Ox.glossiness
                },
                Dx = this._convertSpecularGlossinessToMetallicRoughness(cx);
              fx.r = Math.max(fx.r, Dx.baseColor.r), fx.g = Math.max(fx.g, Dx.baseColor.g), fx.b = Math.max(fx.b, Dx.baseColor.b), Tx = Math.max(Tx, Dx.metallic), ax = Math.max(ax, Dx.roughness), jx[rx] = 255 * Dx.baseColor.r, jx[rx + 1] = 255 * Dx.baseColor.g, jx[rx + 2] = 255 * Dx.baseColor.b, jx[rx + 3] = hx.texture1.hasAlpha ? 255 * Jx[rx + 3] : 255, Ix[rx] = 0, Ix[rx + 1] = 255 * Dx.roughness, Ix[rx + 2] = 255 * Dx.metallic, Ix[rx + 3] = 255
            }
          const Px = {
            baseColor: fx,
            metallic: Tx,
            roughness: ax
          };
          let zx = !1,
            Wx = !1;
          for (let xx = 0; xx < Dx; ++xx)
            for (let Hx = 0; Hx < Sx; ++Hx) {
              const Ox = (Sx * xx + Hx) * Ax;
              jx[Ox] /= Px.baseColor.r > fO ? Px.baseColor.r : 1, jx[Ox + 1] /= Px.baseColor.g > fO ? Px.baseColor.g : 1, jx[Ox + 2] /= Px.baseColor.b > fO ? Px.baseColor.b : 1;
              const rx = Nx.Color3.FromInts(jx[Ox], jx[Ox + 1], jx[Ox + 2]).toGammaSpace(Kx.rj().useExactSrgbConversions);
              jx[Ox] = 255 * rx.r, jx[Ox + 1] = 255 * rx.g, jx[Ox + 2] = 255 * rx.b, rx.equalsWithEpsilon(PO, fO) || (Wx = !0), Ix[Ox + 1] /= Px.roughness > fO ? Px.roughness : 1, Ix[Ox + 2] /= Px.metallic > fO ? Px.metallic : 1;
              Nx.Color3.FromInts(255, Ix[Ox + 1], Ix[Ox + 2]).equalsWithEpsilon(PO, fO) || (zx = !0)
            }
          return zx && rx.push((0, Yx.EncodeImageAsync)(Ix, Sx, Dx).then((xx => {
            Px.metallicRoughnessTextureData = xx
          }))), Wx && rx.push((0, Yx.EncodeImageAsync)(jx, Sx, Dx).then((xx => {
            Px.baseColorTextureData = xx
          }))), await Promise.all(rx).then((() => Px))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(xx) {
        const Hx = this._getPerceivedBrightness(xx.diffuseColor),
          Ox = this._getPerceivedBrightness(xx.specularColor),
          rx = 1 - this._getMaxComponent(xx.specularColor),
          Kx = YO(Hx, Ox, rx),
          hx = xx.diffuseColor.scale(rx / (1 - TO.r) / Math.max(1 - Kx, fO)),
          cx = xx.specularColor.subtract(TO.scale(1 - Kx)).scale(1 / Math.max(Kx, fO));
        let Jx = Nx.Color3.Lerp(hx, cx, Kx * Kx);
        Jx = Jx.clampToRef(0, 1, Jx);
        return {
          baseColor: Jx,
          metallic: Kx,
          roughness: 1 - xx.glossiness
        }
      }
      _getPerceivedBrightness(xx) {
        return Math.sqrt(.299 * xx.r * xx.r + .587 * xx.g * xx.g + .114 * xx.b * xx.b)
      }
      _getMaxComponent(xx) {
        return Math.max(xx.r, Math.max(xx.g, xx.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = [],
          Dx = {
            baseColor: xx,
            metallic: Hx,
            roughness: Ox
          };
        if (tx)
          if (cx instanceof yH) {
            if (cx.geometryOpacityTexture) {
              const xx = rx && rx.getInternalTexture() ? rx.getInternalTexture().uniqueId : 0,
                Hx = cx.geometryOpacityTexture && cx.geometryOpacityTexture.getInternalTexture() ? cx.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                Ox = Number(`${xx}${Hx}`),
                Kx = this._textureMap.get(Ox);
              Kx ? Jx.baseColorTexture = Kx : Sx.push(cO("baseColorOpacityTexture", SO(rx ? JO(rx, 0) : tO(1), rx ? JO(rx, 1) : tO(1), rx ? JO(rx, 2) : tO(1), JO(cx.geometryOpacityTexture, 0)), cx.qL()).then((async xx => {
                const Hx = await this.exportTextureAsync(xx, Ox);
                Hx && (Jx.baseColorTexture = Hx)
              })))
            } else rx && Sx.push(this.exportTextureAsync(rx).then((xx => {
              xx && (Jx.baseColorTexture = xx)
            })));
            if (cx._useMetallicFromMetallicTextureBlue && Kx) Sx.push(this.exportTextureAsync(Kx).then((xx => {
              xx && (Jx.metallicRoughnessTexture = xx)
            })));
            else if (hx || Kx) {
              const xx = Kx && Kx.getInternalTexture() ? Kx.getInternalTexture().uniqueId : 0,
                Hx = hx && hx.getInternalTexture() ? hx.getInternalTexture().uniqueId : 0,
                Ox = Number(`${xx}${Hx}`),
                rx = this._textureMap.get(Ox);
              rx ? Jx.metallicRoughnessTexture = rx : Sx.push(cO("MetalRoughTexture", SO(cx.ambientOcclusionTexture ? JO(cx.ambientOcclusionTexture, 0) : tO(1), hx ? JO(hx, 0) : tO(1), Kx ? JO(Kx, 0) : tO(1)), cx.qL()).then((async xx => {
                const Hx = await this.exportTextureAsync(xx, Ox);
                Hx && (Jx.metallicRoughnessTexture = Hx)
              })))
            }
          } else rx && Sx.push(this.exportTextureAsync(rx).then((xx => {
            xx && (Jx.baseColorTexture = xx)
          }))), Kx && Sx.push(this.exportTextureAsync(Kx).then((xx => {
            xx && (Jx.metallicRoughnessTexture = xx)
          })));
        return Sx.length > 0 && (this._exporter._materialNeedsUVsSet.add(cx), await Promise.all(Sx)), Dx
      }
      _getTextureSampler(xx) {
        const Hx = {};
        if (!xx || !(xx instanceof Px.d)) return Hx;
        const Ox = this._getGLTFTextureWrapMode(xx.wrapU);
        10497 !== Ox && (Hx.wrapS = Ox);
        const rx = this._getGLTFTextureWrapMode(xx.wrapV);
        switch (10497 !== rx && (Hx.wrapT = rx), xx.samplingMode) {
          case Px.d.LINEAR_LINEAR:
            Hx.magFilter = 9729, Hx.minFilter = 9729;
            break;
          case Px.d.LINEAR_NEAREST:
            Hx.magFilter = 9729, Hx.minFilter = 9728;
            break;
          case Px.d.NEAREST_LINEAR:
            Hx.magFilter = 9728, Hx.minFilter = 9729;
            break;
          case Px.d.NEAREST_LINEAR_MIPLINEAR:
            Hx.magFilter = 9728, Hx.minFilter = 9987;
            break;
          case Px.d.NEAREST_NEAREST:
            Hx.magFilter = 9728, Hx.minFilter = 9728;
            break;
          case Px.d.NEAREST_LINEAR_MIPNEAREST:
            Hx.magFilter = 9728, Hx.minFilter = 9985;
            break;
          case Px.d.LINEAR_NEAREST_MIPNEAREST:
            Hx.magFilter = 9729, Hx.minFilter = 9984;
            break;
          case Px.d.LINEAR_NEAREST_MIPLINEAR:
            Hx.magFilter = 9729, Hx.minFilter = 9986;
            break;
          case Px.d.NEAREST_NEAREST_MIPLINEAR:
            Hx.magFilter = 9728, Hx.minFilter = 9986;
            break;
          case Px.d.LINEAR_LINEAR_MIPLINEAR:
            Hx.magFilter = 9729, Hx.minFilter = 9987;
            break;
          case Px.d.LINEAR_LINEAR_MIPNEAREST:
            Hx.magFilter = 9729, Hx.minFilter = 9985;
            break;
          case Px.d.NEAREST_NEAREST_MIPNEAREST:
            Hx.magFilter = 9728, Hx.minFilter = 9984
        }
        return Hx
      }
      _getGLTFTextureWrapMode(xx) {
        switch (xx) {
          case Px.d.WRAP_ADDRESSMODE:
            return 10497;
          case Px.d.CLAMP_ADDRESSMODE:
            return 33071;
          case Px.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Kx.Tools.Error(`Unsupported Texture Wrap Mode ${xx}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(xx, Hx, Ox) {
        const rx = {
            diffuseColor: xx._albedoColor,
            specularColor: xx._reflectivityColor,
            glossiness: xx._microSurface
          },
          Kx = xx._albedoTexture,
          hx = xx._reflectivityTexture,
          cx = xx._useMicroSurfaceFromReflectivityMapAlpha;
        if (hx && !cx) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Kx || hx) && Ox) {
          this._exporter._materialNeedsUVsSet.add(xx);
          const Ox = this._exportTextureSampler(Kx || hx),
            cx = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Kx, hx, rx),
            Jx = this._exporter._textures;
          if (cx.baseColorTextureData) {
            const xx = await this._exportImageAsync(`baseColor${Jx.length}`, cx.baseColorTextureData);
            Hx.baseColorTexture = this._exportTextureInfo(xx, Ox, Kx?.coordinatesIndex)
          }
          if (cx.metallicRoughnessTextureData) {
            const xx = await this._exportImageAsync(`metallicRoughness${Jx.length}`, cx.metallicRoughnessTextureData);
            Hx.metallicRoughnessTexture = this._exportTextureInfo(xx, Ox, hx?.coordinatesIndex)
          }
          return cx
        }
        return this._convertSpecularGlossinessToMetallicRoughness(rx)
      }
      async exportPBRMaterialAsync(xx, Hx) {
        const Ox = {},
          rx = {
            name: xx.name
          },
          Kx = xx.isMetallicWorkflow();
        if (Kx) {
          const Hx = xx._albedoColor,
            rx = xx.alpha;
          Hx && (Ox.baseColorFactor = [Hx.r, Hx.g, Hx.b, rx])
        }
        const hx = Kx ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(xx._albedoColor, xx._metallic, xx._roughness, xx._albedoTexture, xx._metallicTexture, xx._metallicTexture, xx, Ox, Hx) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(xx, Ox, Hx);
        await this._setMetallicRoughnessPbrMaterialAsync(hx, xx, rx, Ox, Hx), await this._finishMaterialAsync(rx, xx);
        const cx = this._exporter._materials;
        return cx.push(rx), cx.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(xx, Hx, Ox, rx, hx) {
        if (uO(Ox, Hx), xx.baseColor.equalsWithEpsilon(PO, fO) && Tx.WithinEpsilon(Hx.alpha, 1, fO) || (rx.baseColorFactor = [xx.baseColor.r, xx.baseColor.g, xx.baseColor.b, Hx.alpha]), null != xx.metallic && 1 !== xx.metallic && (rx.metallicFactor = xx.metallic), null != xx.roughness && 1 !== xx.roughness && (rx.roughnessFactor = xx.roughness), null == Hx.backFaceCulling || Hx.backFaceCulling || (Hx._twoSidedLighting || Kx.Tools.Warn(Hx.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Ox.doubleSided = !0), hx) {
          const xx = [],
            Kx = Hx instanceof zH ? Hx._bumpTexture : Hx.geometryNormalTexture;
          Kx && xx.push(this.exportTextureAsync(Kx).then((xx => {
            xx && (Ox.normalTexture = xx, 1 !== Kx.level && (Ox.normalTexture.scale = Kx.level))
          })));
          const hx = Hx instanceof zH ? Hx._ambientTexture : Hx.ambientOcclusionTexture;
          hx && xx.push(new Promise((async xx => {
            if (Hx instanceof yH && rx.metallicRoughnessTexture) {
              const Hx = this._exportTextureSampler(hx),
                Ox = this._exporter._textures[rx.metallicRoughnessTexture.index].source,
                Kx = this._exportTextureInfo(Ox, Hx, hx.coordinatesIndex);
              return this._textureMap.set(hx.uniqueId, Kx), this._exporter._extensionsPostExportTextures("exporter", Kx, hx), xx(Kx)
            }
            return xx(await this.exportTextureAsync(hx))
          })).then((async xx => {
            if (xx) {
              const rx = {
                index: xx.index,
                texCoord: xx.texCoord,
                extensions: xx.extensions
              };
              Ox.occlusionTexture = rx, rx.strength = Hx instanceof zH ? Hx._ambientTextureStrength : Hx.ambientOcclusionTexture.level
            }
          })));
          const cx = Hx instanceof zH ? Hx._emissiveTexture : Hx.emissionColorTexture;
          cx && xx.push(this.exportTextureAsync(cx).then((xx => {
            xx && (Ox.emissiveTexture = xx)
          }))), xx.length > 0 && (this._exporter._materialNeedsUVsSet.add(Hx), await Promise.all(xx))
        }
        const cx = Hx instanceof zH ? Hx._emissiveColor : Hx.emissionColor;
        cx.equalsWithEpsilon(zO, fO) || (Ox.emissiveFactor = cx.Jhx()), Ox.pbrMetallicRoughness = rx
      }
      async exportOpenPBRMaterialAsync(xx, Hx) {
        const Ox = {},
          rx = {
            name: xx.name
          },
          Kx = xx.baseColor,
          hx = xx.geometryOpacity;
        Kx && (Ox.baseColorFactor = [Kx.r, Kx.g, Kx.b, hx]);
        const cx = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(xx.baseColor, xx.baseMetalness, xx.specularRoughness, xx.baseColorTexture, xx.baseMetalnessTexture, xx.specularRoughnessTexture, xx, Ox, Hx);
        await this._setMetallicRoughnessPbrMaterialAsync(cx, xx, rx, Ox, Hx), await this._finishMaterialAsync(rx, xx);
        const Jx = this._exporter._materials;
        return Jx.push(rx), Jx.length - 1
      }
      async exportTextureAsync(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = this._textureMap.get(Hx ?? xx.uniqueId);
        if (Ox) return Ox;
        const rx = this._exportTextureSampler(xx),
          Kx = await this._exportTextureImageAsync(xx);
        return Ox = this._exportTextureInfo(Kx, rx, xx.coordinatesIndex), this._textureMap.set(Hx ?? xx.uniqueId, Ox), this._exporter._extensionsPostExportTextures("exporter", Ox, xx), Ox
      }
      async _exportTextureImageAsync(xx) {
        const Hx = xx.mimeType ?? "none",
          Ox = this._internalTextureToImage,
          rx = xx.getInternalTexture().uniqueId;
        Ox[rx] = Ox[rx] || {};
        let hx = Ox[rx][Hx];
        return void 0 === hx && (hx = (async () => {
          const Ox = await AO(xx);
          if (Ox && WO(Ox.mimeType) && ("none" === Hx || Ox.mimeType === Hx)) return await this._exportImageAsync(xx.name, new Blob([Ox.data], {
            type: Ox.mimeType
          }));
          let rx = "image/png";
          "none" !== Hx && (WO(Hx) ? rx = Hx : (rx = "image/png", Kx.Tools.Warn(`Unsupported media type: ${Hx}. Exporting texture as PNG.`)));
          const hx = xx.getSize(),
            cx = await (0, ax.h)(xx),
            Jx = await (0, Yx.EncodeImageAsync)(cx, hx.width, hx.height, rx);
          return await this._exportImageAsync(xx.name, Jx)
        })(), Ox[rx][Hx] = hx), await hx
      }
      async _exportImageAsync(xx, Hx) {
        const Ox = this._exporter._images;
        let rx;
        if (this._exporter._shouldUseGlb) {
          rx = {
            name: xx,
            mimeType: Hx.type,
            bufferView: void 0
          };
          const Ox = await Hx.arrayBuffer(),
            Kx = this._exporter._bufferManager.createBufferView(new Uint8Array(Ox));
          this._exporter._bufferManager.setBufferView(rx, Kx)
        } else {
          const hx = xx.replace(/\.\/|\/|\.\\|\\/g, "_"),
            cx = function(xx) {
              switch (xx) {
                case "image/jpeg":
                  return ".jpg";
                case "image/png":
                  return ".png";
                case "image/webp":
                  return ".webp";
                case "image/avif":
                  return ".avif";
                case "image/ktx2":
                  return ".ktx2"
              }
            }(Hx.type);
          let Jx = hx + cx;
          Ox.some((xx => xx.uri === Jx)) && (Jx = `${hx}_${Kx.Tools.RandomId()}${cx}`), rx = {
            name: xx,
            uri: Jx
          }, this._exporter._imageData[Jx] = Hx
        }
        return Ox.push(rx), Ox.length - 1
      }
      _exportTextureInfo(xx, Hx, Ox) {
        const rx = this._exporter._textures;
        let Kx = rx.findIndex((Ox => Ox.sampler == Hx && Ox.source === xx)); - 1 === Kx && (Kx = rx.length, rx.push({
          source: xx,
          sampler: Hx
        }));
        const hx = {
          index: Kx
        };
        return Ox && (hx.texCoord = Ox), hx
      }
      _exportTextureSampler(xx) {
        const Hx = this._getTextureSampler(xx),
          Ox = this._exporter._samplers,
          rx = Ox.findIndex((xx => xx.minFilter === Hx.minFilter && xx.magFilter === Hx.magFilter && xx.wrapS === Hx.wrapS && xx.wrapT === Hx.wrapT));
        return -1 !== rx ? rx : (Ox.push(Hx), Ox.length - 1)
      }
    }
    var MO = Ox(42811),
      QO = Ox(42981);
    (0, QO.c)();
    var mO = Ox(39437);
    const sO = rx.Matrix.Compose(new rx.hj(-1, 1, 1), rx.Quaternion.Identity(), rx.hj.Zero());

    function nO(xx, Hx) {
      if (!(xx instanceof ox.e)) return !1;
      if (Hx) {
        if (!xx.getWorldMatrix().equalsWithEpsilon(rx.Matrix.IdentityReadOnly, mO.c)) return !1
      } else {
        if (!xx.getWorldMatrix().multiplyToRef(sO, rx.TmpVectors.Matrix[0]).equalsWithEpsilon(rx.Matrix.IdentityReadOnly, mO.c)) return !1
      }
      return !(xx instanceof ix.e && xx.geometry)
    }
    const lO = rx.hj.ZeroReadOnly,
      eO = rx.Quaternion.Identity(),
      pO = rx.hj.OneReadOnly,
      EO = new rx.hj(-1, 1, 1);

    function RO(xx, Hx) {
      const {
        byteOffset: Ox,
        byteStride: rx,
        type: Kx,
        normalized: hx
      } = xx, cx = xx.getSize(), Jx = Hx.reduce(((xx, Hx) => Hx.getTotalVertices() > xx ? Hx.getTotalVertices() : xx), -Number.MAX_VALUE);
      return {
        byteOffset: Ox,
        byteStride: rx,
        componentCount: cx,
        type: Kx,
        count: Jx * cx,
        normalized: hx,
        totalVertices: Jx,
        kind: xx.getKind()
      }
    }

    function UO(xx) {
      switch (xx) {
        case "MAT2":
        case "VEC4":
          return 4;
        case "MAT3":
          return 9;
        case "MAT4":
          return 16;
        case "SCALAR":
          return 1;
        case "VEC2":
          return 2;
        case "VEC3":
          return 3
      }
    }

    function qO(xx) {
      switch (xx) {
        case Dx.g.PositionKind:
        case Dx.g.NormalKind:
        case Dx.g.TangentKind:
        case Dx.g.ColorKind:
        case Dx.g.MatricesIndicesKind:
        case Dx.g.MatricesIndicesExtraKind:
        case Dx.g.MatricesWeightsKind:
        case Dx.g.MatricesWeightsExtraKind:
        case Dx.g.UVKind:
        case Dx.g.UV2Kind:
        case Dx.g.UV3Kind:
        case Dx.g.UV4Kind:
        case Dx.g.UV5Kind:
        case Dx.g.UV6Kind:
          return !0
      }
      return !1
    }

    function LO(xx) {
      const Hx = Math.sqrt(xx.x * xx.x + xx.y * xx.y + xx.z * xx.z);
      Hx > 0 && (xx.x /= Hx, xx.y /= Hx, xx.z /= Hx)
    }

    function VO(xx) {
      return xx.x *= -1, xx
    }

    function wO(xx) {
      if (xx.x * xx.x + xx.y * xx.y > .5) {
        const Hx = Math.abs(xx.x),
          Ox = Math.abs(xx.y);
        if (Hx > Ox) {
          const Ox = Math.sign(xx.x);
          xx.x = Hx, xx.y *= -Ox, xx.z *= -Ox, xx.w *= Ox
        } else {
          const Hx = Math.sign(xx.y);
          xx.x *= -Hx, xx.y = Ox, xx.z *= Hx, xx.w *= -Hx
        }
      } else {
        const Hx = Math.abs(xx.z),
          Ox = Math.abs(xx.w);
        if (Hx > Ox) {
          const Ox = Math.sign(xx.z);
          xx.x *= -Ox, xx.y *= Ox, xx.z = Hx, xx.w *= -Ox
        } else {
          const Hx = Math.sign(xx.w);
          xx.x *= Hx, xx.y *= -Hx, xx.z *= -Hx, xx.w = Ox
        }
      }
      return xx
    }

    function BO(xx) {
      xx.BHx(-xx.z, xx.w, xx.x, -xx.y)
    }

    function ZO(xx, Hx) {
      const Ox = rx.hj.FromArrayToRef(Hx.translation || [0, 0, 0], 0, rx.TmpVectors.hj[0]),
        Kx = rx.Quaternion.FromArrayToRef(Hx.rotation || [0, 0, 0, 1], 0, rx.TmpVectors.Quaternion[0]),
        hx = rx.Matrix.ComposeToRef(pO, Kx, Ox, rx.TmpVectors.Matrix[0]),
        cx = rx.hj.FromArrayToRef(xx.translation || [0, 0, 0], 0, rx.TmpVectors.hj[2]),
        Jx = rx.Quaternion.FromArrayToRef(xx.rotation || [0, 0, 0, 1], 0, rx.TmpVectors.Quaternion[1]),
        tx = rx.Matrix.ComposeToRef(pO, Jx, cx, rx.TmpVectors.Matrix[1]);
      hx.multiplyToRef(tx, tx), tx.decompose(void 0, Kx, Ox), Ox.equalsWithEpsilon(lO, mO.c) ? delete Hx.translation : Hx.translation = Ox.Jhx(), Kx.equalsWithEpsilon(eO, mO.c) ? delete Hx.rotation : Hx.rotation = Kx.Jhx(), Hx.scale && delete Hx.scale
    }

    function gO(xx, Hx) {
      if (!(Hx instanceof ox.e)) return !1;
      if (!(1 === Hx.getChildren().length && 0 === xx.getChildren().length && xx.parent === Hx)) return !1;
      const Ox = xx.qL(),
        rx = xx instanceof QO.d && !Ox.useRightHandedSystem ? EO : pO;
      return !!Hx.Co.equalsWithEpsilon(rx, mO.c) || (dx.d.Warn(`Cannot collapse node ${xx.name} into parent node ${Hx.name} with modified scaling.`), !1)
    }

    function CO(xx) {
      if (xx instanceof Array) {
        const Hx = new Float32Array(xx);
        return new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength)
      }
      return ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx)
    }

    function kO(xx, Hx) {
      for (const [Ox, rx] of Object.entries(xx)) {
        const Kx = Hx[Ox];
        (Array.isArray(rx) && Array.isArray(Kx) && yO(rx, Kx) || rx === Kx) && delete xx[Ox]
      }
      return xx
    }

    function yO(xx, Hx) {
      return xx.length === Hx.length && xx.every(((xx, Ox) => xx === Hx[Ox]))
    }
    const vO = new Map([
      [Int8Array, (xx, Hx, Ox) => xx.setInt8(Hx, Ox)],
      [Uint8Array, (xx, Hx, Ox) => xx.setUint8(Hx, Ox)],
      [Uint8ClampedArray, (xx, Hx, Ox) => xx.setUint8(Hx, Ox)],
      [Int16Array, (xx, Hx, Ox) => xx.setInt16(Hx, Ox, !0)],
      [Uint16Array, (xx, Hx, Ox) => xx.setUint16(Hx, Ox, !0)],
      [Int32Array, (xx, Hx, Ox) => xx.setInt32(Hx, Ox, !0)],
      [Uint32Array, (xx, Hx, Ox) => xx.setUint32(Hx, Ox, !0)],
      [Float32Array, (xx, Hx, Ox) => xx.setFloat32(Hx, Ox, !0)],
      [Float64Array, (xx, Hx, Ox) => xx.setFloat64(Hx, Ox, !0)]
    ]);
    class xr {
      writeTypedArray(xx) {
        this._checkGrowBuffer(xx.byteLength);
        const Hx = vO.get(xx.constructor);
        for (let Ox = 0; Ox < xx.length; Ox++) Hx(this._dataView, this._byteOffset, xx[Ox]), this._byteOffset += xx.BYTES_PER_ELEMENT
      }
      constructor(xx) {
        this._data = new Uint8Array(xx), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(xx) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, xx), this._byteOffset++
      }
      writeInt8(xx) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, xx), this._byteOffset++
      }
      writeInt16(xx) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, xx, !0), this._byteOffset += 2
      }
      writeUInt16(xx) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, xx, !0), this._byteOffset += 2
      }
      writeInt32(xx) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, xx, !0), this._byteOffset += 4
      }
      writeUInt32(xx) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, xx, !0), this._byteOffset += 4
      }
      writeFloat32(xx) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, xx, !0), this._byteOffset += 4
      }
      writeFloat64(xx) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, xx, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(xx) {
        const Hx = this.byteOffset + xx;
        if (Hx > this._data.byteLength) {
          const xx = new Uint8Array(2 * Hx);
          xx.set(this._data), this._data = xx, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Hr(xx) {
      return xx % 4 === 0 ? 4 : xx % 2 === 0 ? 2 : 1
    }
    class Or {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(xx) {
        let Hx = 0;
        this._bufferViewToData.forEach((xx => {
          Hx += xx.byteLength
        }));
        const Ox = new xr(Hx),
          rx = Array.from(this._bufferViewToData.keys()).sort(((xx, Hx) => Hr(Hx.byteLength) - Hr(xx.byteLength)));
        for (const Kx of rx) {
          Kx.byteOffset = Ox.byteOffset, xx.push(Kx);
          const Hx = xx.length - 1,
            rx = this.getPropertiesWithBufferView(Kx);
          for (const xx of rx) xx.bufferView = Hx;
          Ox.writeTypedArray(this._bufferViewToData.get(Kx)), this._bufferViewToData.delete(Kx)
        }
        return Ox.getOutputData()
      }
      createBufferView(xx, Hx) {
        const Ox = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: xx.byteLength,
          byteStride: Hx
        };
        return this._bufferViewToData.set(Ox, xx), Ox
      }
      createAccessor(xx, Hx, Ox, rx, Kx, hx, cx) {
        this._verifyBufferView(xx);
        const Jx = {
          bufferView: void 0,
          componentType: Ox,
          count: rx,
          type: Hx,
          min: hx?.min,
          max: hx?.max,
          normalized: cx,
          byteOffset: Kx
        };
        return this.setBufferView(Jx, xx), this._accessorToBufferView.set(Jx, xx), Jx
      }
      setBufferView(xx, Hx) {
        this._verifyBufferView(Hx);
        this.getPropertiesWithBufferView(Hx).push(xx)
      }
      removeBufferView(xx) {
        const Hx = this.getPropertiesWithBufferView(xx);
        for (const Ox of Hx) void 0 !== Ox.bufferView && delete Ox.bufferView;
        this._bufferViewToData.delete(xx), this._bufferViewToProperties.delete(xx), this._accessorToBufferView.forEach(((Hx, Ox) => {
          Hx === xx && (void 0 !== Ox.byteOffset && delete Ox.byteOffset, this._accessorToBufferView.delete(Ox))
        }))
      }
      getBufferView(xx) {
        const Hx = this._accessorToBufferView.get(xx);
        return this._verifyBufferView(Hx), Hx
      }
      getPropertiesWithBufferView(xx) {
        return this._verifyBufferView(xx), this._bufferViewToProperties.set(xx, this._bufferViewToProperties.get(xx) ?? []), this._bufferViewToProperties.get(xx)
      }
      getData(xx) {
        return this._verifyBufferView(xx), this._bufferViewToData.get(xx)
      }
      _verifyBufferView(xx) {
        if (void 0 === xx || !this._bufferViewToData.has(xx)) throw new Error(`BufferView ${xx} not found in BufferManager.`)
      }
    }
    var rr = Ox(42986);
    (0, rr.h)();
    var Kr = Ox(43195);
    (0, Kr.d)();
    var hr = Ox(43021),
      cr = Ox(43694);
    (0, cr.h)();
    let Jr = (() => {
      var xx;
      let Hx, Ox, rx = [],
        Kx = [],
        hx = [],
        cx = [];
      return xx = class {
        get influence() {
          return this._influence
        }
        set influence(xx) {
          if (this._influence === xx) return;
          const Hx = this._influence;
          this._influence = xx, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Hx || 0 === xx)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(xx) {
          this._animationPropertiesOverride = xx
        }
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = xx, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new xO.c, this._onDataLayoutChanged = new xO.c, this.id = (0, Fx.k)(this, rx, void 0), this.morphTargetManager = ((0, Fx.k)(this, Kx), (0, Fx.k)(this, hx, null)), this._animationPropertiesOverride = ((0, Fx.k)(this, cx), null), this.id = xx, this.morphTargetManager = Jx, this._scene = Ox || jx.c.LastCreatedScene, this.influence = Hx, this._scene && (this._uniqueId = this._scene.getUniqueId())
        }
        get uniqueId() {
          return this._uniqueId
        }
        get hasPositions() {
          return !!this._positions
        }
        get hasNormals() {
          return !!this._normals
        }
        get hasTangents() {
          return !!this._tangents
        }
        get hasUVs() {
          return !!this._uvs
        }
        get hasUV2s() {
          return !!this._uv2s
        }
        get hasColors() {
          return !!this._colors
        }
        get vertexCount() {
          return this._positions ? this._positions.length / 3 : this._normals ? this._normals.length / 3 : this._tangents ? this._tangents.length / 3 : this._uvs ? this._uvs.length / 2 : this._uv2s ? this._uv2s.length / 2 : this._colors ? this._colors.length / 4 : 0
        }
        Btx(xx) {
          const Hx = this.hasPositions;
          this._positions = xx, Hx !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(xx) {
          const Hx = this.hasNormals;
          this._normals = xx, Hx !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(xx) {
          const Hx = this.hasTangents;
          this._tangents = xx, Hx !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(xx) {
          const Hx = this.hasUVs;
          this._uvs = xx, Hx !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(xx) {
          const Hx = this.hasUV2s;
          this._uv2s = xx, Hx !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(xx) {
          const Hx = this.hasColors;
          this._colors = xx, Hx !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Hx = WH.c.Clone((() => new xx(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Hx._positions = this._positions, Hx._normals = this._normals, Hx._tangents = this._tangents, Hx._uvs = this._uvs, Hx._uv2s = this._uv2s, Hx._colors = this._colors, Hx
        }
        serialize() {
          const xx = {};
          return xx.name = this.name, xx.influence = this.influence, null != this.id && (xx.id = this.id), xx.uniqueId = this.uniqueId, xx.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (xx.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (xx.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (xx.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (xx.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (xx.colors = Array.prototype.slice.call(this.getColors())), WH.c.AppendSerializedAnimations(this, xx), xx
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Hx, Ox) {
          let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Kx = new xx(Hx.name, Hx.influence, Ox, rx);
          if (Kx.Btx(Hx.positions), null != Hx.id && (Kx.id = Hx.id), Hx.normals && Kx.setNormals(Hx.normals), Hx.tangents && Kx.setTangents(Hx.tangents), Hx.uvs && Kx.setUVs(Hx.uvs), Hx.uv2s && Kx.setUV2s(Hx.uv2s), Hx.colors && Kx.setColors(Hx.colors), Hx.animations) {
            for (let xx = 0; xx < Hx.animations.length; xx++) {
              const Ox = Hx.animations[xx],
                rx = (0, UH.d)("BABYLON.Animation");
              rx && Kx.animations.push(rx.Parse(Ox))
            }
            Hx.autoAnimate && Ox && Ox.beginAnimation(Kx, Hx.autoAnimateFrom, Hx.autoAnimateTo, Hx.autoAnimateLoop, Hx.autoAnimateSpeed || 1)
          }
          return Kx
        }
        static FromMesh(Hx, Ox, rx) {
          Ox || (Ox = Hx.name);
          const Kx = new xx(Ox, rx, Hx.qL(), Hx.morphTargetManager);
          return Kx.Btx(Hx.getVerticesData(Ex.k.PositionKind)), Hx.isVerticesDataPresent(Ex.k.NormalKind) && Kx.setNormals(Hx.getVerticesData(Ex.k.NormalKind)), Hx.isVerticesDataPresent(Ex.k.TangentKind) && Kx.setTangents(Hx.getVerticesData(Ex.k.TangentKind)), Hx.isVerticesDataPresent(Ex.k.UVKind) && Kx.setUVs(Hx.getVerticesData(Ex.k.UVKind)), Hx.isVerticesDataPresent(Ex.k.UV2Kind) && Kx.setUV2s(Hx.getVerticesData(Ex.k.UV2Kind)), Hx.isVerticesDataPresent(Ex.k.ColorKind) && Kx.setColors(Hx.getVerticesData(Ex.k.ColorKind)), Kx
        }
      }, (() => {
        const Jx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, ux.L)()], Ox = [(0, ux.L)()], (0, Fx.h)(null, null, Hx, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, Hx) => {
              xx.id = Hx
            }
          },
          metadata: Jx
        }, rx, Kx), (0, Fx.h)(null, null, Ox, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: xx => "morphTargetManager" in xx,
            get: xx => xx.morphTargetManager,
            set: (xx, Hx) => {
              xx.morphTargetManager = Hx
            }
          },
          metadata: Jx
        }, hx, cx), Jx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Jx
        })
      })(), xx
    })();
    var tr, Sr = Ox(43763),
      Dr = Ox(43013);
    ! function(xx) {
      xx[xx.INTANGENT = 0] = "INTANGENT", xx[xx.OUTTANGENT = 1] = "OUTTANGENT"
    }(tr || (tr = {}));
    class or {
      static _IsTransformable(xx) {
        return xx && (xx instanceof ox.e || xx instanceof rr.d || xx instanceof Dr.e)
      }
      static _CreateNodeAnimation(xx, Hx, Ox, rx, hx) {
        if (this._IsTransformable(xx)) {
          const cx = [],
            Jx = [],
            tx = Hx.getKeys(),
            Sx = or._CalculateMinMaxKeyFrames(tx),
            Dx = or._DeduceInterpolation(tx, Ox, rx),
            ox = Dx.interpolationType,
            ix = Dx.shouldBakeAnimation;
          if (ix ? or._CreateBakedAnimation(xx, Hx, Ox, Sx.min, Sx.max, Hx.framePerSecond, hx, cx, Jx, Sx, rx) : "LINEAR" === ox || "STEP" === ox ? or._CreateLinearOrStepAnimation(xx, Hx, Ox, cx, Jx, rx) : "CUBICSPLINE" === ox ? or._CreateCubicSplineAnimation(xx, Hx, Ox, cx, Jx, rx) : or._CreateBakedAnimation(xx, Hx, Ox, Sx.min, Sx.max, Hx.framePerSecond, hx, cx, Jx, Sx, rx), cx.length && Jx.length) {
            return {
              inputs: cx,
              outputs: Jx,
              samplerInterpolation: ox,
              inputsMin: ix ? Sx.min : Kx.Tools.FloatRound(Sx.min / Hx.framePerSecond),
              inputsMax: ix ? Sx.max : Kx.Tools.FloatRound(Sx.max / Hx.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(xx) {
        let Hx = null,
          Ox = "VEC3",
          rx = !1;
        const hx = xx.targetProperty.split(".");
        switch (hx[0]) {
          case "Co":
            Hx = "scale";
            break;
          case "position":
            Hx = "translation";
            break;
          case "rotation":
            Ox = "VEC4", Hx = "rotation";
            break;
          case "rotationQuaternion":
            Ox = "VEC4", rx = !0, Hx = "rotation";
            break;
          case "influence":
            Ox = "SCALAR", Hx = "weights";
            break;
          default:
            Kx.Tools.Error(`Unsupported animatable property ${hx[0]}`)
        }
        return Hx ? {
          animationChannelTargetPath: Hx,
          dataAccessorType: Ox,
          useQuaternion: rx
        } : (Kx.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        let ox;
        if (or._IsTransformable(xx) && xx.animations)
          for (const ix of xx.animations) {
            if (Dx && !Dx(ix)) continue;
            const Kx = or._DeduceAnimationInfo(ix);
            Kx && (ox = {
              name: ix.name,
              samplers: [],
              channels: []
            }, or._AddAnimation(`${ix.name}`, ix.hasRunningRuntimeAnimations ? Hx : ox, xx, ix, Kx.dataAccessorType, Kx.animationChannelTargetPath, rx, hx, cx, Jx, Kx.useQuaternion, tx, Sx), ox.samplers.length && ox.channels.length && Ox.push(ox))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        let ox;
        if (xx instanceof Sr.e) {
          const Kx = xx.morphTargetManager;
          if (Kx)
            for (let ix = 0; ix < Kx.numTargets; ++ix) {
              const Xx = Kx.getTarget(ix);
              for (const Ix of Xx.animations) {
                if (Dx && !Dx(Ix)) continue;
                const Xx = new cr.e(`${Ix.name}`, "influence", Ix.framePerSecond, Ix.dataType, Ix.ah, Ix.enableBlending),
                  jx = [],
                  Nx = Ix.getKeys();
                for (let xx = 0; xx < Nx.length; ++xx) {
                  const Hx = Nx[xx];
                  for (let xx = 0; xx < Kx.numTargets; ++xx) xx == ix ? jx.push(Hx) : jx.push({
                    frame: Hx.frame,
                    value: 0
                  })
                }
                Xx.setKeys(jx, !0);
                const Ax = or._DeduceAnimationInfo(Xx);
                Ax && (ox = {
                  name: Xx.name,
                  samplers: [],
                  channels: []
                }, or._AddAnimation(Ix.name, Ix.hasRunningRuntimeAnimations ? Hx : ox, xx, Xx, Ax.dataAccessorType, Ax.animationChannelTargetPath, rx, hx, cx, Jx, Ax.useQuaternion, tx, Sx, Kx.numTargets), ox.samplers.length && ox.channels.length && Ox.push(ox))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        let Dx;
        if (xx.animationGroups) {
          const ox = xx.animationGroups;
          for (const ix of ox) {
            const ox = new Map,
              Xx = new Map,
              Ix = new Set,
              jx = ix.to - ix.from;
            Dx = {
              name: ix.name,
              channels: [],
              samplers: []
            };
            for (let Hx = 0; Hx < ix.targetedAnimations.length; ++Hx) {
              const Sx = ix.targetedAnimations[Hx],
                jx = Sx.target,
                Nx = Sx.animation;
              if (tx && !tx(Nx)) continue;
              const Ax = Jx.has(jx);
              if (this._IsTransformable(jx) || 1 === jx.length && this._IsTransformable(jx[0])) {
                const xx = or._DeduceAnimationInfo(Sx.animation);
                if (xx) {
                  const Hx = this._IsTransformable(jx) ? jx : this._IsTransformable(jx[0]) ? jx[0] : null;
                  Hx && or._AddAnimation(`${Nx.name}`, Dx, Hx, Nx, xx.dataAccessorType, xx.animationChannelTargetPath, Ox, rx, Kx, hx, xx.useQuaternion, cx, Ax)
                }
              } else if (jx instanceof Jr || 1 === jx.length && jx[0] instanceof Jr) {
                if (or._DeduceAnimationInfo(Sx.animation)) {
                  const Hx = jx instanceof Jr ? jx : jx[0];
                  if (Hx) {
                    const Ox = xx.morphTargetManagers.find((xx => {
                      for (let Ox = 0; Ox < xx.numTargets; ++Ox)
                        if (xx.getTarget(Ox) === Hx) return !0;
                      return !1
                    }));
                    if (Ox) {
                      const rx = xx.meshes.find((xx => xx.morphTargetManager === Ox));
                      rx && (ox.has(rx) || ox.set(rx, new Map), ox.get(rx)?.set(Hx, Nx), Ix.add(rx), Xx.set(rx, Nx))
                    }
                  }
                }
              }
            }
            Ix.forEach((xx => {
              const Hx = xx.morphTargetManager;
              let Jx = null;
              const tx = [],
                Sx = Xx.get(xx).getKeys(),
                Ix = Sx.length;
              for (let Ox = 0; Ox < Ix; ++Ox)
                for (let rx = 0; rx < Hx.numTargets; ++rx) {
                  const Kx = Hx.getTarget(rx),
                    hx = ox.get(xx);
                  if (hx) {
                    const Hx = hx.get(Kx);
                    Hx ? (Jx || (Jx = new cr.e(`${ix.name}_${xx.name}_MorphWeightAnimation`, "influence", Hx.framePerSecond, cr.e.ANIMATIONTYPE_FLOAT, Hx.ah, Hx.enableBlending)), tx.push(Hx.getKeys()[Ox])) : tx.push({
                      frame: ix.from + jx / Ix * Ox,
                      value: Kx.influence,
                      inTangent: Sx[0].inTangent ? 0 : void 0,
                      outTangent: Sx[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Jx.setKeys(tx, !0);
              const Nx = or._DeduceAnimationInfo(Jx);
              Nx && or._AddAnimation(`${ix.name}_${xx.name}_MorphWeightAnimation`, Dx, xx, Jx, Nx.dataAccessorType, Nx.animationChannelTargetPath, Ox, rx, Kx, hx, Nx.useQuaternion, cx, !1, Hx?.numTargets)
            })), Dx.channels.length && Dx.samplers.length && (Sx?.set(ix, Hx.length), Hx.push(Dx))
          }
        }
      }
      static _AddAnimation(xx, Hx, Ox, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix) {
        const jx = or._CreateNodeAnimation(Ox, Kx, cx, ox, ix);
        let Nx, Ax, fx, Tx, ax, Px;
        if (jx) {
          if (Ix) {
            let xx, Hx = 0;
            const Ox = [];
            for (; jx.inputs.length > 0;) xx = jx.inputs.shift(), Hx % Ix == 0 && Ox.push(xx), Hx++;
            jx.inputs = Ox
          }
          const xx = Jx.get(Ox),
            Kx = new Float32Array(jx.inputs);
          Nx = tx.createBufferView(Kx), Ax = tx.createAccessor(Nx, "SCALAR", 5126, jx.inputs.length, void 0, {
            min: [jx.inputsMin],
            max: [jx.inputsMax]
          }), Dx.push(Ax), fx = Dx.length - 1;
          const Sx = new rx.Quaternion,
            ox = new rx.hj,
            ix = new rx.hj,
            zx = Ox instanceof rr.d,
            Wx = UO(hx),
            Yx = new Float32Array(jx.outputs.length * Wx);
          jx.outputs.forEach((function(xx, Hx) {
            let Ox = xx;
            switch (cx) {
              case "translation":
                Xx && (rx.hj.FromArrayToRef(xx, 0, ix), VO(ix), ix.toArray(Ox));
                break;
              case "rotation":
                4 === xx.length ? rx.Quaternion.FromArrayToRef(xx, 0, Sx) : (Ox = new Array(4), rx.hj.FromArrayToRef(xx, 0, ox), rx.Quaternion.FromEulerVectorToRef(ox, Sx)), Xx && (wO(Sx), zx && BO(Sx)), Sx.toArray(Ox)
            }
            Yx.set(Ox, Hx * Wx)
          })), Nx = tx.createBufferView(Yx), Ax = tx.createAccessor(Nx, hx, 5126, jx.outputs.length), Dx.push(Ax), Tx = Dx.length - 1, ax = {
            interpolation: jx.samplerInterpolation,
            input: fx,
            output: Tx
          }, Hx.samplers.push(ax), Px = {
            sampler: Hx.samplers.length - 1,
            target: {
              node: xx,
              path: cx
            }
          }, Hx.channels.push(Px)
        }
      }
      static _CreateBakedAnimation(xx, Hx, Ox, hx, cx, Jx, tx, Sx, Dx, ox, ix) {
        let Xx;
        const Ix = rx.Quaternion.Identity();
        let jx, Nx, Ax, fx, Tx, ax = null,
          Px = null;
        ox.min = Kx.Tools.FloatRound(hx / Jx);
        const zx = Hx.getKeys();
        for (let rx = 0, Wx = zx.length; rx < Wx; ++rx) {
          if (Nx = zx[rx], rx + 1 < Wx)
            if (Ax = zx[rx + 1], Nx.value.equals && Nx.value.equals(Ax.value) || Nx.value === Ax.value) {
              if (0 !== rx) continue;
              Tx = Nx.frame
            } else Tx = Ax.frame;
          else {
            if (fx = zx[rx - 1], Nx.value.equals && Nx.value.equals(fx.value) || Nx.value === fx.value) continue;
            Tx = cx
          }
          if (Tx)
            for (let rx = Nx.frame; rx <= Tx; rx += tx) {
              if (jx = Kx.Tools.FloatRound(rx / Jx), jx === ax) continue;
              ax = jx, Px = jx;
              const hx = {
                key: 0,
                repeatCount: 0,
                ah: Hx.ah
              };
              Xx = Hx._interpolate(rx, hx), or._SetInterpolatedValue(xx, Xx, jx, Hx, Ox, Ix, Sx, Dx, ix)
            }
        }
        Px && (ox.max = Px)
      }
      static _ConvertFactorToVector3OrQuaternion(xx, Hx, Ox, hx, cx) {
        const Jx = or._GetBasePositionRotationOrScale(Hx, hx, cx),
          tx = Ox.targetProperty.split("."),
          Sx = tx ? tx[1] : "",
          Dx = cx ? rx.Quaternion.FromArray(Jx).normalize() : rx.hj.FromArray(Jx);
        switch (Sx) {
          case "x":
          case "y":
          case "z":
            Dx[Sx] = xx;
            break;
          case "w":
            Dx.w = xx;
            break;
          default:
            Kx.Tools.Error(`glTFAnimation: Unsupported component name "${Sx}"!`)
        }
        return Dx
      }
      static _SetInterpolatedValue(xx, Hx, Ox, Kx, hx, cx, Jx, tx, Sx) {
        let Dx;
        Jx.push(Ox), "weights" !== hx ? (Kx.dataType === cr.e.ANIMATIONTYPE_FLOAT && (Hx = this._ConvertFactorToVector3OrQuaternion(Hx, xx, Kx, hx, Sx)), "rotation" === hx ? (Sx ? cx = Hx : (Dx = Hx, rx.Quaternion.RotationYawPitchRollToRef(Dx.y, Dx.x, Dx.z, cx)), tx.push(cx.Jhx())) : (Dx = Hx, tx.push(Dx.Jhx()))) : tx.push([Hx])
      }
      static _CreateLinearOrStepAnimation(xx, Hx, Ox, rx, Kx, hx) {
        for (const cx of Hx.getKeys()) rx.push(cx.frame / Hx.framePerSecond), or._AddKeyframeValue(cx, Hx, Kx, Ox, xx, hx)
      }
      static _CreateCubicSplineAnimation(xx, Hx, Ox, rx, Kx, hx) {
        Hx.getKeys().forEach((function(cx) {
          rx.push(cx.frame / Hx.framePerSecond), or._AddSplineTangent(tr.INTANGENT, Kx, Ox, "CUBICSPLINE", cx, hx), or._AddKeyframeValue(cx, Hx, Kx, Ox, xx, hx), or._AddSplineTangent(tr.OUTTANGENT, Kx, Ox, "CUBICSPLINE", cx, hx)
        }))
      }
      static _GetBasePositionRotationOrScale(xx, Hx, Ox) {
        let Kx;
        if ("rotation" === Hx)
          if (Ox) {
            Kx = (xx.rotationQuaternion ?? rx.Quaternion.Identity()).Jhx()
          } else {
            Kx = (xx.rotation ?? rx.hj.Zero()).Jhx()
          }
        else if ("translation" === Hx) {
          Kx = (xx.position ?? rx.hj.Zero()).Jhx()
        } else {
          Kx = (xx.Co ?? rx.hj.One()).Jhx()
        }
        return Kx
      }
      static _AddKeyframeValue(xx, Hx, Ox, hx, cx, Jx) {
        let tx;
        const Sx = Hx.dataType;
        if (Sx === cr.e.ANIMATIONTYPE_VECTOR3) {
          let Hx = xx.value.Jhx();
          if ("rotation" === hx) {
            const xx = rx.hj.FromArray(Hx);
            Hx = rx.Quaternion.RotationYawPitchRoll(xx.y, xx.x, xx.z).Jhx()
          }
          Ox.push(Hx)
        } else if (Sx === cr.e.ANIMATIONTYPE_FLOAT) {
          if ("weights" === hx) Ox.push([xx.value]);
          else if (tx = this._ConvertFactorToVector3OrQuaternion(xx.value, cx, Hx, hx, Jx), tx) {
            if ("rotation" === hx) {
              const xx = Jx ? tx : rx.Quaternion.RotationYawPitchRoll(tx.y, tx.x, tx.z).normalize();
              Ox.push(xx.Jhx())
            }
            Ox.push(tx.Jhx())
          }
        } else Sx === cr.e.ANIMATIONTYPE_QUATERNION ? Ox.push(xx.value.normalize().Jhx()) : Kx.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(xx, Hx, Ox) {
        let rx, Kx, hx = !1;
        if ("rotation" === Hx && !Ox) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let cx = 0, Jx = xx.length; cx < Jx; ++cx)
          if (Kx = xx[cx], Kx.inTangent || Kx.outTangent)
            if (rx) {
              if ("CUBICSPLINE" !== rx) {
                rx = "LINEAR", hx = !0;
                break
              }
            } else rx = "CUBICSPLINE";
        else if (rx) {
          if ("CUBICSPLINE" === rx || Kx.interpolation && 1 === Kx.interpolation && "STEP" !== rx) {
            rx = "LINEAR", hx = !0;
            break
          }
        } else rx = Kx.interpolation && 1 === Kx.interpolation ? "STEP" : "LINEAR";
        return rx || (rx = "LINEAR"), {
          interpolationType: rx,
          shouldBakeAnimation: hx
        }
      }
      static _AddSplineTangent(xx, Hx, Ox, Kx, hx, cx) {
        let Jx;
        const tx = xx === tr.INTANGENT ? hx.inTangent : hx.outTangent;
        if ("CUBICSPLINE" === Kx) {
          if ("rotation" === Ox)
            if (tx)
              if (cx) Jx = tx.Jhx();
              else {
                const xx = tx;
                Jx = rx.Quaternion.RotationYawPitchRoll(xx.y, xx.x, xx.z).Jhx()
              }
          else Jx = [0, 0, 0, 0];
          else Jx = "weights" === Ox ? tx ? [tx] : [0] : tx ? tx.Jhx() : [0, 0, 0];
          Hx.push(Jx)
        }
      }
      static _CalculateMinMaxKeyFrames(xx) {
        let Hx = 1 / 0,
          Ox = -1 / 0;
        return xx.forEach((function(xx) {
          Hx = Math.min(Hx, xx.frame), Ox = Math.max(Ox, xx.frame)
        })), {
          min: Hx,
          max: Ox
        }
      }
    }

    function ir(xx, Hx, Ox, hx, cx, Jx) {
      const tx = {
          attributes: {},
          influence: xx.influence,
          name: xx.name
        },
        Sx = Hx.geometry;
      if (!Sx) return Kx.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), tx;
      const ox = Jx ? -1 : 1,
        ix = rx.hj.Zero();
      let Xx, Ix;
      if (xx.hasPositions) {
        const hx = xx.getPositions(),
          Jx = Sx.getVerticesData(Dx.g.PositionKind);
        if (Jx) {
          const xx = new Float32Array(Jx.length),
            Hx = [1 / 0, 1 / 0, 1 / 0],
            Kx = [-1 / 0, -1 / 0, -1 / 0];
          Ix = Jx.length / 3, Xx = 0;
          for (let Ox = Xx; Ox < Ix; ++Ox) {
            const cx = rx.hj.FromArray(Jx, 3 * Ox);
            rx.hj.FromArray(hx, 3 * Ox).subtractToRef(cx, ix), ix.x *= ox, Hx[0] = Math.min(Hx[0], ix.x), Kx[0] = Math.max(Kx[0], ix.x), Hx[1] = Math.min(Hx[1], ix.y), Kx[1] = Math.max(Kx[1], ix.y), Hx[2] = Math.min(Hx[2], ix.z), Kx[2] = Math.max(Kx[2], ix.z), xx[3 * Ox] = ix.x, xx[3 * Ox + 1] = ix.y, xx[3 * Ox + 2] = ix.z
          }
          const Sx = Ox.createBufferView(xx, 12),
            Dx = Ox.createAccessor(Sx, "VEC3", 5126, hx.length / 3, 0, {
              min: Hx,
              max: Kx
            });
          cx.push(Dx), tx.attributes.POSITION = cx.length - 1
        } else Kx.Tools.Warn(`Morph target positions for mesh ${Hx.name} were not exported. Mesh does not have position vertex data`)
      }
      if (xx.hasNormals) {
        const hx = xx.getNormals(),
          Jx = Sx.getVerticesData(Dx.g.NormalKind);
        if (Jx) {
          const xx = new Float32Array(Jx.length);
          Ix = Jx.length / 3, Xx = 0;
          for (let Ox = Xx; Ox < Ix; ++Ox) {
            const Hx = rx.hj.FromArray(Jx, 3 * Ox).normalize();
            rx.hj.FromArray(hx, 3 * Ox).normalize().subtractToRef(Hx, ix), xx[3 * Ox] = ix.x * ox, xx[3 * Ox + 1] = ix.y, xx[3 * Ox + 2] = ix.z
          }
          const Hx = Ox.createBufferView(xx, 12),
            Kx = Ox.createAccessor(Hx, "VEC3", 5126, hx.length / 3, 0);
          cx.push(Kx), tx.attributes.NORMAL = cx.length - 1
        } else Kx.Tools.Warn(`Morph target normals for mesh ${Hx.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (xx.hasTangents) {
        const hx = xx.getTangents(),
          Jx = Sx.getVerticesData(Dx.g.TangentKind);
        if (Jx) {
          Ix = Jx.length / 4;
          const xx = new Float32Array(3 * Ix);
          Xx = 0;
          for (let Ox = Xx; Ox < Ix; ++Ox) {
            const Hx = rx.hj.FromArray(Jx, 4 * Ox);
            LO(Hx);
            const Kx = rx.hj.FromArray(hx, 3 * Ox);
            LO(Kx), Kx.subtractToRef(Hx, ix), xx[3 * Ox] = ix.x * ox, xx[3 * Ox + 1] = ix.y, xx[3 * Ox + 2] = ix.z
          }
          const Hx = Ox.createBufferView(xx, 12),
            Kx = Ox.createAccessor(Hx, "VEC3", 5126, Ix, 0);
          cx.push(Kx), tx.attributes.TANGENT = cx.length - 1
        } else Kx.Tools.Warn(`Morph target tangents for mesh ${Hx.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (xx.hasColors) {
        const hx = xx.getColors(),
          Jx = Sx.getVerticesData(Dx.g.ColorKind),
          ox = Sx.getVertexBuffer(Dx.g.ColorKind);
        if (Jx && ox) {
          const xx = ox.getSize();
          Ix = Jx.length / xx;
          const Hx = new Float32Array(Ix * xx);
          Xx = 0;
          for (let Ox = Xx; Ox < Ix; ++Ox)
            if (3 === xx) {
              const Kx = rx.hj.FromArray(Jx, Ox * xx);
              rx.hj.FromArray(hx, Ox * xx).subtractToRef(Kx, ix), Hx[3 * Ox] = ix.x, Hx[3 * Ox + 1] = ix.y, Hx[3 * Ox + 2] = ix.z
            } else if (4 === xx) {
            const Kx = new rx.Vector4,
              cx = rx.Vector4.FromArray(Jx, Ox * xx);
            rx.Vector4.FromArray(hx, Ox * xx).subtractToRef(cx, Kx), Hx[4 * Ox] = Kx.x, Hx[4 * Ox + 1] = Kx.y, Hx[4 * Ox + 2] = Kx.z, Hx[4 * Ox + 3] = Kx.w
          } else Kx.Tools.Warn(`Unsupported number of components for color attribute: ${xx}`);
          const Sx = Ox.createBufferView(Hx, 4 * xx),
            Dx = Ox.createAccessor(Sx, 3 === xx ? "VEC3" : "VEC4", 5126, Ix, 0);
          cx.push(Dx), tx.attributes.COLOR_0 = cx.length - 1
        } else Kx.Tools.Warn(`Morph target colors for mesh ${Hx.name} were not exported. Mesh does not have colors vertex data`)
      }
      return tx
    }
    var Xr = Ox(54926);
    class Ir {}
    Ir.DEFAULT_COLOR = wx.e.White(), Ir.DEFAULT_WIDTH_ATTENUATED = 1, Ir.DEFAULT_WIDTH = .1;
    var jr = Ox(43690);
    class Nr {
      constructor(xx) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = xx
      }
      moveTo(xx, Hx) {
        this._currentPath = new jr.h(xx, Hx), this._tempPaths.push(this._currentPath)
      }
      lineTo(xx, Hx) {
        this._currentPath.addLineTo(xx, Hx)
      }
      quadraticCurveTo(xx, Hx, Ox, rx) {
        this._currentPath.addQuadraticCurveTo(xx, Hx, Ox, rx, this._resolution)
      }
      bezierCurveTo(xx, Hx, Ox, rx, Kx, hx) {
        this._currentPath.addBezierCurveTo(xx, Hx, Ox, rx, Kx, hx, this._resolution)
      }
      extractHoles() {
        for (const xx of this._tempPaths) xx.area() > 0 ? this._holes.push(xx) : this._paths.push(xx);
        if (!this._paths.length && this._holes.length) {
          const xx = this._holes;
          this._holes = this._paths, this._paths = xx
        }
        this._tempPaths.length = 0
      }
      get paths() {
        return this._paths
      }
      get holes() {
        return this._holes
      }
    }

    function Ar(xx, Hx, Ox, rx, Kx, hx) {
      const cx = hx.glyphs[xx] || hx.glyphs["?"];
      if (!cx) return null;
      const Jx = new Nr(Kx);
      if (cx.o) {
        const xx = cx.o.split(" ");
        for (let Kx = 0, hx = xx.length; Kx < hx;) {
          switch (xx[Kx++]) {
            case "m": {
              const hx = parseInt(xx[Kx++]) * Hx + Ox,
                cx = parseInt(xx[Kx++]) * Hx + rx;
              Jx.moveTo(hx, cx);
              break
            }
            case "l": {
              const hx = parseInt(xx[Kx++]) * Hx + Ox,
                cx = parseInt(xx[Kx++]) * Hx + rx;
              Jx.lineTo(hx, cx);
              break
            }
            case "q": {
              const hx = parseInt(xx[Kx++]) * Hx + Ox,
                cx = parseInt(xx[Kx++]) * Hx + rx,
                tx = parseInt(xx[Kx++]) * Hx + Ox,
                Sx = parseInt(xx[Kx++]) * Hx + rx;
              Jx.quadraticCurveTo(tx, Sx, hx, cx);
              break
            }
            case "b": {
              const hx = parseInt(xx[Kx++]) * Hx + Ox,
                cx = parseInt(xx[Kx++]) * Hx + rx,
                tx = parseInt(xx[Kx++]) * Hx + Ox,
                Sx = parseInt(xx[Kx++]) * Hx + rx,
                Dx = parseInt(xx[Kx++]) * Hx + Ox,
                ox = parseInt(xx[Kx++]) * Hx + rx;
              Jx.bezierCurveTo(tx, Sx, Dx, ox, hx, cx);
              break
            }
          }
        }
      }
      return Jx.extractHoles(), {
        offsetX: cx.ha * Hx,
        shapePath: Jx
      }
    }

    function fr(xx, Hx, Ox, rx) {
      const Kx = Array.from(xx),
        hx = Hx / rx.resolution,
        cx = (rx.boundingBox.yMax - rx.boundingBox.yMin + rx.underlineThickness) * hx,
        Jx = [];
      let tx = 0,
        Sx = 0;
      for (let Dx = 0; Dx < Kx.length; Dx++) {
        const xx = Kx[Dx];
        if ("\n" === xx) tx = 0, Sx -= cx;
        else {
          const Hx = Ar(xx, hx, tx, Sx, Ox, rx);
          Hx && (tx += Hx.offsetX, Jx.push(Hx.shapePath))
        }
      }
      return Jx
    }
    class Tr {
      static ConvertPoints(xx, Hx) {
        if (xx.length && Array.isArray(xx) && "number" === typeof xx[0]) return [xx];
        if (xx.length && Array.isArray(xx[0]) && "number" === typeof xx[0][0]) return xx;
        if (xx.length && !Array.isArray(xx[0]) && xx[0] instanceof px.n) {
          const Hx = [];
          for (let Ox = 0; Ox < xx.length; Ox++) {
            const rx = xx[Ox];
            Hx.push(rx.x, rx.y, rx.z)
          }
          return [Hx]
        }
        if (xx.length > 0 && Array.isArray(xx[0]) && xx[0].length > 0 && xx[0][0] instanceof px.n) {
          const Hx = [],
            Ox = xx;
          for (const xx of Ox) Hx.push(xx.flatMap((xx => [xx.x, xx.y, xx.z])));
          return Hx
        }
        if (xx instanceof Float32Array) {
          if (Hx?.floatArrayStride) {
            const Ox = [],
              rx = 3 * Hx.floatArrayStride;
            for (let Hx = 0; Hx < xx.length; Hx += rx) {
              const Kx = new Array(rx);
              for (let Ox = 0; Ox < rx; Ox++) Kx[Ox] = xx[Hx + Ox];
              Ox.push(Kx)
            }
            return Ox
          }
          return [Array.from(xx)]
        }
        if (xx.length && xx[0] instanceof Float32Array) {
          const Hx = [];
          for (const Ox of xx) Hx.push(Array.from(Ox));
          return Hx
        }
        return []
      }
      static OmitZeroLengthPredicate(xx, Hx, Ox) {
        const rx = [];
        return Hx.subtract(xx).lengthSquared() > 0 && rx.push([xx, Hx]), Ox.subtract(Hx).lengthSquared() > 0 && rx.push([Hx, Ox]), xx.subtract(Ox).lengthSquared() > 0 && rx.push([Ox, xx]), 0 === rx.length ? null : rx
      }
      static OmitDuplicatesPredicate(xx, Hx, Ox, rx) {
        const Kx = [];
        return Tr._SearchInPoints(xx, Hx, rx) || Kx.push([xx, Hx]), Tr._SearchInPoints(Hx, Ox, rx) || Kx.push([Hx, Ox]), Tr._SearchInPoints(Ox, xx, rx) || Kx.push([Ox, xx]), 0 === Kx.length ? null : Kx
      }
      static _SearchInPoints(xx, Hx, Ox) {
        for (const rx of Ox)
          for (let Ox = 0; Ox < rx.length; Ox++)
            if (rx[Ox]?.equals(xx) && (rx[Ox + 1]?.equals(Hx) || rx[Ox - 1]?.equals(Hx))) return !0;
        return !1
      }
      static MeshesToLines(xx, Hx) {
        const Ox = [];
        for (let rx = 0; rx < xx.length; rx++) {
          const Kx = xx[rx],
            hx = Kx.getVerticesData(Ex.k.PositionKind),
            cx = Kx.thx();
          if (hx && cx)
            for (let xx = 0, Jx = 0; xx < cx.length; xx++) {
              const tx = 3 * cx[Jx++],
                Sx = 3 * cx[Jx++],
                Dx = 3 * cx[Jx++],
                ox = new px.n(hx[tx], hx[tx + 1], hx[tx + 2]),
                ix = new px.n(hx[Sx], hx[Sx + 1], hx[Sx + 2]),
                Xx = new px.n(hx[Dx], hx[Dx + 1], hx[Dx + 2]);
              if (Hx) {
                const Jx = Hx(ox, ix, Xx, Ox, xx, tx, Kx, rx, hx, cx);
                if (Jx)
                  for (const xx of Jx) Ox.push(xx)
              } else Ox.push([ox, ix], [ix, Xx], [Xx, ox])
            }
        }
        return Ox
      }
      static ToVector3Array(xx) {
        if (Array.isArray(xx[0])) {
          const Hx = [],
            Ox = xx;
          for (const xx of Ox) {
            const Ox = [];
            for (let Hx = 0; Hx < xx.length; Hx += 3) Ox.push(new px.n(xx[Hx], xx[Hx + 1], xx[Hx + 2]));
            Hx.push(Ox)
          }
          return Hx
        }
        const Hx = xx,
          Ox = [];
        for (let rx = 0; rx < Hx.length; rx += 3) Ox.push(new px.n(Hx[rx], Hx[rx + 1], Hx[rx + 2]));
        return Ox
      }
      static ToNumberArray(xx) {
        return xx.flatMap((xx => [xx.x, xx.y, xx.z]))
      }
      static GetPointsCountInfo(xx) {
        const Hx = new Array(xx.length);
        let Ox = 0;
        for (let rx = xx.length; rx--;) Hx[rx] = xx[rx].length / 3, Ox += Hx[rx];
        return {
          total: Ox,
          counts: Hx
        }
      }
      static GetLineLength(xx) {
        if (0 === xx.length) return 0;
        let Hx;
        Hx = "number" === typeof xx[0] ? Tr.ToVector3Array(xx) : xx;
        const Ox = px.j.hj[0];
        let rx = 0;
        for (let Kx = 0; Kx < Hx.length - 1; Kx++) {
          const xx = Hx[Kx];
          rx += Hx[Kx + 1].subtractToRef(xx, Ox).length()
        }
        return rx
      }
      static GetLineLengthArray(xx, Hx) {
        const Ox = Hx ? new Float32Array(Hx, 0, xx.length / 3) : new Float32Array(xx.length / 3);
        let rx = 0;
        for (let Kx = 0, hx = xx.length / 3 - 1; Kx < hx; Kx++) {
          let Hx = xx[3 * Kx + 0],
            hx = xx[3 * Kx + 1],
            cx = xx[3 * Kx + 2];
          Hx -= xx[3 * Kx + 3], hx -= xx[3 * Kx + 4], cx -= xx[3 * Kx + 5];
          rx += Math.sqrt(Hx * Hx + hx * hx + cx * cx), Ox[Kx + 1] = rx
        }
        return Ox
      }
      static SegmentizeSegmentByCount(xx, Hx, Ox) {
        const rx = [],
          Kx = Hx.subtract(xx),
          hx = px.j.hj[0];
        hx.NHx(Ox);
        const cx = px.j.hj[1];
        Kx.divideToRef(hx, cx);
        let Jx = xx.clone();
        rx.push(Jx);
        for (let tx = 0; tx < Ox; tx++) Jx = Jx.clone(), rx.push(Jx.addInPlace(cx));
        return rx
      }
      static SegmentizeLineBySegmentLength(xx, Hx) {
        const Ox = xx[0] instanceof px.n ? Tr.GetLineSegments(xx) : "number" === typeof xx[0] ? Tr.GetLineSegments(Tr.ToVector3Array(xx)) : xx,
          rx = [];
        for (const Kx of Ox)
          if (Kx.length > Hx) {
            const xx = Tr.SegmentizeSegmentByCount(Kx.point1, Kx.point2, Math.ceil(Kx.length / Hx));
            for (const Hx of xx) rx.push(Hx)
          } else rx.push(Kx.point1), rx.push(Kx.point2);
        return rx
      }
      static SegmentizeLineBySegmentCount(xx, Hx) {
        const Ox = "number" === typeof xx[0] ? Tr.ToVector3Array(xx) : xx,
          rx = Tr.GetLineLength(Ox) / Hx;
        return Tr.SegmentizeLineBySegmentLength(Ox, rx)
      }
      static GetLineSegments(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < xx.length - 1; Ox++) {
          const rx = xx[Ox],
            Kx = xx[Ox + 1],
            hx = Kx.subtract(rx).length();
          Hx.push({
            point1: rx,
            point2: Kx,
            length: hx
          })
        }
        return Hx
      }
      static GetMinMaxSegmentLength(xx) {
        const Hx = Tr.GetLineSegments(xx).sort((xx => xx.length));
        return {
          min: Hx[0].length,
          max: Hx[Hx.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kx = Hx * Ox;
        let hx = 0,
          cx = 0;
        const Jx = xx.length;
        for (let Sx = 0; Sx < Jx; Sx++) {
          if (Kx <= hx + xx[Sx].length) {
            cx = Sx;
            break
          }
          hx += xx[Sx].length
        }
        const tx = (Kx - hx) / xx[cx].length;
        return xx[cx].point2.subtractToRef(xx[cx].point1, px.j.hj[0]), px.j.hj[0].scaleToRef(tx, px.j.hj[1]), rx || px.j.hj[1].addInPlace(xx[cx].point1), px.j.hj[1].clone()
      }
      static GetCircleLinePoints(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Hx;
        const hx = [];
        for (let cx = 0; cx <= Hx; cx++) hx.push(new px.n(Math.cos(cx * Kx) * xx, Math.sin(cx * Kx) * rx, Ox));
        return hx
      }
      static GetBezierLinePoints(xx, Hx, Ox, rx) {
        return jr.f.CreateQuadraticBezier(xx, Hx, Ox, rx).getPoints().flatMap((xx => [xx.x, xx.y, xx.z]))
      }
      static GetArrowCap(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [xx.clone(), xx.add(Hx.multiplyByFloats(Ox, Ox, Ox))],
          widths: [rx, Kx, hx, cx]
        }
      }
      static GetPointsFromText(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const cx = [],
          Jx = fr(xx, Hx, Ox, rx);
        for (const tx of Jx) {
          for (const xx of tx.paths) {
            const Hx = [],
              Ox = xx.getPoints();
            for (const xx of Ox) Hx.push(xx.x, xx.y, Kx);
            cx.push(Hx)
          }
          if (hx)
            for (const xx of tx.holes) {
              const Hx = [],
                Ox = xx.getPoints();
              for (const xx of Ox) Hx.push(xx.x, xx.y, Kx);
              cx.push(Hx)
            }
        }
        return cx
      }
      static Color3toRGBAUint8(xx) {
        const Hx = new Uint8Array(4 * xx.length);
        for (let Ox = 0, rx = 0; Ox < xx.length; Ox++) Hx[rx++] = 255 * xx[Ox].r, Hx[rx++] = 255 * xx[Ox].g, Hx[rx++] = 255 * xx[Ox].b, Hx[rx++] = 255;
        return Hx
      }
      static CreateColorsTexture(xx, Hx, Ox, rx) {
        const Kx = rx.rj().getCaps().maxTextureSize ?? 1,
          hx = Hx.length > Kx ? Kx : Hx.length,
          cx = Math.ceil(Hx.length / Kx);
        cx > 1 && (Hx = [...Hx, ...Array(hx * cx - Hx.length).fill(Hx[0])]);
        const Jx = Tr.Color3toRGBAUint8(Hx),
          tx = new zx.d(Jx, hx, cx, DO.c.TEXTUREFORMAT_RGBA, rx, !1, !0, Ox);
        return tx.name = xx, tx
      }
      static PrepareEmptyColorsTexture(xx) {
        if (!Ir.EmptyColorsTexture) {
          const Hx = new Uint8Array(4);
          Ir.EmptyColorsTexture = new zx.d(Hx, 1, 1, DO.c.TEXTUREFORMAT_RGBA, xx, !1, !1, zx.d.NEAREST_NEAREST), Ir.EmptyColorsTexture.name = "grlEmptyColorsTexture", Ir.EmptyColorsTexture.gL.addOnce((() => {
            Ir.EmptyColorsTexture = null
          }))
        }
        return Ir.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        Ir.EmptyColorsTexture?.dispose(), Ir.EmptyColorsTexture = null
      }
      static BooleanToNumber(xx) {
        return xx ? 1 : 0
      }
    }
    class ar extends Rx.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class Pr extends Ux.c {
      isCompatible(xx) {
        return !0
      }
      constructor(xx, Hx, Ox) {
        Ox = Ox || {
          color: Ir.DEFAULT_COLOR
        };
        const rx = new ar;
        rx.GREASED_LINE_HAS_COLOR = !!Ox.color && !Ox.useColors, rx.GREASED_LINE_SIZE_ATTENUATION = Ox.sizeAttenuation ?? !1, rx.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === Ox.colorDistributionType, rx.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Hx ?? xx.qL()).useRightHandedSystem, rx.GREASED_LINE_CAMERA_FACING = Ox.cameraFacing ?? !0, super(xx, Pr.GREASED_LINE_MATERIAL_NAME, 200, rx, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = Ox?.forceGLSL || Pr.ForceGLSL, this._scene = Hx ?? xx.qL(), this._engine = this._scene.rj(), this._cameraFacing = Ox.cameraFacing ?? !0, this.visibility = Ox.visibility ?? 1, this.useDash = Ox.useDash ?? !1, this.dashRatio = Ox.dashRatio ?? .5, this.dashOffset = Ox.dashOffset ?? 0, this.width = Ox.width ? Ox.width : Ox.sizeAttenuation ? Ir.DEFAULT_WIDTH_ATTENUATED : Ir.DEFAULT_WIDTH, this._sizeAttenuation = Ox.sizeAttenuation ?? !1, this.colorMode = Ox.colorMode ?? 0, this._color = Ox.color ?? null, this.useColors = Ox.useColors ?? !1, this._colorsDistributionType = Ox.colorDistributionType ?? 0, this.colorsSampling = Ox.colorsSampling ?? zx.d.NEAREST_NEAREST, this._colors = Ox.colors ?? null, this.dashCount = Ox.dashCount ?? 1, this.resolution = Ox.resolution ?? new px.m(this._engine.getRenderWidth(), this._engine.getRenderHeight()), Ox.colorsTexture ? this.colorsTexture = Ox.colorsTexture : this._colors ? this.colorsTexture = Tr.CreateColorsTexture(`${xx.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? Ir.DEFAULT_COLOR, Tr.PrepareEmptyColorsTexture(this._scene)), this._engine.gL.add((() => {
          Tr.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(xx) {
        xx.push("grl_offsets"), xx.push("grl_widths"), xx.push("grl_colorPointers"), xx.push("grl_counters"), this._cameraFacing ? (xx.push("grl_previousAndSide"), xx.push("grl_nextAndCounters")) : xx.push("grl_slopes")
      }
      getSamplers(xx) {
        xx.push("grl_colors")
      }
      getActiveTextures(xx) {
        this.colorsTexture && xx.push(this.colorsTexture)
      }
      getUniforms() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Hx = [{
          name: "grl_singleColor",
          size: 3,
          type: "vec3"
        }, {
          name: "grl_textureSize",
          size: 2,
          type: "vec2"
        }, {
          name: "grl_dashOptions",
          size: 4,
          type: "vec4"
        }, {
          name: "grl_colorMode_visibility_colorsWidth_useColors",
          size: 4,
          type: "vec4"
        }];
        return this._cameraFacing && Hx.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === xx && Hx.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Hx,
          vertex: this._cameraFacing && this._isGLSL(xx) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(xx) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(xx) {
        if (this._cameraFacing) {
          xx.MHx("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || xx.MHx("viewProjection", this._scene.getTransformMatrix());
          const Hx = px.j.Vector4[0];
          Hx.x = this._aspect, Hx.y = this._resolution.x, Hx.z = this._resolution.y, Hx.w = this.width, xx.updateVector4("grl_aspect_resolution_lineWidth", Hx)
        }
        const Hx = px.j.Vector4[0];
        Hx.x = Tr.BooleanToNumber(this.useDash), Hx.y = this._dashArray, Hx.z = this.dashOffset, Hx.w = this.dashRatio, xx.updateVector4("grl_dashOptions", Hx);
        const Ox = px.j.Vector4[1];
        Ox.x = this.colorMode, Ox.y = this.visibility, Ox.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, Ox.w = Tr.BooleanToNumber(this.useColors), xx.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", Ox), this._color && xx.updateColor3("grl_singleColor", this._color);
        const rx = this.colorsTexture ?? Ir.EmptyColorsTexture;
        xx.setTexture("grl_colors", rx), xx.updateFloat2("grl_textureSize", rx?.getSize().width ?? 1, rx?.getSize().height ?? 1)
      }
      prepareDefines(xx, Hx, Ox) {
        xx.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, xx.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, xx.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, xx.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Hx.useRightHandedSystem, xx.GREASED_LINE_CAMERA_FACING = this._cameraFacing, xx.GREASED_LINE_USE_OFFSETS = !!Ox.offsets
      }
      getClassName() {
        return Pr.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Hx) ? function(xx, Hx) {
          if ("vertex" === xx) {
            const xx = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Hx && (xx["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), xx
          }
          return "fragment" === xx ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(xx, this._cameraFacing) : function(xx, Hx) {
          if ("vertex" === xx) {
            const xx = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Hx && (xx["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), xx
          }
          return "fragment" === xx ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(xx, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(xx) {
        this.setColors(xx)
      }
      setColors(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this._colors?.length ?? 0;
        if (this._colors = xx, null !== xx && 0 !== xx.length) {
          if (!Hx || Ox)
            if (this.colorsTexture && rx === xx.length && !Ox) {
              const Hx = Tr.Color3toRGBAUint8(xx);
              this.colorsTexture.update(Hx)
            } else this.colorsTexture?.dispose(), this.colorsTexture = Tr.CreateColorsTexture(`${this._material.name}-colors-texture`, xx, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(xx) {
        this._dashCount = xx, this._dashArray = 1 / xx
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(xx) {
        this._sizeAttenuation = xx, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(xx) {
        this.setColor(xx)
      }
      setColor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== xx || null !== this._color && null === xx ? (this._color = xx, Hx || this.markAllDefinesAsDirty()) : this._color = xx
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(xx) {
        this._colorsDistributionType = xx, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(xx) {
        this._aspect = xx.x / xx.y, this._resolution = xx
      }
      serialize() {
        const xx = super.serialize(),
          Hx = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this.colorsSampling,
            colorMode: this.colorMode,
            dashCount: this._dashCount,
            dashOffset: this.dashOffset,
            dashRatio: this.dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this.useColors,
            useDash: this.useDash,
            visibility: this.visibility,
            width: this.width
          };
        return this._colors && (Hx.colors = this._colors), this._color && (Hx.color = this._color), xx.greasedLineMaterialOptions = Hx, xx
      }
      parse(xx, Hx, Ox) {
        super.parse(xx, Hx, Ox);
        const rx = xx.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), rx.color && this.setColor(rx.color, !0), rx.colorDistributionType && (this.colorsDistributionType = rx.colorDistributionType), rx.colors && (this.colors = rx.colors), rx.colorsSampling && (this.colorsSampling = rx.colorsSampling), rx.colorMode && (this.colorMode = rx.colorMode), rx.useColors && (this.useColors = rx.useColors), rx.visibility && (this.visibility = rx.visibility), rx.useDash && (this.useDash = rx.useDash), rx.dashCount && (this.dashCount = rx.dashCount), rx.dashRatio && (this.dashRatio = rx.dashRatio), rx.dashOffset && (this.dashOffset = rx.dashOffset), rx.width && (this.width = rx.width), rx.sizeAttenuation && (this.sizeAttenuation = rx.sizeAttenuation), rx.resolution && (this.resolution = rx.resolution), this.colors ? this.colorsTexture = Tr.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Hx) : Tr.PrepareEmptyColorsTexture(Hx), this.markAllDefinesAsDirty()
      }
      copyTo(xx) {
        const Hx = xx;
        Hx.colorsTexture?.dispose(), this._colors && (Hx.colorsTexture = Tr.CreateColorsTexture(`${Hx._material.name}-colors-texture`, this._colors, Hx.colorsSampling, this._scene)), Hx.setColor(this.color, !0), Hx.colorsDistributionType = this.colorsDistributionType, Hx.colorsSampling = this.colorsSampling, Hx.colorMode = this.colorMode, Hx.useColors = this.useColors, Hx.visibility = this.visibility, Hx.useDash = this.useDash, Hx.dashCount = this.dashCount, Hx.dashRatio = this.dashRatio, Hx.dashOffset = this.dashOffset, Hx.width = this.width, Hx.sizeAttenuation = this.sizeAttenuation, Hx.resolution = this.resolution, Hx.markAllDefinesAsDirty()
      }
      _isGLSL(xx) {
        return 0 === xx || this._forceGLSL
      }
    }
    Pr.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", Pr.ForceGLSL = !1;
    var zr = Ox(43156),
      Wr = Ox(43165),
      Yr = Ox(41062),
      Fr = Ox(43221),
      ur = Ox(42548);
    class dr extends Fr.u {
      constructor(xx, Hx, rx) {
        const Kx = Hx.rj(),
          hx = Kx.isWebGPU && !(rx.forceGLSL || dr.ForceGLSL),
          cx = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Hx.useRightHandedSystem && cx.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Jx = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        rx.cameraFacing ? (cx.push("GREASED_LINE_CAMERA_FACING"), Jx.push("grl_previousAndSide", "grl_nextAndCounters")) : (Jx.push("grl_slopes"), Jx.push("grl_counters"));
        const tx = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (hx || tx.push("world", "viewProjection", "view", "projection"), super(xx, Hx, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: hx ? ["Scene", "Mesh"] : void 0,
            attributes: Jx,
            uniforms: tx,
            samplers: hx ? [] : ["grlColors"],
            defines: cx,
            extraInitializationsAsync: async () => {
              hx ? await Promise.all([Ox.e(658).then((() => Ox(66097))), Ox.e(714).then((() => Ox(66101)))]) : await Promise.all([Ox.e(651).then((() => Ox(66108))), Ox.e(715).then((() => Ox(66114)))])
            },
            shaderLanguage: hx ? 1 : 0
          }), this._color = wx.e.White(), this._colorsDistributionType = 0, this._colorsTexture = null, rx = rx || {
            color: Ir.DEFAULT_COLOR
          }, this.visibility = rx.visibility ?? 1, this.useDash = rx.useDash ?? !1, this.dashRatio = rx.dashRatio ?? .5, this.dashOffset = rx.dashOffset ?? 0, this.dashCount = rx.dashCount ?? 1, this.width = rx.width ? rx.width : rx.sizeAttenuation && rx.cameraFacing ? Ir.DEFAULT_WIDTH_ATTENUATED : Ir.DEFAULT_WIDTH, this.sizeAttenuation = rx.sizeAttenuation ?? !1, this.color = rx.color ?? wx.e.White(), this.useColors = rx.useColors ?? !1, this.colorsDistributionType = rx.colorDistributionType ?? 0, this.colorsSampling = rx.colorsSampling ?? zx.d.NEAREST_NEAREST, this.colorMode = rx.colorMode ?? 0, this._colors = rx.colors ?? null, this._cameraFacing = rx.cameraFacing ?? !0, this.resolution = rx.resolution ?? new px.m(Kx.getRenderWidth(), Kx.getRenderHeight()), rx.colorsTexture ? this.colorsTexture = rx.colorsTexture : this._colors ? this.colorsTexture = Tr.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Hx) : (this._color = this._color ?? Ir.DEFAULT_COLOR, this.colorsTexture = Tr.PrepareEmptyColorsTexture(Hx)), hx) {
          const xx = new ur.e;
          xx.setParameters(), xx.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", xx)
        }
        Kx.gL.add((() => {
          Tr.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== Ir.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new px.m(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(xx) {
        this.setColors(xx)
      }
      setColors(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this._colors?.length ?? 0;
        if (this._colors = xx, null !== xx && 0 !== xx.length) {
          if (!Hx || Ox)
            if (this._colorsTexture && rx === xx.length && !Ox) {
              const Hx = Tr.Color3toRGBAUint8(xx);
              this._colorsTexture.update(Hx)
            } else this._colorsTexture && this._colorsTexture !== Ir.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = Tr.CreateColorsTexture(`${this.name}-colors-texture`, xx, this.colorsSampling, this.qL())
        } else {
          this._colorsTexture && this._colorsTexture !== Ir.EmptyColorsTexture && this._colorsTexture.dispose();
          const xx = this.qL();
          xx && (this.colorsTexture = Tr.PrepareEmptyColorsTexture(xx))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(xx) {
        this._colorsTexture = xx, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(xx) {
        this._width = xx, this.setFloat("grlWidth", xx)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(xx) {
        this._useColors = xx, this.setFloat("grlUseColors", Tr.BooleanToNumber(xx))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(xx) {
        this._colorsSampling = xx
      }
      get visibility() {
        return this._visibility
      }
      set visibility(xx) {
        this._visibility = xx, this.setFloat("grlVisibility", xx)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(xx) {
        this._useDash = xx, this.setFloat("grlUseDash", Tr.BooleanToNumber(xx))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(xx) {
        this._dashOffset = xx, this.setFloat("grlDashOffset", xx)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(xx) {
        this._dashRatio = xx, this.setFloat("grlDashRatio", xx)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(xx) {
        this._dashCount = xx, this._dashArray = 1 / xx, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(xx) {
        this._sizeAttenuation = xx, this.setFloat("grlSizeAttenuation", Tr.BooleanToNumber(xx))
      }
      get color() {
        return this._color
      }
      set color(xx) {
        this.setColor(xx)
      }
      setColor(xx) {
        xx = xx ?? Ir.DEFAULT_COLOR, this._color = xx, this.setColor3("grlColor", xx)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(xx) {
        this._colorsDistributionType = xx, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(xx) {
        this._colorMode = xx, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(xx) {
        this._resolution = xx, this.setVector2("grlResolution", xx), this.setFloat("grlAspect", xx.x / xx.y)
      }
      serialize() {
        const xx = super.serialize(),
          Hx = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this._colorsSampling,
            colorMode: this._colorMode,
            color: this._color,
            dashCount: this._dashCount,
            dashOffset: this._dashOffset,
            dashRatio: this._dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this._useColors,
            useDash: this._useDash,
            visibility: this._visibility,
            width: this._width,
            cameraFacing: this._cameraFacing
          };
        return this._colors && (Hx.colors = this._colors), xx.greasedLineMaterialOptions = Hx, xx
      }
      parse(xx, Hx, Ox) {
        const rx = xx.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), rx.color && (this.color = rx.color), rx.colorDistributionType && (this.colorsDistributionType = rx.colorDistributionType), rx.colorsSampling && (this.colorsSampling = rx.colorsSampling), rx.colorMode && (this.colorMode = rx.colorMode), rx.useColors && (this.useColors = rx.useColors), rx.visibility && (this.visibility = rx.visibility), rx.useDash && (this.useDash = rx.useDash), rx.dashCount && (this.dashCount = rx.dashCount), rx.dashRatio && (this.dashRatio = rx.dashRatio), rx.dashOffset && (this.dashOffset = rx.dashOffset), rx.width && (this.width = rx.width), rx.sizeAttenuation && (this.sizeAttenuation = rx.sizeAttenuation), rx.resolution && (this.resolution = rx.resolution), rx.colors ? this.colorsTexture = Tr.CreateColorsTexture(`${this.name}-colors-texture`, rx.colors, this.colorsSampling, this.qL()) : this.colorsTexture = Tr.PrepareEmptyColorsTexture(Hx), this._cameraFacing = rx.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Gr, br, Mr;
    dr.ForceGLSL = !1,
      function(xx) {
        xx[xx.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", xx[xx.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Gr || (Gr = {})),
      function(xx) {
        xx[xx.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", xx[xx.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", xx[xx.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(br || (br = {})),
      function(xx) {
        xx[xx.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", xx[xx.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", xx[xx.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", xx[xx.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", xx[xx.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Mr || (Mr = {}));
    class Qr extends zr.c {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, null, null, !1, !1), this.name = xx, this._options = Ox, this._lazy = !1, this._updatable = !1, this._engine = Hx.rj(), this._lazy = Ox.lazy ?? !1, this._updatable = Ox.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = Ox.colorPointers ?? [], this._widths = Ox.widths ?? new Array(Ox.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(xx) {
        let Hx = 0;
        for (const rx of this._points) Hx += rx.length;
        const Ox = Hx / 3 * 2 - this._widths.length;
        for (let rx = 0; rx < Ox; rx++) this._widths.push(xx)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.tj && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(xx, Hx) {
        for (const Ox of xx) this._points.push(Ox);
        this._lazy || this.setPoints(this._points, Hx)
      }
      dispose(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(xx, Hx)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(xx) {
        this._uvs = xx instanceof Float32Array ? xx : new Float32Array(xx), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(xx) {
        this.material instanceof dr && this.material.setDefine("GREASED_LINE_USE_OFFSETS", xx?.length > 0), this._offsets = xx, this._offsetsBuffer ? this._offsetsBuffer.update(xx) : this._createOffsetsBuffer(xx)
      }
      get widths() {
        return this._widths
      }
      set widths(xx) {
        this._widths = xx, this._lazy || this._widthsBuffer && this._widthsBuffer.update(xx)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(xx) {
        this._colorPointers = xx, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(xx)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof dr) return this.material;
        const xx = this.material?.pluginManager?.getPlugin(Pr.GREASED_LINE_MATERIAL_NAME);
        return xx || void 0
      }
      get points() {
        const xx = [];
        return Yr.d.DeepCopy(this._points, xx), xx
      }
      setPoints(xx, Hx) {
        this._points = Tr.ConvertPoints(xx, Hx?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Hx?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Hx)
      }
      _initGreasedLine() {
        this._vertexPositions = [], this._indices = [], this._uvs = []
      }
      _createLineOptions() {
        return {
          points: this._points,
          colorPointers: this._colorPointers,
          lazy: this._lazy,
          updatable: this._updatable,
          uvs: this._uvs,
          widths: this._widths,
          ribbonOptions: this._options.ribbonOptions
        }
      }
      serialize(xx) {
        super.serialize(xx), xx.type = this.getClassName(), xx.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new Wr.d;
        return Hx.positions = this._vertexPositions, Hx.indices = this._indices, Hx.uvs = this._uvs, xx && (Hx.normals = [], Wr.d.ComputeNormals(this._vertexPositions, this._indices, Hx.normals)), Hx.applyToMesh(this, this._options.updatable), Hx
      }
      _createOffsetsBuffer(xx) {
        const Hx = this._scene.rj(),
          Ox = new Ex.b(Hx, xx, this._updatable, 3);
        this.setVerticesBuffer(Ox.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = Ox
      }
    }
    class mr {
      constructor(xx, Hx) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = xx, this.wasAddedByNoopNode = Hx
      }
      getIndicesAccessor(xx, Hx, Ox, rx, Kx) {
        return this._indicesAccessorMap.get(xx)?.get(Hx)?.get(Ox)?.get(rx)?.get(Kx)
      }
      setIndicesAccessor(xx, Hx, Ox, rx, Kx, hx) {
        let cx = this._indicesAccessorMap.get(xx);
        cx || (cx = new Map, this._indicesAccessorMap.set(xx, cx));
        let Jx = cx.get(Hx);
        Jx || (Jx = new Map, cx.set(Hx, Jx));
        let tx = Jx.get(Ox);
        tx || (tx = new Map, Jx.set(Ox, tx));
        let Sx = tx.get(rx);
        Sx || (Sx = new Map, tx.set(rx, Sx)), Sx.set(Kx, hx)
      }
      pushExportedNode(xx) {
        this._exportedNodes.has(xx) || this._exportedNodes.add(xx)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(xx) {
        return this._vertexBufferViewMap.get(xx)
      }
      setVertexBufferView(xx, Hx) {
        this._vertexBufferViewMap.set(xx, Hx)
      }
      setRemappedBufferView(xx, Hx, Ox) {
        this._remappedBufferView.set(xx, new Map), this._remappedBufferView.get(xx).set(Hx, Ox)
      }
      getRemappedBufferView(xx, Hx) {
        return this._remappedBufferView.get(xx)?.get(Hx)
      }
      getVertexAccessor(xx, Hx, Ox) {
        return this._vertexAccessorMap.get(xx)?.get(Hx)?.get(Ox)
      }
      setVertexAccessor(xx, Hx, Ox, rx) {
        let Kx = this._vertexAccessorMap.get(xx);
        Kx || (Kx = new Map, this._vertexAccessorMap.set(xx, Kx));
        let hx = Kx.get(Hx);
        hx || (hx = new Map, Kx.set(Hx, hx)), hx.set(Ox, rx)
      }
      hasVertexColorAlpha(xx) {
        return this._vertexMapColorAlpha.get(xx) || !1
      }
      setHasVertexColorAlpha(xx, Hx) {
        return this._vertexMapColorAlpha.set(xx, Hx)
      }
      getMesh(xx) {
        return this._meshMap.get(xx)
      }
      setMesh(xx, Hx) {
        this._meshMap.set(xx, Hx)
      }
      bindMorphDataToMesh(xx, Hx) {
        const Ox = this._meshMorphTargetMap.get(xx) || [];
        this._meshMorphTargetMap.set(xx, Ox), -1 === Ox.indexOf(Hx) && Ox.push(Hx)
      }
      getMorphTargetsFromMesh(xx) {
        return this._meshMorphTargetMap.get(xx)
      }
    }
    class sr {
      _ApplyExtension(xx, Hx, Ox, rx) {
        if (Ox >= Hx.length) return Promise.resolve(xx);
        const Kx = rx(Hx[Ox], xx);
        return Kx ? Kx.then((async xx => xx ? await this._ApplyExtension(xx, Hx, Ox + 1, rx) : null)) : this._ApplyExtension(xx, Hx, Ox + 1, rx)
      }
      _ApplyExtensions(xx, Hx) {
        const Ox = [];
        for (const rx of sr._ExtensionNames) Ox.push(this._extensions[rx]);
        return this._ApplyExtension(xx, Ox, 0, Hx)
      }
      _extensionsPostExportNodeAsync(xx, Hx, Ox, rx, Kx) {
        return this._ApplyExtensions(Hx, ((Hx, hx) => Hx.postExportNodeAsync && Hx.postExportNodeAsync(xx, hx, Ox, rx, Kx, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(xx, Hx, Ox) {
        return this._ApplyExtensions(Hx, ((Hx, rx) => Hx.postExportMaterialAsync && Hx.postExportMaterialAsync(xx, rx, Ox)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        return await Promise.all(sr._ExtensionNames.map((async Kx => {
          const hx = this._extensions[Kx];
          if (hx.postExportMaterialAdditionalTexturesAsync) {
            const Kx = await hx.postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox);
            rx.push(...Kx)
          }
        }))), rx
      }
      _extensionsPostExportTextures(xx, Hx, Ox) {
        for (const rx of sr._ExtensionNames) {
          const Kx = this._extensions[rx];
          Kx.postExportTexture && Kx.postExportTexture(xx, Hx, Ox)
        }
      }
      _extensionsPostExportMeshPrimitive(xx) {
        for (const Hx of sr._ExtensionNames) {
          const Ox = this._extensions[Hx];
          Ox.postExportMeshPrimitive && Ox.postExportMeshPrimitive(xx, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const xx of sr._ExtensionNames) {
          const Hx = this._extensions[xx];
          Hx.preGenerateBinaryAsync && await Hx.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(xx) {
        for (const Hx of sr._ExtensionNames) {
          const Ox = this._extensions[Hx];
          Ox.enabled && xx(Ox)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((xx => {
          var Hx, Ox, rx;
          xx.wasUsed && ((Hx = this._glTF).extensionsUsed || (Hx.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(xx.name) && this._glTF.extensionsUsed.push(xx.name), xx.required && ((Ox = this._glTF).extensionsRequired || (Ox.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(xx.name) && this._glTF.extensionsRequired.push(xx.name)), (rx = this._glTF).extensions || (rx.extensions = {}), xx.onExporting && xx.onExporting())
        }))
      }
      _loadExtensions() {
        for (const xx of sr._ExtensionNames) {
          const Hx = sr._ExtensionFactories[xx](this);
          this._extensions[xx] = Hx
        }
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx.c.LastCreatedScene,
          Hx = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Ix.e.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new bO(this), this._extensions = {}, this._bufferManager = new Or, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !xx) throw new Error("No scene available to export");
        this._babylonScene = xx, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: xx => xx?.zq?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Hx
        }, this._loadExtensions()
      }
      dispose() {
        for (const xx in this._extensions) {
          this._extensions[xx].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        sr.UnregisterExtension(xx) && Kx.Tools.Warn(`Extension with the name ${xx} already exists`), sr._ExtensionFactories[xx] = Hx;
        const rx = Ox ?? 0;
        sr._ExtensionOrders[xx] = rx;
        let hx = sr._ExtensionNames.length;
        for (let Kx = 0; Kx < sr._ExtensionNames.length; Kx++) {
          const xx = sr._ExtensionNames[Kx];
          if (rx < sr._ExtensionOrders[xx]) {
            hx = Kx;
            break
          }
        }
        sr._ExtensionNames.splice(hx, 0, xx)
      }
      static UnregisterExtension(xx) {
        if (!sr._ExtensionFactories[xx]) return !1;
        delete sr._ExtensionFactories[xx], delete sr._ExtensionOrders[xx];
        const Hx = sr._ExtensionNames.indexOf(xx);
        return -1 !== Hx && sr._ExtensionNames.splice(Hx, 1), !0
      }
      _generateJSON(xx, Hx, Ox) {
        const rx = {
          byteLength: xx
        };
        return rx.byteLength && (this._glTF.buffers = [rx]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.oN = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (rx.uri = Hx + ".bin"), Ox ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(xx) {
        const Hx = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Ox = this._generateJSON(Hx.byteLength, xx, !0),
          rx = new Blob([Hx], {
            type: "application/octet-stream"
          }),
          Kx = xx + ".gltf",
          hx = xx + ".bin",
          cx = new Sx;
        if (cx.files[Kx] = Ox, cx.files[hx] = rx, this._imageData)
          for (const Jx in this._imageData) cx.files[Jx] = this._imageData[Jx];
        return cx
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(xx) {
        const Hx = xx % 4;
        return 0 === Hx ? Hx : 4 - Hx
      }
      async generateGLBAsync(xx) {
        this._shouldUseGlb = !0;
        const Hx = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Ox = this._generateJSON(Hx.byteLength),
          rx = xx + ".glb";
        let Kx, hx = Ox.length;
        if ("undefined" !== typeof TextEncoder) {
          Kx = (new TextEncoder).encode(Ox), hx = Kx.length
        }
        const cx = this._getPadding(hx),
          Jx = this._getPadding(Hx.byteLength),
          tx = 28 + hx + cx + Hx.byteLength + Jx,
          Dx = new xr(tx);
        if (Dx.writeUInt32(1179937895), Dx.writeUInt32(2), Dx.writeUInt32(tx), Dx.writeUInt32(hx + cx), Dx.writeUInt32(1313821514), Kx) Dx.writeTypedArray(Kx);
        else {
          const xx = "_".charCodeAt(0);
          for (let Hx = 0; Hx < hx; ++Hx) {
            const rx = Ox.charCodeAt(Hx);
            rx != Ox.codePointAt(Hx) ? Dx.writeUInt8(xx) : Dx.writeUInt8(rx)
          }
        }
        for (let Sx = 0; Sx < cx; ++Sx) Dx.writeUInt8(32);
        Dx.writeUInt32(Hx.byteLength + Jx), Dx.writeUInt32(5130562), Dx.writeTypedArray(Hx);
        for (let Sx = 0; Sx < Jx; ++Sx) Dx.writeUInt8(0);
        const ox = new Sx;
        return ox.files[rx] = new Blob([Dx.getOutputData()], {
          type: "application/octet-stream"
        }), ox
      }
      _setNodeTransformation(xx, Hx, Ox) {
        if (Hx.getPivotPoint().equalsWithEpsilon(lO, mO.c) || Kx.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Hx.position.equalsWithEpsilon(lO, mO.c)) {
          const Kx = rx.TmpVectors.hj[0].xR(Hx.position);
          Ox && VO(Kx), xx.translation = Kx.Jhx()
        }
        Hx.Co.equalsWithEpsilon(pO, mO.c) || (xx.scale = Hx.Co.Jhx());
        const hx = Hx.rotationQuaternion?.clone() || rx.Quaternion.FromEulerAngles(Hx.rotation.x, Hx.rotation.y, Hx.rotation.z);
        hx.equalsWithEpsilon(eO, mO.c) || (Ox && wO(hx), xx.rotation = hx.normalize().Jhx())
      }
      _setCameraTransformation(xx, Hx, Ox) {
        const Kx = rx.TmpVectors.hj[0],
          hx = rx.TmpVectors.Quaternion[0],
          cx = Hx.getWorldMatrix();
        if (Hx.parent) {
          const xx = Hx.parent.getWorldMatrix().invertToRef(rx.TmpVectors.Matrix[0]);
          cx.multiplyToRef(xx, rx.TmpVectors.Matrix[1]).decompose(void 0, hx, Kx)
        } else cx.decompose(void 0, hx, Kx);
        Kx.equalsWithEpsilon(lO, mO.c) || (Ox && VO(Kx), xx.translation = Kx.Jhx()), Ox && wO(hx), this._babylonScene.useRightHandedSystem || BO(hx), hx.equalsWithEpsilon(eO, mO.c) || (xx.rotation = hx.Jhx())
      }
      _listAvailableCameras() {
        for (const xx of this._babylonScene.cameras) {
          const Hx = {
            type: xx.mode === rr.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (xx.name && (Hx.name = xx.name), "perspective" === Hx.type) Hx.perspective = {
            aspectRatio: xx.rj().getAspectRatio(xx),
            yfov: xx.fovMode === rr.d.FOVMODE_VERTICAL_FIXED ? xx.fov : xx.fov * xx.rj().getAspectRatio(xx),
            znear: xx.minZ,
            zfar: xx.maxZ
          };
          else if ("orthographic" === Hx.type) {
            const Ox = xx.orthoLeft && xx.orthoRight ? .5 * (xx.orthoRight - xx.orthoLeft) : .5 * xx.rj().getRenderWidth(),
              rx = xx.orthoBottom && xx.orthoTop ? .5 * (xx.orthoTop - xx.orthoBottom) : .5 * xx.rj().getRenderHeight();
            Hx.orthographic = {
              xmag: Ox,
              ymag: rx,
              znear: xx.minZ,
              zfar: xx.maxZ
            }
          }
          this._camerasMap.set(xx, Hx)
        }
      }
      _exportAndAssignCameras() {
        const xx = Array.from(this._camerasMap.values());
        for (const Hx of xx) {
          const xx = this._nodesCameraMap.get(Hx);
          if (void 0 !== xx) {
            this._cameras.push(Hx);
            for (const Hx of xx) Hx.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const xx of this._babylonScene.skeletons) {
          if (xx.bones.length <= 0) continue;
          const Hx = {
            joints: []
          };
          this._skinMap.set(xx, Hx)
        }
      }
      _exportAndAssignSkeletons(xx) {
        for (const Ox of this._babylonScene.skeletons) {
          if (Ox.bones.length <= 0) continue;
          const hx = this._skinMap.get(Ox);
          if (void 0 == hx) continue;
          const cx = {};
          let Jx = -1;
          for (let xx = 0; xx < Ox.bones.length; ++xx) {
            const Hx = Ox.bones[xx],
              rx = Hx.getIndex() ?? xx; - 1 !== rx && (cx[rx] = Hx, rx > Jx && (Jx = rx))
          }
          const tx = [];
          for (let Ox = 0; Ox <= Jx; ++Ox) {
            const Jx = cx[Ox],
              Sx = Jx.getTransformNode(),
              Dx = Sx ? this._nodeMap.get(Sx) : void 0;
            if (void 0 === Dx) {
              Kx.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            hx.joints.push(Dx);
            const ox = Jx.getAbsoluteInverseBindMatrix().clone();
            xx.has(Sx) && (Hx = ox, sO.invertToRef(rx.TmpVectors.Matrix[0]).multiplyToRef(Hx, Hx).multiplyToRef(sO, Hx)), tx.push(ox)
          }
          const Sx = this._nodesSkinMap.get(hx);
          if (hx.joints.length > 0 && void 0 !== Sx) {
            const xx = new Float32Array(16 * tx.length);
            tx.forEach(((Hx, Ox) => {
              xx.set(Hx.m, 16 * Ox)
            }));
            const Hx = this._bufferManager.createBufferView(xx);
            this._accessors.push(this._bufferManager.createAccessor(Hx, "MAT4", 5126, tx.length)), hx.inverseBindMatrices = this._accessors.length - 1, this._skins.push(hx);
            const Ox = this._skins.length - 1;
            for (const rx of Sx) rx.skin = Ox
          }
        }
        var Hx
      }
      async _exportSceneAsync() {
        const xx = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Hx = this._options.metadataSelector(this._babylonScene.metadata);
          Hx && (xx.extras = Hx)
        }
        const Hx = new Array,
          Ox = new Array,
          rx = new Array,
          Kx = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let hx;
        if (Kx && !this._options.includeCoordinateSystemConversionNodes)
          for (const Sx of this._babylonScene.animationGroups)
            for (const xx of Sx.targetedAnimations) {
              const Hx = xx.target;
              Hx instanceof ox.e && !Hx.parent && (hx ?? (hx = new Set)).add(Hx)
            }
        for (const Sx of this._babylonScene.rootNodes) {
          const xx = Sx.animations,
            cx = !!xx && xx.length > 0 || hx?.has(Sx);
          Kx && !this._options.includeCoordinateSystemConversionNodes && nO(Sx, this._babylonScene.useRightHandedSystem) && !cx ? rx.push(...Sx.getChildren()) : this._babylonScene.useRightHandedSystem ? Hx.push(Sx) : Ox.push(Sx)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const cx = new mr(!0, !1);
        xx.nodes.push(...await this._exportNodesAsync(Ox, cx));
        const Jx = new mr(!1, !1);
        xx.nodes.push(...await this._exportNodesAsync(Hx, Jx));
        const tx = new mr(!1, !0);
        xx.nodes.push(...await this._exportNodesAsync(rx, tx)), xx.nodes.length && this._scenes.push(xx), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(cx.getNodesSet()), this._babylonScene.animationGroups.length && or._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, cx.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(xx) {
        return this._nodeMap.get(xx)
      }
      _getAnimationIndex(xx) {
        return this._animationGroupMap.get(xx)
      }
      _getCameraIndex(xx) {
        const Hx = this._camerasMap.get(xx);
        if (!Hx) return;
        const Ox = this._cameras.indexOf(Hx);
        return Ox >= 0 ? Ox : void 0
      }
      _getMaterialIndex(xx) {
        return this._materialMap.get(xx)
      }
      _getRootIndex(xx, Hx) {
        switch (xx) {
          case "nodes":
            return this._getNodeIndex(Hx);
          case "animations":
            return this._getAnimationIndex(Hx);
          case "cameras":
            return this._getCameraIndex(Hx);
          case "materials":
            return this._getMaterialIndex(Hx);
          case "meshes": {
            const xx = this._getNodeIndex(Hx);
            return void 0 === xx ? void 0 : this._nodes[xx]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Hx)?.index;
          case "images": {
            const xx = this._materialExporter.getTextureInfo(Hx)?.index;
            if (void 0 === xx) return;
            const Ox = this._textures[xx];
            for (const Hx of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const xx = Ox?.extensions?.[Hx]?.source;
              if ("number" === typeof xx) return xx
            }
            return Ox?.source
          }
          case "samplers": {
            const xx = this._materialExporter.getTextureInfo(Hx)?.index;
            return void 0 === xx ? void 0 : this._textures[xx]?.sampler
          }
          case "skins": {
            const xx = this._skinMap.get(Hx),
              Ox = xx ? this._skins.indexOf(xx) : -1;
            return Ox >= 0 ? Ox : void 0
          }
          case "scenes":
            return Hx === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(xx, Hx, Ox) {
        const rx = this._nodes[xx];
        if (!rx) throw new Error(`Cannot write ${Hx}: glTF node ${xx} does not exist.`);
        rx.extensions || (rx.extensions = {}), rx.extensions[Hx] = Ox
      }
      _shouldExportNode(xx) {
        let Hx = this._shouldExportNodeMap.get(xx);
        return void 0 === Hx && (Hx = this._options.shouldExportNode(xx), this._shouldExportNodeMap.set(xx, Hx)), Hx
      }
      async _exportNodesAsync(xx, Hx) {
        const Ox = new Array;
        this._exportBuffers(xx, Hx);
        for (const rx of xx) await this._exportNodeAsync(rx, Ox, Hx);
        return Ox
      }
      _collectBuffers(xx, Hx, Ox, rx, Kx) {
        if (this._shouldExportNode(xx) && xx instanceof ix.e && xx.geometry) {
          const hx = xx.geometry.getVertexBuffers();
          if (hx)
            for (const rx in hx) {
              if (!qO(rx)) continue;
              const cx = hx[rx];
              Kx.setHasVertexColorAlpha(cx, xx.hasVertexAlpha);
              const Jx = cx._buffer,
                tx = Hx.get(Jx) || [];
              Hx.set(Jx, tx), -1 === tx.indexOf(cx) && tx.push(cx);
              const Sx = Ox.get(cx) || [];
              Ox.set(cx, Sx), -1 === Sx.indexOf(xx) && Sx.push(xx)
            }
          const cx = xx.morphTargetManager;
          if (cx)
            for (let Hx = 0; Hx < cx.numTargets; Hx++) {
              const Ox = cx.getTarget(Hx),
                Kx = rx.get(Ox) || [];
              rx.set(Ox, Kx), -1 === Kx.indexOf(xx) && Kx.push(xx)
            }
        }
        for (const hx of xx.getChildren()) this._collectBuffers(hx, Hx, Ox, rx, Kx)
      }
      _exportBuffers(xx, Hx) {
        const Ox = new Map,
          rx = new Map,
          Kx = new Map;
        for (const Jx of xx) this._collectBuffers(Jx, Ox, rx, Kx, Hx);
        const hx = Array.from(Ox.keys());
        for (const Jx of hx) {
          const xx = Jx.getData();
          if (!xx) throw new Error("Buffer data is not available");
          const Kx = Ox.get(Jx);
          if (!Kx) continue;
          const hx = Kx[0].byteStride;
          if (Kx.some((xx => xx.byteStride !== hx))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const cx = CO(xx).slice();
          for (const Hx of Kx) {
            const xx = rx.get(Hx),
              {
                byteOffset: Ox,
                byteStride: Kx,
                componentCount: hx,
                type: Jx,
                count: tx,
                normalized: Sx,
                kind: ox
              } = RO(Hx, xx);
            switch (ox) {
              case Dx.g.NormalKind:
              case Dx.g.TangentKind:
                (0, MO.l)(cx, Ox, Kx, hx, Jx, tx, Sx, (xx => {
                  const Hx = Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2]);
                  if (Hx > 0) {
                    const Ox = 1 / Hx;
                    xx[0] *= Ox, xx[1] *= Ox, xx[2] *= Ox
                  }
                }));
                break;
              case Dx.g.ColorKind: {
                const Hx = xx.filter((xx => xx.material instanceof hr.StandardMaterial || null == xx.material)).length;
                if (0 == Hx) break;
                if (Hx != xx.length) {
                  dx.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Jx == Dx.g.UNSIGNED_BYTE && dx.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const rx = new Nx.Color3,
                  ox = new Nx.e,
                  ix = this._babylonScene.rj().useExactSrgbConversions;
                (0, MO.l)(cx, Ox, Kx, hx, Jx, tx, Sx, (xx => {
                  3 === xx.length ? (rx.zo(xx, 0), rx.toLinearSpaceToRef(rx, ix), rx.toArray(xx, 0)) : (ox.zo(xx, 0), ox.toLinearSpaceToRef(ox, ix), ox.toArray(xx, 0))
                }))
              }
            }
          }
          if (Hx.convertToRightHanded) {
            for (const xx of Kx) {
              const Hx = rx.get(xx),
                {
                  byteOffset: Ox,
                  byteStride: Kx,
                  componentCount: hx,
                  type: Jx,
                  count: tx,
                  normalized: Sx,
                  kind: ox
                } = RO(xx, Hx);
              switch (ox) {
                case Dx.g.PositionKind:
                case Dx.g.NormalKind:
                case Dx.g.TangentKind:
                  (0, MO.l)(cx, Ox, Kx, hx, Jx, tx, Sx, (xx => {
                    xx[0] = -xx[0]
                  }))
              }
            }
            Hx.convertedToRightHandedBuffers.set(Jx, cx)
          }
          const tx = this._bufferManager.createBufferView(cx, hx);
          Hx.setVertexBufferView(Jx, tx);
          const Sx = new Map;
          for (const Hx of Kx) {
            const xx = rx.get(Hx),
              {
                kind: Ox,
                totalVertices: Kx
              } = RO(Hx, xx);
            switch (Ox) {
              case Dx.g.MatricesIndicesKind:
              case Dx.g.MatricesIndicesExtraKind:
                if (Hx.type == Dx.g.FLOAT) {
                  const xx = Hx.getFloatData(Kx);
                  null !== xx && Sx.set(Hx, xx)
                }
            }
          }
          0 !== Sx.size && dx.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const ox = Array.from(Sx.keys());
          for (const Ox of ox) {
            const xx = Sx.get(Ox);
            if (!xx) continue;
            const rx = xx.some((xx => xx >= 256)),
              Kx = new(rx ? Uint16Array : Uint8Array)(xx.length);
            for (let Hx = 0; Hx < xx.length; Hx++) Kx[Hx] = xx[Hx];
            const hx = this._bufferManager.createBufferView(Kx, 4 * (rx ? 2 : 1));
            Hx.setRemappedBufferView(Jx, Ox, hx)
          }
        }
        const cx = Array.from(Kx.keys());
        for (const Jx of cx) {
          const xx = Kx.get(Jx);
          if (!xx) continue;
          const Ox = ir(Jx, xx[0], this._bufferManager, this._bufferViews, this._accessors, Hx.convertToRightHanded);
          for (const rx of xx) Hx.bindMorphDataToMesh(rx, Ox)
        }
      }
      async _exportNodeAsync(xx, Hx, Ox) {
        let rx = this._nodeMap.get(xx);
        if (void 0 !== rx) return void(Hx.includes(rx) || Hx.push(rx));
        const Kx = await this._createNodeAsync(xx, Ox);
        if (Kx) {
          rx = this._nodes.length, this._nodes.push(Kx), this._nodeMap.set(xx, rx), Ox.pushExportedNode(xx), Hx.push(rx);
          const hx = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            cx = [];
          this._babylonScene.animationGroups.length || (or._CreateMorphTargetAnimationFromMorphTargetAnimations(xx, hx, cx, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ox.convertToRightHanded, this._options.shouldExportAnimation), xx.animations.length && or._CreateNodeAnimationFromNodeAnimations(xx, hx, cx, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ox.convertToRightHanded, this._options.shouldExportAnimation)), hx.channels.length && hx.samplers.length && this._animations.push(hx), cx.forEach((xx => {
            xx.channels.length && xx.samplers.length && this._animations.push(xx)
          }))
        }
        const hx = Kx ? [] : Hx;
        for (const cx of xx.getChildren()) await this._exportNodeAsync(cx, hx, Ox);
        Kx && hx.length && (Kx.children = hx)
      }
      async _createNodeAsync(xx, Hx) {
        if (!this._shouldExportNode(xx)) return null;
        const Ox = {};
        if (xx.name && (Ox.name = xx.name), xx.metadata) {
          const Hx = this._options.metadataSelector(xx.metadata);
          Hx && (Ox.extras = Hx)
        }
        if (xx instanceof ox.e && (this._setNodeTransformation(Ox, xx, Hx.convertToRightHanded), xx instanceof ix.e)) {
          const rx = xx instanceof Xx.e ? xx.mtx : xx;
          if (rx.YG && rx.YG.length > 0 && (Ox.mesh = await this._exportMeshAsync(rx, Hx)), xx.skeleton) {
            const Hx = this._skinMap.get(xx.skeleton);
            void 0 !== Hx && (void 0 === this._nodesSkinMap.get(Hx) && this._nodesSkinMap.set(Hx, []), this._nodesSkinMap.get(Hx)?.push(Ox))
          }
        }
        if (xx instanceof QO.d) {
          const rx = this._camerasMap.get(xx);
          if (rx) {
            void 0 === this._nodesCameraMap.get(rx) && this._nodesCameraMap.set(rx, []), this._setCameraTransformation(Ox, xx, Hx.convertToRightHanded);
            const Kx = xx.parent;
            if (null !== Kx && gO(xx, Kx)) {
              const xx = this._nodeMap.get(Kx);
              if (void 0 !== xx) {
                const Hx = this._nodes[xx];
                return ZO(Ox, Hx), this._nodesCameraMap.get(rx)?.push(Hx), null
              }
            }
            this._nodesCameraMap.get(rx)?.push(Ox)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", Ox, xx, this._nodeMap, Hx.convertToRightHanded) ? Ox : (dx.d.Warn(`Not exporting node ${xx.name}`), null)
      }
      _exportIndices(xx, Hx, Ox, rx, Kx, cx, Jx, tx, Sx) {
        let Dx = null;
        Sx.mode = function(xx) {
          switch (xx) {
            case hx.b.TriangleFillMode:
              return 4;
            case hx.b.TriangleStripDrawMode:
              return 5;
            case hx.b.TriangleFanDrawMode:
              return 6;
            case hx.b.PointListDrawMode:
            case hx.b.PointFillMode:
              return 0;
            case hx.b.LineLoopDrawMode:
              return 2;
            case hx.b.LineListDrawMode:
              return 1;
            case hx.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${xx}`)
        }(cx);
        const ox = Jx !== hx.b.CounterClockWiseSideOrientation && function(xx) {
          switch (xx) {
            case hx.b.TriangleFillMode:
            case hx.b.TriangleStripDrawMode:
            case hx.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(cx);
        if (ox) {
          if (cx === hx.b.TriangleStripDrawMode || cx === hx.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Jx = Hx ? new Uint32Array(rx) : new Uint16Array(rx);
          if (xx)
            for (let Hx = 0; Hx + 2 < rx; Hx += 3) Jx[Hx] = xx[Ox + Hx] + Kx, Jx[Hx + 1] = xx[Ox + Hx + 2] + Kx, Jx[Hx + 2] = xx[Ox + Hx + 1] + Kx;
          else
            for (let xx = 0; xx + 2 < rx; xx += 3) Jx[xx] = xx, Jx[xx + 1] = xx + 2, Jx[xx + 2] = xx + 1;
          Dx = Jx
        } else if (xx && 0 !== Kx) {
          const hx = Hx ? new Uint32Array(rx) : new Uint16Array(rx);
          for (let Hx = 0; Hx < rx; Hx++) hx[Hx] = xx[Ox + Hx] + Kx;
          Dx = hx
        } else xx && (Dx = function(xx, Hx, Ox, rx) {
          let Kx = xx;
          return 0 === Hx && Ox === xx.length || (Kx = Array.isArray(xx) ? xx.slice(Hx, Hx + Ox) : xx.subarray(Hx, Hx + Ox)), Kx instanceof Int32Array ? new Uint32Array(Kx.buffer, Kx.byteOffset, Kx.length) : Array.isArray(Kx) ? rx ? new Uint32Array(Kx) : new Uint16Array(Kx) : Kx
        }(xx, Ox, rx, Hx));
        if (Dx) {
          let hx = tx.getIndicesAccessor(xx, Ox, rx, Kx, ox);
          if (void 0 === hx) {
            const cx = this._bufferManager.createBufferView(Dx),
              Jx = Hx ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(cx, "SCALAR", Jx, rx, 0)), hx = this._accessors.length - 1, tx.setIndicesAccessor(xx, Ox, rx, Kx, ox, hx)
          }
          Sx.indices = hx
        }
      }
      _exportVertexBuffer(xx, Hx, Ox, rx, Kx, hx) {
        const cx = xx.getKind();
        if (!qO(cx)) return;
        if (cx.startsWith("uv") && !this._options.exportUnusedUVs && (!Hx || !this._materialNeedsUVsSet.has(Hx))) return;
        let Jx = Kx.getVertexAccessor(xx, Ox, rx);
        if (void 0 === Jx) {
          const Hx = Kx.convertedToRightHandedBuffers.get(xx._buffer) || xx._buffer.getData(),
            hx = cx === Dx.g.PositionKind ? function(xx, Hx, Ox, rx) {
              const {
                byteOffset: Kx,
                byteStride: hx,
                type: cx,
                normalized: Jx
              } = Hx, tx = Hx.getSize(), Sx = new Array(tx).fill(1 / 0), Dx = new Array(tx).fill(-1 / 0);
              return (0, MO.l)(xx, Kx + Ox * hx, hx, tx, cx, rx * tx, Jx, (xx => {
                for (let Hx = 0; Hx < tx; Hx++) Sx[Hx] = Math.min(Sx[Hx], xx[Hx]), Dx[Hx] = Math.max(Dx[Hx], xx[Hx])
              })), {
                min: Sx,
                max: Dx
              }
            }(Hx, xx, Ox, rx) : void 0,
            tx = (cx === Dx.g.MatricesIndicesKind || cx === Dx.g.MatricesIndicesExtraKind) && xx.type === Dx.g.FLOAT,
            Sx = tx ? Dx.g.UNSIGNED_BYTE : xx.type,
            ox = tx ? void 0 : xx.normalized,
            ix = tx ? Kx.getRemappedBufferView(xx._buffer, xx) : Kx.getVertexBufferView(xx._buffer),
            Xx = xx.byteOffset + Ox * xx.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(ix, function(xx, Hx) {
            if (xx == Dx.g.ColorKind) return Hx ? "VEC4" : "VEC3";
            switch (xx) {
              case Dx.g.PositionKind:
              case Dx.g.NormalKind:
                return "VEC3";
              case Dx.g.TangentKind:
              case Dx.g.MatricesIndicesKind:
              case Dx.g.MatricesIndicesExtraKind:
              case Dx.g.MatricesWeightsKind:
              case Dx.g.MatricesWeightsExtraKind:
                return "VEC4";
              case Dx.g.UVKind:
              case Dx.g.UV2Kind:
              case Dx.g.UV3Kind:
              case Dx.g.UV4Kind:
              case Dx.g.UV5Kind:
              case Dx.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${xx}`)
          }(cx, Kx.hasVertexColorAlpha(xx)), Sx, rx, Xx, hx, ox)), Jx = this._accessors.length - 1, Kx.setVertexAccessor(xx, Ox, rx, Jx)
        }
        hx.attributes[function(xx) {
          switch (xx) {
            case Dx.g.PositionKind:
              return "POSITION";
            case Dx.g.NormalKind:
              return "NORMAL";
            case Dx.g.TangentKind:
              return "TANGENT";
            case Dx.g.ColorKind:
              return "COLOR_0";
            case Dx.g.UVKind:
              return "TEXCOORD_0";
            case Dx.g.UV2Kind:
              return "TEXCOORD_1";
            case Dx.g.UV3Kind:
              return "TEXCOORD_2";
            case Dx.g.UV4Kind:
              return "TEXCOORD_3";
            case Dx.g.UV5Kind:
              return "TEXCOORD_4";
            case Dx.g.UV6Kind:
              return "TEXCOORD_5";
            case Dx.g.MatricesIndicesKind:
              return "JOINTS_0";
            case Dx.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Dx.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Dx.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${xx}`)
        }(cx)] = Jx
      }
      async _exportMaterialAsync(xx, Hx, Ox, rx) {
        let Kx = this._materialMap.get(xx);
        if (void 0 === Kx) {
          const rx = Hx && Object.keys(Hx).some((xx => xx.startsWith("uv")));
          if ((xx = xx instanceof Kr.c ? xx.qHx[Ox.materialIndex] : xx) instanceof zH) Kx = await this._materialExporter.exportPBRMaterialAsync(xx, rx);
          else if (xx instanceof hr.StandardMaterial) Kx = await this._materialExporter.exportStandardMaterialAsync(xx, rx);
          else {
            if (!(xx instanceof yH)) return void dx.d.Warn(`Unsupported material '${xx.name}' with type ${xx.getClassName()}`);
            Kx = await this._materialExporter.exportOpenPBRMaterialAsync(xx, rx)
          }
          this._materialMap.set(xx, Kx)
        }
        rx.material = Kx
      }
      async _exportMeshAsync(xx, Hx) {
        let Ox = Hx.getMesh(xx);
        if (void 0 !== Ox) return Ox;
        const rx = {
          primitives: []
        };
        Ox = this._meshes.length, this._meshes.push(rx), Hx.setMesh(xx, Ox);
        const Kx = xx.isUnIndexed ? null : xx.thx(),
          cx = xx.geometry?.getVertexBuffers(),
          Jx = Hx.getMorphTargetsFromMesh(xx),
          tx = xx instanceof Xr.d,
          Sx = xx instanceof Qr,
          Dx = xx.YG;
        if (cx && Dx && Dx.length > 0)
          for (const ox of Dx) {
            const Ox = {
                attributes: {}
              },
              Dx = ox.Sj() || this._babylonScene.defaultMaterial;
            if (Sx) {
              const Hx = {
                  name: Dx.name
                },
                rx = xx,
                Kx = Nx.Color3.White(),
                hx = rx.material?.alpha ?? 1,
                cx = rx.greasedLineMaterial?.color ?? Kx;
              (!cx.equalsWithEpsilon(Kx, mO.c) || hx < 1) && (Hx.pbrMetallicRoughness = {
                baseColorFactor: [...cx.Jhx(), hx]
              }), this._materials.push(Hx), Ox.material = this._materials.length - 1
            } else if (tx) {
              const Hx = {
                  name: Dx.name
                },
                rx = xx;
              (!rx.color.equalsWithEpsilon(Nx.Color3.White(), mO.c) || rx.alpha < 1) && (Hx.pbrMetallicRoughness = {
                baseColorFactor: [...rx.color.Jhx(), rx.alpha]
              }), this._materials.push(Hx), Ox.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Dx, cx, ox, Ox);
            const ix = tx || Sx ? hx.b.LineListDrawMode : xx.overrideRenderingFillMode ?? Dx.fillMode;
            let Xx = Dx._getEffectiveOrientation(xx);
            Hx.wasAddedByNoopNode && !xx.qL().useRightHandedSystem && (Xx = Xx === hx.b.ClockWiseSideOrientation ? hx.b.CounterClockWiseSideOrientation : hx.b.ClockWiseSideOrientation), this._exportIndices(Kx, Kx ? (0, MO.d)(Kx, ox.indexCount, ox.indexStart, ox.verticesStart) : ox.verticesCount > 65535, Kx ? ox.indexStart : ox.verticesStart, Kx ? ox.indexCount : ox.verticesCount, -ox.verticesStart, ix, Xx, Hx, Ox);
            for (const xx of Object.values(cx)) this._exportVertexBuffer(xx, Dx, ox.verticesStart, ox.verticesCount, Hx, Ox);
            if (Jx) {
              Ox.targets = [];
              for (const xx of Jx) Ox.targets.push(xx.attributes)
            }
            rx.primitives.push(Ox), this._extensionsPostExportMeshPrimitive(Ox)
          }
        if (Jx) {
          rx.weights = [], rx.extras || (rx.extras = {}), rx.extras.targetNames = [];
          for (const xx of Jx) rx.weights.push(xx.influence), rx.extras.targetNames.push(xx.name)
        }
        return Ox
      }
    }
    sr._ExtensionNames = new Array, sr._ExtensionFactories = {}, sr._ExtensionOrders = {};
    class nr {
      static async GLTFAsync(xx, Hx, Ox) {
        Ox && Ox.exportWithoutWaitingForScene || await xx.whenReadyAsync();
        const rx = new sr(xx, Ox),
          Kx = await rx.generateGLTFAsync(Hx.replace(/\.[^/.]+$/, ""));
        return rx.dispose(), Kx
      }
      static async GLBAsync(xx, Hx, Ox) {
        Ox && Ox.exportWithoutWaitingForScene || await xx.whenReadyAsync();
        const rx = new sr(xx, Ox),
          Kx = await rx.generateGLBAsync(Hx.replace(/\.[^/.]+$/, ""));
        return rx.dispose(), Kx
      }
    }
    const lr = "EXT_mesh_gpu_instancing";

    function er(xx, Hx) {
      const Ox = new Float32Array(3 * Hx);
      for (let rx = 0; rx < Hx; rx++) Ox[3 * rx + 0] = xx[4 * rx + 0], Ox[3 * rx + 1] = xx[4 * rx + 1], Ox[3 * rx + 2] = xx[4 * rx + 2];
      return Ox
    }
    class pr {
      constructor(xx) {
        this.name = lr, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(xx, Hx, Ox, rx, Kx, hx) {
        return await new Promise((xx => {
          if (Hx && Ox instanceof zr.c && Ox.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const xx = px.n.Zero(),
              rx = px.f.Identity(),
              cx = px.n.One(),
              Jx = Ox.thinInstanceGetWorldMatrices(),
              tx = px.j.hj[2],
              Sx = px.j.Quaternion[1],
              Dx = px.j.hj[3];
            let ox = !1,
              ix = !1,
              Xx = !1;
            const Ix = new Float32Array(3 * Ox.WHx),
              jx = new Float32Array(4 * Ox.WHx),
              Nx = new Float32Array(3 * Ox.WHx);
            let Ax = 0;
            for (const Hx of Jx) Hx.decompose(Dx, Sx, tx), Kx && (VO(tx), wO(Sx)), Ix.set(tx.Jhx(), 3 * Ax), jx.set(Sx.normalize().Jhx(), 4 * Ax), Nx.set(Dx.Jhx(), 3 * Ax), ox = ox || !tx.equalsWithEpsilon(xx), ix = ix || !Sx.equalsWithEpsilon(rx), Xx = Xx || !Dx.equalsWithEpsilon(cx), Ax++;
            const fx = {
              attributes: {}
            };
            ox && (fx.attributes.TRANSLATION = this._buildAccessor(Ix, "VEC3", Ox.WHx, hx)), ix && (fx.attributes.ROTATION = this._buildAccessor(jx, "VEC4", Ox.WHx, hx)), Xx && (fx.attributes.SCALE = this._buildAccessor(Nx, "VEC3", Ox.WHx, hx));
            let Tx = Ox._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Tx) {
              const xx = Ox.WHx,
                Hx = "VEC3";
              Ox.hasVertexAlpha && Tx.length === 4 * xx ? (this._instanceColorWarned || (dx.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Tx = er(Tx, xx)) : Tx.length === 4 * xx && (Tx = er(Tx, xx)), Tx.length === 3 * xx && (fx.attributes._COLOR_0 = this._buildAccessor(Tx, Hx, xx, hx))
            }
            Hx.extensions = Hx.extensions || {}, Hx.extensions[lr] = fx
          }
          xx(Hx)
        }))
      }
      _buildAccessor(xx, Hx, Ox, rx) {
        const Kx = rx.createBufferView(xx),
          hx = rx.createAccessor(Kx, Hx, 5126, Ox);
        return this._exporter._accessors.push(hx), this._exporter._accessors.length - 1
      }
    }
    let Er = !1;

    function Rr() {
      Er || (Er = !0, sr.RegisterExtension(lr, (xx => new pr(xx))))
    }
    Ox(43233);
    Rr();
    var Ur = Ox(55238);

    function qr(xx, Hx, Ox, rx) {
      const Kx = xx;
      let hx = null,
        cx = null,
        Jx = null,
        tx = null;
      const Sx = {},
        Dx = Hx.find((xx => "POSITION" === xx.dracoName));
      if (!Dx) throw new Error("Draco: Missing position attribute for encoding.");
      if (!Ox) {
        const xx = Dx.data.length / Dx.size;
        Ox = new(xx > 65535 ? Uint32Array : Uint16Array)(xx);
        for (let Hx = 0; Hx < xx; Hx++) Ox[Hx] = Hx
      }
      try {
        hx = new Kx.Encoder, cx = new Kx.MeshBuilder, Jx = new Kx.Mesh, cx.AddFacesToMesh(Jx, Ox.length / 3, Ox);
        const xx = new Map([
          [Float32Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddFloatAttribute(Hx, Ox, rx, Kx, hx)],
          [Uint32Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddUInt32Attribute(Hx, Ox, rx, Kx, hx)],
          [Uint16Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddUInt16Attribute(Hx, Ox, rx, Kx, hx)],
          [Uint8Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddUInt8Attribute(Hx, Ox, rx, Kx, hx)],
          [Int32Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddInt32Attribute(Hx, Ox, rx, Kx, hx)],
          [Int16Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddInt16Attribute(Hx, Ox, rx, Kx, hx)],
          [Int8Array, (xx, Hx, Ox, rx, Kx, hx) => xx.AddInt8Attribute(Hx, Ox, rx, Kx, hx)]
        ]);
        for (const Ox of Hx) {
          Ox.data instanceof Uint8ClampedArray && (Ox.data = new Uint8Array(Ox.data));
          const Hx = xx.get(Ox.data.constructor),
            tx = Ox.data.length / Ox.size;
          Sx[Ox.kind] = Hx(cx, Jx, Kx[Ox.dracoName], tx, Ox.size, Ox.data), rx.quantizationBits && rx.quantizationBits[Ox.dracoName] && hx.SetAttributeQuantization(Kx[Ox.dracoName], rx.quantizationBits[Ox.dracoName])
        }
        rx.method && hx.SetEncodingMethod(Kx[rx.method]), void 0 !== rx.encodeSpeed && void 0 !== rx.decodeSpeed && hx.SetSpeedOptions(rx.encodeSpeed, rx.decodeSpeed), tx = new Kx.DracoInt8Array;
        const Dx = hx.EncodeMeshToDracoBuffer(Jx, tx);
        if (Dx <= 0) throw new Error("Draco: Failed to encode.");
        const ox = new Int8Array(Dx);
        for (let Hx = 0; Hx < Dx; Hx++) ox[Hx] = tx.GetValue(Hx);
        return {
          data: ox,
          attributeIds: Sx
        }
      } finally {
        Jx && Kx.destroy(Jx), cx && Kx.destroy(cx), hx && Kx.destroy(hx), tx && Kx.destroy(tx)
      }
    }

    function Lr() {
      let xx;
      onmessage = Hx => {
        const Ox = Hx.data;
        switch (Ox.id) {
          case "init": {
            Ox.url && importScripts(Ox.url);
            const Hx = Ox.wasmBinary ? {
              wasmBinary: Ox.wasmBinary
            } : {};
            xx = DracoEncoderModule(Hx), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!xx) throw new Error("Draco: Encoder module is not available.");
            xx.then((xx => {
              const Hx = qr(xx, Ox.attributes, Ox.indices, Ox.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Hx
              }, Hx ? [Hx.data.buffer] : void 0)
            })).catch((xx => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: xx.message
              })
            }))
        }
      }
    }
    class Vr {
      constructor(xx) {
        if (xx.workerPool) return void(this._workerPoolPromise = Promise.resolve(xx.workerPool));
        const Hx = xx.wasmBinary,
          Ox = xx.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          rx = Ox && "function" === typeof Worker && "function" === typeof URL,
          Kx = rx || !xx.jsModule,
          hx = xx.wasmUrl && xx.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Kx ? YH.h.GetBabylonScriptURL(xx.wasmUrl, !0) : "",
            wasmBinaryPromise: Hx ? Promise.resolve(Hx) : YH.h.LoadFileAsync(YH.h.GetBabylonScriptURL(xx.wasmBinaryUrl, !0))
          } : {
            url: Kx ? YH.h.GetBabylonScriptURL(xx.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        rx ? this._workerPoolPromise = hx.wasmBinaryPromise.then((xx => {
          const Hx = this._getWorkerContent(),
            rx = URL.createObjectURL(new Blob([Hx], {
              type: "application/javascript"
            }));
          return new Ur.b(Ox, (() => async function(xx, Hx, Ox) {
            return await new Promise(((rx, Kx) => {
              const hx = Hx => {
                  xx.removeEventListener("error", hx), xx.removeEventListener("message", cx), Kx(Hx)
                },
                cx = Hx => {
                  "initDone" === Hx.data.id && (xx.removeEventListener("error", hx), xx.removeEventListener("message", cx), rx(xx))
                };
              if (xx.addEventListener("error", hx), xx.addEventListener("message", cx), Hx) {
                const rx = Hx.slice(0);
                xx.postMessage({
                  id: "init",
                  url: Ox,
                  wasmBinary: rx
                }, [rx])
              } else xx.postMessage({
                id: "init",
                url: Ox
              })
            }))
          }(new Worker(rx), xx, hx.url)))
        })) : this._modulePromise = hx.wasmBinaryPromise.then((async Hx => {
          if (!this._isModuleAvailable() && !xx.jsModule) {
            if (!hx.url) throw new Error("Draco codec module is not available");
            await YH.h.LoadBabylonScriptAsync(hx.url)
          }
          return await this._createModuleAsync(Hx, xx.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((xx => {
          xx.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function wr() {
      const xx = xx => !!xx && "object" === typeof xx;
      for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
      return Ox.reduce(((Hx, Ox) => {
        const rx = Object.keys(Ox);
        for (const Kx of rx) {
          const rx = Hx[Kx],
            hx = Ox[Kx];
          Array.isArray(rx) && Array.isArray(hx) ? Hx[Kx] = rx.concat(hx) : xx(rx) && xx(hx) ? Hx[Kx] = wr(rx, hx) : Hx[Kx] = hx
        }
        return Hx
      }), {})
    }

    function Br(xx) {
      return xx === Ex.k.PositionKind ? "POSITION" : xx === Ex.k.NormalKind ? "NORMAL" : xx === Ex.k.ColorKind ? "COLOR" : xx.startsWith(Ex.k.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const Zr = {
      decodeSpeed: 5,
      encodeSpeed: 5,
      method: "MESH_EDGEBREAKER_ENCODING",
      quantizationBits: {
        POSITION: 14,
        NORMAL: 10,
        COLOR: 8,
        TEX_COORD: 12,
        GENERIC: 12
      }
    };
    class gr extends Vr {
      static get DefaultAvailable() {
        return !!((xx = gr.DefaultConfiguration).wasmUrl && (xx.wasmBinary || xx.wasmBinaryUrl) && "object" === typeof WebAssembly || xx.fallbackUrl);
        var xx
      }
      static get Default() {
        return gr._Default ?? (gr._Default = new gr), gr._Default
      }
      static ResetDefault(xx) {
        gr._Default && (xx || gr._Default.dispose(), gr._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(xx, Hx) {
        return {
          module: await (Hx || DracoEncoderModule)({
            wasmBinary: xx
          })
        }
      }
      _getWorkerContent() {
        return `${qr}(${Lr})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gr.DefaultConfiguration)
      }
      async _encodeAsync(xx, Hx, Ox) {
        const rx = Ox ? wr(Zr, Ox) : Zr;
        if (this._workerPoolPromise) {
          const Ox = await this._workerPoolPromise;
          return await new Promise(((Kx, hx) => {
            Ox.push(((Ox, cx) => {
              const Jx = xx => {
                  Ox.removeEventListener("error", Jx), Ox.removeEventListener("message", tx), hx(xx), cx()
                },
                tx = xx => {
                  "encodeMeshSuccess" === xx.data.id ? (Ox.removeEventListener("error", Jx), Ox.removeEventListener("message", tx), Kx(xx.data.encodedMeshData), cx()) : "encodeMeshError" === xx.data.id && (Ox.removeEventListener("error", Jx), Ox.removeEventListener("message", tx), hx(new Error(xx.data.errorMessage)), cx())
                };
              Ox.addEventListener("error", Jx), Ox.addEventListener("message", tx);
              const Sx = [];
              for (const Hx of xx) Sx.push(Hx.data.buffer);
              Hx && Sx.push(Hx.buffer), Ox.postMessage({
                id: "encodeMesh",
                attributes: xx,
                indices: Hx,
                options: rx
              }, Sx)
            }))
          }))
        }
        if (this._modulePromise) {
          return qr((await this._modulePromise).module, xx, Hx, rx)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(xx, Hx) {
        if (0 == xx.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        xx instanceof zr.c && xx.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Hx?.method && (dx.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Hx.method = "MESH_SEQUENTIAL_ENCODING");
        const Ox = function(xx) {
            let Hx = xx.thx(void 0, !0);
            return !Hx || Hx instanceof Uint32Array || Hx instanceof Uint16Array || (Hx = ((0, MO.d)(Hx, Hx.length) ? Uint32Array : Uint16Array).from(Hx)), Hx
          }(xx),
          rx = function(xx, Hx) {
            const Ox = [];
            for (const rx of xx.getVerticesDataKinds()) {
              if (Hx?.includes(rx)) {
                if (rx === Ex.k.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Kx = xx.getVertexBuffer(rx),
                hx = Kx.getSize(),
                cx = (0, MO.w)(Kx.getData(), hx, Kx.type, Kx.byteOffset, Kx.byteStride, xx.getTotalVertices(), !0);
              Ox.push({
                kind: rx,
                dracoName: Br(rx),
                size: hx,
                data: cx
              })
            }
            return Ox
          }(xx, Hx?.excludedAttributes);
        return await this._encodeAsync(rx, Ox, Hx)
      }
    }
    gr.DefaultConfiguration = {
      wasmUrl: `${YH.h._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${YH.h._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${YH.h._DefaultCdnUrl}/draco_encoder.js`
    }, gr._Default = null;
    const Cr = "KHR_draco_mesh_compression";
    class kr {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = Cr, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === xx.options.meshCompressionMethod && gr.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(xx, Hx, Ox) {
        if (!this.enabled) return;
        if (4 !== xx.mode && 5 !== xx.mode) return void dx.d.Warn("Cannot compress primitive with mode " + xx.mode + ".");
        const rx = [],
          Kx = [];
        let hx = null;
        if (void 0 !== xx.indices) {
          const cx = Ox[xx.indices],
            Jx = Hx.getBufferView(cx);
          hx = Hx.getData(Jx).slice(), rx.push(Jx), Kx.push(cx)
        }
        const cx = [];
        for (const [Dx, ox] of Object.entries(xx.attributes)) {
          const xx = Ox[ox],
            hx = Hx.getBufferView(xx),
            tx = UO(xx.type),
            Sx = (0, MO.w)(Hx.getData(hx), tx, xx.componentType, xx.byteOffset || 0, hx.byteStride || (0, MO.t)(xx.componentType) * tx, xx.count, !0);
          cx.push({
            kind: Dx,
            dracoName: (Jx = Dx, "POSITION" === Jx ? "POSITION" : "NORMAL" === Jx ? "NORMAL" : Jx.startsWith("COLOR") ? "COLOR" : Jx.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: UO(xx.type),
            data: Sx
          }), rx.push(hx), Kx.push(xx)
        }
        var Jx;
        const tx = {
            method: xx.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          Sx = gr.Default._encodeAsync(cx, hx, tx).then((Ox => {
            const hx = {
                bufferView: -1,
                attributes: Ox.attributeIds
              },
              cx = Hx.createBufferView(Ox.data);
            Hx.setBufferView(hx, cx);
            for (const xx of rx) this._bufferViewsUsed.add(xx);
            for (const xx of Kx) this._accessorsUsed.add(xx);
            xx.extensions || (xx.extensions = {}), xx.extensions[Cr] = hx
          })).catch((xx => {
            dx.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + xx.message)
          }));
        this._encodePromises.push(Sx), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(xx) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Hx => {
          xx.getPropertiesWithBufferView(Hx).every((xx => this._accessorsUsed.has(xx))) && xx.removeBufferView(Hx)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let yr = !1;

    function vr() {
      yr || (yr = !0, sr.RegisterExtension(Cr, (xx => new kr(xx))))
    }
    vr();
    var xK = Ox(54921);
    const HK = "KHR_lights_punctual",
      OK = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      rK = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      KK = px.n.Backward();
    class hK {
      constructor(xx) {
        this.name = HK, this.enabled = !0, this.required = !1, this._exporter = xx
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[HK] = this._lights
      }
      async postExportNodeAsync(xx, Hx, Ox, rx, Kx) {
        return await new Promise((hx => {
          if (!(Ox instanceof Dr.e)) return void hx(Hx);
          const cx = Ox.getTypeID() == Dr.e.LIGHTTYPEID_POINTLIGHT ? "point" : Ox.getTypeID() == Dr.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : Ox.getTypeID() == Dr.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!cx || !(Ox instanceof xK.d)) return dx.d.Warn(`${xx}: Light ${Ox.name} is not supported in ${HK}`), void hx(Hx);
          if (Ox.falloffType !== Dr.e.FALLOFF_GLTF && dx.d.Warn(`${xx}: Light falloff for ${Ox.name} does not match the ${HK} specification!`), !Ox.position.Ctx(0, 0, 0)) {
            const xx = px.j.hj[0].xR(Ox.position);
            Kx && VO(xx), Hx.translation = xx.Jhx()
          }
          if ("point" !== cx) {
            const xx = Ox.direction.normalizeToRef(px.j.hj[0]);
            Kx && VO(xx);
            const rx = px.f.FromUnitVectorsToRef(KK, xx, px.j.Quaternion[0]);
            px.f.IsIdentity(rx) || (Hx.rotation = rx.Jhx())
          }
          const Jx = {
            type: cx,
            name: Ox.name,
            color: Ox.diffuse.Jhx(),
            intensity: Ox.intensity,
            range: Ox.range
          };
          if (kO(Jx, OK), "spot" === cx) {
            const xx = Ox;
            Jx.spot = {
              innerConeAngle: xx.innerAngle / 2,
              outerConeAngle: xx.angle / 2
            }, kO(Jx.spot, rK)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Jx);
          const tx = {
              light: this._lights.lights.length - 1
            },
            Sx = Ox.parent;
          if (Sx && gO(Ox, Sx)) {
            const xx = rx.get(Sx);
            if (xx) {
              const Ox = this._exporter._nodes[xx];
              return ZO(Hx, Ox), Ox.extensions || (Ox.extensions = {}), Ox.extensions[HK] = tx, void hx(null)
            }
          }
          Hx.extensions || (Hx.extensions = {}), Hx.extensions[HK] = tx, hx(Hx)
        }))
      }
    }
    let cK = !1;

    function JK() {
      cK || (cK = !0, sr.RegisterExtension(HK, (xx => new hK(xx))))
    }
    JK();
    const tK = "KHR_interactivity";
    class SK {
      constructor(xx) {
        this._exporter = xx, this.name = tK, this.enabled = !!xx.options.khrInteractivity, this.required = xx.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var xx, Hx, Ox;
        const rx = this._exporter.options.khrInteractivity;
        if (!rx) return;
        const Kx = rx.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: xx => this._exporter._getNodeIndex(xx),
          getAnimationIndex: xx => this._exporter._getAnimationIndex(xx),
          getCameraIndex: xx => this._exporter._getCameraIndex(xx),
          getMaterialIndex: xx => this._exporter._getMaterialIndex(xx),
          getRootIndex: (xx, Hx) => this._exporter._getRootIndex(xx, Hx),
          setNodeExtension: (xx, Hx, Ox) => this._exporter._setNodeExtension(xx, Hx, Ox)
        });
        this._exporter._glTF.extensions[tK] = Kx;
        for (const hx of rx.additionalExtensionsUsed)(xx = this._exporter._glTF).extensionsUsed || (xx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(hx) && this._exporter._glTF.extensionsUsed.push(hx);
        for (const hx of rx.additionalExtensionsRequired)(Hx = this._exporter._glTF).extensionsUsed || (Hx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(hx) && this._exporter._glTF.extensionsUsed.push(hx), (Ox = this._exporter._glTF).extensionsRequired || (Ox.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(hx) && this._exporter._glTF.extensionsRequired.push(hx)
      }
    }
    let DK = !1;

    function oK() {
      DK || (DK = !0, sr.RegisterExtension(tK, (xx => new SK(xx)), 200))
    }
    oK();
    const iK = "EXT_lights_area",
      XK = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      IK = {
        aspect: 1
      },
      jK = px.n.Backward();
    class NK {
      constructor(xx) {
        this.name = iK, this.enabled = !0, this.required = !1, this._exporter = xx
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[iK] = this._lights
      }
      async postExportNodeAsync(xx, Hx, Ox, rx, Kx) {
        return await new Promise((hx => {
          if (!(Ox instanceof Dr.e)) return void hx(Hx);
          const cx = Ox.getTypeID() == Dr.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!cx) return dx.d.Warn(`${xx}: Light ${Ox.name} is not supported in ${iK}`), void hx(Hx);
          const Jx = Ox;
          if (Jx.falloffType !== Dr.e.FALLOFF_GLTF && dx.d.Warn(`${xx}: Light falloff for ${Ox.name} does not match the ${iK} specification!`), !Jx.position.Ctx(0, 0, 0)) {
            const xx = px.j.hj[0].xR(Jx.position);
            Kx && VO(xx), Hx.translation = xx.Jhx()
          }
          const tx = px.n.Forward();
          Kx && VO(tx);
          const Sx = px.f.FromUnitVectorsToRef(jK, tx, px.j.Quaternion[0]);
          px.f.IsIdentity(Sx) || (Hx.rotation = Sx.Jhx());
          const Dx = {
            type: cx,
            name: Jx.name,
            color: Jx.diffuse.Jhx(),
            intensity: Jx.intensity,
            size: Jx.height,
            rect: {
              aspect: Jx.width / Jx.height
            }
          };
          kO(Dx, XK), Dx.rect && kO(Dx.rect, IK), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Dx);
          const ox = {
              light: this._lights.lights.length - 1
            },
            ix = Ox.parent;
          if (ix && gO(Jx, ix)) {
            const xx = rx.get(ix);
            if (xx) {
              const Ox = this._exporter._nodes[xx];
              return ZO(Hx, Ox), Ox.extensions || (Ox.extensions = {}), Ox.extensions[iK] = ox, void hx(null)
            }
          }
          Hx.extensions || (Hx.extensions = {}), Hx.extensions[iK] = ox, hx(Hx)
        }))
      }
    }
    let AK = !1;

    function fK() {
      AK || (AK = !0, sr.RegisterExtension(iK, (xx => new NK(xx))))
    }
    fK();
    const TK = "KHR_materials_anisotropy";
    class aK {
      constructor(xx) {
        this.name = TK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof zH) {
          if (Ox.anisotropy.isEnabled && !Ox.anisotropy.legacy) return Ox.anisotropy.texture && rx.push(Ox.anisotropy.texture), rx
        } else if (Ox instanceof yH && Ox.specularRoughnessAnisotropy > 0) {
          const xx = function(xx) {
            const Hx = xx.specularRoughnessAnisotropyTexture,
              Ox = xx.geometryTangentTexture;
            return `${Hx&&Hx.getInternalTexture()?Hx.getInternalTexture().uniqueId:"NoStrength"}_${Ox&&Ox.getInternalTexture()?Ox.getInternalTexture().uniqueId:"NoTangent"}`
          }(Ox);
          if (this._anisoTexturesMap[xx]) rx.push(this._anisoTexturesMap[xx]);
          else {
            const Hx = await async function(xx) {
              const Hx = xx.qL(),
                Ox = xx.specularRoughnessAnisotropyTexture,
                rx = xx.geometryTangentTexture;
              return Ox || rx ? await cO("AnisotropyTexture", SO(rx ? JO(rx, 0) : tO(1), rx ? JO(rx, 1) : tO(0), Ox ? JO(Ox, 0) : tO(1)), Hx) : null
            }(Ox);
            Hx && (rx.push(Hx), this._anisoTexturesMap[xx] = Hx)
          }
          return rx
        }
        return []
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          var rx;
          if (Ox instanceof zH) {
            if (!Ox.anisotropy.isEnabled || Ox.anisotropy.legacy) return void xx(Hx);
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const rx = this._exporter._materialExporter.getTextureInfo(Ox.anisotropy.texture),
              Kx = {
                anisotropyStrength: Ox.anisotropy.intensity,
                anisotropyRotation: Ox.anisotropy.angle,
                anisotropyTexture: rx ?? void 0
              };
            null !== Kx.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[TK] = Kx
          } else if (Ox instanceof yH && Ox.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            let Kx = Ox.specularRoughnessTexture;
            Ox._useRoughnessFromMetallicTextureGreen && (Kx = Ox.baseMetalnessTexture);
            const hx = this._anisoTexturesMap[Ox.id];
            if (!Kx && !hx) {
              let rx = Ox.specularRoughness,
                Kx = Ox.specularRoughnessAnisotropy;
              if (!Ox._useGltfStyleAnisotropy) {
                const xx = function(xx, Hx) {
                  const Ox = xx * xx,
                    rx = Ox * Math.sqrt(2 / (1 + (1 - Hx) * (1 - Hx))),
                    Kx = (1 - Hx) * rx;
                  return {
                    newBaseRoughness: Math.sqrt(Kx),
                    newAnisotropyStrength: Math.min(Math.sqrt((rx - Ox) / Math.max(1 - Ox, 1e-4)), 1)
                  }
                }(Ox.specularRoughness, Ox.specularRoughnessAnisotropy);
                rx = xx.newBaseRoughness, Kx = xx.newAnisotropyStrength
              }
              Hx.pbrMetallicRoughness && (Hx.pbrMetallicRoughness.roughnessFactor = rx);
              const hx = {
                anisotropyStrength: Kx,
                anisotropyRotation: Ox.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Hx.extensions[TK] = hx, xx(Hx)
            }
            const cx = hx ? this._exporter._materialExporter.getTextureInfo(hx) : null,
              Jx = {
                anisotropyStrength: Ox.specularRoughnessAnisotropy,
                anisotropyRotation: Ox.geometryTangentAngle,
                anisotropyTexture: cx || void 0,
                extensions: {}
              };
            Ox._useGltfStyleAnisotropy || (Hx.extensions.KHR_materials_openpbr = {}, (rx = this._exporter._glTF).extensionsUsed || (rx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[TK] = Jx
          }
          xx(Hx)
        }))
      }
    }
    let PK = !1;

    function zK() {
      PK || (PK = !0, sr.RegisterExtension(TK, (xx => new aK(xx))))
    }
    zK();
    const WK = "KHR_materials_clearcoat";

    function YK(xx, Hx) {
      const Ox = new bx.c(Hx.name, Hx.qL());
      return Ox._texture = xx, Ox.coordinatesIndex = Hx.coordinatesIndex, Hx instanceof bx.c && (Ox.uOffset = Hx.uOffset, Ox.vOffset = Hx.vOffset, Ox.uScale = Hx.uScale, Ox.vScale = Hx.vScale, Ox.wAng = Hx.wAng), Ox.wrapU = Hx.wrapU, Ox.wrapV = Hx.wrapV, Ox
    }
    class FK {
      constructor(xx) {
        this.name = WK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
      }
      dispose() {
        for (const xx of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[xx].dispose()
        }
        this._mergedTexturesMap = {};
        for (const xx of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[xx].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof zH) {
          if (Ox.clearCoat.isEnabled) return Ox.clearCoat.texture && rx.push(Ox.clearCoat.texture), !Ox.clearCoat.useRoughnessFromMainTexture && Ox.clearCoat.textureRoughness && rx.push(Ox.clearCoat.textureRoughness), Ox.clearCoat.bumpTexture && rx.push(Ox.clearCoat.bumpTexture), rx
        } else if (Ox instanceof yH && Ox.coatWeight > 0) {
          let xx = !1;
          if (Ox.coatWeightTexture ? Ox.coatRoughnessTexture ? Ox._useCoatRoughnessFromGreenChannel && Ox.coatWeightTexture.getInternalTexture() === Ox.coatRoughnessTexture.getInternalTexture() ? (rx.push(Ox.coatWeightTexture), rx.push(Ox.coatRoughnessTexture)) : xx = !0 : rx.push(Ox.coatWeightTexture) : Ox.coatRoughnessTexture && (Ox._useCoatRoughnessFromGreenChannel ? rx.push(Ox.coatRoughnessTexture) : xx = !0), xx) {
            const xx = function(xx) {
              const Hx = xx.coatWeightTexture,
                Ox = Hx && Hx.getInternalTexture() ? Hx.getInternalTexture().uniqueId : "NoCoat",
                rx = xx.coatRoughnessTexture;
              return `${Ox}_${rx&&rx.getInternalTexture()?rx.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Ox);
            if (!this._cachedInternalTexturesMap[xx]) {
              const Hx = await async function(xx) {
                const Hx = xx.qL(),
                  Ox = xx.coatWeightTexture,
                  rx = xx.coatRoughnessTexture;
                return Ox || rx ? (await cO("CoatTexture", SO(Ox ? JO(Ox, 0) : tO(1), rx ? JO(rx, xx._useCoatRoughnessFromGreenChannel ? 1 : 0) : tO(1)), Hx)).getInternalTexture() : null
              }(Ox);
              Hx && (this._cachedInternalTexturesMap[xx] = Hx)
            }
            this._cachedInternalTexturesMap[xx] && (Ox.coatWeightTexture && (this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId] = YK(this._cachedInternalTexturesMap[xx], Ox.coatWeightTexture), rx.push(this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId])), Ox.coatRoughnessTexture && (this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId] = YK(this._cachedInternalTexturesMap[xx], Ox.coatRoughnessTexture), rx.push(this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId])))
          }
          return Ox.geometryCoatNormalTexture && rx.push(Ox.geometryCoatNormalTexture), rx
        }
        return []
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof zH) {
            if (!Ox.clearCoat.isEnabled) return void xx(Hx);
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const rx = this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.texture);
            let Kx;
            Kx = Ox.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.textureRoughness), Ox.clearCoat.isTintEnabled && YH.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Ox.name}`), Ox.clearCoat.remapF0OnInterfaceChange && YH.h.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${Ox.name}`);
            const hx = this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.bumpTexture),
              cx = {
                clearcoatFactor: Ox.clearCoat.intensity,
                clearcoatTexture: rx ?? void 0,
                clearcoatRoughnessFactor: Ox.clearCoat.roughness,
                clearcoatRoughnessTexture: Kx ?? void 0,
                clearcoatNormalTexture: hx ?? void 0
              };
            null === cx.clearcoatTexture && null === cx.clearcoatRoughnessTexture && null === cx.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[WK] = cx
          } else if (Ox instanceof yH) {
            if (0 == Ox.coatWeight) return void xx(Hx);
            let rx, Kx, hx, cx;
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {}, Ox.coatWeightTexture && (rx = this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId], Kx = this._exporter._materialExporter.getTextureInfo(rx)), Ox.coatRoughnessTexture && (hx = this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId], cx = this._exporter._materialExporter.getTextureInfo(hx)), Ox.coatColorTexture && YH.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Ox.name}`);
            const Jx = this._exporter._materialExporter.getTextureInfo(Ox.geometryCoatNormalTexture),
              tx = {
                clearcoatFactor: Ox.coatWeight,
                clearcoatTexture: Kx ?? void 0,
                clearcoatRoughnessFactor: Ox.coatRoughness,
                clearcoatRoughnessTexture: cx ?? void 0,
                clearcoatNormalTexture: Jx ?? void 0
              };
            null === tx.clearcoatTexture && null === tx.clearcoatRoughnessTexture && null === tx.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[WK] = tx
          }
          xx(Hx)
        }))
      }
    }
    let uK = !1;

    function dK() {
      uK || (uK = !0, sr.RegisterExtension(WK, (xx => new FK(xx))))
    }
    dK();
    const GK = "KHR_materials_coat";

    function bK(xx) {
      const Hx = xx.coatRoughnessAnisotropyTexture,
        Ox = xx.geometryCoatTangentTexture;
      return `${Hx&&Hx.getInternalTexture()?Hx.getInternalTexture().uniqueId:"NoStrength"}_${Ox&&Ox.getInternalTexture()?Ox.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function MK(xx, Hx) {
      const Ox = new bx.c(Hx.name, Hx.qL());
      return Ox._texture = xx, Ox.coordinatesIndex = Hx.coordinatesIndex, Hx instanceof bx.c && (Ox.uOffset = Hx.uOffset, Ox.vOffset = Hx.vOffset, Ox.uScale = Hx.uScale, Ox.vScale = Hx.vScale, Ox.wAng = Hx.wAng), Ox.wrapU = Hx.wrapU, Ox.wrapV = Hx.wrapV, Ox
    }
    class QK {
      constructor(xx) {
        this.name = GK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
      }
      dispose() {
        for (const xx of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[xx].dispose()
        }
        this._mergedTexturesMap = {};
        for (const xx of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[xx].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof zH) {
          if (Ox.clearCoat.isEnabled) return Ox.clearCoat.texture && rx.push(Ox.clearCoat.texture), !Ox.clearCoat.useRoughnessFromMainTexture && Ox.clearCoat.textureRoughness && rx.push(Ox.clearCoat.textureRoughness), Ox.clearCoat.bumpTexture && rx.push(Ox.clearCoat.bumpTexture), Ox.clearCoat.tintTexture && rx.push(Ox.clearCoat.tintTexture), rx
        } else if (Ox instanceof yH && Ox.coatWeight > 0) {
          let xx = !1;
          if (Ox.coatWeightTexture ? Ox.coatRoughnessTexture ? Ox._useCoatRoughnessFromGreenChannel && Ox.coatWeightTexture.getInternalTexture() === Ox.coatRoughnessTexture.getInternalTexture() ? (rx.push(Ox.coatWeightTexture), rx.push(Ox.coatRoughnessTexture)) : xx = !0 : rx.push(Ox.coatWeightTexture) : Ox.coatRoughnessTexture && (Ox._useCoatRoughnessFromGreenChannel ? rx.push(Ox.coatRoughnessTexture) : xx = !0), xx) {
            const xx = function(xx) {
              const Hx = xx.coatWeightTexture,
                Ox = Hx && Hx.getInternalTexture() ? Hx.getInternalTexture().uniqueId : "NoCoat",
                rx = xx.coatRoughnessTexture;
              return `${Ox}_${rx&&rx.getInternalTexture()?rx.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Ox);
            if (!this._cachedInternalTexturesMap[xx]) {
              const Hx = await async function(xx) {
                const Hx = xx.qL(),
                  Ox = xx.coatWeightTexture,
                  rx = xx.coatRoughnessTexture;
                return Ox || rx ? (await cO("CoatTexture", SO(Ox ? JO(Ox, 0) : tO(1), rx ? JO(rx, xx._useCoatRoughnessFromGreenChannel ? 1 : 0) : tO(1)), Hx)).getInternalTexture() : null
              }(Ox);
              Hx && (this._cachedInternalTexturesMap[xx] = Hx)
            }
            this._cachedInternalTexturesMap[xx] && (Ox.coatWeightTexture && (this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId] = MK(this._cachedInternalTexturesMap[xx], Ox.coatWeightTexture), rx.push(this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId])), Ox.coatRoughnessTexture && (this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId] = MK(this._cachedInternalTexturesMap[xx], Ox.coatRoughnessTexture), rx.push(this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId])))
          }
          if (Ox.geometryCoatNormalTexture && rx.push(Ox.geometryCoatNormalTexture), Ox.coatColorTexture && rx.push(Ox.coatColorTexture), Ox.coatRoughnessAnisotropy > 0) {
            const xx = bK(Ox);
            if (this._mergedTexturesMap[xx]) rx.push(this._mergedTexturesMap[xx]);
            else {
              const Hx = await async function(xx) {
                const Hx = xx.qL(),
                  Ox = xx.coatRoughnessAnisotropyTexture,
                  rx = xx.geometryCoatTangentTexture;
                return Ox || rx ? await cO("AnisotropyTexture", SO(rx ? JO(rx, 0) : tO(1), rx ? JO(rx, 1) : tO(0), Ox ? JO(Ox, 0) : tO(1)), Hx) : null
              }(Ox);
              Hx && (rx.push(Hx), this._mergedTexturesMap[xx] = Hx)
            }
            return rx
          }
          return rx
        }
        return []
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          var rx;
          if (Ox instanceof zH) {
            if (!Ox.clearCoat.isEnabled) return void xx(Hx);
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const rx = this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.texture);
            let Kx, hx;
            Kx = Ox.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.textureRoughness), Ox.clearCoat.isTintEnabled && (hx = this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.tintTexture));
            const cx = this._exporter._materialExporter.getTextureInfo(Ox.clearCoat.bumpTexture),
              Jx = Ox.clearCoat.indexOfRefraction,
              tx = {
                coatFactor: Ox.clearCoat.intensity,
                coatTexture: rx ?? void 0,
                coatRoughnessFactor: Ox.clearCoat.roughness,
                coatRoughnessTexture: Kx ?? void 0,
                coatNormalTexture: cx ?? void 0,
                coatColorFactor: Ox.clearCoat.tintColor.Jhx(),
                coatColorTexture: hx ?? void 0,
                coatIor: 1.5 !== Jx ? Jx : void 0
              };
            null === tx.coatTexture && null === tx.coatRoughnessTexture && null === tx.coatRoughnessTexture && null === tx.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[GK] = tx
          } else if (Ox instanceof yH) {
            if (0 == Ox.coatWeight) return void xx(Hx);
            let Kx, hx, cx, Jx;
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {}, Ox.coatWeightTexture && (Kx = this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[Ox.coatWeightTexture.uniqueId] : Ox.coatWeightTexture, hx = this._exporter._materialExporter.getTextureInfo(Kx)), Ox.coatRoughnessTexture && (cx = this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Ox.coatRoughnessTexture.uniqueId] : Ox.coatRoughnessTexture, Jx = this._exporter._materialExporter.getTextureInfo(cx));
            const tx = this._exporter._materialExporter.getTextureInfo(Ox.geometryCoatNormalTexture),
              Sx = this._exporter._materialExporter.getTextureInfo(Ox.coatColorTexture),
              Dx = Ox.coatIor,
              ox = Ox.coatDarkening,
              ix = Ox.coatRoughnessTexture,
              Xx = bK(Ox),
              Ix = this._mergedTexturesMap[Xx];
            let jx, Nx = 0,
              Ax = 0;
            if (Ox.coatRoughnessAnisotropy > 0) {
              if (ix || Ix) {
                const xx = Ix ? this._exporter._materialExporter.getTextureInfo(Ix) : null;
                Nx = Ox.coatRoughnessAnisotropy, Ax = Ox.geometryCoatTangentAngle, jx = xx || void 0
              } else {
                let xx = Ox.coatRoughness,
                  rx = Ox.coatRoughnessAnisotropy;
                if (!Ox._useGltfStyleAnisotropy) {
                  const Hx = function(xx, Hx) {
                    const Ox = xx * xx,
                      rx = Ox * Math.sqrt(2 / (1 + (1 - Hx) * (1 - Hx))),
                      Kx = (1 - Hx) * rx;
                    return {
                      newBaseRoughness: Math.sqrt(Kx),
                      newAnisotropyStrength: Math.min(Math.sqrt((rx - Ox) / Math.max(1 - Ox, 1e-4)), 1)
                    }
                  }(Ox.coatRoughness, Ox.coatRoughnessAnisotropy);
                  xx = Hx.newBaseRoughness, rx = Hx.newAnisotropyStrength
                }
                Hx.pbrMetallicRoughness && (Hx.pbrMetallicRoughness.roughnessFactor = xx), Nx = rx, Ax = Ox.geometryCoatTangentAngle + .5 * Math.PI, jx = void 0
              }
              Ox._useGltfStyleAnisotropy || (Hx.extensions.KHR_materials_openpbr = {}, (rx = this._exporter._glTF).extensionsUsed || (rx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const fx = {
              coatFactor: Ox.coatWeight,
              coatTexture: hx ?? void 0,
              coatRoughnessFactor: Ox.coatRoughness,
              coatRoughnessTexture: Jx ?? void 0,
              coatNormalTexture: tx ?? void 0,
              coatColorFactor: Ox.coatColor.Jhx(),
              coatColorTexture: Sx ?? void 0,
              coatIor: 1.5 !== Dx ? Dx : void 0,
              coatDarkeningFactor: 1 !== ox ? ox : void 0,
              coatAnisotropyRotation: Ax,
              coatAnisotropyStrength: Nx,
              coatAnisotropyTexture: jx
            };
            null === fx.coatTexture && null === fx.coatRoughnessTexture && null === fx.coatRoughnessTexture && null === fx.coatAnisotropyTexture && null === fx.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[GK] = fx
          }
          xx(Hx)
        }))
      }
    }
    let mK = !1;

    function sK() {
      mK || (mK = !0, sr.RegisterExtension(GK, (xx => new QK(xx))))
    }
    sK();
    let nK = (() => {
      var xx, Hx, Ox, rx, Kx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, dx, Gx, bx, Mx, Qx, mx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, Bx, Zx, gx, Cx, kx, yx, vx, xH, HH, OH, rH, KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH, NH, AH, fH, TH;
      let aH, PH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH, vH, xO, HO, OO, rO, KO, hO, cO, JO, tO, SO, DO, oO, iO, XO, IO, jO, NO, AO, fO, TO, aO, PO, zO, WO, YO, FO, uO, dO, GO, bO, MO, QO, mO, sO, nO, lO, eO, pO, EO = zH,
        RO = [],
        UO = [],
        qO = [],
        LO = [],
        VO = [],
        wO = [],
        BO = [],
        ZO = [],
        gO = [],
        CO = [],
        kO = [],
        yO = [],
        vO = [],
        xr = [],
        Hr = [],
        Or = [],
        rr = [],
        Kr = [],
        hr = [],
        cr = [],
        Jr = [],
        tr = [],
        Sr = [],
        Dr = [],
        or = [],
        ir = [],
        Xr = [],
        Ir = [],
        jr = [],
        Nr = [],
        Ar = [],
        fr = [],
        Tr = [],
        ar = [],
        Pr = [],
        zr = [],
        Wr = [],
        Yr = [],
        Fr = [],
        ur = [],
        dr = [],
        Gr = [],
        br = [],
        Mr = [],
        Qr = [],
        mr = [],
        sr = [],
        nr = [],
        lr = [],
        er = [],
        pr = [],
        Er = [],
        Rr = [],
        Ur = [],
        qr = [],
        Lr = [],
        Vr = [],
        wr = [],
        Br = [],
        Zr = [],
        gr = [],
        Cr = [],
        kr = [],
        yr = [],
        vr = [],
        xK = [],
        HK = [],
        OK = [],
        rK = [],
        KK = [],
        hK = [],
        cK = [],
        JK = [],
        tK = [],
        SK = [],
        DK = [],
        oK = [],
        iK = [],
        XK = [],
        IK = [],
        jK = [],
        NK = [],
        AK = [],
        fK = [],
        TK = [],
        aK = [],
        PK = [],
        zK = [],
        WK = [],
        YK = [],
        FK = [],
        uK = [],
        dK = [],
        GK = [],
        bK = [],
        MK = [],
        QK = [],
        mK = [],
        sK = [],
        nK = [],
        lK = [],
        eK = [],
        pK = [],
        EK = [],
        RK = [],
        UK = [],
        qK = [],
        LK = [],
        VK = [],
        wK = [],
        BK = [],
        ZK = [],
        gK = [],
        CK = [],
        kK = [],
        yK = [],
        vK = [],
        xh = [],
        Hh = [],
        Oh = [],
        rh = [],
        Kh = [],
        hh = [],
        ch = [],
        Jh = [],
        th = [],
        Sh = [],
        Dh = [],
        oh = [],
        ih = [],
        Xh = [],
        Ih = [],
        jh = [];
      return xx = class extends EO {
        get directIntensity() {
          return (0, Fx.d)(this, Hx, "f")
        }
        set directIntensity(xx) {
          (0, Fx.e)(this, Hx, xx, "f")
        }
        get emissiveIntensity() {
          return (0, Fx.d)(this, Ox, "f")
        }
        set emissiveIntensity(xx) {
          (0, Fx.e)(this, Ox, xx, "f")
        }
        get environmentIntensity() {
          return (0, Fx.d)(this, rx, "f")
        }
        set environmentIntensity(xx) {
          (0, Fx.e)(this, rx, xx, "f")
        }
        get specularIntensity() {
          return (0, Fx.d)(this, Kx, "f")
        }
        set specularIntensity(xx) {
          (0, Fx.e)(this, Kx, xx, "f")
        }
        get disableBumpMap() {
          return (0, Fx.d)(this, cx, "f")
        }
        set disableBumpMap(xx) {
          (0, Fx.e)(this, cx, xx, "f")
        }
        get albedoTexture() {
          return (0, Fx.d)(this, Jx, "f")
        }
        set albedoTexture(xx) {
          (0, Fx.e)(this, Jx, xx, "f")
        }
        get baseWeightTexture() {
          return (0, Fx.d)(this, tx, "f")
        }
        set baseWeightTexture(xx) {
          (0, Fx.e)(this, tx, xx, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, Fx.d)(this, Sx, "f")
        }
        set baseDiffuseRoughnessTexture(xx) {
          (0, Fx.e)(this, Sx, xx, "f")
        }
        get ambientTexture() {
          return (0, Fx.d)(this, Dx, "f")
        }
        set ambientTexture(xx) {
          (0, Fx.e)(this, Dx, xx, "f")
        }
        get ambientTextureStrength() {
          return (0, Fx.d)(this, ox, "f")
        }
        set ambientTextureStrength(xx) {
          (0, Fx.e)(this, ox, xx, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, Fx.d)(this, ix, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(xx) {
          (0, Fx.e)(this, ix, xx, "f")
        }
        get opacityTexture() {
          return (0, Fx.d)(this, Xx, "f")
        }
        set opacityTexture(xx) {
          (0, Fx.e)(this, Xx, xx, "f")
        }
        get reflectionTexture() {
          return (0, Fx.d)(this, Ix, "f")
        }
        set reflectionTexture(xx) {
          (0, Fx.e)(this, Ix, xx, "f")
        }
        get emissiveTexture() {
          return (0, Fx.d)(this, jx, "f")
        }
        set emissiveTexture(xx) {
          (0, Fx.e)(this, jx, xx, "f")
        }
        get reflectivityTexture() {
          return (0, Fx.d)(this, Nx, "f")
        }
        set reflectivityTexture(xx) {
          (0, Fx.e)(this, Nx, xx, "f")
        }
        get metallicTexture() {
          return (0, Fx.d)(this, Ax, "f")
        }
        set metallicTexture(xx) {
          (0, Fx.e)(this, Ax, xx, "f")
        }
        get metallic() {
          return (0, Fx.d)(this, fx, "f")
        }
        set metallic(xx) {
          (0, Fx.e)(this, fx, xx, "f")
        }
        get roughness() {
          return (0, Fx.d)(this, Tx, "f")
        }
        set roughness(xx) {
          (0, Fx.e)(this, Tx, xx, "f")
        }
        get metallicF0Factor() {
          return (0, Fx.d)(this, ax, "f")
        }
        set metallicF0Factor(xx) {
          (0, Fx.e)(this, ax, xx, "f")
        }
        get metallicReflectanceColor() {
          return (0, Fx.d)(this, Px, "f")
        }
        set metallicReflectanceColor(xx) {
          (0, Fx.e)(this, Px, xx, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, Fx.d)(this, zx, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(xx) {
          (0, Fx.e)(this, zx, xx, "f")
        }
        get metallicReflectanceTexture() {
          return (0, Fx.d)(this, Wx, "f")
        }
        set metallicReflectanceTexture(xx) {
          (0, Fx.e)(this, Wx, xx, "f")
        }
        get reflectanceTexture() {
          return (0, Fx.d)(this, Yx, "f")
        }
        set reflectanceTexture(xx) {
          (0, Fx.e)(this, Yx, xx, "f")
        }
        get microSurfaceTexture() {
          return (0, Fx.d)(this, dx, "f")
        }
        set microSurfaceTexture(xx) {
          (0, Fx.e)(this, dx, xx, "f")
        }
        get bumpTexture() {
          return (0, Fx.d)(this, Gx, "f")
        }
        set bumpTexture(xx) {
          (0, Fx.e)(this, Gx, xx, "f")
        }
        get lightmapTexture() {
          return (0, Fx.d)(this, bx, "f")
        }
        set lightmapTexture(xx) {
          (0, Fx.e)(this, bx, xx, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(xx) {
          this.subSurface.refractionTexture = xx, xx ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, Fx.d)(this, Mx, "f")
        }
        set ambientColor(xx) {
          (0, Fx.e)(this, Mx, xx, "f")
        }
        get albedoColor() {
          return (0, Fx.d)(this, Qx, "f")
        }
        set albedoColor(xx) {
          (0, Fx.e)(this, Qx, xx, "f")
        }
        get baseWeight() {
          return (0, Fx.d)(this, mx, "f")
        }
        set baseWeight(xx) {
          (0, Fx.e)(this, mx, xx, "f")
        }
        get baseDiffuseRoughness() {
          return (0, Fx.d)(this, nx, "f")
        }
        set baseDiffuseRoughness(xx) {
          (0, Fx.e)(this, nx, xx, "f")
        }
        get reflectivityColor() {
          return (0, Fx.d)(this, lx, "f")
        }
        set reflectivityColor(xx) {
          (0, Fx.e)(this, lx, xx, "f")
        }
        get reflectionColor() {
          return (0, Fx.d)(this, ex, "f")
        }
        set reflectionColor(xx) {
          (0, Fx.e)(this, ex, xx, "f")
        }
        get emissiveColor() {
          return (0, Fx.d)(this, px, "f")
        }
        set emissiveColor(xx) {
          (0, Fx.e)(this, px, xx, "f")
        }
        get microSurface() {
          return (0, Fx.d)(this, Ex, "f")
        }
        set microSurface(xx) {
          (0, Fx.e)(this, Ex, xx, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(xx) {
          this.subSurface.indexOfRefraction = xx
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(xx) {
          this.subSurface.invertRefractionY = xx
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(xx) {
          this.subSurface.linkRefractionWithTransparency = xx, xx && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, Fx.d)(this, Rx, "f")
        }
        set useLightmapAsShadowmap(xx) {
          (0, Fx.e)(this, Rx, xx, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, Fx.d)(this, Ux, "f")
        }
        set useAlphaFromAlbedoTexture(xx) {
          (0, Fx.e)(this, Ux, xx, "f")
        }
        get forceAlphaTest() {
          return (0, Fx.d)(this, qx, "f")
        }
        set forceAlphaTest(xx) {
          (0, Fx.e)(this, qx, xx, "f")
        }
        get alphaCutOff() {
          return (0, Fx.d)(this, Lx, "f")
        }
        set alphaCutOff(xx) {
          (0, Fx.e)(this, Lx, xx, "f")
        }
        get useSpecularOverAlpha() {
          return (0, Fx.d)(this, Vx, "f")
        }
        set useSpecularOverAlpha(xx) {
          (0, Fx.e)(this, Vx, xx, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, Fx.d)(this, Bx, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(xx) {
          (0, Fx.e)(this, Bx, xx, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, Fx.d)(this, Zx, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(xx) {
          (0, Fx.e)(this, Zx, xx, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, Fx.d)(this, gx, "f")
        }
        set useRoughnessFromMetallicTextureGreen(xx) {
          (0, Fx.e)(this, gx, xx, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, Fx.d)(this, Cx, "f")
        }
        set useMetallnessFromMetallicTextureBlue(xx) {
          (0, Fx.e)(this, Cx, xx, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, Fx.d)(this, kx, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(xx) {
          (0, Fx.e)(this, kx, xx, "f")
        }
        get useAmbientInGrayScale() {
          return (0, Fx.d)(this, yx, "f")
        }
        set useAmbientInGrayScale(xx) {
          (0, Fx.e)(this, yx, xx, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, Fx.d)(this, vx, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(xx) {
          (0, Fx.e)(this, vx, xx, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === zH.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(xx) {
          xx !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? zH.LIGHTFALLOFF_PHYSICAL : zH.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === zH.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(xx) {
          xx !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? zH.LIGHTFALLOFF_GLTF : zH.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, Fx.d)(this, xH, "f")
        }
        set useRadianceOverAlpha(xx) {
          (0, Fx.e)(this, xH, xx, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, Fx.d)(this, HH, "f")
        }
        set useObjectSpaceNormalMap(xx) {
          (0, Fx.e)(this, HH, xx, "f")
        }
        get useParallax() {
          return (0, Fx.d)(this, OH, "f")
        }
        set useParallax(xx) {
          (0, Fx.e)(this, OH, xx, "f")
        }
        get useParallaxOcclusion() {
          return (0, Fx.d)(this, rH, "f")
        }
        set useParallaxOcclusion(xx) {
          (0, Fx.e)(this, rH, xx, "f")
        }
        get parallaxScaleBias() {
          return (0, Fx.d)(this, KH, "f")
        }
        set parallaxScaleBias(xx) {
          (0, Fx.e)(this, KH, xx, "f")
        }
        get disableLighting() {
          return (0, Fx.d)(this, hH, "f")
        }
        set disableLighting(xx) {
          (0, Fx.e)(this, hH, xx, "f")
        }
        get forceIrradianceInFragment() {
          return (0, Fx.d)(this, cH, "f")
        }
        set forceIrradianceInFragment(xx) {
          (0, Fx.e)(this, cH, xx, "f")
        }
        get maxSimultaneousLights() {
          return (0, Fx.d)(this, JH, "f")
        }
        set maxSimultaneousLights(xx) {
          (0, Fx.e)(this, JH, xx, "f")
        }
        get invertNormalMapX() {
          return (0, Fx.d)(this, tH, "f")
        }
        set invertNormalMapX(xx) {
          (0, Fx.e)(this, tH, xx, "f")
        }
        get invertNormalMapY() {
          return (0, Fx.d)(this, SH, "f")
        }
        set invertNormalMapY(xx) {
          (0, Fx.e)(this, SH, xx, "f")
        }
        get twoSidedLighting() {
          return (0, Fx.d)(this, DH, "f")
        }
        set twoSidedLighting(xx) {
          (0, Fx.e)(this, DH, xx, "f")
        }
        get useAlphaFresnel() {
          return (0, Fx.d)(this, oH, "f")
        }
        set useAlphaFresnel(xx) {
          (0, Fx.e)(this, oH, xx, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, Fx.d)(this, iH, "f")
        }
        set useLinearAlphaFresnel(xx) {
          (0, Fx.e)(this, iH, xx, "f")
        }
        get environmentBRDFTexture() {
          return (0, Fx.d)(this, XH, "f")
        }
        set environmentBRDFTexture(xx) {
          (0, Fx.e)(this, XH, xx, "f")
        }
        get forceNormalForward() {
          return (0, Fx.d)(this, IH, "f")
        }
        set forceNormalForward(xx) {
          (0, Fx.e)(this, IH, xx, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, Fx.d)(this, jH, "f")
        }
        set enableSpecularAntiAliasing(xx) {
          (0, Fx.e)(this, jH, xx, "f")
        }
        get useHorizonOcclusion() {
          return (0, Fx.d)(this, NH, "f")
        }
        set useHorizonOcclusion(xx) {
          (0, Fx.e)(this, NH, xx, "f")
        }
        get useRadianceOcclusion() {
          return (0, Fx.d)(this, AH, "f")
        }
        set useRadianceOcclusion(xx) {
          (0, Fx.e)(this, AH, xx, "f")
        }
        get unlit() {
          return (0, Fx.d)(this, fH, "f")
        }
        set unlit(xx) {
          (0, Fx.e)(this, fH, xx, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, Fx.d)(this, TH, "f")
        }
        set applyDecalMapAfterDetailMap(xx) {
          (0, Fx.e)(this, TH, xx, "f")
        }
        constructor(hx, ux) {
          super(hx, ux, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Hx.set(this, ((0, Fx.k)(this, RO), (0, Fx.k)(this, UO, 1))), Ox.set(this, ((0, Fx.k)(this, qO), (0, Fx.k)(this, LO, 1))), rx.set(this, ((0, Fx.k)(this, VO), (0, Fx.k)(this, wO, 1))), Kx.set(this, ((0, Fx.k)(this, BO), (0, Fx.k)(this, ZO, 1))), cx.set(this, ((0, Fx.k)(this, gO), (0, Fx.k)(this, CO, !1))), Jx.set(this, ((0, Fx.k)(this, kO), (0, Fx.k)(this, yO, void 0))), tx.set(this, ((0, Fx.k)(this, vO), (0, Fx.k)(this, xr, void 0))), Sx.set(this, ((0, Fx.k)(this, Hr), (0, Fx.k)(this, Or, void 0))), Dx.set(this, ((0, Fx.k)(this, rr), (0, Fx.k)(this, Kr, void 0))), ox.set(this, ((0, Fx.k)(this, hr), (0, Fx.k)(this, cr, 1))), ix.set(this, ((0, Fx.k)(this, Jr), (0, Fx.k)(this, tr, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), Xx.set(this, ((0, Fx.k)(this, Sr), (0, Fx.k)(this, Dr, void 0))), Ix.set(this, ((0, Fx.k)(this, or), (0, Fx.k)(this, ir, void 0))), jx.set(this, ((0, Fx.k)(this, Xr), (0, Fx.k)(this, Ir, void 0))), Nx.set(this, ((0, Fx.k)(this, jr), (0, Fx.k)(this, Nr, void 0))), Ax.set(this, ((0, Fx.k)(this, Ar), (0, Fx.k)(this, fr, void 0))), fx.set(this, ((0, Fx.k)(this, Tr), (0, Fx.k)(this, ar, void 0))), Tx.set(this, ((0, Fx.k)(this, Pr), (0, Fx.k)(this, zr, void 0))), ax.set(this, ((0, Fx.k)(this, Wr), (0, Fx.k)(this, Yr, 1))), Px.set(this, ((0, Fx.k)(this, Fr), (0, Fx.k)(this, ur, wx.e.White()))), zx.set(this, ((0, Fx.k)(this, dr), (0, Fx.k)(this, Gr, !1))), Wx.set(this, ((0, Fx.k)(this, br), (0, Fx.k)(this, Mr, void 0))), Yx.set(this, ((0, Fx.k)(this, Qr), (0, Fx.k)(this, mr, void 0))), dx.set(this, ((0, Fx.k)(this, sr), (0, Fx.k)(this, nr, void 0))), Gx.set(this, ((0, Fx.k)(this, lr), (0, Fx.k)(this, er, void 0))), bx.set(this, ((0, Fx.k)(this, pr), (0, Fx.k)(this, Er, void 0))), Mx.set(this, ((0, Fx.k)(this, Rr), (0, Fx.k)(this, Ur, new wx.e(0, 0, 0)))), Qx.set(this, ((0, Fx.k)(this, qr), (0, Fx.k)(this, Lr, new wx.e(1, 1, 1)))), mx.set(this, ((0, Fx.k)(this, Vr), (0, Fx.k)(this, wr, 1))), nx.set(this, ((0, Fx.k)(this, Br), (0, Fx.k)(this, Zr, void 0))), lx.set(this, ((0, Fx.k)(this, gr), (0, Fx.k)(this, Cr, new wx.e(1, 1, 1)))), ex.set(this, ((0, Fx.k)(this, kr), (0, Fx.k)(this, yr, new wx.e(1, 1, 1)))), px.set(this, ((0, Fx.k)(this, vr), (0, Fx.k)(this, xK, new wx.e(0, 0, 0)))), Ex.set(this, ((0, Fx.k)(this, HK), (0, Fx.k)(this, OK, 1))), Rx.set(this, ((0, Fx.k)(this, rK), (0, Fx.k)(this, KK, !1))), Ux.set(this, ((0, Fx.k)(this, hK), (0, Fx.k)(this, cK, !1))), qx.set(this, ((0, Fx.k)(this, JK), (0, Fx.k)(this, tK, !1))), Lx.set(this, ((0, Fx.k)(this, SK), (0, Fx.k)(this, DK, .4))), Vx.set(this, ((0, Fx.k)(this, oK), (0, Fx.k)(this, iK, !0))), Bx.set(this, ((0, Fx.k)(this, XK), (0, Fx.k)(this, IK, !1))), Zx.set(this, ((0, Fx.k)(this, jK), (0, Fx.k)(this, NK, !0))), gx.set(this, ((0, Fx.k)(this, AK), (0, Fx.k)(this, fK, !1))), Cx.set(this, ((0, Fx.k)(this, TK), (0, Fx.k)(this, aK, !1))), kx.set(this, ((0, Fx.k)(this, PK), (0, Fx.k)(this, zK, !1))), yx.set(this, ((0, Fx.k)(this, WK), (0, Fx.k)(this, YK, !1))), vx.set(this, ((0, Fx.k)(this, FK), (0, Fx.k)(this, uK, !1))), xH.set(this, ((0, Fx.k)(this, dK), (0, Fx.k)(this, GK, !0))), HH.set(this, ((0, Fx.k)(this, bK), (0, Fx.k)(this, MK, !1))), OH.set(this, ((0, Fx.k)(this, QK), (0, Fx.k)(this, mK, !1))), rH.set(this, ((0, Fx.k)(this, sK), (0, Fx.k)(this, nK, !1))), KH.set(this, ((0, Fx.k)(this, lK), (0, Fx.k)(this, eK, .05))), hH.set(this, ((0, Fx.k)(this, pK), (0, Fx.k)(this, EK, !1))), cH.set(this, ((0, Fx.k)(this, RK), (0, Fx.k)(this, UK, !1))), JH.set(this, ((0, Fx.k)(this, qK), (0, Fx.k)(this, LK, 4))), tH.set(this, ((0, Fx.k)(this, VK), (0, Fx.k)(this, wK, !1))), SH.set(this, ((0, Fx.k)(this, BK), (0, Fx.k)(this, ZK, !1))), DH.set(this, ((0, Fx.k)(this, gK), (0, Fx.k)(this, CK, !1))), oH.set(this, ((0, Fx.k)(this, kK), (0, Fx.k)(this, yK, !1))), iH.set(this, ((0, Fx.k)(this, vK), (0, Fx.k)(this, xh, !1))), XH.set(this, ((0, Fx.k)(this, Hh), (0, Fx.k)(this, Oh, null))), IH.set(this, ((0, Fx.k)(this, rh), (0, Fx.k)(this, Kh, !1))), jH.set(this, ((0, Fx.k)(this, hh), (0, Fx.k)(this, ch, !1))), NH.set(this, ((0, Fx.k)(this, Jh), (0, Fx.k)(this, th, !0))), AH.set(this, ((0, Fx.k)(this, Sh), (0, Fx.k)(this, Dh, !0))), fH.set(this, ((0, Fx.k)(this, oh), (0, Fx.k)(this, ih, !1))), TH.set(this, ((0, Fx.k)(this, Xh), (0, Fx.k)(this, Ih, !1))), (0, Fx.k)(this, jh), this._environmentBRDFTexture = sx(this.qL())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Hx) {
          let Ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Kx = WH.c.Clone((() => new xx(Hx, this.qL())), this, {
            cloneTexturesOnlyOnce: Ox
          });
          return Kx.id = Hx, Kx.name = Hx, this.stencil.copyTo(Kx.stencil), this._clonePlugins(Kx, rx), Kx
        }
        serialize() {
          const xx = super.serialize();
          return xx.customType = "BABYLON.PBRMaterial", xx
        }
        static Parse(Hx, Ox, rx) {
          const Kx = WH.c.Parse((() => new xx(Hx.name, Ox)), Hx, Ox, rx);
          return Hx.stencil && Kx.stencil.parse(Hx.stencil, Ox, rx), hx.b._ParsePlugins(Hx, Kx, Ox, rx), Hx.clearCoat && Kx.clearCoat.parse(Hx.clearCoat, Ox, rx), Hx.anisotropy && Kx.anisotropy.parse(Hx.anisotropy, Ox, rx), Hx.brdf && Kx.brdf.parse(Hx.brdf, Ox, rx), Hx.sheen && Kx.sheen.parse(Hx.sheen, Ox, rx), Hx.subSurface && Kx.subSurface.parse(Hx.subSurface, Ox, rx), Hx.iridescence && Kx.iridescence.parse(Hx.iridescence, Ox, rx), Kx
        }
      }, Hx = new WeakMap, Ox = new WeakMap, rx = new WeakMap, Kx = new WeakMap, cx = new WeakMap, Jx = new WeakMap, tx = new WeakMap, Sx = new WeakMap, Dx = new WeakMap, ox = new WeakMap, ix = new WeakMap, Xx = new WeakMap, Ix = new WeakMap, jx = new WeakMap, Nx = new WeakMap, Ax = new WeakMap, fx = new WeakMap, Tx = new WeakMap, ax = new WeakMap, Px = new WeakMap, zx = new WeakMap, Wx = new WeakMap, Yx = new WeakMap, dx = new WeakMap, Gx = new WeakMap, bx = new WeakMap, Mx = new WeakMap, Qx = new WeakMap, mx = new WeakMap, nx = new WeakMap, lx = new WeakMap, ex = new WeakMap, px = new WeakMap, Ex = new WeakMap, Rx = new WeakMap, Ux = new WeakMap, qx = new WeakMap, Lx = new WeakMap, Vx = new WeakMap, Bx = new WeakMap, Zx = new WeakMap, gx = new WeakMap, Cx = new WeakMap, kx = new WeakMap, yx = new WeakMap, vx = new WeakMap, xH = new WeakMap, HH = new WeakMap, OH = new WeakMap, rH = new WeakMap, KH = new WeakMap, hH = new WeakMap, cH = new WeakMap, JH = new WeakMap, tH = new WeakMap, SH = new WeakMap, DH = new WeakMap, oH = new WeakMap, iH = new WeakMap, XH = new WeakMap, IH = new WeakMap, jH = new WeakMap, NH = new WeakMap, AH = new WeakMap, fH = new WeakMap, TH = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(EO[Symbol.metadata] ?? null) : void 0;
        aH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], PH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], YH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], FH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], uH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], dH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], GH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], bH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], MH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], QH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], mH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], sH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], nH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], lH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], eH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], pH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], EH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], RH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], UH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], qH = [(0, ux.p)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], LH = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], VH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], wH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], BH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], ZH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], gH = [(0, ux.D)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty", null)], CH = [(0, ux.p)("ambient"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], kH = [(0, ux.p)("albedo"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], yH = [(0, ux.L)("baseWeight"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], vH = [(0, ux.L)("baseDiffuseRoughness"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], xO = [(0, ux.p)("reflectivity"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], HO = [(0, ux.p)("reflection"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], OO = [(0, ux.p)("emissive"), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], rO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], KO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], hO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], cO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], JO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], tO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], SO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], DO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], oO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], iO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], XO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], IO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], jO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], NO = [(0, ux.L)()], AO = [(0, ux.L)()], fO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], TO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], aO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], PO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], zO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], WO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsLightsDirty")], YO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], FO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsLightsDirty")], uO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], dO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], GO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], bO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], MO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], QO = [(0, ux.g)("_markAllSubMeshesAsTexturesDirty")], mO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], sO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], nO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], lO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsTexturesDirty")], eO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], pO = [(0, ux.L)(), (0, ux.g)("_markAllSubMeshesAsMiscDirty")], (0, Fx.h)(xx, null, aH, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "directIntensity" in xx,
            get: xx => xx.directIntensity,
            set: (xx, Hx) => {
              xx.directIntensity = Hx
            }
          },
          metadata: Hx
        }, UO, qO), (0, Fx.h)(xx, null, PH, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveIntensity" in xx,
            get: xx => xx.emissiveIntensity,
            set: (xx, Hx) => {
              xx.emissiveIntensity = Hx
            }
          },
          metadata: Hx
        }, LO, VO), (0, Fx.h)(xx, null, YH, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "environmentIntensity" in xx,
            get: xx => xx.environmentIntensity,
            set: (xx, Hx) => {
              xx.environmentIntensity = Hx
            }
          },
          metadata: Hx
        }, wO, BO), (0, Fx.h)(xx, null, FH, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "specularIntensity" in xx,
            get: xx => xx.specularIntensity,
            set: (xx, Hx) => {
              xx.specularIntensity = Hx
            }
          },
          metadata: Hx
        }, ZO, gO), (0, Fx.h)(xx, null, uH, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableBumpMap" in xx,
            get: xx => xx.disableBumpMap,
            set: (xx, Hx) => {
              xx.disableBumpMap = Hx
            }
          },
          metadata: Hx
        }, CO, kO), (0, Fx.h)(xx, null, dH, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoTexture" in xx,
            get: xx => xx.albedoTexture,
            set: (xx, Hx) => {
              xx.albedoTexture = Hx
            }
          },
          metadata: Hx
        }, yO, vO), (0, Fx.h)(xx, null, GH, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseWeightTexture" in xx,
            get: xx => xx.baseWeightTexture,
            set: (xx, Hx) => {
              xx.baseWeightTexture = Hx
            }
          },
          metadata: Hx
        }, xr, Hr), (0, Fx.h)(xx, null, bH, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseRoughnessTexture" in xx,
            get: xx => xx.baseDiffuseRoughnessTexture,
            set: (xx, Hx) => {
              xx.baseDiffuseRoughnessTexture = Hx
            }
          },
          metadata: Hx
        }, Or, rr), (0, Fx.h)(xx, null, MH, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTexture" in xx,
            get: xx => xx.ambientTexture,
            set: (xx, Hx) => {
              xx.ambientTexture = Hx
            }
          },
          metadata: Hx
        }, Kr, hr), (0, Fx.h)(xx, null, QH, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTextureStrength" in xx,
            get: xx => xx.ambientTextureStrength,
            set: (xx, Hx) => {
              xx.ambientTextureStrength = Hx
            }
          },
          metadata: Hx
        }, cr, Jr), (0, Fx.h)(xx, null, mH, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTextureImpactOnAnalyticalLights" in xx,
            get: xx => xx.ambientTextureImpactOnAnalyticalLights,
            set: (xx, Hx) => {
              xx.ambientTextureImpactOnAnalyticalLights = Hx
            }
          },
          metadata: Hx
        }, tr, Sr), (0, Fx.h)(xx, null, sH, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "opacityTexture" in xx,
            get: xx => xx.opacityTexture,
            set: (xx, Hx) => {
              xx.opacityTexture = Hx
            }
          },
          metadata: Hx
        }, Dr, or), (0, Fx.h)(xx, null, nH, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectionTexture" in xx,
            get: xx => xx.reflectionTexture,
            set: (xx, Hx) => {
              xx.reflectionTexture = Hx
            }
          },
          metadata: Hx
        }, ir, Xr), (0, Fx.h)(xx, null, lH, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveTexture" in xx,
            get: xx => xx.emissiveTexture,
            set: (xx, Hx) => {
              xx.emissiveTexture = Hx
            }
          },
          metadata: Hx
        }, Ir, jr), (0, Fx.h)(xx, null, eH, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectivityTexture" in xx,
            get: xx => xx.reflectivityTexture,
            set: (xx, Hx) => {
              xx.reflectivityTexture = Hx
            }
          },
          metadata: Hx
        }, Nr, Ar), (0, Fx.h)(xx, null, pH, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicTexture" in xx,
            get: xx => xx.metallicTexture,
            set: (xx, Hx) => {
              xx.metallicTexture = Hx
            }
          },
          metadata: Hx
        }, fr, Tr), (0, Fx.h)(xx, null, EH, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallic" in xx,
            get: xx => xx.metallic,
            set: (xx, Hx) => {
              xx.metallic = Hx
            }
          },
          metadata: Hx
        }, ar, Pr), (0, Fx.h)(xx, null, RH, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, Hx) => {
              xx.roughness = Hx
            }
          },
          metadata: Hx
        }, zr, Wr), (0, Fx.h)(xx, null, UH, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicF0Factor" in xx,
            get: xx => xx.metallicF0Factor,
            set: (xx, Hx) => {
              xx.metallicF0Factor = Hx
            }
          },
          metadata: Hx
        }, Yr, Fr), (0, Fx.h)(xx, null, qH, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicReflectanceColor" in xx,
            get: xx => xx.metallicReflectanceColor,
            set: (xx, Hx) => {
              xx.metallicReflectanceColor = Hx
            }
          },
          metadata: Hx
        }, ur, dr), (0, Fx.h)(xx, null, LH, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useOnlyMetallicFromMetallicReflectanceTexture" in xx,
            get: xx => xx.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (xx, Hx) => {
              xx.useOnlyMetallicFromMetallicReflectanceTexture = Hx
            }
          },
          metadata: Hx
        }, Gr, br), (0, Fx.h)(xx, null, VH, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicReflectanceTexture" in xx,
            get: xx => xx.metallicReflectanceTexture,
            set: (xx, Hx) => {
              xx.metallicReflectanceTexture = Hx
            }
          },
          metadata: Hx
        }, Mr, Qr), (0, Fx.h)(xx, null, wH, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectanceTexture" in xx,
            get: xx => xx.reflectanceTexture,
            set: (xx, Hx) => {
              xx.reflectanceTexture = Hx
            }
          },
          metadata: Hx
        }, mr, sr), (0, Fx.h)(xx, null, BH, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "microSurfaceTexture" in xx,
            get: xx => xx.microSurfaceTexture,
            set: (xx, Hx) => {
              xx.microSurfaceTexture = Hx
            }
          },
          metadata: Hx
        }, nr, lr), (0, Fx.h)(xx, null, ZH, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpTexture" in xx,
            get: xx => xx.bumpTexture,
            set: (xx, Hx) => {
              xx.bumpTexture = Hx
            }
          },
          metadata: Hx
        }, er, pr), (0, Fx.h)(xx, null, gH, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "lightmapTexture" in xx,
            get: xx => xx.lightmapTexture,
            set: (xx, Hx) => {
              xx.lightmapTexture = Hx
            }
          },
          metadata: Hx
        }, Er, Rr), (0, Fx.h)(xx, null, CH, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientColor" in xx,
            get: xx => xx.ambientColor,
            set: (xx, Hx) => {
              xx.ambientColor = Hx
            }
          },
          metadata: Hx
        }, Ur, qr), (0, Fx.h)(xx, null, kH, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoColor" in xx,
            get: xx => xx.albedoColor,
            set: (xx, Hx) => {
              xx.albedoColor = Hx
            }
          },
          metadata: Hx
        }, Lr, Vr), (0, Fx.h)(xx, null, yH, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseWeight" in xx,
            get: xx => xx.baseWeight,
            set: (xx, Hx) => {
              xx.baseWeight = Hx
            }
          },
          metadata: Hx
        }, wr, Br), (0, Fx.h)(xx, null, vH, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseRoughness" in xx,
            get: xx => xx.baseDiffuseRoughness,
            set: (xx, Hx) => {
              xx.baseDiffuseRoughness = Hx
            }
          },
          metadata: Hx
        }, Zr, gr), (0, Fx.h)(xx, null, xO, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectivityColor" in xx,
            get: xx => xx.reflectivityColor,
            set: (xx, Hx) => {
              xx.reflectivityColor = Hx
            }
          },
          metadata: Hx
        }, Cr, kr), (0, Fx.h)(xx, null, HO, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectionColor" in xx,
            get: xx => xx.reflectionColor,
            set: (xx, Hx) => {
              xx.reflectionColor = Hx
            }
          },
          metadata: Hx
        }, yr, vr), (0, Fx.h)(xx, null, OO, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveColor" in xx,
            get: xx => xx.emissiveColor,
            set: (xx, Hx) => {
              xx.emissiveColor = Hx
            }
          },
          metadata: Hx
        }, xK, HK), (0, Fx.h)(xx, null, rO, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: xx => "microSurface" in xx,
            get: xx => xx.microSurface,
            set: (xx, Hx) => {
              xx.microSurface = Hx
            }
          },
          metadata: Hx
        }, OK, rK), (0, Fx.h)(xx, null, KO, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLightmapAsShadowmap" in xx,
            get: xx => xx.useLightmapAsShadowmap,
            set: (xx, Hx) => {
              xx.useLightmapAsShadowmap = Hx
            }
          },
          metadata: Hx
        }, KK, hK), (0, Fx.h)(xx, null, hO, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlphaFromAlbedoTexture" in xx,
            get: xx => xx.useAlphaFromAlbedoTexture,
            set: (xx, Hx) => {
              xx.useAlphaFromAlbedoTexture = Hx
            }
          },
          metadata: Hx
        }, cK, JK), (0, Fx.h)(xx, null, cO, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceAlphaTest" in xx,
            get: xx => xx.forceAlphaTest,
            set: (xx, Hx) => {
              xx.forceAlphaTest = Hx
            }
          },
          metadata: Hx
        }, tK, SK), (0, Fx.h)(xx, null, JO, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: xx => "alphaCutOff" in xx,
            get: xx => xx.alphaCutOff,
            set: (xx, Hx) => {
              xx.alphaCutOff = Hx
            }
          },
          metadata: Hx
        }, DK, oK), (0, Fx.h)(xx, null, tO, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSpecularOverAlpha" in xx,
            get: xx => xx.useSpecularOverAlpha,
            set: (xx, Hx) => {
              xx.useSpecularOverAlpha = Hx
            }
          },
          metadata: Hx
        }, iK, XK), (0, Fx.h)(xx, null, SO, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMicroSurfaceFromReflectivityMapAlpha" in xx,
            get: xx => xx.useMicroSurfaceFromReflectivityMapAlpha,
            set: (xx, Hx) => {
              xx.useMicroSurfaceFromReflectivityMapAlpha = Hx
            }
          },
          metadata: Hx
        }, IK, jK), (0, Fx.h)(xx, null, DO, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMetallicTextureAlpha" in xx,
            get: xx => xx.useRoughnessFromMetallicTextureAlpha,
            set: (xx, Hx) => {
              xx.useRoughnessFromMetallicTextureAlpha = Hx
            }
          },
          metadata: Hx
        }, NK, AK), (0, Fx.h)(xx, null, oO, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMetallicTextureGreen" in xx,
            get: xx => xx.useRoughnessFromMetallicTextureGreen,
            set: (xx, Hx) => {
              xx.useRoughnessFromMetallicTextureGreen = Hx
            }
          },
          metadata: Hx
        }, fK, TK), (0, Fx.h)(xx, null, iO, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMetallnessFromMetallicTextureBlue" in xx,
            get: xx => xx.useMetallnessFromMetallicTextureBlue,
            set: (xx, Hx) => {
              xx.useMetallnessFromMetallicTextureBlue = Hx
            }
          },
          metadata: Hx
        }, aK, PK), (0, Fx.h)(xx, null, XO, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAmbientOcclusionFromMetallicTextureRed" in xx,
            get: xx => xx.useAmbientOcclusionFromMetallicTextureRed,
            set: (xx, Hx) => {
              xx.useAmbientOcclusionFromMetallicTextureRed = Hx
            }
          },
          metadata: Hx
        }, zK, WK), (0, Fx.h)(xx, null, IO, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAmbientInGrayScale" in xx,
            get: xx => xx.useAmbientInGrayScale,
            set: (xx, Hx) => {
              xx.useAmbientInGrayScale = Hx
            }
          },
          metadata: Hx
        }, YK, FK), (0, Fx.h)(xx, null, jO, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAutoMicroSurfaceFromReflectivityMap" in xx,
            get: xx => xx.useAutoMicroSurfaceFromReflectivityMap,
            set: (xx, Hx) => {
              xx.useAutoMicroSurfaceFromReflectivityMap = Hx
            }
          },
          metadata: Hx
        }, uK, dK), (0, Fx.h)(xx, null, NO, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: xx => "usePhysicalLightFalloff" in xx,
            get: xx => xx.usePhysicalLightFalloff
          },
          metadata: Hx
        }, null, RO), (0, Fx.h)(xx, null, AO, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: xx => "useGLTFLightFalloff" in xx,
            get: xx => xx.useGLTFLightFalloff
          },
          metadata: Hx
        }, null, RO), (0, Fx.h)(xx, null, fO, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRadianceOverAlpha" in xx,
            get: xx => xx.useRadianceOverAlpha,
            set: (xx, Hx) => {
              xx.useRadianceOverAlpha = Hx
            }
          },
          metadata: Hx
        }, GK, bK), (0, Fx.h)(xx, null, TO, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useObjectSpaceNormalMap" in xx,
            get: xx => xx.useObjectSpaceNormalMap,
            set: (xx, Hx) => {
              xx.useObjectSpaceNormalMap = Hx
            }
          },
          metadata: Hx
        }, MK, QK), (0, Fx.h)(xx, null, aO, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: xx => "useParallax" in xx,
            get: xx => xx.useParallax,
            set: (xx, Hx) => {
              xx.useParallax = Hx
            }
          },
          metadata: Hx
        }, mK, sK), (0, Fx.h)(xx, null, PO, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useParallaxOcclusion" in xx,
            get: xx => xx.useParallaxOcclusion,
            set: (xx, Hx) => {
              xx.useParallaxOcclusion = Hx
            }
          },
          metadata: Hx
        }, nK, lK), (0, Fx.h)(xx, null, zO, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: xx => "parallaxScaleBias" in xx,
            get: xx => xx.parallaxScaleBias,
            set: (xx, Hx) => {
              xx.parallaxScaleBias = Hx
            }
          },
          metadata: Hx
        }, eK, pK), (0, Fx.h)(xx, null, WO, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableLighting" in xx,
            get: xx => xx.disableLighting,
            set: (xx, Hx) => {
              xx.disableLighting = Hx
            }
          },
          metadata: Hx
        }, EK, RK), (0, Fx.h)(xx, null, YO, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceIrradianceInFragment" in xx,
            get: xx => xx.forceIrradianceInFragment,
            set: (xx, Hx) => {
              xx.forceIrradianceInFragment = Hx
            }
          },
          metadata: Hx
        }, UK, qK), (0, Fx.h)(xx, null, FO, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: xx => "maxSimultaneousLights" in xx,
            get: xx => xx.maxSimultaneousLights,
            set: (xx, Hx) => {
              xx.maxSimultaneousLights = Hx
            }
          },
          metadata: Hx
        }, LK, VK), (0, Fx.h)(xx, null, uO, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertNormalMapX" in xx,
            get: xx => xx.invertNormalMapX,
            set: (xx, Hx) => {
              xx.invertNormalMapX = Hx
            }
          },
          metadata: Hx
        }, wK, BK), (0, Fx.h)(xx, null, dO, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertNormalMapY" in xx,
            get: xx => xx.invertNormalMapY,
            set: (xx, Hx) => {
              xx.invertNormalMapY = Hx
            }
          },
          metadata: Hx
        }, ZK, gK), (0, Fx.h)(xx, null, GO, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: xx => "twoSidedLighting" in xx,
            get: xx => xx.twoSidedLighting,
            set: (xx, Hx) => {
              xx.twoSidedLighting = Hx
            }
          },
          metadata: Hx
        }, CK, kK), (0, Fx.h)(xx, null, bO, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlphaFresnel" in xx,
            get: xx => xx.useAlphaFresnel,
            set: (xx, Hx) => {
              xx.useAlphaFresnel = Hx
            }
          },
          metadata: Hx
        }, yK, vK), (0, Fx.h)(xx, null, MO, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLinearAlphaFresnel" in xx,
            get: xx => xx.useLinearAlphaFresnel,
            set: (xx, Hx) => {
              xx.useLinearAlphaFresnel = Hx
            }
          },
          metadata: Hx
        }, xh, Hh), (0, Fx.h)(xx, null, QO, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "environmentBRDFTexture" in xx,
            get: xx => xx.environmentBRDFTexture,
            set: (xx, Hx) => {
              xx.environmentBRDFTexture = Hx
            }
          },
          metadata: Hx
        }, Oh, rh), (0, Fx.h)(xx, null, mO, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceNormalForward" in xx,
            get: xx => xx.forceNormalForward,
            set: (xx, Hx) => {
              xx.forceNormalForward = Hx
            }
          },
          metadata: Hx
        }, Kh, hh), (0, Fx.h)(xx, null, sO, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: xx => "enableSpecularAntiAliasing" in xx,
            get: xx => xx.enableSpecularAntiAliasing,
            set: (xx, Hx) => {
              xx.enableSpecularAntiAliasing = Hx
            }
          },
          metadata: Hx
        }, ch, Jh), (0, Fx.h)(xx, null, nO, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useHorizonOcclusion" in xx,
            get: xx => xx.useHorizonOcclusion,
            set: (xx, Hx) => {
              xx.useHorizonOcclusion = Hx
            }
          },
          metadata: Hx
        }, th, Sh), (0, Fx.h)(xx, null, lO, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRadianceOcclusion" in xx,
            get: xx => xx.useRadianceOcclusion,
            set: (xx, Hx) => {
              xx.useRadianceOcclusion = Hx
            }
          },
          metadata: Hx
        }, Dh, oh), (0, Fx.h)(xx, null, eO, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: xx => "unlit" in xx,
            get: xx => xx.unlit,
            set: (xx, Hx) => {
              xx.unlit = Hx
            }
          },
          metadata: Hx
        }, ih, Xh), (0, Fx.h)(xx, null, pO, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "applyDecalMapAfterDetailMap" in xx,
            get: xx => xx.applyDecalMapAfterDetailMap,
            set: (xx, Hx) => {
              xx.applyDecalMapAfterDetailMap = Hx
            }
          },
          metadata: Hx
        }, Ih, jh), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx.PBRMATERIAL_OPAQUE = zH.PBRMATERIAL_OPAQUE, xx.PBRMATERIAL_ALPHATEST = zH.PBRMATERIAL_ALPHATEST, xx.PBRMATERIAL_ALPHABLEND = zH.PBRMATERIAL_ALPHABLEND, xx.PBRMATERIAL_ALPHATESTANDBLEND = zH.PBRMATERIAL_ALPHATESTANDBLEND, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = zH.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, xx
    })();
    const lK = "KHR_materials_diffuse_transmission";

    function eK(xx, Hx) {
      const Ox = Hx.subSurface;
      let rx = null;
      return Ox.translucencyIntensityTexture ? rx = Ox.translucencyIntensityTexture : Ox.thicknessTexture && Ox.useMaskFromThicknessTexture && (rx = Ox.thicknessTexture), rx && !Ox.useGltfStyleTextures ? (dx.d.Warn(`${xx}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Hx.name}`, 1), null) : rx
    }
    class pK {
      constructor(xx) {
        this.name = lK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
          const Hx = eK(xx, Ox);
          return Hx && rx.push(Hx), Ox.subSurface.translucencyColorTexture && rx.push(Ox.subSurface.translucencyColorTexture), rx
        }
        return rx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const Hx = xx.subSurface;
        return !!Hx.isTranslucencyEnabled && (!xx.unlit && !Hx.useAlbedoToTintTranslucency && Hx.useGltfStyleTextures && 1 === Hx.volumeIndexOfRefraction && 0 === Hx.minimumThickness && 0 === Hx.maximumThickness)
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((rx => {
          if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            const rx = Ox.subSurface,
              Kx = eK(xx, Ox),
              hx = 0 == rx.translucencyIntensity ? void 0 : rx.translucencyIntensity,
              cx = this._exporter._materialExporter.getTextureInfo(Kx) ?? void 0,
              Jx = !rx.translucencyColor || rx.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : rx.translucencyColor.Jhx(),
              tx = this._exporter._materialExporter.getTextureInfo(rx.translucencyColorTexture) ?? void 0,
              Sx = {
                diffuseTransmissionFactor: hx,
                diffuseTransmissionTexture: cx,
                diffuseTransmissionColorFactor: Jx,
                diffuseTransmissionColorTexture: tx
              };
            (cx || tx) && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions = Hx.extensions || {}, Hx.extensions[lK] = Sx
          }
          rx(Hx)
        }))
      }
    }
    let EK = !1;

    function RK() {
      EK || (EK = !0, sr.RegisterExtension(lK, (xx => new pK(xx))))
    }
    RK();
    const UK = "KHR_materials_dispersion";
    class qK {
      constructor() {
        this.name = UK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const Hx = xx.subSurface;
        return !(!Hx.isRefractionEnabled && !Hx.isDispersionEnabled)
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            const xx = {
              dispersion: Ox.subSurface.dispersion
            };
            Hx.extensions = Hx.extensions || {}, Hx.extensions[UK] = xx
          }
          xx(Hx)
        }))
      }
    }
    let LK = !1;

    function VK() {
      LK || (LK = !0, sr.RegisterExtension(UK, (() => new qK)))
    }
    VK();
    const wK = "KHR_materials_emissive_strength";
    class BK {
      constructor() {
        this.name = wK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(xx, Hx, Ox) {
        return await new Promise((xx => {
          if (!(Ox instanceof nK)) return xx(Hx);
          const rx = Ox.emissiveColor.scale(Ox.emissiveIntensity),
            Kx = Math.max(...rx.Jhx());
          if (Kx > 1) {
            Hx.emissiveFactor = rx.scale(1 / Kx).Jhx(), this._wasUsed = !0;
            const xx = {
              emissiveStrength: Kx
            };
            Hx.extensions || (Hx.extensions = {}), Hx.extensions[wK] = xx
          } else Hx.emissiveFactor = rx.Jhx();
          return xx(Hx)
        }))
      }
    }
    let ZK = !1;

    function gK() {
      ZK || (ZK = !0, sr.RegisterExtension(wK, (() => new BK)))
    }
    gK();
    const CK = "KHR_materials_ior";
    class kK {
      constructor() {
        this.name = CK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(xx) {
        return !xx.unlit && (xx instanceof yH ? 1.5 != xx.specularIor : xx instanceof nK && (void 0 != xx.indexOfRefraction && 1.5 != xx.indexOfRefraction))
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            const xx = {
              ior: Ox.indexOfRefraction
            };
            Hx.extensions = Hx.extensions || {}, Hx.extensions[CK] = xx
          } else if (Ox instanceof yH && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            const xx = {
              ior: Ox.specularIor
            };
            Hx.extensions = Hx.extensions || {}, Hx.extensions[CK] = xx
          }
          xx(Hx)
        }))
      }
    }
    let yK = !1;

    function vK() {
      yK || (yK = !0, sr.RegisterExtension(CK, (() => new kK)))
    }
    vK();
    const xh = "KHR_materials_iridescence";
    class Hh {
      constructor(xx) {
        this.name = xh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof zH) {
          if (Ox.iridescence.isEnabled) return Ox.iridescence.texture && rx.push(Ox.iridescence.texture), Ox.iridescence.thicknessTexture && Ox.iridescence.thicknessTexture !== Ox.iridescence.texture && rx.push(Ox.iridescence.thicknessTexture), rx
        } else if (Ox instanceof yH && Ox.thinFilmWeight > 0) return Ox.thinFilmWeightTexture && rx.push(Ox.thinFilmWeightTexture), Ox.thinFilmThicknessTexture && Ox.thinFilmThicknessTexture !== Ox.thinFilmWeightTexture && rx.push(Ox.thinFilmThicknessTexture), rx;
        return []
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof zH) {
            if (!Ox.iridescence.isEnabled) return void xx(Hx);
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const rx = this._exporter._materialExporter.getTextureInfo(Ox.iridescence.texture),
              Kx = this._exporter._materialExporter.getTextureInfo(Ox.iridescence.thicknessTexture),
              hx = {
                iridescenceFactor: Ox.iridescence.intensity,
                iridescenceIor: Ox.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: Ox.iridescence.minimumThickness,
                iridescenceThicknessMaximum: Ox.iridescence.maximumThickness,
                iridescenceTexture: rx ?? void 0,
                iridescenceThicknessTexture: Kx ?? void 0
              };
            null === hx.iridescenceTexture && null === hx.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[xh] = hx
          } else if (Ox instanceof yH) {
            if (Ox.thinFilmWeight <= 0) return void xx(Hx);
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const rx = this._exporter._materialExporter.getTextureInfo(Ox.thinFilmWeightTexture),
              Kx = this._exporter._materialExporter.getTextureInfo(Ox.thinFilmThicknessTexture),
              hx = {
                iridescenceFactor: Ox.thinFilmWeight,
                iridescenceIor: Ox.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * Ox.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * Ox.thinFilmThickness,
                iridescenceTexture: rx ?? void 0,
                iridescenceThicknessTexture: Kx ?? void 0
              };
            null === hx.iridescenceTexture && null === hx.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[xh] = hx
          }
          xx(Hx)
        }))
      }
    }
    let Oh = !1;

    function rh() {
      Oh || (Oh = !0, sr.RegisterExtension(xh, (xx => new Hh(xx))))
    }
    rh();
    const Kh = "KHR_materials_sheen";
    class hh {
      constructor(xx) {
        this.name = Kh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        return Ox instanceof nK && Ox.sheen.isEnabled && Ox.sheen.texture ? [Ox.sheen.texture] : []
      }
      async postExportMaterialAsync(xx, Hx, Ox) {
        return await new Promise((xx => {
          if (Ox instanceof nK) {
            if (!Ox.sheen.isEnabled) return void xx(Hx);
            this._wasUsed = !0, null == Hx.extensions && (Hx.extensions = {});
            const rx = {
              sheenColorFactor: Ox.sheen.color.Jhx(),
              sheenRoughnessFactor: Ox.sheen.roughness ?? 0
            };
            null === rx.sheenColorTexture && null === rx.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Ox.sheen.texture && (rx.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(Ox.sheen.texture) ?? void 0), Ox.sheen.textureRoughness && !Ox.sheen.useRoughnessFromMainTexture ? rx.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ox.sheen.textureRoughness) ?? void 0 : Ox.sheen.texture && Ox.sheen.useRoughnessFromMainTexture && (rx.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ox.sheen.texture) ?? void 0), Hx.extensions[Kh] = rx
          }
          xx(Hx)
        }))
      }
    }
    let ch = !1;

    function Jh() {
      ch || (ch = !0, sr.RegisterExtension(Kh, (xx => new hh(xx))))
    }
    Jh();
    const th = "KHR_materials_fuzz";

    function Sh(xx, Hx) {
      const Ox = new bx.c(Hx.name, Hx.qL());
      return Ox._texture = xx, Ox.coordinatesIndex = Hx.coordinatesIndex, Hx instanceof bx.c && (Ox.uOffset = Hx.uOffset, Ox.vOffset = Hx.vOffset, Ox.uScale = Hx.uScale, Ox.vScale = Hx.vScale, Ox.wAng = Hx.wAng), Ox.wrapU = Hx.wrapU, Ox.wrapV = Hx.wrapV, Ox
    }
    class Dh {
      constructor(xx) {
        this.name = th, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
      }
      dispose() {
        for (const xx of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[xx].dispose()
        }
        this._mergedTexturesMap = {};
        for (const xx of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[xx].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        if (Ox instanceof yH) {
          const xx = [];
          if (Ox.fuzzWeight > 0) {
            Ox.fuzzWeightTexture && xx.push(Ox.fuzzWeightTexture);
            let Hx = !1;
            if (Ox.fuzzRoughnessTexture && (Ox._useFuzzRoughnessFromTextureAlpha ? xx.push(Ox.fuzzRoughnessTexture) : Hx = !0), Ox.fuzzColorTexture && !Hx && xx.push(Ox.fuzzColorTexture), Hx) {
              const Hx = function(xx) {
                const Hx = xx.fuzzColorTexture,
                  Ox = Hx && Hx.getInternalTexture() ? Hx.getInternalTexture().uniqueId : "NoFuzzColor",
                  rx = xx.fuzzRoughnessTexture;
                return `FuzzColor_${Ox}_FuzzRoughness_${rx&&rx.getInternalTexture()?rx.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(Ox);
              if (!this._cachedInternalTexturesMap[Hx]) {
                const xx = await async function(xx) {
                  const Hx = xx.qL(),
                    Ox = xx.fuzzColorTexture,
                    rx = xx.fuzzRoughnessTexture;
                  return Ox || rx ? (await cO("FuzzTexture", SO(Ox ? JO(Ox, 0) : tO(1), Ox ? JO(Ox, 1) : tO(1), Ox ? JO(Ox, 2) : tO(1), rx ? JO(rx, xx._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : tO(1)), Hx)).getInternalTexture() : null
                }(Ox);
                xx && (this._cachedInternalTexturesMap[Hx] = xx)
              }
              this._cachedInternalTexturesMap[Hx] && (Ox.fuzzColorTexture && (this._mergedTexturesMap[Ox.fuzzColorTexture.uniqueId] = Sh(this._cachedInternalTexturesMap[Hx], Ox.fuzzColorTexture), xx.push(this._mergedTexturesMap[Ox.fuzzColorTexture.uniqueId])), Ox.fuzzRoughnessTexture && (this._mergedTexturesMap[Ox.fuzzRoughnessTexture.uniqueId] = Sh(this._cachedInternalTexturesMap[Hx], Ox.fuzzRoughnessTexture), xx.push(this._mergedTexturesMap[Ox.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return xx
        }
        return []
      }
      async postExportMaterialAsync(xx, Hx, Ox) {
        return await new Promise((xx => {
          if (Ox instanceof yH) {
            if (0 == Ox.fuzzWeight) return void xx(Hx);
            this._wasUsed = !0, null == Hx.extensions && (Hx.extensions = {});
            const rx = {
              fuzzFactor: Ox.fuzzWeight,
              fuzzColorFactor: Ox.fuzzColor.Jhx(),
              fuzzRoughnessFactor: Ox.fuzzRoughness
            };
            let Kx, hx;
            Ox.fuzzWeightTexture && (rx.fuzzTexture = this._exporter._materialExporter.getTextureInfo(Ox.fuzzWeightTexture) ?? void 0), Ox.fuzzColorTexture && (Kx = this._mergedTexturesMap[Ox.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[Ox.fuzzColorTexture.uniqueId] : Ox.fuzzColorTexture, rx.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Kx) ?? void 0), Ox.fuzzRoughnessTexture && (hx = this._mergedTexturesMap[Ox.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Ox.fuzzRoughnessTexture.uniqueId] : Ox.fuzzRoughnessTexture, rx.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(hx) ?? void 0), null === rx.fuzzColorTexture && null === rx.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[th] = rx
          }
          xx(Hx)
        }))
      }
    }
    let oh = !1;

    function ih() {
      oh || (oh = !0, sr.RegisterExtension(th, (xx => new Dh(xx))))
    }
    ih();
    const Xh = "KHR_materials_specular";
    class Ih {
      constructor(xx) {
        this.name = Xh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        return Ox instanceof nK && this._isExtensionEnabled(Ox) ? (Ox.metallicReflectanceTexture && rx.push(Ox.metallicReflectanceTexture), Ox.reflectanceTexture && rx.push(Ox.reflectanceTexture), rx) : rx
      }
      _isExtensionEnabled(xx) {
        return !xx.unlit && (void 0 != xx.metallicF0Factor && 1 != xx.metallicF0Factor || void 0 != xx.metallicReflectanceColor && !xx.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(xx))
      }
      _hasTexturesExtension(xx) {
        return null != xx.metallicReflectanceTexture || null != xx.reflectanceTexture
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          var rx;
          if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
            const xx = this._exporter._materialExporter.getTextureInfo(Ox.metallicReflectanceTexture) ?? void 0,
              rx = this._exporter._materialExporter.getTextureInfo(Ox.reflectanceTexture) ?? void 0,
              Kx = {
                specularFactor: 1 == Ox.metallicF0Factor ? void 0 : Ox.metallicF0Factor,
                specularTexture: xx,
                specularColorFactor: Ox.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : Ox.metallicReflectanceColor.Jhx(),
                specularColorTexture: rx
              };
            this._hasTexturesExtension(Ox) && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[Xh] = Kx
          } else if (Ox instanceof yH) {
            Hx.extensions = Hx.extensions || {};
            const Kx = this._exporter._materialExporter.getTextureInfo(Ox.specularWeightTexture) ?? void 0,
              hx = this._exporter._materialExporter.getTextureInfo(Ox.specularColorTexture) ?? void 0,
              cx = 1 == Ox.specularWeight ? void 0 : Ox.specularWeight,
              Jx = Ox.specularColor.equalsFloats(1, 1, 1) ? void 0 : Ox.specularColor.Jhx();
            if (!hx && !Kx && void 0 === cx && void 0 === Jx) return xx(Hx);
            this._wasUsed = !0;
            const tx = {
                specularEdgeColorEnabled: !0
              },
              Sx = {
                specularFactor: cx,
                specularTexture: Kx,
                specularColorFactor: Jx,
                specularColorTexture: hx,
                extensions: {}
              };
            Sx.extensions.EXT_materials_specular_edge_color = tx, (rx = this._exporter._glTF).extensionsUsed || (rx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Kx || hx) && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[Xh] = Sx
          }
          xx(Hx)
        }))
      }
    }
    let jh = !1;

    function Nh() {
      jh || (jh = !0, sr.RegisterExtension(Xh, (xx => new Ih(xx))))
    }
    Nh();
    const Ah = "KHR_materials_transmission";
    class fh {
      constructor(xx) {
        this.name = Ah, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof nK) {
          if (this._isExtensionEnabled(Ox)) return Ox.subSurface.refractionIntensityTexture && Ox.subSurface.useGltfStyleTextures && rx.push(Ox.subSurface.refractionIntensityTexture), rx
        } else Ox instanceof yH && (Ox.transmissionWeight > 0 && Ox.transmissionWeightTexture && (rx.push(Ox.transmissionWeightTexture), Ox.transmissionColorTexture && rx.push(Ox.transmissionColorTexture)), Ox.subsurfaceWeight > 0 && Ox.subsurfaceWeightTexture && rx.push(Ox.subsurfaceWeightTexture));
        return rx
      }
      _isExtensionEnabled(xx) {
        if (xx instanceof yH && !xx.unlit) return xx.transmissionWeight > 0 || xx.subsurfaceWeight > 0;
        if (xx instanceof nK && !xx.unlit) {
          const Hx = xx.subSurface;
          return Hx.isRefractionEnabled && void 0 != Hx.refractionIntensity && 0 != Hx.refractionIntensity || null != Hx.refractionIntensityTexture && Hx.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(xx, Hx, Ox) {
        if (!this._isExtensionEnabled(Ox)) return Hx;
        if (Ox instanceof nK) {
          this._wasUsed = !0;
          const rx = Ox.subSurface,
            Kx = {
              transmissionFactor: 0 === rx.refractionIntensity ? void 0 : rx.refractionIntensity
            };
          if (rx.refractionIntensityTexture)
            if (rx.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(Ox);
              const xx = this._exporter._materialExporter.getTextureInfo(rx.refractionIntensityTexture);
              xx && (Kx.transmissionTexture = xx)
            } else dx.d.Warn(`${xx}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Hx.extensions || (Hx.extensions = {}), Hx.extensions[Ah] = Kx
        } else if (Ox instanceof yH) {
          this._wasUsed = !0;
          const xx = {
            transmissionFactor: (1 - Ox.transmissionWeight) * Ox.subsurfaceWeight + Ox.transmissionWeight
          };
          if (Ox.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Ox);
            const Hx = this._exporter._materialExporter.getTextureInfo(Ox.transmissionWeightTexture);
            Hx && (xx.transmissionTexture = Hx)
          } else if (Ox.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Ox);
            const Hx = this._exporter._materialExporter.getTextureInfo(Ox.subsurfaceWeightTexture);
            Hx && (xx.transmissionTexture = Hx)
          }
          if (0 == Ox.transmissionDepth && (!Ox.transmissionColor.equals(wx.e.White()) || Ox.transmissionColorTexture) && Hx.pbrMetallicRoughness && (Hx.pbrMetallicRoughness.baseColorFactor || (Hx.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Hx.pbrMetallicRoughness.baseColorFactor[0] *= Ox.transmissionColor.r, Hx.pbrMetallicRoughness.baseColorFactor[1] *= Ox.transmissionColor.g, Hx.pbrMetallicRoughness.baseColorFactor[2] *= Ox.transmissionColor.b, Ox.transmissionColorTexture && !Hx.pbrMetallicRoughness.baseColorTexture)) {
            const xx = this._exporter._materialExporter.getTextureInfo(Ox.transmissionColorTexture);
            xx && (Hx.pbrMetallicRoughness.baseColorTexture = xx, this._exporter._materialNeedsUVsSet.add(Ox))
          }
          Hx.extensions || (Hx.extensions = {}), Hx.extensions[Ah] = xx
        }
        return Hx
      }
    }
    let Th = !1;

    function ah() {
      Th || (Th = !0, sr.RegisterExtension(Ah, (xx => new fh(xx))))
    }
    ah();
    var Ph = Ox(43026);
    const zh = "KHR_materials_unlit";
    class Wh {
      constructor() {
        this.name = zh, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          let rx = !1;
          Ox instanceof nK ? rx = Ox.unlit : Ox instanceof Ph.e && (rx = Ox.disableLighting), rx && (this._wasUsed = !0, null == Hx.extensions && (Hx.extensions = {}), Hx.extensions[zh] = {}), xx(Hx)
        }))
      }
    }
    let Yh = !1;

    function Fh() {
      Yh || (Yh = !0, sr.RegisterExtension(zh, (() => new Wh)))
    }
    Fh();
    const uh = "KHR_materials_volume";
    class dh {
      constructor(xx) {
        this.name = uh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof nK) {
          if (this._isExtensionEnabled(Ox)) return Ox.subSurface.thicknessTexture && rx.push(Ox.subSurface.thicknessTexture), rx
        } else Ox instanceof yH && (Ox.transmissionWeight > 0 || Ox.subsurfaceWeight > 0) && Ox.geometryThicknessTexture && rx.push(Ox.geometryThicknessTexture);
        return rx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const Hx = xx.subSurface;
        return !(!Hx.isRefractionEnabled && !Hx.isTranslucencyEnabled) && (void 0 != Hx.maximumThickness && 0 != Hx.maximumThickness || void 0 != Hx.tintColorAtDistance && Hx.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Hx.tintColor && Hx.tintColor != wx.e.White() || this._hasTexturesExtension(xx))
      }
      _hasTexturesExtension(xx) {
        return null != xx.subSurface.thicknessTexture
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof nK && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            const xx = Ox.subSurface,
              rx = {
                thicknessFactor: 0 == xx.maximumThickness ? void 0 : xx.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(xx.thicknessTexture) ?? void 0,
                attenuationDistance: xx.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : xx.tintColorAtDistance,
                attenuationColor: xx.tintColor.equalsFloats(1, 1, 1) ? void 0 : xx.tintColor.Jhx()
              };
            this._hasTexturesExtension(Ox) && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions = Hx.extensions || {}, Hx.extensions[uh] = rx
          } else if (Ox instanceof yH) {
            const xx = Ox.transmissionWeight > 0 && !Ox.geometryThinWalled,
              rx = Ox.subsurfaceWeight > 0 && !Ox.geometryThinWalled;
            if (xx || rx) {
              this._wasUsed = !0;
              const Kx = Ox.geometryThickness,
                hx = this._exporter._materialExporter.getTextureInfo(Ox.geometryThicknessTexture) ?? void 0;
              let cx;
              hx && this._exporter._materialNeedsUVsSet.add(Ox);
              const Jx = wx.e.White().Jhx();
              if (xx && Ox.transmissionDepth > 0) {
                const xx = 1 / Ox.transmissionDepth;
                let Hx = new px.n(-Math.log(Ox.transmissionColor.r) * xx, -Math.log(Ox.transmissionColor.g) * xx, -Math.log(Ox.transmissionColor.b) * xx);
                const rx = new px.n(Ox.transmissionScatter.r * xx, Ox.transmissionScatter.g * xx, Ox.transmissionScatter.b * xx),
                  Kx = Hx.subtract(rx),
                  hx = Math.min(Kx.x, Kx.y, Kx.z);
                hx < 0 && (Kx.x = Kx.x - hx, Kx.y = Kx.y - hx, Kx.z = Kx.z - hx), Hx = Kx.add(rx);
                cx = 1 / Math.max(Hx.x, Hx.y, Hx.z), Jx[0] = Math.exp(-Hx.x * cx), Jx[1] = Math.exp(-Hx.y * cx), Jx[2] = Math.exp(-Hx.z * cx)
              } else cx = Number.MAX_VALUE, Jx[0] = 1, Jx[1] = 1, Jx[2] = 1;
              let tx = 1;
              const Sx = wx.e.White().Jhx();
              if (rx) {
                const xx = Ox.subsurfaceRadius,
                  Hx = Ox.subsurfaceRadiusScale,
                  rx = new px.n(Hx.r, Hx.g, Hx.b).multiplyByFloats(xx, xx, xx),
                  Kx = new px.n(1 / Math.max(rx.x, 1e-6), 1 / Math.max(rx.y, 1e-6), 1 / Math.max(rx.z, 1e-6));
                tx = 1 / Math.max(Kx.x, Kx.y, Kx.z), Sx[0] = Math.exp(-Kx.x * tx), Sx[1] = Math.exp(-Kx.y * tx), Sx[2] = Math.exp(-Kx.z * tx)
              }
              const Dx = (1 - Ox.transmissionWeight) * Ox.subsurfaceWeight,
                ox = Dx + Ox.transmissionWeight,
                ix = 1 / Math.max(ox, 1e-6),
                Xx = Ox.transmissionWeight * ix,
                Ix = Dx * ix,
                jx = Jx.map(((xx, Hx) => xx * Xx + Sx[Hx] * Ix)),
                Nx = {
                  thicknessFactor: Kx,
                  thicknessTexture: hx,
                  attenuationDistance: cx * Xx + tx * Ix,
                  attenuationColor: jx
                };
              Hx.extensions = Hx.extensions || {}, Hx.extensions[uh] = Nx
            }
          }
          xx(Hx)
        }))
      }
    }
    let Gh = !1;

    function bh() {
      Gh || (Gh = !0, sr.RegisterExtension(uh, (xx => new dh(xx))))
    }
    bh();
    const Mh = "KHR_materials_volume_scatter";
    class Qh {
      constructor(xx) {
        this.name = Mh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        return Ox instanceof yH && (Ox.transmissionWeight > 0 && Ox.transmissionScatterTexture && rx.push(Ox.transmissionScatterTexture), Ox.subsurfaceWeight > 0 && Ox.subsurfaceColorTexture && rx.push(Ox.subsurfaceColorTexture)), rx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const Hx = xx.transmissionWeight > 0 && !xx.geometryThinWalled && xx.transmissionDepth > 0 && !xx.transmissionScatter.equals(wx.e.Black()),
          Ox = xx.subsurfaceWeight > 0 && !xx.geometryThinWalled;
        return !(!Hx && !Ox)
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          if (Ox instanceof yH && this._isExtensionEnabled(Ox)) {
            this._wasUsed = !0;
            let xx = px.n.Zero(),
              rx = 0;
            if (Ox.transmissionWeight > 0) {
              xx = function(xx) {
                const Hx = new px.n(Math.sqrt(1 - xx.x), Math.sqrt(1 - xx.y), Math.sqrt(1 - xx.z)),
                  Ox = new px.n(1, 1, 1),
                  rx = Ox.subtract(Hx),
                  Kx = Ox.subtract(new px.n(.139, .139, .139).multiplyInPlace(Hx)),
                  hx = Ox.add(new px.n(1.17, 1.17, 1.17).multiplyInPlace(Hx));
                return rx.multiplyInPlace(Kx).divideInPlace(hx)
              }(new px.n(Ox.transmissionScatter.r, Ox.transmissionScatter.g, Ox.transmissionScatter.b)), rx = Ox.transmissionScatterAnisotropy
            }
            const Kx = px.n.Zero();
            let hx = 0;
            Ox.subsurfaceWeight > 0 && (Kx.set(Ox.subsurfaceColor.r, Ox.subsurfaceColor.g, Ox.subsurfaceColor.b), hx = Ox.subsurfaceScatterAnisotropy);
            const cx = (1 - Ox.transmissionWeight) * Ox.subsurfaceWeight,
              Jx = cx + Ox.transmissionWeight,
              tx = 1 / Math.max(Jx, 1e-6),
              Sx = Ox.transmissionWeight * tx,
              Dx = cx * tx,
              ox = {
                multiscatterColorFactor: xx.multiplyByFloats(Sx, Sx, Sx).addInPlace(Kx.multiplyByFloats(Dx, Dx, Dx)).Jhx(),
                scatterAnisotropy: rx * Sx + hx * Dx
              };
            if (Ox.subsurfaceWeight > 0 && Ox.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(Ox);
              const xx = this._exporter._materialExporter.getTextureInfo(Ox.subsurfaceColorTexture);
              xx && (ox.multiscatterColorTexture = xx)
            } else if (Ox.transmissionWeight > 0 && Ox.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(Ox);
              const xx = this._exporter._materialExporter.getTextureInfo(Ox.transmissionScatterTexture);
              xx && (ox.multiscatterColorTexture = xx)
            }
            Hx.extensions = Hx.extensions || {}, Hx.extensions[Mh] = ox
          }
          xx(Hx)
        }))
      }
    }
    let mh = !1;

    function sh() {
      mh || (mh = !0, sr.RegisterExtension(Mh, (xx => new Qh(xx)), 101))
    }
    sh();
    const nh = "KHR_materials_diffuse_roughness";
    class lh {
      constructor(xx) {
        this.name = nh, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, Hx, Ox) {
        const rx = [];
        if (Ox instanceof zH) {
          if (Ox._baseDiffuseRoughness) return Ox._baseDiffuseRoughnessTexture && rx.push(Ox._baseDiffuseRoughnessTexture), rx
        } else if (Ox instanceof yH && Ox.baseDiffuseRoughness) return Ox.baseDiffuseRoughnessTexture && rx.push(Ox.baseDiffuseRoughnessTexture), rx;
        return []
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          let rx = null,
            Kx = null;
          if (Ox instanceof zH ? (rx = Ox._baseDiffuseRoughness, Kx = Ox._baseDiffuseRoughnessTexture) : Ox instanceof yH && (rx = Ox.baseDiffuseRoughness, Kx = Ox.baseDiffuseRoughnessTexture), !rx) return void xx(Hx);
          this._wasUsed = !0, Hx.extensions = Hx.extensions || {};
          const hx = {
            diffuseRoughnessFactor: rx,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Kx) ?? void 0
          };
          null !== hx.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(Ox), Hx.extensions[nh] = hx, xx(Hx)
        }))
      }
    }
    let eh = !1;

    function ph() {
      eh || (eh = !0, sr.RegisterExtension(nh, (xx => new lh(xx))))
    }
    ph();
    const Eh = "KHR_materials_openpbr";
    class Rh {
      constructor() {
        this.name = Eh, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(xx, Hx, Ox) {
        return new Promise((xx => {
          Ox instanceof yH && (this._wasUsed = !0, Hx.extensions = Hx.extensions || {}, Hx.extensions[Eh] = {}), xx(Hx)
        }))
      }
    }
    let Uh = !1;

    function qh() {
      Uh || (Uh = !0, sr.RegisterExtension(Eh, (() => new Rh)))
    }
    qh();
    const Lh = "KHR_texture_transform";
    class Vh {
      constructor() {
        this.name = Lh, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(xx, Hx, Ox) {
        if (Ox.qL() || YH.h.Warn(`${xx}: "scene" is not defined for Babylon texture ${Ox.name}!`), (0 !== Ox.uAng || 0 !== Ox.vAng) && (YH.h.Warn(`${xx}: Texture ${Ox.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== Ox.uRotationCenter || 0 !== Ox.vRotationCenter)) return;
        const rx = {};
        let Kx = !1;
        if (0 === Ox.uOffset && 0 === Ox.vOffset || (rx.offset = [Ox.uOffset, Ox.vOffset], Kx = !0), 1 === Ox.uScale && 1 === Ox.vScale || (rx.scale = [Ox.uScale, Ox.vScale], Kx = !0), 0 !== Ox.wAng) {
          if (0 !== Ox.uRotationCenter || 0 !== Ox.vRotationCenter) {
            if (Ox.homogeneousRotationInUVTransform && Ox.uScale !== Ox.vScale) return void YH.h.Warn(`${xx}: Texture ${Ox.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Lh}.`);
            YH.h.Warn(`${xx}: Texture ${Ox.name} with non-origin rotation center will be exported using an adjusted offset with ${Lh}.`), rx.offset = function(xx) {
              const {
                uOffset: Hx,
                vOffset: Ox,
                uRotationCenter: rx,
                vRotationCenter: Kx,
                uScale: hx,
                vScale: cx,
                wAng: Jx
              } = xx, tx = Math.cos(Jx), Sx = Math.sin(Jx), Dx = rx * hx, ox = Kx * cx;
              return [Hx + (Dx * (1 - tx) + ox * Sx), Ox + (ox * (1 - tx) - Dx * Sx)]
            }(Ox)
          }
          rx.rotation = -Ox.wAng, Kx = !0
        }
        0 !== Ox.coordinatesIndex && (rx.texCoord = Ox.coordinatesIndex, Kx = !0), Kx && (this._wasUsed = !0, Hx.extensions || (Hx.extensions = {}), Hx.extensions[Lh] = rx)
      }
    }
    let wh = !1;

    function Bh() {
      wh || (wh = !0, sr.RegisterExtension(Lh, (() => new Vh)))
    }
    Bh();
    var Zh = Ox(42780);
    const gh = "KHR_texture_basisu";
    class Ch {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = gh, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, Hx) {
        const Ox = this._exporter._textures[Hx.index],
          rx = Ox.source;
        if (void 0 === rx) return;
        const Kx = this._exporter._images[rx];
        "image/ktx2" === (Kx.mimeType || (0, Zh.h)(Kx.uri)) && (Ox.source = void 0, Ox.extensions || (Ox.extensions = {}), Ox.extensions[gh] = {
          source: rx
        }, this._wasUsed = !0)
      }
    }
    let kh = !1;

    function yh() {
      kh || (kh = !0, sr.RegisterExtension(gh, (xx => new Ch(xx))))
    }
    yh();
    const vh = "EXT_texture_webp";
    class xc {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = vh, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, Hx) {
        const Ox = this._exporter._textures[Hx.index],
          rx = Ox.source;
        if (void 0 === rx) return;
        const Kx = this._exporter._images[rx];
        "image/webp" === (Kx.mimeType || (0, Zh.h)(Kx.uri)) && (Ox.source = void 0, Ox.extensions || (Ox.extensions = {}), Ox.extensions[vh] = {
          source: rx
        }, this._wasUsed = !0)
      }
    }
    let Hc = !1;

    function Oc() {
      Hc || (Hc = !0, sr.RegisterExtension(vh, (xx => new xc(xx))))
    }
    Oc();
    const rc = "EXT_texture_avif";
    class Kc {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = rc, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, Hx) {
        const Ox = this._exporter._textures[Hx.index],
          rx = Ox.source;
        if (void 0 === rx) return;
        const Kx = this._exporter._images[rx];
        "image/avif" === (Kx.mimeType || (0, Zh.h)(Kx.uri)) && (Ox.source = void 0, Ox.extensions || (Ox.extensions = {}), Ox.extensions[rc] = {
          source: rx
        }, this._wasUsed = !0)
      }
    }
    let hc = !1;

    function cc() {
      hc || (hc = !0, sr.RegisterExtension(rc, (xx => new Kc(xx))))
    }
    cc();
    class Jc {
      static CreateSTL(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          hx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const Sx = function(xx, Hx, Ox) {
            const Kx = [3 * xx[Ox], 3 * xx[Ox + 1], 3 * xx[Ox + 2]],
              hx = [new rx.hj(Hx[Kx[0]], Hx[Kx[0] + 2], Hx[Kx[0] + 1]), new rx.hj(Hx[Kx[1]], Hx[Kx[1] + 2], Hx[Kx[1] + 1]), new rx.hj(Hx[Kx[2]], Hx[Kx[2] + 2], Hx[Kx[2] + 1])],
              cx = hx[0].subtract(hx[1]),
              Jx = hx[2].subtract(hx[1]);
            return {
              v: hx,
              n: rx.hj.Cross(Jx, cx).normalize()
            }
          },
          ox = function(xx, Hx, Ox, rx) {
            return Hx = ix(xx, Hx, Ox.x, rx), Hx = ix(xx, Hx, Ox.y, rx), ix(xx, Hx, Ox.z, rx)
          },
          ix = function(xx, Hx, Ox, rx) {
            return xx.setFloat32(Hx, Ox, rx), Hx + 4
          },
          Ix = function(xx) {
            if (Jx) {
              let Hx = xx;
              xx instanceof Xx.e && (Hx = xx.mtx);
              const Ox = Hx.getVerticesData(Dx.g.PositionKind, !0, !0);
              if (!Ox) return [];
              const Kx = rx.hj.Zero();
              let hx;
              for (hx = 0; hx < Ox.length; hx += 3) rx.hj.TransformCoordinatesFromFloatsToRef(Ox[hx], Ox[hx + 1], Ox[hx + 2], xx.computeWorldMatrix(!0), Kx).toArray(Ox, hx);
              return Ox
            }
            return xx.getVerticesData(Dx.g.PositionKind) || []
          };
        Jx && (cx = !0);
        let jx = "",
          Nx = 0,
          Ax = 0;
        if (Kx) {
          for (let Ox = 0; Ox < xx.length; Ox++) {
            const Hx = xx[Ox].thx();
            Nx += Hx ? Hx.length / 3 : 0
          }
          const Hx = new ArrayBuffer(84 + 50 * Nx);
          jx = new DataView(Hx), Ax += 80, jx.setUint32(Ax, Nx, hx), Ax += 4
        } else tx || (jx = "solid stlmesh\r\n");
        for (let rx = 0; rx < xx.length; rx++) {
          const Hx = xx[rx];
          !Kx && tx && (jx += "solid " + Hx.name + "\r\n"), !cx && Hx instanceof Sr.e && Hx.bakeCurrentTransformIntoVertices();
          const Ox = Ix(Hx),
            Jx = Hx.thx() || [];
          for (let xx = 0; xx < Jx.length; xx += 3) {
            const Hx = Sx(Jx, Ox, xx);
            Kx ? (Ax = ox(jx, Ax, Hx.n, hx), Ax = ox(jx, Ax, Hx.v[0], hx), Ax = ox(jx, Ax, Hx.v[1], hx), Ax = ox(jx, Ax, Hx.v[2], hx), Ax += 2) : (jx += "\tfacet normal " + Hx.n.x + " " + Hx.n.y + " " + Hx.n.z + "\r\n", jx += "\t\touter loop\r\n", jx += "\t\t\tvertex " + Hx.v[0].x + " " + Hx.v[0].y + " " + Hx.v[0].z + "\r\n", jx += "\t\t\tvertex " + Hx.v[1].x + " " + Hx.v[1].y + " " + Hx.v[1].z + "\r\n", jx += "\t\t\tvertex " + Hx.v[2].x + " " + Hx.v[2].y + " " + Hx.v[2].z + "\r\n", jx += "\t\tendloop\r\n", jx += "\tendfacet\r\n")
          }!Kx && tx && (jx += "endsolid " + name + "\r\n")
        }
        if (Kx || tx || (jx += "endsolid stlmesh"), Hx) {
          const xx = document.createElement("a"),
            Hx = new Blob([jx], {
              type: "application/octet-stream"
            });
          xx.href = window.URL.createObjectURL(Hx), xx.download = Ox + ".stl", xx.click()
        }
        return jx
      }
    }

    function tc(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Kx = [];
      for (let hx = 0; hx < xx.length / Ox; hx++) {
        const cx = xx[hx * Ox] * (rx ? -1 : 1),
          Jx = xx[hx * Ox + 1],
          tx = xx[hx * Ox + 2];
        Kx.push(`(${cx.toPrecision(Hx.precision)}, ${Jx.toPrecision(Hx.precision)}, ${tx.toPrecision(Hx.precision)})`)
      }
      return Kx.join(", ")
    }

    function Sc(xx, Hx) {
      const Ox = [];
      for (let rx = 0; rx < xx.length / 2; rx++) {
        const Kx = xx[2 * rx],
          hx = xx[2 * rx + 1];
        Ox.push(`(${Kx.toPrecision(Hx.precision)}, ${(1-hx).toPrecision(Hx.precision)})`)
      }
      return Ox.join(", ")
    }

    function Dc(xx, Hx, Ox, rx) {
      const Kx = xx.getVerticesData(Dx.g.PositionKind),
        hx = xx.getVerticesData(Dx.g.NormalKind);
      if (Kx && hx) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${Ox}"\n\t\tint[] faceVertexCounts = [${function(xx){const Hx=xx.thx()?.length?xx.getTotalIndices():xx.getTotalVertices();return Array(Hx/3).fill(3).join(", ")}(xx)}]\n\t\tint[] faceVertexIndices = [${function(xx){const Hx=xx.thx(),Ox=Hx?.length??xx.getTotalVertices(),rx=[];if(null!==Hx)for(let Kx=0;Kx<Ox;Kx++)rx.push(Hx[Kx]);else for(let Kx=0;Kx<Ox;Kx++)rx.push(Kx);return rx.join(", ")}(xx)}]\n\t\tnormal3f[] normals = [${tc(hx,Hx,void 0,rx)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${tc(Kx,Hx,void 0,rx)}]\n        ${function(xx,Hx){let Ox="";for(let Kx=0;Kx<4;Kx++){const rx=Kx>0?Kx:"",hx=xx.getVerticesData(Dx.g.UVKind+(rx?rx+1:""));hx&&(Ox+=`\n\t\ttexCoord2f[] primvars:st${rx} = [${Sc(hx,Hx)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const rx=xx.getVerticesData(Dx.g.ColorKind);return rx&&(Ox+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        tc(rx, Hx, rx.length / xx.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),Ox}(xx,Hx)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function oc(xx, Hx, Ox, rx) {
      return `\n        def "Geometry"\n        {\n        ${Dc(xx,Hx,Ox,rx)}\n        }\n        `
    }

    function ic(xx) {
      let Hx = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Hx += xx, fflate.strToU8(Hx)
    }

    function Xc(xx) {
      const Hx = xx.m;
      return `( ${Ic(Hx,0)}, ${Ic(Hx,4)}, ${Ic(Hx,8)}, ${Ic(Hx,12)} )`
    }

    function Ic(xx, Hx) {
      return `(${xx[Hx+0]}, ${xx[Hx+1]}, ${xx[Hx+2]}, ${xx[Hx+3]})`
    }

    function jc(xx, Hx) {
      const Ox = "Object_" + xx.uniqueId,
        rx = Xc(Hx);
      return `def Xform "${Ox}" (\n\tprepend references = @./geometries/Geometry_${xx.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${rx}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${xx.material.uniqueId}>\n}\n\n`
    }

    function Nc(xx) {
      switch (xx) {
        case Wx.e.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Wx.e.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Wx.e.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function Ac(xx) {
      return `(${xx.x}, ${xx.y})`
    }

    function fc(xx) {
      return `(${xx.r}, ${xx.g}, ${xx.b})`
    }

    function Tc(xx) {
      return "image/jpeg" === xx || "image/png" === xx
    }

    function ac(xx, Hx, Ox, Kx, hx, cx) {
      const Jx = xx.getInternalTexture().uniqueId + "_" + xx.invertY,
        Sx = xx.mimeType || (0, tx.e)(xx.getInternalTexture()?.url ?? ""),
        Dx = Tc(Sx) ? Sx : "image/png",
        ox = "image/jpeg" === Dx ? "jpg" : "png";
      hx[Jx] = {
        texture: xx,
        mimeType: Dx,
        ext: ox
      };
      const ix = xx.coordinatesIndex > 0 ? "st" + xx.coordinatesIndex : "st",
        Xx = new rx.Vector2(xx.uScale, xx.vScale),
        Ix = new rx.Vector2(xx.uOffset, xx.vOffset),
        jx = xx.wAng,
        Nx = Math.sin(jx),
        Ax = Math.cos(jx);
      return Ix.y = 1 - Ix.y - Xx.y, Ix.x += Nx * Xx.x, Ix.y += (1 - Ax) * Xx.y, `\n    def Shader "PrimvarReader_${Ox}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${ix}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${Ox}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Hx.uniqueId}/PrimvarReader_${Ox}.outputs:result>\n        float inputs:rotation = ${(jx*(180/Math.PI)).toFixed(cx.precision)}\n        float2 inputs:scale = ${Ac(Xx)}\n        float2 inputs:translation = ${Ac(Ix)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${xx.uniqueId}_${Ox}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Jx}.${ox}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Hx.uniqueId}/Transform2d_${Ox}.outputs:result>\n        ${Kx?"float4 inputs:scale = "+function(xx){return`(${xx.r}, ${xx.g}, ${xx.b}, 1.0)`}(Kx):""}\n        token inputs:sourceColorSpace = "${xx.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${Nc(xx.wrapU)}"\n        token inputs:wrapT = "${Nc(xx.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Hx.needAlphaBlending()||Hx.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function Pc(xx, Hx, Ox) {
      const rx = "\t\t\t",
        Kx = [],
        hx = [],
        {
          diffuseMap: cx,
          diffuse: Jx,
          alphaCutOff: tx,
          emissiveMap: Sx,
          emissive: Dx,
          normalMap: ox,
          roughnessMap: ix,
          roughnessChannel: Xx,
          roughness: Ix,
          metalnessMap: jx,
          metalnessChannel: Ax,
          metalness: fx,
          aoMap: Tx,
          aoMapChannel: ax,
          aoMapIntensity: Px,
          alphaMap: zx,
          ior: Wx,
          clearCoatEnabled: Yx,
          clearCoat: Fx,
          clearCoatMap: ux,
          clearCoatRoughness: dx,
          clearCoatRoughnessMap: Gx
        } = function(xx) {
          const Hx = {
            diffuseMap: null,
            diffuse: null,
            alphaCutOff: 0,
            emissiveMap: null,
            emissive: null,
            normalMap: null,
            roughnessMap: null,
            roughnessChannel: "a",
            roughness: 0,
            metalnessMap: null,
            metalnessChannel: "r",
            metalness: 0,
            aoMap: null,
            aoMapChannel: "rgb",
            aoMapIntensity: 0,
            alphaMap: null,
            ior: 1,
            clearCoatEnabled: !1,
            clearCoat: 0,
            clearCoatMap: null,
            clearCoatRoughness: 0,
            clearCoatRoughnessMap: null
          };
          return xx instanceof hr.StandardMaterial ? {
            ...Hx,
            diffuseMap: xx.diffuseTexture,
            diffuse: xx.diffuseColor,
            alphaCutOff: xx.alphaCutOff,
            emissiveMap: xx.emissiveTexture,
            emissive: xx.emissiveColor,
            roughness: 1,
            alphaMap: xx.opacityTexture
          } : xx instanceof zH ? {
            ...Hx,
            diffuseMap: xx._albedoTexture,
            diffuse: xx._albedoColor,
            alphaCutOff: xx._alphaCutOff,
            emissiveMap: xx._emissiveTexture,
            emissive: xx._emissiveColor,
            normalMap: xx._bumpTexture,
            roughnessMap: xx._metallicTexture,
            roughnessChannel: xx._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: xx._roughness ?? 1,
            metalnessMap: xx._metallicTexture,
            metalnessChannel: xx._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: xx._metallic ?? 0,
            aoMap: xx._ambientTexture,
            aoMapChannel: xx._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: xx._ambientTextureStrength,
            alphaMap: xx._opacityTexture,
            ior: xx.subSurface.indexOfRefraction,
            clearCoatEnabled: xx.clearCoat.isEnabled,
            clearCoat: xx.clearCoat.intensity,
            clearCoatMap: xx.clearCoat.texture,
            clearCoatRoughness: xx.clearCoat.roughness,
            clearCoatRoughnessMap: xx.clearCoat.useRoughnessFromMainTexture ? xx.clearCoat.texture : xx.clearCoat.textureRoughness
          } : Hx
        }(xx);
      return null !== cx ? (Kx.push(`${rx}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${cx.uniqueId}_diffuse.outputs:rgb>`), xx.needAlphaBlending() ? Kx.push(`${rx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${cx.uniqueId}_diffuse.outputs:a>`) : xx.needAlphaTesting() && (Kx.push(`${rx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${cx.uniqueId}_diffuse.outputs:a>`), Kx.push(`${rx}float inputs:opacityThreshold = ${tx}`)), hx.push(ac(cx, xx, "diffuse", Jx, Hx, Ox))) : Kx.push(`${rx}color3f inputs:diffuseColor = ${fc(Jx||Nx.Color3.White())}`), null !== Sx ? (Kx.push(`${rx}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${Sx.uniqueId}_emissive.outputs:rgb>`), hx.push(ac(Sx, xx, "emissive", Dx, Hx, Ox))) : Dx && Dx.toLuminance() > 0 && Kx.push(`${rx}color3f inputs:emissiveColor = ${fc(Dx)}`), null !== ox && (Kx.push(`${rx}normal3f inputs:normal.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${ox.uniqueId}_normal.outputs:rgb>`), hx.push(ac(ox, xx, "normal", null, Hx, Ox))), null !== Tx && (Kx.push(`${rx}float inputs:occlusion.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${Tx.uniqueId}_occlusion.outputs:${ax}>`), hx.push(ac(Tx, xx, "occlusion", new Nx.Color3(Px, Px, Px), Hx, Ox))), null !== ix ? (Kx.push(`${rx}float inputs:roughness.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${ix.uniqueId}_roughness.outputs:${Xx}>`), hx.push(ac(ix, xx, "roughness", new Nx.Color3(Ix, Ix, Ix), Hx, Ox))) : Kx.push(`${rx}float inputs:roughness = ${Ix}`), null !== jx ? (Kx.push(`${rx}float inputs:metallic.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${jx.uniqueId}_metallic.outputs:${Ax}>`), hx.push(ac(jx, xx, "metallic", new Nx.Color3(fx, fx, fx), Hx, Ox))) : Kx.push(`${rx}float inputs:metallic = ${fx}`), null !== zx ? (Kx.push(`${rx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${zx.uniqueId}_opacity.outputs:r>`), Kx.push(`${rx}float inputs:opacityThreshold = 0.0001`), hx.push(ac(zx, xx, "opacity", null, Hx, Ox))) : Kx.push(`${rx}float inputs:opacity = ${xx.alpha}`), Yx && (null !== ux ? (Kx.push(`${rx}float inputs:clearcoat.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${ux.uniqueId}_clearcoat.outputs:r>`), hx.push(ac(ux, xx, "clearcoat", new Nx.Color3(Fx, Fx, Fx), Hx, Ox))) : Kx.push(`${rx}float inputs:clearcoat = ${Fx}`), null !== Gx ? (Kx.push(`${rx}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${Gx.uniqueId}_clearcoatRoughness.outputs:g>`), hx.push(ac(Gx, xx, "clearcoatRoughness", new Nx.Color3(dx, dx, dx), Hx, Ox))) : Kx.push(`${rx}float inputs:clearcoatRoughness = ${dx}`)), Kx.push(`${rx}float inputs:ior = ${Wx}`), `\n\tdef Material "Material_${xx.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Kx.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${xx.uniqueId}/PreviewSurface.outputs:surface>\n\n${hx.join("\n")}\n\n\t}\n`
    }

    function zc(xx) {
      xx.computeWorldMatrix(!0);
      const Hx = xx.getWorldMatrix().clone(),
        Ox = xx.qL().useRightHandedSystem;
      let rx = xx.material?._getEffectiveOrientation(xx) ?? xx.sideOrientation,
        cx = !Ox,
        Jx = xx.parent;
      for (; Jx;) {
        if (nO(Jx, Ox) && null === Jx.parent) {
          Ox || (Hx.multiplyToRef(Jx.getWorldMatrix().invert(), Hx), rx = rx === hx.b.ClockWiseSideOrientation ? hx.b.CounterClockWiseSideOrientation : hx.b.ClockWiseSideOrientation), cx = !1;
          break
        }
        Jx = Jx.parent
      }
      return Hx.determinant() < 0 && Kx.Tools.Warn(`Mesh ${xx.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Hx,
        windingOrder: rx === hx.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: cx
      }
    }
    async function Wc(xx, Hx, Ox) {
      const hx = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Hx
      };
      "undefined" === typeof fflate && await Kx.Tools.LoadScriptAsync(hx.fflateUrl);
      const cx = {};
      cx[hx.modelFileName] = null;
      let Jx = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Jx += function(xx) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===xx.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${xx.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${xx.planeAnchoringAlignment}"`:""}\n            `
      }(hx);
      const tx = {};
      for (const rx of xx.meshes) {
        if (0 === rx.getTotalVertices()) continue;
        const xx = rx,
          Hx = xx.geometry,
          Sx = xx.material;
        if (!Sx || !Hx || Ox && !Ox(xx)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(Sx.getClassName())) {
          const Ox = "geometries/Geometry_" + Hx.uniqueId + ".usda",
            {
              matrix: rx,
              windingOrder: Kx,
              convertToRightHanded: Dx
            } = zc(xx);
          if (!(Ox in cx)) {
            const xx = oc(Hx, hx, Kx, Dx);
            cx[Ox] = ic(xx)
          }
          Sx.uniqueId in tx || (tx[Sx.uniqueId] = Sx), Jx += jc(xx, rx)
        } else Kx.Tools.Warn("USDZExportAsync does not support this material type: " + Sx.getClassName())
      }
      xx.activeCamera && hx.exportCamera && (Jx += function(xx, Hx) {
        const Ox = "Camera_" + xx.uniqueId,
          Kx = Xc(rx.Matrix.RotationY(Math.PI).multiply(xx.getWorldMatrix()));
        if (xx.mode === Wx.e.ORTHOGRAPHIC_CAMERA) return `def Camera "${Ox}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Kx}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${xx.minZ.toPrecision(Hx.precision)}, ${xx.maxZ.toPrecision(Hx.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(xx.orthoLeft||1)+Math.abs(xx.orthoRight||1))).toPrecision(Hx.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(xx.orthoTop||1)+Math.abs(xx.orthoBottom||1))).toPrecision(Hx.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const rx = xx.rj().getAspectRatio(xx),
            hx = Hx.cameraSensorWidth || 35;
          return `def Camera "${Ox}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Kx}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${xx.minZ.toPrecision(Hx.precision)}, ${xx.maxZ.toPrecision(Hx.precision)})\n\t\t\tfloat focalLength = ${(hx/(2*Math.tan(.5*xx.fov))).toPrecision(Hx.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(hx*rx).toPrecision(Hx.precision)}\n\t\t\tfloat verticalAperture = ${(hx/rx).toPrecision(Hx.precision)}            \n\t\t}\n\t\n\t`
        }
      }(xx.activeCamera, hx)), Jx += "\n            }\n        }";
      const Sx = {};
      Jx += function(xx, Hx, Ox) {
        const rx = [];
        for (const Kx in xx) {
          const hx = xx[Kx];
          rx.push(Pc(hx, Hx, Ox))
        }
        return `\n    def "Materials"\n{\n${rx.join("")}\n}\n\n`
      }(tx, Sx, hx), Jx += "\n    }", cx[hx.modelFileName] = fflate.strToU8(Jx);
      for (const rx in Sx) {
        const {
          texture: xx,
          ext: Hx,
          mimeType: Ox
        } = Sx[rx], Kx = await AO(xx);
        if (Kx && Tc(Kx.mimeType) && Kx.mimeType === Ox) cx[`textures/Texture_${rx}.${Hx}`] = new Uint8Array(Kx.data);
        else {
          const Kx = xx.getSize(),
            hx = await (0, ax.h)(xx),
            Jx = await Yx.DumpTools.DumpDataAsync(Kx.width, Kx.height, hx, Ox, void 0, !1, !0);
          cx[`textures/Texture_${rx}.${Hx}`] = new Uint8Array(Jx).slice()
        }
      }
      let Dx = 0;
      for (const rx in cx) {
        const xx = cx[rx];
        if (!xx) continue;
        Dx += 34 + rx.length;
        const Hx = 63 & Dx;
        if (4 !== Hx) {
          const Ox = new Uint8Array(64 - Hx);
          cx[rx] = [xx, {
            extra: {
              12345: Ox
            }
          }]
        }
        Dx = xx.length
      }
      return fflate.zipSync(cx, {
        level: 0
      })
    }
    var Yc = Ox(43700);
    class Fc {
      static Export(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (!xx || 0 === xx.bones.length) throw new Error("Invalid or empty skeleton provided");
        let rx = Hx;
        Hx && 0 !== Hx.length || (rx = xx.animations.map((xx => xx.name)));
        let Kx = null;
        for (const Sx of rx) {
          const Hx = xx.getAnimationRange(Sx);
          Hx && (Kx = Kx ? new Yc.d("animation-range", Math.min(Kx.from, Hx.from), Math.max(Kx.to, Hx.to)) : Hx)
        }
        if (!Kx && (xx.animations.length > 0 && (Kx = xx.getAnimationRange(xx.animations[0].name)), !Kx)) throw new Error("No animation range found in skeleton");
        const hx = Ox || 1 / (xx.animations[0]?.framePerSecond || 30),
          cx = this._BuildBoneHierarchy(xx, rx);
        let Jx = 0;
        for (const Sx of cx) Sx.positionKeys.length > 0 && (Jx = Math.max(Jx, Sx.positionKeys.length)), Sx.rotationKeys.length > 0 && (Jx = Math.max(Jx, Sx.rotationKeys.length));
        0 === Jx && (Jx = Math.floor((Kx.to - Kx.from) / hx) + 1);
        let tx = "";
        return tx += "HIERARCHY\n", tx += this._ExportHierarchy(cx, 0), tx += "MOTION\n", tx += `Frames: ${Jx}\n`, tx += `Frame Time: ${hx.toFixed(6)}\n`, tx += this._ExportMotionData(cx, Jx, 0, rx), tx
      }
      static _BuildBoneHierarchy(xx, Hx) {
        const Ox = new Map,
          rx = [];
        for (const Kx of xx.bones) {
          const xx = {
            bone: Kx,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          Ox.set(Kx, xx)
        }
        for (const Kx of xx.bones) {
          const xx = Ox.get(Kx);
          if (Kx.animations.length > 0)
            for (const Ox of Kx.animations) Hx.includes(Ox.name) && ("position" === Ox.targetProperty ? (xx.hasPositionChannels = !0, xx.positionKeys.push(...Ox.getKeys())) : "rotationQuaternion" === Ox.targetProperty && (xx.hasRotationChannels = !0, xx.rotationKeys.push(...Ox.getKeys())));
          if (Kx.getParent()) {
            const Hx = Ox.get(Kx.getParent());
            Hx && Hx.children.push(xx)
          } else rx.push(xx)
        }
        return rx
      }
      static _ExportHierarchy(xx, Hx) {
        let Ox = "";
        const rx = "    ".repeat(Hx);
        for (const Kx of xx) {
          const xx = Kx.bone;
          if (this._IsEndSite(Kx)) {
            Ox += `${rx}End Site\n`, Ox += `${rx}{\n`;
            const Hx = this._GetBoneOffset(xx);
            Ox += `${rx}    OFFSET ${Hx.x.toFixed(6)} ${Hx.y.toFixed(6)} ${Hx.z.toFixed(6)}\n`, Ox += `${rx}}\n`
          } else {
            Ox += `${0===Hx?"ROOT":`${rx}JOINT`} ${xx.name}\n`, Ox += `${rx}{\n`;
            const hx = this._GetBoneOffset(xx);
            Ox += `${rx}    OFFSET ${hx.x.toFixed(6)} ${hx.y.toFixed(6)} ${hx.z.toFixed(6)}\n`;
            const cx = [];
            Kx.hasPositionChannels && cx.push("Xposition", "Yposition", "Zposition"), Kx.hasRotationChannels && cx.push("Zrotation", "Xrotation", "Yrotation"), cx.length > 0 && (Ox += `${rx}    CHANNELS ${cx.length} ${cx.join(" ")}\n`), Kx.children.length > 0 && (Ox += this._ExportHierarchy(Kx.children, Hx + 1)), Ox += `${rx}}\n`
          }
        }
        return Ox
      }
      static _IsEndSite(xx) {
        return 0 === xx.children.length
      }
      static _GetBoneOffset(xx) {
        try {
          if (!xx.getParent()) return xx.getRestMatrix().getTranslation();
          return xx.getLocalMatrix().getTranslation()
        } catch (Hx) {
          return rx.hj.Zero()
        }
      }
      static _ExportMotionData(xx, Hx, Ox, rx) {
        let Kx = "";
        for (let hx = 0; hx < Hx; hx++) {
          const Hx = [];
          this._CollectFrameValues(xx, hx + Ox, Hx, rx), Kx += Hx.map((xx => xx.toFixed(6))).join(" ") + "\n"
        }
        return Kx
      }
      static _CollectFrameValues(xx, Hx, Ox, rx) {
        for (const Kx of xx)
          if (!this._IsEndSite(Kx)) {
            if (Kx.hasPositionChannels) {
              const xx = this._GetPositionAtFrameIndex(Kx.positionKeys, Hx);
              Ox.push(xx.x, xx.y, xx.z)
            }
            if (Kx.hasRotationChannels) {
              const xx = this._GetRotationAtFrameIndex(Kx.rotationKeys, Hx),
                rx = this._QuaternionToEuler(xx);
              Ox.push(rx.z, rx.x, rx.y)
            }
            Kx.children.length > 0 && this._CollectFrameValues(Kx.children, Hx, Ox, rx)
          }
      }
      static _GetPositionAtFrameIndex(xx, Hx) {
        if (0 === xx.length) return rx.hj.Zero();
        return xx[Math.max(0, Math.min(Hx, xx.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(xx, Hx) {
        if (0 === xx.length) return rx.Quaternion.Identity();
        return xx[Math.max(0, Math.min(Hx, xx.length - 1))].value.clone()
      }
      static _QuaternionToEuler(xx) {
        const Hx = new rx.Matrix;
        xx.toRotationMatrix(Hx);
        const Ox = Hx.m;
        let hx, cx, Jx;
        const tx = Math.sqrt(Ox[0] * Ox[0] + Ox[1] * Ox[1]);
        return tx > mO.c ? (hx = Math.atan2(Ox[6], Ox[10]), cx = Math.atan2(-Ox[2], tx), Jx = Math.atan2(Ox[1], Ox[0])) : (hx = Math.atan2(-Ox[9], Ox[5]), cx = Math.atan2(-Ox[2], tx), Jx = 0), new rx.hj(Kx.Tools.ToDegrees(hx), Kx.Tools.ToDegrees(cx), Kx.Tools.ToDegrees(Jx))
      }
    }

    function uc(xx) {
      return "string" === typeof xx?.name
    }
    const dc = Symbol("__xml:meta$__"),
      Gc = Symbol("__xml:name$__");

    function bc(xx, Hx) {
      Object.prototype.hasOwnProperty.call(xx.metadata, dc) || (xx.metadata[dc] = []), xx.metadata[dc].push(Hx)
    }

    function Mc(xx) {
      return (Hx, Ox) => {
        Hx[Gc] = xx
      }
    }

    function Qc() {
      return (xx, Hx) => bc(Hx, {
        kind: "none",
        prop: String(Hx.name),
        ignore: !0
      })
    }

    function mc(xx) {
      return (Hx, Ox) => bc(Ox, {
        kind: "attr",
        prop: String(Ox.name),
        ...xx
      })
    }

    function sc(xx) {
      return (Hx, Ox) => bc(Ox, {
        kind: "elem",
        prop: String(Ox.name),
        ...xx
      })
    }

    function nc(xx) {
      const Hx = "function" === typeof xx ? xx : xx?.constructor,
        Ox = Hx?.[Symbol.metadata];
      if (!Ox) return [];
      const rx = [];
      let Kx = Ox;
      for (; Kx;) Object.prototype.hasOwnProperty.call(Kx, dc) && rx.push(...Kx[dc]), Kx = Object.getPrototypeOf(Kx);
      return rx
    }

    function lc(xx) {
      const Hx = xx?.constructor?.[Gc];
      return Hx || void 0
    }

    function ec(xx) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(xx)
    }

    function pc(xx) {
      if (uc(xx)) return xx;
      const Hx = (xx ?? "").trim();
      if (!Hx) return {
        name: ""
      };
      const Ox = Hx.indexOf(":");
      if (-1 === Ox) return {
        name: Hx
      };
      if (-1 !== Hx.indexOf(":", Ox + 1)) return {
        name: Hx
      };
      const rx = Hx.slice(0, Ox),
        Kx = Hx.slice(Ox + 1);
      return ec(rx) && ec(Kx) ? {
        ns: rx,
        name: Kx
      } : {
        name: Hx
      }
    }

    function Ec(xx, Hx) {
      return Hx ? `${Hx}:${xx}` : xx
    }
    const Rc = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      Uc = Object.freeze({
        number: Rc
      });

    function qc(xx) {
      const Hx = xx?.eps ?? Rc.eps;
      return {
        eps: Hx,
        maxDecimalsCap: xx?.maxDecimalsCap ?? Rc.maxDecimalsCap,
        trimTrailingZeros: xx?.trimTrailingZeros ?? Rc.trimTrailingZeros,
        fixedDecimals: xx?.fixedDecimals,
        allowScientific: xx?.allowScientific ?? Rc.allowScientific,
        snapNearZero: xx?.snapNearZero ?? Rc.snapNearZero,
        zeroThreshold: xx?.zeroThreshold ?? Hx,
        perAttributeEps: xx?.perAttributeEps
      }
    }

    function Lc(xx) {
      return {
        number: qc(xx?.number)
      }
    }
    class Vc {
      constructor(xx) {
        if (this.o = xx, this._o = xx.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(xx) {
        if (!Number.isFinite(xx)) throw new Error(`Cannot format non-finite number: ${xx}`);
        const Hx = this._o,
          Ox = this._clampInt(Hx.maxDecimalsCap ?? 15, 0, 20),
          rx = Hx.trimTrailingZeros ?? !0,
          Kx = Hx.snapNearZero ?? !0,
          hx = Hx.zeroThreshold ?? Hx.eps,
          cx = 1 / Hx.eps;
        let Jx, tx = Math.round(xx * cx) / cx;
        if (Object.is(tx, -0) && (tx = 0), Kx && Math.abs(tx) <= hx && (tx = 0), Jx = void 0 !== Hx.fixedDecimals ? this._clampInt(Hx.fixedDecimals, 0, Ox) : this._clampInt(Math.ceil(-Math.log10(Hx.eps)), 0, Ox), Hx.allowScientific, 0 === Jx) return String(Math.trunc(tx));
        let Sx = tx.toFixed(Jx);
        if (rx && void 0 === Hx.fixedDecimals && (Sx = Sx.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(Sx)) throw new Error(`Scientific notation not allowed in XML output: ${Sx}`);
        return Sx
      }
      _clampInt(xx, Hx, Ox) {
        return Number.isFinite(xx) ? (xx = Math.trunc(xx), Math.max(Hx, Math.min(Ox, xx))) : Hx
      }
    }

    function wc(xx) {
      return xx instanceof Date
    }

    function Bc(xx) {
      return "string" === typeof xx
    }

    function Zc(xx) {
      return "string" === typeof xx || "number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx || wc(xx)
    }

    function gc(xx) {
      return "number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx || wc(xx)
    }
    class Cc {
      constructor(xx, Hx) {
        this._ns = new Map, this._prefixCount = 0, this._builder = xx, this._format = Lc(Hx), this._nFmt = new Vc(this._format)
      }
      withNamespace() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        for (const rx of Hx) this._assignNamespace(rx);
        return this
      }
      serialize(xx, Hx) {
        if (!(Hx = Hx ?? lc(xx))) throw new Error("can not find name for given object");
        const Ox = pc(Hx);
        Ox.ns && this._assignNamespace(Ox.ns, "xmlns"), this._gatherNamespaces(xx, new WeakSet);
        const rx = this._builder.ele(null, Ox.name);
        for (const [Kx, hx] of Array.from(this._ns.entries())) rx.att("xmlns", hx, Kx);
        this._writeObjectContent(rx, xx, (new WeakSet).add(xx)), this._builder.end()
      }
      _writeObject(xx, Hx, Ox) {
        if (Ox.has(Hx)) return;
        if (Ox.add(Hx), Array.isArray(Hx)) {
          for (const rx of Hx) gc(rx) || (Bc(rx) ? this._builder.text(rx) : this._writeObject(xx, rx, Ox));
          return
        }
        const rx = lc(Hx);
        if (!rx) return;
        const Kx = pc(rx),
          hx = this._getPrefix(Kx),
          cx = Ec(Kx.name, hx);
        xx.ele(null, cx), this._writeObjectContent(xx, Hx, Ox), this._builder.end()
      }
      _getPrefix(xx) {
        if (xx.ns) {
          const Hx = this._ns.get(xx.ns.toLowerCase());
          if ("xmlns" !== Hx) return Hx
        }
      }
      _writeObjectContent(xx, Hx, Ox) {
        const rx = nc(Hx) ?? [],
          Kx = new Map;
        for (const cx of rx) {
          const xx = Kx.get(cx.prop) ?? [];
          xx.push(cx), Kx.set(cx.prop, xx)
        }
        const hx = Object.keys(Hx).sort(((xx, Hx) => {
          const Ox = (Kx.get(xx) ?? []).some((xx => "attr" === xx.kind));
          return Ox === (Kx.get(Hx) ?? []).some((xx => "attr" === xx.kind)) ? 0 : Ox ? -1 : 1
        }));
        for (const cx of hx) {
          const rx = Hx[cx];
          if (null === rx || void 0 === rx) continue;
          const hx = Kx.get(cx);
          if (hx) {
            if (hx.some((xx => !0 === xx.ignore || "none" === xx.kind))) continue;
            for (const Hx of hx) {
              const Ox = Hx.name ?? Hx.prop.toLowerCase();
              if (Ox) switch (Hx.kind) {
                case "attr": {
                  let Kx = null;
                  if ("number" === typeof rx && this._nFmt && (Kx = this._nFmt.toString(rx)), Hx.formatter) {
                    Kx = new Hx.formatter(this._format).toString(rx)
                  }
                  if (Kx = Kx ?? rx.toString(), Kx) {
                    const Hx = pc(Ox),
                      rx = this._getPrefix(Hx),
                      hx = Ec(Hx.name, rx);
                    xx.att(null, hx, Kx)
                  }
                  break
                }
              }
            }
          } else gc(rx) || (Bc(rx) ? this._builder.text(rx) : this._writeObject(xx, rx, Ox))
        }
      }
      _gatherNamespaces(xx, Hx) {
        if (Hx.has(xx)) return;
        if (Hx.add(xx), Array.isArray(xx)) {
          for (const Ox of xx) Zc(Ox) || this._gatherNamespaces(Ox, Hx);
          return
        }
        const Ox = lc(xx);
        Ox && this._assignNamespace(Ox);
        const rx = nc(xx) ?? [],
          Kx = new Map;
        for (const cx of rx) {
          const xx = Kx.get(cx.prop) ?? [];
          xx.push(cx), Kx.set(cx.prop, xx)
        }
        const hx = [];
        for (const cx of Object.keys(xx)) {
          const Hx = xx[cx];
          if (null === Hx || void 0 === Hx) continue;
          const Ox = Kx.get(cx);
          if (Ox) {
            if (Ox.some((xx => !0 === xx.ignore || "none" === xx.kind))) continue;
            for (const xx of Ox) xx.name && this._assignNamespace(xx.name)
          }
          hx.push(Hx)
        }
        for (const cx of hx) Zc(cx) || this._gatherNamespaces(cx, Hx)
      }
      _assignNamespace(xx, Hx) {
        const Ox = pc(xx);
        if (Ox?.ns) {
          const xx = Ox.ns.toLowerCase();
          this._ns.get(xx) || this._ns.set(xx, Hx ?? this._buildNsPrefix(xx))
        } else if ("xmlns" === Hx) {
          const xx = Ox.name.toLowerCase();
          this._ns.get(xx) || this._ns.set(xx, Hx ?? this._buildNsPrefix(xx))
        }
      }
      _buildNsPrefix(xx) {
        let Hx, Ox = !1;
        do {
          Hx = "ns" + this._prefixCount++;
          for (const xx of Array.from(this._ns.values()))
            if (xx === Hx) {
              Ox = !0;
              break
            }
        } while (Ox);
        return Hx
      }
    }
    class kc {}
    var yc;
    kc.OpenTag = "<", kc.CloseTag = ">", kc.Slash = "/", kc.Question = "?", kc.Quote = '"', kc.Equal = "=", kc.Space = " ", kc.Semicolon = ":", kc.Dec = "<?xml", kc.Xml = "xml", kc.Xmlns = "xmlns", kc.Xsi = "xsi", kc.VersionKeyword = "version", kc.EncodingKeyword = "encoding", kc.StandaloneKeyword = "standalone",
      function(xx) {
        xx[xx.Declaration = 0] = "Declaration", xx[xx.Tag = 1] = "Tag", xx[xx.Attribute = 2] = "Attribute", xx[xx.Text = 3] = "Text"
      }(yc || (yc = {}));
    class vc {
      constructor(xx) {
        this._ctxStack = [], this._d = 0, this._w = xx
      }
      dec(xx, Hx, Ox) {
        return this._w.write(kc.Dec), this._writeAttStr(kc.VersionKeyword, xx), Hx && this._writeAttStr(kc.EncodingKeyword, Hx), void 0 !== Ox && this._writeAttStr(kc.StandaloneKeyword, Ox ? "yes" : "no"), this._w.write(kc.Question, kc.CloseTag), this
      }
      att(xx, Hx, Ox) {
        const rx = this._peekContext();
        if (!rx) throw new Error("att() without open element");
        if (rx.closed) throw new Error(`att() after start tag closed for <${rx.name}>`);
        if (this._isXmlnsDecl(xx, Hx)) {
          if (Hx === kc.Xmlns) rx.defaultNs = Ox, this._registerNamespace(rx, "", Ox), this._writeAttStr(kc.Xmlns, Ox);
          else if (xx) this._registerNamespace(rx, Hx, Ox), this._writeAttStr(`${xx}:${Hx}`, Ox);
          else {
            const xx = Hx.slice(6);
            this._registerNamespace(rx, xx, Ox), this._writeAttStr(Hx, Ox)
          }
          return rx.lastToken = yc.Attribute, this
        }
        let Kx = Hx;
        if (xx) {
          Kx = `${this._ensurePrefixDeclared(rx,xx)}:${Hx}`
        }
        return rx.lastToken = yc.Attribute, this._writeAttStr(Kx, Ox), this
      }
      ele(xx, Hx) {
        const Ox = this._peekContext();
        Ox && this._closeOpenTagIfNeeded(Ox);
        let rx = Hx;
        if (xx) {
          rx = `${this._lookupPrefix(xx)??xx}:${Hx}`
        }
        return this._pushContext(rx, ++this._d), this._w.write(kc.OpenTag, rx), this
      }
      text(xx) {
        const Hx = this._peekContext();
        if (!Hx) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Hx), Hx.lastToken = yc.Text, this._w.write(this._escText(xx)), this
      }
      end() {
        const xx = this._popContext();
        return xx && (this._d--, xx.closed ? this._w.write(kc.OpenTag, kc.Slash, xx.name, kc.CloseTag) : this._w.write(kc.Slash, kc.CloseTag)), this
      }
      _pushContext(xx, Hx) {
        const Ox = new vc.Context(xx, Hx);
        return this._ctxStack.push(Ox), Ox
      }
      _popContext() {
        return this._ctxStack.pop()
      }
      _peekContext() {
        return this._ctxStack[this._ctxStack.length - 1]
      }
      get _contextDepth() {
        return this._ctxStack.length
      }
      _writeAttStr(xx, Hx) {
        this._w.write(kc.Space, xx, kc.Equal, kc.Quote, this._escAttr(Hx), kc.Quote)
      }
      _lookupPrefix(xx) {
        let Hx = this._ctxStack.length - 1;
        if (Hx >= 0)
          do {
            const Ox = this._ctxStack[Hx--],
              rx = Ox.ns2prefix?.get(xx);
            if (rx) return rx
          } while (Hx >= 0)
      }
      _escText(xx) {
        return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(xx) {
        return this._escText(xx).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(xx, Hx) {
        if (xx) return xx === kc.Xmlns;
        const Ox = Hx.length,
          rx = kc.Xmlns.length;
        return Ox >= rx && (Hx.startsWith(kc.Xmlns) && (Hx.length == rx || Hx[rx] == kc.Semicolon))
      }
      _registerNamespace(xx, Hx, Ox) {
        if (Hx === kc.Xml || Hx === kc.Xmlns) throw new Error(`reserved prefix '${Hx}'`);
        const rx = xx.prefix2ns.get(Hx);
        if (rx && rx !== Ox) throw new Error(`prefix '${Hx}' already bound to a different namespace`);
        xx.ns2prefix.get(Ox) || xx.ns2prefix.set(Ox, Hx), xx.prefix2ns.set(Hx, Ox)
      }
      _allocPrefix(xx) {
        let Hx = 1;
        for (;;) {
          const Ox = "ns" + Hx++;
          if (!xx.prefix2ns.has(Ox)) return Ox
        }
      }
      _ensurePrefixDeclared(xx, Hx) {
        const Ox = this._lookupPrefix(Hx);
        if (Ox) return Ox;
        if (xx.closed) throw new Error(`can not declare namespace after start tag closed for <${xx.name}>`);
        const rx = this._allocPrefix(xx);
        return this._writeAttStr(`${kc.Xmlns}:${rx}`, Hx), this._registerNamespace(xx, rx, Hx), rx
      }
      _closeOpenTagIfNeeded(xx) {
        xx.closed || (this._w.write(kc.CloseTag), xx.closed = !0)
      }
    }
    vc.Context = class {
      constructor(xx, Hx) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = xx, this.depth = Hx
      }
    };
    class xJ {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        if (0 === Hx.length) return this;
        const rx = Hx.join("");
        return this._chunks.push(rx), this.count += rx.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class HJ {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = xx, this._opts = Hx, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        if (0 === Hx.length) return this;
        const rx = Hx.join("");
        if (0 === rx.length) return this;
        this._pending += rx, this._pendingChars += rx.length;
        const Kx = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Kx && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const xx = this._encoder.encode(this._pending);
        return this._sink.push(xx), this.count += xx.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const OJ = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      rJ = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var KJ, hJ;
    ! function(xx) {
      xx.micron = "micron", xx.millimeter = "millimeter", xx.centimeter = "centimeter", xx.inch = "inch", xx.foot = "foot", xx.meter = "meter"
    }(KJ || (KJ = {})),
    function(xx) {
      xx.model = "model", xx.solidsupport = "solidsupport", xx.support = "support", xx.surface = "surface", xx.other = "other"
    }(hJ || (hJ = {}));
    const cJ = "http://schemas.openxmlformats.org/package/2006/content-types",
      JJ = "http://schemas.openxmlformats.org/package/2006/relationships";
    var tJ;
    ! function(xx) {
      xx.Relationships = "application/vnd.openxmlformats-package.relationships+xml", xx.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", xx.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", xx.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", xx.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", xx.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", xx.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", xx.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", xx.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", xx.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", xx.Png = "image/png", xx.Jpeg = "image/jpeg", xx.Tiff = "image/tiff", xx.Xml = "application/xml"
    }(tJ || (tJ = {}));
    const SJ = "_rels/",
      DJ = "3D/",
      oJ = "3dmodel.model",
      iJ = ".rels",
      XJ = "[Content_Types].xml";
    class IJ {
      static IsKnown(xx) {
        return IJ.Known.has(xx)
      }
      static IsThreeDimModel(xx) {
        return xx === IJ.ThreeDimModel
      }
    }
    IJ.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", IJ.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", IJ.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", IJ.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", IJ.Known = new Set([IJ.ThreeDimModel, IJ.Thumbnail, IJ.PrintTicket, IJ.MustPreserve]);
    let jJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: cJ,
            name: "Types"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfContentTypes"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      NJ = (() => {
        let xx, Hx, Ox, rx, Kx = [Mc({
            ns: cJ,
            name: "Default"
          })],
          hx = [],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [];
        Hx = class {
          constructor(xx, Hx) {
            this.ext = (0, Fx.k)(this, cx, void 0), this.ct = ((0, Fx.k)(this, Jx), (0, Fx.k)(this, tx, void 0)), (0, Fx.k)(this, Sx), this.ext = xx, this.ct = Hx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfContentType"), (() => {
          const Dx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: {
              ns: cJ,
              name: "Extension"
            }
          })], rx = [mc({
            name: {
              ns: cJ,
              name: "ContentType"
            }
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: xx => "ext" in xx,
              get: xx => xx.ext,
              set: (xx, Hx) => {
                xx.ext = Hx
              }
            },
            metadata: Dx
          }, cx, Jx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: xx => "ct" in xx,
              get: xx => xx.ct,
              set: (xx, Hx) => {
                xx.ct = Hx
              }
            },
            metadata: Dx
          }, tx, Sx), (0, Fx.h)(null, xx = {
            value: Hx
          }, Kx, {
            kind: "class",
            name: Hx.name,
            metadata: Dx
          }, null, hx), Hx = xx.value, Dx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Dx
          }), (0, Fx.k)(Hx, hx)
        })(), Hx
      })(),
      AJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: JJ,
            name: "Relationships"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfRelationships"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      fJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx = [Mc({
            ns: JJ,
            name: "Relationship"
          })],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        Hx = class {
          constructor(xx, Hx, Ox) {
            this.id = (0, Fx.k)(this, Jx, void 0), this.type = ((0, Fx.k)(this, tx), (0, Fx.k)(this, Sx, void 0)), this.target = ((0, Fx.k)(this, Dx), (0, Fx.k)(this, ox, void 0)), (0, Fx.k)(this, ix), this.id = xx, this.type = Hx, this.target = Ox
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfRelationship"), (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "Id"
          })], rx = [mc({
            name: "Type"
          })], Kx = [mc({
            name: "Target"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, Hx) => {
                xx.id = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, Hx) => {
                xx.type = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: xx => "target" in xx,
              get: xx => xx.target,
              set: (xx, Hx) => {
                xx.target = Hx
              }
            },
            metadata: Xx
          }, ox, ix), (0, Fx.h)(null, xx = {
            value: Hx
          }, hx, {
            kind: "class",
            name: Hx.name,
            metadata: Xx
          }, null, cx), Hx = xx.value, Xx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          }), (0, Fx.k)(Hx, cx)
        })(), Hx
      })();
    class TJ {
      constructor(xx, Hx, Ox) {
        this.contentTypes = xx, this.relationships = Hx, this.model = Ox
      }
    }
    class aJ {
      static Zero() {
        return new aJ([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(xx) {
        this.values = xx
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class PJ {
      constructor(xx) {
        this.o = xx, this._f = new Vc(xx)
      }
      toString(xx) {
        return xx.values.map((xx => this._f.toString(xx))).join(" ")
      }
    }
    let zJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx = [Mc({
            ns: OJ,
            name: "model"
          })],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        Hx = class {
          constructor() {
            this.unit = (0, Fx.k)(this, Jx, KJ.millimeter), this.requiredextensions = ((0, Fx.k)(this, tx), (0, Fx.k)(this, Sx, void 0)), this.recommendedextensions = ((0, Fx.k)(this, Dx), (0, Fx.k)(this, ox, void 0)), this.metadata = (0, Fx.k)(this, ix)
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfModel"), (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "unit"
          })], rx = [mc({
            name: "requiredextensions"
          })], Kx = [mc({
            name: "recommendedextensions"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: xx => "unit" in xx,
              get: xx => xx.unit,
              set: (xx, Hx) => {
                xx.unit = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "requiredextensions" in xx,
              get: xx => xx.requiredextensions,
              set: (xx, Hx) => {
                xx.requiredextensions = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "recommendedextensions" in xx,
              get: xx => xx.recommendedextensions,
              set: (xx, Hx) => {
                xx.recommendedextensions = Hx
              }
            },
            metadata: Xx
          }, ox, ix), (0, Fx.h)(null, xx = {
            value: Hx
          }, hx, {
            kind: "class",
            name: Hx.name,
            metadata: Xx
          }, null, cx), Hx = xx.value, Xx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          })
        })(), Hx.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, Fx.k)(Hx, cx), Hx
      })(),
      WJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx = [Mc({
            ns: OJ,
            name: "meta"
          })],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        Hx = class {
          constructor(xx, Hx, Ox, rx) {
            this.name = (0, Fx.k)(this, Jx, void 0), this.preserve = ((0, Fx.k)(this, tx), (0, Fx.k)(this, Sx, void 0)), this.type = ((0, Fx.k)(this, Dx), (0, Fx.k)(this, ox, void 0)), this.value = (0, Fx.k)(this, ix), this.name = xx, this.value = Hx, this.preserve = Ox, this.type = rx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfMeta"), (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "name"
          })], rx = [mc({
            name: "preserve"
          })], Kx = [mc({
            name: "type"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, Hx) => {
                xx.name = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: xx => "preserve" in xx,
              get: xx => xx.preserve,
              set: (xx, Hx) => {
                xx.preserve = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, Hx) => {
                xx.type = Hx
              }
            },
            metadata: Xx
          }, ox, ix), (0, Fx.h)(null, xx = {
            value: Hx
          }, hx, {
            kind: "class",
            name: Hx.name,
            metadata: Xx
          }, null, cx), Hx = xx.value, Xx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          }), (0, Fx.k)(Hx, cx)
        })(), Hx
      })(),
      YJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "metadatagroup"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfMetadataGroup"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      FJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "resources"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.object = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfResources"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      uJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx = [Mc({
            ns: OJ,
            name: "object"
          })],
          Dx = [],
          ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [],
          Ax = [],
          fx = [],
          Tx = [],
          ax = [],
          Px = [],
          zx = [],
          Wx = [],
          Yx = [];
        Hx = class {
          constructor(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hJ.model;
            this.id = (0, Fx.k)(this, ox, void 0), this.type = ((0, Fx.k)(this, ix), (0, Fx.k)(this, Xx, void 0)), this.thumbnail = ((0, Fx.k)(this, Ix), (0, Fx.k)(this, jx, void 0)), this.partnumber = ((0, Fx.k)(this, Nx), (0, Fx.k)(this, Ax, void 0)), this.name = ((0, Fx.k)(this, fx), (0, Fx.k)(this, Tx, void 0)), this.pid = ((0, Fx.k)(this, ax), (0, Fx.k)(this, Px, void 0)), this.pindex = ((0, Fx.k)(this, zx), (0, Fx.k)(this, Wx, void 0)), this.metadatagroup = (0, Fx.k)(this, Yx), this.id = xx, this.type = Hx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfObject"), (() => {
          const ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "id"
          })], rx = [mc({
            name: "type"
          })], Kx = [mc({
            name: "thumbnail"
          })], hx = [mc({
            name: "partnumber"
          })], cx = [mc({
            name: "name"
          })], Jx = [mc({
            name: "pid"
          })], tx = [mc({
            name: "pindex"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, Hx) => {
                xx.id = Hx
              }
            },
            metadata: ux
          }, ox, ix), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, Hx) => {
                xx.type = Hx
              }
            },
            metadata: ux
          }, Xx, Ix), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: xx => "thumbnail" in xx,
              get: xx => xx.thumbnail,
              set: (xx, Hx) => {
                xx.thumbnail = Hx
              }
            },
            metadata: ux
          }, jx, Nx), (0, Fx.h)(null, null, hx, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "partnumber" in xx,
              get: xx => xx.partnumber,
              set: (xx, Hx) => {
                xx.partnumber = Hx
              }
            },
            metadata: ux
          }, Ax, fx), (0, Fx.h)(null, null, cx, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, Hx) => {
                xx.name = Hx
              }
            },
            metadata: ux
          }, Tx, ax), (0, Fx.h)(null, null, Jx, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: xx => "pid" in xx,
              get: xx => xx.pid,
              set: (xx, Hx) => {
                xx.pid = Hx
              }
            },
            metadata: ux
          }, Px, zx), (0, Fx.h)(null, null, tx, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: xx => "pindex" in xx,
              get: xx => xx.pindex,
              set: (xx, Hx) => {
                xx.pindex = Hx
              }
            },
            metadata: ux
          }, Wx, Yx), (0, Fx.h)(null, xx = {
            value: Hx
          }, Sx, {
            kind: "class",
            name: Hx.name,
            metadata: ux
          }, null, Dx), Hx = xx.value, ux && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ux
          }), (0, Fx.k)(Hx, Dx)
        })(), Hx
      })(),
      dJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "mesh"
          })],
          rx = [];
        Hx = class {
          constructor(xx, Hx) {
            this.vertices = xx ?? new GJ, this.triangles = Hx ?? new MJ
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfMesh"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      GJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "vertices"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfVertices"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      bJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx = [Mc({
            ns: OJ,
            name: "vertex"
          })],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        Hx = class {
          constructor() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, Fx.k)(this, Jx, void 0), this.y = ((0, Fx.k)(this, tx), (0, Fx.k)(this, Sx, void 0)), this.z = ((0, Fx.k)(this, Dx), (0, Fx.k)(this, ox, void 0)), (0, Fx.k)(this, ix), this.x = xx, this.y = Hx, this.z = Ox
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfVertex"), (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "x"
          })], rx = [mc({
            name: "y"
          })], Kx = [mc({
            name: "z"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: xx => "x" in xx,
              get: xx => xx.x,
              set: (xx, Hx) => {
                xx.x = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: xx => "y" in xx,
              get: xx => xx.y,
              set: (xx, Hx) => {
                xx.y = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: xx => "z" in xx,
              get: xx => xx.z,
              set: (xx, Hx) => {
                xx.z = Hx
              }
            },
            metadata: Xx
          }, ox, ix), (0, Fx.h)(null, xx = {
            value: Hx
          }, hx, {
            kind: "class",
            name: Hx.name,
            metadata: Xx
          }, null, cx), Hx = xx.value, Xx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          }), (0, Fx.k)(Hx, cx)
        })(), Hx
      })(),
      MJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "triangles"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfTriangles"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      QJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx = [Mc({
            ns: OJ,
            name: "triangle"
          })],
          Dx = [],
          ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [],
          Ax = [],
          fx = [],
          Tx = [],
          ax = [],
          Px = [],
          zx = [],
          Wx = [],
          Yx = [];
        Hx = class {
          constructor(xx, Hx, Ox) {
            this.v1 = (0, Fx.k)(this, ox, void 0), this.v2 = ((0, Fx.k)(this, ix), (0, Fx.k)(this, Xx, void 0)), this.v3 = ((0, Fx.k)(this, Ix), (0, Fx.k)(this, jx, void 0)), this.p1 = ((0, Fx.k)(this, Nx), (0, Fx.k)(this, Ax, void 0)), this.p2 = ((0, Fx.k)(this, fx), (0, Fx.k)(this, Tx, void 0)), this.p3 = ((0, Fx.k)(this, ax), (0, Fx.k)(this, Px, void 0)), this.pid = ((0, Fx.k)(this, zx), (0, Fx.k)(this, Wx, void 0)), (0, Fx.k)(this, Yx), this.v1 = xx, this.v2 = Hx, this.v3 = Ox
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfTriangle"), (() => {
          const ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "v1"
          })], rx = [mc({
            name: "v2"
          })], Kx = [mc({
            name: "v3"
          })], hx = [mc({
            name: "p1"
          })], cx = [mc({
            name: "p2"
          })], Jx = [mc({
            name: "p3"
          })], tx = [mc({
            name: "pid"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: xx => "v1" in xx,
              get: xx => xx.v1,
              set: (xx, Hx) => {
                xx.v1 = Hx
              }
            },
            metadata: ux
          }, ox, ix), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: xx => "v2" in xx,
              get: xx => xx.v2,
              set: (xx, Hx) => {
                xx.v2 = Hx
              }
            },
            metadata: ux
          }, Xx, Ix), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: xx => "v3" in xx,
              get: xx => xx.v3,
              set: (xx, Hx) => {
                xx.v3 = Hx
              }
            },
            metadata: ux
          }, jx, Nx), (0, Fx.h)(null, null, hx, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: xx => "p1" in xx,
              get: xx => xx.p1,
              set: (xx, Hx) => {
                xx.p1 = Hx
              }
            },
            metadata: ux
          }, Ax, fx), (0, Fx.h)(null, null, cx, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: xx => "p2" in xx,
              get: xx => xx.p2,
              set: (xx, Hx) => {
                xx.p2 = Hx
              }
            },
            metadata: ux
          }, Tx, ax), (0, Fx.h)(null, null, Jx, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: xx => "p3" in xx,
              get: xx => xx.p3,
              set: (xx, Hx) => {
                xx.p3 = Hx
              }
            },
            metadata: ux
          }, Px, zx), (0, Fx.h)(null, null, tx, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: xx => "pid" in xx,
              get: xx => xx.pid,
              set: (xx, Hx) => {
                xx.pid = Hx
              }
            },
            metadata: ux
          }, Wx, Yx), (0, Fx.h)(null, xx = {
            value: Hx
          }, Sx, {
            kind: "class",
            name: Hx.name,
            metadata: ux
          }, null, Dx), Hx = xx.value, ux && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ux
          }), (0, Fx.k)(Hx, Dx)
        })(), Hx
      })(),
      mJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "components"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.component = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfComponents"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      sJ = (() => {
        let xx, Hx, Ox, rx, Kx = [Mc({
            ns: OJ,
            name: "component"
          })],
          hx = [],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [];
        Hx = class {
          constructor(xx, Hx) {
            this.objectid = (0, Fx.k)(this, cx, void 0), this.transform = ((0, Fx.k)(this, Jx), (0, Fx.k)(this, tx, void 0)), (0, Fx.k)(this, Sx), this.objectid = xx, this.transform = Hx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfComponent"), (() => {
          const Dx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "objectid"
          })], rx = [mc({
            name: "transform",
            formatter: PJ
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: xx => "objectid" in xx,
              get: xx => xx.objectid,
              set: (xx, Hx) => {
                xx.objectid = Hx
              }
            },
            metadata: Dx
          }, cx, Jx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: xx => "transform" in xx,
              get: xx => xx.transform,
              set: (xx, Hx) => {
                xx.transform = Hx
              }
            },
            metadata: Dx
          }, tx, Sx), (0, Fx.h)(null, xx = {
            value: Hx
          }, Kx, {
            kind: "class",
            name: Hx.name,
            metadata: Dx
          }, null, hx), Hx = xx.value, Dx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Dx
          }), (0, Fx.k)(Hx, hx)
        })(), Hx
      })(),
      nJ = (() => {
        let xx, Hx, Ox, rx = [Mc({
            ns: OJ,
            name: "basematerials"
          })],
          Kx = [],
          hx = [],
          cx = [];
        Hx = class {
          constructor(xx) {
            this.id = (0, Fx.k)(this, hx, void 0), this.base = ((0, Fx.k)(this, cx), []), this.id = xx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfBaseMaterials"), (() => {
          const Jx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "id"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, Hx) => {
                xx.id = Hx
              }
            },
            metadata: Jx
          }, hx, cx), (0, Fx.h)(null, xx = {
            value: Hx
          }, rx, {
            kind: "class",
            name: Hx.name,
            metadata: Jx
          }, null, Kx), Hx = xx.value, Jx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jx
          }), (0, Fx.k)(Hx, Kx)
        })(), Hx
      })(),
      lJ = (() => {
        let xx, Hx, Ox, rx, Kx = [Mc({
            ns: OJ,
            name: "base"
          })],
          hx = [],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [];
        Hx = class {
          constructor(xx, Hx) {
            this.name = (0, Fx.k)(this, cx, void 0), this.displaycolor = ((0, Fx.k)(this, Jx), (0, Fx.k)(this, tx, void 0)), (0, Fx.k)(this, Sx), this.name = xx, this.displaycolor = Hx
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfBase"), (() => {
          const Dx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "name"
          })], rx = [mc({
            name: "displaycolor"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, Hx) => {
                xx.name = Hx
              }
            },
            metadata: Dx
          }, cx, Jx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: xx => "displaycolor" in xx,
              get: xx => xx.displaycolor,
              set: (xx, Hx) => {
                xx.displaycolor = Hx
              }
            },
            metadata: Dx
          }, tx, Sx), (0, Fx.h)(null, xx = {
            value: Hx
          }, Kx, {
            kind: "class",
            name: Hx.name,
            metadata: Dx
          }, null, hx), Hx = xx.value, Dx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Dx
          }), (0, Fx.k)(Hx, hx)
        })(), Hx
      })(),
      eJ = (() => {
        let xx, Hx, Ox = [Mc({
            ns: OJ,
            name: "build"
          })],
          rx = [];
        Hx = class {
          constructor() {
            this.item = []
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfBuild"), (() => {
          const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fx.h)(null, xx = {
            value: Hx
          }, Ox, {
            kind: "class",
            name: Hx.name,
            metadata: Kx
          }, null, rx), Hx = xx.value, Kx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kx
          }), (0, Fx.k)(Hx, rx)
        })(), Hx
      })(),
      pJ = (() => {
        let xx, Hx, Ox, rx, Kx, hx = [Mc({
            ns: OJ,
            name: "item"
          })],
          cx = [],
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        Hx = class {
          constructor(xx, Hx, Ox) {
            this.objectid = (0, Fx.k)(this, Jx, void 0), this.transform = ((0, Fx.k)(this, tx), (0, Fx.k)(this, Sx, void 0)), this.partnumber = ((0, Fx.k)(this, Dx), (0, Fx.k)(this, ox, void 0)), this.metadatagroup = (0, Fx.k)(this, ix), this.objectid = xx, this.transform = Hx, this.partnumber = Ox
          }
        };
        return (0, Fx.n)(Hx, "ThreeMfItem"), (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ox = [mc({
            name: "objectid"
          })], rx = [mc({
            name: "transform",
            formatter: PJ
          })], Kx = [mc({
            name: "partnumber"
          })], (0, Fx.h)(null, null, Ox, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: xx => "objectid" in xx,
              get: xx => xx.objectid,
              set: (xx, Hx) => {
                xx.objectid = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, Fx.h)(null, null, rx, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: xx => "transform" in xx,
              get: xx => xx.transform,
              set: (xx, Hx) => {
                xx.transform = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, Fx.h)(null, null, Kx, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "partnumber" in xx,
              get: xx => xx.partnumber,
              set: (xx, Hx) => {
                xx.partnumber = Hx
              }
            },
            metadata: Xx
          }, ox, ix), (0, Fx.h)(null, xx = {
            value: Hx
          }, hx, {
            kind: "class",
            name: Hx.name,
            metadata: Xx
          }, null, cx), Hx = xx.value, Xx && Object.defineProperty(Hx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          }), (0, Fx.k)(Hx, cx)
        })(), Hx
      })();
    class EJ {
      constructor(xx, Hx) {
        this._object = new uJ(xx, Hx)
      }
      withName(xx) {
        return this._object.name = xx, this
      }
      withThumbnail(xx) {
        return this._object.thumbnail = xx, this
      }
      withProperty(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = xx, this._object.id = Hx, this
      }
      build() {
        return this._object
      }
      reset(xx, Hx) {
        this._object = new uJ(xx, Hx)
      }
    }
    class RJ extends EJ {
      constructor(xx) {
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hJ.model), this._object.content = new mJ
      }
      withComponent(xx, Hx) {
        return this._object.content.component.push(new sJ(xx, Hx)), this
      }
    }
    class UJ extends EJ {
      constructor(xx) {
        super(xx, hJ.model)
      }
      withPostProcessHandlers(xx, Hx) {
        return this._vh = xx, this._th = Hx, this
      }
      withData(xx) {
        return this._object.content = this._buildMesh(xx), this
      }
      withMaterial(xx, Hx) {
        return this._object.pid = xx, this._object.pindex = Hx, this
      }
      _buildMesh(xx) {
        const Hx = this._buildVertices(xx.positions),
          Ox = this._buildTriangle(xx.indices);
        return new dJ(Hx, Ox)
      }
      _buildVertices(xx) {
        const Hx = new GJ;
        if (xx)
          for (let Ox = 0; Ox < xx.length;) {
            const rx = xx[Ox++],
              Kx = xx[Ox++],
              hx = xx[Ox++];
            let cx = new bJ(rx, Kx, hx);
            this._vh && (cx = this._vh(cx)), Hx.vertex.push(cx)
          }
        return Hx
      }
      _buildTriangle(xx) {
        const Hx = new MJ;
        if (xx)
          for (let Ox = 0; Ox < xx.length;) {
            const rx = xx[Ox++],
              Kx = xx[Ox++],
              hx = xx[Ox++];
            let cx = new QJ(rx, Kx, hx);
            this._th && (cx = this._th(cx)), Hx.triangle.push(cx)
          }
        return Hx
      }
    }
    class qJ {
      constructor(xx) {
        this._m = new nJ(xx)
      }
      withColor(xx, Hx) {
        this._m.base = this._m.base ?? [];
        let Ox = this._m.base.find((Hx => Hx.name.toLowerCase() === xx.toLowerCase()));
        return Ox ? (Ox.displaycolor = this._rgbaToHex(Hx), this) : (Ox = new lJ(xx, this._rgbaToHex(Hx)), this._m.base.push(Ox), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(xx) {
        const Hx = xx => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(xx, 1 / 2.2)))),
          Ox = Hx(xx.r).toString(16).padStart(2, "0").toUpperCase(),
          rx = Hx(xx.g).toString(16).padStart(2, "0").toUpperCase(),
          Kx = Hx(xx.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof xx.a) {
          return `#${Ox}${rx}${Kx}${Math.round(Math.min(255,Math.max(0,255*xx.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${Ox}${rx}${Kx}`
      }
    }
    class LJ {
      constructor() {
        this._model = new zJ, this._objects = new Map
      }
      withMetaData(xx, Hx, Ox, rx) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new WJ(xx, Hx, Ox, rx)), this
      }
      withMaterial(xx) {
        return xx instanceof qJ && (xx = xx.build()), xx && (this._model.resources = this._model.resources ?? new FJ, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(xx)), this
      }
      withMesh(xx) {
        return xx instanceof UJ && (xx = xx.build()), this._model.resources = this._model.resources ?? new FJ, this._model.resources.object.push(xx), this
      }
      withComponents(xx) {
        return xx instanceof RJ && (xx = xx.build()), this._model.resources = this._model.resources ?? new FJ, this._model.resources.object.push(xx), this
      }
      withBuild(xx, Hx, Ox) {
        return this._model.build = this._model.build ?? new eJ, this._model.build.item?.push(new pJ(xx, Hx, Ox)), this
      }
      withUnit(xx) {
        return this._model.unit = xx, this
      }
      reset() {
        return this._model = new zJ, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    LJ.KnownMetaSet = new Set(zJ.KnownMeta.map((xx => xx.toLowerCase())));
    class VJ {
      withContentType(xx) {
        this._cts || (this._cts = new jJ);
        const Hx = this._cts.items;
        return Hx.some((Hx => Hx.ext === xx.ext && Hx.ct === xx.ct)) || Hx.push(xx), this
      }
      withRelationship(xx) {
        this._rs || (this._rs = new AJ);
        const Hx = this._rs.items;
        return Hx.some((Hx => Hx.id === xx.id)) || Hx.push(xx), this.withContentType(new NJ("rels", tJ.Relationships)), this
      }
      withModel(xx) {
        return xx instanceof LJ && (xx = xx.build()), this._m = xx, this.withContentType(new NJ("model", tJ.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const xx = `${DJ}${oJ}`;
        if (!this._rs) {
          const Hx = `/${xx}`;
          this.withRelationship(new fJ("rel0", IJ.ThreeDimModel, Hx))
        }
        return new TJ(this._cts, this._rs, this._m)
      }
    }
    class wJ {
      constructor(xx) {
        this._o = xx
      }
      get options() {
        return this._o
      }
      async serializeAsync(xx) {
        const Hx = await this.ensureZipLibReadyAsync();
        if (!Hx) return;
        const Ox = Hx.Zip,
          rx = Hx.ZipDeflate;
        if (!Ox || !rx) throw new Error("fflate Zip / ZipDeflate not available");
        const Kx = function(xx, Hx, Ox) {
          const Kx = new rx(Hx, {
            level: 6
          });
          xx.add(Kx);
          const hx = function(xx) {
              return {
                push: (Hx, Ox) => xx.push(Hx, Ox)
              }
            }(Kx),
            cx = new HJ(hx),
            Jx = new vc(cx).dec("1.0", "UTF-8");
          new Cc(Jx).serialize(Ox), cx.finish()
        };
        for (var hx = arguments.length, cx = new Array(hx > 1 ? hx - 1 : 0), Jx = 1; Jx < hx; Jx++) cx[Jx - 1] = arguments[Jx];
        const tx = this.toDocument(...cx);
        if (!tx) return;
        const Sx = new Ox(xx);
        Kx(Sx, XJ, tx.contentTypes), Kx(Sx, `${SJ}${iJ}`, tx.relationships), Kx(Sx, `${DJ}${oJ}`, tx.model), Sx.end()
      }
      toDocument() {
        const xx = (new LJ).withUnit(this._o?.unit ?? KJ.millimeter);
        if (this.options.metadata)
          for (const Kx in this.options.metadata) xx.withMetaData(Kx, this.options.metadata[Kx]);
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return (new VJ).withModel(this.toModel(xx, ...Ox)).build()
      }
    }
    class BJ {
      static async SerializeToMemoryAsync(xx) {
        const Hx = new Array;
        let Ox = 0;
        for (var rx = arguments.length, Kx = new Array(rx > 1 ? rx - 1 : 0), hx = 1; hx < rx; hx++) Kx[hx - 1] = arguments[hx];
        if (await xx.serializeAsync((function(xx, rx, Kx) {
            Hx.push(rx), Ox += rx.length
          }), ...Kx), !Ox) return;
        const cx = new Uint8Array(Ox);
        let Jx = 0;
        for (const tx of Hx) cx.set(tx, Jx), Jx += tx.length;
        return cx
      }
    }
    class ZJ {}
    ZJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class gJ {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = xx, this._to = Hx, this._step = Ox, this._i = xx
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const xx = this._i;
        return this._i += this._step, xx
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class CJ extends wJ {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...CJ.DefaultOptions,
          ...xx
        })
      }
      toModel(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        Ox = Ox.filter((xx => xx instanceof Sr.e || xx instanceof Xx.e));
        const Kx = new gJ,
          hx = xx,
          cx = new Map,
          Jx = this.options.exportInstances ? [] : null;
        for (let tx = 0; tx < Ox.length; tx++) {
          const xx = Ox[tx];
          if (xx instanceof Xx.e) {
            Jx?.push(xx);
            continue
          }
          const Hx = xx.name || `mesh${tx}`,
            rx = xx.getWorldMatrix(),
            Sx = this._handleBabylonTo3mfMatrixTransformToRef(rx, aJ.Zero()),
            Dx = xx.YG;
          if (void 0 === Dx) continue;
          const ox = 1 == Dx.length;
          for (let Ox = 0; Ox < Dx.length; Ox++) {
            const rx = Dx[Ox],
              Jx = this._extractSubMesh(xx, rx);
            if (Jx) {
              const xx = ox ? `${Hx}` : `${Hx}_${Ox}`,
                tx = new UJ(Kx.next()).withData(Jx).withName(xx).build();
              hx.withMesh(tx), hx.withBuild(tx.id, Sx), cx.set(rx, tx)
            }
          }
        }
        if (Jx && Jx.length) {
          const xx = this._groupBy(Jx, (xx => xx.mtx));
          for (const [Hx, Ox] of Array.from(xx.entries()))
            if (Ox && Ox.length)
              for (let xx = 0; xx < Ox.length; xx++) {
                const rx = Ox[xx].getWorldMatrix(),
                  Kx = Hx.YG;
                for (let xx = 0; xx < Kx.length; xx++) {
                  const Hx = Kx[xx],
                    Ox = cx.get(Hx);
                  Ox && hx.withBuild(Ox.id, this._handleBabylonTo3mfMatrixTransformToRef(rx, aJ.Zero()))
                }
              }
        }
        return hx.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const xx = globalThis;
          return xx.fflate || await Kx.Tools.LoadScriptAsync(ZJ.FFLATEUrl), xx.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(xx, Hx) {
        const Ox = xx.thx();
        if (!Ox) return;
        const rx = xx.getVerticesData(CJ._PositionKind);
        if (!rx) return;
        if (0 == Hx.indexStart && Hx.indexCount == Ox.length) return {
          positions: rx,
          indices: Ox
        };
        const Kx = Hx.indexStart,
          hx = new Map,
          cx = [],
          Jx = new Uint32Array(Hx.indexCount);
        for (let tx = 0; tx < Hx.indexCount; tx++) {
          const xx = Ox[Kx + tx];
          let Hx = hx.get(xx);
          if (void 0 === Hx) {
            Hx = hx.size, hx.set(xx, Hx);
            const Ox = 3 * xx;
            cx.push(rx[Ox], rx[Ox + 1], rx[Ox + 2])
          }
          Jx[tx] = Hx
        }
        return {
          positions: new Float32Array(cx),
          indices: Jx
        }
      }
      _groupBy(xx, Hx) {
        const Ox = new Map;
        for (const rx of xx) {
          const xx = Hx(rx),
            Kx = Ox.get(xx);
          Kx ? Kx.push(rx) : Ox.set(xx, [rx])
        }
        return Ox
      }
      _handleBabylonTo3mfMatrixTransformToRef(xx, Hx) {
        const Ox = xx.multiplyToRef(CJ._R_BJS_TO_3MF, px.b.Zero()).m;
        return Hx.values = [Ox[0], Ox[1], Ox[2], Ox[4], Ox[5], Ox[6], Ox[8], Ox[9], Ox[10], Ox[12], Ox[13], Ox[14]], Hx
      }
    }
    CJ.DefaultOptions = {
      unit: KJ.meter,
      exportInstances: !1
    }, CJ._PositionKind = "position", CJ._R_BJS_TO_3MF = px.b.RotationX(Math.PI / 2).multiply(px.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);