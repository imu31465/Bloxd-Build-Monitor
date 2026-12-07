export const id = 296;
export const ids = [296, 301];
export const modules = {
  57266: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(57191),
      Px = gx(44114);
    let Ux = !1;

    function bx() {
      Ux || (Ux = !0, Px.d.prototype._sphericalPolynomialTargetSize = 0, Px.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Px.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Zx.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((xx => {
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
  40777: (xx, px, gx) => {
    gx.d(px, {
      Color3: () => Zx.b,
      b: () => Zx.c
    });
    var Zx = gx(40779);
    (0, Zx.d)()
  },
  41373: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41376);
    class Px {
      static GetPlanes(xx) {
        const px = [];
        for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
        return Px.GetPlanesToRef(xx, px), px
      }
      static GetNearPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
      }
      static GetFarPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[2], px.normal.y = gx[7] - gx[6], px.normal.z = gx[11] - gx[10], px.d = gx[15] - gx[14], px.normalize()
      }
      static GetLeftPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[0], px.normal.y = gx[7] + gx[4], px.normal.z = gx[11] + gx[8], px.d = gx[15] + gx[12], px.normalize()
      }
      static GetRightPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[0], px.normal.y = gx[7] - gx[4], px.normal.z = gx[11] - gx[8], px.d = gx[15] - gx[12], px.normalize()
      }
      static GetTopPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[1], px.normal.y = gx[7] - gx[5], px.normal.z = gx[11] - gx[9], px.d = gx[15] - gx[13], px.normalize()
      }
      static GetBottomPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[1], px.normal.y = gx[7] + gx[5], px.normal.z = gx[11] + gx[9], px.d = gx[15] + gx[13], px.normalize()
      }
      static GetPlanesToRef(xx, px) {
        Px.GetNearPlaneToRef(xx, px[0]), Px.GetFarPlaneToRef(xx, px[1]), Px.GetLeftPlaneToRef(xx, px[2]), Px.GetRightPlaneToRef(xx, px[3]), Px.GetTopPlaneToRef(xx, px[4]), Px.GetBottomPlaneToRef(xx, px[5])
      }
      static IsPointInFrustum(xx, px) {
        for (let gx = 0; gx < 6; gx++)
          if (px[gx].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  41376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx, Px) {
        this.normal = new Zx.o(xx, px, gx), this.d = Px
      }
      dbx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let px = 0;
        return 0 !== xx && (px = 1 / xx), this.normal.x *= px, this.normal.y *= px, this.normal.z *= px, this.d *= px, this
      }
      transform(xx) {
        const px = Px._TmpMatrix;
        xx.invertToRef(px);
        const gx = px.m,
          Zx = this.normal.x,
          Ux = this.normal.y,
          bx = this.normal.z,
          Fx = this.d,
          fx = Zx * gx[0] + Ux * gx[1] + bx * gx[2] + Fx * gx[3],
          zx = Zx * gx[4] + Ux * gx[5] + bx * gx[6] + Fx * gx[7],
          kx = Zx * gx[8] + Ux * gx[9] + bx * gx[10] + Fx * gx[11],
          sx = Zx * gx[12] + Ux * gx[13] + bx * gx[14] + Fx * gx[15];
        return new Px(fx, zx, kx, sx)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, px, gx) {
        const Zx = px.x - xx.x,
          Px = px.y - xx.y,
          Ux = px.z - xx.z,
          bx = gx.x - xx.x,
          Fx = gx.y - xx.y,
          fx = gx.z - xx.z,
          zx = Px * fx - Ux * Fx,
          kx = Ux * bx - Zx * fx,
          sx = Zx * Fx - Px * bx,
          ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
        let wx;
        return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, px) {
        return Zx.o.Dot(this.normal, xx) <= px
      }
      signedDistanceTo(xx) {
        return Zx.o.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Px(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, px, gx) {
        const Zx = new Px(0, 0, 0, 0);
        return Zx.copyFromPoints(xx, px, gx), Zx
      }
      static FromPositionAndNormal(xx, px) {
        const gx = new Px(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, px, gx)
      }
      static FromPositionAndNormalToRef(xx, px, gx) {
        return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, px, gx) {
        const Px = -(px.x * xx.x + px.y * xx.y + px.z * xx.z);
        return Zx.o.Dot(gx, px) + Px
      }
    }
    Px._TmpMatrix = Zx.b.Identity()
  },
  40660: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Matrix: () => Zx.b,
      Quaternion: () => Zx.d,
      RegisterMathVector: () => Zx.g,
      TmpVectors: () => Zx.i,
      Vector2: () => Zx.m,
      rN: () => Zx.o,
      Vector4: () => Zx.s
    });
    var Zx = gx(40666);
    (0, Zx.g)()
  },
  41721: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx, Zx) {
        this.x = xx, this.y = px, this.width = gx, this.height = Zx
      }
      toGlobal(xx, px) {
        return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
      }
      toGlobalToRef(xx, px, gx) {
        return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
      }
      clone() {
        return new Zx(this.x, this.y, this.width, this.height)
      }
    }
  },
  57191: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(44107),
      bx = gx(40670),
      Fx = gx(40779);
    class fx {
      constructor(xx, px, gx, Zx) {
        this.name = xx, this.worldAxisForNormal = px, this.worldAxisForFileX = gx, this.worldAxisForFileY = Zx
      }
    }
    class zx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.pG()?.uN().flushFramebuffer();
        const px = xx.getSize().width,
          gx = xx._sphericalPolynomialTargetSize,
          Zx = gx > 0 ? this._NearestPow2Floor(gx) : 0,
          Px = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          Ux = Zx > 0 && Zx < px && Px,
          bx = Ux ? Math.max(0, Math.round(Math.log2(px / Zx))) : 0,
          Fx = Ux ? Math.max(1, Math.floor(px / Math.pow(2, bx))) : px,
          fx = xx.readPixels(0, bx, void 0, !1),
          zx = xx.readPixels(1, bx, void 0, !1);
        let kx, sx;
        xx.isRenderTarget ? (kx = xx.readPixels(3, bx, void 0, !1), sx = xx.readPixels(2, bx, void 0, !1)) : (kx = xx.readPixels(2, bx, void 0, !1), sx = xx.readPixels(3, bx, void 0, !1));
        const ax = xx.readPixels(4, bx, void 0, !1),
          wx = xx.readPixels(5, bx, void 0, !1),
          Nx = xx.gammaSpace,
          lx = Zx > 0 && Zx < px && !Ux;
        return new Promise((xx => {
          Promise.all([zx, fx, kx, sx, ax, wx]).then((gx => {
            let [Px, Ux, bx, fx, zx, kx] = gx, sx = Fx;
            if (lx) {
              const xx = 4;
              Px = this._DownsampleFace(Px, px, Zx, xx), Ux = this._DownsampleFace(Ux, px, Zx, xx), bx = this._DownsampleFace(bx, px, Zx, xx), fx = this._DownsampleFace(fx, px, Zx, xx), zx = this._DownsampleFace(zx, px, Zx, xx), kx = this._DownsampleFace(kx, px, Zx, xx), sx = Zx
            }
            const ax = {
              size: sx,
              right: Ux,
              left: Px,
              up: bx,
              down: fx,
              front: zx,
              back: kx,
              format: 5,
              type: Px instanceof Float32Array ? 1 : 0,
              gammaSpace: Nx
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(ax))
          }))
        }))
      }
      static _AreaElement(xx, px) {
        return Math.atan2(xx * px, Math.sqrt(xx * xx + px * px + 1))
      }
      static _DownsampleFace(xx, px, gx, Zx) {
        const Px = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          Ux = gx * gx * Zx,
          bx = new Float32Array(Ux),
          Fx = px / gx,
          fx = 1 / (Fx * Fx);
        for (let kx = 0; kx < gx; kx++) {
          const xx = Math.floor(kx * Fx),
            Ux = Math.floor((kx + 1) * Fx);
          for (let zx = 0; zx < gx; zx++) {
            const sx = Math.floor(zx * Fx),
              ax = Math.floor((zx + 1) * Fx),
              wx = (kx * gx + zx) * Zx;
            for (let gx = 0; gx < Zx; gx++) {
              let Fx = 0;
              for (let bx = xx; bx < Ux; bx++)
                for (let xx = sx; xx < ax; xx++) Fx += Px[(bx * px + xx) * Zx + gx];
              bx[wx + gx] = Fx * fx
            }
          }
        }
        if (xx instanceof Float32Array) return bx;
        const zx = new(0, xx.constructor)(Ux);
        for (let kx = 0; kx < Ux; kx++) zx[kx] = bx[kx] + .5 | 0;
        return zx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = px > 0 ? this._NearestPow2Floor(px) : 0;
        if (gx > 0 && xx.size > gx) {
          const px = 5 === xx.format ? 4 : 3,
            Zx = ["right", "left", "up", "down", "front", "back"],
            Px = {};
          for (const Ux of Zx) Px[Ux] = this._DownsampleFace(xx[Ux], xx.size, gx, px);
          xx = {
            ...xx,
            ...Px,
            size: gx
          }
        }
        const Zx = new Ux.b;
        let fx = 0;
        const zx = 2 / xx.size,
          kx = zx,
          sx = .5 * zx,
          ax = sx - 1;
        for (let Ux = 0; Ux < 6; Ux++) {
          const px = this._FileFaces[Ux],
            gx = xx[px.name];
          let wx = ax;
          const Nx = 5 === xx.format ? 4 : 3;
          for (let Ux = 0; Ux < xx.size; Ux++) {
            let lx = ax;
            for (let kx = 0; kx < xx.size; kx++) {
              const ax = px.worldAxisForFileX.scale(lx).add(px.worldAxisForFileY.scale(wx)).add(px.worldAxisForNormal);
              ax.normalize();
              const Ix = this._AreaElement(lx - sx, wx - sx) - this._AreaElement(lx - sx, wx + sx) - this._AreaElement(lx + sx, wx - sx) + this._AreaElement(lx + sx, wx + sx);
              let cx = gx[Ux * xx.size * Nx + kx * Nx + 0],
                vx = gx[Ux * xx.size * Nx + kx * Nx + 1],
                dx = gx[Ux * xx.size * Nx + kx * Nx + 2];
              isNaN(cx) && (cx = 0), isNaN(vx) && (vx = 0), isNaN(dx) && (dx = 0), 0 === xx.type && (cx /= 255, vx /= 255, dx /= 255), xx.gammaSpace && (cx = Math.pow((0, Px.Clamp)(cx), bx.i), vx = Math.pow((0, Px.Clamp)(vx), bx.i), dx = Math.pow((0, Px.Clamp)(dx), bx.i));
              const Yx = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(cx, vx, dx);
                if (xx > Yx) {
                  const px = Yx / xx;
                  cx *= px, vx *= px, dx *= px
                }
              } else cx = (0, Px.Clamp)(cx, 0, Yx), vx = (0, Px.Clamp)(vx, 0, Yx), dx = (0, Px.Clamp)(dx, 0, Yx);
              const qx = new Fx.b(cx, vx, dx);
              Zx.addLight(ax, qx, Ix), fx += Ix, lx += zx
            }
            wx += kx
          }
        }
        const wx = 6 * (4 * Math.PI) / 6 / fx;
        return Zx.scaleInPlace(wx), Zx.convertIncidentRadianceToIrradiance(), Zx.convertIrradianceToLambertianRadiance(), Ux.c.FromHarmonics(Zx)
      }
    }
    zx._FileFaces = [new fx("right", new Zx.o(1, 0, 0), new Zx.o(0, 0, -1), new Zx.o(0, -1, 0)), new fx("left", new Zx.o(-1, 0, 0), new Zx.o(0, 0, 1), new Zx.o(0, -1, 0)), new fx("up", new Zx.o(0, 1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, 1)), new fx("down", new Zx.o(0, -1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, -1)), new fx("front", new Zx.o(0, 0, 1), new Zx.o(1, 0, 0), new Zx.o(0, -1, 0)), new fx("back", new Zx.o(0, 0, -1), new Zx.o(-1, 0, 0), new Zx.o(0, -1, 0))], zx.MAX_HDRI_VALUE = 4096, zx.PRESERVE_CLAMPED_COLORS = !1
  },
  57068: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.i,
      g: () => Zx.q
    });
    var Zx = gx(44160);
    (0, Zx.u)()
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  57239: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(57221),
      Px = gx(57245);
    class Ux {
      static ExpandRGBDTexture(xx) {
        const px = xx._texture;
        if (!px || !xx.isRGBD) return;
        const Px = px.uN(),
          Ux = Px.getCaps(),
          bx = px.isReady;
        let Fx = !1;
        Ux.textureHalfFloatRender && Ux.textureHalfFloatLinearFiltering ? (Fx = !0, px.type = 2) : Ux.textureFloatRender && Ux.textureFloatLinearFiltering && (Fx = !0, px.type = 1), Fx && (px.isReady = !1, px._isRGBD = !1, px.invertY = !1);
        const fx = async () => {
          const Ux = Px.isWebGPU,
            bx = Ux ? 1 : 0;
          px.isReady = !1, Ux ? await gx.e(702).then((() => gx(67745))) : await gx.e(684).then((() => gx(67747)));
          const Fx = new Zx.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Px, !1, void 0, px.type, void 0, null, !1, void 0, bx);
          Fx.externalTextureSamplerBinding = !0;
          const fx = Px.createRenderTargetTexture(px.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: px.samplingMode,
            type: px.type,
            format: 5
          });
          Fx.onEffectCreatedObservable.addOnce((gx => {
            gx.executeWhenCompiled((() => {
              Fx.onApply = xx => {
                xx._bindTexture("textureSampler", px), xx.setFloat2("scale", 1, 1)
              }, xx.pG()?.postProcessManager.directRender([Fx], fx, !0), Px.restoreDefaultFramebuffer(), Px._releaseTexture(px), Fx && Fx.dispose(), fx._swapAndDie(px), px.isReady = !0
            }))
          }))
        };
        Fx && (bx ? fx() : xx.onLoadObservable.addOnce(fx))
      }
      static async EncodeTextureToRGBD(xx, px) {
        let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return px.uN().isWebGPU ? await gx.e(703).then((() => gx(67767))) : await gx.e(685).then((() => gx(67761))), await (0, Px.e)("rgbdEncode", xx, px, Zx, 1, 5)
      }
    }
  },
  67602: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AsyncLoop: () => Zx.c,
      RegisterTools: () => Zx.d,
      Tools: () => Zx.e,
      className: () => Zx.h
    });
    var Zx = gx(44214);
    (0, Zx.d)()
  },
  57285: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    class Zx {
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
        for (const px of this._workerInfos)
          if (px.idle) return this._execute(px, xx), !0;
        return !1
      }
      _execute(xx, px) {
        xx.idle = !1, xx.workerPromise.then((gx => {
          px(gx, (() => {
            const px = this._pendingActions.shift();
            px ? this._execute(xx, px) : xx.idle = !0
          }))
        }))
      }
    }
    class Px extends Zx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.DefaultOptions;
        super([]), this._maxWorkers = xx, this._createWorkerAsync = px, this._options = gx
      }
      push(xx) {
        if (!this._executeOnIdleWorker(xx))
          if (this._workerInfos.length < this._maxWorkers) {
            const px = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(px), this._execute(px, xx)
          } else this._pendingActions.push(xx)
      }
      _execute(xx, px) {
        xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((gx, Zx) => {
          px(gx, (() => {
            Zx(), xx.idle && (xx.timeoutId = setTimeout((() => {
              xx.workerPromise.then((xx => {
                xx.terminate()
              }));
              const px = this._workerInfos.indexOf(xx); - 1 !== px && this._workerInfos.splice(px, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Px.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67630: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AbstractThreeMfSerializer: () => iF,
      BVHExporter: () => Tb,
      ContentTypeFileName: () => NF,
      DefaultXmlSerializerFormatOptions: () => Mb,
      DefaultXmlSerializerNumberOptions: () => Vb,
      EXT_lights_area: () => cP,
      EXT_mesh_gpu_instancing: () => tZ,
      EXT_texture_avif: () => Ub,
      EXT_texture_webp: () => pb,
      GLTF2Export: () => QZ,
      GLTFData: () => zx,
      GetXmlFieldMeta: () => Qb,
      GetXmlName: () => Kb,
      IsQualifiedName: () => Cb,
      KHR_draco_mesh_compression: () => RZ,
      KHR_interactivity: () => kP,
      KHR_lights_punctual: () => bP,
      KHR_materials_anisotropy: () => qP,
      KHR_materials_clearcoat: () => TP,
      KHR_materials_coat: () => yP,
      KHR_materials_diffuse_roughness: () => KU,
      KHR_materials_diffuse_transmission: () => tP,
      KHR_materials_dispersion: () => GP,
      KHR_materials_emissive_strength: () => rP,
      KHR_materials_fuzz: () => sU,
      KHR_materials_ior: () => RP,
      KHR_materials_iridescence: () => gU,
      KHR_materials_openpbr: () => VU,
      KHR_materials_sheen: () => bU,
      KHR_materials_specular: () => lU,
      KHR_materials_transmission: () => dU,
      KHR_materials_unlit: () => oU,
      KHR_materials_volume: () => HU,
      KHR_materials_volume_scatter: () => yU,
      KHR_texture_basisu: () => jU,
      KHR_texture_transform: () => uU,
      Known3mfRelationshipTypes: () => lF,
      KnownI3mfContentType: () => zF,
      Matrix3d: () => qF,
      MatrixFormatter: () => hF,
      ModelFileName: () => aF,
      NumberFormatter: () => ub,
      OBJExport: () => bx,
      Object3dDirName: () => sF,
      OpenXmlContentTypesNamespace: () => FF,
      OpenXmlRelationshipsNamespace: () => fF,
      RegisterEXT_lights_area: () => dP,
      RegisterEXT_mesh_gpu_instancing: () => VZ,
      RegisterEXT_texture_avif: () => Fb,
      RegisterEXT_texture_webp: () => Zb,
      RegisterKHR_draco_mesh_compression: () => xP,
      RegisterKHR_interactivity: () => aP,
      RegisterKHR_lights_punctual: () => fP,
      RegisterKHR_materials_anisotropy: () => nP,
      RegisterKHR_materials_clearcoat: () => HP,
      RegisterKHR_materials_coat: () => JP,
      RegisterKHR_materials_diffuse_roughness: () => tU,
      RegisterKHR_materials_diffuse_transmission: () => VP,
      RegisterKHR_materials_dispersion: () => uP,
      RegisterKHR_materials_emissive_strength: () => EP,
      RegisterKHR_materials_fuzz: () => wU,
      RegisterKHR_materials_ior: () => xU,
      RegisterKHR_materials_iridescence: () => PU,
      RegisterKHR_materials_openpbr: () => GU,
      RegisterKHR_materials_sheen: () => fU,
      RegisterKHR_materials_specular: () => cU,
      RegisterKHR_materials_transmission: () => qU,
      RegisterKHR_materials_unlit: () => TU,
      RegisterKHR_materials_volume: () => eU,
      RegisterKHR_materials_volume_scatter: () => JU,
      RegisterKHR_texture_basisu: () => AU,
      RegisterKHR_texture_transform: () => rU,
      RelationshipDirName: () => kF,
      RelationshipFileName: () => wF,
      ResolveFormatOptions: () => Sb,
      ResolveNumberOptions: () => Gb,
      STLExport: () => fb,
      ST_ObjectType: () => bF,
      ST_Unit: () => UF,
      StringXmlWriter: () => pF,
      ThreeDimModelNamespace: () => ZF,
      ThreeMf: () => rF,
      ThreeMfBase: () => KF,
      ThreeMfBaseMaterials: () => QF,
      ThreeMfBuild: () => WF,
      ThreeMfComponent: () => JF,
      ThreeMfComponents: () => DF,
      ThreeMfComponentsBuilder: () => VF,
      ThreeMfContentType: () => cF,
      ThreeMfContentTypes: () => IF,
      ThreeMfDocument: () => YF,
      ThreeMfDocumentBuilder: () => uF,
      ThreeMfItem: () => tF,
      ThreeMfMaterialBuilder: () => GF,
      ThreeMfMesh: () => HF,
      ThreeMfMeshBuilder: () => MF,
      ThreeMfMeta: () => oF,
      ThreeMfMetadataGroup: () => LF,
      ThreeMfModel: () => nF,
      ThreeMfModelBuilder: () => SF,
      ThreeMfObject: () => CF,
      ThreeMfObjectBuilder: () => OF,
      ThreeMfRelationship: () => dF,
      ThreeMfRelationships: () => vF,
      ThreeMfResources: () => TF,
      ThreeMfSerializer: () => jF,
      ThreeMfSerializerGlobalConfiguration: () => mF,
      ThreeMfTriangle: () => yF,
      ThreeMfTriangles: () => XF,
      ThreeMfVertex: () => eF,
      ThreeMfVertices: () => BF,
      ToQualifiedString: () => Ob,
      TokenType: () => Ab,
      TriangleSetsNamespace: () => PF,
      USDZExportAsync: () => ob,
      Utf8XmlWriterToBytes: () => gF,
      XmlAttr: () => Db,
      XmlBuilder: () => xF,
      XmlElem: () => Jb,
      XmlIgnore: () => yb,
      XmlName: () => Xb,
      XmlNameToParts: () => tb,
      XmlSerializer: () => jb,
      _ConvertToGLTFPBRMetallicRoughness: () => Tg,
      _SolveMetallic: () => Lg,
      __IGLTFExporterExtension: () => Fx
    });
    var Zx = gx(40660),
      Px = gx(67602),
      Ux = gx(44391);
    class bx {
      static OBJ(xx, px, gx, bx) {
        const Fx = [];
        let fx = 1,
          zx = 1;
        px && (gx || (gx = "mat"), Fx.push("mtllib " + gx + ".mtl"));
        for (let kx = 0; kx < xx.length; kx++) {
          const gx = xx[kx],
            sx = gx.name || `mesh${kx}}`;
          Fx.push(`o ${sx}`);
          let ax = null;
          if (bx) {
            const xx = gx.computeWorldMatrix(!0);
            ax = new Zx.Matrix, xx.invertToRef(ax), gx.bakeTransformIntoVertices(xx)
          }
          if (px) {
            const xx = gx.material;
            xx && Fx.push("usemtl " + xx.id)
          }
          const wx = gx.geometry;
          if (!wx) {
            Px.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Nx = wx.getVerticesData("position"),
            lx = wx.getVerticesData("normal"),
            Ix = wx.getVerticesData("uv"),
            cx = wx.qbx();
          let vx = 0,
            dx = 0;
          if (!Nx || !cx) {
            Px.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const Yx = xx[0].pG().useRightHandedSystem ? 1 : -1;
          for (let xx = 0; xx < Nx.length; xx += 3) Fx.push("v " + Nx[xx] * Yx + " " + Nx[xx + 1] + " " + Nx[xx + 2]), vx++;
          if (null != lx)
            for (let xx = 0; xx < lx.length; xx += 3) Fx.push("vn " + lx[xx] * Yx + " " + lx[xx + 1] + " " + lx[xx + 2]);
          if (null != Ix)
            for (let xx = 0; xx < Ix.length; xx += 2) Fx.push("vt " + Ix[xx] + " " + Ix[xx + 1]), dx++;
          const qx = ["", "", ""],
            hx = (gx.material || gx.pG().defaultMaterial)._getEffectiveOrientation(gx),
            [nx, ox] = hx === Ux.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let xx = 0; xx < cx.length; xx += 3) {
            const px = [String(cx[xx] + fx), String(cx[xx + nx] + fx), String(cx[xx + ox] + fx)],
              gx = [String(cx[xx] + zx), String(cx[xx + nx] + zx), String(cx[xx + ox] + zx)],
              Zx = px,
              Px = null != Ix ? gx : qx,
              Ux = null != lx ? px : qx;
            Fx.push("f " + Zx[0] + "/" + Px[0] + "/" + Ux[0] + " " + Zx[1] + "/" + Px[1] + "/" + Ux[1] + " " + Zx[2] + "/" + Px[2] + "/" + Ux[2])
          }
          bx && ax && gx.bakeTransformIntoVertices(ax), fx += vx, zx += dx
        }
        return Fx.join("\n")
      }
      static MTL(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const gx = [],
          Zx = xx.material;
        gx.push("newmtl " + px), gx.push("  Ns " + Zx.specularPower.toFixed(4)), gx.push("  Ni 1.5000"), gx.push("  d " + Zx.alpha.toFixed(4)), gx.push("  Tr 0.0000"), gx.push("  Tf 1.0000 1.0000 1.0000"), gx.push("  illum 2"), gx.push("  Ka " + Zx.ambientColor.r.toFixed(4) + " " + Zx.ambientColor.g.toFixed(4) + " " + Zx.ambientColor.b.toFixed(4)), gx.push("  Kd " + Zx.diffuseColor.r.toFixed(4) + " " + Zx.diffuseColor.g.toFixed(4) + " " + Zx.diffuseColor.b.toFixed(4)), gx.push("  Ks " + Zx.specularColor.r.toFixed(4) + " " + Zx.specularColor.g.toFixed(4) + " " + Zx.specularColor.b.toFixed(4)), gx.push("  Ke " + Zx.emissiveColor.r.toFixed(4) + " " + Zx.emissiveColor.g.toFixed(4) + " " + Zx.emissiveColor.b.toFixed(4));
        Zx.ambientTexture && gx.push("  map_Ka " + Zx.ambientTexture.name), Zx.diffuseTexture && gx.push("  map_Kd " + Zx.diffuseTexture.name), Zx.specularTexture && gx.push("  map_Ks " + Zx.specularTexture.name), Zx.bumpTexture && gx.push("  map_bump -imfchan z " + Zx.bumpTexture.name), Zx.opacityTexture && gx.push("  map_d " + Zx.opacityTexture.name);
        return gx.join("\n")
      }
    }
    var Fx = 0,
      fx = gx(57068);
    class zx {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const xx in this.files) {
          const px = this.files[xx],
            gx = new Blob([px], {
              type: (0, fx.d)(xx)
            });
          Px.Tools.Download(gx, xx)
        }
      }
    }
    var kx = gx(45242),
      sx = gx(45179),
      ax = gx(57060),
      wx = gx(45191),
      Nx = gx(43953),
      lx = gx(40687),
      Ix = gx(40777),
      cx = gx(40700);
    const vx = cx.HighestCommonFactor,
      dx = {
        ...cx,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: vx
      };
    var Yx = gx(57245),
      qx = gx(45213),
      hx = gx(57018),
      nx = gx(57021),
      ox = gx(57260);
    (0, ox.RegisterDumpTools)();
    var Lx = gx(44117),
      Tx = gx(44122),
      Cx = gx(42401),
      Hx = gx(44223),
      Bx = gx(44572),
      ex = gx(57239);
    let Xx = 0;
    const yx = (xx, px, gx, Zx) => {
        if (!xx[gx]) {
          const Px = xx.useDelayedTextureLoading;
          xx.useDelayedTextureLoading = !1;
          const Ux = xx._blockEntityCollection;
          xx._blockEntityCollection = !1;
          const bx = Bx.e.CreateFromBase64String(px, Zx + Xx++, xx, !0, !1, Bx.e.BILINEAR_SAMPLINGMODE);
          xx._blockEntityCollection = Ux;
          const Fx = xx.uN().getLoadedTexturesCache(),
            fx = Fx.indexOf(bx.getInternalTexture()); - 1 !== fx && Fx.splice(fx, 1), bx.isRGBD = !0, bx.wrapU = Bx.e.CLAMP_ADDRESSMODE, bx.wrapV = Bx.e.CLAMP_ADDRESSMODE, xx[gx] = bx, xx.useDelayedTextureLoading = Px, ex.d.ExpandRGBDTexture(bx);
          const zx = xx.uN().SN.add((() => {
            bx.isRGBD = !0;
            const px = xx.onBeforeRenderObservable.add((() => {
              bx.isReady() && (xx.onBeforeRenderObservable.remove(px), ex.d.ExpandRGBDTexture(bx))
            }))
          }));
          xx.sG.add((() => {
            xx.uN().SN.remove(zx)
          }))
        }
        return xx[gx]
      },
      Dx = xx => yx(xx, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Jx = xx => yx(xx, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Qx = xx => yx(xx, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Kx = gx(44208),
      Wx = gx(40666),
      tx = gx(44259),
      Ox = gx(44389),
      Vx = gx(44466);
    class Mx extends Ox.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Gx = (() => {
      var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
      let kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx = Vx.d,
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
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
        Ox = [];
      return xx = class extends dx {
        get useEnergyConservation() {
          return (0, Lx.b)(this, px, "f")
        }
        set useEnergyConservation(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, Lx.b)(this, gx, "f")
        }
        set useSmithVisibilityHeightCorrelated(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get useSphericalHarmonics() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set useSphericalHarmonics(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, Lx.b)(this, Px, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(xx) {
          (0, Lx.d)(this, Px, xx, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, Lx.b)(this, Ux, "f")
        }
        set mixIblRadianceWithIrradiance(xx) {
          (0, Lx.d)(this, Ux, xx, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, Lx.b)(this, bx, "f")
        }
        set useLegacySpecularEnergyConservation(xx) {
          (0, Lx.d)(this, bx, xx, "f")
        }
        get baseDiffuseModel() {
          return (0, Lx.b)(this, Fx, "f")
        }
        set baseDiffuseModel(xx) {
          (0, Lx.d)(this, Fx, xx, "f")
        }
        get dielectricSpecularModel() {
          return (0, Lx.b)(this, fx, "f")
        }
        set dielectricSpecularModel(xx) {
          (0, Lx.d)(this, fx, xx, "f")
        }
        get conductorSpecularModel() {
          return (0, Lx.b)(this, zx, "f")
        }
        set conductorSpecularModel(xx) {
          (0, Lx.d)(this, zx, xx, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(kx) {
          let sx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(kx, "PBRBRDF", 90, new Mx, sx), this._useEnergyConservation = xx.DEFAULT_USE_ENERGY_CONSERVATION, px.set(this, (0, Lx.l)(this, Yx, xx.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, Lx.l)(this, qx), xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), gx.set(this, (0, Lx.l)(this, hx, xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, Lx.l)(this, nx), xx.DEFAULT_USE_SPHERICAL_HARMONICS), Zx.set(this, (0, Lx.l)(this, ox, xx.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, Lx.l)(this, Cx), xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Px.set(this, (0, Lx.l)(this, Hx, xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, Lx.l)(this, Bx), xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Ux.set(this, (0, Lx.l)(this, ex, xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, Lx.l)(this, Xx), xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), bx.set(this, (0, Lx.l)(this, yx, xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, Lx.l)(this, Dx), xx.DEFAULT_DIFFUSE_MODEL), Fx.set(this, (0, Lx.l)(this, Jx, xx.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, Lx.l)(this, Qx), xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL), fx.set(this, (0, Lx.l)(this, Kx, xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, Lx.l)(this, Wx), xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL), zx.set(this, (0, Lx.l)(this, tx, xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, Lx.l)(this, Ox), this._internalMarkAllSubMeshesAsMiscDirty = kx._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(xx) {
          xx.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, xx.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, xx.SPHERICAL_HARMONICS = this._useSphericalHarmonics, xx.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, xx.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, xx.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, xx.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, xx.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, xx.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, Px = new WeakMap, Ux = new WeakMap, bx = new WeakMap, Fx = new WeakMap, fx = new WeakMap, zx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(dx[Symbol.metadata] ?? null) : void 0;
        kx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], sx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], ax = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], wx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], Nx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], lx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], Ix = [(0, Tx.L)("baseDiffuseModel"), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], cx = [(0, Tx.L)("dielectricSpecularModel"), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], vx = [(0, Tx.L)("conductorSpecularModel"), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], (0, Lx.h)(xx, null, kx, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useEnergyConservation" in xx,
            get: xx => xx.useEnergyConservation,
            set: (xx, px) => {
              xx.useEnergyConservation = px
            }
          },
          metadata: px
        }, Yx, qx), (0, Lx.h)(xx, null, sx, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSmithVisibilityHeightCorrelated" in xx,
            get: xx => xx.useSmithVisibilityHeightCorrelated,
            set: (xx, px) => {
              xx.useSmithVisibilityHeightCorrelated = px
            }
          },
          metadata: px
        }, hx, nx), (0, Lx.h)(xx, null, ax, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSphericalHarmonics" in xx,
            get: xx => xx.useSphericalHarmonics,
            set: (xx, px) => {
              xx.useSphericalHarmonics = px
            }
          },
          metadata: px
        }, ox, Cx), (0, Lx.h)(xx, null, wx, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSpecularGlossinessInputEnergyConservation" in xx,
            get: xx => xx.useSpecularGlossinessInputEnergyConservation,
            set: (xx, px) => {
              xx.useSpecularGlossinessInputEnergyConservation = px
            }
          },
          metadata: px
        }, Hx, Bx), (0, Lx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: xx => "mixIblRadianceWithIrradiance" in xx,
            get: xx => xx.mixIblRadianceWithIrradiance,
            set: (xx, px) => {
              xx.mixIblRadianceWithIrradiance = px
            }
          },
          metadata: px
        }, ex, Xx), (0, Lx.h)(xx, null, lx, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLegacySpecularEnergyConservation" in xx,
            get: xx => xx.useLegacySpecularEnergyConservation,
            set: (xx, px) => {
              xx.useLegacySpecularEnergyConservation = px
            }
          },
          metadata: px
        }, yx, Dx), (0, Lx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseModel" in xx,
            get: xx => xx.baseDiffuseModel,
            set: (xx, px) => {
              xx.baseDiffuseModel = px
            }
          },
          metadata: px
        }, Jx, Qx), (0, Lx.h)(xx, null, cx, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "dielectricSpecularModel" in xx,
            get: xx => xx.dielectricSpecularModel,
            set: (xx, px) => {
              xx.dielectricSpecularModel = px
            }
          },
          metadata: px
        }, Kx, Wx), (0, Lx.h)(xx, null, vx, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: xx => "conductorSpecularModel" in xx,
            get: xx => xx.conductorSpecularModel,
            set: (xx, px) => {
              xx.conductorSpecularModel = px
            }
          },
          metadata: px
        }, tx, Ox), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx.DEFAULT_USE_ENERGY_CONSERVATION = !0, xx.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, xx.DEFAULT_USE_SPHERICAL_HARMONICS = !0, xx.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, xx.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, xx.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, xx.DEFAULT_DIFFUSE_MODEL = 0, xx.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, xx.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, xx
    })();
    var Sx = gx(44381),
      ux = gx(40779),
      ix = gx(44383),
      rx = gx(44231),
      mx = gx(44447),
      Ex = gx(44442),
      jx = gx(44455),
      Rx = gx(44430);
    class Ax extends Ox.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let xp = (() => {
      var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
      let kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox = Vx.d,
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
        Mx = [],
        Gx = [],
        Sx = [],
        ix = [],
        rx = [],
        mx = [],
        jx = [],
        xp = [],
        pp = [],
        gp = [],
        Zp = [],
        Pp = [],
        Up = [],
        bp = [],
        Fp = [];
      return xx = class extends ox {
        get isEnabled() {
          return (0, Lx.b)(this, px, "f")
        }
        set isEnabled(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get indexOfRefraction() {
          return (0, Lx.b)(this, gx, "f")
        }
        set indexOfRefraction(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get texture() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set texture(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Lx.b)(this, Px, "f")
        }
        set useRoughnessFromMainTexture(xx) {
          (0, Lx.d)(this, Px, xx, "f")
        }
        get textureRoughness() {
          return (0, Lx.b)(this, Ux, "f")
        }
        set textureRoughness(xx) {
          (0, Lx.d)(this, Ux, xx, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, Lx.b)(this, bx, "f")
        }
        set remapF0OnInterfaceChange(xx) {
          (0, Lx.d)(this, bx, xx, "f")
        }
        get bumpTexture() {
          return (0, Lx.b)(this, Fx, "f")
        }
        set bumpTexture(xx) {
          (0, Lx.d)(this, Fx, xx, "f")
        }
        get isTintEnabled() {
          return (0, Lx.b)(this, fx, "f")
        }
        set isTintEnabled(xx) {
          (0, Lx.d)(this, fx, xx, "f")
        }
        get tintTexture() {
          return (0, Lx.b)(this, zx, "f")
        }
        set tintTexture(xx) {
          (0, Lx.d)(this, zx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(kx) {
          let sx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(kx, "PBRClearCoat", 100, new Ax, sx), this._isEnabled = !1, px.set(this, (0, Lx.l)(this, Cx, !1)), this.intensity = ((0, Lx.l)(this, Hx), (0, Lx.l)(this, Bx, 1)), this.roughness = ((0, Lx.l)(this, ex), (0, Lx.l)(this, Xx, 0)), this._indexOfRefraction = ((0, Lx.l)(this, yx), xx._DefaultIndexOfRefraction), gx.set(this, (0, Lx.l)(this, Dx, xx._DefaultIndexOfRefraction)), this._texture = ((0, Lx.l)(this, Jx), null), Zx.set(this, (0, Lx.l)(this, Qx, null)), this._useRoughnessFromMainTexture = ((0, Lx.l)(this, Kx), !0), Px.set(this, (0, Lx.l)(this, Wx, !0)), this._textureRoughness = ((0, Lx.l)(this, tx), null), Ux.set(this, (0, Lx.l)(this, Ox, null)), this._remapF0OnInterfaceChange = ((0, Lx.l)(this, Mx), !0), bx.set(this, (0, Lx.l)(this, Gx, !0)), this._bumpTexture = ((0, Lx.l)(this, Sx), null), Fx.set(this, (0, Lx.l)(this, ix, null)), this._isTintEnabled = ((0, Lx.l)(this, rx), !1), fx.set(this, (0, Lx.l)(this, mx, !1)), this.tintColor = ((0, Lx.l)(this, jx), (0, Lx.l)(this, xp, ux.b.White())), this.tintColorAtDistance = ((0, Lx.l)(this, pp), (0, Lx.l)(this, gp, 1)), this.tintThickness = ((0, Lx.l)(this, Zp), (0, Lx.l)(this, Pp, 1)), this._tintTexture = ((0, Lx.l)(this, Up), null), zx.set(this, (0, Lx.l)(this, bp, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Lx.l)(this, Fp), this._internalMarkAllSubMeshesAsTexturesDirty = kx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, px, gx) {
          if (!this._isEnabled) return !0;
          const Zx = this._material._disableBumpMap;
          if (xx._areTexturesDirty && px.texturesEnabled) {
            if (this._texture && Ex.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ex.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (gx.getCaps().standardDerivatives && this._bumpTexture && Ex.b.ClearCoatBumpTextureEnabled && !Zx && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Ex.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(px, gx) {
          this._isEnabled ? (px.CLEARCOAT = !0, px.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, px.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, px._areTexturesDirty && gx.texturesEnabled && (this._texture && Ex.b.ClearCoatTextureEnabled ? (0, Rx._)(this._texture, px, "CLEARCOAT_TEXTURE") : px.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Ex.b.ClearCoatTextureEnabled ? (0, Rx._)(this._textureRoughness, px, "CLEARCOAT_TEXTURE_ROUGHNESS") : px.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Ex.b.ClearCoatBumpTextureEnabled ? (0, Rx._)(this._bumpTexture, px, "CLEARCOAT_BUMP") : px.CLEARCOAT_BUMP = !1, px.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === xx._DefaultIndexOfRefraction, this._isTintEnabled ? (px.CLEARCOAT_TINT = !0, this._tintTexture && Ex.b.ClearCoatTintTextureEnabled ? ((0, Rx._)(this._tintTexture, px, "CLEARCOAT_TINT_TEXTURE"), px.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : px.CLEARCOAT_TINT_TEXTURE = !1) : (px.CLEARCOAT_TINT = !1, px.CLEARCOAT_TINT_TEXTURE = !1))) : (px.CLEARCOAT = !1, px.CLEARCOAT_TEXTURE = !1, px.CLEARCOAT_TEXTURE_ROUGHNESS = !1, px.CLEARCOAT_BUMP = !1, px.CLEARCOAT_TINT = !1, px.CLEARCOAT_TINT_TEXTURE = !1, px.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, px.CLEARCOAT_DEFAULTIOR = !1, px.CLEARCOAT_TEXTUREDIRECTUV = 0, px.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, px.CLEARCOAT_BUMPDIRECTUV = 0, px.CLEARCOAT_REMAP_F0 = !1, px.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, px.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(xx, px, gx, Zx) {
          if (!this._isEnabled) return;
          const Px = Zx.materialDefines,
            Ux = this._material.isFrozen,
            bx = this._material._disableBumpMap,
            Fx = this._material._invertNormalMapX,
            fx = this._material._invertNormalMapY;
          if (!xx.useUbo || !Ux || !xx.isSync) {
            (this._texture || this._textureRoughness) && Ex.b.ClearCoatTextureEnabled && (xx.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Rx.A)(this._texture, xx, "clearCoat"), this._textureRoughness && !Px.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Rx.A)(this._textureRoughness, xx, "clearCoatRoughness")), this._bumpTexture && gx.getCaps().standardDerivatives && Ex.b.ClearCoatTextureEnabled && !bx && (xx.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, Rx.A)(this._bumpTexture, xx, "clearCoatBump"), px._mirroredCameraPosition ? xx.updateFloat2("vClearCoatTangentSpaceParams", Fx ? 1 : -1, fx ? 1 : -1) : xx.updateFloat2("vClearCoatTangentSpaceParams", Fx ? -1 : 1, fx ? -1 : 1)), this._tintTexture && Ex.b.ClearCoatTintTextureEnabled && (xx.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, Rx.A)(this._tintTexture, xx, "clearCoatTint")), xx.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Zx = 1 - this._indexOfRefraction,
              Ux = 1 + this._indexOfRefraction,
              zx = Math.pow(-Zx / Ux, 2),
              kx = 1 / this._indexOfRefraction;
            xx.updateFloat4("vClearCoatRefractionParams", zx, kx, Zx, Ux), this._isTintEnabled && (xx.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), xx.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          px.texturesEnabled && (this._texture && Ex.b.ClearCoatTextureEnabled && xx.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Px.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Ex.b.ClearCoatTextureEnabled && xx.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && gx.getCaps().standardDerivatives && Ex.b.ClearCoatBumpTextureEnabled && !bx && xx.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Ex.b.ClearCoatTintTextureEnabled && xx.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(xx, px, gx) {
          return xx.CLEARCOAT_BUMP && px.addFallback(gx++, "CLEARCOAT_BUMP"), xx.CLEARCOAT_TINT && px.addFallback(gx++, "CLEARCOAT_TINT"), xx.CLEARCOAT && px.addFallback(gx++, "CLEARCOAT"), gx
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
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, Px = new WeakMap, Ux = new WeakMap, bx = new WeakMap, Fx = new WeakMap, fx = new WeakMap, zx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(ox[Symbol.metadata] ?? null) : void 0;
        kx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], sx = [(0, Tx.L)()], ax = [(0, Tx.L)()], wx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], lx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], cx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], vx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], dx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Yx = [(0, Tx.p)()], qx = [(0, Tx.L)()], hx = [(0, Tx.L)()], nx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], (0, Lx.h)(xx, null, kx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: px
        }, Cx, Hx), (0, Lx.h)(xx, null, wx, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, px) => {
              xx.indexOfRefraction = px
            }
          },
          metadata: px
        }, Dx, Jx), (0, Lx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, px) => {
              xx.texture = px
            }
          },
          metadata: px
        }, Qx, Kx), (0, Lx.h)(xx, null, lx, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMainTexture" in xx,
            get: xx => xx.useRoughnessFromMainTexture,
            set: (xx, px) => {
              xx.useRoughnessFromMainTexture = px
            }
          },
          metadata: px
        }, Wx, tx), (0, Lx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRoughness" in xx,
            get: xx => xx.textureRoughness,
            set: (xx, px) => {
              xx.textureRoughness = px
            }
          },
          metadata: px
        }, Ox, Mx), (0, Lx.h)(xx, null, cx, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: xx => "remapF0OnInterfaceChange" in xx,
            get: xx => xx.remapF0OnInterfaceChange,
            set: (xx, px) => {
              xx.remapF0OnInterfaceChange = px
            }
          },
          metadata: px
        }, Gx, Sx), (0, Lx.h)(xx, null, vx, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpTexture" in xx,
            get: xx => xx.bumpTexture,
            set: (xx, px) => {
              xx.bumpTexture = px
            }
          },
          metadata: px
        }, ix, rx), (0, Lx.h)(xx, null, dx, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isTintEnabled" in xx,
            get: xx => xx.isTintEnabled,
            set: (xx, px) => {
              xx.isTintEnabled = px
            }
          },
          metadata: px
        }, mx, jx), (0, Lx.h)(xx, null, nx, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintTexture" in xx,
            get: xx => xx.tintTexture,
            set: (xx, px) => {
              xx.tintTexture = px
            }
          },
          metadata: px
        }, bp, Fp), (0, Lx.h)(null, null, sx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, px) => {
              xx.intensity = px
            }
          },
          metadata: px
        }, Bx, ex), (0, Lx.h)(null, null, ax, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, px) => {
              xx.roughness = px
            }
          },
          metadata: px
        }, Xx, yx), (0, Lx.h)(null, null, Yx, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColor" in xx,
            get: xx => xx.tintColor,
            set: (xx, px) => {
              xx.tintColor = px
            }
          },
          metadata: px
        }, xp, pp), (0, Lx.h)(null, null, qx, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColorAtDistance" in xx,
            get: xx => xx.tintColorAtDistance,
            set: (xx, px) => {
              xx.tintColorAtDistance = px
            }
          },
          metadata: px
        }, gp, Zp), (0, Lx.h)(null, null, hx, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintThickness" in xx,
            get: xx => xx.tintThickness,
            set: (xx, px) => {
              xx.tintThickness = px
            }
          },
          metadata: px
        }, Pp, Up), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx._DefaultIndexOfRefraction = 1.5, xx
    })();
    class pp extends Ox.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let gp = (() => {
      var xx, px, gx, Zx;
      let Px, Ux, bx, Fx, fx, zx, kx, sx = Vx.d,
        ax = [],
        wx = [],
        Nx = [],
        lx = [],
        Ix = [],
        cx = [],
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
        Cx = [];
      return xx = class extends sx {
        get isEnabled() {
          return (0, Lx.b)(this, px, "f")
        }
        set isEnabled(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get texture() {
          return (0, Lx.b)(this, gx, "f")
        }
        set texture(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get thicknessTexture() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set thicknessTexture(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Px) {
          let Ux = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Px, "PBRIridescence", 110, new pp, Ux), this._isEnabled = !1, px.set(this, (0, Lx.l)(this, ax, !1)), this.intensity = ((0, Lx.l)(this, wx), (0, Lx.l)(this, Nx, 1)), this.minimumThickness = ((0, Lx.l)(this, lx), (0, Lx.l)(this, Ix, xx._DefaultMinimumThickness)), this.maximumThickness = ((0, Lx.l)(this, cx), (0, Lx.l)(this, vx, xx._DefaultMaximumThickness)), this.indexOfRefraction = ((0, Lx.l)(this, dx), (0, Lx.l)(this, Yx, xx._DefaultIndexOfRefraction)), this._texture = ((0, Lx.l)(this, qx), null), gx.set(this, (0, Lx.l)(this, hx, null)), this._thicknessTexture = ((0, Lx.l)(this, nx), null), Zx.set(this, (0, Lx.l)(this, ox, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Lx.l)(this, Cx), this._internalMarkAllSubMeshesAsTexturesDirty = Px._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, px) {
          if (!this._isEnabled) return !0;
          if (xx._areTexturesDirty && px.texturesEnabled) {
            if (this._texture && Ex.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Ex.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, px) {
          this._isEnabled ? (xx.IRIDESCENCE = !0, xx._areTexturesDirty && px.texturesEnabled && (this._texture && Ex.b.IridescenceTextureEnabled ? (0, Rx._)(this._texture, xx, "IRIDESCENCE_TEXTURE") : xx.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Ex.b.IridescenceTextureEnabled ? (0, Rx._)(this._thicknessTexture, xx, "IRIDESCENCE_THICKNESS_TEXTURE") : xx.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (xx.IRIDESCENCE = !1, xx.IRIDESCENCE_TEXTURE = !1, xx.IRIDESCENCE_THICKNESS_TEXTURE = !1, xx.IRIDESCENCE_TEXTUREDIRECTUV = 0, xx.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(xx, px) {
          if (!this._isEnabled) return;
          const gx = this._material.isFrozen;
          xx.useUbo && gx && xx.isSync || ((this._texture || this._thicknessTexture) && Ex.b.IridescenceTextureEnabled && (xx.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, Rx.A)(this._texture, xx, "iridescence"), this._thicknessTexture && (0, Rx.A)(this._thicknessTexture, xx, "iridescenceThickness")), xx.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), px.texturesEnabled && (this._texture && Ex.b.IridescenceTextureEnabled && xx.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Ex.b.IridescenceTextureEnabled && xx.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(xx, px, gx) {
          return xx.IRIDESCENCE && px.addFallback(gx++, "IRIDESCENCE"), gx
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
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(sx[Symbol.metadata] ?? null) : void 0;
        Px = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ux = [(0, Tx.L)()], bx = [(0, Tx.L)()], Fx = [(0, Tx.L)()], fx = [(0, Tx.L)()], zx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], kx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], (0, Lx.h)(xx, null, Px, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: px
        }, ax, wx), (0, Lx.h)(xx, null, zx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, px) => {
              xx.texture = px
            }
          },
          metadata: px
        }, hx, nx), (0, Lx.h)(xx, null, kx, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "thicknessTexture" in xx,
            get: xx => xx.thicknessTexture,
            set: (xx, px) => {
              xx.thicknessTexture = px
            }
          },
          metadata: px
        }, ox, Cx), (0, Lx.h)(null, null, Ux, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, px) => {
              xx.intensity = px
            }
          },
          metadata: px
        }, Nx, lx), (0, Lx.h)(null, null, bx, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "minimumThickness" in xx,
            get: xx => xx.minimumThickness,
            set: (xx, px) => {
              xx.minimumThickness = px
            }
          },
          metadata: px
        }, Ix, cx), (0, Lx.h)(null, null, Fx, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "maximumThickness" in xx,
            get: xx => xx.maximumThickness,
            set: (xx, px) => {
              xx.maximumThickness = px
            }
          },
          metadata: px
        }, vx, dx), (0, Lx.h)(null, null, fx, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, px) => {
              xx.indexOfRefraction = px
            }
          },
          metadata: px
        }, Yx, qx), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx._DefaultMinimumThickness = 100, xx._DefaultMaximumThickness = 400, xx._DefaultIndexOfRefraction = 1.3, xx
    })();
    class Zp extends Ox.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let Pp = (() => {
      var xx, px, gx, Zx;
      let Px, Ux, bx, Fx, fx, zx = Vx.d,
        kx = [],
        sx = [],
        ax = [],
        wx = [],
        Nx = [],
        lx = [],
        Ix = [],
        cx = [],
        vx = [],
        dx = [];
      return xx = class extends zx {
        get isEnabled() {
          return (0, Lx.b)(this, px, "f")
        }
        set isEnabled(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        set angle(xx) {
          this.direction.x = Math.cos(xx), this.direction.y = Math.sin(xx)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, Lx.b)(this, gx, "f")
        }
        set texture(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get legacy() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set legacy(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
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
          let Px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "PBRAnisotropic", 110, new Zp, Px), this._isEnabled = !1, px.set(this, (0, Lx.l)(this, kx, !1)), this.intensity = ((0, Lx.l)(this, sx), (0, Lx.l)(this, ax, 1)), this.direction = ((0, Lx.l)(this, wx), (0, Lx.l)(this, Nx, new Wx.m(1, 0))), this._texture = ((0, Lx.l)(this, lx), null), gx.set(this, (0, Lx.l)(this, Ix, null)), this._legacy = ((0, Lx.l)(this, cx), !1), Zx.set(this, (0, Lx.l)(this, vx, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Lx.l)(this, dx), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = xx._dirtyCallbacks[16]
        }
        isReadyForSubMesh(xx, px) {
          return !this._isEnabled || !(xx._areTexturesDirty && px.texturesEnabled && this._texture && Ex.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(xx, px, gx) {
          this._isEnabled ? (xx.ANISOTROPIC = this._isEnabled, this._isEnabled && !gx.isVerticesDataPresent(tx.h.TangentKind) && (xx._needUVs = !0, xx.MAINUV1 = !0), xx._areTexturesDirty && px.texturesEnabled && (this._texture && Ex.b.AnisotropicTextureEnabled ? (0, Rx._)(this._texture, xx, "ANISOTROPIC_TEXTURE") : xx.ANISOTROPIC_TEXTURE = !1), xx._areMiscDirty && (xx.ANISOTROPIC_LEGACY = this._legacy)) : (xx.ANISOTROPIC = !1, xx.ANISOTROPIC_TEXTURE = !1, xx.ANISOTROPIC_TEXTUREDIRECTUV = 0, xx.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(xx, px) {
          if (!this._isEnabled) return;
          const gx = this._material.isFrozen;
          xx.useUbo && gx && xx.isSync || (this._texture && Ex.b.AnisotropicTextureEnabled && (xx.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, Rx.A)(this._texture, xx, "anisotropy")), xx.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), px.texturesEnabled && this._texture && Ex.b.AnisotropicTextureEnabled && xx.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(xx, px, gx) {
          return xx.ANISOTROPIC && px.addFallback(gx++, "ANISOTROPIC"), gx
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
        parse(xx, px, gx) {
          super.parse(xx, px, gx), void 0 === xx.legacy && (this.legacy = !0)
        }
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(zx[Symbol.metadata] ?? null) : void 0;
        Px = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ux = [(0, Tx.L)()], bx = [(0, Tx.D)()], Fx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], fx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], (0, Lx.h)(xx, null, Px, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: px
        }, kx, sx), (0, Lx.h)(xx, null, Fx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, px) => {
              xx.texture = px
            }
          },
          metadata: px
        }, Ix, cx), (0, Lx.h)(xx, null, fx, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: xx => "legacy" in xx,
            get: xx => xx.legacy,
            set: (xx, px) => {
              xx.legacy = px
            }
          },
          metadata: px
        }, vx, dx), (0, Lx.h)(null, null, Ux, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, px) => {
              xx.intensity = px
            }
          },
          metadata: px
        }, ax, wx), (0, Lx.h)(null, null, bx, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: xx => "direction" in xx,
            get: xx => xx.direction,
            set: (xx, px) => {
              xx.direction = px
            }
          },
          metadata: px
        }, Nx, lx), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx
    })();
    class Up extends Ox.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let bp = (() => {
      var xx, px, gx, Zx, Px, Ux, bx, Fx;
      let fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx = Vx.d,
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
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
        Wx = [];
      return xx = class extends cx {
        get isEnabled() {
          return (0, Lx.b)(this, px, "f")
        }
        set isEnabled(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, Lx.b)(this, gx, "f")
        }
        set linkSheenWithAlbedo(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get texture() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set texture(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Lx.b)(this, Px, "f")
        }
        set useRoughnessFromMainTexture(xx) {
          (0, Lx.d)(this, Px, xx, "f")
        }
        get roughness() {
          return (0, Lx.b)(this, Ux, "f")
        }
        set roughness(xx) {
          (0, Lx.d)(this, Ux, xx, "f")
        }
        get textureRoughness() {
          return (0, Lx.b)(this, bx, "f")
        }
        set textureRoughness(xx) {
          (0, Lx.d)(this, bx, xx, "f")
        }
        get albedoScaling() {
          return (0, Lx.b)(this, Fx, "f")
        }
        set albedoScaling(xx) {
          (0, Lx.d)(this, Fx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(xx) {
          let fx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "Sheen", 120, new Up, fx), this._isEnabled = !1, px.set(this, (0, Lx.l)(this, vx, !1)), this._linkSheenWithAlbedo = ((0, Lx.l)(this, dx), !1), gx.set(this, (0, Lx.l)(this, Yx, !1)), this.intensity = ((0, Lx.l)(this, qx), (0, Lx.l)(this, hx, 1)), this.color = ((0, Lx.l)(this, nx), (0, Lx.l)(this, ox, ux.b.White())), this._texture = ((0, Lx.l)(this, Cx), null), Zx.set(this, (0, Lx.l)(this, Hx, null)), this._useRoughnessFromMainTexture = ((0, Lx.l)(this, Bx), !0), Px.set(this, (0, Lx.l)(this, ex, !0)), this._roughness = ((0, Lx.l)(this, Xx), null), Ux.set(this, (0, Lx.l)(this, yx, null)), this._textureRoughness = ((0, Lx.l)(this, Dx), null), bx.set(this, (0, Lx.l)(this, Jx, null)), this._albedoScaling = ((0, Lx.l)(this, Qx), !1), Fx.set(this, (0, Lx.l)(this, Kx, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Lx.l)(this, Wx), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, px) {
          if (!this._isEnabled) return !0;
          if (xx._areTexturesDirty && px.texturesEnabled) {
            if (this._texture && Ex.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ex.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, px) {
          this._isEnabled ? (xx.SHEEN = !0, xx.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, xx.SHEEN_ROUGHNESS = null !== this._roughness, xx.SHEEN_ALBEDOSCALING = this._albedoScaling, xx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, xx._areTexturesDirty && px.texturesEnabled && (this._texture && Ex.b.SheenTextureEnabled ? ((0, Rx._)(this._texture, xx, "SHEEN_TEXTURE"), xx.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : xx.SHEEN_TEXTURE = !1, this._textureRoughness && Ex.b.SheenTextureEnabled ? (0, Rx._)(this._textureRoughness, xx, "SHEEN_TEXTURE_ROUGHNESS") : xx.SHEEN_TEXTURE_ROUGHNESS = !1)) : (xx.SHEEN = !1, xx.SHEEN_TEXTURE = !1, xx.SHEEN_TEXTURE_ROUGHNESS = !1, xx.SHEEN_LINKWITHALBEDO = !1, xx.SHEEN_ROUGHNESS = !1, xx.SHEEN_ALBEDOSCALING = !1, xx.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, xx.SHEEN_GAMMATEXTURE = !1, xx.SHEEN_TEXTUREDIRECTUV = 0, xx.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(xx, px, gx, Zx) {
          if (!this._isEnabled) return;
          const Px = Zx.materialDefines,
            Ux = this._material.isFrozen;
          xx.useUbo && Ux && xx.isSync || ((this._texture || this._textureRoughness) && Ex.b.SheenTextureEnabled && (xx.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Rx.A)(this._texture, xx, "sheen"), this._textureRoughness && !Px.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Rx.A)(this._textureRoughness, xx, "sheenRoughness")), xx.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && xx.updateFloat("vSheenRoughness", this._roughness)), px.texturesEnabled && (this._texture && Ex.b.SheenTextureEnabled && xx.setTexture("sheenSampler", this._texture), this._textureRoughness && !Px.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Ex.b.SheenTextureEnabled && xx.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(xx, px, gx) {
          return xx.SHEEN && px.addFallback(gx++, "SHEEN"), gx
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
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, Px = new WeakMap, Ux = new WeakMap, bx = new WeakMap, Fx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(cx[Symbol.metadata] ?? null) : void 0;
        fx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], zx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], kx = [(0, Tx.L)()], sx = [(0, Tx.p)()], ax = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], wx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], lx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], (0, Lx.h)(xx, null, fx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: px
        }, vx, dx), (0, Lx.h)(xx, null, zx, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: xx => "linkSheenWithAlbedo" in xx,
            get: xx => xx.linkSheenWithAlbedo,
            set: (xx, px) => {
              xx.linkSheenWithAlbedo = px
            }
          },
          metadata: px
        }, Yx, qx), (0, Lx.h)(xx, null, ax, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, px) => {
              xx.texture = px
            }
          },
          metadata: px
        }, Hx, Bx), (0, Lx.h)(xx, null, wx, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMainTexture" in xx,
            get: xx => xx.useRoughnessFromMainTexture,
            set: (xx, px) => {
              xx.useRoughnessFromMainTexture = px
            }
          },
          metadata: px
        }, ex, Xx), (0, Lx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, px) => {
              xx.roughness = px
            }
          },
          metadata: px
        }, yx, Dx), (0, Lx.h)(xx, null, lx, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRoughness" in xx,
            get: xx => xx.textureRoughness,
            set: (xx, px) => {
              xx.textureRoughness = px
            }
          },
          metadata: px
        }, Jx, Qx), (0, Lx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoScaling" in xx,
            get: xx => xx.albedoScaling,
            set: (xx, px) => {
              xx.albedoScaling = px
            }
          },
          metadata: px
        }, Kx, Wx), (0, Lx.h)(null, null, kx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, px) => {
              xx.intensity = px
            }
          },
          metadata: px
        }, hx, nx), (0, Lx.h)(null, null, sx, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: xx => "color" in xx,
            get: xx => xx.color,
            set: (xx, px) => {
              xx.color = px
            }
          },
          metadata: px
        }, ox, Cx), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx
    })();
    class Fp extends Ox.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let fp = (() => {
      var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix;
      let cx, vx, dx, Yx, qx, hx, nx, ox, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, tx, Ox, Mx, Gx, Sx, ix, rx, mx, jx, Ax, xp, pp, gp = Vx.d,
        Zp = [],
        Pp = [],
        Up = [],
        bp = [],
        fp = [],
        zp = [],
        kp = [],
        sp = [],
        ap = [],
        wp = [],
        Np = [],
        lp = [],
        Ip = [],
        cp = [],
        vp = [],
        dp = [],
        Yp = [],
        qp = [],
        hp = [],
        np = [],
        op = [],
        Lp = [],
        Tp = [],
        Cp = [],
        Hp = [],
        Bp = [],
        ep = [],
        Xp = [],
        yp = [],
        Dp = [],
        Jp = [],
        Qp = [],
        Kp = [],
        Wp = [],
        tp = [],
        Op = [],
        Vp = [],
        Mp = [],
        Gp = [],
        Sp = [],
        ip = [],
        rp = [],
        mp = [],
        Ep = [],
        jp = [],
        Rp = [],
        Ap = [],
        xg = [],
        pg = [],
        gg = [],
        Zg = [],
        Pg = [],
        Ug = [],
        bg = [],
        Fg = [],
        fg = [],
        zg = [],
        kg = [],
        sg = [],
        ag = [];
      return xx = class extends gp {
        get isRefractionEnabled() {
          return (0, Lx.b)(this, px, "f")
        }
        set isRefractionEnabled(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get isTranslucencyEnabled() {
          return (0, Lx.b)(this, gx, "f")
        }
        set isTranslucencyEnabled(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get isDispersionEnabled() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set isDispersionEnabled(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        get isScatteringEnabled() {
          return (0, Lx.b)(this, Px, "f")
        }
        set isScatteringEnabled(xx) {
          (0, Lx.d)(this, Px, xx, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(xx) {
          this._scene.enableSubSurfaceForPrePass() && xx && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(xx))
        }
        get useAlbedoToTintRefraction() {
          return (0, Lx.b)(this, Ux, "f")
        }
        set useAlbedoToTintRefraction(xx) {
          (0, Lx.d)(this, Ux, xx, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, Lx.b)(this, bx, "f")
        }
        set useAlbedoToTintTranslucency(xx) {
          (0, Lx.d)(this, bx, xx, "f")
        }
        get thicknessTexture() {
          return (0, Lx.b)(this, Fx, "f")
        }
        set thicknessTexture(xx) {
          (0, Lx.d)(this, Fx, xx, "f")
        }
        get refractionTexture() {
          return (0, Lx.b)(this, fx, "f")
        }
        set refractionTexture(xx) {
          (0, Lx.d)(this, fx, xx, "f")
        }
        get indexOfRefraction() {
          return (0, Lx.b)(this, zx, "f")
        }
        set indexOfRefraction(xx) {
          (0, Lx.d)(this, zx, xx, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(xx) {
          const px = xx >= 1 ? xx : -1;
          this._volumeIndexOfRefraction !== px && (this._volumeIndexOfRefraction = px, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, Lx.b)(this, kx, "f")
        }
        set invertRefractionY(xx) {
          (0, Lx.d)(this, kx, xx, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, Lx.b)(this, sx, "f")
        }
        set linkRefractionWithTransparency(xx) {
          (0, Lx.d)(this, sx, xx, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, Lx.b)(this, ax, "f")
        }
        set useMaskFromThicknessTexture(xx) {
          (0, Lx.d)(this, ax, xx, "f")
        }
        get refractionIntensityTexture() {
          return (0, Lx.b)(this, wx, "f")
        }
        set refractionIntensityTexture(xx) {
          (0, Lx.d)(this, wx, xx, "f")
        }
        get translucencyIntensityTexture() {
          return (0, Lx.b)(this, Nx, "f")
        }
        set translucencyIntensityTexture(xx) {
          (0, Lx.d)(this, Nx, xx, "f")
        }
        get translucencyColorTexture() {
          return (0, Lx.b)(this, lx, "f")
        }
        set translucencyColorTexture(xx) {
          (0, Lx.d)(this, lx, xx, "f")
        }
        get useGltfStyleTextures() {
          return (0, Lx.b)(this, Ix, "f")
        }
        set useGltfStyleTextures(xx) {
          (0, Lx.d)(this, Ix, xx, "f")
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
        constructor(cx) {
          let vx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(cx, "PBRSubSurface", 130, new Fp, vx), this._isRefractionEnabled = !1, px.set(this, (0, Lx.l)(this, Zp, !1)), this._isTranslucencyEnabled = ((0, Lx.l)(this, Pp), !1), gx.set(this, (0, Lx.l)(this, Up, !1)), this._isDispersionEnabled = ((0, Lx.l)(this, bp), !1), Zx.set(this, (0, Lx.l)(this, fp, !1)), this._isScatteringEnabled = ((0, Lx.l)(this, zp), !1), Px.set(this, (0, Lx.l)(this, kp, !1)), this._scatteringDiffusionProfileIndex = ((0, Lx.l)(this, sp), (0, Lx.l)(this, ap, 0)), this.refractionIntensity = ((0, Lx.l)(this, wp), (0, Lx.l)(this, Np, 1)), this.translucencyIntensity = ((0, Lx.l)(this, lp), (0, Lx.l)(this, Ip, 1)), this._useAlbedoToTintRefraction = ((0, Lx.l)(this, cp), !1), Ux.set(this, (0, Lx.l)(this, vp, !1)), this._useAlbedoToTintTranslucency = ((0, Lx.l)(this, dp), !1), bx.set(this, (0, Lx.l)(this, Yp, !1)), this._thicknessTexture = ((0, Lx.l)(this, qp), null), Fx.set(this, (0, Lx.l)(this, hp, null)), this._refractionTexture = ((0, Lx.l)(this, np), null), fx.set(this, (0, Lx.l)(this, op, null)), this._indexOfRefraction = ((0, Lx.l)(this, Lp), 1.5), zx.set(this, (0, Lx.l)(this, Tp, 1.5)), this._volumeIndexOfRefraction = ((0, Lx.l)(this, Cp), (0, Lx.l)(this, Hp, -1)), this._invertRefractionY = ((0, Lx.l)(this, Bp), !1), kx.set(this, (0, Lx.l)(this, ep, !1)), this._linkRefractionWithTransparency = ((0, Lx.l)(this, Xp), !1), sx.set(this, (0, Lx.l)(this, yp, !1)), this.minimumThickness = ((0, Lx.l)(this, Dp), (0, Lx.l)(this, Jp, 0)), this.maximumThickness = ((0, Lx.l)(this, Qp), (0, Lx.l)(this, Kp, 1)), this.useThicknessAsDepth = ((0, Lx.l)(this, Wp), (0, Lx.l)(this, tp, !1)), this.tintColor = ((0, Lx.l)(this, Op), (0, Lx.l)(this, Vp, ux.b.White())), this.tintColorAtDistance = ((0, Lx.l)(this, Mp), (0, Lx.l)(this, Gp, 1)), this.dispersion = ((0, Lx.l)(this, Sp), (0, Lx.l)(this, ip, 0)), this.diffusionDistance = ((0, Lx.l)(this, rp), (0, Lx.l)(this, mp, ux.b.White())), this._useMaskFromThicknessTexture = ((0, Lx.l)(this, Ep), !1), ax.set(this, (0, Lx.l)(this, jp, !1)), this._refractionIntensityTexture = ((0, Lx.l)(this, Rp), null), wx.set(this, (0, Lx.l)(this, Ap, null)), this._translucencyIntensityTexture = ((0, Lx.l)(this, xg), null), Nx.set(this, (0, Lx.l)(this, pg, null)), this.translucencyColor = ((0, Lx.l)(this, gg), (0, Lx.l)(this, Zg, null)), this._translucencyColorTexture = ((0, Lx.l)(this, Pg), null), lx.set(this, (0, Lx.l)(this, Ug, null)), this._useGltfStyleTextures = ((0, Lx.l)(this, bg), !0), Ix.set(this, (0, Lx.l)(this, Fg, !0)), this.applyAlbedoAfterSubSurface = ((0, Lx.l)(this, fg), (0, Lx.l)(this, zg, xx.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, Lx.l)(this, kg), (0, Lx.l)(this, sg, xx.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, Lx.l)(this, ag), this._scene = cx.pG(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = cx._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = cx._dirtyCallbacks[32]
        }
        isReadyForSubMesh(xx, px) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (xx._areTexturesDirty && px.texturesEnabled) {
            if (this._thicknessTexture && Ex.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Ex.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Ex.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Ex.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const xx = this._getRefractionTexture(px);
            if (xx && Ex.b.RefractionTextureEnabled && !xx.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(xx, px) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return xx.SUBSURFACE = !1, xx.SS_DISPERSION = !1, xx.SS_TRANSLUCENCY = !1, xx.SS_SCATTERING = !1, xx.SS_REFRACTION = !1, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_THICKNESSANDMASK_TEXTURE = !1, xx.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, xx.SS_HAS_THICKNESS = !1, xx.SS_REFRACTIONINTENSITY_TEXTURE = !1, xx.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, xx.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, xx.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, xx.SS_REFRACTIONMAP_3D = !1, xx.SS_REFRACTIONMAP_OPPOSITEZ = !1, xx.SS_LODINREFRACTIONALPHA = !1, xx.SS_GAMMAREFRACTION = !1, xx.SS_RGBDREFRACTION = !1, xx.SS_LINEARSPECULARREFRACTION = !1, xx.SS_LINKREFRACTIONTOTRANSPARENCY = !1, xx.SS_ALBEDOFORREFRACTIONTINT = !1, xx.SS_ALBEDOFORTRANSLUCENCYTINT = !1, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, xx.SS_USE_THICKNESS_AS_DEPTH = !1, xx.SS_USE_GLTF_TEXTURES = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, xx.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(xx.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (xx._areTexturesDirty) {
            if (xx.SUBSURFACE = !0, xx.SS_DISPERSION = this._isDispersionEnabled, xx.SS_TRANSLUCENCY = this._isTranslucencyEnabled, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, xx.SS_SCATTERING = this._isScatteringEnabled, xx.SS_THICKNESSANDMASK_TEXTURE = !1, xx.SS_REFRACTIONINTENSITY_TEXTURE = !1, xx.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, xx.SS_HAS_THICKNESS = !1, xx.SS_USE_GLTF_TEXTURES = !1, xx.SS_REFRACTION = !1, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, xx.SS_REFRACTIONMAP_3D = !1, xx.SS_GAMMAREFRACTION = !1, xx.SS_RGBDREFRACTION = !1, xx.SS_LINEARSPECULARREFRACTION = !1, xx.SS_REFRACTIONMAP_OPPOSITEZ = !1, xx.SS_LODINREFRACTIONALPHA = !1, xx.SS_LINKREFRACTIONTOTRANSPARENCY = !1, xx.SS_ALBEDOFORREFRACTIONTINT = !1, xx.SS_ALBEDOFORTRANSLUCENCYTINT = !1, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, xx.SS_USE_THICKNESS_AS_DEPTH = !1, xx.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, xx.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, xx._areTexturesDirty && px.texturesEnabled && (this._thicknessTexture && Ex.b.ThicknessTextureEnabled && (0, Rx._)(this._thicknessTexture, xx, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Ex.b.RefractionIntensityTextureEnabled && (0, Rx._)(this._refractionIntensityTexture, xx, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Ex.b.TranslucencyIntensityTextureEnabled && (0, Rx._)(this._translucencyIntensityTexture, xx, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Ex.b.TranslucencyColorTextureEnabled && ((0, Rx._)(this._translucencyColorTexture, xx, "SS_TRANSLUCENCYCOLOR_TEXTURE"), xx.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), xx.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, xx.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, xx.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, xx.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && px.texturesEnabled) {
              const gx = this._getRefractionTexture(px);
              gx && Ex.b.RefractionTextureEnabled && (xx.SS_REFRACTION = !0, xx.SS_REFRACTIONMAP_3D = gx.isCube, xx.SS_GAMMAREFRACTION = gx.gammaSpace, xx.SS_RGBDREFRACTION = gx.isRGBD, xx.SS_LINEARSPECULARREFRACTION = gx.linearSpecularLOD, xx.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && gx.isCube ? !gx.invertZ : gx.invertZ, xx.SS_LODINREFRACTIONALPHA = gx.lodLevelInAlpha, xx.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, xx.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, xx.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = gx.isCube && gx.boundingBoxSize, xx.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (xx.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(xx, px, gx, Zx) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) xx.updateFloat2("vThicknessParam", 0, 0);
            else {
              Zx.getRenderingMesh().getWorldMatrix().decompose(Wx.i.rN[0]);
              const px = Math.max(Math.abs(Wx.i.rN[0].x), Math.abs(Wx.i.rN[0].y), Math.abs(Wx.i.rN[0].z));
              xx.updateFloat2("vThicknessParam", this.minimumThickness * px, (this.maximumThickness - this.minimumThickness) * px)
            }
        }
        bindForSubMesh(xx, px, gx, Zx) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Px = Zx.materialDefines,
            Ux = this._material.isFrozen,
            bx = this._material.realTimeFiltering,
            Fx = Px.LODBASEDMICROSFURACE,
            fx = this._getRefractionTexture(px);
          if (!xx.useUbo || !Ux || !xx.isSync) {
            if (this._thicknessTexture && Ex.b.ThicknessTextureEnabled && (xx.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, Rx.A)(this._thicknessTexture, xx, "thickness")), this._refractionIntensityTexture && Ex.b.RefractionIntensityTextureEnabled && Px.SS_REFRACTIONINTENSITY_TEXTURE && (xx.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, Rx.A)(this._refractionIntensityTexture, xx, "refractionIntensity")), this._translucencyColorTexture && Ex.b.TranslucencyColorTextureEnabled && Px.SS_TRANSLUCENCYCOLOR_TEXTURE && (xx.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, Rx.A)(this._translucencyColorTexture, xx, "translucencyColor")), this._translucencyIntensityTexture && Ex.b.TranslucencyIntensityTextureEnabled && Px.SS_TRANSLUCENCYINTENSITY_TEXTURE && (xx.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, Rx.A)(this._translucencyIntensityTexture, xx, "translucencyIntensity")), fx && Ex.b.RefractionTextureEnabled) {
              xx.Dgx("refractionMatrix", fx.getRefractionTextureMatrix());
              let px = 1;
              fx.isCube || fx.depth && (px = fx.depth);
              const gx = fx.getSize().width,
                Zx = this.volumeIndexOfRefraction;
              if (xx.updateFloat4("vRefractionInfos", fx.level, 1 / Zx, px, this._invertRefractionY ? -1 : 1), xx.updateFloat4("vRefractionMicrosurfaceInfos", gx, fx.lodGenerationScale, fx.lodGenerationOffset, 1 / this.indexOfRefraction), bx && xx.updateFloat2("vRefractionFilteringInfo", gx, Math.log2(gx)), fx.boundingBoxSize) {
                const px = fx;
                xx.updateVector3("vRefractionPosition", px.boundingBoxPosition), xx.updateVector3("vRefractionSize", px.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && xx.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), xx.updateColor3("vDiffusionDistance", this.diffusionDistance), xx.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), xx.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), xx.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), xx.updateFloat("dispersion", this.dispersion)
          }
          px.texturesEnabled && (this._thicknessTexture && Ex.b.ThicknessTextureEnabled && xx.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Ex.b.RefractionIntensityTextureEnabled && Px.SS_REFRACTIONINTENSITY_TEXTURE && xx.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Ex.b.TranslucencyIntensityTextureEnabled && Px.SS_TRANSLUCENCYINTENSITY_TEXTURE && xx.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Ex.b.TranslucencyColorTextureEnabled && Px.SS_TRANSLUCENCYCOLOR_TEXTURE && xx.setTexture("translucencyColorSampler", this._translucencyColorTexture), fx && Ex.b.RefractionTextureEnabled && (Fx ? xx.setTexture("refractionSampler", fx) : (xx.setTexture("refractionSampler", fx._lodTextureMid || fx), xx.setTexture("refractionSamplerLow", fx._lodTextureLow || fx), xx.setTexture("refractionSamplerHigh", fx._lodTextureHigh || fx))))
        }
        _getRefractionTexture(xx) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? xx.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(xx) {
          Ex.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && xx.push(this._refractionTexture)
        }
        hasTexture(xx) {
          return this._thicknessTexture === xx || (this._refractionTexture === xx || (this._refractionIntensityTexture === xx || (this._translucencyIntensityTexture === xx || this._translucencyColorTexture === xx)))
        }
        hasRenderTargetTextures() {
          return !!(Ex.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(xx, px, gx) {
          return xx.SS_SCATTERING && px.addFallback(gx++, "SS_SCATTERING"), xx.SS_TRANSLUCENCY && px.addFallback(gx++, "SS_TRANSLUCENCY"), gx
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
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, Px = new WeakMap, Ux = new WeakMap, bx = new WeakMap, Fx = new WeakMap, fx = new WeakMap, zx = new WeakMap, kx = new WeakMap, sx = new WeakMap, ax = new WeakMap, wx = new WeakMap, Nx = new WeakMap, lx = new WeakMap, Ix = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(gp[Symbol.metadata] ?? null) : void 0;
        cx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], vx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], dx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Yx = [(0, Tx.L)(), (0, Tx.h)("_markScenePrePassDirty")], qx = [(0, Tx.L)()], hx = [(0, Tx.L)()], nx = [(0, Tx.L)()], ox = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Cx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Hx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Bx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ex = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Xx = [(0, Tx.L)()], yx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Dx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Jx = [(0, Tx.L)()], Qx = [(0, Tx.L)()], Kx = [(0, Tx.L)()], tx = [(0, Tx.p)()], Ox = [(0, Tx.L)()], Mx = [(0, Tx.L)()], Gx = [(0, Tx.p)()], Sx = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ix = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], rx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], mx = [(0, Tx.p)()], jx = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ax = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, Tx.L)()], pp = [(0, Tx.L)()], (0, Lx.h)(xx, null, cx, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isRefractionEnabled" in xx,
            get: xx => xx.isRefractionEnabled,
            set: (xx, px) => {
              xx.isRefractionEnabled = px
            }
          },
          metadata: px
        }, Zp, Pp), (0, Lx.h)(xx, null, vx, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isTranslucencyEnabled" in xx,
            get: xx => xx.isTranslucencyEnabled,
            set: (xx, px) => {
              xx.isTranslucencyEnabled = px
            }
          },
          metadata: px
        }, Up, bp), (0, Lx.h)(xx, null, dx, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isDispersionEnabled" in xx,
            get: xx => xx.isDispersionEnabled,
            set: (xx, px) => {
              xx.isDispersionEnabled = px
            }
          },
          metadata: px
        }, fp, zp), (0, Lx.h)(xx, null, Yx, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isScatteringEnabled" in xx,
            get: xx => xx.isScatteringEnabled,
            set: (xx, px) => {
              xx.isScatteringEnabled = px
            }
          },
          metadata: px
        }, kp, sp), (0, Lx.h)(xx, null, ox, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlbedoToTintRefraction" in xx,
            get: xx => xx.useAlbedoToTintRefraction,
            set: (xx, px) => {
              xx.useAlbedoToTintRefraction = px
            }
          },
          metadata: px
        }, vp, dp), (0, Lx.h)(xx, null, Cx, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlbedoToTintTranslucency" in xx,
            get: xx => xx.useAlbedoToTintTranslucency,
            set: (xx, px) => {
              xx.useAlbedoToTintTranslucency = px
            }
          },
          metadata: px
        }, Yp, qp), (0, Lx.h)(xx, null, Hx, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "thicknessTexture" in xx,
            get: xx => xx.thicknessTexture,
            set: (xx, px) => {
              xx.thicknessTexture = px
            }
          },
          metadata: px
        }, hp, np), (0, Lx.h)(xx, null, Bx, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionTexture" in xx,
            get: xx => xx.refractionTexture,
            set: (xx, px) => {
              xx.refractionTexture = px
            }
          },
          metadata: px
        }, op, Lp), (0, Lx.h)(xx, null, ex, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "indexOfRefraction" in xx,
            get: xx => xx.indexOfRefraction,
            set: (xx, px) => {
              xx.indexOfRefraction = px
            }
          },
          metadata: px
        }, Tp, Cp), (0, Lx.h)(xx, null, yx, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertRefractionY" in xx,
            get: xx => xx.invertRefractionY,
            set: (xx, px) => {
              xx.invertRefractionY = px
            }
          },
          metadata: px
        }, ep, Xp), (0, Lx.h)(xx, null, Dx, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: xx => "linkRefractionWithTransparency" in xx,
            get: xx => xx.linkRefractionWithTransparency,
            set: (xx, px) => {
              xx.linkRefractionWithTransparency = px
            }
          },
          metadata: px
        }, yp, Dp), (0, Lx.h)(xx, null, Sx, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMaskFromThicknessTexture" in xx,
            get: xx => xx.useMaskFromThicknessTexture,
            set: (xx, px) => {
              xx.useMaskFromThicknessTexture = px
            }
          },
          metadata: px
        }, jp, Rp), (0, Lx.h)(xx, null, ix, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionIntensityTexture" in xx,
            get: xx => xx.refractionIntensityTexture,
            set: (xx, px) => {
              xx.refractionIntensityTexture = px
            }
          },
          metadata: px
        }, Ap, xg), (0, Lx.h)(xx, null, rx, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyIntensityTexture" in xx,
            get: xx => xx.translucencyIntensityTexture,
            set: (xx, px) => {
              xx.translucencyIntensityTexture = px
            }
          },
          metadata: px
        }, pg, gg), (0, Lx.h)(xx, null, jx, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyColorTexture" in xx,
            get: xx => xx.translucencyColorTexture,
            set: (xx, px) => {
              xx.translucencyColorTexture = px
            }
          },
          metadata: px
        }, Ug, bg), (0, Lx.h)(xx, null, Ax, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: xx => "useGltfStyleTextures" in xx,
            get: xx => xx.useGltfStyleTextures,
            set: (xx, px) => {
              xx.useGltfStyleTextures = px
            }
          },
          metadata: px
        }, Fg, fg), (0, Lx.h)(null, null, qx, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: xx => "_scatteringDiffusionProfileIndex" in xx,
            get: xx => xx._scatteringDiffusionProfileIndex,
            set: (xx, px) => {
              xx._scatteringDiffusionProfileIndex = px
            }
          },
          metadata: px
        }, ap, wp), (0, Lx.h)(null, null, hx, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "refractionIntensity" in xx,
            get: xx => xx.refractionIntensity,
            set: (xx, px) => {
              xx.refractionIntensity = px
            }
          },
          metadata: px
        }, Np, lp), (0, Lx.h)(null, null, nx, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyIntensity" in xx,
            get: xx => xx.translucencyIntensity,
            set: (xx, px) => {
              xx.translucencyIntensity = px
            }
          },
          metadata: px
        }, Ip, cp), (0, Lx.h)(null, null, Xx, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: xx => "_volumeIndexOfRefraction" in xx,
            get: xx => xx._volumeIndexOfRefraction,
            set: (xx, px) => {
              xx._volumeIndexOfRefraction = px
            }
          },
          metadata: px
        }, Hp, Bp), (0, Lx.h)(null, null, Jx, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "minimumThickness" in xx,
            get: xx => xx.minimumThickness,
            set: (xx, px) => {
              xx.minimumThickness = px
            }
          },
          metadata: px
        }, Jp, Qp), (0, Lx.h)(null, null, Qx, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: xx => "maximumThickness" in xx,
            get: xx => xx.maximumThickness,
            set: (xx, px) => {
              xx.maximumThickness = px
            }
          },
          metadata: px
        }, Kp, Wp), (0, Lx.h)(null, null, Kx, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: xx => "useThicknessAsDepth" in xx,
            get: xx => xx.useThicknessAsDepth,
            set: (xx, px) => {
              xx.useThicknessAsDepth = px
            }
          },
          metadata: px
        }, tp, Op), (0, Lx.h)(null, null, tx, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColor" in xx,
            get: xx => xx.tintColor,
            set: (xx, px) => {
              xx.tintColor = px
            }
          },
          metadata: px
        }, Vp, Mp), (0, Lx.h)(null, null, Ox, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "tintColorAtDistance" in xx,
            get: xx => xx.tintColorAtDistance,
            set: (xx, px) => {
              xx.tintColorAtDistance = px
            }
          },
          metadata: px
        }, Gp, Sp), (0, Lx.h)(null, null, Mx, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: xx => "dispersion" in xx,
            get: xx => xx.dispersion,
            set: (xx, px) => {
              xx.dispersion = px
            }
          },
          metadata: px
        }, ip, rp), (0, Lx.h)(null, null, Gx, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffusionDistance" in xx,
            get: xx => xx.diffusionDistance,
            set: (xx, px) => {
              xx.diffusionDistance = px
            }
          },
          metadata: px
        }, mp, Ep), (0, Lx.h)(null, null, mx, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "translucencyColor" in xx,
            get: xx => xx.translucencyColor,
            set: (xx, px) => {
              xx.translucencyColor = px
            }
          },
          metadata: px
        }, Zg, Pg), (0, Lx.h)(null, null, xp, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: xx => "applyAlbedoAfterSubSurface" in xx,
            get: xx => xx.applyAlbedoAfterSubSurface,
            set: (xx, px) => {
              xx.applyAlbedoAfterSubSurface = px
            }
          },
          metadata: px
        }, zg, kg), (0, Lx.h)(null, null, pp, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: xx => "legacyTranslucency" in xx,
            get: xx => xx.legacyTranslucency,
            set: (xx, px) => {
              xx.legacyTranslucency = px
            }
          },
          metadata: px
        }, sg, ag), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, xx.DEFAULT_LEGACY_TRANSLUCENCY = !1, xx
    })();
    var zp = gx(44463),
      kp = gx(44437),
      sp = gx(44474),
      ap = gx(44478),
      wp = gx(44481),
      Np = gx(44489),
      lp = gx(44495),
      Ip = gx(44501),
      cp = gx(44002);
    const vp = {
      effect: null,
      subMesh: null
    };
    class dp extends((0, lp.c)((0, Np.b)(Ox.c))) {}
    class Yp extends((0, ix.e)(dp)) {
      constructor(xx) {
        super(xx), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class qp extends((0, Ip.d)(mx.d)) {}
    let hp = (() => {
      var xx, px;
      let Zx, Px = qp,
        bx = [],
        Fx = [];
      return xx = class extends Px {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(xx) {
          this._realTimeFiltering = xx, this.KPx(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(xx) {
          this._realTimeFilteringQuality = xx, this.KPx(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, Lx.b)(this, px, "f")
        }
        set debugMode(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        constructor(gx, Zx) {
          super(gx, Zx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new Wx.s(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = ux.b.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new ux.b(0, 0, 0), this._albedoColor = new ux.b(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new ux.b(1, 1, 1), this._reflectionColor = new ux.b(1, 1, 1), this._emissiveColor = new ux.b(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = xx.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hx.i(16), this._globalAmbientColor = new ux.b(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, px.set(this, (0, Lx.l)(this, bx, 0)), this.debugLimit = ((0, Lx.l)(this, Fx), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Gx(this), this.clearCoat = new xp(this), this.iridescence = new gp(this), this.anisotropy = new Pp(this), this.sheen = new bp(this), this.subSurface = new fp(this), this.detailMap = new zp.e(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ex.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Dx(this.pG()), this.prePassConfiguration = new Sx.c
        }
        get hasRenderTargetTextures() {
          return !!(Ex.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(xx, px, gx) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Zx = px._drawWrapper;
          if (Zx.effect && this.isFrozen && Zx._wasPreviouslyReady && Zx._wasPreviouslyUsingInstances === gx) return !0;
          px.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), px.materialDefines = new Yp(this._eventInfo.defineNames));
          const Px = px.materialDefines;
          if (this._isReadyForSubMesh(px)) return !0;
          const Ux = this.pG(),
            bx = Ux.uN();
          if (Px._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ux.texturesEnabled)) {
            if (this._albedoTexture && Ex.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Ex.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Ex.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Ex.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Ex.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const xx = this._getReflectionTexture();
            if (xx && Ex.b.ReflectionTextureEnabled) {
              if (!xx.isReadyOrNotBlocking()) return !1;
              if (xx.irradianceTexture) {
                if (!xx.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!xx.sphericalPolynomial && xx.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Ex.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Ex.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Ex.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (bx.getCaps().standardDerivatives && this._bumpTexture && Ex.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Ex.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Px, this._eventInfo.subMesh = px, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Px._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Px.AREALIGHTUSED || Px.CLUSTLIGHT_BATCH)
            for (let sx = 0; sx < xx.lightSources.length; sx++)
              if (!xx.lightSources[sx]._isReady()) return !1;
          if (bx.getCaps().standardDerivatives || xx.isVerticesDataPresent(tx.h.NormalKind) || (xx.createNormals(!0), Cx.c.Warn("PBRMaterial: Normals have been created for the mesh: " + xx.name)), !(0, Rx.e)(Ux, xx, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Fx = px.effect,
            fx = Px._areLightsDisposed,
            zx = this._prepareEffect(xx, px.getRenderingMesh(), Px, this.onCompiled, this.onError, gx, null);
          let kx = !1;
          if (zx)
            if (this._onEffectCreatedObservable && (vp.effect = zx, vp.subMesh = px, this._onEffectCreatedObservable.notifyObservers(vp)), this.allowShaderHotSwapping && Fx && !zx.isReady()) {
              if (Px.markAsUnprocessed(), kx = this.isFrozen, fx) return Px._areLightsDisposed = !0, !1
            } else Ux.resetCachedMaterial(), px.setEffect(zx, Px, this._materialContext);
          return !(!px.effect || !px.effect.isReady()) && (Px._renderId = Ux.getRenderId(), Zx._wasPreviouslyReady = !kx, Zx._wasPreviouslyUsingInstances = !!gx, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(px, gx, Zx) {
          let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(px, gx, Zx, bx, Fx), !Zx.isDirty) return null;
          Zx.markAsProcessed();
          const fx = this.pG().uN(),
            zx = new jx.c;
          let kx = 0;
          Zx.USESPHERICALINVERTEX && zx.addFallback(kx++, "USESPHERICALINVERTEX"), Zx.FOG && zx.addFallback(kx, "FOG"), Zx.SPECULARAA && zx.addFallback(kx, "SPECULARAA"), Zx.POINTSIZE && zx.addFallback(kx, "POINTSIZE"), Zx.LOGARITHMICDEPTH && zx.addFallback(kx, "LOGARITHMICDEPTH"), Zx.PARALLAX && zx.addFallback(kx, "PARALLAX"), Zx.PARALLAX_RHS && zx.addFallback(kx, "PARALLAX_RHS"), Zx.PARALLAXOCCLUSION && zx.addFallback(kx++, "PARALLAXOCCLUSION"), Zx.ENVIRONMENTBRDF && zx.addFallback(kx++, "ENVIRONMENTBRDF"), Zx.TANGENT && zx.addFallback(kx++, "TANGENT"), Zx.BUMP && zx.addFallback(kx++, "BUMP"), kx = (0, Rx.E)(Zx, zx, this._maxSimultaneousLights, kx), Zx.SPECULARTERM && zx.addFallback(kx++, "SPECULARTERM"), Zx.USESPHERICALFROMREFLECTIONMAP && zx.addFallback(kx++, "USESPHERICALFROMREFLECTIONMAP"), Zx.USEIRRADIANCEMAP && zx.addFallback(kx++, "USEIRRADIANCEMAP"), Zx.LIGHTMAP && zx.addFallback(kx++, "LIGHTMAP"), Zx.NORMAL && zx.addFallback(kx++, "NORMAL"), Zx.AMBIENT && zx.addFallback(kx++, "AMBIENT"), Zx.EMISSIVE && zx.addFallback(kx++, "EMISSIVE"), Zx.VERTEXCOLOR && zx.addFallback(kx++, "VERTEXCOLOR"), Zx.MORPHTARGETS && zx.addFallback(kx++, "MORPHTARGETS"), Zx.MULTIVIEW && zx.addFallback(0, "MULTIVIEW");
          const sx = [tx.h.PositionKind];
          Zx.NORMAL && sx.push(tx.h.NormalKind), Zx.TANGENT && sx.push(tx.h.TangentKind);
          for (let xx = 1; xx <= 6; ++xx) Zx["UV" + xx] && sx.push(`uv${1===xx?"":xx}`);
          Zx.VERTEXCOLOR && sx.push(tx.h.ColorKind), (0, Rx.K)(sx, px, Zx, zx), (0, Rx.N)(sx, Zx), (0, Rx.Q)(sx, px, Zx), (0, Rx.G)(sx, px, Zx);
          let ax = "pbr";
          const wx = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Nx = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, Rx.mb)(wx, Nx, !0);
          const lx = ["Material", "Scene", "Mesh"],
            Ix = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Zx.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = zx, this._eventInfo.fallbackRank = kx, this._eventInfo.defines = Zx, this._eventInfo.uniforms = wx, this._eventInfo.attributes = sx, this._eventInfo.samplers = Nx, this._eventInfo.uniformBuffersNames = lx, this._eventInfo.customCode = void 0, this._eventInfo.mesh = px, this._eventInfo.indexParameters = Ix, this._callbackPluginEventGeneric(128, this._eventInfo), wp.e.AddUniformsAndSamplers(wx, Nx), Sx.c.AddUniforms(wx), Sx.c.AddSamplers(Nx), (0, kp.d)(wx), this._useVertexPulling) {
            const xx = gx?.geometry;
            xx && (this._vertexPullingMetadata = (0, sp.c)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, px) => {
              wx.push(`vp_${px}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          rx.d && (rx.d.PrepareUniforms(wx, Zx), rx.d.PrepareSamplers(Nx, Zx)), (0, Rx.nb)({
            uniformsNames: wx,
            uniformBuffersNames: lx,
            samplers: Nx,
            defines: Zx,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const cx = {};
          this.customShaderNameResolve && (ax = this.customShaderNameResolve(ax, wx, lx, Nx, Zx, sx, cx));
          const vx = Zx.toString(),
            dx = fx.createEffect(ax, {
              attributes: sx,
              uniformsNames: wx,
              uniformBuffersNames: lx,
              samplers: Nx,
              defines: vx,
              fallbacks: zx,
              onCompiled: Px,
              onError: Ux,
              indexParameters: Ix,
              processFinalCode: cx.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Zx.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, fx);
          return this._eventInfo.customCode = void 0, dx
        }
        _prepareDefines(px, gx, Zx) {
          let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const bx = gx.hasThinInstances,
            Fx = this.pG(),
            fx = Fx.uN();
          (0, Rx.Y)(Fx, px, Zx, !0, this._maxSimultaneousLights, this._disableLighting), Zx._needNormals = !0, (0, Rx.db)(Fx, Zx);
          const zx = this.needAlphaBlendingForMesh(px) && this.pG().useOrderIndependentTransparency;
          if ((0, Rx.hb)(Fx, Zx, this.canRenderToMRT && !zx), (0, Rx.gb)(Fx, Zx, zx), wp.e.PrepareDefines(fx.currentRenderPassId, px, Zx), Zx.METALLICWORKFLOW = this.isMetallicWorkflow(), Zx._areTexturesDirty) {
            Zx._needUVs = !1;
            for (let xx = 1; xx <= 6; ++xx) Zx["MAINUV" + xx] = !1;
            if (Fx.texturesEnabled) {
              Zx.ALBEDODIRECTUV = 0, Zx.BASE_WEIGHTDIRECTUV = 0, Zx.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Zx.AMBIENTDIRECTUV = 0, Zx.OPACITYDIRECTUV = 0, Zx.EMISSIVEDIRECTUV = 0, Zx.REFLECTIVITYDIRECTUV = 0, Zx.MICROSURFACEMAPDIRECTUV = 0, Zx.METALLIC_REFLECTANCEDIRECTUV = 0, Zx.REFLECTANCEDIRECTUV = 0, Zx.BUMPDIRECTUV = 0, Zx.LIGHTMAPDIRECTUV = 0, fx.getCaps().textureLOD && (Zx.LODBASEDMICROSFURACE = !0), this._albedoTexture && Ex.b.DiffuseTextureEnabled ? ((0, Rx._)(this._albedoTexture, Zx, "ALBEDO"), Zx.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Zx.ALBEDO = !1, this._baseWeightTexture && Ex.b.BaseWeightTextureEnabled ? (0, Rx._)(this._baseWeightTexture, Zx, "BASE_WEIGHT") : Zx.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Ex.b.BaseDiffuseRoughnessTextureEnabled ? (0, Rx._)(this._baseDiffuseRoughnessTexture, Zx, "BASE_DIFFUSE_ROUGHNESS") : Zx.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Ex.b.AmbientTextureEnabled ? ((0, Rx._)(this._ambientTexture, Zx, "AMBIENT"), Zx.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Zx.AMBIENT = !1, this._opacityTexture && Ex.b.OpacityTextureEnabled ? ((0, Rx._)(this._opacityTexture, Zx, "OPACITY"), Zx.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Zx.OPACITY = !1;
              const xx = this._getReflectionTexture(),
                px = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || fx.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, Rx.W)(Fx, xx, Zx, this.realTimeFiltering, this.realTimeFilteringQuality, !px), this._lightmapTexture && Ex.b.LightmapTextureEnabled ? ((0, Rx._)(this._lightmapTexture, Zx, "LIGHTMAP"), Zx.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Zx.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Zx.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Zx.LIGHTMAP = !1, this._emissiveTexture && Ex.b.EmissiveTextureEnabled ? ((0, Rx._)(this._emissiveTexture, Zx, "EMISSIVE"), Zx.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Zx.EMISSIVE = !1, Ex.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, Rx._)(this._metallicTexture, Zx, "REFLECTIVITY"), Zx.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Zx.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Zx.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Zx.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Zx.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, Rx._)(this._reflectivityTexture, Zx, "REFLECTIVITY"), Zx.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Zx.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Zx.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Zx.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Zx.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, Rx._)(this._metallicReflectanceTexture, Zx, "METALLIC_REFLECTANCE"), Zx.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Zx.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, Rx._)(this._reflectanceTexture, Zx, "REFLECTANCE"), Zx.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Zx.REFLECTANCE = !1) : (Zx.METALLIC_REFLECTANCE = !1, Zx.REFLECTANCE = !1), this._microSurfaceTexture ? (0, Rx._)(this._microSurfaceTexture, Zx, "MICROSURFACEMAP") : Zx.MICROSURFACEMAP = !1) : (Zx.REFLECTIVITY = !1, Zx.MICROSURFACEMAP = !1), fx.getCaps().standardDerivatives && this._bumpTexture && Ex.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, Rx._)(this._bumpTexture, Zx, "BUMP"), this._useParallax && this._albedoTexture && Ex.b.DiffuseTextureEnabled ? (Zx.PARALLAX = !0, Zx.PARALLAX_RHS = Fx.useRightHandedSystem, Zx.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Zx.PARALLAX = !1, Zx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Zx.BUMP = !1, Zx.PARALLAX = !1, Zx.PARALLAX_RHS = !1, Zx.PARALLAXOCCLUSION = !1, Zx.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ex.b.ReflectionTextureEnabled ? (Zx.ENVIRONMENTBRDF = !0, Zx.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Zx.ENVIRONMENTBRDF = !1, Zx.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Zx.ALPHAFROMALBEDO = !0 : Zx.ALPHAFROMALBEDO = !1
            }
            Zx.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === xx.LIGHTFALLOFF_STANDARD ? (Zx.USEPHYSICALLIGHTFALLOFF = !1, Zx.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === xx.LIGHTFALLOFF_GLTF ? (Zx.USEPHYSICALLIGHTFALLOFF = !1, Zx.USEGLTFLIGHTFALLOFF = !0) : (Zx.USEPHYSICALLIGHTFALLOFF = !0, Zx.USEGLTFLIGHTFALLOFF = !1), Zx.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Zx.TWOSIDEDLIGHTING = !0 : Zx.TWOSIDEDLIGHTING = !1, Zx.MIRRORED = !!Fx._mirroredCameraPosition, Zx.SPECULARAA = fx.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Zx._areTexturesDirty || Zx._areMiscDirty) && (Zx.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Zx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Zx.ALPHABLEND = this.needAlphaBlendingForMesh(px), Zx.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Zx.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Zx._areTexturesDirty && (Zx.TEXTURE_REPETITION_MODE = fx.version > 1 || fx.isWebGPU ? this.textureRepetitionMode : 0), Zx._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Zx), Zx.FORCENORMALFORWARD = this._forceNormalForward, Zx.RADIANCEOCCLUSION = this._useRadianceOcclusion, Zx.HORIZONOCCLUSION = this._useHorizonOcclusion, Zx._areMiscDirty && ((0, Rx.bb)(px, Fx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(px), Zx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, gx, this._isVertexOutputInvariant), Zx.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !px.isVerticesDataPresent(tx.h.NormalKind), Zx.DEBUGMODE = this._debugMode), (0, Rx.U)(Fx, fx, this, Zx, !!Px, Ux, bx), this._eventInfo.defines = Zx, this._eventInfo.mesh = px, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Rx.T)(px, Zx, !0, !0, !0, this._transparencyMode !== xx.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(xx, px, gx) {
          const Zx = {
            clipPlane: !1,
            useInstances: !1,
            ...gx
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const gx = new Yp(this._eventInfo.defineNames),
              Px = this._prepareEffect(xx, xx, gx, void 0, void 0, Zx.useInstances, Zx.clipPlane);
            this._onEffectCreatedObservable && (vp.effect = Px, vp.subMesh = null, this._onEffectCreatedObservable.notifyObservers(vp)), Px.isReady() ? px && px(this) : Px.onCompileObservable.add((() => {
              px && px(this)
            }))
          })()
        }
        buildUniformLayout() {
          const xx = this._uniformBuffer;
          xx.addUniform("vAlbedoInfos", 2), xx.addUniform("vBaseWeightInfos", 2), xx.addUniform("vBaseDiffuseRoughnessInfos", 2), xx.addUniform("vAmbientInfos", 4), xx.addUniform("vOpacityInfos", 2), xx.addUniform("vEmissiveInfos", 2), xx.addUniform("vLightmapInfos", 2), xx.addUniform("vReflectivityInfos", 3), xx.addUniform("vMicroSurfaceSamplerInfos", 2), xx.addUniform("vBumpInfos", 3), xx.addUniform("albedoMatrix", 16), xx.addUniform("baseWeightMatrix", 16), xx.addUniform("baseDiffuseRoughnessMatrix", 16), xx.addUniform("ambientMatrix", 16), xx.addUniform("opacityMatrix", 16), xx.addUniform("emissiveMatrix", 16), xx.addUniform("lightmapMatrix", 16), xx.addUniform("reflectivityMatrix", 16), xx.addUniform("microSurfaceSamplerMatrix", 16), xx.addUniform("bumpMatrix", 16), xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("vAlbedoColor", 4), xx.addUniform("baseWeight", 1), xx.addUniform("baseDiffuseRoughness", 1), xx.addUniform("vLightingIntensity", 4), xx.addUniform("pointSize", 1), xx.addUniform("vReflectivityColor", 4), xx.addUniform("vEmissiveColor", 3), xx.addUniform("vAmbientColor", 3), xx.addUniform("vDebugMode", 2), xx.addUniform("vMetallicReflectanceFactors", 4), xx.addUniform("vMetallicReflectanceInfos", 2), xx.addUniform("metallicReflectanceMatrix", 16), xx.addUniform("vReflectanceInfos", 2), xx.addUniform("reflectanceMatrix", 16), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Rx.jb)(xx, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(xx, px, gx) {
          const Zx = this.pG(),
            Px = gx.materialDefines;
          if (!Px) return;
          const Ux = gx.effect;
          if (!Ux) return;
          this._activeEffect = Ux, px.getMeshUniformBuffer().bindToEffect(Ux, "Mesh"), px.transferToEffect(xx);
          const bx = Zx.uN();
          this._uniformBuffer.bindToEffect(Ux, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Zx, px, xx, this.isFrozen), wp.e.Bind(bx.currentRenderPassId, this._activeEffect, px, xx, this);
          const Fx = Zx.activeCamera;
          Fx ? this._uniformBuffer.updateFloat4("cameraInfo", Fx.minZ, Fx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const fx = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", fx[0], fx[1], fx[2], fx[3]), this._eventInfo.subMesh = gx, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Px.OBJECTSPACE_NORMALMAP && (xx.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const zx = this._mustRebind(Zx, Ux, gx, px.visibility),
            kx = bx._features.needToAlwaysBindUniformBuffers;
          (0, Rx.h)(px, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, sp.b)(this._activeEffect, this._vertexPullingMetadata);
          let sx = null;
          const ax = this._uniformBuffer;
          if (zx) {
            if (this.bindViewProjection(Ux), sx = this._getReflectionTexture(), !ax.useUbo || !this.isFrozen || !ax.isSync || gx._drawWrapper._forceRebindOnNextCall) {
              if (Zx.texturesEnabled && (this._albedoTexture && Ex.b.DiffuseTextureEnabled && (ax.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, Rx.A)(this._albedoTexture, ax, "albedo")), this._baseWeightTexture && Ex.b.BaseWeightTextureEnabled && (ax.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, Rx.A)(this._baseWeightTexture, ax, "baseWeight")), this._baseDiffuseRoughnessTexture && Ex.b.BaseDiffuseRoughnessTextureEnabled && (ax.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, Rx.A)(this._baseDiffuseRoughnessTexture, ax, "baseDiffuseRoughness")), this._ambientTexture && Ex.b.AmbientTextureEnabled && (ax.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, Rx.A)(this._ambientTexture, ax, "ambient")), this._opacityTexture && Ex.b.OpacityTextureEnabled && (ax.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Rx.A)(this._opacityTexture, ax, "opacity")), this._emissiveTexture && Ex.b.EmissiveTextureEnabled && (ax.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Rx.A)(this._emissiveTexture, ax, "emissive")), this._lightmapTexture && Ex.b.LightmapTextureEnabled && (ax.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Rx.A)(this._lightmapTexture, ax, "lightmap")), Ex.b.SpecularTextureEnabled && (this._metallicTexture ? (ax.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, Rx.A)(this._metallicTexture, ax, "reflectivity")) : this._reflectivityTexture && (ax.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, Rx.A)(this._reflectivityTexture, ax, "reflectivity")), this._metallicReflectanceTexture && (ax.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, Rx.A)(this._metallicReflectanceTexture, ax, "metallicReflectance")), this._reflectanceTexture && Px.REFLECTANCE && (ax.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, Rx.A)(this._reflectanceTexture, ax, "reflectance")), this._microSurfaceTexture && (ax.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, Rx.A)(this._microSurfaceTexture, ax, "microSurfaceSampler"))), this._bumpTexture && bx.getCaps().standardDerivatives && Ex.b.BumpTextureEnabled && !this._disableBumpMap && (ax.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, Rx.A)(this._bumpTexture, ax, "bump"), Zx._mirroredCameraPosition ? ax.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ax.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Rx.n)(Zx, Px, ax, this._reflectionColor, sx, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && ax.updateFloat("pointSize", this.pointSize), Px.METALLICWORKFLOW) {
                ux.g.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, ux.g.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const xx = this.subSurface?._indexOfRefraction ?? 1.5,
                  px = 1;
                ux.g.Color4[0].b = xx;
                const gx = Math.pow((xx - px) / (xx + px), 2);
                ux.g.Color4[0].a = gx, ax.updateDirectColor4("vReflectivityColor", ux.g.Color4[0]), ax.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else ax.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              ax.updateColor3("vEmissiveColor", Ex.b.EmissiveTextureEnabled ? this._emissiveColor : ux.b.BlackReadOnly), !Px.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? ax.updateColor4("vAlbedoColor", this._albedoColor, 1) : ax.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), ax.updateFloat("baseWeight", this._baseWeight), ax.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Zx.environmentIntensity, this._lightingInfos.w = this._specularIntensity, ax.updateVector4("vLightingIntensity", this._lightingInfos), Zx.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), ax.updateColor3("vAmbientColor", this._globalAmbientColor), ax.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Zx.texturesEnabled && (this._albedoTexture && Ex.b.DiffuseTextureEnabled && ax.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Ex.b.BaseWeightTextureEnabled && ax.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Ex.b.BaseDiffuseRoughnessTextureEnabled && ax.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Ex.b.AmbientTextureEnabled && ax.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Ex.b.OpacityTextureEnabled && ax.setTexture("opacitySampler", this._opacityTexture), (0, Rx.p)(Zx, Px, ax, sx, this.realTimeFiltering), Px.ENVIRONMENTBRDF && ax.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Ex.b.EmissiveTextureEnabled && ax.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Ex.b.LightmapTextureEnabled && ax.setTexture("lightmapSampler", this._lightmapTexture), Ex.b.SpecularTextureEnabled && (this._metallicTexture ? ax.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && ax.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && ax.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Px.REFLECTANCE && ax.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && ax.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && bx.getCaps().standardDerivatives && Ex.b.BumpTextureEnabled && !this._disableBumpMap && ax.setTexture("bumpSampler", this._bumpTexture)), this.pG().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(px) && this.pG().depthPeelingRenderer.bind(Ux), this._eventInfo.subMesh = gx, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, kp.f)(this._activeEffect, this, Zx), this.bindEyePosition(Ux)
          } else kx && (this._needToBindSceneUbo = !0);
          !zx && this.isFrozen && !kx || !Zx.lightsEnabled || this._disableLighting || (0, Rx.r)(Zx, px, this._activeEffect, Px, this._maxSimultaneousLights), !zx && this.isFrozen || ((Zx.fogEnabled && px.applyFog && Zx.fogMode !== Kx.d.FOGMODE_NONE || sx || this.subSurface.refractionTexture || px.receiveShadows || Px.PREPASS || Px.CLUSTLIGHT_BATCH) && this.bindView(Ux), (0, Rx.j)(Zx, px, this._activeEffect, !0), Px.NUM_MORPH_INFLUENCERS && (0, Rx.w)(px, this._activeEffect), Px.BAKED_VERTEX_ANIMATION_TEXTURE && px.bakedVertexAnimationManager?.bind(Ux, Px.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Rx.u)(Px, this._activeEffect, Zx)), this._afterBind(px, this._activeEffect, gx), ax.update()
        }
        getAnimatables() {
          const xx = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && xx.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && xx.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && xx.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && xx.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && xx.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && xx.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && xx.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? xx.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && xx.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && xx.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && xx.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && xx.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && xx.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && xx.push(this._microSurfaceTexture), xx
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.pG().environmentTexture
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
          const xx = this.pG().enableSubSurfaceForPrePass();
          return xx && (xx.enabled = !0), !0
        }
        dispose(xx, px) {
          this._breakShaderLoadedCheck = !0, px && (this._environmentBRDFTexture && this.pG().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, px)
        }
      }, px = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(Px[Symbol.metadata] ?? null) : void 0;
        Zx = [(0, Tx.h)("_markAllSubMeshesAsMiscDirty")], (0, Lx.h)(xx, null, Zx, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "debugMode" in xx,
            get: xx => xx.debugMode,
            set: (xx, px) => {
              xx.debugMode = px
            }
          },
          metadata: px
        }, bx, Fx), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx.PBRMATERIAL_OPAQUE = Ux.b.MATERIAL_OPAQUE, xx.PBRMATERIAL_ALPHATEST = Ux.b.MATERIAL_ALPHATEST, xx.PBRMATERIAL_ALPHABLEND = Ux.b.MATERIAL_ALPHABLEND, xx.PBRMATERIAL_ALPHATESTANDBLEND = Ux.b.MATERIAL_ALPHATESTANDBLEND, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, xx.LIGHTFALLOFF_PHYSICAL = 0, xx.LIGHTFALLOFF_GLTF = 1, xx.LIGHTFALLOFF_STANDARD = 2, xx.ForceGLSL = !1, xx._ShaderLoader = new ap.c((() => [Promise.all([gx.e(677), gx.e(688)]).then((() => gx(67868))), Promise.all([gx.e(682), gx.e(678), gx.e(740), gx.e(691), gx.e(739)]).then((() => gx(67892)))]), (() => [Promise.all([gx.e(696), gx.e(698), gx.e(705)]).then((() => gx(67973))), Promise.all([gx.e(696), gx.e(699), gx.e(743), gx.e(709), gx.e(742)]).then((() => gx(67995)))])), xx
    })();
    Object.getOwnPropertyDescriptor(hp.prototype, "decalMap") || Object.defineProperty(hp.prototype, "decalMap", (0, cp.h)("PBRBaseMaterial", "decalMap")), (0, gx(57266).d)();
    var np = gx(44143);
    var op = gx(44214),
      Lp = gx(57253),
      Tp = gx(43959),
      Cp = gx(43970),
      Hp = gx(44058);
    let Bp = !1;
    const ep = new ux.c,
      Xp = new ux.c;
    class yp extends Lp.d {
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
          for (let px = 0; px < this._textures.length; px++) this._textures[px].wrapU = xx
      }
      set wrapV(xx) {
        if (this._textures)
          for (let px = 0; px < this._textures.length; px++) this._textures[px].wrapV = xx
      }
      constructor(xx, px, gx, Zx, Px, Ux) {
        const bx = !(!Px || !Px.generateMipMaps) && Px.generateMipMaps,
          Fx = !(!Px || !Px.generateDepthTexture) && Px.generateDepthTexture,
          fx = Px && Px.depthTextureFormat ? Px.depthTextureFormat : 15,
          zx = !Px || void 0 === Px.doNotChangeAspectRatio || Px.doNotChangeAspectRatio,
          kx = !(!Px || !Px.drawOnlyOnFirstAttachmentByDefault) && Px.drawOnlyOnFirstAttachmentByDefault;
        if (super(xx, px, Zx, bx, zx, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), Bp || (Bp = !0, Cp.ThinEngine.prototype.restoreSingleAttachment = function() {
            const xx = this._gl;
            this.bindAttachments([xx.BACK])
          }, Cp.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const xx = this._gl;
            this.bindAttachments([xx.COLOR_ATTACHMENT0])
          }, Cp.ThinEngine.prototype.buildTextureLayout = function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const gx = this._gl,
              Zx = [];
            if (px) Zx.push(gx.BACK);
            else
              for (let Px = 0; Px < xx.length; Px++) xx[Px] ? Zx.push(gx["COLOR_ATTACHMENT" + Px]) : Zx.push(gx.NONE);
            return Zx
          }, Cp.ThinEngine.prototype.bindAttachments = function(xx) {
            const px = this._gl,
              gx = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, gx)
              for (let Zx = 0; Zx < xx.length; Zx++) xx[Zx] !== px.NONE && gx[Zx] && (0, Hp.d)(gx[Zx].format) && (this._integerMRTAttachmentsMask |= 1 << Zx);
            px.drawBuffers(xx)
          }, Cp.ThinEngine.prototype.clearAttachments = function(xx, px, gx, Zx) {
            let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const bx = this._currentRenderTarget?.textures;
            let Fx = !1;
            if (gx && xx && bx)
              for (let fx = 0; fx < px.length; fx++) {
                const xx = bx[fx];
                if (px[fx] !== this._gl.NONE && xx && (0, Hp.d)(xx.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Fx = !0;
                  break
                }
              }
            if (!Fx || !xx || !bx) return this.bindAttachments(px), void this.clear(xx, gx, Zx, Px, Ux);
            this.bindAttachments(px), this._applyColorWriteState();
            for (let fx = 0; fx < px.length; fx++) {
              const gx = bx[fx];
              if (px[fx] !== this._gl.NONE && gx) {
                let px = xx;
                if ((0, Hp.d)(gx.format)) {
                  const Zx = (0, Hp.f)(gx.type);
                  px = Zx ? ep : Xp;
                  const Px = Zx ? 255 : 1;
                  px.r = Math.round(xx.r * Px), px.g = Math.round(xx.g * Px), px.b = Math.round(xx.b * Px), px.a = Math.round(xx.a * Px)
                }
                this._clearColorAttachment(fx, px, gx.format, gx.type)
              }
            }
            if (Zx || Px) {
              const xx = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Zx, Px, Ux)
              } finally {
                this._integerMRTAttachmentsMask = xx
              }
            }
          }, Cp.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, xx.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(xx), px || this.generateMipMapsMultiFramebuffer(xx), gx && (xx._MSAAFramebuffer && this._bindUnboundFramebuffer(xx._framebuffer), gx()), this._bindUnboundFramebuffer(null)
          }, Cp.ThinEngine.prototype.createMultipleRenderTarget = function(xx, px) {
            let gx, Zx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Px = !1,
              Ux = !0,
              bx = !1,
              Fx = !1,
              fx = 1,
              zx = 1,
              kx = [],
              sx = [],
              ax = [],
              wx = [],
              Nx = [],
              lx = [],
              Ix = [],
              cx = [],
              vx = [],
              dx = !1;
            const Yx = this._createHardwareRenderTargetWrapper(!0, !1, xx);
            void 0 !== px && (Px = void 0 !== px.generateMipMaps && px.generateMipMaps, Ux = void 0 === px.generateDepthBuffer || px.generateDepthBuffer, bx = void 0 !== px.generateStencilBuffer && px.generateStencilBuffer, Fx = void 0 !== px.generateDepthTexture && px.generateDepthTexture, fx = px.uzx ?? 1, zx = px.samples ?? zx, kx = px.types || kx, sx = px.samplingModes || sx, ax = px.useSRGBBuffers || ax, wx = px.formats || wx, Nx = px.targetTypes || Nx, lx = px.faceIndex || lx, Ix = px.layerIndex || Ix, cx = px.layerCounts || cx, vx = px.labels || vx, dx = px.dontCreateTextures ?? !1, this.dl > 1 && (13 === px.depthTextureFormat || 17 === px.depthTextureFormat || 16 === px.depthTextureFormat || 14 === px.depthTextureFormat || 18 === px.depthTextureFormat) && (gx = px.depthTextureFormat)), void 0 === gx && (gx = bx ? 13 : 14);
            const qx = this._gl,
              hx = this._currentFramebuffer,
              nx = qx.createFramebuffer();
            this._bindUnboundFramebuffer(nx);
            const ox = xx.width ?? xx,
              Lx = xx.height ?? xx,
              Tx = [],
              Hx = [],
              Bx = this.dl > 1 && (13 === gx || 17 === gx || 18 === gx);
            Yx.label = px?.label ?? "MultiRenderTargetWrapper", Yx._framebuffer = nx, Yx._generateDepthBuffer = Fx || Ux, Yx._generateStencilBuffer = Fx ? Bx : bx, Yx._depthStencilBuffer = this._setupFramebufferDepthAttachments(Yx._generateStencilBuffer, Yx._generateDepthBuffer, ox, Lx, 1, gx), Yx._attachments = Hx;
            for (let ex = 0; ex < fx; ex++) {
              let xx = sx[ex] || 3,
                px = kx[ex] || 0,
                gx = ax[ex] || !1;
              const Zx = wx[ex] || 5,
                Ux = Nx[ex] || 3553,
                bx = cx[ex] ?? 1;
              (1 !== px || this._caps.textureFloatLinearFiltering) && (2 !== px || this._caps.textureHalfFloatLinearFiltering) || (xx = 1);
              const Fx = this._getSamplingParameters(xx, Px);
              1 !== px || this._caps.textureFloat || (px = 0, Cx.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), gx = gx && this._caps.supportSRGBBuffers && (this.dl > 1 || this.isWebGPU);
              const fx = this.dl > 1,
                zx = qx[fx ? "COLOR_ATTACHMENT" + ex : "COLOR_ATTACHMENT" + ex + "_WEBGL"];
              if (Hx.push(zx), -1 === Ux || dx) continue;
              const lx = new Tp.d(this, 6);
              Tx[ex] = lx, qx.activeTexture(qx["TEXTURE" + ex]), qx.bindTexture(Ux, lx._hardwareTexture.underlyingResource), qx.texParameteri(Ux, qx.TEXTURE_MAG_FILTER, Fx.mag), qx.texParameteri(Ux, qx.TEXTURE_MIN_FILTER, Fx.min), qx.texParameteri(Ux, qx.TEXTURE_WRAP_S, qx.CLAMP_TO_EDGE), qx.texParameteri(Ux, qx.TEXTURE_WRAP_T, qx.CLAMP_TO_EDGE);
              const Ix = this._getRGBABufferInternalSizedFormat(px, Zx, gx),
                hx = this._getInternalFormat(Zx),
                nx = this._getWebGLTextureType(px);
              if (!fx || 35866 !== Ux && 32879 !== Ux)
                if (34067 === Ux) {
                  for (let xx = 0; xx < 6; xx++) qx.texImage2D(qx.TEXTURE_CUBE_MAP_POSITIVE_X + xx, 0, Ix, ox, Lx, 0, hx, nx, null);
                  lx.isCube = !0
                } else qx.texImage2D(qx.TEXTURE_2D, 0, Ix, ox, Lx, 0, hx, nx, null);
              else 35866 === Ux ? lx.is2DArray = !0 : lx.is3D = !0, lx.baseDepth = lx.depth = bx, qx.texImage3D(Ux, 0, Ix, ox, Lx, bx, 0, hx, nx, null);
              Px && qx.generateMipmap(Ux), this._bindTextureDirectly(Ux, null), lx.baseWidth = ox, lx.baseHeight = Lx, lx.width = ox, lx.height = Lx, lx.isReady = !0, lx.samples = 1, lx.generateMipMaps = Px, lx.samplingMode = xx, lx.type = px, lx._useSRGBBuffer = gx, lx.format = Zx, lx.label = vx[ex] ?? Yx.label + "-Texture" + ex, this._internalTexturesCache.push(lx)
            }
            if (Fx && this._caps.depthTextureExtension && !dx) {
              const xx = new Tp.d(this, 14);
              let px = 5,
                Zx = qx.DEPTH_COMPONENT16,
                Ux = qx.DEPTH_COMPONENT,
                bx = qx.UNSIGNED_SHORT,
                Fx = qx.DEPTH_ATTACHMENT;
              this.dl < 2 ? Zx = qx.DEPTH_COMPONENT : 14 === gx ? (px = 1, bx = qx.FLOAT, Zx = qx.DEPTH_COMPONENT32F) : 18 === gx ? (px = 0, bx = qx.FLOAT_32_UNSIGNED_INT_24_8_REV, Zx = qx.DEPTH32F_STENCIL8, Ux = qx.DEPTH_STENCIL, Fx = qx.DEPTH_STENCIL_ATTACHMENT) : 16 === gx ? (px = 0, bx = qx.UNSIGNED_INT, Zx = qx.DEPTH_COMPONENT24, Fx = qx.DEPTH_ATTACHMENT) : 13 !== gx && 17 !== gx || (px = 12, bx = qx.UNSIGNED_INT_24_8, Zx = qx.DEPTH24_STENCIL8, Ux = qx.DEPTH_STENCIL, Fx = qx.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(qx.TEXTURE_2D, xx, !0), qx.texParameteri(qx.TEXTURE_2D, qx.TEXTURE_MAG_FILTER, qx.NEAREST), qx.texParameteri(qx.TEXTURE_2D, qx.TEXTURE_MIN_FILTER, qx.NEAREST), qx.texParameteri(qx.TEXTURE_2D, qx.TEXTURE_WRAP_S, qx.CLAMP_TO_EDGE), qx.texParameteri(qx.TEXTURE_2D, qx.TEXTURE_WRAP_T, qx.CLAMP_TO_EDGE), qx.texImage2D(qx.TEXTURE_2D, 0, Zx, ox, Lx, 0, Ux, bx, null), qx.framebufferTexture2D(qx.FRAMEBUFFER, Fx, qx.TEXTURE_2D, xx._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(qx.TEXTURE_2D, null), Yx._depthStencilTexture = xx, Yx._depthStencilTextureWithStencil = Bx, xx.baseWidth = ox, xx.baseHeight = Lx, xx.width = ox, xx.height = Lx, xx.isReady = !0, xx.samples = 1, xx.generateMipMaps = Px, xx.samplingMode = 1, xx.format = gx, xx.type = px, xx.label = Yx.label + "-DepthStencil", Tx[fx] = xx, this._internalTexturesCache.push(xx)
            }
            if (Yx.setTextures(Tx), Zx && qx.drawBuffers(Hx), this._bindUnboundFramebuffer(hx), Yx.setLayerAndFaceIndices(Ix, lx), this.resetTextureCache(), dx) {
              if (zx > 1) {
                const xx = qx.createFramebuffer();
                if (!xx) throw new Error("Unable to create multi sampled framebuffer");
                Yx._samples = zx, Yx._MSAAFramebuffer = xx, fx > 0 && Zx && (this._bindUnboundFramebuffer(xx), qx.drawBuffers(Hx), this._bindUnboundFramebuffer(hx))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(Yx, zx, Zx);
            return Yx
          }, Cp.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(xx, px) {
            let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.dl < 2 || !xx) return 1;
            if (xx.samples === px) return px;
            const Zx = this._gl;
            px = Math.min(px, this.getCaps().maxMSAASamples), xx._depthStencilBuffer && (Zx.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = null), xx._MSAAFramebuffer && (Zx.deleteFramebuffer(xx._MSAAFramebuffer), xx._MSAAFramebuffer = null);
            const Px = xx._attachments.length;
            for (let bx = 0; bx < Px; bx++) {
              const px = xx.textures[bx]._hardwareTexture;
              px?.releaseMSAARenderBuffers()
            }
            if (px > 1 && "function" === typeof Zx.renderbufferStorageMultisample) {
              const Ux = Zx.createFramebuffer();
              if (!Ux) throw new Error("Unable to create multi sampled framebuffer");
              xx._MSAAFramebuffer = Ux, this._bindUnboundFramebuffer(Ux);
              const bx = [];
              for (let gx = 0; gx < Px; gx++) {
                const Px = xx.textures[gx],
                  Ux = Px._hardwareTexture,
                  Fx = Zx[this.dl > 1 ? "COLOR_ATTACHMENT" + gx : "COLOR_ATTACHMENT" + gx + "_WEBGL"],
                  fx = this._createRenderBuffer(Px.width, Px.height, px, -1, this._getRGBABufferInternalSizedFormat(Px.type, Px.format, Px._useSRGBBuffer), Fx);
                if (!fx) throw new Error("Unable to create multi sampled framebuffer");
                Ux.addMSAARenderBuffer(fx), Px.samples = px, bx.push(Fx)
              }
              gx && Zx.drawBuffers(bx)
            } else this._bindUnboundFramebuffer(xx._framebuffer);
            const Ux = xx._depthStencilTexture ? xx._depthStencilTexture.format : void 0;
            return xx._depthStencilBuffer = this._setupFramebufferDepthAttachments(xx._generateStencilBuffer, xx._generateDepthBuffer, xx.width, xx.height, px, Ux), this._bindUnboundFramebuffer(null), xx._samples = px, px
          }, Cp.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(xx) {
            const px = xx,
              gx = this._gl;
            if (px.isMulti)
              for (let Zx = 0; Zx < px._attachments.length; Zx++) {
                const xx = px.textures[Zx];
                !xx?.generateMipMaps || xx?.isCube || xx?.is3D || (this._bindTextureDirectly(gx.TEXTURE_2D, xx, !0), gx.generateMipmap(gx.TEXTURE_2D), this._bindTextureDirectly(gx.TEXTURE_2D, null))
              }
          }, Cp.ThinEngine.prototype.resolveMultiFramebuffer = function(xx) {
            const px = xx,
              gx = this._gl;
            if (!px._MSAAFramebuffer || !px.isMulti) return;
            let Zx = px.resolveMSAAColors ? gx.COLOR_BUFFER_BIT : 0;
            Zx |= px._generateDepthBuffer && px.resolveMSAADepth ? gx.DEPTH_BUFFER_BIT : 0, Zx |= px._generateStencilBuffer && px.resolveMSAAStencil ? gx.STENCIL_BUFFER_BIT : 0;
            const Px = px._attachments,
              Ux = Px.length;
            gx.bindFramebuffer(gx.READ_FRAMEBUFFER, px._MSAAFramebuffer), gx.bindFramebuffer(gx.DRAW_FRAMEBUFFER, px._framebuffer);
            for (let bx = 0; bx < Ux; bx++) {
              const xx = px.textures[bx];
              for (let px = 0; px < Ux; px++) Px[px] = gx.NONE;
              Px[bx] = gx[this.dl > 1 ? "COLOR_ATTACHMENT" + bx : "COLOR_ATTACHMENT" + bx + "_WEBGL"], gx.readBuffer(Px[bx]), gx.drawBuffers(Px), gx.blitFramebuffer(0, 0, xx.width, xx.height, 0, 0, xx.width, xx.height, Zx, gx.NEAREST)
            }
            for (let bx = 0; bx < Ux; bx++) Px[bx] = gx[this.dl > 1 ? "COLOR_ATTACHMENT" + bx : "COLOR_ATTACHMENT" + bx + "_WEBGL"];
            gx.drawBuffers(Px), gx.bindFramebuffer(this._gl.FRAMEBUFFER, px._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Ux;
        const sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [],
          cx = [],
          vx = [];
        this._initTypes(gx, sx, ax, wx, Nx, lx, Ix, cx, vx, Px);
        const dx = !Px || void 0 === Px.generateDepthBuffer || Px.generateDepthBuffer,
          Yx = !(!Px || void 0 === Px.generateStencilBuffer) && Px.generateStencilBuffer,
          qx = Px && Px.samples ? Px.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: ax,
          generateMipMaps: bx,
          generateDepthBuffer: dx,
          generateStencilBuffer: Yx,
          generateDepthTexture: Fx,
          depthTextureFormat: fx,
          types: sx,
          uzx: gx,
          useSRGBBuffers: wx,
          samples: qx,
          formats: Nx,
          targetTypes: lx,
          faceIndex: Ix,
          layerIndex: cx,
          layerCounts: vx,
          labels: Ux,
          label: xx
        }, this._count = gx, this._drawOnlyOnFirstAttachmentByDefault = kx, gx > 0 && (this._createInternalTextures(), this._createTextures(Ux))
      }
      _initTypes(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        for (let kx = 0; kx < xx; kx++) zx && zx.types && void 0 !== zx.types[kx] ? px.push(zx.types[kx]) : px.push(zx && zx.defaultType ? zx.defaultType : 0), zx && zx.samplingModes && void 0 !== zx.samplingModes[kx] ? gx.push(zx.samplingModes[kx]) : gx.push(Bx.e.BILINEAR_SAMPLINGMODE), zx && zx.useSRGBBuffers && void 0 !== zx.useSRGBBuffers[kx] ? Zx.push(zx.useSRGBBuffers[kx]) : Zx.push(!1), zx && zx.formats && void 0 !== zx.formats[kx] ? Px.push(zx.formats[kx]) : Px.push(5), zx && zx.targetTypes && void 0 !== zx.targetTypes[kx] ? Ux.push(zx.targetTypes[kx]) : Ux.push(3553), zx && zx.faceIndex && void 0 !== zx.faceIndex[kx] ? bx.push(zx.faceIndex[kx]) : bx.push(0), zx && zx.layerIndex && void 0 !== zx.layerIndex[kx] ? Fx.push(zx.layerIndex[kx]) : Fx.push(0), zx && zx.layerCounts && void 0 !== zx.layerCounts[kx] ? fx.push(zx.layerCounts[kx]) : fx.push(1)
      }
      _createInternaTextureIndexMapping() {
        const xx = {},
          px = [];
        if (!this._renderTarget) return px;
        const gx = this._renderTarget.textures;
        for (let Zx = 0; Zx < gx.length; Zx++) {
          const Px = gx[Zx];
          if (!Px) continue;
          const Ux = xx[Px.uniqueId];
          void 0 !== Ux ? px[Zx] = Ux : xx[Px.uniqueId] = Zx
        }
        return px
      }
      _rebuild() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || xx) return;
        const Zx = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), px && (this._releaseTextures(), this._createTextures(gx));
        const Px = this._renderTarget.textures;
        for (let Ux = 0; Ux < Px.length; Ux++) {
          const xx = this._textures[Ux];
          void 0 !== Zx[Ux] && this._renderTarget.setTexture(Px[Zx[Ux]], Ux), xx._texture = Px[Ux], xx._texture && (xx._noMipmap = !xx._texture.useMipMaps, xx._useSRGBBuffer = xx._texture._useSRGBBuffer)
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
        const px = this._renderTarget.textures;
        this._textures = [];
        for (let gx = 0; gx < px.length; gx++) {
          const Zx = new Bx.e(null, this.pG());
          xx?.[gx] && (Zx.name = xx[gx]), Zx._texture = px[gx], Zx._texture && (Zx._noMipmap = !Zx._texture.useMipMaps, Zx._useSRGBBuffer = Zx._texture._useSRGBBuffer), this._textures.push(Zx)
        }
      }
      setInternalTexture(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === px && (this._texture = xx), this.renderTarget.setTexture(xx, px, gx), this.textures[px] || (this.textures[px] = new Bx.e(null, this.pG()), this.textures[px].name = this._textureNames?.[px] ?? this.textures[px].name), this.textures[px]._texture = xx, this.textures[px]._noMipmap = !xx.useMipMaps, this.textures[px]._useSRGBBuffer = xx._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[px] = xx.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[px] = xx.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[px] = xx._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[px])) {
          let gx;
          gx = xx.is2DArray ? 35866 : xx.isCube ? 34067 : xx.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[px] = gx
        }
      }
      setLayerAndFaceIndex(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[xx] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[xx] = px), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[xx] = gx), this.renderTarget.setLayerAndFaceIndex(xx, px, gx))
      }
      setLayerAndFaceIndices(xx, px) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = xx, this._multiRenderTargetOptions.faceIndex = px, this.renderTarget.setLayerAndFaceIndices(xx, px))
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
      updateCount(xx, px, gx) {
        this._multiRenderTargetOptions.uzx = xx, this._count = xx;
        const Zx = [],
          Px = [],
          Ux = [],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [];
        this._textureNames = gx, this._initTypes(xx, Zx, Px, Ux, bx, Fx, fx, zx, kx, px), this._multiRenderTargetOptions.types = Zx, this._multiRenderTargetOptions.samplingModes = Px, this._multiRenderTargetOptions.useSRGBBuffers = Ux, this._multiRenderTargetOptions.formats = bx, this._multiRenderTargetOptions.targetTypes = Fx, this._multiRenderTargetOptions.faceIndex = fx, this._multiRenderTargetOptions.layerIndex = zx, this._multiRenderTargetOptions.layerCounts = kx, this._multiRenderTargetOptions.labels = gx, this._rebuild(!1, !0, gx)
      }
      _unbindFrameBuffer(xx, px) {
        this._renderTarget && xx.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(px)
        }))
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), xx ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const xx = this._renderTarget?.textures;
        if (xx) {
          for (let px = xx.length - 1; px >= 0; px--) this._textures[px]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var Dp = gx(44281);
    class Jp {
      constructor(xx) {
        this.name = Dp.e.NAME_GEOMETRYBUFFERRENDERER, this.Rl = xx
      }
      register() {
        this.Rl._gatherRenderTargetsStage.registerStep(Dp.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(xx) {
        this.Rl._geometryBufferRenderer && xx.push(this.Rl._geometryBufferRenderer.getGBuffer())
      }
    }
    let Qp = !1;
    var Kp;
    ! function(xx) {
      xx[xx.Small = 0] = "Small", xx[xx.Medium = 1] = "Medium", xx[xx.Large = 2] = "Large", xx[xx.ExtraLarge = 3] = "ExtraLarge"
    }(Kp || (Kp = {}));
    const Wp = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      tp = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Op {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(xx) {
        if (xx && this._enableMeshBlendTag && !this._scene.uN().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(xx, px) {
        xx === Op.POSITION_TEXTURE_TYPE ? (this._positionIndex = px, this._enablePosition = !0) : xx === Op.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = px, this._enableVelocity = !0) : xx === Op.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = px, this._enableVelocityLinear = !0) : xx === Op.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = px, this._enableReflectivity = !0) : xx === Op.DEPTH_TEXTURE_TYPE ? (this._depthIndex = px, this._enableDepth = !0) : xx === Op.NORMAL_TEXTURE_TYPE ? (this._normalIndex = px, this._enableNormal = !0) : xx === Op.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = px, this._enableScreenspaceDepth = !0) : xx === Op.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = px, this._enableIrradiance = !0) : xx === Op.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = px, this._enableObjectId = !0) : xx === Op.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = px, this._enableMeshBlendTag = !0)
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
          case Op.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Op.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Op.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Op.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Op.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Op.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Op.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Op.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Op.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Op.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const xx = this._scene.uN(),
            px = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8),
            gx = this._assignRenderTargetIndices()[0] + 1;
          if (xx.getCaps().drawBuffersExtension && gx > px) throw new Error(`GeometryBufferRenderer: ${gx} color attachments were requested, but this engine supports at most ${px}`)
        }
        this._enableObjectId = xx, xx || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(xx) {
        if (this._enableMeshBlendTag !== xx) {
          if (xx) {
            const xx = this._scene.uN();
            if (! function(xx) {
                return "NATIVE" !== xx.shaderPlatformName && (xx.isWebGPU || 2 === xx.dl)
              }(xx)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !xx.isWebGPU && !xx.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const px = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8),
                gx = this._assignRenderTargetIndices()[0] + 1;
              if (xx.getCaps().drawBuffersExtension && gx > px) throw new Error(`GeometryBufferRenderer: ${gx} color attachments were requested, but this engine supports at most ${px}`)
            }
          }
          this._enableMeshBlendTag = xx, xx || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Rl() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        var Px;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new ux.c(0, 0, 0, 0), this._clearDepthColor = new ux.c(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = xx, this._ratioOrDimensions = px, this._useUbo = xx.uN().supportsUniformBuffers, this._depthFormat = gx, this._textureTypesAndFormats = Zx || {}, this._initShaderSourceAsync(), Px = Op, Qp || (Qp = !0, Object.defineProperty(Kx.d.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(xx) {
            xx && xx.isSupported && (this._geometryBufferRenderer = xx)
          },
          enumerable: !0,
          configurable: !0
        }), Kx.d.prototype.enableGeometryBufferRenderer = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            gx = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Px(this, xx, px, gx), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Kx.d.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Px._SceneComponentInitialization = xx => {
          let px = xx._getComponent(Dp.e.NAME_GEOMETRYBUFFERRENDERER);
          px || (px = new Jp(xx), xx.iUx(px))
        }), Op._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.uN().isWebGPU && !Op.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([gx.e(697).then((() => gx(68185))), Promise.all([gx.e(696), gx.e(708)]).then((() => gx(68192)))])) : await Promise.all([gx.e(680).then((() => gx(68195))), gx.e(679).then((() => gx(68204)))]), this._shadersLoaded = !0
      }
      isReady(xx, px) {
        if (!this._shadersLoaded) return !1;
        const gx = xx.jN();
        if (gx && gx.disableDepthWrite) return !1;
        if (function(xx) {
            return xx._isGaussianSplatting || "GaussianSplattingMesh" === (px = xx.getClassName()) || "GaussianSplattingStream" === px;
            var px
          }(xx.getMesh())) return !1;
        const Zx = [],
          Px = [tx.h.PositionKind],
          Ux = xx.getMesh();
        Ux.isVerticesDataPresent(tx.h.NormalKind) && (Zx.push("#define HAS_NORMAL_ATTRIBUTE"), Px.push(tx.h.NormalKind));
        let bx = !1,
          Fx = !1;
        if (gx) {
          let xx = !1;
          if (gx.needAlphaTestingForMesh(Ux) && gx.getAlphaTestTexture() && (Zx.push("#define ALPHATEST"), Zx.push(`#define ALPHATEST_UV${gx.getAlphaTestTexture().coordinatesIndex+1}`), xx = !0), (gx.bumpTexture || gx.normalTexture || gx.geometryNormalTexture) && Ex.b.BumpTextureEnabled) {
            const px = gx.bumpTexture || gx.normalTexture || gx.geometryNormalTexture;
            Zx.push("#define BUMP"), Zx.push(`#define BUMP_UV${px.coordinatesIndex+1}`), xx = !0
          }
          if (this._enableReflectivity) {
            let px = !1;
            if ("PBRMetallicRoughnessMaterial" === gx.getClassName()) gx.metallicRoughnessTexture && (Zx.push("#define ORMTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${gx.metallicRoughnessTexture.coordinatesIndex+1}`), Zx.push("#define METALLICWORKFLOW"), xx = !0, px = !0), null != gx.metallic && (Zx.push("#define METALLIC"), Zx.push("#define METALLICWORKFLOW"), px = !0), null != gx.roughness && (Zx.push("#define ROUGHNESS"), Zx.push("#define METALLICWORKFLOW"), px = !0), px && (gx.baseTexture && (Zx.push("#define ALBEDOTEXTURE"), Zx.push(`#define ALBEDO_UV${gx.baseTexture.coordinatesIndex+1}`), gx.baseTexture.gammaSpace && Zx.push("#define GAMMAALBEDO"), xx = !0), gx.baseColor && Zx.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === gx.getClassName()) gx.specularGlossinessTexture ? (Zx.push("#define SPECULARGLOSSINESSTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${gx.specularGlossinessTexture.coordinatesIndex+1}`), xx = !0, gx.specularGlossinessTexture.gammaSpace && Zx.push("#define GAMMAREFLECTIVITYTEXTURE")) : gx.specularColor && Zx.push("#define REFLECTIVITYCOLOR"), null != gx.glossiness && Zx.push("#define GLOSSINESS");
            else if ("PBRMaterial" === gx.getClassName()) gx.metallicTexture && (Zx.push("#define ORMTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${gx.metallicTexture.coordinatesIndex+1}`), Zx.push("#define METALLICWORKFLOW"), xx = !0, px = !0), null != gx.metallic && (Zx.push("#define METALLIC"), Zx.push("#define METALLICWORKFLOW"), px = !0), null != gx.roughness && (Zx.push("#define ROUGHNESS"), Zx.push("#define METALLICWORKFLOW"), px = !0), px ? (gx.albedoTexture && (Zx.push("#define ALBEDOTEXTURE"), Zx.push(`#define ALBEDO_UV${gx.albedoTexture.coordinatesIndex+1}`), gx.albedoTexture.gammaSpace && Zx.push("#define GAMMAALBEDO"), xx = !0), gx.albedoColor && Zx.push("#define ALBEDOCOLOR")) : (gx.reflectivityTexture ? (Zx.push("#define SPECULARGLOSSINESSTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${gx.reflectivityTexture.coordinatesIndex+1}`), gx.reflectivityTexture.gammaSpace && Zx.push("#define GAMMAREFLECTIVITYTEXTURE"), xx = !0) : gx.reflectivityColor && Zx.push("#define REFLECTIVITYCOLOR"), null != gx.microSurface && Zx.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === gx.getClassName()) gx.specularTexture && (Zx.push("#define REFLECTIVITYTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${gx.specularTexture.coordinatesIndex+1}`), gx.specularTexture.gammaSpace && Zx.push("#define GAMMAREFLECTIVITYTEXTURE"), xx = !0), gx.specularColor && Zx.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === gx.getClassName()) {
              const px = gx;
              Zx.push("#define METALLIC"), Zx.push("#define ROUGHNESS"), px._useRoughnessFromMetallicTextureGreen && px.baseMetalnessTexture ? (Zx.push("#define ORMTEXTURE"), Zx.push(`#define REFLECTIVITY_UV${px.baseMetalnessTexture.coordinatesIndex+1}`), xx = !0) : px.baseMetalnessTexture ? (Zx.push("#define METALLIC_TEXTURE"), Zx.push(`#define METALLIC_UV${px.baseMetalnessTexture.coordinatesIndex+1}`), xx = !0) : px.specularRoughnessTexture && (Zx.push("#define ROUGHNESS_TEXTURE"), Zx.push(`#define ROUGHNESS_UV${px.specularRoughnessTexture.coordinatesIndex+1}`), xx = !0), px.baseColorTexture && (Zx.push("#define ALBEDOTEXTURE"), Zx.push(`#define ALBEDO_UV${px.baseColorTexture.coordinatesIndex+1}`), px.baseColorTexture.gammaSpace && Zx.push("#define GAMMAALBEDO"), xx = !0), px.baseColor && Zx.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Zx.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === gx.getClassName())) {
            const px = gx;
            px.subsurfaceWeight > 0 && px.subsurfaceWeightTexture && (Zx.push("#define SUBSURFACE_WEIGHT"), Zx.push(`#define SUBSURFACEWEIGHT_UV${px.subsurfaceWeightTexture.coordinatesIndex+1}`), xx = !0), px.transmissionWeight > 0 && px.transmissionWeightTexture && (Zx.push("#define TRANSMISSION_WEIGHT"), Zx.push(`#define TRANSMISSIONWEIGHT_UV${px.transmissionWeightTexture.coordinatesIndex+1}`), xx = !0)
          }
          xx && (Zx.push("#define NEED_UV"), Ux.isVerticesDataPresent(tx.h.UVKind) && (Px.push(tx.h.UVKind), Zx.push("#define UV1"), bx = !0), Ux.isVerticesDataPresent(tx.h.UV2Kind) && (Px.push(tx.h.UV2Kind), Zx.push("#define UV2"), Fx = !0))
        }
        if (this._enableDepth && (Zx.push("#define DEPTH"), Zx.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Zx.push("#define NORMAL"), Zx.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Zx.push("#define POSITION"), Zx.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Zx.push("#define VELOCITY"), Zx.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ux) && Zx.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Zx.push("#define VELOCITY_LINEAR"), Zx.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ux) && Zx.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Zx.push("#define REFLECTIVITY"), Zx.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Zx.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Zx.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Zx.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Zx.push("#define IRRADIANCE");
          const xx = this._scene;
          if (xx.environmentTexture) {
            const px = {};
            let Px = !1,
              Ux = 0;
            "OpenPBRMaterial" !== gx.getClassName() && "StandardMaterial" !== gx.getClassName() && "PBRMetallicRoughnessMaterial" !== gx.getClassName() && "PBRSpecularGlossinessMaterial" !== gx.getClassName() && "PBRMaterial" !== gx.getClassName() || (Px = !!gx.realtimeFiltering, Ux = gx.realtimeFilteringQuality || 0), (0, Rx.W)(xx, xx.environmentTexture, px, Px, Ux, !0);
            for (const xx in px) px[xx] && Zx.push("#define " + xx);
            px.USEIRRADIANCEMAP || Zx.push("#define SPHERICAL_HARMONICS");
            const bx = xx.postProcessRenderPipelineManager.supportedPipelines.find((xx => "IBLShadowsRenderPipeline" === xx.getClassName()));
            if (bx) {
              const xx = bx;
              xx._getAccumulatedTexture() && (Zx.push("#define IBL_SHADOW_TEXTURE"), xx.coloredShadows && Zx.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Zx.push("#define OBJECT_ID"), Zx.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Zx.push("#define MESH_BLEND_TAG"), Zx.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Zx.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Zx.push("#define ENCODE_NORMAL"), Ux.useBones && Ux.computeBonesUsingShaders && Ux.skeleton ? (Px.push(tx.h.MatricesIndicesKind), Px.push(tx.h.MatricesWeightsKind), Ux.numBoneInfluencers > 4 && (Px.push(tx.h.MatricesIndicesExtraKind), Px.push(tx.h.MatricesWeightsExtraKind)), Zx.push("#define NUM_BONE_INFLUENCERS " + Ux.numBoneInfluencers), Zx.push("#define BONETEXTURE " + Ux.skeleton.isUsingTextureForMatrices), Zx.push("#define BonesPerMesh " + (Ux.skeleton.bones.length + 1))) : (Zx.push("#define NUM_BONE_INFLUENCERS 0"), Zx.push("#define BONETEXTURE false"), Zx.push("#define BonesPerMesh 0"));
        const fx = Ux.morphTargetManager ? (0, Rx.R)(Ux.morphTargetManager, Zx, Px, Ux, !0, !0, !1, bx, Fx, !1) : 0;
        px && (Zx.push("#define INSTANCES"), (0, Rx.pb)(Px, this._enableVelocity || this._enableVelocityLinear), xx.getRenderingMesh().hasThinInstances && Zx.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Zx.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Zx.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, kp.m)(gx, this._scene, Zx);
        const zx = this._scene.uN(),
          kx = xx._getDrawWrapper(void 0, !0),
          sx = kx.defines,
          ax = Zx.join("\n");
        return sx !== ax && kx.setEffect(zx.createEffect("geometry", {
          attributes: Px,
          uniformsNames: tp,
          samplers: Wp,
          defines: ax,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: fx
          },
          shaderLanguage: this.shaderLanguage
        }, zx), ax), kx.effect.isReady()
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
          this._scene.uN().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Rl.uN()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Rl.uN().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const xx = [],
          px = [];
        let gx = 0;
        return this._enableDepth && (this._depthIndex = gx, gx++, xx.push("gBuffer_Depth"), px.push(this._textureTypesAndFormats[Op.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = gx, gx++, xx.push("gBuffer_Normal"), px.push(this._textureTypesAndFormats[Op.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = gx, gx++, xx.push("gBuffer_Position"), px.push(this._textureTypesAndFormats[Op.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = gx, gx++, xx.push("gBuffer_Velocity"), px.push(this._textureTypesAndFormats[Op.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = gx, gx++, xx.push("gBuffer_VelocityLinear"), px.push(this._textureTypesAndFormats[Op.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = gx, gx++, xx.push("gBuffer_Reflectivity"), px.push(this._textureTypesAndFormats[Op.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = gx, gx++, xx.push("gBuffer_ScreenspaceDepth"), px.push(this._textureTypesAndFormats[Op.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = gx, gx++, xx.push("gBuffer_Irradiance"), px.push(this._textureTypesAndFormats[Op.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = gx, gx++, xx.push("gBuffer_ObjectId"), px.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = gx, gx++, xx.push("gBuffer_MeshBlendTag"), px.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [gx, xx, px]
      }
      _createRenderTargets() {
        const xx = this._scene.uN(),
          [px, gx, Zx] = this._assignRenderTargetIndices(),
          Px = Math.min(xx.getCaps().maxDrawBuffers ?? 1, 8);
        if (xx.getCaps().drawBuffersExtension && px > Px) throw new Error(`GeometryBufferRenderer: ${px} color attachments were requested, but this engine supports at most ${Px}`);
        let bx = 0;
        xx._caps.textureFloat && xx._caps.textureFloatLinearFiltering ? bx = 1 : xx._caps.textureHalfFloat && xx._caps.textureHalfFloatLinearFiltering && (bx = 2);
        const Fx = this._getRenderTargetDimensions(),
          fx = [],
          zx = [],
          kx = [];
        for (const Ux of Zx) Ux ? (fx.push(Ux.textureType), zx.push(Ux.textureFormat), kx.push(Ux.samplingMode ?? 2)) : (fx.push(bx), zx.push(5), kx.push(2));
        if (this._normalsAreUnsigned = 11 === fx[Op.NORMAL_TEXTURE_TYPE] || 13 === fx[Op.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new yp("gBuffer", Fx, px, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: fx,
            formats: zx,
            samplingModes: kx,
            depthTextureFormat: this._depthFormat
          }, gx.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Bx.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Bx.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const sx = [!0],
          ax = [!1],
          wx = [!0];
        for (let Ux = 1; Ux < px; ++Ux) sx.push(!0), wx.push(!1), ax.push(!0);
        const Nx = xx.buildTextureLayout(sx),
          lx = xx.buildTextureLayout(ax),
          Ix = xx.buildTextureLayout(wx);
        this._multiRenderTarget.onClearObservable.add((xx => {
          const px = this.useSpecificClearForDepthTexture ? lx : Nx;
          xx.clearAttachments(this._clearColor, px, !0, !0, !0), this.useSpecificClearForDepthTexture && xx.clearAttachments(this._clearDepthColor, Ix, !0, !1, !1), xx.bindAttachments(Nx)
        })), this._resizeObserver = xx.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const cx = xx => {
          const px = xx.getRenderingMesh(),
            gx = xx.getEffectiveMesh(),
            Zx = this._scene,
            Px = Zx.uN(),
            bx = xx.jN();
          if (!bx) return;
          if (gx._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[gx.uniqueId] && (this._previousTransformationMatrices[gx.uniqueId] = {
              ys: Wx.b.Identity(),
              viewProjection: Zx.getTransformMatrix()
            }, px.skeleton)) {
            const xx = px.skeleton.getTransformMatrices(px);
            this._previousBonesTransformationMatrices[px.uniqueId] = this._copyBonesTransformationMatrices(xx, new Float32Array(xx.length))
          }
          const Fx = px._getInstancesRenderList(xx._id, !!xx.getReplacementMesh());
          if (Fx.mustReturn) return;
          const fx = Px.getCaps().instancedArrays && (null !== Fx.visibleInstances[xx._id] || px.hasThinInstances),
            zx = gx.getWorldMatrix();
          if (this.isReady(xx, fx)) {
            const kx = xx._getDrawWrapper();
            if (!kx) return;
            const sx = kx.effect;
            let ax;
            Px.enableEffect(kx), fx || px._bind(xx, sx, bx.fillMode), this._useUbo ? ((0, Rx.x)(sx, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (sx.setMatrix("viewProjection", Zx.getTransformMatrix()), sx.setMatrix("view", Zx.getViewMatrix()), this._scene.bindEyePosition(sx, "vEyePosition"));
            if (px._instanceDataStorage.isFrozen || !bx.backFaceCulling && null === bx.sideOrientation) ax = px._effectiveSideOrientation;
            else {
              const xx = gx._getWorldMatrixDeterminant();
              ax = bx._getEffectiveOrientation(px), xx < 0 && (ax = ax === Ux.b.ClockWiseSideOrientation ? Ux.b.CounterClockWiseSideOrientation : Ux.b.ClockWiseSideOrientation)
            }
            if (bx._preBind(kx, ax), bx.needAlphaTestingForMesh(gx)) {
              const xx = bx.getAlphaTestTexture();
              xx && (sx.setTexture("diffuseSampler", xx), sx.setMatrix("diffuseMatrix", xx.getTextureMatrix()), sx.setFloat("alphaCutOff", bx.alphaCutOff ?? .4))
            }
            if ((bx.bumpTexture || bx.normalTexture || bx.geometryNormalTexture) && Zx.uN().getCaps().standardDerivatives && Ex.b.BumpTextureEnabled) {
              const xx = bx.bumpTexture || bx.normalTexture || bx.geometryNormalTexture;
              sx.setFloat3("vBumpInfos", xx.coordinatesIndex, 1 / xx.level, bx.parallaxScaleBias), sx.setMatrix("bumpMatrix", xx.getTextureMatrix()), sx.setTexture("bumpSampler", xx), sx.setFloat2("vTangentSpaceParams", bx.invertNormalMapX ? -1 : 1, bx.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === bx.getClassName()) null !== bx.metallicRoughnessTexture && (sx.setTexture("reflectivitySampler", bx.metallicRoughnessTexture), sx.setMatrix("reflectivityMatrix", bx.metallicRoughnessTexture.getTextureMatrix())), null !== bx.metallic && sx.setFloat("metallic", bx.metallic), null !== bx.roughness && sx.setFloat("glossiness", 1 - bx.roughness), null !== bx.baseTexture && (sx.setTexture("albedoSampler", bx.baseTexture), sx.setMatrix("albedoMatrix", bx.baseTexture.getTextureMatrix())), null !== bx.baseColor && sx.setColor3("albedoColor", bx.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === bx.getClassName()) null !== bx.specularGlossinessTexture ? (sx.setTexture("reflectivitySampler", bx.specularGlossinessTexture), sx.setMatrix("reflectivityMatrix", bx.specularGlossinessTexture.getTextureMatrix())) : null !== bx.specularColor && sx.setColor3("reflectivityColor", bx.specularColor), null !== bx.glossiness && sx.setFloat("glossiness", bx.glossiness);
            else if ("PBRMaterial" === bx.getClassName()) null !== bx.metallicTexture && (sx.setTexture("reflectivitySampler", bx.metallicTexture), sx.setMatrix("reflectivityMatrix", bx.metallicTexture.getTextureMatrix())), null !== bx.metallic && sx.setFloat("metallic", bx.metallic), null !== bx.roughness && sx.setFloat("glossiness", 1 - bx.roughness), null !== bx.roughness || null !== bx.metallic || null !== bx.metallicTexture ? (null !== bx.albedoTexture && (sx.setTexture("albedoSampler", bx.albedoTexture), sx.setMatrix("albedoMatrix", bx.albedoTexture.getTextureMatrix())), null !== bx.albedoColor && sx.setColor3("albedoColor", bx.albedoColor)) : (null !== bx.reflectivityTexture ? (sx.setTexture("reflectivitySampler", bx.reflectivityTexture), sx.setMatrix("reflectivityMatrix", bx.reflectivityTexture.getTextureMatrix())) : null !== bx.reflectivityColor && sx.setColor3("reflectivityColor", bx.reflectivityColor), null !== bx.microSurface && sx.setFloat("glossiness", bx.microSurface));
            else if ("StandardMaterial" === bx.getClassName()) null !== bx.specularTexture && (sx.setTexture("reflectivitySampler", bx.specularTexture), sx.setMatrix("reflectivityMatrix", bx.specularTexture.getTextureMatrix())), null !== bx.specularColor && sx.setColor3("reflectivityColor", bx.specularColor);
            else if ("OpenPBRMaterial" === bx.getClassName()) {
              const xx = bx;
              xx._useRoughnessFromMetallicTextureGreen && xx.baseMetalnessTexture ? (sx.setTexture("reflectivitySampler", xx.baseMetalnessTexture), sx.setMatrix("reflectivityMatrix", xx.baseMetalnessTexture.getTextureMatrix())) : xx.baseMetalnessTexture ? (sx.setTexture("metallicSampler", xx.baseMetalnessTexture), sx.setMatrix("metallicMatrix", xx.baseMetalnessTexture.getTextureMatrix())) : xx.specularRoughnessTexture && (sx.setTexture("roughnessSampler", xx.specularRoughnessTexture), sx.setMatrix("roughnessMatrix", xx.specularRoughnessTexture.getTextureMatrix())), sx.setFloat("metallic", xx.baseMetalness), sx.setFloat("glossiness", 1 - xx.specularRoughness), null !== xx.baseColorTexture && (sx.setTexture("albedoSampler", xx.baseColorTexture), sx.setMatrix("albedoMatrix", xx.baseColorTexture.getTextureMatrix())), null !== xx.baseColor && sx.setColor3("albedoColor", xx.baseColor)
            }
            if (this._enableIrradiance && Zx.environmentTexture) {
              const xx = Zx.environmentTexture,
                px = Zx.postProcessRenderPipelineManager.supportedPipelines.find((xx => "IBLShadowsRenderPipeline" === xx.getClassName()));
              if (px) {
                const xx = px._getAccumulatedTexture();
                xx && (sx.setTexture("iblShadowSampler", xx), sx.setFloat2("shadowTextureSize", xx.getSize().width, xx.getSize().height))
              }
              if (sx.setMatrix("reflectionMatrix", xx.getReflectionTextureMatrix()), sx.setFloat2("vReflectionInfos", xx.level * Zx.iblIntensity, 0), sx.setTexture("reflectionSampler", xx), xx.irradianceTexture && (sx.setTexture("irradianceSampler", xx.irradianceTexture), xx.irradianceTexture._dominantDirection && sx.setVector3("vReflectionDominantDirection", xx.irradianceTexture._dominantDirection)), xx.sphericalPolynomial) {
                const px = xx.sphericalPolynomial;
                if (px.preScaledHarmonics) {
                  const xx = px.preScaledHarmonics;
                  sx.setVector3("vSphericalL00", xx.l00), sx.setVector3("vSphericalL1_1", xx.l1_1), sx.setVector3("vSphericalL10", xx.l10), sx.setVector3("vSphericalL11", xx.l11), sx.setVector3("vSphericalL2_2", xx.l2_2), sx.setVector3("vSphericalL2_1", xx.l2_1), sx.setVector3("vSphericalL20", xx.l20), sx.setVector3("vSphericalL21", xx.l21), sx.setVector3("vSphericalL22", xx.l22)
                } else sx.setFloat3("vSphericalX", px.x.x, px.x.y, px.x.z), sx.setFloat3("vSphericalY", px.y.x, px.y.y, px.y.z), sx.setFloat3("vSphericalZ", px.z.x, px.z.y, px.z.z), sx.setFloat3("vSphericalXX_ZZ", px.xx.x - px.zz.x, px.xx.y - px.zz.y, px.xx.z - px.zz.z), sx.setFloat3("vSphericalYY_ZZ", px.yy.x - px.zz.x, px.yy.y - px.zz.y, px.yy.z - px.zz.z), sx.setFloat3("vSphericalZZ", px.zz.x, px.zz.y, px.zz.z), sx.setFloat3("vSphericalXY", px.xy.x, px.xy.y, px.xy.z), sx.setFloat3("vSphericalYZ", px.yz.x, px.yz.y, px.yz.z), sx.setFloat3("vSphericalZX", px.zx.x, px.zx.y, px.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === bx.getClassName()) {
                const xx = bx;
                sx.setFloat("vSubsurfaceWeight", xx.subsurfaceWeight), xx.subsurfaceWeightTexture && (sx.setTexture("subsurfaceWeightSampler", xx.subsurfaceWeightTexture), sx.setMatrix("subsurfaceWeightMatrix", xx.subsurfaceWeightTexture.getTextureMatrix())), sx.setFloat("vTransmissionWeight", xx.transmissionWeight), xx.transmissionWeightTexture && (sx.setTexture("transmissionWeightSampler", xx.transmissionWeightTexture), sx.setMatrix("transmissionWeightMatrix", xx.transmissionWeightTexture.getTextureMatrix())), sx.setFloat("vTransmissionScatterAnisotropy", xx.transmissionScatterAnisotropy), sx.setFloat("vSubsurfaceScatterAnisotropy", xx.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, kp.f)(sx, bx, this._scene), px.useBones && px.computeBonesUsingShaders && px.skeleton) {
              const xx = px.skeleton;
              if (xx.isUsingTextureForMatrices && sx.getUniformIndex("boneTextureInfo") > -1) {
                const gx = xx.getTransformMatrixTexture(px);
                sx.setTexture("boneSampler", gx), sx.setFloat2("boneTextureInfo", xx._textureWidth, xx._textureHeight)
              } else sx.setMatrices("mBones", px.skeleton.getTransformMatrices(px));
              (this._enableVelocity || this._enableVelocityLinear) && sx.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[px.uniqueId])
            }
            if ((0, Rx.w)(px, sx), px.morphTargetManager && px.morphTargetManager.isUsingTextureForTargets && px.morphTargetManager._bind(sx), (this._enableVelocity || this._enableVelocityLinear) && (sx.setMatrix("previousWorld", this._previousTransformationMatrices[gx.uniqueId].ys), sx.setMatrix("previousViewProjection", this._previousTransformationMatrices[gx.uniqueId].viewProjection)), this._enableObjectId) {
              let xx = px.uniqueId;
              if (this.objectIdProvider) xx = (0, wp.k)(px, this.objectIdProvider);
              else if (xx > 16777215) throw new Error(`Invalid geometry object ID ${xx} for mesh "${px.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              sx.setFloat("objectId", xx)
            }
            if (this._enableMeshBlendTag) {
              const xx = this.meshBlendTagProvider ? (0, wp.h)(px, this.meshBlendTagProvider) : px.meshBlendingTag;
              sx.setInt("meshBlendTag", xx)
            }
            fx && px.hasThinInstances && sx.setMatrix("world", zx), px._processRendering(gx, xx, sx, bx.fillMode, Fx, fx, ((xx, px) => {
              xx || sx.setMatrix("world", px)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[gx.uniqueId].ys = zx.clone(), this._previousTransformationMatrices[gx.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), px.skeleton && this._copyBonesTransformationMatrices(px.skeleton.getTransformMatrices(px), this._previousBonesTransformationMatrices[gx.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (px, gx, Zx) => {
          if ((Zx || 0 === gx) && px.iH)
            for (let Px = 0; Px < px.iH.length; ++Px) {
              const gx = px.iH[Px],
                Zx = gx.jN(),
                Ux = gx.getRenderingMesh();
              if (!Zx) continue;
              const bx = Ux._getInstancesRenderList(gx._id, !!gx.getReplacementMesh()),
                Fx = xx.getCaps().instancedArrays && (null !== bx.visibleInstances[gx._id] || Ux.hasThinInstances);
              if (!this.isReady(gx, Fx)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (px, gx, Zx, Px) => {
          let Ux;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.uN().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Px.length) {
            for (xx.setColorWrite(!1), Ux = 0; Ux < Px.length; Ux++) cx(Px.data[Ux]);
            xx.setColorWrite(!0)
          }
          for (Ux = 0; Ux < px.length; Ux++) cx(px.data[Ux]);
          for (xx.setDepthWrite(!1), Ux = 0; Ux < gx.length; Ux++) cx(gx.data[Ux]);
          if (this.renderTransparentMeshes)
            for (Ux = 0; Ux < Zx.length; Ux++) cx(Zx.data[Ux]);
          xx.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const xx = this._scene.uN();
        return {
          width: Math.max(1, Math.floor(xx.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(xx.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(xx, px) {
        for (let gx = 0; gx < xx.length; gx++) px[gx] = xx[gx];
        return px
      }
    }
    Op.ForceGLSL = !1, Op.DEPTH_TEXTURE_TYPE = 0, Op.NORMAL_TEXTURE_TYPE = 1, Op.POSITION_TEXTURE_TYPE = 2, Op.VELOCITY_TEXTURE_TYPE = 3, Op.REFLECTIVITY_TEXTURE_TYPE = 4, Op.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Op.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Op.IRRADIANCE_TEXTURE_TYPE = 7, Op.OBJECT_ID_TEXTURE_TYPE = 8, Op.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Op._SceneComponentInitialization = xx => {
      throw (0, cp.m)("GeometryBufferRendererSceneComponent")
    };
    var Vp = gx(40711);
    const Mp = {
      effect: null,
      subMesh: null
    };

    function Gp(xx) {
      if ("number" === typeof xx) return 1;
      if (xx instanceof Wx.m) return 2;
      if (xx instanceof Wx.o || xx instanceof ux.b) return 3;
      if (xx instanceof Wx.s || xx instanceof ux.c) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class Sp {
      populateVectorFromLinkedProperties(xx) {
        const px = Gp(xx);
        for (const gx in this.linkedProperties) {
          const xx = this.linkedProperties[gx],
            Zx = xx.numComponents;
          if (px < Zx || xx.targetUniformComponentOffset > px - Zx) return void(1 == Zx ? Cx.c.Error(`Float property ${xx.name} has an offset that is too large.`) : Cx.c.Error(`Vector${Zx} property ${xx.name} won't fit in Vector${px} or has an offset that is too large.`));
          "number" === typeof xx.value ? Sp._tmpArray[xx.targetUniformComponentOffset] = xx.value : xx.value.toArray(Sp._tmpArray, xx.targetUniformComponentOffset)
        }
        xx.ps(Sp._tmpArray)
      }
      constructor(xx, px) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = xx, this.numComponents = px
      }
    }
    Sp._tmpArray = [0, 0, 0, 0];
    class ip {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = xx, this.targetUniformName = gx, this.defaultValue = px, this.value = px, this.targetUniformComponentNum = Zx, this.targetUniformComponentOffset = Px, this.requiredDefine = Ux
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : Gp(this.defaultValue)
      }
    }
    class rp {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(xx, px, gx) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = xx, this.samplerPrefix = px, this.textureDefine = gx
      }
    }
    class mp extends((0, lp.c)((0, Np.b)(Ox.c))) {}
    class Ep extends(function(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(mp)) {}
    class jp extends((0, ix.e)(Ep)) {
      constructor(xx) {
        super(xx), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class Rp extends((0, Ip.d)(mx.d)) {}
    let Ap = (() => {
        var xx, px, Zx, Px, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, ex, Xx, yx, Dx, Kx, Ox, Vx, Mx, Gx, ix, mx, Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, Np, lp, Ip, cp, vp, dp, Yp, qp, hp, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Vp, Gp, mp, Ep, Ap, xg, pg, gg, Zg, Pg, Ug, bg, Fg, fg, zg, kg, sg, ag, wg, Ng, lg, Ig, cg, vg, dg, Yg, qg, hg, ng, og, Lg, Tg, Cg, Hg, Bg;
        let eg, Xg, yg, Dg, Jg, Qg, Kg, Wg, tg, Og, Vg, Mg, Gg, Sg, ug, ig, rg, mg, Eg, jg, Rg, Ag, xZ, pZ, gZ, ZZ, PZ, UZ, bZ, FZ, fZ, zZ, kZ, sZ, aZ, wZ, NZ, lZ, IZ, cZ, vZ, dZ, YZ, qZ, hZ, nZ, oZ, LZ, TZ, CZ, HZ, BZ, eZ, XZ, yZ, DZ, JZ, QZ, KZ, WZ, tZ, OZ, VZ, MZ, GZ, SZ, uZ, iZ, rZ, mZ, EZ, jZ, RZ, AZ, xP, pP, gP, ZP, PP, UP, bP, FP, fP, zP, kP, sP, aP, wP, NP, lP, IP, cP, vP, dP, YP, qP, hP, nP, oP, LP, TP, CP, HP, BP, eP, XP = Rp,
          yP = [],
          DP = [],
          JP = [],
          QP = [],
          KP = [],
          WP = [],
          tP = [],
          OP = [],
          VP = [],
          MP = [],
          GP = [],
          SP = [],
          uP = [],
          iP = [],
          rP = [],
          mP = [],
          EP = [],
          jP = [],
          RP = [],
          AP = [],
          xU = [],
          pU = [],
          gU = [],
          ZU = [],
          PU = [],
          UU = [],
          bU = [],
          FU = [],
          fU = [],
          zU = [],
          kU = [],
          sU = [],
          aU = [],
          wU = [],
          NU = [],
          lU = [],
          IU = [],
          cU = [],
          vU = [],
          dU = [],
          YU = [],
          qU = [],
          hU = [],
          nU = [],
          oU = [],
          LU = [],
          TU = [],
          CU = [],
          HU = [],
          BU = [],
          eU = [],
          XU = [],
          yU = [],
          DU = [],
          JU = [],
          QU = [],
          KU = [],
          WU = [],
          tU = [],
          OU = [],
          VU = [],
          MU = [],
          GU = [],
          SU = [],
          uU = [],
          iU = [],
          rU = [],
          mU = [],
          EU = [],
          jU = [],
          RU = [],
          AU = [],
          xb = [],
          pb = [],
          gb = [],
          Zb = [],
          Pb = [],
          Ub = [],
          bb = [],
          Fb = [],
          fb = [],
          zb = [],
          kb = [],
          sb = [],
          ab = [],
          wb = [],
          Nb = [],
          lb = [],
          Ib = [],
          cb = [],
          vb = [],
          db = [],
          Yb = [],
          qb = [],
          hb = [],
          nb = [],
          ob = [],
          Lb = [],
          Tb = [],
          Cb = [],
          Hb = [],
          Bb = [],
          eb = [],
          Xb = [],
          yb = [],
          Db = [],
          Jb = [],
          Qb = [],
          Kb = [],
          Wb = [],
          tb = [],
          Ob = [],
          Vb = [],
          Mb = [],
          Gb = [],
          Sb = [],
          ub = [],
          ib = [],
          rb = [],
          mb = [],
          Eb = [],
          jb = [],
          Rb = [],
          Ab = [],
          xF = [],
          pF = [],
          gF = [],
          ZF = [],
          PF = [],
          UF = [],
          bF = [],
          FF = [],
          fF = [],
          zF = [],
          kF = [],
          sF = [],
          aF = [],
          wF = [],
          NF = [],
          lF = [],
          IF = [],
          cF = [],
          vF = [],
          dF = [],
          YF = [],
          qF = [],
          hF = [],
          nF = [],
          oF = [],
          LF = [],
          TF = [],
          CF = [],
          HF = [],
          BF = [],
          eF = [],
          XF = [],
          yF = [],
          DF = [],
          JF = [],
          QF = [],
          KF = [],
          WF = [],
          tF = [],
          OF = [],
          VF = [],
          MF = [],
          GF = [],
          SF = [],
          uF = [],
          iF = [],
          rF = [],
          mF = [],
          EF = [],
          jF = [],
          RF = [],
          AF = [],
          xf = [],
          pf = [],
          gf = [],
          Zf = [],
          Pf = [],
          Uf = [],
          bf = [],
          Ff = [],
          ff = [],
          zf = [],
          kf = [],
          sf = [],
          af = [],
          wf = [],
          Nf = [],
          lf = [],
          If = [],
          vf = [],
          df = [],
          Yf = [],
          qf = [],
          hf = [],
          nf = [],
          of = [],
          Lf = [],
          Tf = [],
          Cf = [],
          Hf = [],
          Bf = [];
        return xx = class extends XP {
          get baseWeight() {
            return (0, Lx.b)(this, px, "f")
          }
          set baseWeight(xx) {
            (0, Lx.d)(this, px, xx, "f")
          }
          get baseWeightTexture() {
            return (0, Lx.b)(this, Zx, "f")
          }
          set baseWeightTexture(xx) {
            (0, Lx.d)(this, Zx, xx, "f")
          }
          get baseColor() {
            return (0, Lx.b)(this, Px, "f")
          }
          set baseColor(xx) {
            (0, Lx.d)(this, Px, xx, "f")
          }
          get baseColorTexture() {
            return (0, Lx.b)(this, bx, "f")
          }
          set baseColorTexture(xx) {
            (0, Lx.d)(this, bx, xx, "f")
          }
          get baseDiffuseRoughness() {
            return (0, Lx.b)(this, Fx, "f")
          }
          set baseDiffuseRoughness(xx) {
            (0, Lx.d)(this, Fx, xx, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, Lx.b)(this, fx, "f")
          }
          set baseDiffuseRoughnessTexture(xx) {
            (0, Lx.d)(this, fx, xx, "f")
          }
          get baseMetalness() {
            return (0, Lx.b)(this, zx, "f")
          }
          set baseMetalness(xx) {
            (0, Lx.d)(this, zx, xx, "f")
          }
          get baseMetalnessTexture() {
            return (0, Lx.b)(this, kx, "f")
          }
          set baseMetalnessTexture(xx) {
            (0, Lx.d)(this, kx, xx, "f")
          }
          get specularWeight() {
            return (0, Lx.b)(this, sx, "f")
          }
          set specularWeight(xx) {
            (0, Lx.d)(this, sx, xx, "f")
          }
          get specularWeightTexture() {
            return (0, Lx.b)(this, ax, "f")
          }
          set specularWeightTexture(xx) {
            (0, Lx.d)(this, ax, xx, "f")
          }
          get specularColor() {
            return (0, Lx.b)(this, wx, "f")
          }
          set specularColor(xx) {
            (0, Lx.d)(this, wx, xx, "f")
          }
          get specularColorTexture() {
            return (0, Lx.b)(this, Nx, "f")
          }
          set specularColorTexture(xx) {
            (0, Lx.d)(this, Nx, xx, "f")
          }
          get specularRoughness() {
            return (0, Lx.b)(this, lx, "f")
          }
          set specularRoughness(xx) {
            (0, Lx.d)(this, lx, xx, "f")
          }
          get specularRoughnessTexture() {
            return (0, Lx.b)(this, Ix, "f")
          }
          set specularRoughnessTexture(xx) {
            (0, Lx.d)(this, Ix, xx, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, Lx.b)(this, cx, "f")
          }
          set specularRoughnessAnisotropy(xx) {
            (0, Lx.d)(this, cx, xx, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, Lx.b)(this, vx, "f")
          }
          set specularRoughnessAnisotropyTexture(xx) {
            (0, Lx.d)(this, vx, xx, "f")
          }
          get specularIor() {
            return (0, Lx.b)(this, dx, "f")
          }
          set specularIor(xx) {
            (0, Lx.d)(this, dx, xx, "f")
          }
          get transmissionWeight() {
            return (0, Lx.b)(this, Yx, "f")
          }
          set transmissionWeight(xx) {
            (0, Lx.d)(this, Yx, xx, "f")
          }
          get transmissionWeightTexture() {
            return (0, Lx.b)(this, qx, "f")
          }
          set transmissionWeightTexture(xx) {
            (0, Lx.d)(this, qx, xx, "f")
          }
          get transmissionColor() {
            return (0, Lx.b)(this, hx, "f")
          }
          set transmissionColor(xx) {
            (0, Lx.d)(this, hx, xx, "f")
          }
          get transmissionColorTexture() {
            return (0, Lx.b)(this, nx, "f")
          }
          set transmissionColorTexture(xx) {
            (0, Lx.d)(this, nx, xx, "f")
          }
          get transmissionDepth() {
            return (0, Lx.b)(this, ox, "f")
          }
          set transmissionDepth(xx) {
            (0, Lx.d)(this, ox, xx, "f")
          }
          get transmissionDepthTexture() {
            return (0, Lx.b)(this, ex, "f")
          }
          set transmissionDepthTexture(xx) {
            (0, Lx.d)(this, ex, xx, "f")
          }
          get transmissionScatter() {
            return (0, Lx.b)(this, Xx, "f")
          }
          set transmissionScatter(xx) {
            (0, Lx.d)(this, Xx, xx, "f")
          }
          get transmissionScatterTexture() {
            return (0, Lx.b)(this, yx, "f")
          }
          set transmissionScatterTexture(xx) {
            (0, Lx.d)(this, yx, xx, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, Lx.b)(this, Dx, "f")
          }
          set transmissionScatterAnisotropy(xx) {
            (0, Lx.d)(this, Dx, xx, "f")
          }
          get transmissionDispersionScale() {
            return (0, Lx.b)(this, Kx, "f")
          }
          set transmissionDispersionScale(xx) {
            (0, Lx.d)(this, Kx, xx, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, Lx.b)(this, Ox, "f")
          }
          set transmissionDispersionScaleTexture(xx) {
            (0, Lx.d)(this, Ox, xx, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, Lx.b)(this, Vx, "f")
          }
          set transmissionDispersionAbbeNumber(xx) {
            (0, Lx.d)(this, Vx, xx, "f")
          }
          get subsurfaceWeight() {
            return (0, Lx.b)(this, Mx, "f")
          }
          set subsurfaceWeight(xx) {
            (0, Lx.d)(this, Mx, xx, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, Lx.b)(this, Gx, "f")
          }
          set subsurfaceWeightTexture(xx) {
            (0, Lx.d)(this, Gx, xx, "f")
          }
          get subsurfaceColor() {
            return (0, Lx.b)(this, ix, "f")
          }
          set subsurfaceColor(xx) {
            (0, Lx.d)(this, ix, xx, "f")
          }
          get subsurfaceColorTexture() {
            return (0, Lx.b)(this, mx, "f")
          }
          set subsurfaceColorTexture(xx) {
            (0, Lx.d)(this, mx, xx, "f")
          }
          get subsurfaceRadius() {
            return (0, Lx.b)(this, Ax, "f")
          }
          set subsurfaceRadius(xx) {
            (0, Lx.d)(this, Ax, xx, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, Lx.b)(this, xp, "f")
          }
          set subsurfaceRadiusScale(xx) {
            (0, Lx.d)(this, xp, xx, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, Lx.b)(this, pp, "f")
          }
          set subsurfaceRadiusScaleTexture(xx) {
            (0, Lx.d)(this, pp, xx, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, Lx.b)(this, gp, "f")
          }
          set subsurfaceScatterAnisotropy(xx) {
            (0, Lx.d)(this, gp, xx, "f")
          }
          get coatWeight() {
            return (0, Lx.b)(this, Zp, "f")
          }
          set coatWeight(xx) {
            (0, Lx.d)(this, Zp, xx, "f")
          }
          get coatWeightTexture() {
            return (0, Lx.b)(this, Pp, "f")
          }
          set coatWeightTexture(xx) {
            (0, Lx.d)(this, Pp, xx, "f")
          }
          get coatColor() {
            return (0, Lx.b)(this, Up, "f")
          }
          set coatColor(xx) {
            (0, Lx.d)(this, Up, xx, "f")
          }
          get coatColorTexture() {
            return (0, Lx.b)(this, bp, "f")
          }
          set coatColorTexture(xx) {
            (0, Lx.d)(this, bp, xx, "f")
          }
          get coatRoughness() {
            return (0, Lx.b)(this, Fp, "f")
          }
          set coatRoughness(xx) {
            (0, Lx.d)(this, Fp, xx, "f")
          }
          get coatRoughnessTexture() {
            return (0, Lx.b)(this, fp, "f")
          }
          set coatRoughnessTexture(xx) {
            (0, Lx.d)(this, fp, xx, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, Lx.b)(this, zp, "f")
          }
          set coatRoughnessAnisotropy(xx) {
            (0, Lx.d)(this, zp, xx, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, Lx.b)(this, Np, "f")
          }
          set coatRoughnessAnisotropyTexture(xx) {
            (0, Lx.d)(this, Np, xx, "f")
          }
          get coatIor() {
            return (0, Lx.b)(this, lp, "f")
          }
          set coatIor(xx) {
            (0, Lx.d)(this, lp, xx, "f")
          }
          get coatDarkening() {
            return (0, Lx.b)(this, Ip, "f")
          }
          set coatDarkening(xx) {
            (0, Lx.d)(this, Ip, xx, "f")
          }
          get coatDarkeningTexture() {
            return (0, Lx.b)(this, cp, "f")
          }
          set coatDarkeningTexture(xx) {
            (0, Lx.d)(this, cp, xx, "f")
          }
          get fuzzWeight() {
            return (0, Lx.b)(this, vp, "f")
          }
          set fuzzWeight(xx) {
            (0, Lx.d)(this, vp, xx, "f")
          }
          get fuzzWeightTexture() {
            return (0, Lx.b)(this, dp, "f")
          }
          set fuzzWeightTexture(xx) {
            (0, Lx.d)(this, dp, xx, "f")
          }
          get fuzzColor() {
            return (0, Lx.b)(this, Yp, "f")
          }
          set fuzzColor(xx) {
            (0, Lx.d)(this, Yp, xx, "f")
          }
          get fuzzColorTexture() {
            return (0, Lx.b)(this, qp, "f")
          }
          set fuzzColorTexture(xx) {
            (0, Lx.d)(this, qp, xx, "f")
          }
          get fuzzRoughness() {
            return (0, Lx.b)(this, hp, "f")
          }
          set fuzzRoughness(xx) {
            (0, Lx.d)(this, hp, xx, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, Lx.b)(this, Lp, "f")
          }
          set fuzzRoughnessTexture(xx) {
            (0, Lx.d)(this, Lp, xx, "f")
          }
          get geometryThinWalled() {
            return (0, Lx.b)(this, Tp, "f")
          }
          set geometryThinWalled(xx) {
            (0, Lx.d)(this, Tp, xx, "f")
          }
          get geometryNormalTexture() {
            return (0, Lx.b)(this, Cp, "f")
          }
          set geometryNormalTexture(xx) {
            (0, Lx.d)(this, Cp, xx, "f")
          }
          get geometryTangent() {
            return (0, Lx.b)(this, Hp, "f")
          }
          set geometryTangent(xx) {
            (0, Lx.d)(this, Hp, xx, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(xx) {
            this.geometryTangent = new Wx.m(Math.cos(xx), Math.sin(xx))
          }
          get geometryTangentTexture() {
            return (0, Lx.b)(this, Bp, "f")
          }
          set geometryTangentTexture(xx) {
            (0, Lx.d)(this, Bp, xx, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, Lx.b)(this, ep, "f")
          }
          set geometryCoatNormalTexture(xx) {
            (0, Lx.d)(this, ep, xx, "f")
          }
          get geometryCoatTangent() {
            return (0, Lx.b)(this, Xp, "f")
          }
          set geometryCoatTangent(xx) {
            (0, Lx.d)(this, Xp, xx, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(xx) {
            this.geometryCoatTangent = new Wx.m(Math.cos(xx), Math.sin(xx))
          }
          get geometryCoatTangentTexture() {
            return (0, Lx.b)(this, yp, "f")
          }
          set geometryCoatTangentTexture(xx) {
            (0, Lx.d)(this, yp, xx, "f")
          }
          get geometryOpacity() {
            return (0, Lx.b)(this, Dp, "f")
          }
          set geometryOpacity(xx) {
            (0, Lx.d)(this, Dp, xx, "f")
          }
          get geometryOpacityTexture() {
            return (0, Lx.b)(this, Jp, "f")
          }
          set geometryOpacityTexture(xx) {
            (0, Lx.d)(this, Jp, xx, "f")
          }
          get geometryThickness() {
            return (0, Lx.b)(this, Qp, "f")
          }
          set geometryThickness(xx) {
            (0, Lx.d)(this, Qp, xx, "f")
          }
          get geometryThicknessTexture() {
            return (0, Lx.b)(this, Kp, "f")
          }
          set geometryThicknessTexture(xx) {
            (0, Lx.d)(this, Kp, xx, "f")
          }
          get emissionLuminance() {
            return (0, Lx.b)(this, Wp, "f")
          }
          set emissionLuminance(xx) {
            (0, Lx.d)(this, Wp, xx, "f")
          }
          get emissionColor() {
            return (0, Lx.b)(this, tp, "f")
          }
          set emissionColor(xx) {
            (0, Lx.d)(this, tp, xx, "f")
          }
          get emissionColorTexture() {
            return (0, Lx.b)(this, Vp, "f")
          }
          set emissionColorTexture(xx) {
            (0, Lx.d)(this, Vp, xx, "f")
          }
          get thinFilmWeight() {
            return (0, Lx.b)(this, Gp, "f")
          }
          set thinFilmWeight(xx) {
            (0, Lx.d)(this, Gp, xx, "f")
          }
          get thinFilmWeightTexture() {
            return (0, Lx.b)(this, mp, "f")
          }
          set thinFilmWeightTexture(xx) {
            (0, Lx.d)(this, mp, xx, "f")
          }
          get thinFilmThickness() {
            return (0, Lx.b)(this, Ep, "f")
          }
          set thinFilmThickness(xx) {
            (0, Lx.d)(this, Ep, xx, "f")
          }
          get thinFilmThicknessMin() {
            return (0, Lx.b)(this, Ap, "f")
          }
          set thinFilmThicknessMin(xx) {
            (0, Lx.d)(this, Ap, xx, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, Lx.b)(this, xg, "f")
          }
          set thinFilmThicknessTexture(xx) {
            (0, Lx.d)(this, xg, xx, "f")
          }
          get thinFilmIor() {
            return (0, Lx.b)(this, pg, "f")
          }
          set thinFilmIor(xx) {
            (0, Lx.d)(this, pg, xx, "f")
          }
          get ambientOcclusionTexture() {
            return (0, Lx.b)(this, gg, "f")
          }
          set ambientOcclusionTexture(xx) {
            (0, Lx.d)(this, gg, xx, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(xx) {
            this._sssQuality !== xx && (this._sssQuality = xx, this.KPx(1))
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
            return (0, Lx.b)(this, Zg, "f")
          }
          set directIntensity(xx) {
            (0, Lx.d)(this, Zg, xx, "f")
          }
          get environmentIntensity() {
            return (0, Lx.b)(this, Pg, "f")
          }
          set environmentIntensity(xx) {
            (0, Lx.d)(this, Pg, xx, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, Lx.b)(this, Ug, "f")
          }
          set useSpecularWeightFromTextureAlpha(xx) {
            (0, Lx.d)(this, Ug, xx, "f")
          }
          get forceAlphaTest() {
            return (0, Lx.b)(this, bg, "f")
          }
          set forceAlphaTest(xx) {
            (0, Lx.d)(this, bg, xx, "f")
          }
          get alphaCutOff() {
            return (0, Lx.b)(this, Fg, "f")
          }
          set alphaCutOff(xx) {
            (0, Lx.d)(this, Fg, xx, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, Lx.b)(this, fg, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(xx) {
            (0, Lx.d)(this, fg, xx, "f")
          }
          get useAmbientInGrayScale() {
            return (0, Lx.b)(this, zg, "f")
          }
          set useAmbientInGrayScale(xx) {
            (0, Lx.d)(this, zg, xx, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(ux.b.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Ux.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(xx) {
            xx !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? Ux.b.LIGHTFALLOFF_PHYSICAL : Ux.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Ux.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(xx) {
            xx !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? Ux.b.LIGHTFALLOFF_GLTF : Ux.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, Lx.b)(this, kg, "f")
          }
          set useObjectSpaceNormalMap(xx) {
            (0, Lx.d)(this, kg, xx, "f")
          }
          get useParallax() {
            return (0, Lx.b)(this, sg, "f")
          }
          set useParallax(xx) {
            (0, Lx.d)(this, sg, xx, "f")
          }
          get useParallaxOcclusion() {
            return (0, Lx.b)(this, ag, "f")
          }
          set useParallaxOcclusion(xx) {
            (0, Lx.d)(this, ag, xx, "f")
          }
          get parallaxScaleBias() {
            return (0, Lx.b)(this, wg, "f")
          }
          set parallaxScaleBias(xx) {
            (0, Lx.d)(this, wg, xx, "f")
          }
          get disableLighting() {
            return (0, Lx.b)(this, Ng, "f")
          }
          set disableLighting(xx) {
            (0, Lx.d)(this, Ng, xx, "f")
          }
          get forceIrradianceInFragment() {
            return (0, Lx.b)(this, lg, "f")
          }
          set forceIrradianceInFragment(xx) {
            (0, Lx.d)(this, lg, xx, "f")
          }
          get maxSimultaneousLights() {
            return (0, Lx.b)(this, Ig, "f")
          }
          set maxSimultaneousLights(xx) {
            (0, Lx.d)(this, Ig, xx, "f")
          }
          get invertNormalMapX() {
            return (0, Lx.b)(this, cg, "f")
          }
          set invertNormalMapX(xx) {
            (0, Lx.d)(this, cg, xx, "f")
          }
          get invertNormalMapY() {
            return (0, Lx.b)(this, vg, "f")
          }
          set invertNormalMapY(xx) {
            (0, Lx.d)(this, vg, xx, "f")
          }
          get twoSidedLighting() {
            return (0, Lx.b)(this, dg, "f")
          }
          set twoSidedLighting(xx) {
            (0, Lx.d)(this, dg, xx, "f")
          }
          get useAlphaFresnel() {
            return (0, Lx.b)(this, Yg, "f")
          }
          set useAlphaFresnel(xx) {
            (0, Lx.d)(this, Yg, xx, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, Lx.b)(this, qg, "f")
          }
          set useLinearAlphaFresnel(xx) {
            (0, Lx.d)(this, qg, xx, "f")
          }
          get environmentBRDFTexture() {
            return (0, Lx.b)(this, hg, "f")
          }
          set environmentBRDFTexture(xx) {
            (0, Lx.d)(this, hg, xx, "f")
          }
          get forceNormalForward() {
            return (0, Lx.b)(this, ng, "f")
          }
          set forceNormalForward(xx) {
            (0, Lx.d)(this, ng, xx, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, Lx.b)(this, og, "f")
          }
          set enableSpecularAntiAliasing(xx) {
            (0, Lx.d)(this, og, xx, "f")
          }
          get useHorizonOcclusion() {
            return (0, Lx.b)(this, Lg, "f")
          }
          set useHorizonOcclusion(xx) {
            (0, Lx.d)(this, Lg, xx, "f")
          }
          get useRadianceOcclusion() {
            return (0, Lx.b)(this, Tg, "f")
          }
          set useRadianceOcclusion(xx) {
            (0, Lx.d)(this, Tg, xx, "f")
          }
          get unlit() {
            return (0, Lx.b)(this, Cg, "f")
          }
          set unlit(xx) {
            (0, Lx.d)(this, Cg, xx, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Lx.b)(this, Hg, "f")
          }
          set applyDecalMapAfterDetailMap(xx) {
            (0, Lx.d)(this, Hg, xx, "f")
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
            this._refractionHighQualityBlur !== xx && (this._refractionHighQualityBlur = xx, this.KPx(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(xx) {
            this._realTimeFiltering = xx, this.KPx(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(xx) {
            this._realTimeFilteringQuality = xx, this.KPx(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(xx) {
            this._fuzzSampleNumber = xx, this.KPx(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, Lx.b)(this, Bg, "f")
          }
          set debugMode(xx) {
            (0, Lx.d)(this, Bg, xx, "f")
          }
          constructor(gx, Tx) {
            super(gx, Tx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), px.set(this, ((0, Lx.l)(this, yP), (0, Lx.l)(this, DP, void 0))), this._baseWeight = ((0, Lx.l)(this, JP), new ip("base_weight", 1, "vBaseWeight", 1)), Zx.set(this, (0, Lx.l)(this, QP, void 0)), this._baseWeightTexture = ((0, Lx.l)(this, KP), new rp("base_weight", "baseWeight", "BASE_WEIGHT")), Px.set(this, (0, Lx.l)(this, WP, void 0)), this._baseColor = ((0, Lx.l)(this, tP), new ip("base_color", ux.b.White(), "vBaseColor", 4)), bx.set(this, (0, Lx.l)(this, OP, void 0)), this._baseColorTexture = ((0, Lx.l)(this, VP), new rp("base_color", "baseColor", "BASE_COLOR")), Fx.set(this, (0, Lx.l)(this, MP, void 0)), this._baseDiffuseRoughness = ((0, Lx.l)(this, GP), new ip("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), fx.set(this, (0, Lx.l)(this, SP, void 0)), this._baseDiffuseRoughnessTexture = ((0, Lx.l)(this, uP), new rp("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), zx.set(this, (0, Lx.l)(this, iP, void 0)), this._baseMetalness = ((0, Lx.l)(this, rP), new ip("base_metalness", 0, "vReflectanceInfo", 4, 0)), kx.set(this, (0, Lx.l)(this, mP, void 0)), this._baseMetalnessTexture = ((0, Lx.l)(this, EP), new rp("base_metalness", "baseMetalness", "BASE_METALNESS")), sx.set(this, (0, Lx.l)(this, jP, void 0)), this._specularWeight = ((0, Lx.l)(this, RP), new ip("specular_weight", 1, "vReflectanceInfo", 4, 3)), ax.set(this, (0, Lx.l)(this, AP, void 0)), this._specularWeightTexture = ((0, Lx.l)(this, xU), new rp("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), wx.set(this, (0, Lx.l)(this, pU, void 0)), this._specularColor = ((0, Lx.l)(this, gU), new ip("specular_color", ux.b.White(), "vSpecularColor", 4)), Nx.set(this, (0, Lx.l)(this, ZU, void 0)), this._specularColorTexture = ((0, Lx.l)(this, PU), new rp("specular_color", "specularColor", "SPECULAR_COLOR")), lx.set(this, (0, Lx.l)(this, UU, void 0)), this._specularRoughness = ((0, Lx.l)(this, bU), new ip("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Ix.set(this, (0, Lx.l)(this, FU, void 0)), this._specularRoughnessTexture = ((0, Lx.l)(this, fU), new rp("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), cx.set(this, (0, Lx.l)(this, zU, void 0)), this._specularRoughnessAnisotropy = ((0, Lx.l)(this, kU), new ip("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), vx.set(this, (0, Lx.l)(this, sU, void 0)), this._specularRoughnessAnisotropyTexture = ((0, Lx.l)(this, aU), new rp("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), dx.set(this, (0, Lx.l)(this, wU, void 0)), this._specularIor = ((0, Lx.l)(this, NU), new ip("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), Yx.set(this, (0, Lx.l)(this, lU, void 0)), this._transmissionWeight = ((0, Lx.l)(this, IU), new ip("transmission_weight", 0, "vTransmissionWeight", 1)), qx.set(this, (0, Lx.l)(this, cU, void 0)), this._transmissionWeightTexture = ((0, Lx.l)(this, vU), new rp("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), hx.set(this, (0, Lx.l)(this, dU, void 0)), this._transmissionColor = ((0, Lx.l)(this, YU), new ip("transmission_color", ux.b.White(), "vTransmissionColor", 3, 0)), nx.set(this, (0, Lx.l)(this, qU, void 0)), this._transmissionColorTexture = ((0, Lx.l)(this, hU), new rp("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), ox.set(this, (0, Lx.l)(this, nU, void 0)), this._transmissionDepth = ((0, Lx.l)(this, oU), new ip("transmission_depth", 0, "vTransmissionDepth", 1, 0)), ex.set(this, (0, Lx.l)(this, LU, void 0)), this._transmissionDepthTexture = ((0, Lx.l)(this, TU), new rp("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Xx.set(this, (0, Lx.l)(this, CU, void 0)), this._transmissionScatter = ((0, Lx.l)(this, HU), new ip("transmission_scatter", ux.b.Black(), "vTransmissionScatter", 3, 0)), yx.set(this, (0, Lx.l)(this, BU, void 0)), this._transmissionScatterTexture = ((0, Lx.l)(this, eU), new rp("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), Dx.set(this, (0, Lx.l)(this, XU, void 0)), this._transmissionScatterAnisotropy = ((0, Lx.l)(this, yU), new ip("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Kx.set(this, (0, Lx.l)(this, DU, void 0)), this._transmissionDispersionScale = ((0, Lx.l)(this, JU), new ip("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Ox.set(this, (0, Lx.l)(this, QU, void 0)), this._transmissionDispersionScaleTexture = ((0, Lx.l)(this, KU), new rp("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), Vx.set(this, (0, Lx.l)(this, WU, void 0)), this._transmissionDispersionAbbeNumber = ((0, Lx.l)(this, tU), new ip("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Mx.set(this, (0, Lx.l)(this, OU, void 0)), this._subsurfaceWeight = ((0, Lx.l)(this, VU), new ip("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Gx.set(this, (0, Lx.l)(this, MU, void 0)), this._subsurfaceWeightTexture = ((0, Lx.l)(this, GU), new rp("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), ix.set(this, (0, Lx.l)(this, SU, void 0)), this._subsurfaceColor = ((0, Lx.l)(this, uU), new ip("subsurface_color", new ux.b(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), mx.set(this, (0, Lx.l)(this, iU, void 0)), this._subsurfaceColorTexture = ((0, Lx.l)(this, rU), new rp("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), Ax.set(this, (0, Lx.l)(this, mU, void 0)), this._subsurfaceRadius = ((0, Lx.l)(this, EU), new ip("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), xp.set(this, (0, Lx.l)(this, jU, void 0)), this._subsurfaceRadiusScale = ((0, Lx.l)(this, RU), new ip("subsurface_radius_scale", new ux.b(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), pp.set(this, (0, Lx.l)(this, AU, void 0)), this._subsurfaceRadiusScaleTexture = ((0, Lx.l)(this, xb), new rp("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), gp.set(this, (0, Lx.l)(this, pb, void 0)), this._subsurfaceScatterAnisotropy = ((0, Lx.l)(this, gb), new ip("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Zp.set(this, (0, Lx.l)(this, Zb, void 0)), this._coatWeight = ((0, Lx.l)(this, Pb), new ip("coat_weight", 0, "vCoatWeight", 1, 0)), Pp.set(this, (0, Lx.l)(this, Ub, void 0)), this._coatWeightTexture = ((0, Lx.l)(this, bb), new rp("coat_weight", "coatWeight", "COAT_WEIGHT")), Up.set(this, (0, Lx.l)(this, Fb, void 0)), this._coatColor = ((0, Lx.l)(this, fb), new ip("coat_color", ux.b.White(), "vCoatColor", 3, 0)), bp.set(this, (0, Lx.l)(this, zb, void 0)), this._coatColorTexture = ((0, Lx.l)(this, kb), new rp("coat_color", "coatColor", "COAT_COLOR")), Fp.set(this, (0, Lx.l)(this, sb, void 0)), this._coatRoughness = ((0, Lx.l)(this, ab), new ip("coat_roughness", 0, "vCoatRoughness", 1, 0)), fp.set(this, (0, Lx.l)(this, wb, void 0)), this._coatRoughnessTexture = ((0, Lx.l)(this, Nb), new rp("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), zp.set(this, (0, Lx.l)(this, lb, void 0)), this._coatRoughnessAnisotropy = ((0, Lx.l)(this, Ib), new ip("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), Np.set(this, (0, Lx.l)(this, cb, void 0)), this._coatRoughnessAnisotropyTexture = ((0, Lx.l)(this, vb), new rp("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), lp.set(this, (0, Lx.l)(this, db, void 0)), this._coatIor = ((0, Lx.l)(this, Yb), new ip("coat_ior", 1.5, "vCoatIor", 1, 0)), Ip.set(this, (0, Lx.l)(this, qb, void 0)), this._coatDarkening = ((0, Lx.l)(this, hb), new ip("coat_darkening", 1, "vCoatDarkening", 1, 0)), cp.set(this, (0, Lx.l)(this, nb, void 0)), this._coatDarkeningTexture = ((0, Lx.l)(this, ob), new rp("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, vp.set(this, (0, Lx.l)(this, Lb, void 0)), this._fuzzWeight = ((0, Lx.l)(this, Tb), new ip("fuzz_weight", 0, "vFuzzWeight", 1, 0)), dp.set(this, (0, Lx.l)(this, Cb, void 0)), this._fuzzWeightTexture = ((0, Lx.l)(this, Hb), new rp("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), Yp.set(this, (0, Lx.l)(this, Bb, void 0)), this._fuzzColor = ((0, Lx.l)(this, eb), new ip("fuzz_color", ux.b.White(), "vFuzzColor", 3, 0)), qp.set(this, (0, Lx.l)(this, Xb, void 0)), this._fuzzColorTexture = ((0, Lx.l)(this, yb), new rp("fuzz_color", "fuzzColor", "FUZZ_COLOR")), hp.set(this, (0, Lx.l)(this, Db, void 0)), this._fuzzRoughness = ((0, Lx.l)(this, Jb), new ip("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), Lp.set(this, (0, Lx.l)(this, Qb, void 0)), this._fuzzRoughnessTexture = ((0, Lx.l)(this, Kb), new rp("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Tp.set(this, (0, Lx.l)(this, Wb, void 0)), this._geometryThinWalled = ((0, Lx.l)(this, tb), new ip("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), Cp.set(this, (0, Lx.l)(this, Ob, void 0)), this._geometryNormalTexture = ((0, Lx.l)(this, Vb), new rp("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Hp.set(this, (0, Lx.l)(this, Mb, void 0)), this._geometryTangent = ((0, Lx.l)(this, Gb), new ip("geometry_tangent", new Wx.m(1, 0), "vSpecularAnisotropy", 3, 0)), Bp.set(this, (0, Lx.l)(this, Sb, void 0)), this._geometryTangentTexture = ((0, Lx.l)(this, ub), new rp("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), ep.set(this, (0, Lx.l)(this, ib, void 0)), this._geometryCoatNormalTexture = ((0, Lx.l)(this, rb), new rp("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Xp.set(this, (0, Lx.l)(this, mb, void 0)), this._geometryCoatTangent = ((0, Lx.l)(this, Eb), new ip("geometry_coat_tangent", new Wx.m(1, 0), "vGeometryCoatTangent", 2, 0)), yp.set(this, (0, Lx.l)(this, jb, void 0)), this._geometryCoatTangentTexture = ((0, Lx.l)(this, Rb), new rp("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), Dp.set(this, (0, Lx.l)(this, Ab, void 0)), this._geometryOpacity = ((0, Lx.l)(this, xF), new ip("geometry_opacity", 1, "vBaseColor", 4, 3)), Jp.set(this, (0, Lx.l)(this, pF, void 0)), this._geometryOpacityTexture = ((0, Lx.l)(this, gF), new rp("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Qp.set(this, (0, Lx.l)(this, ZF, void 0)), this._geometryThickness = ((0, Lx.l)(this, PF), new ip("geometry_thickness", 0, "vGeometryThickness", 1, 0)), Kp.set(this, (0, Lx.l)(this, UF, void 0)), this._geometryThicknessTexture = ((0, Lx.l)(this, bF), new rp("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), Wp.set(this, (0, Lx.l)(this, FF, void 0)), this._emissionLuminance = ((0, Lx.l)(this, fF), new ip("emission_luminance", 1, "vLightingIntensity", 4, 1)), tp.set(this, (0, Lx.l)(this, zF, void 0)), this._emissionColor = ((0, Lx.l)(this, kF), new ip("emission_color", ux.b.Black(), "vEmissionColor", 3)), Vp.set(this, (0, Lx.l)(this, sF, void 0)), this._emissionColorTexture = ((0, Lx.l)(this, aF), new rp("emission_color", "emissionColor", "EMISSION_COLOR")), Gp.set(this, (0, Lx.l)(this, wF, void 0)), this._thinFilmWeight = ((0, Lx.l)(this, NF), new ip("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), mp.set(this, (0, Lx.l)(this, lF, void 0)), this._thinFilmWeightTexture = ((0, Lx.l)(this, IF), new rp("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), Ep.set(this, (0, Lx.l)(this, cF, void 0)), this._thinFilmThickness = ((0, Lx.l)(this, vF), new ip("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), Ap.set(this, (0, Lx.l)(this, dF, void 0)), this._thinFilmThicknessMin = ((0, Lx.l)(this, YF), new ip("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), xg.set(this, (0, Lx.l)(this, qF, void 0)), this._thinFilmThicknessTexture = ((0, Lx.l)(this, hF), new rp("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), pg.set(this, (0, Lx.l)(this, nF, void 0)), this._thinFilmIor = ((0, Lx.l)(this, oF), new ip("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), gg.set(this, (0, Lx.l)(this, LF, void 0)), this._ambientOcclusionTexture = ((0, Lx.l)(this, TF), new rp("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = xx.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, Zg.set(this, (0, Lx.l)(this, CF, 1)), Pg.set(this, ((0, Lx.l)(this, HF), (0, Lx.l)(this, BF, 1))), Ug.set(this, ((0, Lx.l)(this, eF), (0, Lx.l)(this, XF, !1))), bg.set(this, ((0, Lx.l)(this, yF), (0, Lx.l)(this, DF, !1))), Fg.set(this, ((0, Lx.l)(this, JF), (0, Lx.l)(this, QF, .4))), fg.set(this, ((0, Lx.l)(this, KF), (0, Lx.l)(this, WF, !1))), zg.set(this, ((0, Lx.l)(this, tF), (0, Lx.l)(this, OF, !1))), kg.set(this, ((0, Lx.l)(this, VF), (0, Lx.l)(this, MF, !1))), sg.set(this, ((0, Lx.l)(this, GF), (0, Lx.l)(this, SF, !1))), ag.set(this, ((0, Lx.l)(this, uF), (0, Lx.l)(this, iF, !1))), wg.set(this, ((0, Lx.l)(this, rF), (0, Lx.l)(this, mF, .05))), Ng.set(this, ((0, Lx.l)(this, EF), (0, Lx.l)(this, jF, !1))), lg.set(this, ((0, Lx.l)(this, RF), (0, Lx.l)(this, AF, !1))), Ig.set(this, ((0, Lx.l)(this, xf), (0, Lx.l)(this, pf, 4))), cg.set(this, ((0, Lx.l)(this, gf), (0, Lx.l)(this, Zf, !1))), vg.set(this, ((0, Lx.l)(this, Pf), (0, Lx.l)(this, Uf, !1))), dg.set(this, ((0, Lx.l)(this, bf), (0, Lx.l)(this, Ff, !1))), Yg.set(this, ((0, Lx.l)(this, ff), (0, Lx.l)(this, zf, !1))), qg.set(this, ((0, Lx.l)(this, kf), (0, Lx.l)(this, sf, !1))), hg.set(this, ((0, Lx.l)(this, af), (0, Lx.l)(this, wf, null))), ng.set(this, ((0, Lx.l)(this, Nf), (0, Lx.l)(this, lf, !1))), og.set(this, ((0, Lx.l)(this, If), (0, Lx.l)(this, vf, !1))), Lg.set(this, ((0, Lx.l)(this, df), (0, Lx.l)(this, Yf, !0))), Tg.set(this, ((0, Lx.l)(this, qf), (0, Lx.l)(this, hf, !0))), Cg.set(this, ((0, Lx.l)(this, nf), (0, Lx.l)(this, of, !1))), Hg.set(this, ((0, Lx.l)(this, Lf), (0, Lx.l)(this, Tf, !1))), this._lightingInfos = ((0, Lx.l)(this, Cf), new Wx.s(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Ux.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hx.i(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Bg.set(this, (0, Lx.l)(this, Hf, 0)), this.debugLimit = ((0, Lx.l)(this, Bf), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Ux.b.MATERIAL_OPAQUE, this.pG() && !this.pG()?.uN().isWebGPU && this.pG().uN().dl < 2 && Cx.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), xx._noiseTextures[this.pG().uniqueId] || (xx._noiseTextures[this.pG().uniqueId] = new Bx.e(op.e.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.pG(), !1, !0, 1), this.pG().sG.addOnce((() => {
              xx._noiseTextures[this.pG().uniqueId]?.dispose(), delete xx._noiseTextures[this.pG().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ex.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Ex.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Qx(this.pG()), this._environmentFuzzBRDFTexture = Jx(this.pG()), this.prePassConfiguration = new Sx.c, this._propertyList = {};
            for (const xx of Object.getOwnPropertyNames(this)) {
              const px = this[xx];
              px instanceof ip && (this._propertyList[xx] = px)
            }
            Object.keys(this._propertyList).forEach((xx => {
              const px = this._propertyList[xx];
              let gx = this._uniformsList[px.targetUniformName];
              gx ? gx.numComponents !== px.targetUniformComponentNum ? Cx.c.Error(`Uniform ${px.targetUniformName} already exists of size ${gx.numComponents}, but trying to set it to ${px.targetUniformComponentNum}.`) : gx.requiredDefine !== px.requiredDefine && (gx.requiredDefine = void 0) : (gx = new Sp(px.targetUniformName, px.targetUniformComponentNum), gx.requiredDefine = px.requiredDefine, this._uniformsList[px.targetUniformName] = gx), "" === gx.firstLinkedKey && (gx.firstLinkedKey = px.name), gx.linkedProperties[px.name] = px
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const xx of Object.getOwnPropertyNames(this)) {
              const px = this[xx];
              px instanceof rp && (this._samplersList[xx] = px)
            }
            for (const xx in this._samplersList) {
              const px = this._samplersList[xx].textureDefine;
              this._samplerDefines[px] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[px + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[px + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Ex.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Ex.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Ux.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(px) {
            let gx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Px = np.e.Clone((() => new xx(px, this.pG())), this, {
              cloneTexturesOnlyOnce: gx
            });
            return Px.id = px, Px.name = px, this.stencil.copyTo(Px.stencil), this._clonePlugins(Px, Zx), Px
          }
          serialize() {
            const xx = super.serialize();
            return xx.customType = "BABYLON.OpenPBRMaterial", xx
          }
          static Parse(px, gx, Zx) {
            const Px = np.e.Parse((() => new xx(px.name, gx)), px, gx, Zx);
            return px.stencil && Px.stencil.parse(px.stencil, gx, Zx), Ux.b._ParsePlugins(px, Px, gx, Zx), Px
          }
          forceCompilation(xx, px, gx) {
            const Zx = {
              clipPlane: !1,
              useInstances: !1,
              ...gx
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const gx = new jp({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Px = this._prepareEffect(xx, xx, gx, void 0, void 0, Zx.useInstances, Zx.clipPlane);
              this._onEffectCreatedObservable && (Mp.effect = Px, Mp.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Mp)), Px.isReady() ? px && px(this) : Px.onCompileObservable.add((() => {
                px && px(this)
              }))
            })()
          }
          isReadyForSubMesh(px, gx, Zx) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Px = gx._drawWrapper;
            if (Px.effect && this.isFrozen && Px._wasPreviouslyReady && Px._wasPreviouslyUsingInstances === Zx) return !0;
            gx.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), gx.materialDefines = new jp({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Ux = gx.materialDefines;
            if (this._isReadyForSubMesh(gx)) return !0;
            const bx = this.pG(),
              Fx = bx.uN();
            if (Ux._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bx.texturesEnabled)) {
              for (const xx in this._samplersList) {
                const px = this._samplersList[xx];
                if (px.value && !px.value.isReadyOrNotBlocking()) return !1
              }
              const px = this._getRadianceTexture();
              if (px && Ex.b.ReflectionTextureEnabled) {
                if (!px.isReadyOrNotBlocking()) return !1;
                if (px.irradianceTexture) {
                  if (!px.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!px.sphericalPolynomial && px.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Ex.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Ex.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Ex.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (xx._noiseTextures[bx.uniqueId] && !xx._noiseTextures[bx.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ux, this._eventInfo.subMesh = gx, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ux._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Ux.AREALIGHTUSED)
              for (let xx = 0; xx < px.lightSources.length; xx++)
                if (!px.lightSources[xx]._isReady()) return !1;
            if (Fx.getCaps().standardDerivatives || px.isVerticesDataPresent(tx.h.NormalKind) || (px.createNormals(!0), Cx.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + px.name)), !(0, Rx.e)(bx, px, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const fx = gx.effect,
              zx = Ux._areLightsDisposed,
              kx = this._prepareEffect(px, gx.getRenderingMesh(), Ux, this.onCompiled, this.onError, Zx, null);
            let sx = !1;
            if (kx)
              if (this._onEffectCreatedObservable && (Mp.effect = kx, Mp.subMesh = gx, this._onEffectCreatedObservable.notifyObservers(Mp)), this.allowShaderHotSwapping && fx && !kx.isReady()) {
                if (Ux.markAsUnprocessed(), sx = this.isFrozen, zx) return Ux._areLightsDisposed = !0, !1
              } else bx.resetCachedMaterial(), gx.setEffect(kx, Ux, this._materialContext);
            return !(!gx.effect || !gx.effect.isReady()) && (Ux._renderId = bx.getRenderId(), Px._wasPreviouslyReady = !sx, Px._wasPreviouslyUsingInstances = !!Zx, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const xx = this._uniformBuffer;
            xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("vLightingIntensity", 4), xx.addUniform("pointSize", 1), xx.addUniform("vDebugMode", 2), xx.addUniform("renderTargetSize", 2), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), xx.addUniform("backgroundRefractionMatrix", 16), xx.addUniform("vBackgroundRefractionInfos", 3), (0, Rx.jb)(xx, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((px => {
              xx.addUniform(px.name, px.numComponents)
            })), Object.values(this._samplersList).forEach((px => {
              xx.addUniform(px.samplerInfoName, 2), xx.addUniform(px.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(xx, px, gx, Zx) {
            if (0 === this.geometryThickness) xx.updateFloat("vGeometryThickness", 0);
            else {
              Zx.getRenderingMesh().getWorldMatrix().decompose(Wx.i.rN[0]);
              const px = Math.max(Math.abs(Wx.i.rN[0].x), Math.abs(Wx.i.rN[0].y), Math.abs(Wx.i.rN[0].z));
              xx.updateFloat("vGeometryThickness", this.geometryThickness * px)
            }
          }
          bindForSubMesh(px, gx, Zx) {
            const Px = this.pG(),
              Ux = Zx.materialDefines;
            if (!Ux) return;
            const bx = Zx.effect;
            if (!bx) return;
            this._activeEffect = bx, gx.getMeshUniformBuffer().bindToEffect(bx, "Mesh"), gx.transferToEffect(px);
            const Fx = Px.uN();
            this._uniformBuffer.bindToEffect(bx, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Px, gx, px, this.isFrozen), wp.e.Bind(Fx.currentRenderPassId, this._activeEffect, gx, px, this);
            const fx = Px.activeCamera;
            fx ? this._uniformBuffer.updateFloat4("cameraInfo", fx.minZ, fx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const zx = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", zx[0], zx[1], zx[2], zx[3]), this._eventInfo.subMesh = Zx, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ux.OBJECTSPACE_NORMALMAP && (px.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const kx = this._mustRebind(Px, bx, Zx, gx.visibility),
              sx = Fx._features.needToAlwaysBindUniformBuffers;
            (0, Rx.h)(gx, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, sp.b)(this._activeEffect, this._vertexPullingMetadata);
            const ax = this._uniformBuffer;
            if (kx) {
              this.bindViewProjection(bx);
              const px = this._getRadianceTexture();
              if (!ax.useUbo || !this.isFrozen || !ax.isSync || Zx._drawWrapper._forceRebindOnNextCall) {
                if (Px.texturesEnabled) {
                  for (const xx in this._samplersList) {
                    const px = this._samplersList[xx];
                    px.value && (ax.updateFloat2(px.samplerInfoName, px.value.coordinatesIndex, px.value.level), (0, Rx.A)(px.value, ax, px.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Px._mirroredCameraPosition ? ax.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ax.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Rx.n)(Px, Ux, ax, ux.b.White(), px, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && ax.updateFloat("pointSize", this.pointSize);
                const xx = this._uniformsArray;
                for (let px = 0, gx = xx.length; px < gx; px++) {
                  const gx = xx[px];
                  (void 0 === gx.requiredDefine || Ux[gx.requiredDefine]) && (4 === gx.numComponents ? (gx.populateVectorFromLinkedProperties(Wx.i.Vector4[0]), ax.updateVector4(gx.name, Wx.i.Vector4[0])) : 3 === gx.numComponents ? (gx.populateVectorFromLinkedProperties(Wx.i.rN[0]), ax.updateVector3(gx.name, Wx.i.rN[0])) : 2 === gx.numComponents ? (gx.populateVectorFromLinkedProperties(Wx.i.Vector2[0]), ax.updateFloat2(gx.name, Wx.i.Vector2[0].x, Wx.i.Vector2[0].y)) : 1 === gx.numComponents && ax.updateFloat(gx.name, gx.linkedProperties[gx.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Px.environmentIntensity, this._lightingInfos.w = 1, ax.updateVector4("vLightingIntensity", this._lightingInfos), ax.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Px.texturesEnabled) {
                for (const xx in this._samplersList) {
                  const px = this._samplersList[xx];
                  px.value && ax.setTexture(px.samplerName, px.value)
                }
                if ((0, Rx.p)(Px, Ux, ax, px, this.realTimeFiltering), Ux.ENVIRONMENTBRDF && ax.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Ux.FUZZENVIRONMENTBRDF && ax.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Ux.REFRACTED_BACKGROUND && (ax.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), ax.Dgx("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), Wx.i.rN[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), ax.updateVector3("vBackgroundRefractionInfos", Wx.i.rN[1])), (Ux.ANISOTROPIC || Ux.FUZZ || Ux.REFRACTED_BACKGROUND || Ux.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && ax.setTexture("blueNoiseSampler", xx._noiseTextures[this.pG().uniqueId]), Ux.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const xx = this.sssIrradianceTexture.getSize().width,
                    px = this.sssIrradianceTexture.getSize().height;
                  ax.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), ax.setTexture("sceneDepthSampler", this.sssDepthTexture), ax.updateFloat2("renderTargetSize", xx, px)
                }
              }
              this.pG().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(gx) && this.pG().depthPeelingRenderer.bind(bx), this._eventInfo.subMesh = Zx, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, kp.f)(this._activeEffect, this, Px), this.bindEyePosition(bx)
            } else sx && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Px, Px.uN(), Zx), !kx && this.isFrozen && !sx || !Px.lightsEnabled || this._disableLighting || (0, Rx.r)(Px, gx, this._activeEffect, Ux, this._maxSimultaneousLights), !kx && this.isFrozen || (this.bindView(bx), (0, Rx.j)(Px, gx, this._activeEffect, !0), Ux.NUM_MORPH_INFLUENCERS && (0, Rx.w)(gx, this._activeEffect), Ux.BAKED_VERTEX_ANIMATION_TEXTURE && gx.bakedVertexAnimationManager?.bind(bx, Ux.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Rx.u)(Ux, this._activeEffect, Px)), this._afterBind(gx, this._activeEffect, Zx), ax.update()
          }
          getAnimatables() {
            const xx = super.getAnimatables();
            for (const px in this._samplersList) {
              const gx = this._samplersList[px];
              gx.value && gx.value.animations && gx.value.animations.length > 0 && xx.push(gx.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && xx.push(this._radianceTexture), xx
          }
          getActiveTextures() {
            const xx = super.getActiveTextures();
            for (const px in this._samplersList) {
              const gx = this._samplersList[px];
              gx.value && xx.push(gx.value)
            }
            return this._radianceTexture && xx.push(this._radianceTexture), xx
          }
          hasTexture(xx) {
            if (super.hasTexture(xx)) return !0;
            for (const px in this._samplersList) {
              if (this._samplersList[px].value === xx) return !0
            }
            return this._radianceTexture === xx
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(xx, px) {
            if (this._breakShaderLoadedCheck = !0, px) {
              this._environmentBRDFTexture && this.pG().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.pG().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const xx in this._samplersList) {
                const px = this._samplersList[xx];
                px.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, px)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.pG().environmentTexture
          }
          _prepareEffect(px, gx, Zx) {
            let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(px, gx, Zx, bx, Fx), !Zx.isDirty) return null;
            Zx.markAsProcessed();
            const fx = this.pG().uN(),
              zx = new jx.c;
            let kx = 0;
            Zx.USESPHERICALINVERTEX && zx.addFallback(kx++, "USESPHERICALINVERTEX"), Zx.FOG && zx.addFallback(kx, "FOG"), Zx.SPECULARAA && zx.addFallback(kx, "SPECULARAA"), Zx.POINTSIZE && zx.addFallback(kx, "POINTSIZE"), Zx.LOGARITHMICDEPTH && zx.addFallback(kx, "LOGARITHMICDEPTH"), Zx.PARALLAX && zx.addFallback(kx, "PARALLAX"), Zx.PARALLAX_RHS && zx.addFallback(kx, "PARALLAX_RHS"), Zx.PARALLAXOCCLUSION && zx.addFallback(kx++, "PARALLAXOCCLUSION"), Zx.ENVIRONMENTBRDF && zx.addFallback(kx++, "ENVIRONMENTBRDF"), Zx.TANGENT && zx.addFallback(kx++, "TANGENT"), kx = (0, Rx.E)(Zx, zx, this._maxSimultaneousLights, kx), Zx.SPECULARTERM && zx.addFallback(kx++, "SPECULARTERM"), Zx.USESPHERICALFROMREFLECTIONMAP && zx.addFallback(kx++, "USESPHERICALFROMREFLECTIONMAP"), Zx.USEIRRADIANCEMAP && zx.addFallback(kx++, "USEIRRADIANCEMAP"), Zx.NORMAL && zx.addFallback(kx++, "NORMAL"), Zx.VERTEXCOLOR && zx.addFallback(kx++, "VERTEXCOLOR"), Zx.MORPHTARGETS && zx.addFallback(kx++, "MORPHTARGETS"), Zx.MULTIVIEW && zx.addFallback(0, "MULTIVIEW");
            const sx = [tx.h.PositionKind];
            Zx.NORMAL && sx.push(tx.h.NormalKind), Zx.TANGENT && sx.push(tx.h.TangentKind);
            for (let xx = 1; xx <= 6; ++xx) Zx["UV" + xx] && sx.push(`uv${1===xx?"":xx}`);
            Zx.VERTEXCOLOR && sx.push(tx.h.ColorKind), (0, Rx.K)(sx, px, Zx, zx), (0, Rx.N)(sx, Zx), (0, Rx.Q)(sx, px, Zx), (0, Rx.G)(sx, px, Zx);
            let ax = "openpbr";
            const wx = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const xx in this._uniformsList) wx.push(xx);
            const Nx = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Zx.FUZZENVIRONMENTBRDF && Nx.push("environmentFuzzBrdfSampler"), Zx.REFRACTED_BACKGROUND && Nx.push("backgroundRefractionSampler"), (Zx.ANISOTROPIC || Zx.FUZZ || Zx.REFRACTED_BACKGROUND || Zx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Nx.push("blueNoiseSampler"), Zx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Nx.push("sceneIrradianceSampler"), Nx.push("sceneDepthSampler"));
            for (const xx in this._samplersList) {
              const px = this._samplersList[xx];
              Nx.push(px.samplerName), wx.push(px.samplerInfoName), wx.push(px.samplerMatrixName)
            }(0, Rx.mb)(wx, Nx, !0);
            const lx = ["Material", "Scene", "Mesh"],
              Ix = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Zx.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = zx, this._eventInfo.fallbackRank = kx, this._eventInfo.defines = Zx, this._eventInfo.uniforms = wx, this._eventInfo.attributes = sx, this._eventInfo.samplers = Nx, this._eventInfo.uniformBuffersNames = lx, this._eventInfo.customCode = void 0, this._eventInfo.mesh = px, this._eventInfo.indexParameters = Ix, this._callbackPluginEventGeneric(128, this._eventInfo), wp.e.AddUniformsAndSamplers(wx, Nx), Sx.c.AddUniforms(wx), Sx.c.AddSamplers(Nx), (0, kp.d)(wx), this._useVertexPulling) {
              const xx = gx?.geometry;
              xx && (this._vertexPullingMetadata = (0, sp.c)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, px) => {
                wx.push(`vp_${px}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            rx.d && (rx.d.PrepareUniforms(wx, Zx), rx.d.PrepareSamplers(Nx, Zx)), (0, Rx.nb)({
              uniformsNames: wx,
              uniformBuffersNames: lx,
              samplers: Nx,
              defines: Zx,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const cx = {};
            this.customShaderNameResolve && (ax = this.customShaderNameResolve(ax, wx, lx, Nx, Zx, sx, cx));
            const vx = Zx.toString(),
              dx = fx.createEffect(ax, {
                attributes: sx,
                uniformsNames: wx,
                uniformBuffersNames: lx,
                samplers: Nx,
                defines: vx,
                fallbacks: zx,
                onCompiled: Px,
                onError: Ux,
                indexParameters: Ix,
                processFinalCode: cx.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Zx.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, fx);
            return this._eventInfo.customCode = void 0, dx
          }
          _prepareDefines(px, gx, Zx) {
            let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Fx = gx.hasThinInstances,
              fx = this.pG(),
              zx = fx.uN();
            (0, Rx.Y)(fx, px, Zx, !0, this._maxSimultaneousLights, this._disableLighting), Zx._needNormals = !0, (0, Rx.db)(fx, Zx);
            const kx = this.needAlphaBlendingForMesh(px) && this.pG().useOrderIndependentTransparency;
            if ((0, Rx.hb)(fx, Zx, this.canRenderToMRT && !kx), (0, Rx.gb)(fx, Zx, kx), wp.e.PrepareDefines(zx.currentRenderPassId, px, Zx), Zx._areTexturesDirty) {
              Zx._needUVs = !1;
              for (let xx = 1; xx <= 6; ++xx) Zx["MAINUV" + xx] = !1;
              if (fx.texturesEnabled) {
                for (const gx in this._samplersList) {
                  const xx = this._samplersList[gx];
                  xx.value ? ((0, Rx._)(xx.value, Zx, xx.textureDefine), Zx[xx.textureDefine + "_GAMMA"] = xx.value.gammaSpace) : Zx[xx.textureDefine] = !1
                }
                const xx = this._getRadianceTexture(),
                  px = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || zx.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, Rx.W)(fx, xx, Zx, this.realTimeFiltering, this.realTimeFilteringQuality, !px), this._baseMetalnessTexture && (Zx.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Zx.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Zx.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Zx.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Zx.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Zx.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Zx.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Zx.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Zx.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Zx.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Zx.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Zx.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Ex.b.DiffuseTextureEnabled ? (Zx.PARALLAX = !0, Zx.PARALLAX_RHS = fx.useRightHandedSystem, Zx.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Zx.PARALLAX = !1, Zx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Zx.PARALLAX = !1, Zx.PARALLAX_RHS = !1, Zx.PARALLAXOCCLUSION = !1, Zx.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ex.b.ReflectionTextureEnabled ? (Zx.ENVIRONMENTBRDF = !0, Zx.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Zx.ENVIRONMENTBRDF = !1, Zx.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Zx.FUZZENVIRONMENTBRDF = !0 : Zx.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Zx.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Ex.b.RefractionTextureEnabled, Zx.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Zx.REFRACTED_LIGHTS = !0;
                  const xx = this._getRadianceTexture();
                  xx ? (Zx.REFRACTED_ENVIRONMENT = Ex.b.RefractionTextureEnabled, Zx.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.pG().useRightHandedSystem ? !xx.invertZ : xx.invertZ, Zx.REFRACTED_ENVIRONMENT_LOCAL_CUBE = xx.isCube && xx.boundingBoxSize) : Zx.REFRACTED_ENVIRONMENT = !1
                } else Zx.REFRACTED_BACKGROUND = !1, Zx.REFRACTED_LIGHTS = !1, Zx.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Zx.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Zx.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Ux.b.LIGHTFALLOFF_STANDARD ? (Zx.USEPHYSICALLIGHTFALLOFF = !1, Zx.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Ux.b.LIGHTFALLOFF_GLTF ? (Zx.USEPHYSICALLIGHTFALLOFF = !1, Zx.USEGLTFLIGHTFALLOFF = !0) : (Zx.USEPHYSICALLIGHTFALLOFF = !0, Zx.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Zx.TWOSIDEDLIGHTING = !0 : Zx.TWOSIDEDLIGHTING = !1, Zx.MIRRORED = !!fx._mirroredCameraPosition, Zx.SPECULARAA = zx.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Zx._areTexturesDirty || Zx._areMiscDirty) && (Zx.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Zx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Zx.ALPHABLEND = this.needAlphaBlendingForMesh(px)), Zx._areTexturesDirty && (Zx.TEXTURE_REPETITION_MODE = zx.version > 1 || zx.isWebGPU ? this.textureRepetitionMode : 0), Zx._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Zx), Zx.FORCENORMALFORWARD = this._forceNormalForward, Zx.RADIANCEOCCLUSION = this._useRadianceOcclusion, Zx.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && xx._noiseTextures[fx.uniqueId] && Ex.b.ReflectionTextureEnabled ? (Zx.ANISOTROPIC = !0, px.isVerticesDataPresent(tx.h.TangentKind) || (Zx._needUVs = !0, Zx.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Zx.USE_GLTF_STYLE_ANISOTROPY = !0), Zx.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Zx.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Zx.ANISOTROPIC = !1, Zx.USE_GLTF_STYLE_ANISOTROPY = !1, Zx.ANISOTROPIC_BASE = !1, Zx.ANISOTROPIC_COAT = !1), Zx.THIN_FILM = this.thinFilmWeight > 0, Zx.IRIDESCENCE = this.thinFilmWeight > 0, Zx.DISPERSION = this.transmissionDispersionScale > 0, Zx.SCATTERING = this.hasScattering;
            if (Zx.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Zx.TRANSMISSION_SLAB = this.transmissionWeight > 0, Zx.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Zx.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Zx.PREPASS && (Zx.SUBSURFACE_SLAB || Zx.TRANSMISSION_SLAB_VOLUME)) {
              let xx = !1;
              if (!this.sssIrradianceTexture && fx.geometryBufferRenderer) {
                const px = fx.geometryBufferRenderer.getTextureIndex(Op.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = fx.geometryBufferRenderer.getGBuffer().textures[px], xx = !0
              }
              if (!this.sssDepthTexture && fx.geometryBufferRenderer) {
                const px = fx.geometryBufferRenderer.getTextureIndex(Op.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = fx.geometryBufferRenderer.getGBuffer().textures[px], xx = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Zx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, xx && (Zx.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Zx.FUZZ = this.fuzzWeight > 0 && Ex.b.ReflectionTextureEnabled, Zx.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Zx.FUZZ ? (px.isVerticesDataPresent(tx.h.TangentKind) || (Zx._needUVs = !0, Zx.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Jx(this.pG()), Zx.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Zx.FUZZENVIRONMENTBRDF = !1, Zx.FUZZ_IBL_SAMPLES = 0), Zx._areMiscDirty && ((0, Rx.bb)(px, fx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(px), Zx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, gx, this._isVertexOutputInvariant), Zx.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !px.isVerticesDataPresent(tx.h.NormalKind), Zx.DEBUGMODE = this._debugMode), (0, Rx.U)(fx, zx, this, Zx, !!Px, bx, Fx), this._eventInfo.defines = Zx, this._eventInfo.mesh = px, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Rx.T)(px, Zx, !0, !0, !0, this._transparencyMode !== Ux.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, px = new WeakMap, Zx = new WeakMap, Px = new WeakMap, bx = new WeakMap, Fx = new WeakMap, fx = new WeakMap, zx = new WeakMap, kx = new WeakMap, sx = new WeakMap, ax = new WeakMap, wx = new WeakMap, Nx = new WeakMap, lx = new WeakMap, Ix = new WeakMap, cx = new WeakMap, vx = new WeakMap, dx = new WeakMap, Yx = new WeakMap, qx = new WeakMap, hx = new WeakMap, nx = new WeakMap, ox = new WeakMap, ex = new WeakMap, Xx = new WeakMap, yx = new WeakMap, Dx = new WeakMap, Kx = new WeakMap, Ox = new WeakMap, Vx = new WeakMap, Mx = new WeakMap, Gx = new WeakMap, ix = new WeakMap, mx = new WeakMap, Ax = new WeakMap, xp = new WeakMap, pp = new WeakMap, gp = new WeakMap, Zp = new WeakMap, Pp = new WeakMap, Up = new WeakMap, bp = new WeakMap, Fp = new WeakMap, fp = new WeakMap, zp = new WeakMap, Np = new WeakMap, lp = new WeakMap, Ip = new WeakMap, cp = new WeakMap, vp = new WeakMap, dp = new WeakMap, Yp = new WeakMap, qp = new WeakMap, hp = new WeakMap, Lp = new WeakMap, Tp = new WeakMap, Cp = new WeakMap, Hp = new WeakMap, Bp = new WeakMap, ep = new WeakMap, Xp = new WeakMap, yp = new WeakMap, Dp = new WeakMap, Jp = new WeakMap, Qp = new WeakMap, Kp = new WeakMap, Wp = new WeakMap, tp = new WeakMap, Vp = new WeakMap, Gp = new WeakMap, mp = new WeakMap, Ep = new WeakMap, Ap = new WeakMap, xg = new WeakMap, pg = new WeakMap, gg = new WeakMap, Zg = new WeakMap, Pg = new WeakMap, Ug = new WeakMap, bg = new WeakMap, Fg = new WeakMap, fg = new WeakMap, zg = new WeakMap, kg = new WeakMap, sg = new WeakMap, ag = new WeakMap, wg = new WeakMap, Ng = new WeakMap, lg = new WeakMap, Ig = new WeakMap, cg = new WeakMap, vg = new WeakMap, dg = new WeakMap, Yg = new WeakMap, qg = new WeakMap, hg = new WeakMap, ng = new WeakMap, og = new WeakMap, Lg = new WeakMap, Tg = new WeakMap, Cg = new WeakMap, Hg = new WeakMap, Bg = new WeakMap, (() => {
          const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(XP[Symbol.metadata] ?? null) : void 0;
          eg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Xg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], yg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Dg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Jg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Qg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Kg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Wg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], tg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Og = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Vg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Mg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Gg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Sg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], ug = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], ig = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], rg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], mg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Eg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], jg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Rg = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], Ag = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], xZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], pZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], gZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], ZZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], PZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], UZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], bZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], FZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], fZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], zZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], kZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], sZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], aZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], wZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], NZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], lZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], IZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], cZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], vZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], dZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], YZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], qZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], hZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], nZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], oZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], LZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], TZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], CZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], HZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], BZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], eZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], XZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], yZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], DZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], JZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], QZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], KZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], WZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], tZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], OZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], VZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], MZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], GZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], SZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], uZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], iZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], rZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], mZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], EZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], jZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], RZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], AZ = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], xP = [(0, Tx.e)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], gP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], PP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], UP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], bP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], FP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], fP = [(0, Tx.L)()], zP = [(0, Tx.L)()], kP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], aP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], NP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsLightsDirty")], lP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], IP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsLightsDirty")], cP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], dP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], YP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], qP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], hP = [(0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], nP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], oP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], TP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], CP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], HP = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], BP = [(0, Tx.h)("_markAllSubMeshesAsMiscDirty")], eP = [(0, Tx.L)()], (0, Lx.h)(xx, null, eg, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseWeight" in xx,
              get: xx => xx.baseWeight,
              set: (xx, px) => {
                xx.baseWeight = px
              }
            },
            metadata: px
          }, DP, JP), (0, Lx.h)(xx, null, Xg, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseWeightTexture" in xx,
              get: xx => xx.baseWeightTexture,
              set: (xx, px) => {
                xx.baseWeightTexture = px
              }
            },
            metadata: px
          }, QP, KP), (0, Lx.h)(xx, null, yg, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseColor" in xx,
              get: xx => xx.baseColor,
              set: (xx, px) => {
                xx.baseColor = px
              }
            },
            metadata: px
          }, WP, tP), (0, Lx.h)(xx, null, Dg, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseColorTexture" in xx,
              get: xx => xx.baseColorTexture,
              set: (xx, px) => {
                xx.baseColorTexture = px
              }
            },
            metadata: px
          }, OP, VP), (0, Lx.h)(xx, null, Jg, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseDiffuseRoughness" in xx,
              get: xx => xx.baseDiffuseRoughness,
              set: (xx, px) => {
                xx.baseDiffuseRoughness = px
              }
            },
            metadata: px
          }, MP, GP), (0, Lx.h)(xx, null, Qg, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseDiffuseRoughnessTexture" in xx,
              get: xx => xx.baseDiffuseRoughnessTexture,
              set: (xx, px) => {
                xx.baseDiffuseRoughnessTexture = px
              }
            },
            metadata: px
          }, SP, uP), (0, Lx.h)(xx, null, Kg, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseMetalness" in xx,
              get: xx => xx.baseMetalness,
              set: (xx, px) => {
                xx.baseMetalness = px
              }
            },
            metadata: px
          }, iP, rP), (0, Lx.h)(xx, null, Wg, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "baseMetalnessTexture" in xx,
              get: xx => xx.baseMetalnessTexture,
              set: (xx, px) => {
                xx.baseMetalnessTexture = px
              }
            },
            metadata: px
          }, mP, EP), (0, Lx.h)(xx, null, tg, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularWeight" in xx,
              get: xx => xx.specularWeight,
              set: (xx, px) => {
                xx.specularWeight = px
              }
            },
            metadata: px
          }, jP, RP), (0, Lx.h)(xx, null, Og, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularWeightTexture" in xx,
              get: xx => xx.specularWeightTexture,
              set: (xx, px) => {
                xx.specularWeightTexture = px
              }
            },
            metadata: px
          }, AP, xU), (0, Lx.h)(xx, null, Vg, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColor" in xx,
              get: xx => xx.specularColor,
              set: (xx, px) => {
                xx.specularColor = px
              }
            },
            metadata: px
          }, pU, gU), (0, Lx.h)(xx, null, Mg, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColorTexture" in xx,
              get: xx => xx.specularColorTexture,
              set: (xx, px) => {
                xx.specularColorTexture = px
              }
            },
            metadata: px
          }, ZU, PU), (0, Lx.h)(xx, null, Gg, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughness" in xx,
              get: xx => xx.specularRoughness,
              set: (xx, px) => {
                xx.specularRoughness = px
              }
            },
            metadata: px
          }, UU, bU), (0, Lx.h)(xx, null, Sg, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessTexture" in xx,
              get: xx => xx.specularRoughnessTexture,
              set: (xx, px) => {
                xx.specularRoughnessTexture = px
              }
            },
            metadata: px
          }, FU, fU), (0, Lx.h)(xx, null, ug, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessAnisotropy" in xx,
              get: xx => xx.specularRoughnessAnisotropy,
              set: (xx, px) => {
                xx.specularRoughnessAnisotropy = px
              }
            },
            metadata: px
          }, zU, kU), (0, Lx.h)(xx, null, ig, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularRoughnessAnisotropyTexture" in xx,
              get: xx => xx.specularRoughnessAnisotropyTexture,
              set: (xx, px) => {
                xx.specularRoughnessAnisotropyTexture = px
              }
            },
            metadata: px
          }, sU, aU), (0, Lx.h)(xx, null, rg, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularIor" in xx,
              get: xx => xx.specularIor,
              set: (xx, px) => {
                xx.specularIor = px
              }
            },
            metadata: px
          }, wU, NU), (0, Lx.h)(xx, null, mg, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionWeight" in xx,
              get: xx => xx.transmissionWeight,
              set: (xx, px) => {
                xx.transmissionWeight = px
              }
            },
            metadata: px
          }, lU, IU), (0, Lx.h)(xx, null, Eg, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionWeightTexture" in xx,
              get: xx => xx.transmissionWeightTexture,
              set: (xx, px) => {
                xx.transmissionWeightTexture = px
              }
            },
            metadata: px
          }, cU, vU), (0, Lx.h)(xx, null, jg, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionColor" in xx,
              get: xx => xx.transmissionColor,
              set: (xx, px) => {
                xx.transmissionColor = px
              }
            },
            metadata: px
          }, dU, YU), (0, Lx.h)(xx, null, Rg, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionColorTexture" in xx,
              get: xx => xx.transmissionColorTexture,
              set: (xx, px) => {
                xx.transmissionColorTexture = px
              }
            },
            metadata: px
          }, qU, hU), (0, Lx.h)(xx, null, Ag, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDepth" in xx,
              get: xx => xx.transmissionDepth,
              set: (xx, px) => {
                xx.transmissionDepth = px
              }
            },
            metadata: px
          }, nU, oU), (0, Lx.h)(xx, null, xZ, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDepthTexture" in xx,
              get: xx => xx.transmissionDepthTexture,
              set: (xx, px) => {
                xx.transmissionDepthTexture = px
              }
            },
            metadata: px
          }, LU, TU), (0, Lx.h)(xx, null, pZ, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatter" in xx,
              get: xx => xx.transmissionScatter,
              set: (xx, px) => {
                xx.transmissionScatter = px
              }
            },
            metadata: px
          }, CU, HU), (0, Lx.h)(xx, null, gZ, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatterTexture" in xx,
              get: xx => xx.transmissionScatterTexture,
              set: (xx, px) => {
                xx.transmissionScatterTexture = px
              }
            },
            metadata: px
          }, BU, eU), (0, Lx.h)(xx, null, ZZ, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionScatterAnisotropy" in xx,
              get: xx => xx.transmissionScatterAnisotropy,
              set: (xx, px) => {
                xx.transmissionScatterAnisotropy = px
              }
            },
            metadata: px
          }, XU, yU), (0, Lx.h)(xx, null, PZ, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionScale" in xx,
              get: xx => xx.transmissionDispersionScale,
              set: (xx, px) => {
                xx.transmissionDispersionScale = px
              }
            },
            metadata: px
          }, DU, JU), (0, Lx.h)(xx, null, UZ, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionScaleTexture" in xx,
              get: xx => xx.transmissionDispersionScaleTexture,
              set: (xx, px) => {
                xx.transmissionDispersionScaleTexture = px
              }
            },
            metadata: px
          }, QU, KU), (0, Lx.h)(xx, null, bZ, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "transmissionDispersionAbbeNumber" in xx,
              get: xx => xx.transmissionDispersionAbbeNumber,
              set: (xx, px) => {
                xx.transmissionDispersionAbbeNumber = px
              }
            },
            metadata: px
          }, WU, tU), (0, Lx.h)(xx, null, FZ, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceWeight" in xx,
              get: xx => xx.subsurfaceWeight,
              set: (xx, px) => {
                xx.subsurfaceWeight = px
              }
            },
            metadata: px
          }, OU, VU), (0, Lx.h)(xx, null, fZ, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceWeightTexture" in xx,
              get: xx => xx.subsurfaceWeightTexture,
              set: (xx, px) => {
                xx.subsurfaceWeightTexture = px
              }
            },
            metadata: px
          }, MU, GU), (0, Lx.h)(xx, null, zZ, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceColor" in xx,
              get: xx => xx.subsurfaceColor,
              set: (xx, px) => {
                xx.subsurfaceColor = px
              }
            },
            metadata: px
          }, SU, uU), (0, Lx.h)(xx, null, kZ, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceColorTexture" in xx,
              get: xx => xx.subsurfaceColorTexture,
              set: (xx, px) => {
                xx.subsurfaceColorTexture = px
              }
            },
            metadata: px
          }, iU, rU), (0, Lx.h)(xx, null, sZ, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadius" in xx,
              get: xx => xx.subsurfaceRadius,
              set: (xx, px) => {
                xx.subsurfaceRadius = px
              }
            },
            metadata: px
          }, mU, EU), (0, Lx.h)(xx, null, aZ, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadiusScale" in xx,
              get: xx => xx.subsurfaceRadiusScale,
              set: (xx, px) => {
                xx.subsurfaceRadiusScale = px
              }
            },
            metadata: px
          }, jU, RU), (0, Lx.h)(xx, null, wZ, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceRadiusScaleTexture" in xx,
              get: xx => xx.subsurfaceRadiusScaleTexture,
              set: (xx, px) => {
                xx.subsurfaceRadiusScaleTexture = px
              }
            },
            metadata: px
          }, AU, xb), (0, Lx.h)(xx, null, NZ, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "subsurfaceScatterAnisotropy" in xx,
              get: xx => xx.subsurfaceScatterAnisotropy,
              set: (xx, px) => {
                xx.subsurfaceScatterAnisotropy = px
              }
            },
            metadata: px
          }, pb, gb), (0, Lx.h)(xx, null, lZ, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatWeight" in xx,
              get: xx => xx.coatWeight,
              set: (xx, px) => {
                xx.coatWeight = px
              }
            },
            metadata: px
          }, Zb, Pb), (0, Lx.h)(xx, null, IZ, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatWeightTexture" in xx,
              get: xx => xx.coatWeightTexture,
              set: (xx, px) => {
                xx.coatWeightTexture = px
              }
            },
            metadata: px
          }, Ub, bb), (0, Lx.h)(xx, null, cZ, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatColor" in xx,
              get: xx => xx.coatColor,
              set: (xx, px) => {
                xx.coatColor = px
              }
            },
            metadata: px
          }, Fb, fb), (0, Lx.h)(xx, null, vZ, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatColorTexture" in xx,
              get: xx => xx.coatColorTexture,
              set: (xx, px) => {
                xx.coatColorTexture = px
              }
            },
            metadata: px
          }, zb, kb), (0, Lx.h)(xx, null, dZ, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughness" in xx,
              get: xx => xx.coatRoughness,
              set: (xx, px) => {
                xx.coatRoughness = px
              }
            },
            metadata: px
          }, sb, ab), (0, Lx.h)(xx, null, YZ, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessTexture" in xx,
              get: xx => xx.coatRoughnessTexture,
              set: (xx, px) => {
                xx.coatRoughnessTexture = px
              }
            },
            metadata: px
          }, wb, Nb), (0, Lx.h)(xx, null, qZ, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessAnisotropy" in xx,
              get: xx => xx.coatRoughnessAnisotropy,
              set: (xx, px) => {
                xx.coatRoughnessAnisotropy = px
              }
            },
            metadata: px
          }, lb, Ib), (0, Lx.h)(xx, null, hZ, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatRoughnessAnisotropyTexture" in xx,
              get: xx => xx.coatRoughnessAnisotropyTexture,
              set: (xx, px) => {
                xx.coatRoughnessAnisotropyTexture = px
              }
            },
            metadata: px
          }, cb, vb), (0, Lx.h)(xx, null, nZ, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatIor" in xx,
              get: xx => xx.coatIor,
              set: (xx, px) => {
                xx.coatIor = px
              }
            },
            metadata: px
          }, db, Yb), (0, Lx.h)(xx, null, oZ, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatDarkening" in xx,
              get: xx => xx.coatDarkening,
              set: (xx, px) => {
                xx.coatDarkening = px
              }
            },
            metadata: px
          }, qb, hb), (0, Lx.h)(xx, null, LZ, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "coatDarkeningTexture" in xx,
              get: xx => xx.coatDarkeningTexture,
              set: (xx, px) => {
                xx.coatDarkeningTexture = px
              }
            },
            metadata: px
          }, nb, ob), (0, Lx.h)(xx, null, TZ, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzWeight" in xx,
              get: xx => xx.fuzzWeight,
              set: (xx, px) => {
                xx.fuzzWeight = px
              }
            },
            metadata: px
          }, Lb, Tb), (0, Lx.h)(xx, null, CZ, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzWeightTexture" in xx,
              get: xx => xx.fuzzWeightTexture,
              set: (xx, px) => {
                xx.fuzzWeightTexture = px
              }
            },
            metadata: px
          }, Cb, Hb), (0, Lx.h)(xx, null, HZ, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzColor" in xx,
              get: xx => xx.fuzzColor,
              set: (xx, px) => {
                xx.fuzzColor = px
              }
            },
            metadata: px
          }, Bb, eb), (0, Lx.h)(xx, null, BZ, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzColorTexture" in xx,
              get: xx => xx.fuzzColorTexture,
              set: (xx, px) => {
                xx.fuzzColorTexture = px
              }
            },
            metadata: px
          }, Xb, yb), (0, Lx.h)(xx, null, eZ, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzRoughness" in xx,
              get: xx => xx.fuzzRoughness,
              set: (xx, px) => {
                xx.fuzzRoughness = px
              }
            },
            metadata: px
          }, Db, Jb), (0, Lx.h)(xx, null, XZ, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "fuzzRoughnessTexture" in xx,
              get: xx => xx.fuzzRoughnessTexture,
              set: (xx, px) => {
                xx.fuzzRoughnessTexture = px
              }
            },
            metadata: px
          }, Qb, Kb), (0, Lx.h)(xx, null, yZ, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThinWalled" in xx,
              get: xx => xx.geometryThinWalled,
              set: (xx, px) => {
                xx.geometryThinWalled = px
              }
            },
            metadata: px
          }, Wb, tb), (0, Lx.h)(xx, null, DZ, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryNormalTexture" in xx,
              get: xx => xx.geometryNormalTexture,
              set: (xx, px) => {
                xx.geometryNormalTexture = px
              }
            },
            metadata: px
          }, Ob, Vb), (0, Lx.h)(xx, null, JZ, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryTangent" in xx,
              get: xx => xx.geometryTangent,
              set: (xx, px) => {
                xx.geometryTangent = px
              }
            },
            metadata: px
          }, Mb, Gb), (0, Lx.h)(xx, null, QZ, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryTangentTexture" in xx,
              get: xx => xx.geometryTangentTexture,
              set: (xx, px) => {
                xx.geometryTangentTexture = px
              }
            },
            metadata: px
          }, Sb, ub), (0, Lx.h)(xx, null, KZ, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatNormalTexture" in xx,
              get: xx => xx.geometryCoatNormalTexture,
              set: (xx, px) => {
                xx.geometryCoatNormalTexture = px
              }
            },
            metadata: px
          }, ib, rb), (0, Lx.h)(xx, null, WZ, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatTangent" in xx,
              get: xx => xx.geometryCoatTangent,
              set: (xx, px) => {
                xx.geometryCoatTangent = px
              }
            },
            metadata: px
          }, mb, Eb), (0, Lx.h)(xx, null, tZ, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryCoatTangentTexture" in xx,
              get: xx => xx.geometryCoatTangentTexture,
              set: (xx, px) => {
                xx.geometryCoatTangentTexture = px
              }
            },
            metadata: px
          }, jb, Rb), (0, Lx.h)(xx, null, OZ, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryOpacity" in xx,
              get: xx => xx.geometryOpacity,
              set: (xx, px) => {
                xx.geometryOpacity = px
              }
            },
            metadata: px
          }, Ab, xF), (0, Lx.h)(xx, null, VZ, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryOpacityTexture" in xx,
              get: xx => xx.geometryOpacityTexture,
              set: (xx, px) => {
                xx.geometryOpacityTexture = px
              }
            },
            metadata: px
          }, pF, gF), (0, Lx.h)(xx, null, MZ, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThickness" in xx,
              get: xx => xx.geometryThickness,
              set: (xx, px) => {
                xx.geometryThickness = px
              }
            },
            metadata: px
          }, ZF, PF), (0, Lx.h)(xx, null, GZ, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "geometryThicknessTexture" in xx,
              get: xx => xx.geometryThicknessTexture,
              set: (xx, px) => {
                xx.geometryThicknessTexture = px
              }
            },
            metadata: px
          }, UF, bF), (0, Lx.h)(xx, null, SZ, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionLuminance" in xx,
              get: xx => xx.emissionLuminance,
              set: (xx, px) => {
                xx.emissionLuminance = px
              }
            },
            metadata: px
          }, FF, fF), (0, Lx.h)(xx, null, uZ, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionColor" in xx,
              get: xx => xx.emissionColor,
              set: (xx, px) => {
                xx.emissionColor = px
              }
            },
            metadata: px
          }, zF, kF), (0, Lx.h)(xx, null, iZ, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissionColorTexture" in xx,
              get: xx => xx.emissionColorTexture,
              set: (xx, px) => {
                xx.emissionColorTexture = px
              }
            },
            metadata: px
          }, sF, aF), (0, Lx.h)(xx, null, rZ, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmWeight" in xx,
              get: xx => xx.thinFilmWeight,
              set: (xx, px) => {
                xx.thinFilmWeight = px
              }
            },
            metadata: px
          }, wF, NF), (0, Lx.h)(xx, null, mZ, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmWeightTexture" in xx,
              get: xx => xx.thinFilmWeightTexture,
              set: (xx, px) => {
                xx.thinFilmWeightTexture = px
              }
            },
            metadata: px
          }, lF, IF), (0, Lx.h)(xx, null, EZ, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThickness" in xx,
              get: xx => xx.thinFilmThickness,
              set: (xx, px) => {
                xx.thinFilmThickness = px
              }
            },
            metadata: px
          }, cF, vF), (0, Lx.h)(xx, null, jZ, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThicknessMin" in xx,
              get: xx => xx.thinFilmThicknessMin,
              set: (xx, px) => {
                xx.thinFilmThicknessMin = px
              }
            },
            metadata: px
          }, dF, YF), (0, Lx.h)(xx, null, RZ, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmThicknessTexture" in xx,
              get: xx => xx.thinFilmThicknessTexture,
              set: (xx, px) => {
                xx.thinFilmThicknessTexture = px
              }
            },
            metadata: px
          }, qF, hF), (0, Lx.h)(xx, null, AZ, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: xx => "thinFilmIor" in xx,
              get: xx => xx.thinFilmIor,
              set: (xx, px) => {
                xx.thinFilmIor = px
              }
            },
            metadata: px
          }, nF, oF), (0, Lx.h)(xx, null, xP, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientOcclusionTexture" in xx,
              get: xx => xx.ambientOcclusionTexture,
              set: (xx, px) => {
                xx.ambientOcclusionTexture = px
              }
            },
            metadata: px
          }, LF, TF), (0, Lx.h)(xx, null, pP, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "directIntensity" in xx,
              get: xx => xx.directIntensity,
              set: (xx, px) => {
                xx.directIntensity = px
              }
            },
            metadata: px
          }, CF, HF), (0, Lx.h)(xx, null, gP, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "environmentIntensity" in xx,
              get: xx => xx.environmentIntensity,
              set: (xx, px) => {
                xx.environmentIntensity = px
              }
            },
            metadata: px
          }, BF, eF), (0, Lx.h)(xx, null, ZP, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useSpecularWeightFromTextureAlpha" in xx,
              get: xx => xx.useSpecularWeightFromTextureAlpha,
              set: (xx, px) => {
                xx.useSpecularWeightFromTextureAlpha = px
              }
            },
            metadata: px
          }, XF, yF), (0, Lx.h)(xx, null, PP, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceAlphaTest" in xx,
              get: xx => xx.forceAlphaTest,
              set: (xx, px) => {
                xx.forceAlphaTest = px
              }
            },
            metadata: px
          }, DF, JF), (0, Lx.h)(xx, null, UP, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaCutOff" in xx,
              get: xx => xx.alphaCutOff,
              set: (xx, px) => {
                xx.alphaCutOff = px
              }
            },
            metadata: px
          }, QF, KF), (0, Lx.h)(xx, null, bP, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAmbientOcclusionFromMetallicTextureRed" in xx,
              get: xx => xx.useAmbientOcclusionFromMetallicTextureRed,
              set: (xx, px) => {
                xx.useAmbientOcclusionFromMetallicTextureRed = px
              }
            },
            metadata: px
          }, WF, tF), (0, Lx.h)(xx, null, FP, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAmbientInGrayScale" in xx,
              get: xx => xx.useAmbientInGrayScale,
              set: (xx, px) => {
                xx.useAmbientInGrayScale = px
              }
            },
            metadata: px
          }, OF, VF), (0, Lx.h)(xx, null, fP, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: xx => "usePhysicalLightFalloff" in xx,
              get: xx => xx.usePhysicalLightFalloff
            },
            metadata: px
          }, null, yP), (0, Lx.h)(xx, null, zP, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: xx => "useGLTFLightFalloff" in xx,
              get: xx => xx.useGLTFLightFalloff
            },
            metadata: px
          }, null, yP), (0, Lx.h)(xx, null, kP, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useObjectSpaceNormalMap" in xx,
              get: xx => xx.useObjectSpaceNormalMap,
              set: (xx, px) => {
                xx.useObjectSpaceNormalMap = px
              }
            },
            metadata: px
          }, MF, GF), (0, Lx.h)(xx, null, sP, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallax" in xx,
              get: xx => xx.useParallax,
              set: (xx, px) => {
                xx.useParallax = px
              }
            },
            metadata: px
          }, SF, uF), (0, Lx.h)(xx, null, aP, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallaxOcclusion" in xx,
              get: xx => xx.useParallaxOcclusion,
              set: (xx, px) => {
                xx.useParallaxOcclusion = px
              }
            },
            metadata: px
          }, iF, rF), (0, Lx.h)(xx, null, wP, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: xx => "parallaxScaleBias" in xx,
              get: xx => xx.parallaxScaleBias,
              set: (xx, px) => {
                xx.parallaxScaleBias = px
              }
            },
            metadata: px
          }, mF, EF), (0, Lx.h)(xx, null, NP, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "disableLighting" in xx,
              get: xx => xx.disableLighting,
              set: (xx, px) => {
                xx.disableLighting = px
              }
            },
            metadata: px
          }, jF, RF), (0, Lx.h)(xx, null, lP, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceIrradianceInFragment" in xx,
              get: xx => xx.forceIrradianceInFragment,
              set: (xx, px) => {
                xx.forceIrradianceInFragment = px
              }
            },
            metadata: px
          }, AF, xf), (0, Lx.h)(xx, null, IP, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "maxSimultaneousLights" in xx,
              get: xx => xx.maxSimultaneousLights,
              set: (xx, px) => {
                xx.maxSimultaneousLights = px
              }
            },
            metadata: px
          }, pf, gf), (0, Lx.h)(xx, null, cP, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapX" in xx,
              get: xx => xx.invertNormalMapX,
              set: (xx, px) => {
                xx.invertNormalMapX = px
              }
            },
            metadata: px
          }, Zf, Pf), (0, Lx.h)(xx, null, vP, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapY" in xx,
              get: xx => xx.invertNormalMapY,
              set: (xx, px) => {
                xx.invertNormalMapY = px
              }
            },
            metadata: px
          }, Uf, bf), (0, Lx.h)(xx, null, dP, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "twoSidedLighting" in xx,
              get: xx => xx.twoSidedLighting,
              set: (xx, px) => {
                xx.twoSidedLighting = px
              }
            },
            metadata: px
          }, Ff, ff), (0, Lx.h)(xx, null, YP, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAlphaFresnel" in xx,
              get: xx => xx.useAlphaFresnel,
              set: (xx, px) => {
                xx.useAlphaFresnel = px
              }
            },
            metadata: px
          }, zf, kf), (0, Lx.h)(xx, null, qP, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: xx => "useLinearAlphaFresnel" in xx,
              get: xx => xx.useLinearAlphaFresnel,
              set: (xx, px) => {
                xx.useLinearAlphaFresnel = px
              }
            },
            metadata: px
          }, sf, af), (0, Lx.h)(xx, null, hP, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "environmentBRDFTexture" in xx,
              get: xx => xx.environmentBRDFTexture,
              set: (xx, px) => {
                xx.environmentBRDFTexture = px
              }
            },
            metadata: px
          }, wf, Nf), (0, Lx.h)(xx, null, nP, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceNormalForward" in xx,
              get: xx => xx.forceNormalForward,
              set: (xx, px) => {
                xx.forceNormalForward = px
              }
            },
            metadata: px
          }, lf, If), (0, Lx.h)(xx, null, oP, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: xx => "enableSpecularAntiAliasing" in xx,
              get: xx => xx.enableSpecularAntiAliasing,
              set: (xx, px) => {
                xx.enableSpecularAntiAliasing = px
              }
            },
            metadata: px
          }, vf, df), (0, Lx.h)(xx, null, LP, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useHorizonOcclusion" in xx,
              get: xx => xx.useHorizonOcclusion,
              set: (xx, px) => {
                xx.useHorizonOcclusion = px
              }
            },
            metadata: px
          }, Yf, qf), (0, Lx.h)(xx, null, TP, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useRadianceOcclusion" in xx,
              get: xx => xx.useRadianceOcclusion,
              set: (xx, px) => {
                xx.useRadianceOcclusion = px
              }
            },
            metadata: px
          }, hf, nf), (0, Lx.h)(xx, null, CP, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: xx => "unlit" in xx,
              get: xx => xx.unlit,
              set: (xx, px) => {
                xx.unlit = px
              }
            },
            metadata: px
          }, of, Lf), (0, Lx.h)(xx, null, HP, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyDecalMapAfterDetailMap" in xx,
              get: xx => xx.applyDecalMapAfterDetailMap,
              set: (xx, px) => {
                xx.applyDecalMapAfterDetailMap = px
              }
            },
            metadata: px
          }, Tf, Cf), (0, Lx.h)(xx, null, BP, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "debugMode" in xx,
              get: xx => xx.debugMode,
              set: (xx, px) => {
                xx.debugMode = px
              }
            },
            metadata: px
          }, Hf, Bf), (0, Lx.h)(xx, null, eP, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "transparencyMode" in xx,
              get: xx => xx.transparencyMode
            },
            metadata: px
          }, null, yP), px && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: px
          })
        })(), xx.SSS_QUALITY_LOW = 0, xx.SSS_QUALITY_MEDIUM = 1, xx.SSS_QUALITY_HIGH = 2, xx._noiseTextures = {}, xx.ForceGLSL = !1, xx._ShaderLoader = new ap.c((() => [Promise.all([gx.e(677), gx.e(741)]).then((() => gx(68090))), Promise.all([gx.e(682), gx.e(678), gx.e(740), gx.e(745)]).then((() => gx(68100)))]), (() => [Promise.all([gx.e(696), gx.e(698), gx.e(744)]).then((() => gx(68141))), Promise.all([gx.e(696), gx.e(699), gx.e(743), gx.e(746)]).then((() => gx(68153)))])), xx
      })(),
      xg = !1;
    xg || (xg = !0, (0, rx.g)(), (0, Vp.f)("BABYLON.OpenPBRMaterial", Ap));
    var pg = gx(40693);
    class gg {
      constructor(xx) {
        this.name = Dp.e.NAME_PROCEDURALTEXTURE, this.Rl = xx
      }
      register() {
        this.Rl._beforeClearStage.registerStep(Dp.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Rl.proceduralTexturesEnabled) {
          op.e.StartPerformanceCounter("Procedural textures", this.Rl.proceduralTextures.length > 0);
          for (let xx = 0; xx < this.Rl.proceduralTextures.length; xx++) {
            const px = this.Rl.proceduralTextures[xx];
            px._shouldRender() && px.render()
          }
          op.e.EndPerformanceCounter("Procedural textures", this.Rl.proceduralTextures.length > 0)
        }
      }
    }
    var Zg = gx(44422);
    let Pg = (() => {
      var xx;
      let px, Zx, Px, bx, Fx, fx = Bx.e,
        zx = [],
        kx = [],
        sx = [],
        ax = [],
        wx = [],
        Nx = [],
        Ix = [],
        cx = [],
        vx = [];
      return xx = class extends fx {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(xx, px, gx, Zx) {
          let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Zx, !Ux), this.isEnabled = ((0, Lx.l)(this, zx), (0, Lx.l)(this, kx, !0)), this.autoClear = ((0, Lx.l)(this, sx), (0, Lx.l)(this, ax, !0)), this.onGenerated = (0, Lx.l)(this, wx), this.onGeneratedObservable = new pg.d, this.onBeforeGenerationObservable = new pg.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, Lx.l)(this, Nx, void 0), this._drawWrapper = (0, Lx.l)(this, Ix), this._textures = {}, this._size = (0, Lx.l)(this, cx, void 0), this._textureType = (0, Lx.l)(this, vx), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Px || Px instanceof Bx.e ? (this._options = {}, this._fallbackTexture = Px) : (this._options = Px, this._fallbackTexture = Px.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let fx = (Zx = this.pG() || lx.b.LastCreatedScene)._getComponent(Dp.e.NAME_PROCEDURALTEXTURE);
          fx || (fx = new gg(Zx), Zx.iUx(fx)), this._options.skipSceneRegistration || Zx.proceduralTextures.push(this), this._fullEngine = Zx.uN(), this.name = xx, this.isRenderTarget = !0, this._size = px, this._textureType = Fx, this._generateMipMaps = Ux, this._drawWrapper = new Zg.e(this._fullEngine), this.setFragment(gx);
          const dx = this._createRtWrapper(bx, px, Ux, Fx);
          this._texture = dx.texture;
          const Yx = [];
          Yx.push(1, 1), Yx.push(-1, 1), Yx.push(-1, -1), Yx.push(1, -1), this._vertexBuffers[tx.h.PositionKind] = new tx.h(this._fullEngine, Yx, tx.h.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(xx, px, gx, Zx) {
          return xx ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(px, {
            generateMipMaps: gx,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Zx,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(px, {
            generateMipMaps: gx,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Zx,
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
            px = [];
          px.push(0), px.push(1), px.push(2), px.push(0), px.push(2), px.push(3), this._indexBuffer = xx.createIndexBuffer(px)
        }
        _rebuild() {
          const xx = this._vertexBuffers[tx.h.PositionKind];
          xx && xx._rebuild(), this._createIndexBuffer(), this.refreshRate === Lp.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Lp.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(xx) {
          if (this.isReady()) return void xx(this);
          const px = this.getEffect();
          px && px.executeWhenCompiled((() => {
            xx(this)
          }))
        }
        isReady() {
          const xx = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const px = this._getDefines();
          if (this._drawWrapper.effect && px === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Zx = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== px && (this._cachedDefines = px, this._drawWrapper.effect = xx.createEffect(Zx, [tx.h.PositionKind], this._uniforms, this._samplers, px, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([gx.e(749).then((() => gx(68217))), this._options.extraInitializationsAsync()]) : await Promise.all([gx.e(750).then((() => gx(68222))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await gx.e(749).then((() => gx(68217))) : await gx.e(750).then((() => gx(68222)))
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
        resize(xx, px) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const gx = this._texture.isCube;
          this._rtWrapper.dispose();
          const Zx = this._createRtWrapper(gx, xx, px, this._textureType);
          this._texture = Zx.texture, this._size = xx, this._generateMipMaps = px
        }
        _checkUniform(xx) {
          -1 === this._uniforms.indexOf(xx) && this._uniforms.push(xx)
        }
        setTexture(xx, px) {
          return -1 === this._samplers.indexOf(xx) && this._samplers.push(xx), this._textures[xx] = px, this
        }
        setFloat(xx, px) {
          return this._checkUniform(xx), this._floats[xx] = px, this
        }
        setInt(xx, px) {
          return this._checkUniform(xx), this._ints[xx] = px, this
        }
        setFloats(xx, px) {
          return this._checkUniform(xx), this._floatsArrays[xx] = px, this
        }
        setColor3(xx, px) {
          return this._checkUniform(xx), this._colors3[xx] = px, this
        }
        setColor4(xx, px) {
          return this._checkUniform(xx), this._colors4[xx] = px, this
        }
        setVector2(xx, px) {
          return this._checkUniform(xx), this._vectors2[xx] = px, this
        }
        setVector3(xx, px) {
          return this._checkUniform(xx), this._vectors3[xx] = px, this
        }
        setVector4(xx, px) {
          return this._checkUniform(xx), this._vectors4[xx] = px, this
        }
        setMatrix(xx, px) {
          return this._checkUniform(xx), this._matrices[xx] = px, this
        }
        render(xx) {
          const px = this.pG();
          if (!px) return;
          const gx = this._fullEngine;
          if (gx.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), gx.setState(!1), !this.nodeMaterialSource) {
            for (const xx in this._textures) this._drawWrapper.effect.setTexture(xx, this._textures[xx]);
            for (const xx in this._ints) this._drawWrapper.effect.setInt(xx, this._ints[xx]);
            for (const xx in this._floats) this._drawWrapper.effect.setFloat(xx, this._floats[xx]);
            for (const xx in this._floatsArrays) this._drawWrapper.effect.setArray(xx, this._floatsArrays[xx]);
            for (const xx in this._colors3) this._drawWrapper.effect.setColor3(xx, this._colors3[xx]);
            for (const xx in this._colors4) {
              const px = this._colors4[xx];
              this._drawWrapper.effect.setFloat4(xx, px.r, px.g, px.b, px.a)
            }
            for (const xx in this._vectors2) this._drawWrapper.effect.setVector2(xx, this._vectors2[xx]);
            for (const xx in this._vectors3) this._drawWrapper.effect.setVector3(xx, this._vectors3[xx]);
            for (const xx in this._vectors4) this._drawWrapper.effect.setVector4(xx, this._vectors4[xx]);
            for (const xx in this._matrices) this._drawWrapper.effect.setMatrix(xx, this._matrices[xx])
          }
          if (!this._texture || !this._rtWrapper) return;
          gx._enableGPUDebugMarkers && gx._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Zx = gx.currentViewport;
          if (this.isCube)
            for (let Px = 0; Px < 6; Px++) gx.bindFramebuffer(this._rtWrapper, Px, void 0, void 0, !0), gx.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Px), this.autoClear && gx.clear(px.clearColor, !0, !1, !1), gx.drawElementsType(Ux.b.TriangleFillMode, 0, 6), gx.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let xx = 1;
            this._rtWrapper.is3D ? xx = this._rtWrapper.depth : this._rtWrapper.is2DArray && (xx = this._rtWrapper.layers);
            for (let Zx = 0; Zx < xx; Zx++) {
              if (gx.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Zx), gx.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== xx ? Zx / (xx - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Zx);
                for (const xx in this._textures) this._drawWrapper.effect.setTexture(xx, this._textures[xx])
              }
              this.autoClear && gx.clear(px.clearColor, !0, !1, !1), gx.drawElementsType(Ux.b.TriangleFillMode, 0, 6), gx.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Zx && gx.setViewport(Zx), this.isCube && gx.generateMipMapsForCubemap(this._texture, !0), gx._enableGPUDebugMarkers && gx._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const px = this.getSize(),
            gx = new xx(this.name, px.width, this._fragment, this.pG(), this._fallbackTexture, this._generateMipMaps);
          return gx.hasAlpha = this.hasAlpha, gx.level = this.level, gx.coordinatesMode = this.coordinatesMode, gx
        }
        dispose() {
          const xx = this.pG();
          if (!xx) return;
          const px = xx.proceduralTextures.indexOf(this);
          px >= 0 && xx.proceduralTextures.splice(px, 1);
          const gx = this._vertexBuffers[tx.h.PositionKind];
          gx && (gx.dispose(), this._vertexBuffers[tx.h.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const gx = "function" === typeof Symbol && Symbol.metadata ? Object.create(fx[Symbol.metadata] ?? null) : void 0;
        px = [(0, Tx.L)()], Zx = [(0, Tx.L)()], Px = [(0, Tx.L)()], bx = [(0, Tx.L)()], Fx = [(0, Tx.L)()], (0, Lx.h)(xx, null, Fx, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: xx => "refreshRate" in xx,
            get: xx => xx.refreshRate
          },
          metadata: gx
        }, null, zx), (0, Lx.h)(null, null, px, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: gx
        }, kx, sx), (0, Lx.h)(null, null, Zx, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: xx => "autoClear" in xx,
            get: xx => xx.autoClear,
            set: (xx, px) => {
              xx.autoClear = px
            }
          },
          metadata: gx
        }, ax, wx), (0, Lx.h)(null, null, Px, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: xx => "_generateMipMaps" in xx,
            get: xx => xx._generateMipMaps,
            set: (xx, px) => {
              xx._generateMipMaps = px
            }
          },
          metadata: gx
        }, Nx, Ix), (0, Lx.h)(null, null, bx, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: xx => "_size" in xx,
            get: xx => xx._size,
            set: (xx, px) => {
              xx._size = px
            }
          },
          metadata: gx
        }, cx, vx), gx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gx
        })
      })(), xx
    })();

    function Ug(xx) {
      return "texture" in xx
    }

    function bg(xx) {
      return "value" in xx
    }
    async function Fg(xx, px, Zx) {
      const Px = [px.red, px.green, px.blue, px.alpha],
        Ux = [],
        bx = [];
      for (let gx = 0; gx < 4; gx++) {
        const xx = Px[gx];
        if (xx)
          if (Ug(xx)) {
            if (xx.sourceChannel < 0 || xx.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let px = Ux.indexOf(xx.texture); - 1 === px && (px = Ux.length, Ux.push(xx.texture)), bx[gx] = px
          } else {
            if (!bg(xx)) throw new Error("Invalid channel input configuration");
            if (xx.value < 0 || xx.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            bx[gx] = -1
          }
        else bx[gx] = -1
      }
      let Fx = px.outputSize;
      if (!Fx && Ux.length > 0) {
        let xx = 0;
        for (const px of Ux) {
          const gx = px.getSize(),
            Zx = Math.max(gx.width, gx.height);
          Zx > xx && (xx = Zx, Fx = gx.width === gx.height ? xx : gx)
        }
      }
      Fx = Fx || 512;
      const fx = [],
        zx = new Set;
      for (let gx = 0; gx < 4; gx++) {
        const xx = Px[gx],
          px = ["RED", "GREEN", "BLUE", "ALPHA"][gx];
        if (xx && Ug(xx)) {
          fx.push(`${px}_FROM_TEXTURE`);
          const xx = bx[gx];
          zx.add(xx)
        }
      }
      zx.forEach((xx => {
        fx.push(`USE_TEXTURE${xx}`)
      }));
      const kx = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Zx.uN().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Zx.uN().isWebGPU ? await Promise.all([gx.e(747).then((() => gx(68209)))]) : await Promise.all([gx.e(748).then((() => gx(68212)))])
          },
          skipSceneRegistration: !0
        },
        sx = new Pg(xx, Fx, "textureMerger", Zx, kx);
      sx.refreshRate = -1, sx.defines = fx.length > 0 ? "#define " + fx.join("\n#define ") + "\n" : "";
      for (let gx = 0; gx < Ux.length; gx++) ax = Ux[gx], (wx = sx).uOffset = ax.uOffset, wx.vOffset = ax.vOffset, wx.uScale = ax.uScale, wx.vScale = ax.vScale, wx.uAng = ax.uAng, wx.vAng = ax.vAng, wx.wAng = ax.wAng, wx.uRotationCenter = ax.uRotationCenter, wx.vRotationCenter = ax.vRotationCenter, sx.setTexture(`inputTexture${gx}`, Ux[gx]);
      var ax, wx;
      for (let gx = 0; gx < 4; gx++) {
        const xx = Px[gx],
          px = ["red", "green", "blue", "alpha"][gx];
        if (xx && Ug(xx)) {
          const Zx = bx[gx];
          sx.setInt(`${px}TextureIndex`, Zx), sx.setInt(`${px}SourceChannel`, xx.sourceChannel)
        } else {
          let Zx;
          Zx = xx && bg(xx) ? xx.value : 3 === gx ? 1 : 0, sx.setFloat(`${px}ConstantValue`, Zx)
        }
      }
      return await new Promise(((xx, px) => {
        sx.executeWhenReady((() => {
          try {
            sx.render(), xx(sx)
          } catch (gx) {
            px(gx instanceof Error ? gx : new Error(String(gx)))
          }
        }))
      }))
    }

    function fg(xx, px) {
      return {
        texture: xx,
        sourceChannel: px
      }
    }

    function zg(xx) {
      return {
        value: xx
      }
    }

    function kg(xx, px, gx, Zx) {
      return {
        red: xx,
        green: px,
        blue: gx,
        alpha: Zx
      }
    }
    var sg = gx(43957),
      ag = gx(44047),
      wg = gx(40681),
      Ng = gx(44100),
      lg = gx(44036);
    class Ig {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class cg extends sg.d {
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
        return !!this._options?.enableMultiview || this.dl > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Ig;
        super(null), void 0 === xx.deterministicLockstep && (xx.deterministicLockstep = !1), void 0 !== xx.timeStep && (this._timeStep = xx.timeStep), void 0 === xx.lockstepMaxSteps && (xx.lockstepMaxSteps = 4), this._options = xx, wg.e.SetMatrixPrecision(!!xx.useHighPrecisionMatrix), this._caps = {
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
        }, xx.renderingCanvas && (this._renderingCanvas = xx.renderingCanvas), Cx.c.Log(`Babylon.js v${sg.d.Version} - Null engine`);
        const px = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (px.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (px.Blob = function() {})
      }
      createVertexBuffer(xx) {
        const px = new ag.b;
        return px.references = 1, px
      }
      createIndexBuffer(xx) {
        const px = new ag.b;
        return px.references = 1, px
      }
      clear(xx, px, gx) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(xx, px, gx) {
        this._cachedViewport = xx
      }
      createUniformBuffer(xx) {
        const px = new ag.b;
        return px.references = 1, px.capacity = xx instanceof Array ? xx.length * Float32Array.BYTES_PER_ELEMENT : xx.byteLength, px
      }
      createDynamicUniformBuffer(xx) {
        return this.createUniformBuffer(xx)
      }
      updateUniformBuffer(xx, px, gx, Zx) {}
      bindUniformBufferBase(xx, px, gx) {}
      bindUniformBlock(xx, px, gx) {}
      createShaderProgram(xx, px, gx, Zx, Px) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(xx, px) {
        return []
      }
      getAttributes(xx, px) {
        return []
      }
      bindSamplers(xx) {
        this._currentEffect = null
      }
      enableEffect(xx) {
        xx = null !== xx && (0, lg.b)(xx) ? xx.effect : xx, this._currentEffect = xx, xx && (xx.onBind && xx.onBind(xx), xx._onBindObservable && xx._onBindObservable.notifyObservers(xx))
      }
      setStateCullFaceType(xx, px) {}
      setState(xx) {}
      setIntArray(xx, px) {
        return !0
      }
      setIntArray2(xx, px) {
        return !0
      }
      setIntArray3(xx, px) {
        return !0
      }
      setIntArray4(xx, px) {
        return !0
      }
      setFloatArray(xx, px) {
        return !0
      }
      setFloatArray2(xx, px) {
        return !0
      }
      setFloatArray3(xx, px) {
        return !0
      }
      setFloatArray4(xx, px) {
        return !0
      }
      setArray(xx, px) {
        return !0
      }
      setArray2(xx, px) {
        return !0
      }
      setArray3(xx, px) {
        return !0
      }
      setArray4(xx, px) {
        return !0
      }
      setMatrices(xx, px) {
        return !0
      }
      setMatrix3x3(xx, px) {
        return !0
      }
      setMatrix2x2(xx, px) {
        return !0
      }
      setFloat(xx, px) {
        return !0
      }
      setFloat2(xx, px, gx) {
        return !0
      }
      setFloat3(xx, px, gx, Zx) {
        return !0
      }
      setBool(xx, px) {
        return !0
      }
      setFloat4(xx, px, gx, Zx, Px) {
        return !0
      }
      setAlphaMode(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[gx] !== xx && (this.alphaState.setAlphaBlend(0 !== xx, 0), px || this.setDepthWrite(0 === xx), this._alphaMode[gx] = xx)
      }
      bindBuffers(xx, px, gx) {}
      wipeCaches(xx) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, xx && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(xx, px, gx, Zx) {}
      drawElementsType(xx, px, gx, Zx) {}
      drawArraysType(xx, px, gx, Zx) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(xx) {}
      createTexture(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          bx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const fx = new Tp.d(this, 1),
          zx = String(xx);
        return fx.url = zx, fx.generateMipMaps = !px, fx.samplingMode = Px, fx.invertY = gx, fx.baseWidth = this._options.textureSize, fx.baseHeight = this._options.textureSize, fx.width = this._options.textureSize, fx.height = this._options.textureSize, Fx && (fx.format = Fx), bx && (fx._buffer = bx), fx.isReady = !0, Ux && setTimeout((() => {
          Ux(fx)
        })), this._internalTexturesCache.push(fx), fx
      }
      _createHardwareRenderTargetWrapper(xx, px, gx) {
        const Zx = new Ng.b(xx, px, gx, this);
        return this._renderTargetWrapperCache.push(Zx), Zx
      }
      createRenderTargetTexture(xx, px) {
        const gx = this._createHardwareRenderTargetWrapper(!1, !1, xx),
          Zx = {};
        void 0 !== px && "object" === typeof px ? (Zx.generateMipMaps = px.generateMipMaps, Zx.generateDepthBuffer = void 0 === px.generateDepthBuffer || px.generateDepthBuffer, Zx.generateStencilBuffer = Zx.generateDepthBuffer && px.generateStencilBuffer, Zx.type = void 0 === px.type ? 0 : px.type, Zx.samplingMode = void 0 === px.samplingMode ? 3 : px.samplingMode) : (Zx.generateMipMaps = px, Zx.generateDepthBuffer = !0, Zx.generateStencilBuffer = !1, Zx.type = 0, Zx.samplingMode = 3);
        const Px = new Tp.d(this, 5);
        gx.setTexture(Px);
        const Ux = xx.width || xx,
          bx = xx.height || xx;
        return gx._generateDepthBuffer = Zx.generateDepthBuffer, gx._generateStencilBuffer = !!Zx.generateStencilBuffer, Px.baseWidth = Ux, Px.baseHeight = bx, Px.width = Ux, Px.height = bx, Px.isReady = !0, Px.samples = 1, Px.generateMipMaps = !!Zx.generateMipMaps, Px.samplingMode = Zx.samplingMode, Px.type = Zx.type, this._internalTexturesCache.push(Px), gx
      }
      createMultiviewRenderTargetTexture(xx, px) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const gx = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: xx,
            height: px
          }),
          Zx = new Tp.d(this, 5, !0);
        return Zx.baseWidth = xx, Zx.baseHeight = px, Zx.width = xx, Zx.height = px, Zx.isMultiview = !0, Zx.isReady = !0, Zx.format = 5, Zx.samples = 1, gx.setTextures(Zx), gx
      }
      bindMultiviewFramebuffer(xx) {
        this.bindFramebuffer(xx, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(xx, px) {
        const gx = this._createHardwareRenderTargetWrapper(!1, !0, xx),
          Zx = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...px
          };
        Zx.generateStencilBuffer = Zx.generateDepthBuffer && Zx.generateStencilBuffer, (1 !== Zx.type || this._caps.textureFloatLinearFiltering) && (2 !== Zx.type || this._caps.textureHalfFloatLinearFiltering) || (Zx.samplingMode = 1), gx._generateDepthBuffer = Zx.generateDepthBuffer, gx._generateStencilBuffer = !!Zx.generateStencilBuffer;
        const Px = new Tp.d(this, 5);
        return Px.baseWidth = xx, Px.baseHeight = xx, Px.width = xx, Px.height = xx, Px.isReady = !0, Px.isCube = !0, Px.samples = 1, Px.generateMipMaps = !!Zx.generateMipMaps, Px.samplingMode = Zx.samplingMode, Px.type = Zx.type, this._internalTexturesCache.push(Px), gx
      }
      updateTextureSamplingMode(xx, px) {
        px.samplingMode = xx
      }
      createRawTexture(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          zx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const kx = new Tp.d(this, 3);
        return kx.baseWidth = px, kx.baseHeight = gx, kx.width = px, kx.height = gx, kx.format = Zx, kx.generateMipMaps = Px, kx.samplingMode = bx, kx.invertY = Ux, kx._compression = Fx, kx.type = fx, kx._useSRGBBuffer = zx, this._doNotHandleContextLost || (kx._bufferView = xx), kx
      }
      updateRawTexture(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        xx && (xx._bufferView = px, xx.format = gx, xx.invertY = Zx, xx._compression = Px, xx.type = Ux, xx._useSRGBBuffer = bx)
      }
      bindFramebuffer(xx, px, gx, Zx, Px) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = xx, this._currentFramebuffer = null, this._cachedViewport && !Px && this.setViewport(this._cachedViewport, gx, Zx)
      }
      unBindFramebuffer(xx) {
        let px = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, px && px(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(xx) {
        const px = new ag.b;
        return px.references = 1, px.capacity = 1, px
      }
      updateDynamicTexture(xx, px, gx) {}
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
      updateDynamicIndexBuffer(xx, px) {}
      updateDynamicVertexBuffer(xx, px, gx, Zx) {}
      _bindTextureDirectly(xx, px) {
        return this._boundTexturesCache[this._activeChannel] !== px && (this._boundTexturesCache[this._activeChannel] = px, !0)
      }
      _bindTexture(xx, px) {
        xx < 0 || this._bindTextureDirectly(0, px)
      }
      _deleteBuffer(xx) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(xx) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(xx, px, gx, Zx, Px) {}
      _uploadDataToTextureDirectly(xx, px) {}
      _uploadArrayBufferViewToTexture(xx, px) {}
      _uploadImageToTexture(xx, px) {}
    }
    gx(44155), gx(44195), gx(44149);
    async function vg(xx) {
      const px = xx.getInternalTexture();
      if (!px || 1 !== px.source) return null;
      if (px.invertY) {
        const px = xx.pG()?.uN();
        if (!(px instanceof cg)) return null
      }
      const gx = px._buffer;
      let Zx, Ux = xx.mimeType;
      try {
        gx ? ArrayBuffer.isView(gx) ? Zx = gx.buffer.slice(gx.byteOffset, gx.byteOffset + gx.byteLength) : gx instanceof ArrayBuffer ? Zx = gx : gx instanceof Blob ? (Zx = await gx.arrayBuffer(), Ux = gx.type || Ux) : "string" === typeof gx ? (Zx = await Px.Tools.LoadFileAsync(gx), Ux = (0, fx.d)(gx) || Ux) : "undefined" !== typeof HTMLImageElement && gx instanceof HTMLImageElement && (Zx = await Px.Tools.LoadFileAsync(gx.src), Ux = (0, fx.d)(gx.src) || Ux) : (Zx = await Px.Tools.LoadFileAsync(px.url), Ux = (0, fx.d)(px.url) || Ux)
      } catch {
        return null
      }
      if (Zx && !Ux && px.url) {
        const xx = px.url.match(/^data:([^;,]+)/);
        Ux = xx ? xx[1] : (0, fx.d)(px.url)
      }
      return Zx && Ux ? {
        data: Zx,
        mimeType: Ux
      } : null
    }
    const dg = 1e-6,
      Yg = new Ix.Color3(.04, .04, .04),
      qg = 1024,
      hg = Ix.Color3.White(),
      ng = Ix.Color3.BlackReadOnly;

    function og(xx) {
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

    function Lg(xx, px, gx) {
      if (px < Yg.r) return 0;
      const Zx = Yg.r,
        Px = xx * gx / (1 - Yg.r) + px - 2 * Yg.r,
        Ux = Px * Px - 4 * Zx * (Yg.r - px);
      return dx.Clamp((-Px + Math.sqrt(Ux)) / (2 * Zx), 0, 1)
    }

    function Tg(xx) {
      const px = xx.diffuseColor.toLinearSpace(xx.pG().uN().useExactSrgbConversions).scale(.5),
        gx = xx.alpha,
        Zx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Wx.m(0, 1),
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Wx.m(0, .1),
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Wx.m(0, .1),
            Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Wx.m(1300, .1);
          return function(xx, px, gx, Zx, Px) {
            return (1 - xx) * (1 - xx) * (1 - xx) * px + 3 * (1 - xx) * (1 - xx) * xx * gx + 3 * (1 - xx) * xx * xx * Zx + xx * xx * xx * Px
          }(Math.pow(xx / Px.x, .333333), px.y, gx.y, Zx.y, Px.y)
        }(dx.Clamp(xx.specularPower, 0, qg));
      return {
        baseColorFactor: [px.r, px.g, px.b, gx],
        metallicFactor: 0,
        roughnessFactor: Zx
      }
    }

    function Cg(xx, px) {
      px.needAlphaBlending() ? xx.alphaMode = "BLEND" : px.needAlphaTesting() && (xx.alphaMode = "MASK", xx.alphaCutoff = px.alphaCutOff)
    }

    function Hg(xx, px, gx) {
      const Zx = new Uint8Array(xx * px * 4);
      for (let Px = 0; Px < Zx.length; Px += 4) Zx[Px] = Zx[Px + 1] = Zx[Px + 2] = Zx[Px + 3] = 255;
      return hx.e.CreateRGBATexture(Zx, xx, px, gx)
    }

    function Bg(xx) {
      if (xx instanceof Uint8Array) {
        const px = xx.length,
          gx = new Float32Array(xx.length);
        for (let Zx = 0; Zx < px; ++Zx) gx[Zx] = xx[Zx] / 255;
        return gx
      }
      if (xx instanceof Float32Array) return xx;
      throw new Error("Unsupported pixel format!")
    }
    class eg {
      constructor(xx) {
        this._exporter = xx, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(xx) {
        return xx ? this._textureMap.get(xx.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(xx, px) {
        const gx = Tg(xx),
          Zx = {
            name: xx.name
          };
        if (null == xx.backFaceCulling || xx.backFaceCulling || (xx.twoSidedLighting || Px.Tools.Warn(xx.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Zx.doubleSided = !0), px) {
          const px = [],
            Px = xx.diffuseTexture;
          Px && px.push(this.exportTextureAsync(Px).then((xx => {
            xx && (gx.baseColorTexture = xx)
          })));
          const Ux = xx.bumpTexture;
          Ux && px.push(this.exportTextureAsync(Ux).then((xx => {
            xx && (Zx.normalTexture = xx, 1 !== Ux.level && (Zx.normalTexture.scale = Ux.level))
          })));
          const bx = xx.emissiveTexture;
          bx && (Zx.emissiveFactor = [1, 1, 1], px.push(this.exportTextureAsync(bx).then((xx => {
            xx && (Zx.emissiveTexture = xx)
          }))));
          const Fx = xx.ambientTexture;
          Fx && px.push(this.exportTextureAsync(Fx).then((xx => {
            if (xx) {
              const px = {
                index: xx.index
              };
              Zx.occlusionTexture = px
            }
          }))), px.length > 0 && (this._exporter._materialNeedsUVsSet.add(xx), await Promise.all(px))
        }(xx.alpha < 1 || xx.opacityTexture) && (xx.alphaMode === nx.e.ALPHA_COMBINE ? Zx.alphaMode = "BLEND" : Px.Tools.Warn(xx.name + ": glTF 2.0 does not support alpha mode: " + xx.alphaMode.toString())), xx.emissiveColor && !xx.emissiveColor.equalsWithEpsilon(ng, dg) && (Zx.emissiveFactor = xx.emissiveColor.dbx()), Zx.pbrMetallicRoughness = gx, Cg(Zx, xx), await this._finishMaterialAsync(Zx, xx);
        const Ux = this._exporter._materials;
        return Ux.push(Zx), Ux.length - 1
      }
      async _finishMaterialAsync(xx, px) {
        const gx = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", xx, px),
          Zx = [];
        for (const Px of gx) Zx.push(this.exportTextureAsync(Px));
        await Promise.all(Zx), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", xx, px)
      }
      _resizeTexturesToSameDimensions(xx, px, gx) {
        const Zx = xx ? xx.getSize() : {
            width: 0,
            height: 0
          },
          Px = px ? px.getSize() : {
            width: 0,
            height: 0
          };
        let Ux, bx;
        return Zx.width < Px.width ? (Ux = xx && xx instanceof qx.b ? Yx.k.CreateResizedCopy(xx, Px.width, Px.height, !0) : Hg(Px.width, Px.height, gx), bx = px) : Zx.width > Px.width ? (bx = px && px instanceof qx.b ? Yx.k.CreateResizedCopy(px, Zx.width, Zx.height, !0) : Hg(Zx.width, Zx.height, gx), Ux = xx) : (Ux = xx, bx = px), {
          texture1: Ux,
          texture2: bx
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(xx, px, gx) {
        const Zx = new Array;
        if (!xx && !px) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Px = xx ? xx.pG() : px ? px.pG() : null;
        if (Px) {
          const Ux = this._resizeTexturesToSameDimensions(xx, px, Px),
            bx = Ux.texture1?.getSize();
          let Fx, fx;
          const zx = bx.width,
            kx = bx.height,
            sx = await Ux.texture1.readPixels(),
            ax = await Ux.texture2.readPixels();
          if (!sx) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Fx = Bg(sx), !ax) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          fx = Bg(ax);
          const wx = fx.byteLength,
            Nx = new Uint8Array(wx),
            lx = new Uint8Array(wx),
            cx = 4,
            vx = new Ix.Color3(0, 0, 0);
          let dx = 0,
            Yx = 0;
          for (let xx = 0; xx < kx; ++xx)
            for (let px = 0; px < zx; ++px) {
              const Zx = (zx * xx + px) * cx,
                bx = {
                  diffuseColor: new Ix.Color3(Fx[Zx], Fx[Zx + 1], Fx[Zx + 2]).toLinearSpace(Px.uN().useExactSrgbConversions).multiply(gx.diffuseColor),
                  specularColor: new Ix.Color3(fx[Zx], fx[Zx + 1], fx[Zx + 2]).toLinearSpace(Px.uN().useExactSrgbConversions).multiply(gx.specularColor),
                  glossiness: fx[Zx + 3] * gx.glossiness
                },
                kx = this._convertSpecularGlossinessToMetallicRoughness(bx);
              vx.r = Math.max(vx.r, kx.baseColor.r), vx.g = Math.max(vx.g, kx.baseColor.g), vx.b = Math.max(vx.b, kx.baseColor.b), dx = Math.max(dx, kx.metallic), Yx = Math.max(Yx, kx.roughness), lx[Zx] = 255 * kx.baseColor.r, lx[Zx + 1] = 255 * kx.baseColor.g, lx[Zx + 2] = 255 * kx.baseColor.b, lx[Zx + 3] = Ux.texture1.hasAlpha ? 255 * Fx[Zx + 3] : 255, Nx[Zx] = 0, Nx[Zx + 1] = 255 * kx.roughness, Nx[Zx + 2] = 255 * kx.metallic, Nx[Zx + 3] = 255
            }
          const qx = {
            baseColor: vx,
            metallic: dx,
            roughness: Yx
          };
          let hx = !1,
            nx = !1;
          for (let xx = 0; xx < kx; ++xx)
            for (let px = 0; px < zx; ++px) {
              const gx = (zx * xx + px) * cx;
              lx[gx] /= qx.baseColor.r > dg ? qx.baseColor.r : 1, lx[gx + 1] /= qx.baseColor.g > dg ? qx.baseColor.g : 1, lx[gx + 2] /= qx.baseColor.b > dg ? qx.baseColor.b : 1;
              const Zx = Ix.Color3.FromInts(lx[gx], lx[gx + 1], lx[gx + 2]).toGammaSpace(Px.uN().useExactSrgbConversions);
              lx[gx] = 255 * Zx.r, lx[gx + 1] = 255 * Zx.g, lx[gx + 2] = 255 * Zx.b, Zx.equalsWithEpsilon(hg, dg) || (nx = !0), Nx[gx + 1] /= qx.roughness > dg ? qx.roughness : 1, Nx[gx + 2] /= qx.metallic > dg ? qx.metallic : 1;
              Ix.Color3.FromInts(255, Nx[gx + 1], Nx[gx + 2]).equalsWithEpsilon(hg, dg) || (hx = !0)
            }
          return hx && Zx.push((0, ox.EncodeImageAsync)(Nx, zx, kx).then((xx => {
            qx.metallicRoughnessTextureData = xx
          }))), nx && Zx.push((0, ox.EncodeImageAsync)(lx, zx, kx).then((xx => {
            qx.baseColorTextureData = xx
          }))), await Promise.all(Zx).then((() => qx))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(xx) {
        const px = this._getPerceivedBrightness(xx.diffuseColor),
          gx = this._getPerceivedBrightness(xx.specularColor),
          Zx = 1 - this._getMaxComponent(xx.specularColor),
          Px = Lg(px, gx, Zx),
          Ux = xx.diffuseColor.scale(Zx / (1 - Yg.r) / Math.max(1 - Px, dg)),
          bx = xx.specularColor.subtract(Yg.scale(1 - Px)).scale(1 / Math.max(Px, dg));
        let Fx = Ix.Color3.Lerp(Ux, bx, Px * Px);
        Fx = Fx.clampToRef(0, 1, Fx);
        return {
          baseColor: Fx,
          metallic: Px,
          roughness: 1 - xx.glossiness
        }
      }
      _getPerceivedBrightness(xx) {
        return Math.sqrt(.299 * xx.r * xx.r + .587 * xx.g * xx.g + .114 * xx.b * xx.b)
      }
      _getMaxComponent(xx) {
        return Math.max(xx.r, Math.max(xx.g, xx.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = [],
          kx = {
            baseColor: xx,
            metallic: px,
            roughness: gx
          };
        if (fx)
          if (bx instanceof Ap) {
            if (bx.geometryOpacityTexture) {
              const xx = Zx && Zx.getInternalTexture() ? Zx.getInternalTexture().uniqueId : 0,
                px = bx.geometryOpacityTexture && bx.geometryOpacityTexture.getInternalTexture() ? bx.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                gx = Number(`${xx}${px}`),
                Px = this._textureMap.get(gx);
              Px ? Fx.baseColorTexture = Px : zx.push(Fg("baseColorOpacityTexture", kg(Zx ? fg(Zx, 0) : zg(1), Zx ? fg(Zx, 1) : zg(1), Zx ? fg(Zx, 2) : zg(1), fg(bx.geometryOpacityTexture, 0)), bx.pG()).then((async xx => {
                const px = await this.exportTextureAsync(xx, gx);
                px && (Fx.baseColorTexture = px)
              })))
            } else Zx && zx.push(this.exportTextureAsync(Zx).then((xx => {
              xx && (Fx.baseColorTexture = xx)
            })));
            if (bx._useMetallicFromMetallicTextureBlue && Px) zx.push(this.exportTextureAsync(Px).then((xx => {
              xx && (Fx.metallicRoughnessTexture = xx)
            })));
            else if (Ux || Px) {
              const xx = Px && Px.getInternalTexture() ? Px.getInternalTexture().uniqueId : 0,
                px = Ux && Ux.getInternalTexture() ? Ux.getInternalTexture().uniqueId : 0,
                gx = Number(`${xx}${px}`),
                Zx = this._textureMap.get(gx);
              Zx ? Fx.metallicRoughnessTexture = Zx : zx.push(Fg("MetalRoughTexture", kg(bx.ambientOcclusionTexture ? fg(bx.ambientOcclusionTexture, 0) : zg(1), Ux ? fg(Ux, 0) : zg(1), Px ? fg(Px, 0) : zg(1)), bx.pG()).then((async xx => {
                const px = await this.exportTextureAsync(xx, gx);
                px && (Fx.metallicRoughnessTexture = px)
              })))
            }
          } else Zx && zx.push(this.exportTextureAsync(Zx).then((xx => {
            xx && (Fx.baseColorTexture = xx)
          }))), Px && zx.push(this.exportTextureAsync(Px).then((xx => {
            xx && (Fx.metallicRoughnessTexture = xx)
          })));
        return zx.length > 0 && (this._exporter._materialNeedsUVsSet.add(bx), await Promise.all(zx)), kx
      }
      _getTextureSampler(xx) {
        const px = {};
        if (!xx || !(xx instanceof qx.b)) return px;
        const gx = this._getGLTFTextureWrapMode(xx.wrapU);
        10497 !== gx && (px.wrapS = gx);
        const Zx = this._getGLTFTextureWrapMode(xx.wrapV);
        switch (10497 !== Zx && (px.wrapT = Zx), xx.samplingMode) {
          case qx.b.LINEAR_LINEAR:
            px.magFilter = 9729, px.minFilter = 9729;
            break;
          case qx.b.LINEAR_NEAREST:
            px.magFilter = 9729, px.minFilter = 9728;
            break;
          case qx.b.NEAREST_LINEAR:
            px.magFilter = 9728, px.minFilter = 9729;
            break;
          case qx.b.NEAREST_LINEAR_MIPLINEAR:
            px.magFilter = 9728, px.minFilter = 9987;
            break;
          case qx.b.NEAREST_NEAREST:
            px.magFilter = 9728, px.minFilter = 9728;
            break;
          case qx.b.NEAREST_LINEAR_MIPNEAREST:
            px.magFilter = 9728, px.minFilter = 9985;
            break;
          case qx.b.LINEAR_NEAREST_MIPNEAREST:
            px.magFilter = 9729, px.minFilter = 9984;
            break;
          case qx.b.LINEAR_NEAREST_MIPLINEAR:
            px.magFilter = 9729, px.minFilter = 9986;
            break;
          case qx.b.NEAREST_NEAREST_MIPLINEAR:
            px.magFilter = 9728, px.minFilter = 9986;
            break;
          case qx.b.LINEAR_LINEAR_MIPLINEAR:
            px.magFilter = 9729, px.minFilter = 9987;
            break;
          case qx.b.LINEAR_LINEAR_MIPNEAREST:
            px.magFilter = 9729, px.minFilter = 9985;
            break;
          case qx.b.NEAREST_NEAREST_MIPNEAREST:
            px.magFilter = 9728, px.minFilter = 9984
        }
        return px
      }
      _getGLTFTextureWrapMode(xx) {
        switch (xx) {
          case qx.b.WRAP_ADDRESSMODE:
            return 10497;
          case qx.b.CLAMP_ADDRESSMODE:
            return 33071;
          case qx.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Px.Tools.Error(`Unsupported Texture Wrap Mode ${xx}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(xx, px, gx) {
        const Zx = {
            diffuseColor: xx._albedoColor,
            specularColor: xx._reflectivityColor,
            glossiness: xx._microSurface
          },
          Px = xx._albedoTexture,
          Ux = xx._reflectivityTexture,
          bx = xx._useMicroSurfaceFromReflectivityMapAlpha;
        if (Ux && !bx) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Px || Ux) && gx) {
          this._exporter._materialNeedsUVsSet.add(xx);
          const gx = this._exportTextureSampler(Px || Ux),
            bx = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Px, Ux, Zx),
            Fx = this._exporter._textures;
          if (bx.baseColorTextureData) {
            const xx = await this._exportImageAsync(`baseColor${Fx.length}`, bx.baseColorTextureData);
            px.baseColorTexture = this._exportTextureInfo(xx, gx, Px?.coordinatesIndex)
          }
          if (bx.metallicRoughnessTextureData) {
            const xx = await this._exportImageAsync(`metallicRoughness${Fx.length}`, bx.metallicRoughnessTextureData);
            px.metallicRoughnessTexture = this._exportTextureInfo(xx, gx, Ux?.coordinatesIndex)
          }
          return bx
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Zx)
      }
      async exportPBRMaterialAsync(xx, px) {
        const gx = {},
          Zx = {
            name: xx.name
          },
          Px = xx.isMetallicWorkflow();
        if (Px) {
          const px = xx._albedoColor,
            Zx = xx.alpha;
          px && (gx.baseColorFactor = [px.r, px.g, px.b, Zx])
        }
        const Ux = Px ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(xx._albedoColor, xx._metallic, xx._roughness, xx._albedoTexture, xx._metallicTexture, xx._metallicTexture, xx, gx, px) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(xx, gx, px);
        await this._setMetallicRoughnessPbrMaterialAsync(Ux, xx, Zx, gx, px), await this._finishMaterialAsync(Zx, xx);
        const bx = this._exporter._materials;
        return bx.push(Zx), bx.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(xx, px, gx, Zx, Ux) {
        if (Cg(gx, px), xx.baseColor.equalsWithEpsilon(hg, dg) && dx.WithinEpsilon(px.alpha, 1, dg) || (Zx.baseColorFactor = [xx.baseColor.r, xx.baseColor.g, xx.baseColor.b, px.alpha]), null != xx.metallic && 1 !== xx.metallic && (Zx.metallicFactor = xx.metallic), null != xx.roughness && 1 !== xx.roughness && (Zx.roughnessFactor = xx.roughness), null == px.backFaceCulling || px.backFaceCulling || (px._twoSidedLighting || Px.Tools.Warn(px.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), gx.doubleSided = !0), Ux) {
          const xx = [],
            Px = px instanceof hp ? px._bumpTexture : px.geometryNormalTexture;
          Px && xx.push(this.exportTextureAsync(Px).then((xx => {
            xx && (gx.normalTexture = xx, 1 !== Px.level && (gx.normalTexture.scale = Px.level))
          })));
          const Ux = px instanceof hp ? px._ambientTexture : px.ambientOcclusionTexture;
          Ux && xx.push(new Promise((async xx => {
            if (px instanceof Ap && Zx.metallicRoughnessTexture) {
              const px = this._exportTextureSampler(Ux),
                gx = this._exporter._textures[Zx.metallicRoughnessTexture.index].source,
                Px = this._exportTextureInfo(gx, px, Ux.coordinatesIndex);
              return this._textureMap.set(Ux.uniqueId, Px), this._exporter._extensionsPostExportTextures("exporter", Px, Ux), xx(Px)
            }
            return xx(await this.exportTextureAsync(Ux))
          })).then((async xx => {
            if (xx) {
              const Zx = {
                index: xx.index,
                texCoord: xx.texCoord,
                extensions: xx.extensions
              };
              gx.occlusionTexture = Zx, Zx.strength = px instanceof hp ? px._ambientTextureStrength : px.ambientOcclusionTexture.level
            }
          })));
          const bx = px instanceof hp ? px._emissiveTexture : px.emissionColorTexture;
          bx && xx.push(this.exportTextureAsync(bx).then((xx => {
            xx && (gx.emissiveTexture = xx)
          }))), xx.length > 0 && (this._exporter._materialNeedsUVsSet.add(px), await Promise.all(xx))
        }
        const bx = px instanceof hp ? px._emissiveColor : px.emissionColor;
        bx.equalsWithEpsilon(ng, dg) || (gx.emissiveFactor = bx.dbx()), gx.pbrMetallicRoughness = Zx
      }
      async exportOpenPBRMaterialAsync(xx, px) {
        const gx = {},
          Zx = {
            name: xx.name
          },
          Px = xx.baseColor,
          Ux = xx.geometryOpacity;
        Px && (gx.baseColorFactor = [Px.r, Px.g, Px.b, Ux]);
        const bx = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(xx.baseColor, xx.baseMetalness, xx.specularRoughness, xx.baseColorTexture, xx.baseMetalnessTexture, xx.specularRoughnessTexture, xx, gx, px);
        await this._setMetallicRoughnessPbrMaterialAsync(bx, xx, Zx, gx, px), await this._finishMaterialAsync(Zx, xx);
        const Fx = this._exporter._materials;
        return Fx.push(Zx), Fx.length - 1
      }
      async exportTextureAsync(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = this._textureMap.get(px ?? xx.uniqueId);
        if (gx) return gx;
        const Zx = this._exportTextureSampler(xx),
          Px = await this._exportTextureImageAsync(xx);
        return gx = this._exportTextureInfo(Px, Zx, xx.coordinatesIndex), this._textureMap.set(px ?? xx.uniqueId, gx), this._exporter._extensionsPostExportTextures("exporter", gx, xx), gx
      }
      async _exportTextureImageAsync(xx) {
        const px = xx.mimeType ?? "none",
          gx = this._internalTextureToImage,
          Zx = xx.getInternalTexture().uniqueId;
        gx[Zx] = gx[Zx] || {};
        let Ux = gx[Zx][px];
        return void 0 === Ux && (Ux = (async () => {
          const gx = await vg(xx);
          if (gx && og(gx.mimeType) && ("none" === px || gx.mimeType === px)) return await this._exportImageAsync(xx.name, new Blob([gx.data], {
            type: gx.mimeType
          }));
          let Zx = "image/png";
          "none" !== px && (og(px) ? Zx = px : (Zx = "image/png", Px.Tools.Warn(`Unsupported media type: ${px}. Exporting texture as PNG.`)));
          const Ux = xx.getSize(),
            bx = await (0, Yx.i)(xx),
            Fx = await (0, ox.EncodeImageAsync)(bx, Ux.width, Ux.height, Zx);
          return await this._exportImageAsync(xx.name, Fx)
        })(), gx[Zx][px] = Ux), await Ux
      }
      async _exportImageAsync(xx, px) {
        const gx = this._exporter._images;
        let Zx;
        if (this._exporter._shouldUseGlb) {
          Zx = {
            name: xx,
            mimeType: px.type,
            bufferView: void 0
          };
          const gx = await px.arrayBuffer(),
            Px = this._exporter._bufferManager.createBufferView(new Uint8Array(gx));
          this._exporter._bufferManager.setBufferView(Zx, Px)
        } else {
          const Ux = xx.replace(/\.\/|\/|\.\\|\\/g, "_"),
            bx = function(xx) {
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
            }(px.type);
          let Fx = Ux + bx;
          gx.some((xx => xx.uri === Fx)) && (Fx = `${Ux}_${Px.Tools.RandomId()}${bx}`), Zx = {
            name: xx,
            uri: Fx
          }, this._exporter._imageData[Fx] = px
        }
        return gx.push(Zx), gx.length - 1
      }
      _exportTextureInfo(xx, px, gx) {
        const Zx = this._exporter._textures;
        let Px = Zx.findIndex((gx => gx.sampler == px && gx.source === xx)); - 1 === Px && (Px = Zx.length, Zx.push({
          source: xx,
          sampler: px
        }));
        const Ux = {
          index: Px
        };
        return gx && (Ux.texCoord = gx), Ux
      }
      _exportTextureSampler(xx) {
        const px = this._getTextureSampler(xx),
          gx = this._exporter._samplers,
          Zx = gx.findIndex((xx => xx.minFilter === px.minFilter && xx.magFilter === px.magFilter && xx.wrapS === px.wrapS && xx.wrapT === px.wrapT));
        return -1 !== Zx ? Zx : (gx.push(px), gx.length - 1)
      }
    }
    var Xg = gx(44181),
      yg = gx(44314);
    (0, yg.c)();
    var Dg = gx(40670);
    const Jg = Zx.Matrix.Compose(new Zx.rN(-1, 1, 1), Zx.Quaternion.Identity(), Zx.rN.Zero());

    function Qg(xx, px) {
      if (!(xx instanceof sx.d)) return !1;
      if (px) {
        if (!xx.getWorldMatrix().equalsWithEpsilon(Zx.Matrix.IdentityReadOnly, Dg.e)) return !1
      } else {
        if (!xx.getWorldMatrix().multiplyToRef(Jg, Zx.TmpVectors.Matrix[0]).equalsWithEpsilon(Zx.Matrix.IdentityReadOnly, Dg.e)) return !1
      }
      return !(xx instanceof ax.e && xx.geometry)
    }
    const Kg = Zx.rN.ZeroReadOnly,
      Wg = Zx.Quaternion.Identity(),
      tg = Zx.rN.OneReadOnly,
      Og = new Zx.rN(-1, 1, 1);

    function Vg(xx, px) {
      const {
        byteOffset: gx,
        byteStride: Zx,
        type: Px,
        normalized: Ux
      } = xx, bx = xx.getSize(), Fx = px.reduce(((xx, px) => px.getTotalVertices() > xx ? px.getTotalVertices() : xx), -Number.MAX_VALUE);
      return {
        byteOffset: gx,
        byteStride: Zx,
        componentCount: bx,
        type: Px,
        count: Fx * bx,
        normalized: Ux,
        totalVertices: Fx,
        kind: xx.getKind()
      }
    }

    function Mg(xx) {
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

    function Gg(xx) {
      switch (xx) {
        case kx.g.PositionKind:
        case kx.g.NormalKind:
        case kx.g.TangentKind:
        case kx.g.ColorKind:
        case kx.g.MatricesIndicesKind:
        case kx.g.MatricesIndicesExtraKind:
        case kx.g.MatricesWeightsKind:
        case kx.g.MatricesWeightsExtraKind:
        case kx.g.UVKind:
        case kx.g.UV2Kind:
        case kx.g.UV3Kind:
        case kx.g.UV4Kind:
        case kx.g.UV5Kind:
        case kx.g.UV6Kind:
          return !0
      }
      return !1
    }

    function Sg(xx) {
      const px = Math.sqrt(xx.x * xx.x + xx.y * xx.y + xx.z * xx.z);
      px > 0 && (xx.x /= px, xx.y /= px, xx.z /= px)
    }

    function ug(xx) {
      return xx.x *= -1, xx
    }

    function ig(xx) {
      if (xx.x * xx.x + xx.y * xx.y > .5) {
        const px = Math.abs(xx.x),
          gx = Math.abs(xx.y);
        if (px > gx) {
          const gx = Math.sign(xx.x);
          xx.x = px, xx.y *= -gx, xx.z *= -gx, xx.w *= gx
        } else {
          const px = Math.sign(xx.y);
          xx.x *= -px, xx.y = gx, xx.z *= px, xx.w *= -px
        }
      } else {
        const px = Math.abs(xx.z),
          gx = Math.abs(xx.w);
        if (px > gx) {
          const gx = Math.sign(xx.z);
          xx.x *= -gx, xx.y *= gx, xx.z = px, xx.w *= -gx
        } else {
          const px = Math.sign(xx.w);
          xx.x *= px, xx.y *= -px, xx.z *= -px, xx.w = gx
        }
      }
      return xx
    }

    function rg(xx) {
      xx.Egx(-xx.z, xx.w, xx.x, -xx.y)
    }

    function mg(xx, px) {
      const gx = Zx.rN.FromArrayToRef(px.translation || [0, 0, 0], 0, Zx.TmpVectors.rN[0]),
        Px = Zx.Quaternion.FromArrayToRef(px.rotation || [0, 0, 0, 1], 0, Zx.TmpVectors.Quaternion[0]),
        Ux = Zx.Matrix.ComposeToRef(tg, Px, gx, Zx.TmpVectors.Matrix[0]),
        bx = Zx.rN.FromArrayToRef(xx.translation || [0, 0, 0], 0, Zx.TmpVectors.rN[2]),
        Fx = Zx.Quaternion.FromArrayToRef(xx.rotation || [0, 0, 0, 1], 0, Zx.TmpVectors.Quaternion[1]),
        fx = Zx.Matrix.ComposeToRef(tg, Fx, bx, Zx.TmpVectors.Matrix[1]);
      Ux.multiplyToRef(fx, fx), fx.decompose(void 0, Px, gx), gx.equalsWithEpsilon(Kg, Dg.e) ? delete px.translation : px.translation = gx.dbx(), Px.equalsWithEpsilon(Wg, Dg.e) ? delete px.rotation : px.rotation = Px.dbx(), px.scale && delete px.scale
    }

    function Eg(xx, px) {
      if (!(px instanceof sx.d)) return !1;
      if (!(1 === px.getChildren().length && 0 === xx.getChildren().length && xx.parent === px)) return !1;
      const gx = xx.pG(),
        Zx = xx instanceof yg.e && !gx.useRightHandedSystem ? Og : tg;
      return !!px.os.equalsWithEpsilon(Zx, Dg.e) || (Cx.c.Warn(`Cannot collapse node ${xx.name} into parent node ${px.name} with modified scaling.`), !1)
    }

    function jg(xx) {
      if (xx instanceof Array) {
        const px = new Float32Array(xx);
        return new Uint8Array(px.buffer, px.byteOffset, px.byteLength)
      }
      return ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx)
    }

    function Rg(xx, px) {
      for (const [gx, Zx] of Object.entries(xx)) {
        const Px = px[gx];
        (Array.isArray(Zx) && Array.isArray(Px) && Ag(Zx, Px) || Zx === Px) && delete xx[gx]
      }
      return xx
    }

    function Ag(xx, px) {
      return xx.length === px.length && xx.every(((xx, gx) => xx === px[gx]))
    }
    const xZ = new Map([
      [Int8Array, (xx, px, gx) => xx.setInt8(px, gx)],
      [Uint8Array, (xx, px, gx) => xx.setUint8(px, gx)],
      [Uint8ClampedArray, (xx, px, gx) => xx.setUint8(px, gx)],
      [Int16Array, (xx, px, gx) => xx.setInt16(px, gx, !0)],
      [Uint16Array, (xx, px, gx) => xx.setUint16(px, gx, !0)],
      [Int32Array, (xx, px, gx) => xx.setInt32(px, gx, !0)],
      [Uint32Array, (xx, px, gx) => xx.setUint32(px, gx, !0)],
      [Float32Array, (xx, px, gx) => xx.setFloat32(px, gx, !0)],
      [Float64Array, (xx, px, gx) => xx.setFloat64(px, gx, !0)]
    ]);
    class pZ {
      writeTypedArray(xx) {
        this._checkGrowBuffer(xx.byteLength);
        const px = xZ.get(xx.constructor);
        for (let gx = 0; gx < xx.length; gx++) px(this._dataView, this._byteOffset, xx[gx]), this._byteOffset += xx.BYTES_PER_ELEMENT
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
        const px = this.byteOffset + xx;
        if (px > this._data.byteLength) {
          const xx = new Uint8Array(2 * px);
          xx.set(this._data), this._data = xx, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function gZ(xx) {
      return xx % 4 === 0 ? 4 : xx % 2 === 0 ? 2 : 1
    }
    class ZZ {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(xx) {
        let px = 0;
        this._bufferViewToData.forEach((xx => {
          px += xx.byteLength
        }));
        const gx = new pZ(px),
          Zx = Array.from(this._bufferViewToData.keys()).sort(((xx, px) => gZ(px.byteLength) - gZ(xx.byteLength)));
        for (const Px of Zx) {
          Px.byteOffset = gx.byteOffset, xx.push(Px);
          const px = xx.length - 1,
            Zx = this.getPropertiesWithBufferView(Px);
          for (const xx of Zx) xx.bufferView = px;
          gx.writeTypedArray(this._bufferViewToData.get(Px)), this._bufferViewToData.delete(Px)
        }
        return gx.getOutputData()
      }
      createBufferView(xx, px) {
        const gx = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: xx.byteLength,
          byteStride: px
        };
        return this._bufferViewToData.set(gx, xx), gx
      }
      createAccessor(xx, px, gx, Zx, Px, Ux, bx) {
        this._verifyBufferView(xx);
        const Fx = {
          bufferView: void 0,
          componentType: gx,
          count: Zx,
          type: px,
          min: Ux?.min,
          max: Ux?.max,
          normalized: bx,
          byteOffset: Px
        };
        return this.setBufferView(Fx, xx), this._accessorToBufferView.set(Fx, xx), Fx
      }
      setBufferView(xx, px) {
        this._verifyBufferView(px);
        this.getPropertiesWithBufferView(px).push(xx)
      }
      removeBufferView(xx) {
        const px = this.getPropertiesWithBufferView(xx);
        for (const gx of px) void 0 !== gx.bufferView && delete gx.bufferView;
        this._bufferViewToData.delete(xx), this._bufferViewToProperties.delete(xx), this._accessorToBufferView.forEach(((px, gx) => {
          px === xx && (void 0 !== gx.byteOffset && delete gx.byteOffset, this._accessorToBufferView.delete(gx))
        }))
      }
      getBufferView(xx) {
        const px = this._accessorToBufferView.get(xx);
        return this._verifyBufferView(px), px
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
    var PZ = gx(44319);
    (0, PZ.e)();
    var UZ = gx(44555);
    (0, UZ.e)();
    var bZ = gx(44367),
      FZ = gx(45174);
    (0, FZ.g)();
    let fZ = (() => {
      var xx;
      let px, gx, Zx = [],
        Px = [],
        Ux = [],
        bx = [];
      return xx = class {
        get influence() {
          return this._influence
        }
        set influence(xx) {
          if (this._influence === xx) return;
          const px = this._influence;
          this._influence = xx, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === px || 0 === xx)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(xx) {
          this._animationPropertiesOverride = xx
        }
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = xx, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new pg.d, this._onDataLayoutChanged = new pg.d, this.id = (0, Lx.l)(this, Zx, void 0), this.morphTargetManager = ((0, Lx.l)(this, Px), (0, Lx.l)(this, Ux, null)), this._animationPropertiesOverride = ((0, Lx.l)(this, bx), null), this.id = xx, this.morphTargetManager = Fx, this._scene = gx || lx.b.LastCreatedScene, this.influence = px, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        izx(xx) {
          const px = this.hasPositions;
          this._positions = xx, px !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(xx) {
          const px = this.hasNormals;
          this._normals = xx, px !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(xx) {
          const px = this.hasTangents;
          this._tangents = xx, px !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(xx) {
          const px = this.hasUVs;
          this._uvs = xx, px !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(xx) {
          const px = this.hasUV2s;
          this._uv2s = xx, px !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(xx) {
          const px = this.hasColors;
          this._colors = xx, px !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const px = np.e.Clone((() => new xx(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return px._positions = this._positions, px._normals = this._normals, px._tangents = this._tangents, px._uvs = this._uvs, px._uv2s = this._uv2s, px._colors = this._colors, px
        }
        serialize() {
          const xx = {};
          return xx.name = this.name, xx.influence = this.influence, null != this.id && (xx.id = this.id), xx.uniqueId = this.uniqueId, xx.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (xx.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (xx.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (xx.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (xx.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (xx.colors = Array.prototype.slice.call(this.getColors())), np.e.AppendSerializedAnimations(this, xx), xx
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(px, gx) {
          let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Px = new xx(px.name, px.influence, gx, Zx);
          if (Px.izx(px.positions), null != px.id && (Px.id = px.id), px.normals && Px.setNormals(px.normals), px.tangents && Px.setTangents(px.tangents), px.uvs && Px.setUVs(px.uvs), px.uv2s && Px.setUV2s(px.uv2s), px.colors && Px.setColors(px.colors), px.animations) {
            for (let xx = 0; xx < px.animations.length; xx++) {
              const gx = px.animations[xx],
                Zx = (0, Vp.e)("BABYLON.Animation");
              Zx && Px.animations.push(Zx.Parse(gx))
            }
            px.autoAnimate && gx && gx.beginAnimation(Px, px.autoAnimateFrom, px.autoAnimateTo, px.autoAnimateLoop, px.autoAnimateSpeed || 1)
          }
          return Px
        }
        static FromMesh(px, gx, Zx) {
          gx || (gx = px.name);
          const Px = new xx(gx, Zx, px.pG(), px.morphTargetManager);
          return Px.izx(px.getVerticesData(tx.h.PositionKind)), px.isVerticesDataPresent(tx.h.NormalKind) && Px.setNormals(px.getVerticesData(tx.h.NormalKind)), px.isVerticesDataPresent(tx.h.TangentKind) && Px.setTangents(px.getVerticesData(tx.h.TangentKind)), px.isVerticesDataPresent(tx.h.UVKind) && Px.setUVs(px.getVerticesData(tx.h.UVKind)), px.isVerticesDataPresent(tx.h.UV2Kind) && Px.setUV2s(px.getVerticesData(tx.h.UV2Kind)), px.isVerticesDataPresent(tx.h.ColorKind) && Px.setColors(px.getVerticesData(tx.h.ColorKind)), Px
        }
      }, (() => {
        const Fx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Tx.L)()], gx = [(0, Tx.L)()], (0, Lx.h)(null, null, px, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, px) => {
              xx.id = px
            }
          },
          metadata: Fx
        }, Zx, Px), (0, Lx.h)(null, null, gx, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: xx => "morphTargetManager" in xx,
            get: xx => xx.morphTargetManager,
            set: (xx, px) => {
              xx.morphTargetManager = px
            }
          },
          metadata: Fx
        }, Ux, bx), Fx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Fx
        })
      })(), xx
    })();
    var zZ, kZ = gx(45247),
      sZ = gx(44362);
    ! function(xx) {
      xx[xx.INTANGENT = 0] = "INTANGENT", xx[xx.OUTTANGENT = 1] = "OUTTANGENT"
    }(zZ || (zZ = {}));
    class aZ {
      static _IsTransformable(xx) {
        return xx && (xx instanceof sx.d || xx instanceof PZ.b || xx instanceof sZ.c)
      }
      static _CreateNodeAnimation(xx, px, gx, Zx, Ux) {
        if (this._IsTransformable(xx)) {
          const bx = [],
            Fx = [],
            fx = px.getKeys(),
            zx = aZ._CalculateMinMaxKeyFrames(fx),
            kx = aZ._DeduceInterpolation(fx, gx, Zx),
            sx = kx.interpolationType,
            ax = kx.shouldBakeAnimation;
          if (ax ? aZ._CreateBakedAnimation(xx, px, gx, zx.min, zx.max, px.framePerSecond, Ux, bx, Fx, zx, Zx) : "LINEAR" === sx || "STEP" === sx ? aZ._CreateLinearOrStepAnimation(xx, px, gx, bx, Fx, Zx) : "CUBICSPLINE" === sx ? aZ._CreateCubicSplineAnimation(xx, px, gx, bx, Fx, Zx) : aZ._CreateBakedAnimation(xx, px, gx, zx.min, zx.max, px.framePerSecond, Ux, bx, Fx, zx, Zx), bx.length && Fx.length) {
            return {
              inputs: bx,
              outputs: Fx,
              samplerInterpolation: sx,
              inputsMin: ax ? zx.min : Px.Tools.FloatRound(zx.min / px.framePerSecond),
              inputsMax: ax ? zx.max : Px.Tools.FloatRound(zx.max / px.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(xx) {
        let px = null,
          gx = "VEC3",
          Zx = !1;
        const Ux = xx.targetProperty.split(".");
        switch (Ux[0]) {
          case "os":
            px = "scale";
            break;
          case "position":
            px = "translation";
            break;
          case "rotation":
            gx = "VEC4", px = "rotation";
            break;
          case "rotationQuaternion":
            gx = "VEC4", Zx = !0, px = "rotation";
            break;
          case "influence":
            gx = "SCALAR", px = "weights";
            break;
          default:
            Px.Tools.Error(`Unsupported animatable property ${Ux[0]}`)
        }
        return px ? {
          animationChannelTargetPath: px,
          dataAccessorType: gx,
          useQuaternion: Zx
        } : (Px.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        let sx;
        if (aZ._IsTransformable(xx) && xx.animations)
          for (const ax of xx.animations) {
            if (kx && !kx(ax)) continue;
            const Px = aZ._DeduceAnimationInfo(ax);
            Px && (sx = {
              name: ax.name,
              samplers: [],
              channels: []
            }, aZ._AddAnimation(`${ax.name}`, ax.hasRunningRuntimeAnimations ? px : sx, xx, ax, Px.dataAccessorType, Px.animationChannelTargetPath, Zx, Ux, bx, Fx, Px.useQuaternion, fx, zx), sx.samplers.length && sx.channels.length && gx.push(sx))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        let sx;
        if (xx instanceof kZ.d) {
          const Px = xx.morphTargetManager;
          if (Px)
            for (let ax = 0; ax < Px.numTargets; ++ax) {
              const wx = Px.getTarget(ax);
              for (const Nx of wx.animations) {
                if (kx && !kx(Nx)) continue;
                const wx = new FZ.c(`${Nx.name}`, "influence", Nx.framePerSecond, Nx.dataType, Nx.lP, Nx.enableBlending),
                  lx = [],
                  Ix = Nx.getKeys();
                for (let xx = 0; xx < Ix.length; ++xx) {
                  const px = Ix[xx];
                  for (let xx = 0; xx < Px.numTargets; ++xx) xx == ax ? lx.push(px) : lx.push({
                    frame: px.frame,
                    value: 0
                  })
                }
                wx.setKeys(lx, !0);
                const cx = aZ._DeduceAnimationInfo(wx);
                cx && (sx = {
                  name: wx.name,
                  samplers: [],
                  channels: []
                }, aZ._AddAnimation(Nx.name, Nx.hasRunningRuntimeAnimations ? px : sx, xx, wx, cx.dataAccessorType, cx.animationChannelTargetPath, Zx, Ux, bx, Fx, cx.useQuaternion, fx, zx, Px.numTargets), sx.samplers.length && sx.channels.length && gx.push(sx))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        let kx;
        if (xx.animationGroups) {
          const sx = xx.animationGroups;
          for (const ax of sx) {
            const sx = new Map,
              wx = new Map,
              Nx = new Set,
              lx = ax.to - ax.from;
            kx = {
              name: ax.name,
              channels: [],
              samplers: []
            };
            for (let px = 0; px < ax.targetedAnimations.length; ++px) {
              const zx = ax.targetedAnimations[px],
                lx = zx.target,
                Ix = zx.animation;
              if (fx && !fx(Ix)) continue;
              const cx = Fx.has(lx);
              if (this._IsTransformable(lx) || 1 === lx.length && this._IsTransformable(lx[0])) {
                const xx = aZ._DeduceAnimationInfo(zx.animation);
                if (xx) {
                  const px = this._IsTransformable(lx) ? lx : this._IsTransformable(lx[0]) ? lx[0] : null;
                  px && aZ._AddAnimation(`${Ix.name}`, kx, px, Ix, xx.dataAccessorType, xx.animationChannelTargetPath, gx, Zx, Px, Ux, xx.useQuaternion, bx, cx)
                }
              } else if (lx instanceof fZ || 1 === lx.length && lx[0] instanceof fZ) {
                if (aZ._DeduceAnimationInfo(zx.animation)) {
                  const px = lx instanceof fZ ? lx : lx[0];
                  if (px) {
                    const gx = xx.morphTargetManagers.find((xx => {
                      for (let gx = 0; gx < xx.numTargets; ++gx)
                        if (xx.getTarget(gx) === px) return !0;
                      return !1
                    }));
                    if (gx) {
                      const Zx = xx.meshes.find((xx => xx.morphTargetManager === gx));
                      Zx && (sx.has(Zx) || sx.set(Zx, new Map), sx.get(Zx)?.set(px, Ix), Nx.add(Zx), wx.set(Zx, Ix))
                    }
                  }
                }
              }
            }
            Nx.forEach((xx => {
              const px = xx.morphTargetManager;
              let Fx = null;
              const fx = [],
                zx = wx.get(xx).getKeys(),
                Nx = zx.length;
              for (let gx = 0; gx < Nx; ++gx)
                for (let Zx = 0; Zx < px.numTargets; ++Zx) {
                  const Px = px.getTarget(Zx),
                    Ux = sx.get(xx);
                  if (Ux) {
                    const px = Ux.get(Px);
                    px ? (Fx || (Fx = new FZ.c(`${ax.name}_${xx.name}_MorphWeightAnimation`, "influence", px.framePerSecond, FZ.c.ANIMATIONTYPE_FLOAT, px.lP, px.enableBlending)), fx.push(px.getKeys()[gx])) : fx.push({
                      frame: ax.from + lx / Nx * gx,
                      value: Px.influence,
                      inTangent: zx[0].inTangent ? 0 : void 0,
                      outTangent: zx[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Fx.setKeys(fx, !0);
              const Ix = aZ._DeduceAnimationInfo(Fx);
              Ix && aZ._AddAnimation(`${ax.name}_${xx.name}_MorphWeightAnimation`, kx, xx, Fx, Ix.dataAccessorType, Ix.animationChannelTargetPath, gx, Zx, Px, Ux, Ix.useQuaternion, bx, !1, px?.numTargets)
            })), kx.channels.length && kx.samplers.length && (zx?.set(ax, px.length), px.push(kx))
          }
        }
      }
      static _AddAnimation(xx, px, gx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx) {
        const lx = aZ._CreateNodeAnimation(gx, Px, bx, sx, ax);
        let Ix, cx, vx, dx, Yx, qx;
        if (lx) {
          if (Nx) {
            let xx, px = 0;
            const gx = [];
            for (; lx.inputs.length > 0;) xx = lx.inputs.shift(), px % Nx == 0 && gx.push(xx), px++;
            lx.inputs = gx
          }
          const xx = Fx.get(gx),
            Px = new Float32Array(lx.inputs);
          Ix = fx.createBufferView(Px), cx = fx.createAccessor(Ix, "SCALAR", 5126, lx.inputs.length, void 0, {
            min: [lx.inputsMin],
            max: [lx.inputsMax]
          }), kx.push(cx), vx = kx.length - 1;
          const zx = new Zx.Quaternion,
            sx = new Zx.rN,
            ax = new Zx.rN,
            hx = gx instanceof PZ.b,
            nx = Mg(Ux),
            ox = new Float32Array(lx.outputs.length * nx);
          lx.outputs.forEach((function(xx, px) {
            let gx = xx;
            switch (bx) {
              case "translation":
                wx && (Zx.rN.FromArrayToRef(xx, 0, ax), ug(ax), ax.toArray(gx));
                break;
              case "rotation":
                4 === xx.length ? Zx.Quaternion.FromArrayToRef(xx, 0, zx) : (gx = new Array(4), Zx.rN.FromArrayToRef(xx, 0, sx), Zx.Quaternion.FromEulerVectorToRef(sx, zx)), wx && (ig(zx), hx && rg(zx)), zx.toArray(gx)
            }
            ox.set(gx, px * nx)
          })), Ix = fx.createBufferView(ox), cx = fx.createAccessor(Ix, Ux, 5126, lx.outputs.length), kx.push(cx), dx = kx.length - 1, Yx = {
            interpolation: lx.samplerInterpolation,
            input: vx,
            output: dx
          }, px.samplers.push(Yx), qx = {
            sampler: px.samplers.length - 1,
            target: {
              node: xx,
              path: bx
            }
          }, px.channels.push(qx)
        }
      }
      static _CreateBakedAnimation(xx, px, gx, Ux, bx, Fx, fx, zx, kx, sx, ax) {
        let wx;
        const Nx = Zx.Quaternion.Identity();
        let lx, Ix, cx, vx, dx, Yx = null,
          qx = null;
        sx.min = Px.Tools.FloatRound(Ux / Fx);
        const hx = px.getKeys();
        for (let Zx = 0, nx = hx.length; Zx < nx; ++Zx) {
          if (Ix = hx[Zx], Zx + 1 < nx)
            if (cx = hx[Zx + 1], Ix.value.equals && Ix.value.equals(cx.value) || Ix.value === cx.value) {
              if (0 !== Zx) continue;
              dx = Ix.frame
            } else dx = cx.frame;
          else {
            if (vx = hx[Zx - 1], Ix.value.equals && Ix.value.equals(vx.value) || Ix.value === vx.value) continue;
            dx = bx
          }
          if (dx)
            for (let Zx = Ix.frame; Zx <= dx; Zx += fx) {
              if (lx = Px.Tools.FloatRound(Zx / Fx), lx === Yx) continue;
              Yx = lx, qx = lx;
              const Ux = {
                key: 0,
                repeatCount: 0,
                lP: px.lP
              };
              wx = px._interpolate(Zx, Ux), aZ._SetInterpolatedValue(xx, wx, lx, px, gx, Nx, zx, kx, ax)
            }
        }
        qx && (sx.max = qx)
      }
      static _ConvertFactorToVector3OrQuaternion(xx, px, gx, Ux, bx) {
        const Fx = aZ._GetBasePositionRotationOrScale(px, Ux, bx),
          fx = gx.targetProperty.split("."),
          zx = fx ? fx[1] : "",
          kx = bx ? Zx.Quaternion.FromArray(Fx).normalize() : Zx.rN.FromArray(Fx);
        switch (zx) {
          case "x":
          case "y":
          case "z":
            kx[zx] = xx;
            break;
          case "w":
            kx.w = xx;
            break;
          default:
            Px.Tools.Error(`glTFAnimation: Unsupported component name "${zx}"!`)
        }
        return kx
      }
      static _SetInterpolatedValue(xx, px, gx, Px, Ux, bx, Fx, fx, zx) {
        let kx;
        Fx.push(gx), "weights" !== Ux ? (Px.dataType === FZ.c.ANIMATIONTYPE_FLOAT && (px = this._ConvertFactorToVector3OrQuaternion(px, xx, Px, Ux, zx)), "rotation" === Ux ? (zx ? bx = px : (kx = px, Zx.Quaternion.RotationYawPitchRollToRef(kx.y, kx.x, kx.z, bx)), fx.push(bx.dbx())) : (kx = px, fx.push(kx.dbx()))) : fx.push([px])
      }
      static _CreateLinearOrStepAnimation(xx, px, gx, Zx, Px, Ux) {
        for (const bx of px.getKeys()) Zx.push(bx.frame / px.framePerSecond), aZ._AddKeyframeValue(bx, px, Px, gx, xx, Ux)
      }
      static _CreateCubicSplineAnimation(xx, px, gx, Zx, Px, Ux) {
        px.getKeys().forEach((function(bx) {
          Zx.push(bx.frame / px.framePerSecond), aZ._AddSplineTangent(zZ.INTANGENT, Px, gx, "CUBICSPLINE", bx, Ux), aZ._AddKeyframeValue(bx, px, Px, gx, xx, Ux), aZ._AddSplineTangent(zZ.OUTTANGENT, Px, gx, "CUBICSPLINE", bx, Ux)
        }))
      }
      static _GetBasePositionRotationOrScale(xx, px, gx) {
        let Px;
        if ("rotation" === px)
          if (gx) {
            Px = (xx.rotationQuaternion ?? Zx.Quaternion.Identity()).dbx()
          } else {
            Px = (xx.rotation ?? Zx.rN.Zero()).dbx()
          }
        else if ("translation" === px) {
          Px = (xx.position ?? Zx.rN.Zero()).dbx()
        } else {
          Px = (xx.os ?? Zx.rN.One()).dbx()
        }
        return Px
      }
      static _AddKeyframeValue(xx, px, gx, Ux, bx, Fx) {
        let fx;
        const zx = px.dataType;
        if (zx === FZ.c.ANIMATIONTYPE_VECTOR3) {
          let px = xx.value.dbx();
          if ("rotation" === Ux) {
            const xx = Zx.rN.FromArray(px);
            px = Zx.Quaternion.RotationYawPitchRoll(xx.y, xx.x, xx.z).dbx()
          }
          gx.push(px)
        } else if (zx === FZ.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Ux) gx.push([xx.value]);
          else if (fx = this._ConvertFactorToVector3OrQuaternion(xx.value, bx, px, Ux, Fx), fx) {
            if ("rotation" === Ux) {
              const xx = Fx ? fx : Zx.Quaternion.RotationYawPitchRoll(fx.y, fx.x, fx.z).normalize();
              gx.push(xx.dbx())
            }
            gx.push(fx.dbx())
          }
        } else zx === FZ.c.ANIMATIONTYPE_QUATERNION ? gx.push(xx.value.normalize().dbx()) : Px.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(xx, px, gx) {
        let Zx, Px, Ux = !1;
        if ("rotation" === px && !gx) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let bx = 0, Fx = xx.length; bx < Fx; ++bx)
          if (Px = xx[bx], Px.inTangent || Px.outTangent)
            if (Zx) {
              if ("CUBICSPLINE" !== Zx) {
                Zx = "LINEAR", Ux = !0;
                break
              }
            } else Zx = "CUBICSPLINE";
        else if (Zx) {
          if ("CUBICSPLINE" === Zx || Px.interpolation && 1 === Px.interpolation && "STEP" !== Zx) {
            Zx = "LINEAR", Ux = !0;
            break
          }
        } else Zx = Px.interpolation && 1 === Px.interpolation ? "STEP" : "LINEAR";
        return Zx || (Zx = "LINEAR"), {
          interpolationType: Zx,
          shouldBakeAnimation: Ux
        }
      }
      static _AddSplineTangent(xx, px, gx, Px, Ux, bx) {
        let Fx;
        const fx = xx === zZ.INTANGENT ? Ux.inTangent : Ux.outTangent;
        if ("CUBICSPLINE" === Px) {
          if ("rotation" === gx)
            if (fx)
              if (bx) Fx = fx.dbx();
              else {
                const xx = fx;
                Fx = Zx.Quaternion.RotationYawPitchRoll(xx.y, xx.x, xx.z).dbx()
              }
          else Fx = [0, 0, 0, 0];
          else Fx = "weights" === gx ? fx ? [fx] : [0] : fx ? fx.dbx() : [0, 0, 0];
          px.push(Fx)
        }
      }
      static _CalculateMinMaxKeyFrames(xx) {
        let px = 1 / 0,
          gx = -1 / 0;
        return xx.forEach((function(xx) {
          px = Math.min(px, xx.frame), gx = Math.max(gx, xx.frame)
        })), {
          min: px,
          max: gx
        }
      }
    }

    function wZ(xx, px, gx, Ux, bx, Fx) {
      const fx = {
          attributes: {},
          influence: xx.influence,
          name: xx.name
        },
        zx = px.geometry;
      if (!zx) return Px.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), fx;
      const sx = Fx ? -1 : 1,
        ax = Zx.rN.Zero();
      let wx, Nx;
      if (xx.hasPositions) {
        const Ux = xx.getPositions(),
          Fx = zx.getVerticesData(kx.g.PositionKind);
        if (Fx) {
          const xx = new Float32Array(Fx.length),
            px = [1 / 0, 1 / 0, 1 / 0],
            Px = [-1 / 0, -1 / 0, -1 / 0];
          Nx = Fx.length / 3, wx = 0;
          for (let gx = wx; gx < Nx; ++gx) {
            const bx = Zx.rN.FromArray(Fx, 3 * gx);
            Zx.rN.FromArray(Ux, 3 * gx).subtractToRef(bx, ax), ax.x *= sx, px[0] = Math.min(px[0], ax.x), Px[0] = Math.max(Px[0], ax.x), px[1] = Math.min(px[1], ax.y), Px[1] = Math.max(Px[1], ax.y), px[2] = Math.min(px[2], ax.z), Px[2] = Math.max(Px[2], ax.z), xx[3 * gx] = ax.x, xx[3 * gx + 1] = ax.y, xx[3 * gx + 2] = ax.z
          }
          const zx = gx.createBufferView(xx, 12),
            kx = gx.createAccessor(zx, "VEC3", 5126, Ux.length / 3, 0, {
              min: px,
              max: Px
            });
          bx.push(kx), fx.attributes.POSITION = bx.length - 1
        } else Px.Tools.Warn(`Morph target positions for mesh ${px.name} were not exported. Mesh does not have position vertex data`)
      }
      if (xx.hasNormals) {
        const Ux = xx.getNormals(),
          Fx = zx.getVerticesData(kx.g.NormalKind);
        if (Fx) {
          const xx = new Float32Array(Fx.length);
          Nx = Fx.length / 3, wx = 0;
          for (let gx = wx; gx < Nx; ++gx) {
            const px = Zx.rN.FromArray(Fx, 3 * gx).normalize();
            Zx.rN.FromArray(Ux, 3 * gx).normalize().subtractToRef(px, ax), xx[3 * gx] = ax.x * sx, xx[3 * gx + 1] = ax.y, xx[3 * gx + 2] = ax.z
          }
          const px = gx.createBufferView(xx, 12),
            Px = gx.createAccessor(px, "VEC3", 5126, Ux.length / 3, 0);
          bx.push(Px), fx.attributes.NORMAL = bx.length - 1
        } else Px.Tools.Warn(`Morph target normals for mesh ${px.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (xx.hasTangents) {
        const Ux = xx.getTangents(),
          Fx = zx.getVerticesData(kx.g.TangentKind);
        if (Fx) {
          Nx = Fx.length / 4;
          const xx = new Float32Array(3 * Nx);
          wx = 0;
          for (let gx = wx; gx < Nx; ++gx) {
            const px = Zx.rN.FromArray(Fx, 4 * gx);
            Sg(px);
            const Px = Zx.rN.FromArray(Ux, 3 * gx);
            Sg(Px), Px.subtractToRef(px, ax), xx[3 * gx] = ax.x * sx, xx[3 * gx + 1] = ax.y, xx[3 * gx + 2] = ax.z
          }
          const px = gx.createBufferView(xx, 12),
            Px = gx.createAccessor(px, "VEC3", 5126, Nx, 0);
          bx.push(Px), fx.attributes.TANGENT = bx.length - 1
        } else Px.Tools.Warn(`Morph target tangents for mesh ${px.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (xx.hasColors) {
        const Ux = xx.getColors(),
          Fx = zx.getVerticesData(kx.g.ColorKind),
          sx = zx.getVertexBuffer(kx.g.ColorKind);
        if (Fx && sx) {
          const xx = sx.getSize();
          Nx = Fx.length / xx;
          const px = new Float32Array(Nx * xx);
          wx = 0;
          for (let gx = wx; gx < Nx; ++gx)
            if (3 === xx) {
              const Px = Zx.rN.FromArray(Fx, gx * xx);
              Zx.rN.FromArray(Ux, gx * xx).subtractToRef(Px, ax), px[3 * gx] = ax.x, px[3 * gx + 1] = ax.y, px[3 * gx + 2] = ax.z
            } else if (4 === xx) {
            const Px = new Zx.Vector4,
              bx = Zx.Vector4.FromArray(Fx, gx * xx);
            Zx.Vector4.FromArray(Ux, gx * xx).subtractToRef(bx, Px), px[4 * gx] = Px.x, px[4 * gx + 1] = Px.y, px[4 * gx + 2] = Px.z, px[4 * gx + 3] = Px.w
          } else Px.Tools.Warn(`Unsupported number of components for color attribute: ${xx}`);
          const zx = gx.createBufferView(px, 4 * xx),
            kx = gx.createAccessor(zx, 3 === xx ? "VEC3" : "VEC4", 5126, Nx, 0);
          bx.push(kx), fx.attributes.COLOR_0 = bx.length - 1
        } else Px.Tools.Warn(`Morph target colors for mesh ${px.name} were not exported. Mesh does not have colors vertex data`)
      }
      return fx
    }
    var NZ = gx(57008);
    class lZ {}
    lZ.DEFAULT_COLOR = ux.b.White(), lZ.DEFAULT_WIDTH_ATTENUATED = 1, lZ.DEFAULT_WIDTH = .1;
    var IZ = gx(45170);
    class cZ {
      constructor(xx) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = xx
      }
      moveTo(xx, px) {
        this._currentPath = new IZ.h(xx, px), this._tempPaths.push(this._currentPath)
      }
      lineTo(xx, px) {
        this._currentPath.addLineTo(xx, px)
      }
      quadraticCurveTo(xx, px, gx, Zx) {
        this._currentPath.addQuadraticCurveTo(xx, px, gx, Zx, this._resolution)
      }
      bezierCurveTo(xx, px, gx, Zx, Px, Ux) {
        this._currentPath.addBezierCurveTo(xx, px, gx, Zx, Px, Ux, this._resolution)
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

    function vZ(xx, px, gx, Zx, Px, Ux) {
      const bx = Ux.glyphs[xx] || Ux.glyphs["?"];
      if (!bx) return null;
      const Fx = new cZ(Px);
      if (bx.o) {
        const xx = bx.o.split(" ");
        for (let Px = 0, Ux = xx.length; Px < Ux;) {
          switch (xx[Px++]) {
            case "m": {
              const Ux = parseInt(xx[Px++]) * px + gx,
                bx = parseInt(xx[Px++]) * px + Zx;
              Fx.moveTo(Ux, bx);
              break
            }
            case "l": {
              const Ux = parseInt(xx[Px++]) * px + gx,
                bx = parseInt(xx[Px++]) * px + Zx;
              Fx.lineTo(Ux, bx);
              break
            }
            case "q": {
              const Ux = parseInt(xx[Px++]) * px + gx,
                bx = parseInt(xx[Px++]) * px + Zx,
                fx = parseInt(xx[Px++]) * px + gx,
                zx = parseInt(xx[Px++]) * px + Zx;
              Fx.quadraticCurveTo(fx, zx, Ux, bx);
              break
            }
            case "b": {
              const Ux = parseInt(xx[Px++]) * px + gx,
                bx = parseInt(xx[Px++]) * px + Zx,
                fx = parseInt(xx[Px++]) * px + gx,
                zx = parseInt(xx[Px++]) * px + Zx,
                kx = parseInt(xx[Px++]) * px + gx,
                sx = parseInt(xx[Px++]) * px + Zx;
              Fx.bezierCurveTo(fx, zx, kx, sx, Ux, bx);
              break
            }
          }
        }
      }
      return Fx.extractHoles(), {
        offsetX: bx.ha * px,
        shapePath: Fx
      }
    }

    function dZ(xx, px, gx, Zx) {
      const Px = Array.from(xx),
        Ux = px / Zx.resolution,
        bx = (Zx.boundingBox.yMax - Zx.boundingBox.yMin + Zx.underlineThickness) * Ux,
        Fx = [];
      let fx = 0,
        zx = 0;
      for (let kx = 0; kx < Px.length; kx++) {
        const xx = Px[kx];
        if ("\n" === xx) fx = 0, zx -= bx;
        else {
          const px = vZ(xx, Ux, fx, zx, gx, Zx);
          px && (fx += px.offsetX, Fx.push(px.shapePath))
        }
      }
      return Fx
    }
    class YZ {
      static ConvertPoints(xx, px) {
        if (xx.length && Array.isArray(xx) && "number" === typeof xx[0]) return [xx];
        if (xx.length && Array.isArray(xx[0]) && "number" === typeof xx[0][0]) return xx;
        if (xx.length && !Array.isArray(xx[0]) && xx[0] instanceof Wx.o) {
          const px = [];
          for (let gx = 0; gx < xx.length; gx++) {
            const Zx = xx[gx];
            px.push(Zx.x, Zx.y, Zx.z)
          }
          return [px]
        }
        if (xx.length > 0 && Array.isArray(xx[0]) && xx[0].length > 0 && xx[0][0] instanceof Wx.o) {
          const px = [],
            gx = xx;
          for (const xx of gx) px.push(xx.flatMap((xx => [xx.x, xx.y, xx.z])));
          return px
        }
        if (xx instanceof Float32Array) {
          if (px?.floatArrayStride) {
            const gx = [],
              Zx = 3 * px.floatArrayStride;
            for (let px = 0; px < xx.length; px += Zx) {
              const Px = new Array(Zx);
              for (let gx = 0; gx < Zx; gx++) Px[gx] = xx[px + gx];
              gx.push(Px)
            }
            return gx
          }
          return [Array.from(xx)]
        }
        if (xx.length && xx[0] instanceof Float32Array) {
          const px = [];
          for (const gx of xx) px.push(Array.from(gx));
          return px
        }
        return []
      }
      static OmitZeroLengthPredicate(xx, px, gx) {
        const Zx = [];
        return px.subtract(xx).lengthSquared() > 0 && Zx.push([xx, px]), gx.subtract(px).lengthSquared() > 0 && Zx.push([px, gx]), xx.subtract(gx).lengthSquared() > 0 && Zx.push([gx, xx]), 0 === Zx.length ? null : Zx
      }
      static OmitDuplicatesPredicate(xx, px, gx, Zx) {
        const Px = [];
        return YZ._SearchInPoints(xx, px, Zx) || Px.push([xx, px]), YZ._SearchInPoints(px, gx, Zx) || Px.push([px, gx]), YZ._SearchInPoints(gx, xx, Zx) || Px.push([gx, xx]), 0 === Px.length ? null : Px
      }
      static _SearchInPoints(xx, px, gx) {
        for (const Zx of gx)
          for (let gx = 0; gx < Zx.length; gx++)
            if (Zx[gx]?.equals(xx) && (Zx[gx + 1]?.equals(px) || Zx[gx - 1]?.equals(px))) return !0;
        return !1
      }
      static MeshesToLines(xx, px) {
        const gx = [];
        for (let Zx = 0; Zx < xx.length; Zx++) {
          const Px = xx[Zx],
            Ux = Px.getVerticesData(tx.h.PositionKind),
            bx = Px.qbx();
          if (Ux && bx)
            for (let xx = 0, Fx = 0; xx < bx.length; xx++) {
              const fx = 3 * bx[Fx++],
                zx = 3 * bx[Fx++],
                kx = 3 * bx[Fx++],
                sx = new Wx.o(Ux[fx], Ux[fx + 1], Ux[fx + 2]),
                ax = new Wx.o(Ux[zx], Ux[zx + 1], Ux[zx + 2]),
                wx = new Wx.o(Ux[kx], Ux[kx + 1], Ux[kx + 2]);
              if (px) {
                const Fx = px(sx, ax, wx, gx, xx, fx, Px, Zx, Ux, bx);
                if (Fx)
                  for (const xx of Fx) gx.push(xx)
              } else gx.push([sx, ax], [ax, wx], [wx, sx])
            }
        }
        return gx
      }
      static ToVector3Array(xx) {
        if (Array.isArray(xx[0])) {
          const px = [],
            gx = xx;
          for (const xx of gx) {
            const gx = [];
            for (let px = 0; px < xx.length; px += 3) gx.push(new Wx.o(xx[px], xx[px + 1], xx[px + 2]));
            px.push(gx)
          }
          return px
        }
        const px = xx,
          gx = [];
        for (let Zx = 0; Zx < px.length; Zx += 3) gx.push(new Wx.o(px[Zx], px[Zx + 1], px[Zx + 2]));
        return gx
      }
      static ToNumberArray(xx) {
        return xx.flatMap((xx => [xx.x, xx.y, xx.z]))
      }
      static GetPointsCountInfo(xx) {
        const px = new Array(xx.length);
        let gx = 0;
        for (let Zx = xx.length; Zx--;) px[Zx] = xx[Zx].length / 3, gx += px[Zx];
        return {
          total: gx,
          counts: px
        }
      }
      static GetLineLength(xx) {
        if (0 === xx.length) return 0;
        let px;
        px = "number" === typeof xx[0] ? YZ.ToVector3Array(xx) : xx;
        const gx = Wx.i.rN[0];
        let Zx = 0;
        for (let Px = 0; Px < px.length - 1; Px++) {
          const xx = px[Px];
          Zx += px[Px + 1].subtractToRef(xx, gx).length()
        }
        return Zx
      }
      static GetLineLengthArray(xx, px) {
        const gx = px ? new Float32Array(px, 0, xx.length / 3) : new Float32Array(xx.length / 3);
        let Zx = 0;
        for (let Px = 0, Ux = xx.length / 3 - 1; Px < Ux; Px++) {
          let px = xx[3 * Px + 0],
            Ux = xx[3 * Px + 1],
            bx = xx[3 * Px + 2];
          px -= xx[3 * Px + 3], Ux -= xx[3 * Px + 4], bx -= xx[3 * Px + 5];
          Zx += Math.sqrt(px * px + Ux * Ux + bx * bx), gx[Px + 1] = Zx
        }
        return gx
      }
      static SegmentizeSegmentByCount(xx, px, gx) {
        const Zx = [],
          Px = px.subtract(xx),
          Ux = Wx.i.rN[0];
        Ux.dgx(gx);
        const bx = Wx.i.rN[1];
        Px.divideToRef(Ux, bx);
        let Fx = xx.clone();
        Zx.push(Fx);
        for (let fx = 0; fx < gx; fx++) Fx = Fx.clone(), Zx.push(Fx.addInPlace(bx));
        return Zx
      }
      static SegmentizeLineBySegmentLength(xx, px) {
        const gx = xx[0] instanceof Wx.o ? YZ.GetLineSegments(xx) : "number" === typeof xx[0] ? YZ.GetLineSegments(YZ.ToVector3Array(xx)) : xx,
          Zx = [];
        for (const Px of gx)
          if (Px.length > px) {
            const xx = YZ.SegmentizeSegmentByCount(Px.point1, Px.point2, Math.ceil(Px.length / px));
            for (const px of xx) Zx.push(px)
          } else Zx.push(Px.point1), Zx.push(Px.point2);
        return Zx
      }
      static SegmentizeLineBySegmentCount(xx, px) {
        const gx = "number" === typeof xx[0] ? YZ.ToVector3Array(xx) : xx,
          Zx = YZ.GetLineLength(gx) / px;
        return YZ.SegmentizeLineBySegmentLength(gx, Zx)
      }
      static GetLineSegments(xx) {
        const px = [];
        for (let gx = 0; gx < xx.length - 1; gx++) {
          const Zx = xx[gx],
            Px = xx[gx + 1],
            Ux = Px.subtract(Zx).length();
          px.push({
            point1: Zx,
            point2: Px,
            length: Ux
          })
        }
        return px
      }
      static GetMinMaxSegmentLength(xx) {
        const px = YZ.GetLineSegments(xx).sort((xx => xx.length));
        return {
          min: px[0].length,
          max: px[px.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Px = px * gx;
        let Ux = 0,
          bx = 0;
        const Fx = xx.length;
        for (let zx = 0; zx < Fx; zx++) {
          if (Px <= Ux + xx[zx].length) {
            bx = zx;
            break
          }
          Ux += xx[zx].length
        }
        const fx = (Px - Ux) / xx[bx].length;
        return xx[bx].point2.subtractToRef(xx[bx].point1, Wx.i.rN[0]), Wx.i.rN[0].scaleToRef(fx, Wx.i.rN[1]), Zx || Wx.i.rN[1].addInPlace(xx[bx].point1), Wx.i.rN[1].clone()
      }
      static GetCircleLinePoints(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / px;
        const Ux = [];
        for (let bx = 0; bx <= px; bx++) Ux.push(new Wx.o(Math.cos(bx * Px) * xx, Math.sin(bx * Px) * Zx, gx));
        return Ux
      }
      static GetBezierLinePoints(xx, px, gx, Zx) {
        return IZ.g.CreateQuadraticBezier(xx, px, gx, Zx).getPoints().flatMap((xx => [xx.x, xx.y, xx.z]))
      }
      static GetArrowCap(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [xx.clone(), xx.add(px.multiplyByFloats(gx, gx, gx))],
          widths: [Zx, Px, Ux, bx]
        }
      }
      static GetPointsFromText(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const bx = [],
          Fx = dZ(xx, px, gx, Zx);
        for (const fx of Fx) {
          for (const xx of fx.paths) {
            const px = [],
              gx = xx.getPoints();
            for (const xx of gx) px.push(xx.x, xx.y, Px);
            bx.push(px)
          }
          if (Ux)
            for (const xx of fx.holes) {
              const px = [],
                gx = xx.getPoints();
              for (const xx of gx) px.push(xx.x, xx.y, Px);
              bx.push(px)
            }
        }
        return bx
      }
      static Color3toRGBAUint8(xx) {
        const px = new Uint8Array(4 * xx.length);
        for (let gx = 0, Zx = 0; gx < xx.length; gx++) px[Zx++] = 255 * xx[gx].r, px[Zx++] = 255 * xx[gx].g, px[Zx++] = 255 * xx[gx].b, px[Zx++] = 255;
        return px
      }
      static CreateColorsTexture(xx, px, gx, Zx) {
        const Px = Zx.uN().getCaps().maxTextureSize ?? 1,
          Ux = px.length > Px ? Px : px.length,
          bx = Math.ceil(px.length / Px);
        bx > 1 && (px = [...px, ...Array(Ux * bx - px.length).fill(px[0])]);
        const Fx = YZ.Color3toRGBAUint8(px),
          fx = new hx.e(Fx, Ux, bx, sg.d.TEXTUREFORMAT_RGBA, Zx, !1, !0, gx);
        return fx.name = xx, fx
      }
      static PrepareEmptyColorsTexture(xx) {
        if (!lZ.EmptyColorsTexture) {
          const px = new Uint8Array(4);
          lZ.EmptyColorsTexture = new hx.e(px, 1, 1, sg.d.TEXTUREFORMAT_RGBA, xx, !1, !1, hx.e.NEAREST_NEAREST), lZ.EmptyColorsTexture.name = "grlEmptyColorsTexture", lZ.EmptyColorsTexture.sG.addOnce((() => {
            lZ.EmptyColorsTexture = null
          }))
        }
        return lZ.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        lZ.EmptyColorsTexture?.dispose(), lZ.EmptyColorsTexture = null
      }
      static BooleanToNumber(xx) {
        return xx ? 1 : 0
      }
    }
    class qZ extends Ox.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class hZ extends Vx.d {
      isCompatible(xx) {
        return !0
      }
      constructor(xx, px, gx) {
        gx = gx || {
          color: lZ.DEFAULT_COLOR
        };
        const Zx = new qZ;
        Zx.GREASED_LINE_HAS_COLOR = !!gx.color && !gx.useColors, Zx.GREASED_LINE_SIZE_ATTENUATION = gx.sizeAttenuation ?? !1, Zx.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === gx.colorDistributionType, Zx.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (px ?? xx.pG()).useRightHandedSystem, Zx.GREASED_LINE_CAMERA_FACING = gx.cameraFacing ?? !0, super(xx, hZ.GREASED_LINE_MATERIAL_NAME, 200, Zx, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = gx?.forceGLSL || hZ.ForceGLSL, this._scene = px ?? xx.pG(), this._engine = this._scene.uN(), this._cameraFacing = gx.cameraFacing ?? !0, this.visibility = gx.visibility ?? 1, this.useDash = gx.useDash ?? !1, this.dashRatio = gx.dashRatio ?? .5, this.dashOffset = gx.dashOffset ?? 0, this.width = gx.width ? gx.width : gx.sizeAttenuation ? lZ.DEFAULT_WIDTH_ATTENUATED : lZ.DEFAULT_WIDTH, this._sizeAttenuation = gx.sizeAttenuation ?? !1, this.colorMode = gx.colorMode ?? 0, this._color = gx.color ?? null, this.useColors = gx.useColors ?? !1, this._colorsDistributionType = gx.colorDistributionType ?? 0, this.colorsSampling = gx.colorsSampling ?? hx.e.NEAREST_NEAREST, this._colors = gx.colors ?? null, this.dashCount = gx.dashCount ?? 1, this.resolution = gx.resolution ?? new Wx.m(this._engine.getRenderWidth(), this._engine.getRenderHeight()), gx.colorsTexture ? this.colorsTexture = gx.colorsTexture : this._colors ? this.colorsTexture = YZ.CreateColorsTexture(`${xx.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? lZ.DEFAULT_COLOR, YZ.PrepareEmptyColorsTexture(this._scene)), this._engine.sG.add((() => {
          YZ.DisposeEmptyColorsTexture()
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
        const px = [{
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
        return this._cameraFacing && px.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === xx && px.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: px,
          vertex: this._cameraFacing && this._isGLSL(xx) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(xx) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(xx) {
        if (this._cameraFacing) {
          xx.Dgx("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || xx.Dgx("viewProjection", this._scene.getTransformMatrix());
          const px = Wx.i.Vector4[0];
          px.x = this._aspect, px.y = this._resolution.x, px.z = this._resolution.y, px.w = this.width, xx.updateVector4("grl_aspect_resolution_lineWidth", px)
        }
        const px = Wx.i.Vector4[0];
        px.x = YZ.BooleanToNumber(this.useDash), px.y = this._dashArray, px.z = this.dashOffset, px.w = this.dashRatio, xx.updateVector4("grl_dashOptions", px);
        const gx = Wx.i.Vector4[1];
        gx.x = this.colorMode, gx.y = this.visibility, gx.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, gx.w = YZ.BooleanToNumber(this.useColors), xx.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", gx), this._color && xx.updateColor3("grl_singleColor", this._color);
        const Zx = this.colorsTexture ?? lZ.EmptyColorsTexture;
        xx.setTexture("grl_colors", Zx), xx.updateFloat2("grl_textureSize", Zx?.getSize().width ?? 1, Zx?.getSize().height ?? 1)
      }
      prepareDefines(xx, px, gx) {
        xx.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, xx.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, xx.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, xx.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = px.useRightHandedSystem, xx.GREASED_LINE_CAMERA_FACING = this._cameraFacing, xx.GREASED_LINE_USE_OFFSETS = !!gx.offsets
      }
      getClassName() {
        return hZ.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(px) ? function(xx, px) {
          if ("vertex" === xx) {
            const xx = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return px && (xx["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), xx
          }
          return "fragment" === xx ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(xx, this._cameraFacing) : function(xx, px) {
          if ("vertex" === xx) {
            const xx = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return px && (xx["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), xx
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this._colors?.length ?? 0;
        if (this._colors = xx, null !== xx && 0 !== xx.length) {
          if (!px || gx)
            if (this.colorsTexture && Zx === xx.length && !gx) {
              const px = YZ.Color3toRGBAUint8(xx);
              this.colorsTexture.update(px)
            } else this.colorsTexture?.dispose(), this.colorsTexture = YZ.CreateColorsTexture(`${this._material.name}-colors-texture`, xx, this.colorsSampling, this._scene)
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== xx || null !== this._color && null === xx ? (this._color = xx, px || this.markAllDefinesAsDirty()) : this._color = xx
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
          px = {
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
        return this._colors && (px.colors = this._colors), this._color && (px.color = this._color), xx.greasedLineMaterialOptions = px, xx
      }
      parse(xx, px, gx) {
        super.parse(xx, px, gx);
        const Zx = xx.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Zx.color && this.setColor(Zx.color, !0), Zx.colorDistributionType && (this.colorsDistributionType = Zx.colorDistributionType), Zx.colors && (this.colors = Zx.colors), Zx.colorsSampling && (this.colorsSampling = Zx.colorsSampling), Zx.colorMode && (this.colorMode = Zx.colorMode), Zx.useColors && (this.useColors = Zx.useColors), Zx.visibility && (this.visibility = Zx.visibility), Zx.useDash && (this.useDash = Zx.useDash), Zx.dashCount && (this.dashCount = Zx.dashCount), Zx.dashRatio && (this.dashRatio = Zx.dashRatio), Zx.dashOffset && (this.dashOffset = Zx.dashOffset), Zx.width && (this.width = Zx.width), Zx.sizeAttenuation && (this.sizeAttenuation = Zx.sizeAttenuation), Zx.resolution && (this.resolution = Zx.resolution), this.colors ? this.colorsTexture = YZ.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, px) : YZ.PrepareEmptyColorsTexture(px), this.markAllDefinesAsDirty()
      }
      copyTo(xx) {
        const px = xx;
        px.colorsTexture?.dispose(), this._colors && (px.colorsTexture = YZ.CreateColorsTexture(`${px._material.name}-colors-texture`, this._colors, px.colorsSampling, this._scene)), px.setColor(this.color, !0), px.colorsDistributionType = this.colorsDistributionType, px.colorsSampling = this.colorsSampling, px.colorMode = this.colorMode, px.useColors = this.useColors, px.visibility = this.visibility, px.useDash = this.useDash, px.dashCount = this.dashCount, px.dashRatio = this.dashRatio, px.dashOffset = this.dashOffset, px.width = this.width, px.sizeAttenuation = this.sizeAttenuation, px.resolution = this.resolution, px.markAllDefinesAsDirty()
      }
      _isGLSL(xx) {
        return 0 === xx || this._forceGLSL
      }
    }
    hZ.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", hZ.ForceGLSL = !1;
    var nZ = gx(44508),
      oZ = gx(44517),
      LZ = gx(42396),
      TZ = gx(44567),
      CZ = gx(43965);
    class HZ extends TZ.p {
      constructor(xx, px, Zx) {
        const Px = px.uN(),
          Ux = Px.isWebGPU && !(Zx.forceGLSL || HZ.ForceGLSL),
          bx = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        px.useRightHandedSystem && bx.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Fx = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Zx.cameraFacing ? (bx.push("GREASED_LINE_CAMERA_FACING"), Fx.push("grl_previousAndSide", "grl_nextAndCounters")) : (Fx.push("grl_slopes"), Fx.push("grl_counters"));
        const fx = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Ux || fx.push("world", "viewProjection", "view", "projection"), super(xx, px, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Ux ? ["Scene", "Mesh"] : void 0,
            attributes: Fx,
            uniforms: fx,
            samplers: Ux ? [] : ["grlColors"],
            defines: bx,
            extraInitializationsAsync: async () => {
              Ux ? await Promise.all([gx.e(694).then((() => gx(68228))), gx.e(751).then((() => gx(68235)))]) : await Promise.all([gx.e(687).then((() => gx(68243))), gx.e(752).then((() => gx(68250)))])
            },
            shaderLanguage: Ux ? 1 : 0
          }), this._color = ux.b.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Zx = Zx || {
            color: lZ.DEFAULT_COLOR
          }, this.visibility = Zx.visibility ?? 1, this.useDash = Zx.useDash ?? !1, this.dashRatio = Zx.dashRatio ?? .5, this.dashOffset = Zx.dashOffset ?? 0, this.dashCount = Zx.dashCount ?? 1, this.width = Zx.width ? Zx.width : Zx.sizeAttenuation && Zx.cameraFacing ? lZ.DEFAULT_WIDTH_ATTENUATED : lZ.DEFAULT_WIDTH, this.sizeAttenuation = Zx.sizeAttenuation ?? !1, this.color = Zx.color ?? ux.b.White(), this.useColors = Zx.useColors ?? !1, this.colorsDistributionType = Zx.colorDistributionType ?? 0, this.colorsSampling = Zx.colorsSampling ?? hx.e.NEAREST_NEAREST, this.colorMode = Zx.colorMode ?? 0, this._colors = Zx.colors ?? null, this._cameraFacing = Zx.cameraFacing ?? !0, this.resolution = Zx.resolution ?? new Wx.m(Px.getRenderWidth(), Px.getRenderHeight()), Zx.colorsTexture ? this.colorsTexture = Zx.colorsTexture : this._colors ? this.colorsTexture = YZ.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, px) : (this._color = this._color ?? lZ.DEFAULT_COLOR, this.colorsTexture = YZ.PrepareEmptyColorsTexture(px)), Ux) {
          const xx = new CZ.b;
          xx.setParameters(), xx.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", xx)
        }
        Px.sG.add((() => {
          YZ.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== lZ.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new Wx.m(this._colorMode, this._colorsDistributionType))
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this._colors?.length ?? 0;
        if (this._colors = xx, null !== xx && 0 !== xx.length) {
          if (!px || gx)
            if (this._colorsTexture && Zx === xx.length && !gx) {
              const px = YZ.Color3toRGBAUint8(xx);
              this._colorsTexture.update(px)
            } else this._colorsTexture && this._colorsTexture !== lZ.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = YZ.CreateColorsTexture(`${this.name}-colors-texture`, xx, this.colorsSampling, this.pG())
        } else {
          this._colorsTexture && this._colorsTexture !== lZ.EmptyColorsTexture && this._colorsTexture.dispose();
          const xx = this.pG();
          xx && (this.colorsTexture = YZ.PrepareEmptyColorsTexture(xx))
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
        this._useColors = xx, this.setFloat("grlUseColors", YZ.BooleanToNumber(xx))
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
        this._useDash = xx, this.setFloat("grlUseDash", YZ.BooleanToNumber(xx))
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
        this._sizeAttenuation = xx, this.setFloat("grlSizeAttenuation", YZ.BooleanToNumber(xx))
      }
      get color() {
        return this._color
      }
      set color(xx) {
        this.setColor(xx)
      }
      setColor(xx) {
        xx = xx ?? lZ.DEFAULT_COLOR, this._color = xx, this.setColor3("grlColor", xx)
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
          px = {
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
        return this._colors && (px.colors = this._colors), xx.greasedLineMaterialOptions = px, xx
      }
      parse(xx, px, gx) {
        const Zx = xx.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Zx.color && (this.color = Zx.color), Zx.colorDistributionType && (this.colorsDistributionType = Zx.colorDistributionType), Zx.colorsSampling && (this.colorsSampling = Zx.colorsSampling), Zx.colorMode && (this.colorMode = Zx.colorMode), Zx.useColors && (this.useColors = Zx.useColors), Zx.visibility && (this.visibility = Zx.visibility), Zx.useDash && (this.useDash = Zx.useDash), Zx.dashCount && (this.dashCount = Zx.dashCount), Zx.dashRatio && (this.dashRatio = Zx.dashRatio), Zx.dashOffset && (this.dashOffset = Zx.dashOffset), Zx.width && (this.width = Zx.width), Zx.sizeAttenuation && (this.sizeAttenuation = Zx.sizeAttenuation), Zx.resolution && (this.resolution = Zx.resolution), Zx.colors ? this.colorsTexture = YZ.CreateColorsTexture(`${this.name}-colors-texture`, Zx.colors, this.colorsSampling, this.pG()) : this.colorsTexture = YZ.PrepareEmptyColorsTexture(px), this._cameraFacing = Zx.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var BZ, eZ, XZ;
    HZ.ForceGLSL = !1,
      function(xx) {
        xx[xx.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", xx[xx.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(BZ || (BZ = {})),
      function(xx) {
        xx[xx.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", xx[xx.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", xx[xx.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(eZ || (eZ = {})),
      function(xx) {
        xx[xx.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", xx[xx.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", xx[xx.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", xx[xx.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", xx[xx.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(XZ || (XZ = {}));
    class yZ extends nZ.b {
      constructor(xx, px, gx) {
        super(xx, px, null, null, !1, !1), this.name = xx, this._options = gx, this._lazy = !1, this._updatable = !1, this._engine = px.uN(), this._lazy = gx.lazy ?? !1, this._updatable = gx.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = gx.colorPointers ?? [], this._widths = gx.widths ?? new Array(gx.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(xx) {
        let px = 0;
        for (const Zx of this._points) px += Zx.length;
        const gx = px / 3 * 2 - this._widths.length;
        for (let Zx = 0; Zx < gx; Zx++) this._widths.push(xx)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.EN && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(xx, px) {
        for (const gx of xx) this._points.push(gx);
        this._lazy || this.setPoints(this._points, px)
      }
      dispose(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(xx, px)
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
        this.material instanceof HZ && this.material.setDefine("GREASED_LINE_USE_OFFSETS", xx?.length > 0), this._offsets = xx, this._offsetsBuffer ? this._offsetsBuffer.update(xx) : this._createOffsetsBuffer(xx)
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
        if (this.material && this.material instanceof HZ) return this.material;
        const xx = this.material?.pluginManager?.getPlugin(hZ.GREASED_LINE_MATERIAL_NAME);
        return xx || void 0
      }
      get points() {
        const xx = [];
        return LZ.d.DeepCopy(this._points, xx), xx
      }
      setPoints(xx, px) {
        this._points = YZ.ConvertPoints(xx, px?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), px?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, px)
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
        const px = new oZ.b;
        return px.positions = this._vertexPositions, px.indices = this._indices, px.uvs = this._uvs, xx && (px.normals = [], oZ.b.ComputeNormals(this._vertexPositions, this._indices, px.normals)), px.applyToMesh(this, this._options.updatable), px
      }
      _createOffsetsBuffer(xx) {
        const px = this._scene.uN(),
          gx = new tx.c(px, xx, this._updatable, 3);
        this.setVerticesBuffer(gx.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = gx
      }
    }
    class DZ {
      constructor(xx, px) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = xx, this.wasAddedByNoopNode = px
      }
      getIndicesAccessor(xx, px, gx, Zx, Px) {
        return this._indicesAccessorMap.get(xx)?.get(px)?.get(gx)?.get(Zx)?.get(Px)
      }
      setIndicesAccessor(xx, px, gx, Zx, Px, Ux) {
        let bx = this._indicesAccessorMap.get(xx);
        bx || (bx = new Map, this._indicesAccessorMap.set(xx, bx));
        let Fx = bx.get(px);
        Fx || (Fx = new Map, bx.set(px, Fx));
        let fx = Fx.get(gx);
        fx || (fx = new Map, Fx.set(gx, fx));
        let zx = fx.get(Zx);
        zx || (zx = new Map, fx.set(Zx, zx)), zx.set(Px, Ux)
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
      setVertexBufferView(xx, px) {
        this._vertexBufferViewMap.set(xx, px)
      }
      setRemappedBufferView(xx, px, gx) {
        this._remappedBufferView.set(xx, new Map), this._remappedBufferView.get(xx).set(px, gx)
      }
      getRemappedBufferView(xx, px) {
        return this._remappedBufferView.get(xx)?.get(px)
      }
      getVertexAccessor(xx, px, gx) {
        return this._vertexAccessorMap.get(xx)?.get(px)?.get(gx)
      }
      setVertexAccessor(xx, px, gx, Zx) {
        let Px = this._vertexAccessorMap.get(xx);
        Px || (Px = new Map, this._vertexAccessorMap.set(xx, Px));
        let Ux = Px.get(px);
        Ux || (Ux = new Map, Px.set(px, Ux)), Ux.set(gx, Zx)
      }
      hasVertexColorAlpha(xx) {
        return this._vertexMapColorAlpha.get(xx) || !1
      }
      setHasVertexColorAlpha(xx, px) {
        return this._vertexMapColorAlpha.set(xx, px)
      }
      getMesh(xx) {
        return this._meshMap.get(xx)
      }
      setMesh(xx, px) {
        this._meshMap.set(xx, px)
      }
      bindMorphDataToMesh(xx, px) {
        const gx = this._meshMorphTargetMap.get(xx) || [];
        this._meshMorphTargetMap.set(xx, gx), -1 === gx.indexOf(px) && gx.push(px)
      }
      getMorphTargetsFromMesh(xx) {
        return this._meshMorphTargetMap.get(xx)
      }
    }
    class JZ {
      _ApplyExtension(xx, px, gx, Zx) {
        if (gx >= px.length) return Promise.resolve(xx);
        const Px = Zx(px[gx], xx);
        return Px ? Px.then((async xx => xx ? await this._ApplyExtension(xx, px, gx + 1, Zx) : null)) : this._ApplyExtension(xx, px, gx + 1, Zx)
      }
      _ApplyExtensions(xx, px) {
        const gx = [];
        for (const Zx of JZ._ExtensionNames) gx.push(this._extensions[Zx]);
        return this._ApplyExtension(xx, gx, 0, px)
      }
      _extensionsPostExportNodeAsync(xx, px, gx, Zx, Px) {
        return this._ApplyExtensions(px, ((px, Ux) => px.postExportNodeAsync && px.postExportNodeAsync(xx, Ux, gx, Zx, Px, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(xx, px, gx) {
        return this._ApplyExtensions(px, ((px, Zx) => px.postExportMaterialAsync && px.postExportMaterialAsync(xx, Zx, gx)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        return await Promise.all(JZ._ExtensionNames.map((async Px => {
          const Ux = this._extensions[Px];
          if (Ux.postExportMaterialAdditionalTexturesAsync) {
            const Px = await Ux.postExportMaterialAdditionalTexturesAsync(xx, px, gx);
            Zx.push(...Px)
          }
        }))), Zx
      }
      _extensionsPostExportTextures(xx, px, gx) {
        for (const Zx of JZ._ExtensionNames) {
          const Px = this._extensions[Zx];
          Px.postExportTexture && Px.postExportTexture(xx, px, gx)
        }
      }
      _extensionsPostExportMeshPrimitive(xx) {
        for (const px of JZ._ExtensionNames) {
          const gx = this._extensions[px];
          gx.postExportMeshPrimitive && gx.postExportMeshPrimitive(xx, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const xx of JZ._ExtensionNames) {
          const px = this._extensions[xx];
          px.preGenerateBinaryAsync && await px.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(xx) {
        for (const px of JZ._ExtensionNames) {
          const gx = this._extensions[px];
          gx.enabled && xx(gx)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((xx => {
          var px, gx, Zx;
          xx.wasUsed && ((px = this._glTF).extensionsUsed || (px.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(xx.name) && this._glTF.extensionsUsed.push(xx.name), xx.required && ((gx = this._glTF).extensionsRequired || (gx.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(xx.name) && this._glTF.extensionsRequired.push(xx.name)), (Zx = this._glTF).extensions || (Zx.extensions = {}), xx.onExporting && xx.onExporting())
        }))
      }
      _loadExtensions() {
        for (const xx of JZ._ExtensionNames) {
          const px = JZ._ExtensionFactories[xx](this);
          this._extensions[xx] = px
        }
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lx.b.LastCreatedScene,
          px = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Nx.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new eg(this), this._extensions = {}, this._bufferManager = new ZZ, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !xx) throw new Error("No scene available to export");
        this._babylonScene = xx, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: xx => xx?.lV?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...px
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
      static RegisterExtension(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        JZ.UnregisterExtension(xx) && Px.Tools.Warn(`Extension with the name ${xx} already exists`), JZ._ExtensionFactories[xx] = px;
        const Zx = gx ?? 0;
        JZ._ExtensionOrders[xx] = Zx;
        let Ux = JZ._ExtensionNames.length;
        for (let Px = 0; Px < JZ._ExtensionNames.length; Px++) {
          const xx = JZ._ExtensionNames[Px];
          if (Zx < JZ._ExtensionOrders[xx]) {
            Ux = Px;
            break
          }
        }
        JZ._ExtensionNames.splice(Ux, 0, xx)
      }
      static UnregisterExtension(xx) {
        if (!JZ._ExtensionFactories[xx]) return !1;
        delete JZ._ExtensionFactories[xx], delete JZ._ExtensionOrders[xx];
        const px = JZ._ExtensionNames.indexOf(xx);
        return -1 !== px && JZ._ExtensionNames.splice(px, 1), !0
      }
      _generateJSON(xx, px, gx) {
        const Zx = {
          byteLength: xx
        };
        return Zx.byteLength && (this._glTF.buffers = [Zx]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Rl = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Zx.uri = px + ".bin"), gx ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(xx) {
        const px = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const gx = this._generateJSON(px.byteLength, xx, !0),
          Zx = new Blob([px], {
            type: "application/octet-stream"
          }),
          Px = xx + ".gltf",
          Ux = xx + ".bin",
          bx = new zx;
        if (bx.files[Px] = gx, bx.files[Ux] = Zx, this._imageData)
          for (const Fx in this._imageData) bx.files[Fx] = this._imageData[Fx];
        return bx
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(xx) {
        const px = xx % 4;
        return 0 === px ? px : 4 - px
      }
      async generateGLBAsync(xx) {
        this._shouldUseGlb = !0;
        const px = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const gx = this._generateJSON(px.byteLength),
          Zx = xx + ".glb";
        let Px, Ux = gx.length;
        if ("undefined" !== typeof TextEncoder) {
          Px = (new TextEncoder).encode(gx), Ux = Px.length
        }
        const bx = this._getPadding(Ux),
          Fx = this._getPadding(px.byteLength),
          fx = 28 + Ux + bx + px.byteLength + Fx,
          kx = new pZ(fx);
        if (kx.writeUInt32(1179937895), kx.writeUInt32(2), kx.writeUInt32(fx), kx.writeUInt32(Ux + bx), kx.writeUInt32(1313821514), Px) kx.writeTypedArray(Px);
        else {
          const xx = "_".charCodeAt(0);
          for (let px = 0; px < Ux; ++px) {
            const Zx = gx.charCodeAt(px);
            Zx != gx.codePointAt(px) ? kx.writeUInt8(xx) : kx.writeUInt8(Zx)
          }
        }
        for (let zx = 0; zx < bx; ++zx) kx.writeUInt8(32);
        kx.writeUInt32(px.byteLength + Fx), kx.writeUInt32(5130562), kx.writeTypedArray(px);
        for (let zx = 0; zx < Fx; ++zx) kx.writeUInt8(0);
        const sx = new zx;
        return sx.files[Zx] = new Blob([kx.getOutputData()], {
          type: "application/octet-stream"
        }), sx
      }
      _setNodeTransformation(xx, px, gx) {
        if (px.getPivotPoint().equalsWithEpsilon(Kg, Dg.e) || Px.Tools.Warn("Pivot points are not supported in the glTF serializer"), !px.position.equalsWithEpsilon(Kg, Dg.e)) {
          const Px = Zx.TmpVectors.rN[0].iJ(px.position);
          gx && ug(Px), xx.translation = Px.dbx()
        }
        px.os.equalsWithEpsilon(tg, Dg.e) || (xx.scale = px.os.dbx());
        const Ux = px.rotationQuaternion?.clone() || Zx.Quaternion.FromEulerAngles(px.rotation.x, px.rotation.y, px.rotation.z);
        Ux.equalsWithEpsilon(Wg, Dg.e) || (gx && ig(Ux), xx.rotation = Ux.normalize().dbx())
      }
      _setCameraTransformation(xx, px, gx) {
        const Px = Zx.TmpVectors.rN[0],
          Ux = Zx.TmpVectors.Quaternion[0],
          bx = px.getWorldMatrix();
        if (px.parent) {
          const xx = px.parent.getWorldMatrix().invertToRef(Zx.TmpVectors.Matrix[0]);
          bx.multiplyToRef(xx, Zx.TmpVectors.Matrix[1]).decompose(void 0, Ux, Px)
        } else bx.decompose(void 0, Ux, Px);
        Px.equalsWithEpsilon(Kg, Dg.e) || (gx && ug(Px), xx.translation = Px.dbx()), gx && ig(Ux), this._babylonScene.useRightHandedSystem || rg(Ux), Ux.equalsWithEpsilon(Wg, Dg.e) || (xx.rotation = Ux.dbx())
      }
      _listAvailableCameras() {
        for (const xx of this._babylonScene.cameras) {
          const px = {
            type: xx.mode === PZ.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (xx.name && (px.name = xx.name), "perspective" === px.type) px.perspective = {
            aspectRatio: xx.uN().getAspectRatio(xx),
            yfov: xx.fovMode === PZ.b.FOVMODE_VERTICAL_FIXED ? xx.fov : xx.fov * xx.uN().getAspectRatio(xx),
            znear: xx.minZ,
            zfar: xx.maxZ
          };
          else if ("orthographic" === px.type) {
            const gx = xx.orthoLeft && xx.orthoRight ? .5 * (xx.orthoRight - xx.orthoLeft) : .5 * xx.uN().getRenderWidth(),
              Zx = xx.orthoBottom && xx.orthoTop ? .5 * (xx.orthoTop - xx.orthoBottom) : .5 * xx.uN().getRenderHeight();
            px.orthographic = {
              xmag: gx,
              ymag: Zx,
              znear: xx.minZ,
              zfar: xx.maxZ
            }
          }
          this._camerasMap.set(xx, px)
        }
      }
      _exportAndAssignCameras() {
        const xx = Array.from(this._camerasMap.values());
        for (const px of xx) {
          const xx = this._nodesCameraMap.get(px);
          if (void 0 !== xx) {
            this._cameras.push(px);
            for (const px of xx) px.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const xx of this._babylonScene.skeletons) {
          if (xx.bones.length <= 0) continue;
          const px = {
            joints: []
          };
          this._skinMap.set(xx, px)
        }
      }
      _exportAndAssignSkeletons(xx) {
        for (const gx of this._babylonScene.skeletons) {
          if (gx.bones.length <= 0) continue;
          const Ux = this._skinMap.get(gx);
          if (void 0 == Ux) continue;
          const bx = {};
          let Fx = -1;
          for (let xx = 0; xx < gx.bones.length; ++xx) {
            const px = gx.bones[xx],
              Zx = px.getIndex() ?? xx; - 1 !== Zx && (bx[Zx] = px, Zx > Fx && (Fx = Zx))
          }
          const fx = [];
          for (let gx = 0; gx <= Fx; ++gx) {
            const Fx = bx[gx],
              zx = Fx.getTransformNode(),
              kx = zx ? this._nodeMap.get(zx) : void 0;
            if (void 0 === kx) {
              Px.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Ux.joints.push(kx);
            const sx = Fx.getAbsoluteInverseBindMatrix().clone();
            xx.has(zx) && (px = sx, Jg.invertToRef(Zx.TmpVectors.Matrix[0]).multiplyToRef(px, px).multiplyToRef(Jg, px)), fx.push(sx)
          }
          const zx = this._nodesSkinMap.get(Ux);
          if (Ux.joints.length > 0 && void 0 !== zx) {
            const xx = new Float32Array(16 * fx.length);
            fx.forEach(((px, gx) => {
              xx.set(px.m, 16 * gx)
            }));
            const px = this._bufferManager.createBufferView(xx);
            this._accessors.push(this._bufferManager.createAccessor(px, "MAT4", 5126, fx.length)), Ux.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Ux);
            const gx = this._skins.length - 1;
            for (const Zx of zx) Zx.skin = gx
          }
        }
        var px
      }
      async _exportSceneAsync() {
        const xx = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const px = this._options.metadataSelector(this._babylonScene.metadata);
          px && (xx.extras = px)
        }
        const px = new Array,
          gx = new Array,
          Zx = new Array,
          Px = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Ux;
        if (Px && !this._options.includeCoordinateSystemConversionNodes)
          for (const zx of this._babylonScene.animationGroups)
            for (const xx of zx.targetedAnimations) {
              const px = xx.target;
              px instanceof sx.d && !px.parent && (Ux ?? (Ux = new Set)).add(px)
            }
        for (const zx of this._babylonScene.rootNodes) {
          const xx = zx.animations,
            bx = !!xx && xx.length > 0 || Ux?.has(zx);
          Px && !this._options.includeCoordinateSystemConversionNodes && Qg(zx, this._babylonScene.useRightHandedSystem) && !bx ? Zx.push(...zx.getChildren()) : this._babylonScene.useRightHandedSystem ? px.push(zx) : gx.push(zx)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const bx = new DZ(!0, !1);
        xx.nodes.push(...await this._exportNodesAsync(gx, bx));
        const Fx = new DZ(!1, !1);
        xx.nodes.push(...await this._exportNodesAsync(px, Fx));
        const fx = new DZ(!1, !0);
        xx.nodes.push(...await this._exportNodesAsync(Zx, fx)), xx.nodes.length && this._scenes.push(xx), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(bx.getNodesSet()), this._babylonScene.animationGroups.length && aZ._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, bx.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(xx) {
        return this._nodeMap.get(xx)
      }
      _getAnimationIndex(xx) {
        return this._animationGroupMap.get(xx)
      }
      _getCameraIndex(xx) {
        const px = this._camerasMap.get(xx);
        if (!px) return;
        const gx = this._cameras.indexOf(px);
        return gx >= 0 ? gx : void 0
      }
      _getMaterialIndex(xx) {
        return this._materialMap.get(xx)
      }
      _getRootIndex(xx, px) {
        switch (xx) {
          case "nodes":
            return this._getNodeIndex(px);
          case "animations":
            return this._getAnimationIndex(px);
          case "cameras":
            return this._getCameraIndex(px);
          case "materials":
            return this._getMaterialIndex(px);
          case "meshes": {
            const xx = this._getNodeIndex(px);
            return void 0 === xx ? void 0 : this._nodes[xx]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(px)?.index;
          case "images": {
            const xx = this._materialExporter.getTextureInfo(px)?.index;
            if (void 0 === xx) return;
            const gx = this._textures[xx];
            for (const px of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const xx = gx?.extensions?.[px]?.source;
              if ("number" === typeof xx) return xx
            }
            return gx?.source
          }
          case "samplers": {
            const xx = this._materialExporter.getTextureInfo(px)?.index;
            return void 0 === xx ? void 0 : this._textures[xx]?.sampler
          }
          case "skins": {
            const xx = this._skinMap.get(px),
              gx = xx ? this._skins.indexOf(xx) : -1;
            return gx >= 0 ? gx : void 0
          }
          case "scenes":
            return px === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(xx, px, gx) {
        const Zx = this._nodes[xx];
        if (!Zx) throw new Error(`Cannot write ${px}: glTF node ${xx} does not exist.`);
        Zx.extensions || (Zx.extensions = {}), Zx.extensions[px] = gx
      }
      _shouldExportNode(xx) {
        let px = this._shouldExportNodeMap.get(xx);
        return void 0 === px && (px = this._options.shouldExportNode(xx), this._shouldExportNodeMap.set(xx, px)), px
      }
      async _exportNodesAsync(xx, px) {
        const gx = new Array;
        this._exportBuffers(xx, px);
        for (const Zx of xx) await this._exportNodeAsync(Zx, gx, px);
        return gx
      }
      _collectBuffers(xx, px, gx, Zx, Px) {
        if (this._shouldExportNode(xx) && xx instanceof ax.e && xx.geometry) {
          const Ux = xx.geometry.getVertexBuffers();
          if (Ux)
            for (const Zx in Ux) {
              if (!Gg(Zx)) continue;
              const bx = Ux[Zx];
              Px.setHasVertexColorAlpha(bx, xx.hasVertexAlpha);
              const Fx = bx._buffer,
                fx = px.get(Fx) || [];
              px.set(Fx, fx), -1 === fx.indexOf(bx) && fx.push(bx);
              const zx = gx.get(bx) || [];
              gx.set(bx, zx), -1 === zx.indexOf(xx) && zx.push(xx)
            }
          const bx = xx.morphTargetManager;
          if (bx)
            for (let px = 0; px < bx.numTargets; px++) {
              const gx = bx.getTarget(px),
                Px = Zx.get(gx) || [];
              Zx.set(gx, Px), -1 === Px.indexOf(xx) && Px.push(xx)
            }
        }
        for (const Ux of xx.getChildren()) this._collectBuffers(Ux, px, gx, Zx, Px)
      }
      _exportBuffers(xx, px) {
        const gx = new Map,
          Zx = new Map,
          Px = new Map;
        for (const Fx of xx) this._collectBuffers(Fx, gx, Zx, Px, px);
        const Ux = Array.from(gx.keys());
        for (const Fx of Ux) {
          const xx = Fx.getData();
          if (!xx) throw new Error("Buffer data is not available");
          const Px = gx.get(Fx);
          if (!Px) continue;
          const Ux = Px[0].byteStride;
          if (Px.some((xx => xx.byteStride !== Ux))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const bx = jg(xx).slice();
          for (const px of Px) {
            const xx = Zx.get(px),
              {
                byteOffset: gx,
                byteStride: Px,
                componentCount: Ux,
                type: Fx,
                count: fx,
                normalized: zx,
                kind: sx
              } = Vg(px, xx);
            switch (sx) {
              case kx.g.NormalKind:
              case kx.g.TangentKind:
                (0, Xg.g)(bx, gx, Px, Ux, Fx, fx, zx, (xx => {
                  const px = Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2]);
                  if (px > 0) {
                    const gx = 1 / px;
                    xx[0] *= gx, xx[1] *= gx, xx[2] *= gx
                  }
                }));
                break;
              case kx.g.ColorKind: {
                const px = xx.filter((xx => xx.material instanceof bZ.StandardMaterial || null == xx.material)).length;
                if (0 == px) break;
                if (px != xx.length) {
                  Cx.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Fx == kx.g.UNSIGNED_BYTE && Cx.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Zx = new Ix.Color3,
                  sx = new Ix.b,
                  ax = this._babylonScene.uN().useExactSrgbConversions;
                (0, Xg.g)(bx, gx, Px, Ux, Fx, fx, zx, (xx => {
                  3 === xx.length ? (Zx.ps(xx, 0), Zx.toLinearSpaceToRef(Zx, ax), Zx.toArray(xx, 0)) : (sx.ps(xx, 0), sx.toLinearSpaceToRef(sx, ax), sx.toArray(xx, 0))
                }))
              }
            }
          }
          if (px.convertToRightHanded) {
            for (const xx of Px) {
              const px = Zx.get(xx),
                {
                  byteOffset: gx,
                  byteStride: Px,
                  componentCount: Ux,
                  type: Fx,
                  count: fx,
                  normalized: zx,
                  kind: sx
                } = Vg(xx, px);
              switch (sx) {
                case kx.g.PositionKind:
                case kx.g.NormalKind:
                case kx.g.TangentKind:
                  (0, Xg.g)(bx, gx, Px, Ux, Fx, fx, zx, (xx => {
                    xx[0] = -xx[0]
                  }))
              }
            }
            px.convertedToRightHandedBuffers.set(Fx, bx)
          }
          const fx = this._bufferManager.createBufferView(bx, Ux);
          px.setVertexBufferView(Fx, fx);
          const zx = new Map;
          for (const px of Px) {
            const xx = Zx.get(px),
              {
                kind: gx,
                totalVertices: Px
              } = Vg(px, xx);
            switch (gx) {
              case kx.g.MatricesIndicesKind:
              case kx.g.MatricesIndicesExtraKind:
                if (px.type == kx.g.FLOAT) {
                  const xx = px.getFloatData(Px);
                  null !== xx && zx.set(px, xx)
                }
            }
          }
          0 !== zx.size && Cx.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const sx = Array.from(zx.keys());
          for (const gx of sx) {
            const xx = zx.get(gx);
            if (!xx) continue;
            const Zx = xx.some((xx => xx >= 256)),
              Px = new(Zx ? Uint16Array : Uint8Array)(xx.length);
            for (let px = 0; px < xx.length; px++) Px[px] = xx[px];
            const Ux = this._bufferManager.createBufferView(Px, 4 * (Zx ? 2 : 1));
            px.setRemappedBufferView(Fx, gx, Ux)
          }
        }
        const bx = Array.from(Px.keys());
        for (const Fx of bx) {
          const xx = Px.get(Fx);
          if (!xx) continue;
          const gx = wZ(Fx, xx[0], this._bufferManager, this._bufferViews, this._accessors, px.convertToRightHanded);
          for (const Zx of xx) px.bindMorphDataToMesh(Zx, gx)
        }
      }
      async _exportNodeAsync(xx, px, gx) {
        let Zx = this._nodeMap.get(xx);
        if (void 0 !== Zx) return void(px.includes(Zx) || px.push(Zx));
        const Px = await this._createNodeAsync(xx, gx);
        if (Px) {
          Zx = this._nodes.length, this._nodes.push(Px), this._nodeMap.set(xx, Zx), gx.pushExportedNode(xx), px.push(Zx);
          const Ux = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            bx = [];
          this._babylonScene.animationGroups.length || (aZ._CreateMorphTargetAnimationFromMorphTargetAnimations(xx, Ux, bx, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, gx.convertToRightHanded, this._options.shouldExportAnimation), xx.animations.length && aZ._CreateNodeAnimationFromNodeAnimations(xx, Ux, bx, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, gx.convertToRightHanded, this._options.shouldExportAnimation)), Ux.channels.length && Ux.samplers.length && this._animations.push(Ux), bx.forEach((xx => {
            xx.channels.length && xx.samplers.length && this._animations.push(xx)
          }))
        }
        const Ux = Px ? [] : px;
        for (const bx of xx.getChildren()) await this._exportNodeAsync(bx, Ux, gx);
        Px && Ux.length && (Px.children = Ux)
      }
      async _createNodeAsync(xx, px) {
        if (!this._shouldExportNode(xx)) return null;
        const gx = {};
        if (xx.name && (gx.name = xx.name), xx.metadata) {
          const px = this._options.metadataSelector(xx.metadata);
          px && (gx.extras = px)
        }
        if (xx instanceof sx.d && (this._setNodeTransformation(gx, xx, px.convertToRightHanded), xx instanceof ax.e)) {
          const Zx = xx instanceof wx.b ? xx.Mzx : xx;
          if (Zx.iH && Zx.iH.length > 0 && (gx.mesh = await this._exportMeshAsync(Zx, px)), xx.skeleton) {
            const px = this._skinMap.get(xx.skeleton);
            void 0 !== px && (void 0 === this._nodesSkinMap.get(px) && this._nodesSkinMap.set(px, []), this._nodesSkinMap.get(px)?.push(gx))
          }
        }
        if (xx instanceof yg.e) {
          const Zx = this._camerasMap.get(xx);
          if (Zx) {
            void 0 === this._nodesCameraMap.get(Zx) && this._nodesCameraMap.set(Zx, []), this._setCameraTransformation(gx, xx, px.convertToRightHanded);
            const Px = xx.parent;
            if (null !== Px && Eg(xx, Px)) {
              const xx = this._nodeMap.get(Px);
              if (void 0 !== xx) {
                const px = this._nodes[xx];
                return mg(gx, px), this._nodesCameraMap.get(Zx)?.push(px), null
              }
            }
            this._nodesCameraMap.get(Zx)?.push(gx)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", gx, xx, this._nodeMap, px.convertToRightHanded) ? gx : (Cx.c.Warn(`Not exporting node ${xx.name}`), null)
      }
      _exportIndices(xx, px, gx, Zx, Px, bx, Fx, fx, zx) {
        let kx = null;
        zx.mode = function(xx) {
          switch (xx) {
            case Ux.b.TriangleFillMode:
              return 4;
            case Ux.b.TriangleStripDrawMode:
              return 5;
            case Ux.b.TriangleFanDrawMode:
              return 6;
            case Ux.b.PointListDrawMode:
            case Ux.b.PointFillMode:
              return 0;
            case Ux.b.LineLoopDrawMode:
              return 2;
            case Ux.b.LineListDrawMode:
              return 1;
            case Ux.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${xx}`)
        }(bx);
        const sx = Fx !== Ux.b.CounterClockWiseSideOrientation && function(xx) {
          switch (xx) {
            case Ux.b.TriangleFillMode:
            case Ux.b.TriangleStripDrawMode:
            case Ux.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(bx);
        if (sx) {
          if (bx === Ux.b.TriangleStripDrawMode || bx === Ux.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Fx = px ? new Uint32Array(Zx) : new Uint16Array(Zx);
          if (xx)
            for (let px = 0; px + 2 < Zx; px += 3) Fx[px] = xx[gx + px] + Px, Fx[px + 1] = xx[gx + px + 2] + Px, Fx[px + 2] = xx[gx + px + 1] + Px;
          else
            for (let xx = 0; xx + 2 < Zx; xx += 3) Fx[xx] = xx, Fx[xx + 1] = xx + 2, Fx[xx + 2] = xx + 1;
          kx = Fx
        } else if (xx && 0 !== Px) {
          const Ux = px ? new Uint32Array(Zx) : new Uint16Array(Zx);
          for (let px = 0; px < Zx; px++) Ux[px] = xx[gx + px] + Px;
          kx = Ux
        } else xx && (kx = function(xx, px, gx, Zx) {
          let Px = xx;
          return 0 === px && gx === xx.length || (Px = Array.isArray(xx) ? xx.slice(px, px + gx) : xx.subarray(px, px + gx)), Px instanceof Int32Array ? new Uint32Array(Px.buffer, Px.byteOffset, Px.length) : Array.isArray(Px) ? Zx ? new Uint32Array(Px) : new Uint16Array(Px) : Px
        }(xx, gx, Zx, px));
        if (kx) {
          let Ux = fx.getIndicesAccessor(xx, gx, Zx, Px, sx);
          if (void 0 === Ux) {
            const bx = this._bufferManager.createBufferView(kx),
              Fx = px ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(bx, "SCALAR", Fx, Zx, 0)), Ux = this._accessors.length - 1, fx.setIndicesAccessor(xx, gx, Zx, Px, sx, Ux)
          }
          zx.indices = Ux
        }
      }
      _exportVertexBuffer(xx, px, gx, Zx, Px, Ux) {
        const bx = xx.getKind();
        if (!Gg(bx)) return;
        if (bx.startsWith("uv") && !this._options.exportUnusedUVs && (!px || !this._materialNeedsUVsSet.has(px))) return;
        let Fx = Px.getVertexAccessor(xx, gx, Zx);
        if (void 0 === Fx) {
          const px = Px.convertedToRightHandedBuffers.get(xx._buffer) || xx._buffer.getData(),
            Ux = bx === kx.g.PositionKind ? function(xx, px, gx, Zx) {
              const {
                byteOffset: Px,
                byteStride: Ux,
                type: bx,
                normalized: Fx
              } = px, fx = px.getSize(), zx = new Array(fx).fill(1 / 0), kx = new Array(fx).fill(-1 / 0);
              return (0, Xg.g)(xx, Px + gx * Ux, Ux, fx, bx, Zx * fx, Fx, (xx => {
                for (let px = 0; px < fx; px++) zx[px] = Math.min(zx[px], xx[px]), kx[px] = Math.max(kx[px], xx[px])
              })), {
                min: zx,
                max: kx
              }
            }(px, xx, gx, Zx) : void 0,
            fx = (bx === kx.g.MatricesIndicesKind || bx === kx.g.MatricesIndicesExtraKind) && xx.type === kx.g.FLOAT,
            zx = fx ? kx.g.UNSIGNED_BYTE : xx.type,
            sx = fx ? void 0 : xx.normalized,
            ax = fx ? Px.getRemappedBufferView(xx._buffer, xx) : Px.getVertexBufferView(xx._buffer),
            wx = xx.byteOffset + gx * xx.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(ax, function(xx, px) {
            if (xx == kx.g.ColorKind) return px ? "VEC4" : "VEC3";
            switch (xx) {
              case kx.g.PositionKind:
              case kx.g.NormalKind:
                return "VEC3";
              case kx.g.TangentKind:
              case kx.g.MatricesIndicesKind:
              case kx.g.MatricesIndicesExtraKind:
              case kx.g.MatricesWeightsKind:
              case kx.g.MatricesWeightsExtraKind:
                return "VEC4";
              case kx.g.UVKind:
              case kx.g.UV2Kind:
              case kx.g.UV3Kind:
              case kx.g.UV4Kind:
              case kx.g.UV5Kind:
              case kx.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${xx}`)
          }(bx, Px.hasVertexColorAlpha(xx)), zx, Zx, wx, Ux, sx)), Fx = this._accessors.length - 1, Px.setVertexAccessor(xx, gx, Zx, Fx)
        }
        Ux.attributes[function(xx) {
          switch (xx) {
            case kx.g.PositionKind:
              return "POSITION";
            case kx.g.NormalKind:
              return "NORMAL";
            case kx.g.TangentKind:
              return "TANGENT";
            case kx.g.ColorKind:
              return "COLOR_0";
            case kx.g.UVKind:
              return "TEXCOORD_0";
            case kx.g.UV2Kind:
              return "TEXCOORD_1";
            case kx.g.UV3Kind:
              return "TEXCOORD_2";
            case kx.g.UV4Kind:
              return "TEXCOORD_3";
            case kx.g.UV5Kind:
              return "TEXCOORD_4";
            case kx.g.UV6Kind:
              return "TEXCOORD_5";
            case kx.g.MatricesIndicesKind:
              return "JOINTS_0";
            case kx.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case kx.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case kx.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${xx}`)
        }(bx)] = Fx
      }
      async _exportMaterialAsync(xx, px, gx, Zx) {
        let Px = this._materialMap.get(xx);
        if (void 0 === Px) {
          const Zx = px && Object.keys(px).some((xx => xx.startsWith("uv")));
          if ((xx = xx instanceof UZ.b ? xx.Sgx[gx.materialIndex] : xx) instanceof hp) Px = await this._materialExporter.exportPBRMaterialAsync(xx, Zx);
          else if (xx instanceof bZ.StandardMaterial) Px = await this._materialExporter.exportStandardMaterialAsync(xx, Zx);
          else {
            if (!(xx instanceof Ap)) return void Cx.c.Warn(`Unsupported material '${xx.name}' with type ${xx.getClassName()}`);
            Px = await this._materialExporter.exportOpenPBRMaterialAsync(xx, Zx)
          }
          this._materialMap.set(xx, Px)
        }
        Zx.material = Px
      }
      async _exportMeshAsync(xx, px) {
        let gx = px.getMesh(xx);
        if (void 0 !== gx) return gx;
        const Zx = {
          primitives: []
        };
        gx = this._meshes.length, this._meshes.push(Zx), px.setMesh(xx, gx);
        const Px = xx.isUnIndexed ? null : xx.qbx(),
          bx = xx.geometry?.getVertexBuffers(),
          Fx = px.getMorphTargetsFromMesh(xx),
          fx = xx instanceof NZ.b,
          zx = xx instanceof yZ,
          kx = xx.iH;
        if (bx && kx && kx.length > 0)
          for (const sx of kx) {
            const gx = {
                attributes: {}
              },
              kx = sx.jN() || this._babylonScene.defaultMaterial;
            if (zx) {
              const px = {
                  name: kx.name
                },
                Zx = xx,
                Px = Ix.Color3.White(),
                Ux = Zx.material?.alpha ?? 1,
                bx = Zx.greasedLineMaterial?.color ?? Px;
              (!bx.equalsWithEpsilon(Px, Dg.e) || Ux < 1) && (px.pbrMetallicRoughness = {
                baseColorFactor: [...bx.dbx(), Ux]
              }), this._materials.push(px), gx.material = this._materials.length - 1
            } else if (fx) {
              const px = {
                  name: kx.name
                },
                Zx = xx;
              (!Zx.color.equalsWithEpsilon(Ix.Color3.White(), Dg.e) || Zx.alpha < 1) && (px.pbrMetallicRoughness = {
                baseColorFactor: [...Zx.color.dbx(), Zx.alpha]
              }), this._materials.push(px), gx.material = this._materials.length - 1
            } else await this._exportMaterialAsync(kx, bx, sx, gx);
            const ax = fx || zx ? Ux.b.LineListDrawMode : xx.overrideRenderingFillMode ?? kx.fillMode;
            let wx = kx._getEffectiveOrientation(xx);
            px.wasAddedByNoopNode && !xx.pG().useRightHandedSystem && (wx = wx === Ux.b.ClockWiseSideOrientation ? Ux.b.CounterClockWiseSideOrientation : Ux.b.ClockWiseSideOrientation), this._exportIndices(Px, Px ? (0, Xg.d)(Px, sx.indexCount, sx.indexStart, sx.verticesStart) : sx.verticesCount > 65535, Px ? sx.indexStart : sx.verticesStart, Px ? sx.indexCount : sx.verticesCount, -sx.verticesStart, ax, wx, px, gx);
            for (const xx of Object.values(bx)) this._exportVertexBuffer(xx, kx, sx.verticesStart, sx.verticesCount, px, gx);
            if (Fx) {
              gx.targets = [];
              for (const xx of Fx) gx.targets.push(xx.attributes)
            }
            Zx.primitives.push(gx), this._extensionsPostExportMeshPrimitive(gx)
          }
        if (Fx) {
          Zx.weights = [], Zx.extras || (Zx.extras = {}), Zx.extras.targetNames = [];
          for (const xx of Fx) Zx.weights.push(xx.influence), Zx.extras.targetNames.push(xx.name)
        }
        return gx
      }
    }
    JZ._ExtensionNames = new Array, JZ._ExtensionFactories = {}, JZ._ExtensionOrders = {};
    class QZ {
      static async GLTFAsync(xx, px, gx) {
        gx && gx.exportWithoutWaitingForScene || await xx.whenReadyAsync();
        const Zx = new JZ(xx, gx),
          Px = await Zx.generateGLTFAsync(px.replace(/\.[^/.]+$/, ""));
        return Zx.dispose(), Px
      }
      static async GLBAsync(xx, px, gx) {
        gx && gx.exportWithoutWaitingForScene || await xx.whenReadyAsync();
        const Zx = new JZ(xx, gx),
          Px = await Zx.generateGLBAsync(px.replace(/\.[^/.]+$/, ""));
        return Zx.dispose(), Px
      }
    }
    const KZ = "EXT_mesh_gpu_instancing";

    function WZ(xx, px) {
      const gx = new Float32Array(3 * px);
      for (let Zx = 0; Zx < px; Zx++) gx[3 * Zx + 0] = xx[4 * Zx + 0], gx[3 * Zx + 1] = xx[4 * Zx + 1], gx[3 * Zx + 2] = xx[4 * Zx + 2];
      return gx
    }
    class tZ {
      constructor(xx) {
        this.name = KZ, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(xx, px, gx, Zx, Px, Ux) {
        return await new Promise((xx => {
          if (px && gx instanceof nZ.b && gx.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const xx = Wx.o.Zero(),
              Zx = Wx.d.Identity(),
              bx = Wx.o.One(),
              Fx = gx.thinInstanceGetWorldMatrices(),
              fx = Wx.i.rN[2],
              zx = Wx.i.Quaternion[1],
              kx = Wx.i.rN[3];
            let sx = !1,
              ax = !1,
              wx = !1;
            const Nx = new Float32Array(3 * gx.Tgx),
              lx = new Float32Array(4 * gx.Tgx),
              Ix = new Float32Array(3 * gx.Tgx);
            let cx = 0;
            for (const px of Fx) px.decompose(kx, zx, fx), Px && (ug(fx), ig(zx)), Nx.set(fx.dbx(), 3 * cx), lx.set(zx.normalize().dbx(), 4 * cx), Ix.set(kx.dbx(), 3 * cx), sx = sx || !fx.equalsWithEpsilon(xx), ax = ax || !zx.equalsWithEpsilon(Zx), wx = wx || !kx.equalsWithEpsilon(bx), cx++;
            const vx = {
              attributes: {}
            };
            sx && (vx.attributes.TRANSLATION = this._buildAccessor(Nx, "VEC3", gx.Tgx, Ux)), ax && (vx.attributes.ROTATION = this._buildAccessor(lx, "VEC4", gx.Tgx, Ux)), wx && (vx.attributes.SCALE = this._buildAccessor(Ix, "VEC3", gx.Tgx, Ux));
            let dx = gx._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (dx) {
              const xx = gx.Tgx,
                px = "VEC3";
              gx.hasVertexAlpha && dx.length === 4 * xx ? (this._instanceColorWarned || (Cx.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), dx = WZ(dx, xx)) : dx.length === 4 * xx && (dx = WZ(dx, xx)), dx.length === 3 * xx && (vx.attributes._COLOR_0 = this._buildAccessor(dx, px, xx, Ux))
            }
            px.extensions = px.extensions || {}, px.extensions[KZ] = vx
          }
          xx(px)
        }))
      }
      _buildAccessor(xx, px, gx, Zx) {
        const Px = Zx.createBufferView(xx),
          Ux = Zx.createAccessor(Px, px, 5126, gx);
        return this._exporter._accessors.push(Ux), this._exporter._accessors.length - 1
      }
    }
    let OZ = !1;

    function VZ() {
      OZ || (OZ = !0, JZ.RegisterExtension(KZ, (xx => new tZ(xx))))
    }
    gx(44574);
    VZ();
    var MZ = gx(57285);

    function GZ(xx, px, gx, Zx) {
      const Px = xx;
      let Ux = null,
        bx = null,
        Fx = null,
        fx = null;
      const zx = {},
        kx = px.find((xx => "POSITION" === xx.dracoName));
      if (!kx) throw new Error("Draco: Missing position attribute for encoding.");
      if (!gx) {
        const xx = kx.data.length / kx.size;
        gx = new(xx > 65535 ? Uint32Array : Uint16Array)(xx);
        for (let px = 0; px < xx; px++) gx[px] = px
      }
      try {
        Ux = new Px.Encoder, bx = new Px.MeshBuilder, Fx = new Px.Mesh, bx.AddFacesToMesh(Fx, gx.length / 3, gx);
        const xx = new Map([
          [Float32Array, (xx, px, gx, Zx, Px, Ux) => xx.AddFloatAttribute(px, gx, Zx, Px, Ux)],
          [Uint32Array, (xx, px, gx, Zx, Px, Ux) => xx.AddUInt32Attribute(px, gx, Zx, Px, Ux)],
          [Uint16Array, (xx, px, gx, Zx, Px, Ux) => xx.AddUInt16Attribute(px, gx, Zx, Px, Ux)],
          [Uint8Array, (xx, px, gx, Zx, Px, Ux) => xx.AddUInt8Attribute(px, gx, Zx, Px, Ux)],
          [Int32Array, (xx, px, gx, Zx, Px, Ux) => xx.AddInt32Attribute(px, gx, Zx, Px, Ux)],
          [Int16Array, (xx, px, gx, Zx, Px, Ux) => xx.AddInt16Attribute(px, gx, Zx, Px, Ux)],
          [Int8Array, (xx, px, gx, Zx, Px, Ux) => xx.AddInt8Attribute(px, gx, Zx, Px, Ux)]
        ]);
        for (const gx of px) {
          gx.data instanceof Uint8ClampedArray && (gx.data = new Uint8Array(gx.data));
          const px = xx.get(gx.data.constructor),
            fx = gx.data.length / gx.size;
          zx[gx.kind] = px(bx, Fx, Px[gx.dracoName], fx, gx.size, gx.data), Zx.quantizationBits && Zx.quantizationBits[gx.dracoName] && Ux.SetAttributeQuantization(Px[gx.dracoName], Zx.quantizationBits[gx.dracoName])
        }
        Zx.method && Ux.SetEncodingMethod(Px[Zx.method]), void 0 !== Zx.encodeSpeed && void 0 !== Zx.decodeSpeed && Ux.SetSpeedOptions(Zx.encodeSpeed, Zx.decodeSpeed), fx = new Px.DracoInt8Array;
        const kx = Ux.EncodeMeshToDracoBuffer(Fx, fx);
        if (kx <= 0) throw new Error("Draco: Failed to encode.");
        const sx = new Int8Array(kx);
        for (let px = 0; px < kx; px++) sx[px] = fx.GetValue(px);
        return {
          data: sx,
          attributeIds: zx
        }
      } finally {
        Fx && Px.destroy(Fx), bx && Px.destroy(bx), Ux && Px.destroy(Ux), fx && Px.destroy(fx)
      }
    }

    function SZ() {
      let xx;
      onmessage = px => {
        const gx = px.data;
        switch (gx.id) {
          case "init": {
            gx.url && importScripts(gx.url);
            const px = gx.wasmBinary ? {
              wasmBinary: gx.wasmBinary
            } : {};
            xx = DracoEncoderModule(px), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!xx) throw new Error("Draco: Encoder module is not available.");
            xx.then((xx => {
              const px = GZ(xx, gx.attributes, gx.indices, gx.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: px
              }, px ? [px.data.buffer] : void 0)
            })).catch((xx => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: xx.message
              })
            }))
        }
      }
    }
    class uZ {
      constructor(xx) {
        if (xx.workerPool) return void(this._workerPoolPromise = Promise.resolve(xx.workerPool));
        const px = xx.wasmBinary,
          gx = xx.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Zx = gx && "function" === typeof Worker && "function" === typeof URL,
          Px = Zx || !xx.jsModule,
          Ux = xx.wasmUrl && xx.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Px ? op.e.GetBabylonScriptURL(xx.wasmUrl, !0) : "",
            wasmBinaryPromise: px ? Promise.resolve(px) : op.e.LoadFileAsync(op.e.GetBabylonScriptURL(xx.wasmBinaryUrl, !0))
          } : {
            url: Px ? op.e.GetBabylonScriptURL(xx.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Zx ? this._workerPoolPromise = Ux.wasmBinaryPromise.then((xx => {
          const px = this._getWorkerContent(),
            Zx = URL.createObjectURL(new Blob([px], {
              type: "application/javascript"
            }));
          return new MZ.b(gx, (() => async function(xx, px, gx) {
            return await new Promise(((Zx, Px) => {
              const Ux = px => {
                  xx.removeEventListener("error", Ux), xx.removeEventListener("message", bx), Px(px)
                },
                bx = px => {
                  "initDone" === px.data.id && (xx.removeEventListener("error", Ux), xx.removeEventListener("message", bx), Zx(xx))
                };
              if (xx.addEventListener("error", Ux), xx.addEventListener("message", bx), px) {
                const Zx = px.slice(0);
                xx.postMessage({
                  id: "init",
                  url: gx,
                  wasmBinary: Zx
                }, [Zx])
              } else xx.postMessage({
                id: "init",
                url: gx
              })
            }))
          }(new Worker(Zx), xx, Ux.url)))
        })) : this._modulePromise = Ux.wasmBinaryPromise.then((async px => {
          if (!this._isModuleAvailable() && !xx.jsModule) {
            if (!Ux.url) throw new Error("Draco codec module is not available");
            await op.e.LoadBabylonScriptAsync(Ux.url)
          }
          return await this._createModuleAsync(px, xx.jsModule)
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

    function iZ() {
      const xx = xx => !!xx && "object" === typeof xx;
      for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
      return gx.reduce(((px, gx) => {
        const Zx = Object.keys(gx);
        for (const Px of Zx) {
          const Zx = px[Px],
            Ux = gx[Px];
          Array.isArray(Zx) && Array.isArray(Ux) ? px[Px] = Zx.concat(Ux) : xx(Zx) && xx(Ux) ? px[Px] = iZ(Zx, Ux) : px[Px] = Ux
        }
        return px
      }), {})
    }

    function rZ(xx) {
      return xx === tx.h.PositionKind ? "POSITION" : xx === tx.h.NormalKind ? "NORMAL" : xx === tx.h.ColorKind ? "COLOR" : xx.startsWith(tx.h.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const mZ = {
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
    class EZ extends uZ {
      static get DefaultAvailable() {
        return !!((xx = EZ.DefaultConfiguration).wasmUrl && (xx.wasmBinary || xx.wasmBinaryUrl) && "object" === typeof WebAssembly || xx.fallbackUrl);
        var xx
      }
      static get Default() {
        return EZ._Default ?? (EZ._Default = new EZ), EZ._Default
      }
      static ResetDefault(xx) {
        EZ._Default && (xx || EZ._Default.dispose(), EZ._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(xx, px) {
        return {
          module: await (px || DracoEncoderModule)({
            wasmBinary: xx
          })
        }
      }
      _getWorkerContent() {
        return `${GZ}(${SZ})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EZ.DefaultConfiguration)
      }
      async _encodeAsync(xx, px, gx) {
        const Zx = gx ? iZ(mZ, gx) : mZ;
        if (this._workerPoolPromise) {
          const gx = await this._workerPoolPromise;
          return await new Promise(((Px, Ux) => {
            gx.push(((gx, bx) => {
              const Fx = xx => {
                  gx.removeEventListener("error", Fx), gx.removeEventListener("message", fx), Ux(xx), bx()
                },
                fx = xx => {
                  "encodeMeshSuccess" === xx.data.id ? (gx.removeEventListener("error", Fx), gx.removeEventListener("message", fx), Px(xx.data.encodedMeshData), bx()) : "encodeMeshError" === xx.data.id && (gx.removeEventListener("error", Fx), gx.removeEventListener("message", fx), Ux(new Error(xx.data.errorMessage)), bx())
                };
              gx.addEventListener("error", Fx), gx.addEventListener("message", fx);
              const zx = [];
              for (const px of xx) zx.push(px.data.buffer);
              px && zx.push(px.buffer), gx.postMessage({
                id: "encodeMesh",
                attributes: xx,
                indices: px,
                options: Zx
              }, zx)
            }))
          }))
        }
        if (this._modulePromise) {
          return GZ((await this._modulePromise).module, xx, px, Zx)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(xx, px) {
        if (0 == xx.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        xx instanceof nZ.b && xx.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === px?.method && (Cx.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), px.method = "MESH_SEQUENTIAL_ENCODING");
        const gx = function(xx) {
            let px = xx.qbx(void 0, !0);
            return !px || px instanceof Uint32Array || px instanceof Uint16Array || (px = ((0, Xg.d)(px, px.length) ? Uint32Array : Uint16Array).from(px)), px
          }(xx),
          Zx = function(xx, px) {
            const gx = [];
            for (const Zx of xx.getVerticesDataKinds()) {
              if (px?.includes(Zx)) {
                if (Zx === tx.h.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Px = xx.getVertexBuffer(Zx),
                Ux = Px.getSize(),
                bx = (0, Xg.p)(Px.getData(), Ux, Px.type, Px.byteOffset, Px.byteStride, xx.getTotalVertices(), !0);
              gx.push({
                kind: Zx,
                dracoName: rZ(Zx),
                size: Ux,
                data: bx
              })
            }
            return gx
          }(xx, px?.excludedAttributes);
        return await this._encodeAsync(Zx, gx, px)
      }
    }
    EZ.DefaultConfiguration = {
      wasmUrl: `${op.e._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${op.e._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${op.e._DefaultCdnUrl}/draco_encoder.js`
    }, EZ._Default = null;
    const jZ = "KHR_draco_mesh_compression";
    class RZ {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = jZ, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === xx.options.meshCompressionMethod && EZ.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(xx, px, gx) {
        if (!this.enabled) return;
        if (4 !== xx.mode && 5 !== xx.mode) return void Cx.c.Warn("Cannot compress primitive with mode " + xx.mode + ".");
        const Zx = [],
          Px = [];
        let Ux = null;
        if (void 0 !== xx.indices) {
          const bx = gx[xx.indices],
            Fx = px.getBufferView(bx);
          Ux = px.getData(Fx).slice(), Zx.push(Fx), Px.push(bx)
        }
        const bx = [];
        for (const [kx, sx] of Object.entries(xx.attributes)) {
          const xx = gx[sx],
            Ux = px.getBufferView(xx),
            fx = Mg(xx.type),
            zx = (0, Xg.p)(px.getData(Ux), fx, xx.componentType, xx.byteOffset || 0, Ux.byteStride || (0, Xg.n)(xx.componentType) * fx, xx.count, !0);
          bx.push({
            kind: kx,
            dracoName: (Fx = kx, "POSITION" === Fx ? "POSITION" : "NORMAL" === Fx ? "NORMAL" : Fx.startsWith("COLOR") ? "COLOR" : Fx.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Mg(xx.type),
            data: zx
          }), Zx.push(Ux), Px.push(xx)
        }
        var Fx;
        const fx = {
            method: xx.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          zx = EZ.Default._encodeAsync(bx, Ux, fx).then((gx => {
            const Ux = {
                bufferView: -1,
                attributes: gx.attributeIds
              },
              bx = px.createBufferView(gx.data);
            px.setBufferView(Ux, bx);
            for (const xx of Zx) this._bufferViewsUsed.add(xx);
            for (const xx of Px) this._accessorsUsed.add(xx);
            xx.extensions || (xx.extensions = {}), xx.extensions[jZ] = Ux
          })).catch((xx => {
            Cx.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + xx.message)
          }));
        this._encodePromises.push(zx), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(xx) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((px => {
          xx.getPropertiesWithBufferView(px).every((xx => this._accessorsUsed.has(xx))) && xx.removeBufferView(px)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let AZ = !1;

    function xP() {
      AZ || (AZ = !0, JZ.RegisterExtension(jZ, (xx => new RZ(xx))))
    }
    xP();
    var pP = gx(57002);
    const gP = "KHR_lights_punctual",
      ZP = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      PP = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      UP = Wx.o.Backward();
    class bP {
      constructor(xx) {
        this.name = gP, this.enabled = !0, this.required = !1, this._exporter = xx
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[gP] = this._lights
      }
      async postExportNodeAsync(xx, px, gx, Zx, Px) {
        return await new Promise((Ux => {
          if (!(gx instanceof sZ.c)) return void Ux(px);
          const bx = gx.getTypeID() == sZ.c.LIGHTTYPEID_POINTLIGHT ? "point" : gx.getTypeID() == sZ.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : gx.getTypeID() == sZ.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!bx || !(gx instanceof pP.b)) return Cx.c.Warn(`${xx}: Light ${gx.name} is not supported in ${gP}`), void Ux(px);
          if (gx.falloffType !== sZ.c.FALLOFF_GLTF && Cx.c.Warn(`${xx}: Light falloff for ${gx.name} does not match the ${gP} specification!`), !gx.position.rzx(0, 0, 0)) {
            const xx = Wx.i.rN[0].iJ(gx.position);
            Px && ug(xx), px.translation = xx.dbx()
          }
          if ("point" !== bx) {
            const xx = gx.direction.normalizeToRef(Wx.i.rN[0]);
            Px && ug(xx);
            const Zx = Wx.d.FromUnitVectorsToRef(UP, xx, Wx.i.Quaternion[0]);
            Wx.d.IsIdentity(Zx) || (px.rotation = Zx.dbx())
          }
          const Fx = {
            type: bx,
            name: gx.name,
            color: gx.diffuse.dbx(),
            intensity: gx.intensity,
            range: gx.range
          };
          if (Rg(Fx, ZP), "spot" === bx) {
            const xx = gx;
            Fx.spot = {
              innerConeAngle: xx.innerAngle / 2,
              outerConeAngle: xx.angle / 2
            }, Rg(Fx.spot, PP)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Fx);
          const fx = {
              light: this._lights.lights.length - 1
            },
            zx = gx.parent;
          if (zx && Eg(gx, zx)) {
            const xx = Zx.get(zx);
            if (xx) {
              const gx = this._exporter._nodes[xx];
              return mg(px, gx), gx.extensions || (gx.extensions = {}), gx.extensions[gP] = fx, void Ux(null)
            }
          }
          px.extensions || (px.extensions = {}), px.extensions[gP] = fx, Ux(px)
        }))
      }
    }
    let FP = !1;

    function fP() {
      FP || (FP = !0, JZ.RegisterExtension(gP, (xx => new bP(xx))))
    }
    fP();
    const zP = "KHR_interactivity";
    class kP {
      constructor(xx) {
        this._exporter = xx, this.name = zP, this.enabled = !!xx.options.khrInteractivity, this.required = xx.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var xx, px, gx;
        const Zx = this._exporter.options.khrInteractivity;
        if (!Zx) return;
        const Px = Zx.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: xx => this._exporter._getNodeIndex(xx),
          getAnimationIndex: xx => this._exporter._getAnimationIndex(xx),
          getCameraIndex: xx => this._exporter._getCameraIndex(xx),
          getMaterialIndex: xx => this._exporter._getMaterialIndex(xx),
          getRootIndex: (xx, px) => this._exporter._getRootIndex(xx, px),
          setNodeExtension: (xx, px, gx) => this._exporter._setNodeExtension(xx, px, gx)
        });
        this._exporter._glTF.extensions[zP] = Px;
        for (const Ux of Zx.additionalExtensionsUsed)(xx = this._exporter._glTF).extensionsUsed || (xx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ux) && this._exporter._glTF.extensionsUsed.push(Ux);
        for (const Ux of Zx.additionalExtensionsRequired)(px = this._exporter._glTF).extensionsUsed || (px.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ux) && this._exporter._glTF.extensionsUsed.push(Ux), (gx = this._exporter._glTF).extensionsRequired || (gx.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Ux) && this._exporter._glTF.extensionsRequired.push(Ux)
      }
    }
    let sP = !1;

    function aP() {
      sP || (sP = !0, JZ.RegisterExtension(zP, (xx => new kP(xx)), 200))
    }
    aP();
    const wP = "EXT_lights_area",
      NP = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      lP = {
        aspect: 1
      },
      IP = Wx.o.Backward();
    class cP {
      constructor(xx) {
        this.name = wP, this.enabled = !0, this.required = !1, this._exporter = xx
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[wP] = this._lights
      }
      async postExportNodeAsync(xx, px, gx, Zx, Px) {
        return await new Promise((Ux => {
          if (!(gx instanceof sZ.c)) return void Ux(px);
          const bx = gx.getTypeID() == sZ.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!bx) return Cx.c.Warn(`${xx}: Light ${gx.name} is not supported in ${wP}`), void Ux(px);
          const Fx = gx;
          if (Fx.falloffType !== sZ.c.FALLOFF_GLTF && Cx.c.Warn(`${xx}: Light falloff for ${gx.name} does not match the ${wP} specification!`), !Fx.position.rzx(0, 0, 0)) {
            const xx = Wx.i.rN[0].iJ(Fx.position);
            Px && ug(xx), px.translation = xx.dbx()
          }
          const fx = Wx.o.Forward();
          Px && ug(fx);
          const zx = Wx.d.FromUnitVectorsToRef(IP, fx, Wx.i.Quaternion[0]);
          Wx.d.IsIdentity(zx) || (px.rotation = zx.dbx());
          const kx = {
            type: bx,
            name: Fx.name,
            color: Fx.diffuse.dbx(),
            intensity: Fx.intensity,
            size: Fx.height,
            rect: {
              aspect: Fx.width / Fx.height
            }
          };
          Rg(kx, NP), kx.rect && Rg(kx.rect, lP), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(kx);
          const sx = {
              light: this._lights.lights.length - 1
            },
            ax = gx.parent;
          if (ax && Eg(Fx, ax)) {
            const xx = Zx.get(ax);
            if (xx) {
              const gx = this._exporter._nodes[xx];
              return mg(px, gx), gx.extensions || (gx.extensions = {}), gx.extensions[wP] = sx, void Ux(null)
            }
          }
          px.extensions || (px.extensions = {}), px.extensions[wP] = sx, Ux(px)
        }))
      }
    }
    let vP = !1;

    function dP() {
      vP || (vP = !0, JZ.RegisterExtension(wP, (xx => new cP(xx))))
    }
    dP();
    const YP = "KHR_materials_anisotropy";
    class qP {
      constructor(xx) {
        this.name = YP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof hp) {
          if (gx.anisotropy.isEnabled && !gx.anisotropy.legacy) return gx.anisotropy.texture && Zx.push(gx.anisotropy.texture), Zx
        } else if (gx instanceof Ap && gx.specularRoughnessAnisotropy > 0) {
          const xx = function(xx) {
            const px = xx.specularRoughnessAnisotropyTexture,
              gx = xx.geometryTangentTexture;
            return `${px&&px.getInternalTexture()?px.getInternalTexture().uniqueId:"NoStrength"}_${gx&&gx.getInternalTexture()?gx.getInternalTexture().uniqueId:"NoTangent"}`
          }(gx);
          if (this._anisoTexturesMap[xx]) Zx.push(this._anisoTexturesMap[xx]);
          else {
            const px = await async function(xx) {
              const px = xx.pG(),
                gx = xx.specularRoughnessAnisotropyTexture,
                Zx = xx.geometryTangentTexture;
              return gx || Zx ? await Fg("AnisotropyTexture", kg(Zx ? fg(Zx, 0) : zg(1), Zx ? fg(Zx, 1) : zg(0), gx ? fg(gx, 0) : zg(1)), px) : null
            }(gx);
            px && (Zx.push(px), this._anisoTexturesMap[xx] = px)
          }
          return Zx
        }
        return []
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          var Zx;
          if (gx instanceof hp) {
            if (!gx.anisotropy.isEnabled || gx.anisotropy.legacy) return void xx(px);
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const Zx = this._exporter._materialExporter.getTextureInfo(gx.anisotropy.texture),
              Px = {
                anisotropyStrength: gx.anisotropy.intensity,
                anisotropyRotation: gx.anisotropy.angle,
                anisotropyTexture: Zx ?? void 0
              };
            null !== Px.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(gx), px.extensions[YP] = Px
          } else if (gx instanceof Ap && gx.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, px.extensions = px.extensions || {};
            let Px = gx.specularRoughnessTexture;
            gx._useRoughnessFromMetallicTextureGreen && (Px = gx.baseMetalnessTexture);
            const Ux = this._anisoTexturesMap[gx.id];
            if (!Px && !Ux) {
              let Zx = gx.specularRoughness,
                Px = gx.specularRoughnessAnisotropy;
              if (!gx._useGltfStyleAnisotropy) {
                const xx = function(xx, px) {
                  const gx = xx * xx,
                    Zx = gx * Math.sqrt(2 / (1 + (1 - px) * (1 - px))),
                    Px = (1 - px) * Zx;
                  return {
                    newBaseRoughness: Math.sqrt(Px),
                    newAnisotropyStrength: Math.min(Math.sqrt((Zx - gx) / Math.max(1 - gx, 1e-4)), 1)
                  }
                }(gx.specularRoughness, gx.specularRoughnessAnisotropy);
                Zx = xx.newBaseRoughness, Px = xx.newAnisotropyStrength
              }
              px.pbrMetallicRoughness && (px.pbrMetallicRoughness.roughnessFactor = Zx);
              const Ux = {
                anisotropyStrength: Px,
                anisotropyRotation: gx.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return px.extensions[YP] = Ux, xx(px)
            }
            const bx = Ux ? this._exporter._materialExporter.getTextureInfo(Ux) : null,
              Fx = {
                anisotropyStrength: gx.specularRoughnessAnisotropy,
                anisotropyRotation: gx.geometryTangentAngle,
                anisotropyTexture: bx || void 0,
                extensions: {}
              };
            gx._useGltfStyleAnisotropy || (px.extensions.KHR_materials_openpbr = {}, (Zx = this._exporter._glTF).extensionsUsed || (Zx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(gx), px.extensions[YP] = Fx
          }
          xx(px)
        }))
      }
    }
    let hP = !1;

    function nP() {
      hP || (hP = !0, JZ.RegisterExtension(YP, (xx => new qP(xx))))
    }
    nP();
    const oP = "KHR_materials_clearcoat";

    function LP(xx, px) {
      const gx = new Bx.e(px.name, px.pG());
      return gx._texture = xx, gx.coordinatesIndex = px.coordinatesIndex, px instanceof Bx.e && (gx.uOffset = px.uOffset, gx.vOffset = px.vOffset, gx.uScale = px.uScale, gx.vScale = px.vScale, gx.wAng = px.wAng), gx.wrapU = px.wrapU, gx.wrapV = px.wrapV, gx
    }
    class TP {
      constructor(xx) {
        this.name = oP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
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
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof hp) {
          if (gx.clearCoat.isEnabled) return gx.clearCoat.texture && Zx.push(gx.clearCoat.texture), !gx.clearCoat.useRoughnessFromMainTexture && gx.clearCoat.textureRoughness && Zx.push(gx.clearCoat.textureRoughness), gx.clearCoat.bumpTexture && Zx.push(gx.clearCoat.bumpTexture), Zx
        } else if (gx instanceof Ap && gx.coatWeight > 0) {
          let xx = !1;
          if (gx.coatWeightTexture ? gx.coatRoughnessTexture ? gx._useCoatRoughnessFromGreenChannel && gx.coatWeightTexture.getInternalTexture() === gx.coatRoughnessTexture.getInternalTexture() ? (Zx.push(gx.coatWeightTexture), Zx.push(gx.coatRoughnessTexture)) : xx = !0 : Zx.push(gx.coatWeightTexture) : gx.coatRoughnessTexture && (gx._useCoatRoughnessFromGreenChannel ? Zx.push(gx.coatRoughnessTexture) : xx = !0), xx) {
            const xx = function(xx) {
              const px = xx.coatWeightTexture,
                gx = px && px.getInternalTexture() ? px.getInternalTexture().uniqueId : "NoCoat",
                Zx = xx.coatRoughnessTexture;
              return `${gx}_${Zx&&Zx.getInternalTexture()?Zx.getInternalTexture().uniqueId:"NoRoughness"}`
            }(gx);
            if (!this._cachedInternalTexturesMap[xx]) {
              const px = await async function(xx) {
                const px = xx.pG(),
                  gx = xx.coatWeightTexture,
                  Zx = xx.coatRoughnessTexture;
                return gx || Zx ? (await Fg("CoatTexture", kg(gx ? fg(gx, 0) : zg(1), Zx ? fg(Zx, xx._useCoatRoughnessFromGreenChannel ? 1 : 0) : zg(1)), px)).getInternalTexture() : null
              }(gx);
              px && (this._cachedInternalTexturesMap[xx] = px)
            }
            this._cachedInternalTexturesMap[xx] && (gx.coatWeightTexture && (this._mergedTexturesMap[gx.coatWeightTexture.uniqueId] = LP(this._cachedInternalTexturesMap[xx], gx.coatWeightTexture), Zx.push(this._mergedTexturesMap[gx.coatWeightTexture.uniqueId])), gx.coatRoughnessTexture && (this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId] = LP(this._cachedInternalTexturesMap[xx], gx.coatRoughnessTexture), Zx.push(this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId])))
          }
          return gx.geometryCoatNormalTexture && Zx.push(gx.geometryCoatNormalTexture), Zx
        }
        return []
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof hp) {
            if (!gx.clearCoat.isEnabled) return void xx(px);
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const Zx = this._exporter._materialExporter.getTextureInfo(gx.clearCoat.texture);
            let Px;
            Px = gx.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(gx.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(gx.clearCoat.textureRoughness), gx.clearCoat.isTintEnabled && op.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${gx.name}`), gx.clearCoat.remapF0OnInterfaceChange && op.e.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${gx.name}`);
            const Ux = this._exporter._materialExporter.getTextureInfo(gx.clearCoat.bumpTexture),
              bx = {
                clearcoatFactor: gx.clearCoat.intensity,
                clearcoatTexture: Zx ?? void 0,
                clearcoatRoughnessFactor: gx.clearCoat.roughness,
                clearcoatRoughnessTexture: Px ?? void 0,
                clearcoatNormalTexture: Ux ?? void 0
              };
            null === bx.clearcoatTexture && null === bx.clearcoatRoughnessTexture && null === bx.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[oP] = bx
          } else if (gx instanceof Ap) {
            if (0 == gx.coatWeight) return void xx(px);
            let Zx, Px, Ux, bx;
            this._wasUsed = !0, px.extensions = px.extensions || {}, gx.coatWeightTexture && (Zx = this._mergedTexturesMap[gx.coatWeightTexture.uniqueId], Px = this._exporter._materialExporter.getTextureInfo(Zx)), gx.coatRoughnessTexture && (Ux = this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId], bx = this._exporter._materialExporter.getTextureInfo(Ux)), gx.coatColorTexture && op.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${gx.name}`);
            const Fx = this._exporter._materialExporter.getTextureInfo(gx.geometryCoatNormalTexture),
              fx = {
                clearcoatFactor: gx.coatWeight,
                clearcoatTexture: Px ?? void 0,
                clearcoatRoughnessFactor: gx.coatRoughness,
                clearcoatRoughnessTexture: bx ?? void 0,
                clearcoatNormalTexture: Fx ?? void 0
              };
            null === fx.clearcoatTexture && null === fx.clearcoatRoughnessTexture && null === fx.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[oP] = fx
          }
          xx(px)
        }))
      }
    }
    let CP = !1;

    function HP() {
      CP || (CP = !0, JZ.RegisterExtension(oP, (xx => new TP(xx))))
    }
    HP();
    const BP = "KHR_materials_coat";

    function eP(xx) {
      const px = xx.coatRoughnessAnisotropyTexture,
        gx = xx.geometryCoatTangentTexture;
      return `${px&&px.getInternalTexture()?px.getInternalTexture().uniqueId:"NoStrength"}_${gx&&gx.getInternalTexture()?gx.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function XP(xx, px) {
      const gx = new Bx.e(px.name, px.pG());
      return gx._texture = xx, gx.coordinatesIndex = px.coordinatesIndex, px instanceof Bx.e && (gx.uOffset = px.uOffset, gx.vOffset = px.vOffset, gx.uScale = px.uScale, gx.vScale = px.vScale, gx.wAng = px.wAng), gx.wrapU = px.wrapU, gx.wrapV = px.wrapV, gx
    }
    class yP {
      constructor(xx) {
        this.name = BP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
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
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof hp) {
          if (gx.clearCoat.isEnabled) return gx.clearCoat.texture && Zx.push(gx.clearCoat.texture), !gx.clearCoat.useRoughnessFromMainTexture && gx.clearCoat.textureRoughness && Zx.push(gx.clearCoat.textureRoughness), gx.clearCoat.bumpTexture && Zx.push(gx.clearCoat.bumpTexture), gx.clearCoat.tintTexture && Zx.push(gx.clearCoat.tintTexture), Zx
        } else if (gx instanceof Ap && gx.coatWeight > 0) {
          let xx = !1;
          if (gx.coatWeightTexture ? gx.coatRoughnessTexture ? gx._useCoatRoughnessFromGreenChannel && gx.coatWeightTexture.getInternalTexture() === gx.coatRoughnessTexture.getInternalTexture() ? (Zx.push(gx.coatWeightTexture), Zx.push(gx.coatRoughnessTexture)) : xx = !0 : Zx.push(gx.coatWeightTexture) : gx.coatRoughnessTexture && (gx._useCoatRoughnessFromGreenChannel ? Zx.push(gx.coatRoughnessTexture) : xx = !0), xx) {
            const xx = function(xx) {
              const px = xx.coatWeightTexture,
                gx = px && px.getInternalTexture() ? px.getInternalTexture().uniqueId : "NoCoat",
                Zx = xx.coatRoughnessTexture;
              return `${gx}_${Zx&&Zx.getInternalTexture()?Zx.getInternalTexture().uniqueId:"NoRoughness"}`
            }(gx);
            if (!this._cachedInternalTexturesMap[xx]) {
              const px = await async function(xx) {
                const px = xx.pG(),
                  gx = xx.coatWeightTexture,
                  Zx = xx.coatRoughnessTexture;
                return gx || Zx ? (await Fg("CoatTexture", kg(gx ? fg(gx, 0) : zg(1), Zx ? fg(Zx, xx._useCoatRoughnessFromGreenChannel ? 1 : 0) : zg(1)), px)).getInternalTexture() : null
              }(gx);
              px && (this._cachedInternalTexturesMap[xx] = px)
            }
            this._cachedInternalTexturesMap[xx] && (gx.coatWeightTexture && (this._mergedTexturesMap[gx.coatWeightTexture.uniqueId] = XP(this._cachedInternalTexturesMap[xx], gx.coatWeightTexture), Zx.push(this._mergedTexturesMap[gx.coatWeightTexture.uniqueId])), gx.coatRoughnessTexture && (this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId] = XP(this._cachedInternalTexturesMap[xx], gx.coatRoughnessTexture), Zx.push(this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId])))
          }
          if (gx.geometryCoatNormalTexture && Zx.push(gx.geometryCoatNormalTexture), gx.coatColorTexture && Zx.push(gx.coatColorTexture), gx.coatRoughnessAnisotropy > 0) {
            const xx = eP(gx);
            if (this._mergedTexturesMap[xx]) Zx.push(this._mergedTexturesMap[xx]);
            else {
              const px = await async function(xx) {
                const px = xx.pG(),
                  gx = xx.coatRoughnessAnisotropyTexture,
                  Zx = xx.geometryCoatTangentTexture;
                return gx || Zx ? await Fg("AnisotropyTexture", kg(Zx ? fg(Zx, 0) : zg(1), Zx ? fg(Zx, 1) : zg(0), gx ? fg(gx, 0) : zg(1)), px) : null
              }(gx);
              px && (Zx.push(px), this._mergedTexturesMap[xx] = px)
            }
            return Zx
          }
          return Zx
        }
        return []
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          var Zx;
          if (gx instanceof hp) {
            if (!gx.clearCoat.isEnabled) return void xx(px);
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const Zx = this._exporter._materialExporter.getTextureInfo(gx.clearCoat.texture);
            let Px, Ux;
            Px = gx.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(gx.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(gx.clearCoat.textureRoughness), gx.clearCoat.isTintEnabled && (Ux = this._exporter._materialExporter.getTextureInfo(gx.clearCoat.tintTexture));
            const bx = this._exporter._materialExporter.getTextureInfo(gx.clearCoat.bumpTexture),
              Fx = gx.clearCoat.indexOfRefraction,
              fx = {
                coatFactor: gx.clearCoat.intensity,
                coatTexture: Zx ?? void 0,
                coatRoughnessFactor: gx.clearCoat.roughness,
                coatRoughnessTexture: Px ?? void 0,
                coatNormalTexture: bx ?? void 0,
                coatColorFactor: gx.clearCoat.tintColor.dbx(),
                coatColorTexture: Ux ?? void 0,
                coatIor: 1.5 !== Fx ? Fx : void 0
              };
            null === fx.coatTexture && null === fx.coatRoughnessTexture && null === fx.coatRoughnessTexture && null === fx.coatColorTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[BP] = fx
          } else if (gx instanceof Ap) {
            if (0 == gx.coatWeight) return void xx(px);
            let Px, Ux, bx, Fx;
            this._wasUsed = !0, px.extensions = px.extensions || {}, gx.coatWeightTexture && (Px = this._mergedTexturesMap[gx.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[gx.coatWeightTexture.uniqueId] : gx.coatWeightTexture, Ux = this._exporter._materialExporter.getTextureInfo(Px)), gx.coatRoughnessTexture && (bx = this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[gx.coatRoughnessTexture.uniqueId] : gx.coatRoughnessTexture, Fx = this._exporter._materialExporter.getTextureInfo(bx));
            const fx = this._exporter._materialExporter.getTextureInfo(gx.geometryCoatNormalTexture),
              zx = this._exporter._materialExporter.getTextureInfo(gx.coatColorTexture),
              kx = gx.coatIor,
              sx = gx.coatDarkening,
              ax = gx.coatRoughnessTexture,
              wx = eP(gx),
              Nx = this._mergedTexturesMap[wx];
            let lx, Ix = 0,
              cx = 0;
            if (gx.coatRoughnessAnisotropy > 0) {
              if (ax || Nx) {
                const xx = Nx ? this._exporter._materialExporter.getTextureInfo(Nx) : null;
                Ix = gx.coatRoughnessAnisotropy, cx = gx.geometryCoatTangentAngle, lx = xx || void 0
              } else {
                let xx = gx.coatRoughness,
                  Zx = gx.coatRoughnessAnisotropy;
                if (!gx._useGltfStyleAnisotropy) {
                  const px = function(xx, px) {
                    const gx = xx * xx,
                      Zx = gx * Math.sqrt(2 / (1 + (1 - px) * (1 - px))),
                      Px = (1 - px) * Zx;
                    return {
                      newBaseRoughness: Math.sqrt(Px),
                      newAnisotropyStrength: Math.min(Math.sqrt((Zx - gx) / Math.max(1 - gx, 1e-4)), 1)
                    }
                  }(gx.coatRoughness, gx.coatRoughnessAnisotropy);
                  xx = px.newBaseRoughness, Zx = px.newAnisotropyStrength
                }
                px.pbrMetallicRoughness && (px.pbrMetallicRoughness.roughnessFactor = xx), Ix = Zx, cx = gx.geometryCoatTangentAngle + .5 * Math.PI, lx = void 0
              }
              gx._useGltfStyleAnisotropy || (px.extensions.KHR_materials_openpbr = {}, (Zx = this._exporter._glTF).extensionsUsed || (Zx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const vx = {
              coatFactor: gx.coatWeight,
              coatTexture: Ux ?? void 0,
              coatRoughnessFactor: gx.coatRoughness,
              coatRoughnessTexture: Fx ?? void 0,
              coatNormalTexture: fx ?? void 0,
              coatColorFactor: gx.coatColor.dbx(),
              coatColorTexture: zx ?? void 0,
              coatIor: 1.5 !== kx ? kx : void 0,
              coatDarkeningFactor: 1 !== sx ? sx : void 0,
              coatAnisotropyRotation: cx,
              coatAnisotropyStrength: Ix,
              coatAnisotropyTexture: lx
            };
            null === vx.coatTexture && null === vx.coatRoughnessTexture && null === vx.coatRoughnessTexture && null === vx.coatAnisotropyTexture && null === vx.coatColorTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[BP] = vx
          }
          xx(px)
        }))
      }
    }
    let DP = !1;

    function JP() {
      DP || (DP = !0, JZ.RegisterExtension(BP, (xx => new yP(xx))))
    }
    JP();
    let QP = (() => {
      var xx, px, gx, Zx, Px, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Cx, Hx, Bx, ex, Xx, yx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp, dp;
      let Yp, qp, op, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Op, Vp, Mp, Gp, Sp, ip, rp, mp, Ep, jp, Rp, Ap, xg, pg, gg, Zg, Pg, Ug, bg, Fg, fg, zg, kg, sg, ag, wg, Ng, lg, Ig, cg, vg, dg, Yg, qg, hg, ng, og, Lg, Tg, Cg, Hg, Bg, eg, Xg, yg, Dg, Jg, Qg, Kg, Wg, tg, Og = hp,
        Vg = [],
        Mg = [],
        Gg = [],
        Sg = [],
        ug = [],
        ig = [],
        rg = [],
        mg = [],
        Eg = [],
        jg = [],
        Rg = [],
        Ag = [],
        xZ = [],
        pZ = [],
        gZ = [],
        ZZ = [],
        PZ = [],
        UZ = [],
        bZ = [],
        FZ = [],
        fZ = [],
        zZ = [],
        kZ = [],
        sZ = [],
        aZ = [],
        wZ = [],
        NZ = [],
        lZ = [],
        IZ = [],
        cZ = [],
        vZ = [],
        dZ = [],
        YZ = [],
        qZ = [],
        hZ = [],
        nZ = [],
        oZ = [],
        LZ = [],
        TZ = [],
        CZ = [],
        HZ = [],
        BZ = [],
        eZ = [],
        XZ = [],
        yZ = [],
        DZ = [],
        JZ = [],
        QZ = [],
        KZ = [],
        WZ = [],
        tZ = [],
        OZ = [],
        VZ = [],
        MZ = [],
        GZ = [],
        SZ = [],
        uZ = [],
        iZ = [],
        rZ = [],
        mZ = [],
        EZ = [],
        jZ = [],
        RZ = [],
        AZ = [],
        xP = [],
        pP = [],
        gP = [],
        ZP = [],
        PP = [],
        UP = [],
        bP = [],
        FP = [],
        fP = [],
        zP = [],
        kP = [],
        sP = [],
        aP = [],
        wP = [],
        NP = [],
        lP = [],
        IP = [],
        cP = [],
        vP = [],
        dP = [],
        YP = [],
        qP = [],
        hP = [],
        nP = [],
        oP = [],
        LP = [],
        TP = [],
        CP = [],
        HP = [],
        BP = [],
        eP = [],
        XP = [],
        yP = [],
        DP = [],
        JP = [],
        QP = [],
        KP = [],
        WP = [],
        tP = [],
        OP = [],
        VP = [],
        MP = [],
        GP = [],
        SP = [],
        uP = [],
        iP = [],
        rP = [],
        mP = [],
        EP = [],
        jP = [],
        RP = [],
        AP = [],
        xU = [],
        pU = [],
        gU = [],
        ZU = [],
        PU = [],
        UU = [],
        bU = [],
        FU = [],
        fU = [],
        zU = [],
        kU = [],
        sU = [],
        aU = [],
        wU = [],
        NU = [],
        lU = [],
        IU = [];
      return xx = class extends Og {
        get directIntensity() {
          return (0, Lx.b)(this, px, "f")
        }
        set directIntensity(xx) {
          (0, Lx.d)(this, px, xx, "f")
        }
        get emissiveIntensity() {
          return (0, Lx.b)(this, gx, "f")
        }
        set emissiveIntensity(xx) {
          (0, Lx.d)(this, gx, xx, "f")
        }
        get environmentIntensity() {
          return (0, Lx.b)(this, Zx, "f")
        }
        set environmentIntensity(xx) {
          (0, Lx.d)(this, Zx, xx, "f")
        }
        get specularIntensity() {
          return (0, Lx.b)(this, Px, "f")
        }
        set specularIntensity(xx) {
          (0, Lx.d)(this, Px, xx, "f")
        }
        get disableBumpMap() {
          return (0, Lx.b)(this, bx, "f")
        }
        set disableBumpMap(xx) {
          (0, Lx.d)(this, bx, xx, "f")
        }
        get albedoTexture() {
          return (0, Lx.b)(this, Fx, "f")
        }
        set albedoTexture(xx) {
          (0, Lx.d)(this, Fx, xx, "f")
        }
        get baseWeightTexture() {
          return (0, Lx.b)(this, fx, "f")
        }
        set baseWeightTexture(xx) {
          (0, Lx.d)(this, fx, xx, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, Lx.b)(this, zx, "f")
        }
        set baseDiffuseRoughnessTexture(xx) {
          (0, Lx.d)(this, zx, xx, "f")
        }
        get ambientTexture() {
          return (0, Lx.b)(this, kx, "f")
        }
        set ambientTexture(xx) {
          (0, Lx.d)(this, kx, xx, "f")
        }
        get ambientTextureStrength() {
          return (0, Lx.b)(this, sx, "f")
        }
        set ambientTextureStrength(xx) {
          (0, Lx.d)(this, sx, xx, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, Lx.b)(this, ax, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(xx) {
          (0, Lx.d)(this, ax, xx, "f")
        }
        get opacityTexture() {
          return (0, Lx.b)(this, wx, "f")
        }
        set opacityTexture(xx) {
          (0, Lx.d)(this, wx, xx, "f")
        }
        get reflectionTexture() {
          return (0, Lx.b)(this, Nx, "f")
        }
        set reflectionTexture(xx) {
          (0, Lx.d)(this, Nx, xx, "f")
        }
        get emissiveTexture() {
          return (0, Lx.b)(this, lx, "f")
        }
        set emissiveTexture(xx) {
          (0, Lx.d)(this, lx, xx, "f")
        }
        get reflectivityTexture() {
          return (0, Lx.b)(this, Ix, "f")
        }
        set reflectivityTexture(xx) {
          (0, Lx.d)(this, Ix, xx, "f")
        }
        get metallicTexture() {
          return (0, Lx.b)(this, cx, "f")
        }
        set metallicTexture(xx) {
          (0, Lx.d)(this, cx, xx, "f")
        }
        get metallic() {
          return (0, Lx.b)(this, vx, "f")
        }
        set metallic(xx) {
          (0, Lx.d)(this, vx, xx, "f")
        }
        get roughness() {
          return (0, Lx.b)(this, dx, "f")
        }
        set roughness(xx) {
          (0, Lx.d)(this, dx, xx, "f")
        }
        get metallicF0Factor() {
          return (0, Lx.b)(this, Yx, "f")
        }
        set metallicF0Factor(xx) {
          (0, Lx.d)(this, Yx, xx, "f")
        }
        get metallicReflectanceColor() {
          return (0, Lx.b)(this, qx, "f")
        }
        set metallicReflectanceColor(xx) {
          (0, Lx.d)(this, qx, xx, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, Lx.b)(this, hx, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(xx) {
          (0, Lx.d)(this, hx, xx, "f")
        }
        get metallicReflectanceTexture() {
          return (0, Lx.b)(this, nx, "f")
        }
        set metallicReflectanceTexture(xx) {
          (0, Lx.d)(this, nx, xx, "f")
        }
        get reflectanceTexture() {
          return (0, Lx.b)(this, ox, "f")
        }
        set reflectanceTexture(xx) {
          (0, Lx.d)(this, ox, xx, "f")
        }
        get microSurfaceTexture() {
          return (0, Lx.b)(this, Cx, "f")
        }
        set microSurfaceTexture(xx) {
          (0, Lx.d)(this, Cx, xx, "f")
        }
        get bumpTexture() {
          return (0, Lx.b)(this, Hx, "f")
        }
        set bumpTexture(xx) {
          (0, Lx.d)(this, Hx, xx, "f")
        }
        get lightmapTexture() {
          return (0, Lx.b)(this, Bx, "f")
        }
        set lightmapTexture(xx) {
          (0, Lx.d)(this, Bx, xx, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(xx) {
          this.subSurface.refractionTexture = xx, xx ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, Lx.b)(this, ex, "f")
        }
        set ambientColor(xx) {
          (0, Lx.d)(this, ex, xx, "f")
        }
        get albedoColor() {
          return (0, Lx.b)(this, Xx, "f")
        }
        set albedoColor(xx) {
          (0, Lx.d)(this, Xx, xx, "f")
        }
        get baseWeight() {
          return (0, Lx.b)(this, yx, "f")
        }
        set baseWeight(xx) {
          (0, Lx.d)(this, yx, xx, "f")
        }
        get baseDiffuseRoughness() {
          return (0, Lx.b)(this, Jx, "f")
        }
        set baseDiffuseRoughness(xx) {
          (0, Lx.d)(this, Jx, xx, "f")
        }
        get reflectivityColor() {
          return (0, Lx.b)(this, Qx, "f")
        }
        set reflectivityColor(xx) {
          (0, Lx.d)(this, Qx, xx, "f")
        }
        get reflectionColor() {
          return (0, Lx.b)(this, Kx, "f")
        }
        set reflectionColor(xx) {
          (0, Lx.d)(this, Kx, xx, "f")
        }
        get emissiveColor() {
          return (0, Lx.b)(this, Wx, "f")
        }
        set emissiveColor(xx) {
          (0, Lx.d)(this, Wx, xx, "f")
        }
        get microSurface() {
          return (0, Lx.b)(this, tx, "f")
        }
        set microSurface(xx) {
          (0, Lx.d)(this, tx, xx, "f")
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
          return (0, Lx.b)(this, Ox, "f")
        }
        set useLightmapAsShadowmap(xx) {
          (0, Lx.d)(this, Ox, xx, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, Lx.b)(this, Vx, "f")
        }
        set useAlphaFromAlbedoTexture(xx) {
          (0, Lx.d)(this, Vx, xx, "f")
        }
        get forceAlphaTest() {
          return (0, Lx.b)(this, Mx, "f")
        }
        set forceAlphaTest(xx) {
          (0, Lx.d)(this, Mx, xx, "f")
        }
        get alphaCutOff() {
          return (0, Lx.b)(this, Gx, "f")
        }
        set alphaCutOff(xx) {
          (0, Lx.d)(this, Gx, xx, "f")
        }
        get useSpecularOverAlpha() {
          return (0, Lx.b)(this, Sx, "f")
        }
        set useSpecularOverAlpha(xx) {
          (0, Lx.d)(this, Sx, xx, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, Lx.b)(this, ix, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(xx) {
          (0, Lx.d)(this, ix, xx, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, Lx.b)(this, rx, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(xx) {
          (0, Lx.d)(this, rx, xx, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, Lx.b)(this, mx, "f")
        }
        set useRoughnessFromMetallicTextureGreen(xx) {
          (0, Lx.d)(this, mx, xx, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, Lx.b)(this, Ex, "f")
        }
        set useMetallnessFromMetallicTextureBlue(xx) {
          (0, Lx.d)(this, Ex, xx, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, Lx.b)(this, jx, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(xx) {
          (0, Lx.d)(this, jx, xx, "f")
        }
        get useAmbientInGrayScale() {
          return (0, Lx.b)(this, Rx, "f")
        }
        set useAmbientInGrayScale(xx) {
          (0, Lx.d)(this, Rx, xx, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, Lx.b)(this, Ax, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(xx) {
          (0, Lx.d)(this, Ax, xx, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === hp.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(xx) {
          xx !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? hp.LIGHTFALLOFF_PHYSICAL : hp.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === hp.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(xx) {
          xx !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = xx ? hp.LIGHTFALLOFF_GLTF : hp.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, Lx.b)(this, xp, "f")
        }
        set useRadianceOverAlpha(xx) {
          (0, Lx.d)(this, xp, xx, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, Lx.b)(this, pp, "f")
        }
        set useObjectSpaceNormalMap(xx) {
          (0, Lx.d)(this, pp, xx, "f")
        }
        get useParallax() {
          return (0, Lx.b)(this, gp, "f")
        }
        set useParallax(xx) {
          (0, Lx.d)(this, gp, xx, "f")
        }
        get useParallaxOcclusion() {
          return (0, Lx.b)(this, Zp, "f")
        }
        set useParallaxOcclusion(xx) {
          (0, Lx.d)(this, Zp, xx, "f")
        }
        get parallaxScaleBias() {
          return (0, Lx.b)(this, Pp, "f")
        }
        set parallaxScaleBias(xx) {
          (0, Lx.d)(this, Pp, xx, "f")
        }
        get disableLighting() {
          return (0, Lx.b)(this, Up, "f")
        }
        set disableLighting(xx) {
          (0, Lx.d)(this, Up, xx, "f")
        }
        get forceIrradianceInFragment() {
          return (0, Lx.b)(this, bp, "f")
        }
        set forceIrradianceInFragment(xx) {
          (0, Lx.d)(this, bp, xx, "f")
        }
        get maxSimultaneousLights() {
          return (0, Lx.b)(this, Fp, "f")
        }
        set maxSimultaneousLights(xx) {
          (0, Lx.d)(this, Fp, xx, "f")
        }
        get invertNormalMapX() {
          return (0, Lx.b)(this, fp, "f")
        }
        set invertNormalMapX(xx) {
          (0, Lx.d)(this, fp, xx, "f")
        }
        get invertNormalMapY() {
          return (0, Lx.b)(this, zp, "f")
        }
        set invertNormalMapY(xx) {
          (0, Lx.d)(this, zp, xx, "f")
        }
        get twoSidedLighting() {
          return (0, Lx.b)(this, kp, "f")
        }
        set twoSidedLighting(xx) {
          (0, Lx.d)(this, kp, xx, "f")
        }
        get useAlphaFresnel() {
          return (0, Lx.b)(this, sp, "f")
        }
        set useAlphaFresnel(xx) {
          (0, Lx.d)(this, sp, xx, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, Lx.b)(this, ap, "f")
        }
        set useLinearAlphaFresnel(xx) {
          (0, Lx.d)(this, ap, xx, "f")
        }
        get environmentBRDFTexture() {
          return (0, Lx.b)(this, wp, "f")
        }
        set environmentBRDFTexture(xx) {
          (0, Lx.d)(this, wp, xx, "f")
        }
        get forceNormalForward() {
          return (0, Lx.b)(this, Np, "f")
        }
        set forceNormalForward(xx) {
          (0, Lx.d)(this, Np, xx, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, Lx.b)(this, lp, "f")
        }
        set enableSpecularAntiAliasing(xx) {
          (0, Lx.d)(this, lp, xx, "f")
        }
        get useHorizonOcclusion() {
          return (0, Lx.b)(this, Ip, "f")
        }
        set useHorizonOcclusion(xx) {
          (0, Lx.d)(this, Ip, xx, "f")
        }
        get useRadianceOcclusion() {
          return (0, Lx.b)(this, cp, "f")
        }
        set useRadianceOcclusion(xx) {
          (0, Lx.d)(this, cp, xx, "f")
        }
        get unlit() {
          return (0, Lx.b)(this, vp, "f")
        }
        set unlit(xx) {
          (0, Lx.d)(this, vp, xx, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, Lx.b)(this, dp, "f")
        }
        set applyDecalMapAfterDetailMap(xx) {
          (0, Lx.d)(this, dp, xx, "f")
        }
        constructor(Ux, Tx) {
          super(Ux, Tx, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), px.set(this, ((0, Lx.l)(this, Vg), (0, Lx.l)(this, Mg, 1))), gx.set(this, ((0, Lx.l)(this, Gg), (0, Lx.l)(this, Sg, 1))), Zx.set(this, ((0, Lx.l)(this, ug), (0, Lx.l)(this, ig, 1))), Px.set(this, ((0, Lx.l)(this, rg), (0, Lx.l)(this, mg, 1))), bx.set(this, ((0, Lx.l)(this, Eg), (0, Lx.l)(this, jg, !1))), Fx.set(this, ((0, Lx.l)(this, Rg), (0, Lx.l)(this, Ag, void 0))), fx.set(this, ((0, Lx.l)(this, xZ), (0, Lx.l)(this, pZ, void 0))), zx.set(this, ((0, Lx.l)(this, gZ), (0, Lx.l)(this, ZZ, void 0))), kx.set(this, ((0, Lx.l)(this, PZ), (0, Lx.l)(this, UZ, void 0))), sx.set(this, ((0, Lx.l)(this, bZ), (0, Lx.l)(this, FZ, 1))), ax.set(this, ((0, Lx.l)(this, fZ), (0, Lx.l)(this, zZ, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), wx.set(this, ((0, Lx.l)(this, kZ), (0, Lx.l)(this, sZ, void 0))), Nx.set(this, ((0, Lx.l)(this, aZ), (0, Lx.l)(this, wZ, void 0))), lx.set(this, ((0, Lx.l)(this, NZ), (0, Lx.l)(this, lZ, void 0))), Ix.set(this, ((0, Lx.l)(this, IZ), (0, Lx.l)(this, cZ, void 0))), cx.set(this, ((0, Lx.l)(this, vZ), (0, Lx.l)(this, dZ, void 0))), vx.set(this, ((0, Lx.l)(this, YZ), (0, Lx.l)(this, qZ, void 0))), dx.set(this, ((0, Lx.l)(this, hZ), (0, Lx.l)(this, nZ, void 0))), Yx.set(this, ((0, Lx.l)(this, oZ), (0, Lx.l)(this, LZ, 1))), qx.set(this, ((0, Lx.l)(this, TZ), (0, Lx.l)(this, CZ, ux.b.White()))), hx.set(this, ((0, Lx.l)(this, HZ), (0, Lx.l)(this, BZ, !1))), nx.set(this, ((0, Lx.l)(this, eZ), (0, Lx.l)(this, XZ, void 0))), ox.set(this, ((0, Lx.l)(this, yZ), (0, Lx.l)(this, DZ, void 0))), Cx.set(this, ((0, Lx.l)(this, JZ), (0, Lx.l)(this, QZ, void 0))), Hx.set(this, ((0, Lx.l)(this, KZ), (0, Lx.l)(this, WZ, void 0))), Bx.set(this, ((0, Lx.l)(this, tZ), (0, Lx.l)(this, OZ, void 0))), ex.set(this, ((0, Lx.l)(this, VZ), (0, Lx.l)(this, MZ, new ux.b(0, 0, 0)))), Xx.set(this, ((0, Lx.l)(this, GZ), (0, Lx.l)(this, SZ, new ux.b(1, 1, 1)))), yx.set(this, ((0, Lx.l)(this, uZ), (0, Lx.l)(this, iZ, 1))), Jx.set(this, ((0, Lx.l)(this, rZ), (0, Lx.l)(this, mZ, void 0))), Qx.set(this, ((0, Lx.l)(this, EZ), (0, Lx.l)(this, jZ, new ux.b(1, 1, 1)))), Kx.set(this, ((0, Lx.l)(this, RZ), (0, Lx.l)(this, AZ, new ux.b(1, 1, 1)))), Wx.set(this, ((0, Lx.l)(this, xP), (0, Lx.l)(this, pP, new ux.b(0, 0, 0)))), tx.set(this, ((0, Lx.l)(this, gP), (0, Lx.l)(this, ZP, 1))), Ox.set(this, ((0, Lx.l)(this, PP), (0, Lx.l)(this, UP, !1))), Vx.set(this, ((0, Lx.l)(this, bP), (0, Lx.l)(this, FP, !1))), Mx.set(this, ((0, Lx.l)(this, fP), (0, Lx.l)(this, zP, !1))), Gx.set(this, ((0, Lx.l)(this, kP), (0, Lx.l)(this, sP, .4))), Sx.set(this, ((0, Lx.l)(this, aP), (0, Lx.l)(this, wP, !0))), ix.set(this, ((0, Lx.l)(this, NP), (0, Lx.l)(this, lP, !1))), rx.set(this, ((0, Lx.l)(this, IP), (0, Lx.l)(this, cP, !0))), mx.set(this, ((0, Lx.l)(this, vP), (0, Lx.l)(this, dP, !1))), Ex.set(this, ((0, Lx.l)(this, YP), (0, Lx.l)(this, qP, !1))), jx.set(this, ((0, Lx.l)(this, hP), (0, Lx.l)(this, nP, !1))), Rx.set(this, ((0, Lx.l)(this, oP), (0, Lx.l)(this, LP, !1))), Ax.set(this, ((0, Lx.l)(this, TP), (0, Lx.l)(this, CP, !1))), xp.set(this, ((0, Lx.l)(this, HP), (0, Lx.l)(this, BP, !0))), pp.set(this, ((0, Lx.l)(this, eP), (0, Lx.l)(this, XP, !1))), gp.set(this, ((0, Lx.l)(this, yP), (0, Lx.l)(this, DP, !1))), Zp.set(this, ((0, Lx.l)(this, JP), (0, Lx.l)(this, QP, !1))), Pp.set(this, ((0, Lx.l)(this, KP), (0, Lx.l)(this, WP, .05))), Up.set(this, ((0, Lx.l)(this, tP), (0, Lx.l)(this, OP, !1))), bp.set(this, ((0, Lx.l)(this, VP), (0, Lx.l)(this, MP, !1))), Fp.set(this, ((0, Lx.l)(this, GP), (0, Lx.l)(this, SP, 4))), fp.set(this, ((0, Lx.l)(this, uP), (0, Lx.l)(this, iP, !1))), zp.set(this, ((0, Lx.l)(this, rP), (0, Lx.l)(this, mP, !1))), kp.set(this, ((0, Lx.l)(this, EP), (0, Lx.l)(this, jP, !1))), sp.set(this, ((0, Lx.l)(this, RP), (0, Lx.l)(this, AP, !1))), ap.set(this, ((0, Lx.l)(this, xU), (0, Lx.l)(this, pU, !1))), wp.set(this, ((0, Lx.l)(this, gU), (0, Lx.l)(this, ZU, null))), Np.set(this, ((0, Lx.l)(this, PU), (0, Lx.l)(this, UU, !1))), lp.set(this, ((0, Lx.l)(this, bU), (0, Lx.l)(this, FU, !1))), Ip.set(this, ((0, Lx.l)(this, fU), (0, Lx.l)(this, zU, !0))), cp.set(this, ((0, Lx.l)(this, kU), (0, Lx.l)(this, sU, !0))), vp.set(this, ((0, Lx.l)(this, aU), (0, Lx.l)(this, wU, !1))), dp.set(this, ((0, Lx.l)(this, NU), (0, Lx.l)(this, lU, !1))), (0, Lx.l)(this, IU), this._environmentBRDFTexture = Dx(this.pG())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(px) {
          let gx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Px = np.e.Clone((() => new xx(px, this.pG())), this, {
            cloneTexturesOnlyOnce: gx
          });
          return Px.id = px, Px.name = px, this.stencil.copyTo(Px.stencil), this._clonePlugins(Px, Zx), Px
        }
        serialize() {
          const xx = super.serialize();
          return xx.customType = "BABYLON.PBRMaterial", xx
        }
        static Parse(px, gx, Zx) {
          const Px = np.e.Parse((() => new xx(px.name, gx)), px, gx, Zx);
          return px.stencil && Px.stencil.parse(px.stencil, gx, Zx), Ux.b._ParsePlugins(px, Px, gx, Zx), px.clearCoat && Px.clearCoat.parse(px.clearCoat, gx, Zx), px.anisotropy && Px.anisotropy.parse(px.anisotropy, gx, Zx), px.brdf && Px.brdf.parse(px.brdf, gx, Zx), px.sheen && Px.sheen.parse(px.sheen, gx, Zx), px.subSurface && Px.subSurface.parse(px.subSurface, gx, Zx), px.iridescence && Px.iridescence.parse(px.iridescence, gx, Zx), Px
        }
      }, px = new WeakMap, gx = new WeakMap, Zx = new WeakMap, Px = new WeakMap, bx = new WeakMap, Fx = new WeakMap, fx = new WeakMap, zx = new WeakMap, kx = new WeakMap, sx = new WeakMap, ax = new WeakMap, wx = new WeakMap, Nx = new WeakMap, lx = new WeakMap, Ix = new WeakMap, cx = new WeakMap, vx = new WeakMap, dx = new WeakMap, Yx = new WeakMap, qx = new WeakMap, hx = new WeakMap, nx = new WeakMap, ox = new WeakMap, Cx = new WeakMap, Hx = new WeakMap, Bx = new WeakMap, ex = new WeakMap, Xx = new WeakMap, yx = new WeakMap, Jx = new WeakMap, Qx = new WeakMap, Kx = new WeakMap, Wx = new WeakMap, tx = new WeakMap, Ox = new WeakMap, Vx = new WeakMap, Mx = new WeakMap, Gx = new WeakMap, Sx = new WeakMap, ix = new WeakMap, rx = new WeakMap, mx = new WeakMap, Ex = new WeakMap, jx = new WeakMap, Rx = new WeakMap, Ax = new WeakMap, xp = new WeakMap, pp = new WeakMap, gp = new WeakMap, Zp = new WeakMap, Pp = new WeakMap, Up = new WeakMap, bp = new WeakMap, Fp = new WeakMap, fp = new WeakMap, zp = new WeakMap, kp = new WeakMap, sp = new WeakMap, ap = new WeakMap, wp = new WeakMap, Np = new WeakMap, lp = new WeakMap, Ip = new WeakMap, cp = new WeakMap, vp = new WeakMap, dp = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(Og[Symbol.metadata] ?? null) : void 0;
        Yp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], qp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], op = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Lp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Tp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Cp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Hp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Bp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ep = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], yp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Dp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Jp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Qp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Kp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Wp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], tp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Mp = [(0, Tx.p)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Gp = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ip = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], rp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], mp = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, Tx.C)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty", null)], jp = [(0, Tx.p)("ambient"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Rp = [(0, Tx.p)("albedo"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ap = [(0, Tx.L)("baseWeight"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], xg = [(0, Tx.L)("baseDiffuseRoughness"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], pg = [(0, Tx.p)("reflectivity"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], gg = [(0, Tx.p)("reflection"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Zg = [(0, Tx.p)("emissive"), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Pg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ug = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], bg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Fg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], fg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], zg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], kg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], sg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ag = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], wg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ng = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], lg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Ig = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], cg = [(0, Tx.L)()], vg = [(0, Tx.L)()], dg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Yg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], qg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], hg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], ng = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], og = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsLightsDirty")], Lg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Tg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsLightsDirty")], Cg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Hg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Bg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], eg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Xg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], yg = [(0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Dg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Jg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Qg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Kg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsTexturesDirty")], Wg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], tg = [(0, Tx.L)(), (0, Tx.h)("_markAllSubMeshesAsMiscDirty")], (0, Lx.h)(xx, null, Yp, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "directIntensity" in xx,
            get: xx => xx.directIntensity,
            set: (xx, px) => {
              xx.directIntensity = px
            }
          },
          metadata: px
        }, Mg, Gg), (0, Lx.h)(xx, null, qp, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveIntensity" in xx,
            get: xx => xx.emissiveIntensity,
            set: (xx, px) => {
              xx.emissiveIntensity = px
            }
          },
          metadata: px
        }, Sg, ug), (0, Lx.h)(xx, null, op, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "environmentIntensity" in xx,
            get: xx => xx.environmentIntensity,
            set: (xx, px) => {
              xx.environmentIntensity = px
            }
          },
          metadata: px
        }, ig, rg), (0, Lx.h)(xx, null, Lp, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "specularIntensity" in xx,
            get: xx => xx.specularIntensity,
            set: (xx, px) => {
              xx.specularIntensity = px
            }
          },
          metadata: px
        }, mg, Eg), (0, Lx.h)(xx, null, Tp, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableBumpMap" in xx,
            get: xx => xx.disableBumpMap,
            set: (xx, px) => {
              xx.disableBumpMap = px
            }
          },
          metadata: px
        }, jg, Rg), (0, Lx.h)(xx, null, Cp, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoTexture" in xx,
            get: xx => xx.albedoTexture,
            set: (xx, px) => {
              xx.albedoTexture = px
            }
          },
          metadata: px
        }, Ag, xZ), (0, Lx.h)(xx, null, Hp, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseWeightTexture" in xx,
            get: xx => xx.baseWeightTexture,
            set: (xx, px) => {
              xx.baseWeightTexture = px
            }
          },
          metadata: px
        }, pZ, gZ), (0, Lx.h)(xx, null, Bp, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseRoughnessTexture" in xx,
            get: xx => xx.baseDiffuseRoughnessTexture,
            set: (xx, px) => {
              xx.baseDiffuseRoughnessTexture = px
            }
          },
          metadata: px
        }, ZZ, PZ), (0, Lx.h)(xx, null, ep, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTexture" in xx,
            get: xx => xx.ambientTexture,
            set: (xx, px) => {
              xx.ambientTexture = px
            }
          },
          metadata: px
        }, UZ, bZ), (0, Lx.h)(xx, null, Xp, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTextureStrength" in xx,
            get: xx => xx.ambientTextureStrength,
            set: (xx, px) => {
              xx.ambientTextureStrength = px
            }
          },
          metadata: px
        }, FZ, fZ), (0, Lx.h)(xx, null, yp, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientTextureImpactOnAnalyticalLights" in xx,
            get: xx => xx.ambientTextureImpactOnAnalyticalLights,
            set: (xx, px) => {
              xx.ambientTextureImpactOnAnalyticalLights = px
            }
          },
          metadata: px
        }, zZ, kZ), (0, Lx.h)(xx, null, Dp, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "opacityTexture" in xx,
            get: xx => xx.opacityTexture,
            set: (xx, px) => {
              xx.opacityTexture = px
            }
          },
          metadata: px
        }, sZ, aZ), (0, Lx.h)(xx, null, Jp, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectionTexture" in xx,
            get: xx => xx.reflectionTexture,
            set: (xx, px) => {
              xx.reflectionTexture = px
            }
          },
          metadata: px
        }, wZ, NZ), (0, Lx.h)(xx, null, Qp, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveTexture" in xx,
            get: xx => xx.emissiveTexture,
            set: (xx, px) => {
              xx.emissiveTexture = px
            }
          },
          metadata: px
        }, lZ, IZ), (0, Lx.h)(xx, null, Kp, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectivityTexture" in xx,
            get: xx => xx.reflectivityTexture,
            set: (xx, px) => {
              xx.reflectivityTexture = px
            }
          },
          metadata: px
        }, cZ, vZ), (0, Lx.h)(xx, null, Wp, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicTexture" in xx,
            get: xx => xx.metallicTexture,
            set: (xx, px) => {
              xx.metallicTexture = px
            }
          },
          metadata: px
        }, dZ, YZ), (0, Lx.h)(xx, null, tp, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallic" in xx,
            get: xx => xx.metallic,
            set: (xx, px) => {
              xx.metallic = px
            }
          },
          metadata: px
        }, qZ, hZ), (0, Lx.h)(xx, null, Op, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughness" in xx,
            get: xx => xx.roughness,
            set: (xx, px) => {
              xx.roughness = px
            }
          },
          metadata: px
        }, nZ, oZ), (0, Lx.h)(xx, null, Vp, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicF0Factor" in xx,
            get: xx => xx.metallicF0Factor,
            set: (xx, px) => {
              xx.metallicF0Factor = px
            }
          },
          metadata: px
        }, LZ, TZ), (0, Lx.h)(xx, null, Mp, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicReflectanceColor" in xx,
            get: xx => xx.metallicReflectanceColor,
            set: (xx, px) => {
              xx.metallicReflectanceColor = px
            }
          },
          metadata: px
        }, CZ, HZ), (0, Lx.h)(xx, null, Gp, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useOnlyMetallicFromMetallicReflectanceTexture" in xx,
            get: xx => xx.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (xx, px) => {
              xx.useOnlyMetallicFromMetallicReflectanceTexture = px
            }
          },
          metadata: px
        }, BZ, eZ), (0, Lx.h)(xx, null, Sp, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "metallicReflectanceTexture" in xx,
            get: xx => xx.metallicReflectanceTexture,
            set: (xx, px) => {
              xx.metallicReflectanceTexture = px
            }
          },
          metadata: px
        }, XZ, yZ), (0, Lx.h)(xx, null, ip, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectanceTexture" in xx,
            get: xx => xx.reflectanceTexture,
            set: (xx, px) => {
              xx.reflectanceTexture = px
            }
          },
          metadata: px
        }, DZ, JZ), (0, Lx.h)(xx, null, rp, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "microSurfaceTexture" in xx,
            get: xx => xx.microSurfaceTexture,
            set: (xx, px) => {
              xx.microSurfaceTexture = px
            }
          },
          metadata: px
        }, QZ, KZ), (0, Lx.h)(xx, null, mp, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpTexture" in xx,
            get: xx => xx.bumpTexture,
            set: (xx, px) => {
              xx.bumpTexture = px
            }
          },
          metadata: px
        }, WZ, tZ), (0, Lx.h)(xx, null, Ep, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "lightmapTexture" in xx,
            get: xx => xx.lightmapTexture,
            set: (xx, px) => {
              xx.lightmapTexture = px
            }
          },
          metadata: px
        }, OZ, VZ), (0, Lx.h)(xx, null, jp, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "ambientColor" in xx,
            get: xx => xx.ambientColor,
            set: (xx, px) => {
              xx.ambientColor = px
            }
          },
          metadata: px
        }, MZ, GZ), (0, Lx.h)(xx, null, Rp, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "albedoColor" in xx,
            get: xx => xx.albedoColor,
            set: (xx, px) => {
              xx.albedoColor = px
            }
          },
          metadata: px
        }, SZ, uZ), (0, Lx.h)(xx, null, Ap, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseWeight" in xx,
            get: xx => xx.baseWeight,
            set: (xx, px) => {
              xx.baseWeight = px
            }
          },
          metadata: px
        }, iZ, rZ), (0, Lx.h)(xx, null, xg, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: xx => "baseDiffuseRoughness" in xx,
            get: xx => xx.baseDiffuseRoughness,
            set: (xx, px) => {
              xx.baseDiffuseRoughness = px
            }
          },
          metadata: px
        }, mZ, EZ), (0, Lx.h)(xx, null, pg, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectivityColor" in xx,
            get: xx => xx.reflectivityColor,
            set: (xx, px) => {
              xx.reflectivityColor = px
            }
          },
          metadata: px
        }, jZ, RZ), (0, Lx.h)(xx, null, gg, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "reflectionColor" in xx,
            get: xx => xx.reflectionColor,
            set: (xx, px) => {
              xx.reflectionColor = px
            }
          },
          metadata: px
        }, AZ, xP), (0, Lx.h)(xx, null, Zg, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: xx => "emissiveColor" in xx,
            get: xx => xx.emissiveColor,
            set: (xx, px) => {
              xx.emissiveColor = px
            }
          },
          metadata: px
        }, pP, gP), (0, Lx.h)(xx, null, Pg, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: xx => "microSurface" in xx,
            get: xx => xx.microSurface,
            set: (xx, px) => {
              xx.microSurface = px
            }
          },
          metadata: px
        }, ZP, PP), (0, Lx.h)(xx, null, Ug, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLightmapAsShadowmap" in xx,
            get: xx => xx.useLightmapAsShadowmap,
            set: (xx, px) => {
              xx.useLightmapAsShadowmap = px
            }
          },
          metadata: px
        }, UP, bP), (0, Lx.h)(xx, null, bg, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlphaFromAlbedoTexture" in xx,
            get: xx => xx.useAlphaFromAlbedoTexture,
            set: (xx, px) => {
              xx.useAlphaFromAlbedoTexture = px
            }
          },
          metadata: px
        }, FP, fP), (0, Lx.h)(xx, null, Fg, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceAlphaTest" in xx,
            get: xx => xx.forceAlphaTest,
            set: (xx, px) => {
              xx.forceAlphaTest = px
            }
          },
          metadata: px
        }, zP, kP), (0, Lx.h)(xx, null, fg, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: xx => "alphaCutOff" in xx,
            get: xx => xx.alphaCutOff,
            set: (xx, px) => {
              xx.alphaCutOff = px
            }
          },
          metadata: px
        }, sP, aP), (0, Lx.h)(xx, null, zg, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSpecularOverAlpha" in xx,
            get: xx => xx.useSpecularOverAlpha,
            set: (xx, px) => {
              xx.useSpecularOverAlpha = px
            }
          },
          metadata: px
        }, wP, NP), (0, Lx.h)(xx, null, kg, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMicroSurfaceFromReflectivityMapAlpha" in xx,
            get: xx => xx.useMicroSurfaceFromReflectivityMapAlpha,
            set: (xx, px) => {
              xx.useMicroSurfaceFromReflectivityMapAlpha = px
            }
          },
          metadata: px
        }, lP, IP), (0, Lx.h)(xx, null, sg, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMetallicTextureAlpha" in xx,
            get: xx => xx.useRoughnessFromMetallicTextureAlpha,
            set: (xx, px) => {
              xx.useRoughnessFromMetallicTextureAlpha = px
            }
          },
          metadata: px
        }, cP, vP), (0, Lx.h)(xx, null, ag, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRoughnessFromMetallicTextureGreen" in xx,
            get: xx => xx.useRoughnessFromMetallicTextureGreen,
            set: (xx, px) => {
              xx.useRoughnessFromMetallicTextureGreen = px
            }
          },
          metadata: px
        }, dP, YP), (0, Lx.h)(xx, null, wg, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: xx => "useMetallnessFromMetallicTextureBlue" in xx,
            get: xx => xx.useMetallnessFromMetallicTextureBlue,
            set: (xx, px) => {
              xx.useMetallnessFromMetallicTextureBlue = px
            }
          },
          metadata: px
        }, qP, hP), (0, Lx.h)(xx, null, Ng, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAmbientOcclusionFromMetallicTextureRed" in xx,
            get: xx => xx.useAmbientOcclusionFromMetallicTextureRed,
            set: (xx, px) => {
              xx.useAmbientOcclusionFromMetallicTextureRed = px
            }
          },
          metadata: px
        }, nP, oP), (0, Lx.h)(xx, null, lg, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAmbientInGrayScale" in xx,
            get: xx => xx.useAmbientInGrayScale,
            set: (xx, px) => {
              xx.useAmbientInGrayScale = px
            }
          },
          metadata: px
        }, LP, TP), (0, Lx.h)(xx, null, Ig, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAutoMicroSurfaceFromReflectivityMap" in xx,
            get: xx => xx.useAutoMicroSurfaceFromReflectivityMap,
            set: (xx, px) => {
              xx.useAutoMicroSurfaceFromReflectivityMap = px
            }
          },
          metadata: px
        }, CP, HP), (0, Lx.h)(xx, null, cg, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: xx => "usePhysicalLightFalloff" in xx,
            get: xx => xx.usePhysicalLightFalloff
          },
          metadata: px
        }, null, Vg), (0, Lx.h)(xx, null, vg, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: xx => "useGLTFLightFalloff" in xx,
            get: xx => xx.useGLTFLightFalloff
          },
          metadata: px
        }, null, Vg), (0, Lx.h)(xx, null, dg, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRadianceOverAlpha" in xx,
            get: xx => xx.useRadianceOverAlpha,
            set: (xx, px) => {
              xx.useRadianceOverAlpha = px
            }
          },
          metadata: px
        }, BP, eP), (0, Lx.h)(xx, null, Yg, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "useObjectSpaceNormalMap" in xx,
            get: xx => xx.useObjectSpaceNormalMap,
            set: (xx, px) => {
              xx.useObjectSpaceNormalMap = px
            }
          },
          metadata: px
        }, XP, yP), (0, Lx.h)(xx, null, qg, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: xx => "useParallax" in xx,
            get: xx => xx.useParallax,
            set: (xx, px) => {
              xx.useParallax = px
            }
          },
          metadata: px
        }, DP, JP), (0, Lx.h)(xx, null, hg, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useParallaxOcclusion" in xx,
            get: xx => xx.useParallaxOcclusion,
            set: (xx, px) => {
              xx.useParallaxOcclusion = px
            }
          },
          metadata: px
        }, QP, KP), (0, Lx.h)(xx, null, ng, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: xx => "parallaxScaleBias" in xx,
            get: xx => xx.parallaxScaleBias,
            set: (xx, px) => {
              xx.parallaxScaleBias = px
            }
          },
          metadata: px
        }, WP, tP), (0, Lx.h)(xx, null, og, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableLighting" in xx,
            get: xx => xx.disableLighting,
            set: (xx, px) => {
              xx.disableLighting = px
            }
          },
          metadata: px
        }, OP, VP), (0, Lx.h)(xx, null, Lg, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceIrradianceInFragment" in xx,
            get: xx => xx.forceIrradianceInFragment,
            set: (xx, px) => {
              xx.forceIrradianceInFragment = px
            }
          },
          metadata: px
        }, MP, GP), (0, Lx.h)(xx, null, Tg, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: xx => "maxSimultaneousLights" in xx,
            get: xx => xx.maxSimultaneousLights,
            set: (xx, px) => {
              xx.maxSimultaneousLights = px
            }
          },
          metadata: px
        }, SP, uP), (0, Lx.h)(xx, null, Cg, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertNormalMapX" in xx,
            get: xx => xx.invertNormalMapX,
            set: (xx, px) => {
              xx.invertNormalMapX = px
            }
          },
          metadata: px
        }, iP, rP), (0, Lx.h)(xx, null, Hg, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertNormalMapY" in xx,
            get: xx => xx.invertNormalMapY,
            set: (xx, px) => {
              xx.invertNormalMapY = px
            }
          },
          metadata: px
        }, mP, EP), (0, Lx.h)(xx, null, Bg, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: xx => "twoSidedLighting" in xx,
            get: xx => xx.twoSidedLighting,
            set: (xx, px) => {
              xx.twoSidedLighting = px
            }
          },
          metadata: px
        }, jP, RP), (0, Lx.h)(xx, null, eg, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAlphaFresnel" in xx,
            get: xx => xx.useAlphaFresnel,
            set: (xx, px) => {
              xx.useAlphaFresnel = px
            }
          },
          metadata: px
        }, AP, xU), (0, Lx.h)(xx, null, Xg, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLinearAlphaFresnel" in xx,
            get: xx => xx.useLinearAlphaFresnel,
            set: (xx, px) => {
              xx.useLinearAlphaFresnel = px
            }
          },
          metadata: px
        }, pU, gU), (0, Lx.h)(xx, null, yg, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "environmentBRDFTexture" in xx,
            get: xx => xx.environmentBRDFTexture,
            set: (xx, px) => {
              xx.environmentBRDFTexture = px
            }
          },
          metadata: px
        }, ZU, PU), (0, Lx.h)(xx, null, Dg, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceNormalForward" in xx,
            get: xx => xx.forceNormalForward,
            set: (xx, px) => {
              xx.forceNormalForward = px
            }
          },
          metadata: px
        }, UU, bU), (0, Lx.h)(xx, null, Jg, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: xx => "enableSpecularAntiAliasing" in xx,
            get: xx => xx.enableSpecularAntiAliasing,
            set: (xx, px) => {
              xx.enableSpecularAntiAliasing = px
            }
          },
          metadata: px
        }, FU, fU), (0, Lx.h)(xx, null, Qg, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useHorizonOcclusion" in xx,
            get: xx => xx.useHorizonOcclusion,
            set: (xx, px) => {
              xx.useHorizonOcclusion = px
            }
          },
          metadata: px
        }, zU, kU), (0, Lx.h)(xx, null, Kg, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: xx => "useRadianceOcclusion" in xx,
            get: xx => xx.useRadianceOcclusion,
            set: (xx, px) => {
              xx.useRadianceOcclusion = px
            }
          },
          metadata: px
        }, sU, aU), (0, Lx.h)(xx, null, Wg, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: xx => "unlit" in xx,
            get: xx => xx.unlit,
            set: (xx, px) => {
              xx.unlit = px
            }
          },
          metadata: px
        }, wU, NU), (0, Lx.h)(xx, null, tg, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: xx => "applyDecalMapAfterDetailMap" in xx,
            get: xx => xx.applyDecalMapAfterDetailMap,
            set: (xx, px) => {
              xx.applyDecalMapAfterDetailMap = px
            }
          },
          metadata: px
        }, lU, IU), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx.PBRMATERIAL_OPAQUE = hp.PBRMATERIAL_OPAQUE, xx.PBRMATERIAL_ALPHATEST = hp.PBRMATERIAL_ALPHATEST, xx.PBRMATERIAL_ALPHABLEND = hp.PBRMATERIAL_ALPHABLEND, xx.PBRMATERIAL_ALPHATESTANDBLEND = hp.PBRMATERIAL_ALPHATESTANDBLEND, xx.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = hp.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, xx
    })();
    const KP = "KHR_materials_diffuse_transmission";

    function WP(xx, px) {
      const gx = px.subSurface;
      let Zx = null;
      return gx.translucencyIntensityTexture ? Zx = gx.translucencyIntensityTexture : gx.thicknessTexture && gx.useMaskFromThicknessTexture && (Zx = gx.thicknessTexture), Zx && !gx.useGltfStyleTextures ? (Cx.c.Warn(`${xx}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${px.name}`, 1), null) : Zx
    }
    class tP {
      constructor(xx) {
        this.name = KP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof QP && this._isExtensionEnabled(gx)) {
          const px = WP(xx, gx);
          return px && Zx.push(px), gx.subSurface.translucencyColorTexture && Zx.push(gx.subSurface.translucencyColorTexture), Zx
        }
        return Zx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const px = xx.subSurface;
        return !!px.isTranslucencyEnabled && (!xx.unlit && !px.useAlbedoToTintTranslucency && px.useGltfStyleTextures && 1 === px.volumeIndexOfRefraction && 0 === px.minimumThickness && 0 === px.maximumThickness)
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((Zx => {
          if (gx instanceof QP && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            const Zx = gx.subSurface,
              Px = WP(xx, gx),
              Ux = 0 == Zx.translucencyIntensity ? void 0 : Zx.translucencyIntensity,
              bx = this._exporter._materialExporter.getTextureInfo(Px) ?? void 0,
              Fx = !Zx.translucencyColor || Zx.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Zx.translucencyColor.dbx(),
              fx = this._exporter._materialExporter.getTextureInfo(Zx.translucencyColorTexture) ?? void 0,
              zx = {
                diffuseTransmissionFactor: Ux,
                diffuseTransmissionTexture: bx,
                diffuseTransmissionColorFactor: Fx,
                diffuseTransmissionColorTexture: fx
              };
            (bx || fx) && this._exporter._materialNeedsUVsSet.add(gx), px.extensions = px.extensions || {}, px.extensions[KP] = zx
          }
          Zx(px)
        }))
      }
    }
    let OP = !1;

    function VP() {
      OP || (OP = !0, JZ.RegisterExtension(KP, (xx => new tP(xx))))
    }
    VP();
    const MP = "KHR_materials_dispersion";
    class GP {
      constructor() {
        this.name = MP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const px = xx.subSurface;
        return !(!px.isRefractionEnabled && !px.isDispersionEnabled)
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof QP && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            const xx = {
              dispersion: gx.subSurface.dispersion
            };
            px.extensions = px.extensions || {}, px.extensions[MP] = xx
          }
          xx(px)
        }))
      }
    }
    let SP = !1;

    function uP() {
      SP || (SP = !0, JZ.RegisterExtension(MP, (() => new GP)))
    }
    uP();
    const iP = "KHR_materials_emissive_strength";
    class rP {
      constructor() {
        this.name = iP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(xx, px, gx) {
        return await new Promise((xx => {
          if (!(gx instanceof QP)) return xx(px);
          const Zx = gx.emissiveColor.scale(gx.emissiveIntensity),
            Px = Math.max(...Zx.dbx());
          if (Px > 1) {
            px.emissiveFactor = Zx.scale(1 / Px).dbx(), this._wasUsed = !0;
            const xx = {
              emissiveStrength: Px
            };
            px.extensions || (px.extensions = {}), px.extensions[iP] = xx
          } else px.emissiveFactor = Zx.dbx();
          return xx(px)
        }))
      }
    }
    let mP = !1;

    function EP() {
      mP || (mP = !0, JZ.RegisterExtension(iP, (() => new rP)))
    }
    EP();
    const jP = "KHR_materials_ior";
    class RP {
      constructor() {
        this.name = jP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(xx) {
        return !xx.unlit && (xx instanceof Ap ? 1.5 != xx.specularIor : xx instanceof QP && (void 0 != xx.indexOfRefraction && 1.5 != xx.indexOfRefraction))
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof QP && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            const xx = {
              ior: gx.indexOfRefraction
            };
            px.extensions = px.extensions || {}, px.extensions[jP] = xx
          } else if (gx instanceof Ap && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            const xx = {
              ior: gx.specularIor
            };
            px.extensions = px.extensions || {}, px.extensions[jP] = xx
          }
          xx(px)
        }))
      }
    }
    let AP = !1;

    function xU() {
      AP || (AP = !0, JZ.RegisterExtension(jP, (() => new RP)))
    }
    xU();
    const pU = "KHR_materials_iridescence";
    class gU {
      constructor(xx) {
        this.name = pU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof hp) {
          if (gx.iridescence.isEnabled) return gx.iridescence.texture && Zx.push(gx.iridescence.texture), gx.iridescence.thicknessTexture && gx.iridescence.thicknessTexture !== gx.iridescence.texture && Zx.push(gx.iridescence.thicknessTexture), Zx
        } else if (gx instanceof Ap && gx.thinFilmWeight > 0) return gx.thinFilmWeightTexture && Zx.push(gx.thinFilmWeightTexture), gx.thinFilmThicknessTexture && gx.thinFilmThicknessTexture !== gx.thinFilmWeightTexture && Zx.push(gx.thinFilmThicknessTexture), Zx;
        return []
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof hp) {
            if (!gx.iridescence.isEnabled) return void xx(px);
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const Zx = this._exporter._materialExporter.getTextureInfo(gx.iridescence.texture),
              Px = this._exporter._materialExporter.getTextureInfo(gx.iridescence.thicknessTexture),
              Ux = {
                iridescenceFactor: gx.iridescence.intensity,
                iridescenceIor: gx.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: gx.iridescence.minimumThickness,
                iridescenceThicknessMaximum: gx.iridescence.maximumThickness,
                iridescenceTexture: Zx ?? void 0,
                iridescenceThicknessTexture: Px ?? void 0
              };
            null === Ux.iridescenceTexture && null === Ux.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[pU] = Ux
          } else if (gx instanceof Ap) {
            if (gx.thinFilmWeight <= 0) return void xx(px);
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const Zx = this._exporter._materialExporter.getTextureInfo(gx.thinFilmWeightTexture),
              Px = this._exporter._materialExporter.getTextureInfo(gx.thinFilmThicknessTexture),
              Ux = {
                iridescenceFactor: gx.thinFilmWeight,
                iridescenceIor: gx.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * gx.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * gx.thinFilmThickness,
                iridescenceTexture: Zx ?? void 0,
                iridescenceThicknessTexture: Px ?? void 0
              };
            null === Ux.iridescenceTexture && null === Ux.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[pU] = Ux
          }
          xx(px)
        }))
      }
    }
    let ZU = !1;

    function PU() {
      ZU || (ZU = !0, JZ.RegisterExtension(pU, (xx => new gU(xx))))
    }
    PU();
    const UU = "KHR_materials_sheen";
    class bU {
      constructor(xx) {
        this.name = UU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        return gx instanceof QP && gx.sheen.isEnabled && gx.sheen.texture ? [gx.sheen.texture] : []
      }
      async postExportMaterialAsync(xx, px, gx) {
        return await new Promise((xx => {
          if (gx instanceof QP) {
            if (!gx.sheen.isEnabled) return void xx(px);
            this._wasUsed = !0, null == px.extensions && (px.extensions = {});
            const Zx = {
              sheenColorFactor: gx.sheen.color.dbx(),
              sheenRoughnessFactor: gx.sheen.roughness ?? 0
            };
            null === Zx.sheenColorTexture && null === Zx.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(gx), gx.sheen.texture && (Zx.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(gx.sheen.texture) ?? void 0), gx.sheen.textureRoughness && !gx.sheen.useRoughnessFromMainTexture ? Zx.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(gx.sheen.textureRoughness) ?? void 0 : gx.sheen.texture && gx.sheen.useRoughnessFromMainTexture && (Zx.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(gx.sheen.texture) ?? void 0), px.extensions[UU] = Zx
          }
          xx(px)
        }))
      }
    }
    let FU = !1;

    function fU() {
      FU || (FU = !0, JZ.RegisterExtension(UU, (xx => new bU(xx))))
    }
    fU();
    const zU = "KHR_materials_fuzz";

    function kU(xx, px) {
      const gx = new Bx.e(px.name, px.pG());
      return gx._texture = xx, gx.coordinatesIndex = px.coordinatesIndex, px instanceof Bx.e && (gx.uOffset = px.uOffset, gx.vOffset = px.vOffset, gx.uScale = px.uScale, gx.vScale = px.vScale, gx.wAng = px.wAng), gx.wrapU = px.wrapU, gx.wrapV = px.wrapV, gx
    }
    class sU {
      constructor(xx) {
        this.name = zU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = xx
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
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        if (gx instanceof Ap) {
          const xx = [];
          if (gx.fuzzWeight > 0) {
            gx.fuzzWeightTexture && xx.push(gx.fuzzWeightTexture);
            let px = !1;
            if (gx.fuzzRoughnessTexture && (gx._useFuzzRoughnessFromTextureAlpha ? xx.push(gx.fuzzRoughnessTexture) : px = !0), gx.fuzzColorTexture && !px && xx.push(gx.fuzzColorTexture), px) {
              const px = function(xx) {
                const px = xx.fuzzColorTexture,
                  gx = px && px.getInternalTexture() ? px.getInternalTexture().uniqueId : "NoFuzzColor",
                  Zx = xx.fuzzRoughnessTexture;
                return `FuzzColor_${gx}_FuzzRoughness_${Zx&&Zx.getInternalTexture()?Zx.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(gx);
              if (!this._cachedInternalTexturesMap[px]) {
                const xx = await async function(xx) {
                  const px = xx.pG(),
                    gx = xx.fuzzColorTexture,
                    Zx = xx.fuzzRoughnessTexture;
                  return gx || Zx ? (await Fg("FuzzTexture", kg(gx ? fg(gx, 0) : zg(1), gx ? fg(gx, 1) : zg(1), gx ? fg(gx, 2) : zg(1), Zx ? fg(Zx, xx._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : zg(1)), px)).getInternalTexture() : null
                }(gx);
                xx && (this._cachedInternalTexturesMap[px] = xx)
              }
              this._cachedInternalTexturesMap[px] && (gx.fuzzColorTexture && (this._mergedTexturesMap[gx.fuzzColorTexture.uniqueId] = kU(this._cachedInternalTexturesMap[px], gx.fuzzColorTexture), xx.push(this._mergedTexturesMap[gx.fuzzColorTexture.uniqueId])), gx.fuzzRoughnessTexture && (this._mergedTexturesMap[gx.fuzzRoughnessTexture.uniqueId] = kU(this._cachedInternalTexturesMap[px], gx.fuzzRoughnessTexture), xx.push(this._mergedTexturesMap[gx.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return xx
        }
        return []
      }
      async postExportMaterialAsync(xx, px, gx) {
        return await new Promise((xx => {
          if (gx instanceof Ap) {
            if (0 == gx.fuzzWeight) return void xx(px);
            this._wasUsed = !0, null == px.extensions && (px.extensions = {});
            const Zx = {
              fuzzFactor: gx.fuzzWeight,
              fuzzColorFactor: gx.fuzzColor.dbx(),
              fuzzRoughnessFactor: gx.fuzzRoughness
            };
            let Px, Ux;
            gx.fuzzWeightTexture && (Zx.fuzzTexture = this._exporter._materialExporter.getTextureInfo(gx.fuzzWeightTexture) ?? void 0), gx.fuzzColorTexture && (Px = this._mergedTexturesMap[gx.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[gx.fuzzColorTexture.uniqueId] : gx.fuzzColorTexture, Zx.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Px) ?? void 0), gx.fuzzRoughnessTexture && (Ux = this._mergedTexturesMap[gx.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[gx.fuzzRoughnessTexture.uniqueId] : gx.fuzzRoughnessTexture, Zx.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ux) ?? void 0), null === Zx.fuzzColorTexture && null === Zx.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(gx), px.extensions[zU] = Zx
          }
          xx(px)
        }))
      }
    }
    let aU = !1;

    function wU() {
      aU || (aU = !0, JZ.RegisterExtension(zU, (xx => new sU(xx))))
    }
    wU();
    const NU = "KHR_materials_specular";
    class lU {
      constructor(xx) {
        this.name = NU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        return gx instanceof QP && this._isExtensionEnabled(gx) ? (gx.metallicReflectanceTexture && Zx.push(gx.metallicReflectanceTexture), gx.reflectanceTexture && Zx.push(gx.reflectanceTexture), Zx) : Zx
      }
      _isExtensionEnabled(xx) {
        return !xx.unlit && (void 0 != xx.metallicF0Factor && 1 != xx.metallicF0Factor || void 0 != xx.metallicReflectanceColor && !xx.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(xx))
      }
      _hasTexturesExtension(xx) {
        return null != xx.metallicReflectanceTexture || null != xx.reflectanceTexture
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          var Zx;
          if (gx instanceof QP && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0, px.extensions = px.extensions || {};
            const xx = this._exporter._materialExporter.getTextureInfo(gx.metallicReflectanceTexture) ?? void 0,
              Zx = this._exporter._materialExporter.getTextureInfo(gx.reflectanceTexture) ?? void 0,
              Px = {
                specularFactor: 1 == gx.metallicF0Factor ? void 0 : gx.metallicF0Factor,
                specularTexture: xx,
                specularColorFactor: gx.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : gx.metallicReflectanceColor.dbx(),
                specularColorTexture: Zx
              };
            this._hasTexturesExtension(gx) && this._exporter._materialNeedsUVsSet.add(gx), px.extensions[NU] = Px
          } else if (gx instanceof Ap) {
            px.extensions = px.extensions || {};
            const Px = this._exporter._materialExporter.getTextureInfo(gx.specularWeightTexture) ?? void 0,
              Ux = this._exporter._materialExporter.getTextureInfo(gx.specularColorTexture) ?? void 0,
              bx = 1 == gx.specularWeight ? void 0 : gx.specularWeight,
              Fx = gx.specularColor.equalsFloats(1, 1, 1) ? void 0 : gx.specularColor.dbx();
            if (!Ux && !Px && void 0 === bx && void 0 === Fx) return xx(px);
            this._wasUsed = !0;
            const fx = {
                specularEdgeColorEnabled: !0
              },
              zx = {
                specularFactor: bx,
                specularTexture: Px,
                specularColorFactor: Fx,
                specularColorTexture: Ux,
                extensions: {}
              };
            zx.extensions.EXT_materials_specular_edge_color = fx, (Zx = this._exporter._glTF).extensionsUsed || (Zx.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Px || Ux) && this._exporter._materialNeedsUVsSet.add(gx), px.extensions[NU] = zx
          }
          xx(px)
        }))
      }
    }
    let IU = !1;

    function cU() {
      IU || (IU = !0, JZ.RegisterExtension(NU, (xx => new lU(xx))))
    }
    cU();
    const vU = "KHR_materials_transmission";
    class dU {
      constructor(xx) {
        this.name = vU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof QP) {
          if (this._isExtensionEnabled(gx)) return gx.subSurface.refractionIntensityTexture && gx.subSurface.useGltfStyleTextures && Zx.push(gx.subSurface.refractionIntensityTexture), Zx
        } else gx instanceof Ap && (gx.transmissionWeight > 0 && gx.transmissionWeightTexture && (Zx.push(gx.transmissionWeightTexture), gx.transmissionColorTexture && Zx.push(gx.transmissionColorTexture)), gx.subsurfaceWeight > 0 && gx.subsurfaceWeightTexture && Zx.push(gx.subsurfaceWeightTexture));
        return Zx
      }
      _isExtensionEnabled(xx) {
        if (xx instanceof Ap && !xx.unlit) return xx.transmissionWeight > 0 || xx.subsurfaceWeight > 0;
        if (xx instanceof QP && !xx.unlit) {
          const px = xx.subSurface;
          return px.isRefractionEnabled && void 0 != px.refractionIntensity && 0 != px.refractionIntensity || null != px.refractionIntensityTexture && px.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(xx, px, gx) {
        if (!this._isExtensionEnabled(gx)) return px;
        if (gx instanceof QP) {
          this._wasUsed = !0;
          const Zx = gx.subSurface,
            Px = {
              transmissionFactor: 0 === Zx.refractionIntensity ? void 0 : Zx.refractionIntensity
            };
          if (Zx.refractionIntensityTexture)
            if (Zx.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(gx);
              const xx = this._exporter._materialExporter.getTextureInfo(Zx.refractionIntensityTexture);
              xx && (Px.transmissionTexture = xx)
            } else Cx.c.Warn(`${xx}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          px.extensions || (px.extensions = {}), px.extensions[vU] = Px
        } else if (gx instanceof Ap) {
          this._wasUsed = !0;
          const xx = {
            transmissionFactor: (1 - gx.transmissionWeight) * gx.subsurfaceWeight + gx.transmissionWeight
          };
          if (gx.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(gx);
            const px = this._exporter._materialExporter.getTextureInfo(gx.transmissionWeightTexture);
            px && (xx.transmissionTexture = px)
          } else if (gx.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(gx);
            const px = this._exporter._materialExporter.getTextureInfo(gx.subsurfaceWeightTexture);
            px && (xx.transmissionTexture = px)
          }
          if (0 == gx.transmissionDepth && (!gx.transmissionColor.equals(ux.b.White()) || gx.transmissionColorTexture) && px.pbrMetallicRoughness && (px.pbrMetallicRoughness.baseColorFactor || (px.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), px.pbrMetallicRoughness.baseColorFactor[0] *= gx.transmissionColor.r, px.pbrMetallicRoughness.baseColorFactor[1] *= gx.transmissionColor.g, px.pbrMetallicRoughness.baseColorFactor[2] *= gx.transmissionColor.b, gx.transmissionColorTexture && !px.pbrMetallicRoughness.baseColorTexture)) {
            const xx = this._exporter._materialExporter.getTextureInfo(gx.transmissionColorTexture);
            xx && (px.pbrMetallicRoughness.baseColorTexture = xx, this._exporter._materialNeedsUVsSet.add(gx))
          }
          px.extensions || (px.extensions = {}), px.extensions[vU] = xx
        }
        return px
      }
    }
    let YU = !1;

    function qU() {
      YU || (YU = !0, JZ.RegisterExtension(vU, (xx => new dU(xx))))
    }
    qU();
    var hU = gx(44372);
    const nU = "KHR_materials_unlit";
    class oU {
      constructor() {
        this.name = nU, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          let Zx = !1;
          gx instanceof QP ? Zx = gx.unlit : gx instanceof hU.f && (Zx = gx.disableLighting), Zx && (this._wasUsed = !0, null == px.extensions && (px.extensions = {}), px.extensions[nU] = {}), xx(px)
        }))
      }
    }
    let LU = !1;

    function TU() {
      LU || (LU = !0, JZ.RegisterExtension(nU, (() => new oU)))
    }
    TU();
    const CU = "KHR_materials_volume";
    class HU {
      constructor(xx) {
        this.name = CU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof QP) {
          if (this._isExtensionEnabled(gx)) return gx.subSurface.thicknessTexture && Zx.push(gx.subSurface.thicknessTexture), Zx
        } else gx instanceof Ap && (gx.transmissionWeight > 0 || gx.subsurfaceWeight > 0) && gx.geometryThicknessTexture && Zx.push(gx.geometryThicknessTexture);
        return Zx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const px = xx.subSurface;
        return !(!px.isRefractionEnabled && !px.isTranslucencyEnabled) && (void 0 != px.maximumThickness && 0 != px.maximumThickness || void 0 != px.tintColorAtDistance && px.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != px.tintColor && px.tintColor != ux.b.White() || this._hasTexturesExtension(xx))
      }
      _hasTexturesExtension(xx) {
        return null != xx.subSurface.thicknessTexture
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof QP && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            const xx = gx.subSurface,
              Zx = {
                thicknessFactor: 0 == xx.maximumThickness ? void 0 : xx.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(xx.thicknessTexture) ?? void 0,
                attenuationDistance: xx.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : xx.tintColorAtDistance,
                attenuationColor: xx.tintColor.equalsFloats(1, 1, 1) ? void 0 : xx.tintColor.dbx()
              };
            this._hasTexturesExtension(gx) && this._exporter._materialNeedsUVsSet.add(gx), px.extensions = px.extensions || {}, px.extensions[CU] = Zx
          } else if (gx instanceof Ap) {
            const xx = gx.transmissionWeight > 0 && !gx.geometryThinWalled,
              Zx = gx.subsurfaceWeight > 0 && !gx.geometryThinWalled;
            if (xx || Zx) {
              this._wasUsed = !0;
              const Px = gx.geometryThickness,
                Ux = this._exporter._materialExporter.getTextureInfo(gx.geometryThicknessTexture) ?? void 0;
              let bx;
              Ux && this._exporter._materialNeedsUVsSet.add(gx);
              const Fx = ux.b.White().dbx();
              if (xx && gx.transmissionDepth > 0) {
                const xx = 1 / gx.transmissionDepth;
                let px = new Wx.o(-Math.log(gx.transmissionColor.r) * xx, -Math.log(gx.transmissionColor.g) * xx, -Math.log(gx.transmissionColor.b) * xx);
                const Zx = new Wx.o(gx.transmissionScatter.r * xx, gx.transmissionScatter.g * xx, gx.transmissionScatter.b * xx),
                  Px = px.subtract(Zx),
                  Ux = Math.min(Px.x, Px.y, Px.z);
                Ux < 0 && (Px.x = Px.x - Ux, Px.y = Px.y - Ux, Px.z = Px.z - Ux), px = Px.add(Zx);
                bx = 1 / Math.max(px.x, px.y, px.z), Fx[0] = Math.exp(-px.x * bx), Fx[1] = Math.exp(-px.y * bx), Fx[2] = Math.exp(-px.z * bx)
              } else bx = Number.MAX_VALUE, Fx[0] = 1, Fx[1] = 1, Fx[2] = 1;
              let fx = 1;
              const zx = ux.b.White().dbx();
              if (Zx) {
                const xx = gx.subsurfaceRadius,
                  px = gx.subsurfaceRadiusScale,
                  Zx = new Wx.o(px.r, px.g, px.b).multiplyByFloats(xx, xx, xx),
                  Px = new Wx.o(1 / Math.max(Zx.x, 1e-6), 1 / Math.max(Zx.y, 1e-6), 1 / Math.max(Zx.z, 1e-6));
                fx = 1 / Math.max(Px.x, Px.y, Px.z), zx[0] = Math.exp(-Px.x * fx), zx[1] = Math.exp(-Px.y * fx), zx[2] = Math.exp(-Px.z * fx)
              }
              const kx = (1 - gx.transmissionWeight) * gx.subsurfaceWeight,
                sx = kx + gx.transmissionWeight,
                ax = 1 / Math.max(sx, 1e-6),
                wx = gx.transmissionWeight * ax,
                Nx = kx * ax,
                lx = Fx.map(((xx, px) => xx * wx + zx[px] * Nx)),
                Ix = {
                  thicknessFactor: Px,
                  thicknessTexture: Ux,
                  attenuationDistance: bx * wx + fx * Nx,
                  attenuationColor: lx
                };
              px.extensions = px.extensions || {}, px.extensions[CU] = Ix
            }
          }
          xx(px)
        }))
      }
    }
    let BU = !1;

    function eU() {
      BU || (BU = !0, JZ.RegisterExtension(CU, (xx => new HU(xx))))
    }
    eU();
    const XU = "KHR_materials_volume_scatter";
    class yU {
      constructor(xx) {
        this.name = XU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        return gx instanceof Ap && (gx.transmissionWeight > 0 && gx.transmissionScatterTexture && Zx.push(gx.transmissionScatterTexture), gx.subsurfaceWeight > 0 && gx.subsurfaceColorTexture && Zx.push(gx.subsurfaceColorTexture)), Zx
      }
      _isExtensionEnabled(xx) {
        if (xx.unlit) return !1;
        const px = xx.transmissionWeight > 0 && !xx.geometryThinWalled && xx.transmissionDepth > 0 && !xx.transmissionScatter.equals(ux.b.Black()),
          gx = xx.subsurfaceWeight > 0 && !xx.geometryThinWalled;
        return !(!px && !gx)
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          if (gx instanceof Ap && this._isExtensionEnabled(gx)) {
            this._wasUsed = !0;
            let xx = Wx.o.Zero(),
              Zx = 0;
            if (gx.transmissionWeight > 0) {
              xx = function(xx) {
                const px = new Wx.o(Math.sqrt(1 - xx.x), Math.sqrt(1 - xx.y), Math.sqrt(1 - xx.z)),
                  gx = new Wx.o(1, 1, 1),
                  Zx = gx.subtract(px),
                  Px = gx.subtract(new Wx.o(.139, .139, .139).multiplyInPlace(px)),
                  Ux = gx.add(new Wx.o(1.17, 1.17, 1.17).multiplyInPlace(px));
                return Zx.multiplyInPlace(Px).divideInPlace(Ux)
              }(new Wx.o(gx.transmissionScatter.r, gx.transmissionScatter.g, gx.transmissionScatter.b)), Zx = gx.transmissionScatterAnisotropy
            }
            const Px = Wx.o.Zero();
            let Ux = 0;
            gx.subsurfaceWeight > 0 && (Px.set(gx.subsurfaceColor.r, gx.subsurfaceColor.g, gx.subsurfaceColor.b), Ux = gx.subsurfaceScatterAnisotropy);
            const bx = (1 - gx.transmissionWeight) * gx.subsurfaceWeight,
              Fx = bx + gx.transmissionWeight,
              fx = 1 / Math.max(Fx, 1e-6),
              zx = gx.transmissionWeight * fx,
              kx = bx * fx,
              sx = {
                multiscatterColorFactor: xx.multiplyByFloats(zx, zx, zx).addInPlace(Px.multiplyByFloats(kx, kx, kx)).dbx(),
                scatterAnisotropy: Zx * zx + Ux * kx
              };
            if (gx.subsurfaceWeight > 0 && gx.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(gx);
              const xx = this._exporter._materialExporter.getTextureInfo(gx.subsurfaceColorTexture);
              xx && (sx.multiscatterColorTexture = xx)
            } else if (gx.transmissionWeight > 0 && gx.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(gx);
              const xx = this._exporter._materialExporter.getTextureInfo(gx.transmissionScatterTexture);
              xx && (sx.multiscatterColorTexture = xx)
            }
            px.extensions = px.extensions || {}, px.extensions[XU] = sx
          }
          xx(px)
        }))
      }
    }
    let DU = !1;

    function JU() {
      DU || (DU = !0, JZ.RegisterExtension(XU, (xx => new yU(xx)), 101))
    }
    JU();
    const QU = "KHR_materials_diffuse_roughness";
    class KU {
      constructor(xx) {
        this.name = QU, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(xx, px, gx) {
        const Zx = [];
        if (gx instanceof hp) {
          if (gx._baseDiffuseRoughness) return gx._baseDiffuseRoughnessTexture && Zx.push(gx._baseDiffuseRoughnessTexture), Zx
        } else if (gx instanceof Ap && gx.baseDiffuseRoughness) return gx.baseDiffuseRoughnessTexture && Zx.push(gx.baseDiffuseRoughnessTexture), Zx;
        return []
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          let Zx = null,
            Px = null;
          if (gx instanceof hp ? (Zx = gx._baseDiffuseRoughness, Px = gx._baseDiffuseRoughnessTexture) : gx instanceof Ap && (Zx = gx.baseDiffuseRoughness, Px = gx.baseDiffuseRoughnessTexture), !Zx) return void xx(px);
          this._wasUsed = !0, px.extensions = px.extensions || {};
          const Ux = {
            diffuseRoughnessFactor: Zx,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Px) ?? void 0
          };
          null !== Ux.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(gx), px.extensions[QU] = Ux, xx(px)
        }))
      }
    }
    let WU = !1;

    function tU() {
      WU || (WU = !0, JZ.RegisterExtension(QU, (xx => new KU(xx))))
    }
    tU();
    const OU = "KHR_materials_openpbr";
    class VU {
      constructor() {
        this.name = OU, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(xx, px, gx) {
        return new Promise((xx => {
          gx instanceof Ap && (this._wasUsed = !0, px.extensions = px.extensions || {}, px.extensions[OU] = {}), xx(px)
        }))
      }
    }
    let MU = !1;

    function GU() {
      MU || (MU = !0, JZ.RegisterExtension(OU, (() => new VU)))
    }
    GU();
    const SU = "KHR_texture_transform";
    class uU {
      constructor() {
        this.name = SU, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(xx, px, gx) {
        if (gx.pG() || op.e.Warn(`${xx}: "scene" is not defined for Babylon texture ${gx.name}!`), (0 !== gx.uAng || 0 !== gx.vAng) && (op.e.Warn(`${xx}: Texture ${gx.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== gx.uRotationCenter || 0 !== gx.vRotationCenter)) return;
        const Zx = {};
        let Px = !1;
        if (0 === gx.uOffset && 0 === gx.vOffset || (Zx.offset = [gx.uOffset, gx.vOffset], Px = !0), 1 === gx.uScale && 1 === gx.vScale || (Zx.scale = [gx.uScale, gx.vScale], Px = !0), 0 !== gx.wAng) {
          if (0 !== gx.uRotationCenter || 0 !== gx.vRotationCenter) {
            if (gx.homogeneousRotationInUVTransform && gx.uScale !== gx.vScale) return void op.e.Warn(`${xx}: Texture ${gx.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${SU}.`);
            op.e.Warn(`${xx}: Texture ${gx.name} with non-origin rotation center will be exported using an adjusted offset with ${SU}.`), Zx.offset = function(xx) {
              const {
                uOffset: px,
                vOffset: gx,
                uRotationCenter: Zx,
                vRotationCenter: Px,
                uScale: Ux,
                vScale: bx,
                wAng: Fx
              } = xx, fx = Math.cos(Fx), zx = Math.sin(Fx), kx = Zx * Ux, sx = Px * bx;
              return [px + (kx * (1 - fx) + sx * zx), gx + (sx * (1 - fx) - kx * zx)]
            }(gx)
          }
          Zx.rotation = -gx.wAng, Px = !0
        }
        0 !== gx.coordinatesIndex && (Zx.texCoord = gx.coordinatesIndex, Px = !0), Px && (this._wasUsed = !0, px.extensions || (px.extensions = {}), px.extensions[SU] = Zx)
      }
    }
    let iU = !1;

    function rU() {
      iU || (iU = !0, JZ.RegisterExtension(SU, (() => new uU)))
    }
    rU();
    var mU = gx(44160);
    const EU = "KHR_texture_basisu";
    class jU {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = EU, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, px) {
        const gx = this._exporter._textures[px.index],
          Zx = gx.source;
        if (void 0 === Zx) return;
        const Px = this._exporter._images[Zx];
        "image/ktx2" === (Px.mimeType || (0, mU.i)(Px.uri)) && (gx.source = void 0, gx.extensions || (gx.extensions = {}), gx.extensions[EU] = {
          source: Zx
        }, this._wasUsed = !0)
      }
    }
    let RU = !1;

    function AU() {
      RU || (RU = !0, JZ.RegisterExtension(EU, (xx => new jU(xx))))
    }
    AU();
    const xb = "EXT_texture_webp";
    class pb {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = xb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, px) {
        const gx = this._exporter._textures[px.index],
          Zx = gx.source;
        if (void 0 === Zx) return;
        const Px = this._exporter._images[Zx];
        "image/webp" === (Px.mimeType || (0, mU.i)(Px.uri)) && (gx.source = void 0, gx.extensions || (gx.extensions = {}), gx.extensions[xb] = {
          source: Zx
        }, this._wasUsed = !0)
      }
    }
    let gb = !1;

    function Zb() {
      gb || (gb = !0, JZ.RegisterExtension(xb, (xx => new pb(xx))))
    }
    Zb();
    const Pb = "EXT_texture_avif";
    class Ub {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(xx) {
        this.name = Pb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = xx
      }
      dispose() {}
      postExportTexture(xx, px) {
        const gx = this._exporter._textures[px.index],
          Zx = gx.source;
        if (void 0 === Zx) return;
        const Px = this._exporter._images[Zx];
        "image/avif" === (Px.mimeType || (0, mU.i)(Px.uri)) && (gx.source = void 0, gx.extensions || (gx.extensions = {}), gx.extensions[Pb] = {
          source: Zx
        }, this._wasUsed = !0)
      }
    }
    let bb = !1;

    function Fb() {
      bb || (bb = !0, JZ.RegisterExtension(Pb, (xx => new Ub(xx))))
    }
    Fb();
    class fb {
      static CreateSTL(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const zx = function(xx, px, gx) {
            const Px = [3 * xx[gx], 3 * xx[gx + 1], 3 * xx[gx + 2]],
              Ux = [new Zx.rN(px[Px[0]], px[Px[0] + 2], px[Px[0] + 1]), new Zx.rN(px[Px[1]], px[Px[1] + 2], px[Px[1] + 1]), new Zx.rN(px[Px[2]], px[Px[2] + 2], px[Px[2] + 1])],
              bx = Ux[0].subtract(Ux[1]),
              Fx = Ux[2].subtract(Ux[1]);
            return {
              v: Ux,
              n: Zx.rN.Cross(Fx, bx).normalize()
            }
          },
          sx = function(xx, px, gx, Zx) {
            return px = ax(xx, px, gx.x, Zx), px = ax(xx, px, gx.y, Zx), ax(xx, px, gx.z, Zx)
          },
          ax = function(xx, px, gx, Zx) {
            return xx.setFloat32(px, gx, Zx), px + 4
          },
          Nx = function(xx) {
            if (Fx) {
              let px = xx;
              xx instanceof wx.b && (px = xx.Mzx);
              const gx = px.getVerticesData(kx.g.PositionKind, !0, !0);
              if (!gx) return [];
              const Px = Zx.rN.Zero();
              let Ux;
              for (Ux = 0; Ux < gx.length; Ux += 3) Zx.rN.TransformCoordinatesFromFloatsToRef(gx[Ux], gx[Ux + 1], gx[Ux + 2], xx.computeWorldMatrix(!0), Px).toArray(gx, Ux);
              return gx
            }
            return xx.getVerticesData(kx.g.PositionKind) || []
          };
        Fx && (bx = !0);
        let lx = "",
          Ix = 0,
          cx = 0;
        if (Px) {
          for (let gx = 0; gx < xx.length; gx++) {
            const px = xx[gx].qbx();
            Ix += px ? px.length / 3 : 0
          }
          const px = new ArrayBuffer(84 + 50 * Ix);
          lx = new DataView(px), cx += 80, lx.setUint32(cx, Ix, Ux), cx += 4
        } else fx || (lx = "solid stlmesh\r\n");
        for (let Zx = 0; Zx < xx.length; Zx++) {
          const px = xx[Zx];
          !Px && fx && (lx += "solid " + px.name + "\r\n"), !bx && px instanceof kZ.d && px.bakeCurrentTransformIntoVertices();
          const gx = Nx(px),
            Fx = px.qbx() || [];
          for (let xx = 0; xx < Fx.length; xx += 3) {
            const px = zx(Fx, gx, xx);
            Px ? (cx = sx(lx, cx, px.n, Ux), cx = sx(lx, cx, px.v[0], Ux), cx = sx(lx, cx, px.v[1], Ux), cx = sx(lx, cx, px.v[2], Ux), cx += 2) : (lx += "\tfacet normal " + px.n.x + " " + px.n.y + " " + px.n.z + "\r\n", lx += "\t\touter loop\r\n", lx += "\t\t\tvertex " + px.v[0].x + " " + px.v[0].y + " " + px.v[0].z + "\r\n", lx += "\t\t\tvertex " + px.v[1].x + " " + px.v[1].y + " " + px.v[1].z + "\r\n", lx += "\t\t\tvertex " + px.v[2].x + " " + px.v[2].y + " " + px.v[2].z + "\r\n", lx += "\t\tendloop\r\n", lx += "\tendfacet\r\n")
          }!Px && fx && (lx += "endsolid " + name + "\r\n")
        }
        if (Px || fx || (lx += "endsolid stlmesh"), px) {
          const xx = document.createElement("a"),
            px = new Blob([lx], {
              type: "application/octet-stream"
            });
          xx.href = window.URL.createObjectURL(px), xx.download = gx + ".stl", xx.click()
        }
        return lx
      }
    }

    function zb(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Px = [];
      for (let Ux = 0; Ux < xx.length / gx; Ux++) {
        const bx = xx[Ux * gx] * (Zx ? -1 : 1),
          Fx = xx[Ux * gx + 1],
          fx = xx[Ux * gx + 2];
        Px.push(`(${bx.toPrecision(px.precision)}, ${Fx.toPrecision(px.precision)}, ${fx.toPrecision(px.precision)})`)
      }
      return Px.join(", ")
    }

    function kb(xx, px) {
      const gx = [];
      for (let Zx = 0; Zx < xx.length / 2; Zx++) {
        const Px = xx[2 * Zx],
          Ux = xx[2 * Zx + 1];
        gx.push(`(${Px.toPrecision(px.precision)}, ${(1-Ux).toPrecision(px.precision)})`)
      }
      return gx.join(", ")
    }

    function sb(xx, px, gx, Zx) {
      const Px = xx.getVerticesData(kx.g.PositionKind),
        Ux = xx.getVerticesData(kx.g.NormalKind);
      if (Px && Ux) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${gx}"\n\t\tint[] faceVertexCounts = [${function(xx){const px=xx.qbx()?.length?xx.getTotalIndices():xx.getTotalVertices();return Array(px/3).fill(3).join(", ")}(xx)}]\n\t\tint[] faceVertexIndices = [${function(xx){const px=xx.qbx(),gx=px?.length??xx.getTotalVertices(),Zx=[];if(null!==px)for(let Px=0;Px<gx;Px++)Zx.push(px[Px]);else for(let Px=0;Px<gx;Px++)Zx.push(Px);return Zx.join(", ")}(xx)}]\n\t\tnormal3f[] normals = [${zb(Ux,px,void 0,Zx)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${zb(Px,px,void 0,Zx)}]\n        ${function(xx,px){let gx="";for(let Px=0;Px<4;Px++){const Zx=Px>0?Px:"",Ux=xx.getVerticesData(kx.g.UVKind+(Zx?Zx+1:""));Ux&&(gx+=`\n\t\ttexCoord2f[] primvars:st${Zx} = [${kb(Ux,px)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Zx=xx.getVerticesData(kx.g.ColorKind);return Zx&&(gx+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        zb(Zx, px, Zx.length / xx.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),gx}(xx,px)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function ab(xx, px, gx, Zx) {
      return `\n        def "Geometry"\n        {\n        ${sb(xx,px,gx,Zx)}\n        }\n        `
    }

    function wb(xx) {
      let px = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return px += xx, fflate.strToU8(px)
    }

    function Nb(xx) {
      const px = xx.m;
      return `( ${lb(px,0)}, ${lb(px,4)}, ${lb(px,8)}, ${lb(px,12)} )`
    }

    function lb(xx, px) {
      return `(${xx[px+0]}, ${xx[px+1]}, ${xx[px+2]}, ${xx[px+3]})`
    }

    function Ib(xx, px) {
      const gx = "Object_" + xx.uniqueId,
        Zx = Nb(px);
      return `def Xform "${gx}" (\n\tprepend references = @./geometries/Geometry_${xx.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Zx}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${xx.material.uniqueId}>\n}\n\n`
    }

    function cb(xx) {
      switch (xx) {
        case nx.e.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case nx.e.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case nx.e.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function vb(xx) {
      return `(${xx.x}, ${xx.y})`
    }

    function db(xx) {
      return `(${xx.r}, ${xx.g}, ${xx.b})`
    }

    function Yb(xx) {
      return "image/jpeg" === xx || "image/png" === xx
    }

    function qb(xx, px, gx, Px, Ux, bx) {
      const Fx = xx.getInternalTexture().uniqueId + "_" + xx.invertY,
        zx = xx.mimeType || (0, fx.d)(xx.getInternalTexture()?.url ?? ""),
        kx = Yb(zx) ? zx : "image/png",
        sx = "image/jpeg" === kx ? "jpg" : "png";
      Ux[Fx] = {
        texture: xx,
        mimeType: kx,
        ext: sx
      };
      const ax = xx.coordinatesIndex > 0 ? "st" + xx.coordinatesIndex : "st",
        wx = new Zx.Vector2(xx.uScale, xx.vScale),
        Nx = new Zx.Vector2(xx.uOffset, xx.vOffset),
        lx = xx.wAng,
        Ix = Math.sin(lx),
        cx = Math.cos(lx);
      return Nx.y = 1 - Nx.y - wx.y, Nx.x += Ix * wx.x, Nx.y += (1 - cx) * wx.y, `\n    def Shader "PrimvarReader_${gx}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${ax}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${gx}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${px.uniqueId}/PrimvarReader_${gx}.outputs:result>\n        float inputs:rotation = ${(lx*(180/Math.PI)).toFixed(bx.precision)}\n        float2 inputs:scale = ${vb(wx)}\n        float2 inputs:translation = ${vb(Nx)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${xx.uniqueId}_${gx}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Fx}.${sx}@\n        float2 inputs:st.connect = </Root/Materials/Material_${px.uniqueId}/Transform2d_${gx}.outputs:result>\n        ${Px?"float4 inputs:scale = "+function(xx){return`(${xx.r}, ${xx.g}, ${xx.b}, 1.0)`}(Px):""}\n        token inputs:sourceColorSpace = "${xx.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${cb(xx.wrapU)}"\n        token inputs:wrapT = "${cb(xx.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${px.needAlphaBlending()||px.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function hb(xx, px, gx) {
      const Zx = "\t\t\t",
        Px = [],
        Ux = [],
        {
          diffuseMap: bx,
          diffuse: Fx,
          alphaCutOff: fx,
          emissiveMap: zx,
          emissive: kx,
          normalMap: sx,
          roughnessMap: ax,
          roughnessChannel: wx,
          roughness: Nx,
          metalnessMap: lx,
          metalnessChannel: cx,
          metalness: vx,
          aoMap: dx,
          aoMapChannel: Yx,
          aoMapIntensity: qx,
          alphaMap: hx,
          ior: nx,
          clearCoatEnabled: ox,
          clearCoat: Lx,
          clearCoatMap: Tx,
          clearCoatRoughness: Cx,
          clearCoatRoughnessMap: Hx
        } = function(xx) {
          const px = {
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
          return xx instanceof bZ.StandardMaterial ? {
            ...px,
            diffuseMap: xx.diffuseTexture,
            diffuse: xx.diffuseColor,
            alphaCutOff: xx.alphaCutOff,
            emissiveMap: xx.emissiveTexture,
            emissive: xx.emissiveColor,
            roughness: 1,
            alphaMap: xx.opacityTexture
          } : xx instanceof hp ? {
            ...px,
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
          } : px
        }(xx);
      return null !== bx ? (Px.push(`${Zx}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${bx.uniqueId}_diffuse.outputs:rgb>`), xx.needAlphaBlending() ? Px.push(`${Zx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${bx.uniqueId}_diffuse.outputs:a>`) : xx.needAlphaTesting() && (Px.push(`${Zx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${bx.uniqueId}_diffuse.outputs:a>`), Px.push(`${Zx}float inputs:opacityThreshold = ${fx}`)), Ux.push(qb(bx, xx, "diffuse", Fx, px, gx))) : Px.push(`${Zx}color3f inputs:diffuseColor = ${db(Fx||Ix.Color3.White())}`), null !== zx ? (Px.push(`${Zx}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${zx.uniqueId}_emissive.outputs:rgb>`), Ux.push(qb(zx, xx, "emissive", kx, px, gx))) : kx && kx.toLuminance() > 0 && Px.push(`${Zx}color3f inputs:emissiveColor = ${db(kx)}`), null !== sx && (Px.push(`${Zx}normal3f inputs:normal.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${sx.uniqueId}_normal.outputs:rgb>`), Ux.push(qb(sx, xx, "normal", null, px, gx))), null !== dx && (Px.push(`${Zx}float inputs:occlusion.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${dx.uniqueId}_occlusion.outputs:${Yx}>`), Ux.push(qb(dx, xx, "occlusion", new Ix.Color3(qx, qx, qx), px, gx))), null !== ax ? (Px.push(`${Zx}float inputs:roughness.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${ax.uniqueId}_roughness.outputs:${wx}>`), Ux.push(qb(ax, xx, "roughness", new Ix.Color3(Nx, Nx, Nx), px, gx))) : Px.push(`${Zx}float inputs:roughness = ${Nx}`), null !== lx ? (Px.push(`${Zx}float inputs:metallic.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${lx.uniqueId}_metallic.outputs:${cx}>`), Ux.push(qb(lx, xx, "metallic", new Ix.Color3(vx, vx, vx), px, gx))) : Px.push(`${Zx}float inputs:metallic = ${vx}`), null !== hx ? (Px.push(`${Zx}float inputs:opacity.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${hx.uniqueId}_opacity.outputs:r>`), Px.push(`${Zx}float inputs:opacityThreshold = 0.0001`), Ux.push(qb(hx, xx, "opacity", null, px, gx))) : Px.push(`${Zx}float inputs:opacity = ${xx.alpha}`), ox && (null !== Tx ? (Px.push(`${Zx}float inputs:clearcoat.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${Tx.uniqueId}_clearcoat.outputs:r>`), Ux.push(qb(Tx, xx, "clearcoat", new Ix.Color3(Lx, Lx, Lx), px, gx))) : Px.push(`${Zx}float inputs:clearcoat = ${Lx}`), null !== Hx ? (Px.push(`${Zx}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${xx.uniqueId}/Texture_${Hx.uniqueId}_clearcoatRoughness.outputs:g>`), Ux.push(qb(Hx, xx, "clearcoatRoughness", new Ix.Color3(Cx, Cx, Cx), px, gx))) : Px.push(`${Zx}float inputs:clearcoatRoughness = ${Cx}`)), Px.push(`${Zx}float inputs:ior = ${nx}`), `\n\tdef Material "Material_${xx.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Px.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${xx.uniqueId}/PreviewSurface.outputs:surface>\n\n${Ux.join("\n")}\n\n\t}\n`
    }

    function nb(xx) {
      xx.computeWorldMatrix(!0);
      const px = xx.getWorldMatrix().clone(),
        gx = xx.pG().useRightHandedSystem;
      let Zx = xx.material?._getEffectiveOrientation(xx) ?? xx.sideOrientation,
        bx = !gx,
        Fx = xx.parent;
      for (; Fx;) {
        if (Qg(Fx, gx) && null === Fx.parent) {
          gx || (px.multiplyToRef(Fx.getWorldMatrix().invert(), px), Zx = Zx === Ux.b.ClockWiseSideOrientation ? Ux.b.CounterClockWiseSideOrientation : Ux.b.ClockWiseSideOrientation), bx = !1;
          break
        }
        Fx = Fx.parent
      }
      return px.determinant() < 0 && Px.Tools.Warn(`Mesh ${xx.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: px,
        windingOrder: Zx === Ux.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: bx
      }
    }
    async function ob(xx, px, gx) {
      const Ux = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...px
      };
      "undefined" === typeof fflate && await Px.Tools.LoadScriptAsync(Ux.fflateUrl);
      const bx = {};
      bx[Ux.modelFileName] = null;
      let Fx = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Fx += function(xx) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===xx.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${xx.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${xx.planeAnchoringAlignment}"`:""}\n            `
      }(Ux);
      const fx = {};
      for (const Zx of xx.meshes) {
        if (0 === Zx.getTotalVertices()) continue;
        const xx = Zx,
          px = xx.geometry,
          zx = xx.material;
        if (!zx || !px || gx && !gx(xx)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(zx.getClassName())) {
          const gx = "geometries/Geometry_" + px.uniqueId + ".usda",
            {
              matrix: Zx,
              windingOrder: Px,
              convertToRightHanded: kx
            } = nb(xx);
          if (!(gx in bx)) {
            const xx = ab(px, Ux, Px, kx);
            bx[gx] = wb(xx)
          }
          zx.uniqueId in fx || (fx[zx.uniqueId] = zx), Fx += Ib(xx, Zx)
        } else Px.Tools.Warn("USDZExportAsync does not support this material type: " + zx.getClassName())
      }
      xx.activeCamera && Ux.exportCamera && (Fx += function(xx, px) {
        const gx = "Camera_" + xx.uniqueId,
          Px = Nb(Zx.Matrix.RotationY(Math.PI).multiply(xx.getWorldMatrix()));
        if (xx.mode === nx.e.ORTHOGRAPHIC_CAMERA) return `def Camera "${gx}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Px}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${xx.minZ.toPrecision(px.precision)}, ${xx.maxZ.toPrecision(px.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(xx.orthoLeft||1)+Math.abs(xx.orthoRight||1))).toPrecision(px.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(xx.orthoTop||1)+Math.abs(xx.orthoBottom||1))).toPrecision(px.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Zx = xx.uN().getAspectRatio(xx),
            Ux = px.cameraSensorWidth || 35;
          return `def Camera "${gx}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Px}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${xx.minZ.toPrecision(px.precision)}, ${xx.maxZ.toPrecision(px.precision)})\n\t\t\tfloat focalLength = ${(Ux/(2*Math.tan(.5*xx.fov))).toPrecision(px.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Ux*Zx).toPrecision(px.precision)}\n\t\t\tfloat verticalAperture = ${(Ux/Zx).toPrecision(px.precision)}            \n\t\t}\n\t\n\t`
        }
      }(xx.activeCamera, Ux)), Fx += "\n            }\n        }";
      const zx = {};
      Fx += function(xx, px, gx) {
        const Zx = [];
        for (const Px in xx) {
          const Ux = xx[Px];
          Zx.push(hb(Ux, px, gx))
        }
        return `\n    def "Materials"\n{\n${Zx.join("")}\n}\n\n`
      }(fx, zx, Ux), Fx += "\n    }", bx[Ux.modelFileName] = fflate.strToU8(Fx);
      for (const Zx in zx) {
        const {
          texture: xx,
          ext: px,
          mimeType: gx
        } = zx[Zx], Px = await vg(xx);
        if (Px && Yb(Px.mimeType) && Px.mimeType === gx) bx[`textures/Texture_${Zx}.${px}`] = new Uint8Array(Px.data);
        else {
          const Px = xx.getSize(),
            Ux = await (0, Yx.i)(xx),
            Fx = await ox.DumpTools.DumpDataAsync(Px.width, Px.height, Ux, gx, void 0, !1, !0);
          bx[`textures/Texture_${Zx}.${px}`] = new Uint8Array(Fx).slice()
        }
      }
      let kx = 0;
      for (const Zx in bx) {
        const xx = bx[Zx];
        if (!xx) continue;
        kx += 34 + Zx.length;
        const px = 63 & kx;
        if (4 !== px) {
          const gx = new Uint8Array(64 - px);
          bx[Zx] = [xx, {
            extra: {
              12345: gx
            }
          }]
        }
        kx = xx.length
      }
      return fflate.zipSync(bx, {
        level: 0
      })
    }
    var Lb = gx(45177);
    class Tb {
      static Export(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (!xx || 0 === xx.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Zx = px;
        px && 0 !== px.length || (Zx = xx.animations.map((xx => xx.name)));
        let Px = null;
        for (const zx of Zx) {
          const px = xx.getAnimationRange(zx);
          px && (Px = Px ? new Lb.d("animation-range", Math.min(Px.from, px.from), Math.max(Px.to, px.to)) : px)
        }
        if (!Px && (xx.animations.length > 0 && (Px = xx.getAnimationRange(xx.animations[0].name)), !Px)) throw new Error("No animation range found in skeleton");
        const Ux = gx || 1 / (xx.animations[0]?.framePerSecond || 30),
          bx = this._BuildBoneHierarchy(xx, Zx);
        let Fx = 0;
        for (const zx of bx) zx.positionKeys.length > 0 && (Fx = Math.max(Fx, zx.positionKeys.length)), zx.rotationKeys.length > 0 && (Fx = Math.max(Fx, zx.rotationKeys.length));
        0 === Fx && (Fx = Math.floor((Px.to - Px.from) / Ux) + 1);
        let fx = "";
        return fx += "HIERARCHY\n", fx += this._ExportHierarchy(bx, 0), fx += "MOTION\n", fx += `Frames: ${Fx}\n`, fx += `Frame Time: ${Ux.toFixed(6)}\n`, fx += this._ExportMotionData(bx, Fx, 0, Zx), fx
      }
      static _BuildBoneHierarchy(xx, px) {
        const gx = new Map,
          Zx = [];
        for (const Px of xx.bones) {
          const xx = {
            bone: Px,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          gx.set(Px, xx)
        }
        for (const Px of xx.bones) {
          const xx = gx.get(Px);
          if (Px.animations.length > 0)
            for (const gx of Px.animations) px.includes(gx.name) && ("position" === gx.targetProperty ? (xx.hasPositionChannels = !0, xx.positionKeys.push(...gx.getKeys())) : "rotationQuaternion" === gx.targetProperty && (xx.hasRotationChannels = !0, xx.rotationKeys.push(...gx.getKeys())));
          if (Px.getParent()) {
            const px = gx.get(Px.getParent());
            px && px.children.push(xx)
          } else Zx.push(xx)
        }
        return Zx
      }
      static _ExportHierarchy(xx, px) {
        let gx = "";
        const Zx = "    ".repeat(px);
        for (const Px of xx) {
          const xx = Px.bone;
          if (this._IsEndSite(Px)) {
            gx += `${Zx}End Site\n`, gx += `${Zx}{\n`;
            const px = this._GetBoneOffset(xx);
            gx += `${Zx}    OFFSET ${px.x.toFixed(6)} ${px.y.toFixed(6)} ${px.z.toFixed(6)}\n`, gx += `${Zx}}\n`
          } else {
            gx += `${0===px?"ROOT":`${Zx}JOINT`} ${xx.name}\n`, gx += `${Zx}{\n`;
            const Ux = this._GetBoneOffset(xx);
            gx += `${Zx}    OFFSET ${Ux.x.toFixed(6)} ${Ux.y.toFixed(6)} ${Ux.z.toFixed(6)}\n`;
            const bx = [];
            Px.hasPositionChannels && bx.push("Xposition", "Yposition", "Zposition"), Px.hasRotationChannels && bx.push("Zrotation", "Xrotation", "Yrotation"), bx.length > 0 && (gx += `${Zx}    CHANNELS ${bx.length} ${bx.join(" ")}\n`), Px.children.length > 0 && (gx += this._ExportHierarchy(Px.children, px + 1)), gx += `${Zx}}\n`
          }
        }
        return gx
      }
      static _IsEndSite(xx) {
        return 0 === xx.children.length
      }
      static _GetBoneOffset(xx) {
        try {
          if (!xx.getParent()) return xx.getRestMatrix().getTranslation();
          return xx.getLocalMatrix().getTranslation()
        } catch (px) {
          return Zx.rN.Zero()
        }
      }
      static _ExportMotionData(xx, px, gx, Zx) {
        let Px = "";
        for (let Ux = 0; Ux < px; Ux++) {
          const px = [];
          this._CollectFrameValues(xx, Ux + gx, px, Zx), Px += px.map((xx => xx.toFixed(6))).join(" ") + "\n"
        }
        return Px
      }
      static _CollectFrameValues(xx, px, gx, Zx) {
        for (const Px of xx)
          if (!this._IsEndSite(Px)) {
            if (Px.hasPositionChannels) {
              const xx = this._GetPositionAtFrameIndex(Px.positionKeys, px);
              gx.push(xx.x, xx.y, xx.z)
            }
            if (Px.hasRotationChannels) {
              const xx = this._GetRotationAtFrameIndex(Px.rotationKeys, px),
                Zx = this._QuaternionToEuler(xx);
              gx.push(Zx.z, Zx.x, Zx.y)
            }
            Px.children.length > 0 && this._CollectFrameValues(Px.children, px, gx, Zx)
          }
      }
      static _GetPositionAtFrameIndex(xx, px) {
        if (0 === xx.length) return Zx.rN.Zero();
        return xx[Math.max(0, Math.min(px, xx.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(xx, px) {
        if (0 === xx.length) return Zx.Quaternion.Identity();
        return xx[Math.max(0, Math.min(px, xx.length - 1))].value.clone()
      }
      static _QuaternionToEuler(xx) {
        const px = new Zx.Matrix;
        xx.toRotationMatrix(px);
        const gx = px.m;
        let Ux, bx, Fx;
        const fx = Math.sqrt(gx[0] * gx[0] + gx[1] * gx[1]);
        return fx > Dg.e ? (Ux = Math.atan2(gx[6], gx[10]), bx = Math.atan2(-gx[2], fx), Fx = Math.atan2(gx[1], gx[0])) : (Ux = Math.atan2(-gx[9], gx[5]), bx = Math.atan2(-gx[2], fx), Fx = 0), new Zx.rN(Px.Tools.ToDegrees(Ux), Px.Tools.ToDegrees(bx), Px.Tools.ToDegrees(Fx))
      }
    }

    function Cb(xx) {
      return "string" === typeof xx?.name
    }
    const Hb = Symbol("__xml:meta$__"),
      Bb = Symbol("__xml:name$__");

    function eb(xx, px) {
      Object.prototype.hasOwnProperty.call(xx.metadata, Hb) || (xx.metadata[Hb] = []), xx.metadata[Hb].push(px)
    }

    function Xb(xx) {
      return (px, gx) => {
        px[Bb] = xx
      }
    }

    function yb() {
      return (xx, px) => eb(px, {
        kind: "none",
        prop: String(px.name),
        ignore: !0
      })
    }

    function Db(xx) {
      return (px, gx) => eb(gx, {
        kind: "attr",
        prop: String(gx.name),
        ...xx
      })
    }

    function Jb(xx) {
      return (px, gx) => eb(gx, {
        kind: "elem",
        prop: String(gx.name),
        ...xx
      })
    }

    function Qb(xx) {
      const px = "function" === typeof xx ? xx : xx?.constructor,
        gx = px?.[Symbol.metadata];
      if (!gx) return [];
      const Zx = [];
      let Px = gx;
      for (; Px;) Object.prototype.hasOwnProperty.call(Px, Hb) && Zx.push(...Px[Hb]), Px = Object.getPrototypeOf(Px);
      return Zx
    }

    function Kb(xx) {
      const px = xx?.constructor?.[Bb];
      return px || void 0
    }

    function Wb(xx) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(xx)
    }

    function tb(xx) {
      if (Cb(xx)) return xx;
      const px = (xx ?? "").trim();
      if (!px) return {
        name: ""
      };
      const gx = px.indexOf(":");
      if (-1 === gx) return {
        name: px
      };
      if (-1 !== px.indexOf(":", gx + 1)) return {
        name: px
      };
      const Zx = px.slice(0, gx),
        Px = px.slice(gx + 1);
      return Wb(Zx) && Wb(Px) ? {
        ns: Zx,
        name: Px
      } : {
        name: px
      }
    }

    function Ob(xx, px) {
      return px ? `${px}:${xx}` : xx
    }
    const Vb = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      Mb = Object.freeze({
        number: Vb
      });

    function Gb(xx) {
      const px = xx?.eps ?? Vb.eps;
      return {
        eps: px,
        maxDecimalsCap: xx?.maxDecimalsCap ?? Vb.maxDecimalsCap,
        trimTrailingZeros: xx?.trimTrailingZeros ?? Vb.trimTrailingZeros,
        fixedDecimals: xx?.fixedDecimals,
        allowScientific: xx?.allowScientific ?? Vb.allowScientific,
        snapNearZero: xx?.snapNearZero ?? Vb.snapNearZero,
        zeroThreshold: xx?.zeroThreshold ?? px,
        perAttributeEps: xx?.perAttributeEps
      }
    }

    function Sb(xx) {
      return {
        number: Gb(xx?.number)
      }
    }
    class ub {
      constructor(xx) {
        if (this.o = xx, this._o = xx.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(xx) {
        if (!Number.isFinite(xx)) throw new Error(`Cannot format non-finite number: ${xx}`);
        const px = this._o,
          gx = this._clampInt(px.maxDecimalsCap ?? 15, 0, 20),
          Zx = px.trimTrailingZeros ?? !0,
          Px = px.snapNearZero ?? !0,
          Ux = px.zeroThreshold ?? px.eps,
          bx = 1 / px.eps;
        let Fx, fx = Math.round(xx * bx) / bx;
        if (Object.is(fx, -0) && (fx = 0), Px && Math.abs(fx) <= Ux && (fx = 0), Fx = void 0 !== px.fixedDecimals ? this._clampInt(px.fixedDecimals, 0, gx) : this._clampInt(Math.ceil(-Math.log10(px.eps)), 0, gx), px.allowScientific, 0 === Fx) return String(Math.trunc(fx));
        let zx = fx.toFixed(Fx);
        if (Zx && void 0 === px.fixedDecimals && (zx = zx.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(zx)) throw new Error(`Scientific notation not allowed in XML output: ${zx}`);
        return zx
      }
      _clampInt(xx, px, gx) {
        return Number.isFinite(xx) ? (xx = Math.trunc(xx), Math.max(px, Math.min(gx, xx))) : px
      }
    }

    function ib(xx) {
      return xx instanceof Date
    }

    function rb(xx) {
      return "string" === typeof xx
    }

    function mb(xx) {
      return "string" === typeof xx || "number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx || ib(xx)
    }

    function Eb(xx) {
      return "number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx || ib(xx)
    }
    class jb {
      constructor(xx, px) {
        this._ns = new Map, this._prefixCount = 0, this._builder = xx, this._format = Sb(px), this._nFmt = new ub(this._format)
      }
      withNamespace() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        for (const Zx of px) this._assignNamespace(Zx);
        return this
      }
      serialize(xx, px) {
        if (!(px = px ?? Kb(xx))) throw new Error("can not find name for given object");
        const gx = tb(px);
        gx.ns && this._assignNamespace(gx.ns, "xmlns"), this._gatherNamespaces(xx, new WeakSet);
        const Zx = this._builder.ele(null, gx.name);
        for (const [Px, Ux] of Array.from(this._ns.entries())) Zx.att("xmlns", Ux, Px);
        this._writeObjectContent(Zx, xx, (new WeakSet).add(xx)), this._builder.end()
      }
      _writeObject(xx, px, gx) {
        if (gx.has(px)) return;
        if (gx.add(px), Array.isArray(px)) {
          for (const Zx of px) Eb(Zx) || (rb(Zx) ? this._builder.text(Zx) : this._writeObject(xx, Zx, gx));
          return
        }
        const Zx = Kb(px);
        if (!Zx) return;
        const Px = tb(Zx),
          Ux = this._getPrefix(Px),
          bx = Ob(Px.name, Ux);
        xx.ele(null, bx), this._writeObjectContent(xx, px, gx), this._builder.end()
      }
      _getPrefix(xx) {
        if (xx.ns) {
          const px = this._ns.get(xx.ns.toLowerCase());
          if ("xmlns" !== px) return px
        }
      }
      _writeObjectContent(xx, px, gx) {
        const Zx = Qb(px) ?? [],
          Px = new Map;
        for (const bx of Zx) {
          const xx = Px.get(bx.prop) ?? [];
          xx.push(bx), Px.set(bx.prop, xx)
        }
        const Ux = Object.keys(px).sort(((xx, px) => {
          const gx = (Px.get(xx) ?? []).some((xx => "attr" === xx.kind));
          return gx === (Px.get(px) ?? []).some((xx => "attr" === xx.kind)) ? 0 : gx ? -1 : 1
        }));
        for (const bx of Ux) {
          const Zx = px[bx];
          if (null === Zx || void 0 === Zx) continue;
          const Ux = Px.get(bx);
          if (Ux) {
            if (Ux.some((xx => !0 === xx.ignore || "none" === xx.kind))) continue;
            for (const px of Ux) {
              const gx = px.name ?? px.prop.toLowerCase();
              if (gx) switch (px.kind) {
                case "attr": {
                  let Px = null;
                  if ("number" === typeof Zx && this._nFmt && (Px = this._nFmt.toString(Zx)), px.formatter) {
                    Px = new px.formatter(this._format).toString(Zx)
                  }
                  if (Px = Px ?? Zx.toString(), Px) {
                    const px = tb(gx),
                      Zx = this._getPrefix(px),
                      Ux = Ob(px.name, Zx);
                    xx.att(null, Ux, Px)
                  }
                  break
                }
              }
            }
          } else Eb(Zx) || (rb(Zx) ? this._builder.text(Zx) : this._writeObject(xx, Zx, gx))
        }
      }
      _gatherNamespaces(xx, px) {
        if (px.has(xx)) return;
        if (px.add(xx), Array.isArray(xx)) {
          for (const gx of xx) mb(gx) || this._gatherNamespaces(gx, px);
          return
        }
        const gx = Kb(xx);
        gx && this._assignNamespace(gx);
        const Zx = Qb(xx) ?? [],
          Px = new Map;
        for (const bx of Zx) {
          const xx = Px.get(bx.prop) ?? [];
          xx.push(bx), Px.set(bx.prop, xx)
        }
        const Ux = [];
        for (const bx of Object.keys(xx)) {
          const px = xx[bx];
          if (null === px || void 0 === px) continue;
          const gx = Px.get(bx);
          if (gx) {
            if (gx.some((xx => !0 === xx.ignore || "none" === xx.kind))) continue;
            for (const xx of gx) xx.name && this._assignNamespace(xx.name)
          }
          Ux.push(px)
        }
        for (const bx of Ux) mb(bx) || this._gatherNamespaces(bx, px)
      }
      _assignNamespace(xx, px) {
        const gx = tb(xx);
        if (gx?.ns) {
          const xx = gx.ns.toLowerCase();
          this._ns.get(xx) || this._ns.set(xx, px ?? this._buildNsPrefix(xx))
        } else if ("xmlns" === px) {
          const xx = gx.name.toLowerCase();
          this._ns.get(xx) || this._ns.set(xx, px ?? this._buildNsPrefix(xx))
        }
      }
      _buildNsPrefix(xx) {
        let px, gx = !1;
        do {
          px = "ns" + this._prefixCount++;
          for (const xx of Array.from(this._ns.values()))
            if (xx === px) {
              gx = !0;
              break
            }
        } while (gx);
        return px
      }
    }
    class Rb {}
    var Ab;
    Rb.OpenTag = "<", Rb.CloseTag = ">", Rb.Slash = "/", Rb.Question = "?", Rb.Quote = '"', Rb.Equal = "=", Rb.Space = " ", Rb.Semicolon = ":", Rb.Dec = "<?xml", Rb.Xml = "xml", Rb.Xmlns = "xmlns", Rb.Xsi = "xsi", Rb.VersionKeyword = "version", Rb.EncodingKeyword = "encoding", Rb.StandaloneKeyword = "standalone",
      function(xx) {
        xx[xx.Declaration = 0] = "Declaration", xx[xx.Tag = 1] = "Tag", xx[xx.Attribute = 2] = "Attribute", xx[xx.Text = 3] = "Text"
      }(Ab || (Ab = {}));
    class xF {
      constructor(xx) {
        this._ctxStack = [], this._d = 0, this._w = xx
      }
      dec(xx, px, gx) {
        return this._w.write(Rb.Dec), this._writeAttStr(Rb.VersionKeyword, xx), px && this._writeAttStr(Rb.EncodingKeyword, px), void 0 !== gx && this._writeAttStr(Rb.StandaloneKeyword, gx ? "yes" : "no"), this._w.write(Rb.Question, Rb.CloseTag), this
      }
      att(xx, px, gx) {
        const Zx = this._peekContext();
        if (!Zx) throw new Error("att() without open element");
        if (Zx.closed) throw new Error(`att() after start tag closed for <${Zx.name}>`);
        if (this._isXmlnsDecl(xx, px)) {
          if (px === Rb.Xmlns) Zx.defaultNs = gx, this._registerNamespace(Zx, "", gx), this._writeAttStr(Rb.Xmlns, gx);
          else if (xx) this._registerNamespace(Zx, px, gx), this._writeAttStr(`${xx}:${px}`, gx);
          else {
            const xx = px.slice(6);
            this._registerNamespace(Zx, xx, gx), this._writeAttStr(px, gx)
          }
          return Zx.lastToken = Ab.Attribute, this
        }
        let Px = px;
        if (xx) {
          Px = `${this._ensurePrefixDeclared(Zx,xx)}:${px}`
        }
        return Zx.lastToken = Ab.Attribute, this._writeAttStr(Px, gx), this
      }
      ele(xx, px) {
        const gx = this._peekContext();
        gx && this._closeOpenTagIfNeeded(gx);
        let Zx = px;
        if (xx) {
          Zx = `${this._lookupPrefix(xx)??xx}:${px}`
        }
        return this._pushContext(Zx, ++this._d), this._w.write(Rb.OpenTag, Zx), this
      }
      text(xx) {
        const px = this._peekContext();
        if (!px) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(px), px.lastToken = Ab.Text, this._w.write(this._escText(xx)), this
      }
      end() {
        const xx = this._popContext();
        return xx && (this._d--, xx.closed ? this._w.write(Rb.OpenTag, Rb.Slash, xx.name, Rb.CloseTag) : this._w.write(Rb.Slash, Rb.CloseTag)), this
      }
      _pushContext(xx, px) {
        const gx = new xF.Context(xx, px);
        return this._ctxStack.push(gx), gx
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
      _writeAttStr(xx, px) {
        this._w.write(Rb.Space, xx, Rb.Equal, Rb.Quote, this._escAttr(px), Rb.Quote)
      }
      _lookupPrefix(xx) {
        let px = this._ctxStack.length - 1;
        if (px >= 0)
          do {
            const gx = this._ctxStack[px--],
              Zx = gx.ns2prefix?.get(xx);
            if (Zx) return Zx
          } while (px >= 0)
      }
      _escText(xx) {
        return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(xx) {
        return this._escText(xx).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(xx, px) {
        if (xx) return xx === Rb.Xmlns;
        const gx = px.length,
          Zx = Rb.Xmlns.length;
        return gx >= Zx && (px.startsWith(Rb.Xmlns) && (px.length == Zx || px[Zx] == Rb.Semicolon))
      }
      _registerNamespace(xx, px, gx) {
        if (px === Rb.Xml || px === Rb.Xmlns) throw new Error(`reserved prefix '${px}'`);
        const Zx = xx.prefix2ns.get(px);
        if (Zx && Zx !== gx) throw new Error(`prefix '${px}' already bound to a different namespace`);
        xx.ns2prefix.get(gx) || xx.ns2prefix.set(gx, px), xx.prefix2ns.set(px, gx)
      }
      _allocPrefix(xx) {
        let px = 1;
        for (;;) {
          const gx = "ns" + px++;
          if (!xx.prefix2ns.has(gx)) return gx
        }
      }
      _ensurePrefixDeclared(xx, px) {
        const gx = this._lookupPrefix(px);
        if (gx) return gx;
        if (xx.closed) throw new Error(`can not declare namespace after start tag closed for <${xx.name}>`);
        const Zx = this._allocPrefix(xx);
        return this._writeAttStr(`${Rb.Xmlns}:${Zx}`, px), this._registerNamespace(xx, Zx, px), Zx
      }
      _closeOpenTagIfNeeded(xx) {
        xx.closed || (this._w.write(Rb.CloseTag), xx.closed = !0)
      }
    }
    xF.Context = class {
      constructor(xx, px) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = xx, this.depth = px
      }
    };
    class pF {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        if (0 === px.length) return this;
        const Zx = px.join("");
        return this._chunks.push(Zx), this.count += Zx.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class gF {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = xx, this._opts = px, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        if (0 === px.length) return this;
        const Zx = px.join("");
        if (0 === Zx.length) return this;
        this._pending += Zx, this._pendingChars += Zx.length;
        const Px = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Px && this.flush(), this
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
    const ZF = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      PF = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var UF, bF;
    ! function(xx) {
      xx.micron = "micron", xx.millimeter = "millimeter", xx.centimeter = "centimeter", xx.inch = "inch", xx.foot = "foot", xx.meter = "meter"
    }(UF || (UF = {})),
    function(xx) {
      xx.model = "model", xx.solidsupport = "solidsupport", xx.support = "support", xx.surface = "surface", xx.other = "other"
    }(bF || (bF = {}));
    const FF = "http://schemas.openxmlformats.org/package/2006/content-types",
      fF = "http://schemas.openxmlformats.org/package/2006/relationships";
    var zF;
    ! function(xx) {
      xx.Relationships = "application/vnd.openxmlformats-package.relationships+xml", xx.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", xx.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", xx.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", xx.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", xx.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", xx.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", xx.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", xx.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", xx.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", xx.Png = "image/png", xx.Jpeg = "image/jpeg", xx.Tiff = "image/tiff", xx.Xml = "application/xml"
    }(zF || (zF = {}));
    const kF = "_rels/",
      sF = "3D/",
      aF = "3dmodel.model",
      wF = ".rels",
      NF = "[Content_Types].xml";
    class lF {
      static IsKnown(xx) {
        return lF.Known.has(xx)
      }
      static IsThreeDimModel(xx) {
        return xx === lF.ThreeDimModel
      }
    }
    lF.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", lF.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", lF.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", lF.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", lF.Known = new Set([lF.ThreeDimModel, lF.Thumbnail, lF.PrintTicket, lF.MustPreserve]);
    let IF = (() => {
        let xx, px, gx = [Xb({
            ns: FF,
            name: "Types"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfContentTypes"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      cF = (() => {
        let xx, px, gx, Zx, Px = [Xb({
            ns: FF,
            name: "Default"
          })],
          Ux = [],
          bx = [],
          Fx = [],
          fx = [],
          zx = [];
        px = class {
          constructor(xx, px) {
            this.ext = (0, Lx.l)(this, bx, void 0), this.ct = ((0, Lx.l)(this, Fx), (0, Lx.l)(this, fx, void 0)), (0, Lx.l)(this, zx), this.ext = xx, this.ct = px
          }
        };
        return (0, Lx.o)(px, "ThreeMfContentType"), (() => {
          const kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: {
              ns: FF,
              name: "Extension"
            }
          })], Zx = [Db({
            name: {
              ns: FF,
              name: "ContentType"
            }
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: xx => "ext" in xx,
              get: xx => xx.ext,
              set: (xx, px) => {
                xx.ext = px
              }
            },
            metadata: kx
          }, bx, Fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: xx => "ct" in xx,
              get: xx => xx.ct,
              set: (xx, px) => {
                xx.ct = px
              }
            },
            metadata: kx
          }, fx, zx), (0, Lx.h)(null, xx = {
            value: px
          }, Px, {
            kind: "class",
            name: px.name,
            metadata: kx
          }, null, Ux), px = xx.value, kx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kx
          }), (0, Lx.l)(px, Ux)
        })(), px
      })(),
      vF = (() => {
        let xx, px, gx = [Xb({
            ns: fF,
            name: "Relationships"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfRelationships"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      dF = (() => {
        let xx, px, gx, Zx, Px, Ux = [Xb({
            ns: fF,
            name: "Relationship"
          })],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        px = class {
          constructor(xx, px, gx) {
            this.id = (0, Lx.l)(this, Fx, void 0), this.type = ((0, Lx.l)(this, fx), (0, Lx.l)(this, zx, void 0)), this.target = ((0, Lx.l)(this, kx), (0, Lx.l)(this, sx, void 0)), (0, Lx.l)(this, ax), this.id = xx, this.type = px, this.target = gx
          }
        };
        return (0, Lx.o)(px, "ThreeMfRelationship"), (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "Id"
          })], Zx = [Db({
            name: "Type"
          })], Px = [Db({
            name: "Target"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, px) => {
                xx.id = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, px) => {
                xx.type = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: xx => "target" in xx,
              get: xx => xx.target,
              set: (xx, px) => {
                xx.target = px
              }
            },
            metadata: wx
          }, sx, ax), (0, Lx.h)(null, xx = {
            value: px
          }, Ux, {
            kind: "class",
            name: px.name,
            metadata: wx
          }, null, bx), px = xx.value, wx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          }), (0, Lx.l)(px, bx)
        })(), px
      })();
    class YF {
      constructor(xx, px, gx) {
        this.contentTypes = xx, this.relationships = px, this.model = gx
      }
    }
    class qF {
      static Zero() {
        return new qF([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(xx) {
        this.values = xx
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class hF {
      constructor(xx) {
        this.o = xx, this._f = new ub(xx)
      }
      toString(xx) {
        return xx.values.map((xx => this._f.toString(xx))).join(" ")
      }
    }
    let nF = (() => {
        let xx, px, gx, Zx, Px, Ux = [Xb({
            ns: ZF,
            name: "model"
          })],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        px = class {
          constructor() {
            this.unit = (0, Lx.l)(this, Fx, UF.millimeter), this.requiredextensions = ((0, Lx.l)(this, fx), (0, Lx.l)(this, zx, void 0)), this.recommendedextensions = ((0, Lx.l)(this, kx), (0, Lx.l)(this, sx, void 0)), this.metadata = (0, Lx.l)(this, ax)
          }
        };
        return (0, Lx.o)(px, "ThreeMfModel"), (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "unit"
          })], Zx = [Db({
            name: "requiredextensions"
          })], Px = [Db({
            name: "recommendedextensions"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: xx => "unit" in xx,
              get: xx => xx.unit,
              set: (xx, px) => {
                xx.unit = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "requiredextensions" in xx,
              get: xx => xx.requiredextensions,
              set: (xx, px) => {
                xx.requiredextensions = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "recommendedextensions" in xx,
              get: xx => xx.recommendedextensions,
              set: (xx, px) => {
                xx.recommendedextensions = px
              }
            },
            metadata: wx
          }, sx, ax), (0, Lx.h)(null, xx = {
            value: px
          }, Ux, {
            kind: "class",
            name: px.name,
            metadata: wx
          }, null, bx), px = xx.value, wx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          })
        })(), px.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, Lx.l)(px, bx), px
      })(),
      oF = (() => {
        let xx, px, gx, Zx, Px, Ux = [Xb({
            ns: ZF,
            name: "meta"
          })],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        px = class {
          constructor(xx, px, gx, Zx) {
            this.name = (0, Lx.l)(this, Fx, void 0), this.preserve = ((0, Lx.l)(this, fx), (0, Lx.l)(this, zx, void 0)), this.type = ((0, Lx.l)(this, kx), (0, Lx.l)(this, sx, void 0)), this.value = (0, Lx.l)(this, ax), this.name = xx, this.value = px, this.preserve = gx, this.type = Zx
          }
        };
        return (0, Lx.o)(px, "ThreeMfMeta"), (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "name"
          })], Zx = [Db({
            name: "preserve"
          })], Px = [Db({
            name: "type"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, px) => {
                xx.name = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: xx => "preserve" in xx,
              get: xx => xx.preserve,
              set: (xx, px) => {
                xx.preserve = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, px) => {
                xx.type = px
              }
            },
            metadata: wx
          }, sx, ax), (0, Lx.h)(null, xx = {
            value: px
          }, Ux, {
            kind: "class",
            name: px.name,
            metadata: wx
          }, null, bx), px = xx.value, wx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          }), (0, Lx.l)(px, bx)
        })(), px
      })(),
      LF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "metadatagroup"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfMetadataGroup"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      TF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "resources"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.object = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfResources"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      CF = (() => {
        let xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx = [Xb({
            ns: ZF,
            name: "object"
          })],
          kx = [],
          sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [],
          cx = [],
          vx = [],
          dx = [],
          Yx = [],
          qx = [],
          hx = [],
          nx = [],
          ox = [];
        px = class {
          constructor(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF.model;
            this.id = (0, Lx.l)(this, sx, void 0), this.type = ((0, Lx.l)(this, ax), (0, Lx.l)(this, wx, void 0)), this.thumbnail = ((0, Lx.l)(this, Nx), (0, Lx.l)(this, lx, void 0)), this.partnumber = ((0, Lx.l)(this, Ix), (0, Lx.l)(this, cx, void 0)), this.name = ((0, Lx.l)(this, vx), (0, Lx.l)(this, dx, void 0)), this.pid = ((0, Lx.l)(this, Yx), (0, Lx.l)(this, qx, void 0)), this.pindex = ((0, Lx.l)(this, hx), (0, Lx.l)(this, nx, void 0)), this.metadatagroup = (0, Lx.l)(this, ox), this.id = xx, this.type = px
          }
        };
        return (0, Lx.o)(px, "ThreeMfObject"), (() => {
          const Tx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "id"
          })], Zx = [Db({
            name: "type"
          })], Px = [Db({
            name: "thumbnail"
          })], Ux = [Db({
            name: "partnumber"
          })], bx = [Db({
            name: "name"
          })], Fx = [Db({
            name: "pid"
          })], fx = [Db({
            name: "pindex"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, px) => {
                xx.id = px
              }
            },
            metadata: Tx
          }, sx, ax), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: xx => "type" in xx,
              get: xx => xx.type,
              set: (xx, px) => {
                xx.type = px
              }
            },
            metadata: Tx
          }, wx, Nx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: xx => "thumbnail" in xx,
              get: xx => xx.thumbnail,
              set: (xx, px) => {
                xx.thumbnail = px
              }
            },
            metadata: Tx
          }, lx, Ix), (0, Lx.h)(null, null, Ux, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "partnumber" in xx,
              get: xx => xx.partnumber,
              set: (xx, px) => {
                xx.partnumber = px
              }
            },
            metadata: Tx
          }, cx, vx), (0, Lx.h)(null, null, bx, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, px) => {
                xx.name = px
              }
            },
            metadata: Tx
          }, dx, Yx), (0, Lx.h)(null, null, Fx, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: xx => "pid" in xx,
              get: xx => xx.pid,
              set: (xx, px) => {
                xx.pid = px
              }
            },
            metadata: Tx
          }, qx, hx), (0, Lx.h)(null, null, fx, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: xx => "pindex" in xx,
              get: xx => xx.pindex,
              set: (xx, px) => {
                xx.pindex = px
              }
            },
            metadata: Tx
          }, nx, ox), (0, Lx.h)(null, xx = {
            value: px
          }, zx, {
            kind: "class",
            name: px.name,
            metadata: Tx
          }, null, kx), px = xx.value, Tx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Tx
          }), (0, Lx.l)(px, kx)
        })(), px
      })(),
      HF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "mesh"
          })],
          Zx = [];
        px = class {
          constructor(xx, px) {
            this.vertices = xx ?? new BF, this.triangles = px ?? new XF
          }
        };
        return (0, Lx.o)(px, "ThreeMfMesh"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      BF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "vertices"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfVertices"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      eF = (() => {
        let xx, px, gx, Zx, Px, Ux = [Xb({
            ns: ZF,
            name: "vertex"
          })],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        px = class {
          constructor() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, Lx.l)(this, Fx, void 0), this.y = ((0, Lx.l)(this, fx), (0, Lx.l)(this, zx, void 0)), this.z = ((0, Lx.l)(this, kx), (0, Lx.l)(this, sx, void 0)), (0, Lx.l)(this, ax), this.x = xx, this.y = px, this.z = gx
          }
        };
        return (0, Lx.o)(px, "ThreeMfVertex"), (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "x"
          })], Zx = [Db({
            name: "y"
          })], Px = [Db({
            name: "z"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: xx => "x" in xx,
              get: xx => xx.x,
              set: (xx, px) => {
                xx.x = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: xx => "y" in xx,
              get: xx => xx.y,
              set: (xx, px) => {
                xx.y = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: xx => "z" in xx,
              get: xx => xx.z,
              set: (xx, px) => {
                xx.z = px
              }
            },
            metadata: wx
          }, sx, ax), (0, Lx.h)(null, xx = {
            value: px
          }, Ux, {
            kind: "class",
            name: px.name,
            metadata: wx
          }, null, bx), px = xx.value, wx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          }), (0, Lx.l)(px, bx)
        })(), px
      })(),
      XF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "triangles"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfTriangles"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      yF = (() => {
        let xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx = [Xb({
            ns: ZF,
            name: "triangle"
          })],
          kx = [],
          sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [],
          cx = [],
          vx = [],
          dx = [],
          Yx = [],
          qx = [],
          hx = [],
          nx = [],
          ox = [];
        px = class {
          constructor(xx, px, gx) {
            this.v1 = (0, Lx.l)(this, sx, void 0), this.v2 = ((0, Lx.l)(this, ax), (0, Lx.l)(this, wx, void 0)), this.v3 = ((0, Lx.l)(this, Nx), (0, Lx.l)(this, lx, void 0)), this.p1 = ((0, Lx.l)(this, Ix), (0, Lx.l)(this, cx, void 0)), this.p2 = ((0, Lx.l)(this, vx), (0, Lx.l)(this, dx, void 0)), this.p3 = ((0, Lx.l)(this, Yx), (0, Lx.l)(this, qx, void 0)), this.pid = ((0, Lx.l)(this, hx), (0, Lx.l)(this, nx, void 0)), (0, Lx.l)(this, ox), this.v1 = xx, this.v2 = px, this.v3 = gx
          }
        };
        return (0, Lx.o)(px, "ThreeMfTriangle"), (() => {
          const Tx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "v1"
          })], Zx = [Db({
            name: "v2"
          })], Px = [Db({
            name: "v3"
          })], Ux = [Db({
            name: "p1"
          })], bx = [Db({
            name: "p2"
          })], Fx = [Db({
            name: "p3"
          })], fx = [Db({
            name: "pid"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: xx => "v1" in xx,
              get: xx => xx.v1,
              set: (xx, px) => {
                xx.v1 = px
              }
            },
            metadata: Tx
          }, sx, ax), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: xx => "v2" in xx,
              get: xx => xx.v2,
              set: (xx, px) => {
                xx.v2 = px
              }
            },
            metadata: Tx
          }, wx, Nx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: xx => "v3" in xx,
              get: xx => xx.v3,
              set: (xx, px) => {
                xx.v3 = px
              }
            },
            metadata: Tx
          }, lx, Ix), (0, Lx.h)(null, null, Ux, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: xx => "p1" in xx,
              get: xx => xx.p1,
              set: (xx, px) => {
                xx.p1 = px
              }
            },
            metadata: Tx
          }, cx, vx), (0, Lx.h)(null, null, bx, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: xx => "p2" in xx,
              get: xx => xx.p2,
              set: (xx, px) => {
                xx.p2 = px
              }
            },
            metadata: Tx
          }, dx, Yx), (0, Lx.h)(null, null, Fx, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: xx => "p3" in xx,
              get: xx => xx.p3,
              set: (xx, px) => {
                xx.p3 = px
              }
            },
            metadata: Tx
          }, qx, hx), (0, Lx.h)(null, null, fx, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: xx => "pid" in xx,
              get: xx => xx.pid,
              set: (xx, px) => {
                xx.pid = px
              }
            },
            metadata: Tx
          }, nx, ox), (0, Lx.h)(null, xx = {
            value: px
          }, zx, {
            kind: "class",
            name: px.name,
            metadata: Tx
          }, null, kx), px = xx.value, Tx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Tx
          }), (0, Lx.l)(px, kx)
        })(), px
      })(),
      DF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "components"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.component = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfComponents"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      JF = (() => {
        let xx, px, gx, Zx, Px = [Xb({
            ns: ZF,
            name: "component"
          })],
          Ux = [],
          bx = [],
          Fx = [],
          fx = [],
          zx = [];
        px = class {
          constructor(xx, px) {
            this.objectid = (0, Lx.l)(this, bx, void 0), this.transform = ((0, Lx.l)(this, Fx), (0, Lx.l)(this, fx, void 0)), (0, Lx.l)(this, zx), this.objectid = xx, this.transform = px
          }
        };
        return (0, Lx.o)(px, "ThreeMfComponent"), (() => {
          const kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "objectid"
          })], Zx = [Db({
            name: "transform",
            formatter: hF
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: xx => "objectid" in xx,
              get: xx => xx.objectid,
              set: (xx, px) => {
                xx.objectid = px
              }
            },
            metadata: kx
          }, bx, Fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: xx => "transform" in xx,
              get: xx => xx.transform,
              set: (xx, px) => {
                xx.transform = px
              }
            },
            metadata: kx
          }, fx, zx), (0, Lx.h)(null, xx = {
            value: px
          }, Px, {
            kind: "class",
            name: px.name,
            metadata: kx
          }, null, Ux), px = xx.value, kx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kx
          }), (0, Lx.l)(px, Ux)
        })(), px
      })(),
      QF = (() => {
        let xx, px, gx, Zx = [Xb({
            ns: ZF,
            name: "basematerials"
          })],
          Px = [],
          Ux = [],
          bx = [];
        px = class {
          constructor(xx) {
            this.id = (0, Lx.l)(this, Ux, void 0), this.base = ((0, Lx.l)(this, bx), []), this.id = xx
          }
        };
        return (0, Lx.o)(px, "ThreeMfBaseMaterials"), (() => {
          const Fx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "id"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: xx => "id" in xx,
              get: xx => xx.id,
              set: (xx, px) => {
                xx.id = px
              }
            },
            metadata: Fx
          }, Ux, bx), (0, Lx.h)(null, xx = {
            value: px
          }, Zx, {
            kind: "class",
            name: px.name,
            metadata: Fx
          }, null, Px), px = xx.value, Fx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Fx
          }), (0, Lx.l)(px, Px)
        })(), px
      })(),
      KF = (() => {
        let xx, px, gx, Zx, Px = [Xb({
            ns: ZF,
            name: "base"
          })],
          Ux = [],
          bx = [],
          Fx = [],
          fx = [],
          zx = [];
        px = class {
          constructor(xx, px) {
            this.name = (0, Lx.l)(this, bx, void 0), this.displaycolor = ((0, Lx.l)(this, Fx), (0, Lx.l)(this, fx, void 0)), (0, Lx.l)(this, zx), this.name = xx, this.displaycolor = px
          }
        };
        return (0, Lx.o)(px, "ThreeMfBase"), (() => {
          const kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "name"
          })], Zx = [Db({
            name: "displaycolor"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name,
              set: (xx, px) => {
                xx.name = px
              }
            },
            metadata: kx
          }, bx, Fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: xx => "displaycolor" in xx,
              get: xx => xx.displaycolor,
              set: (xx, px) => {
                xx.displaycolor = px
              }
            },
            metadata: kx
          }, fx, zx), (0, Lx.h)(null, xx = {
            value: px
          }, Px, {
            kind: "class",
            name: px.name,
            metadata: kx
          }, null, Ux), px = xx.value, kx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kx
          }), (0, Lx.l)(px, Ux)
        })(), px
      })(),
      WF = (() => {
        let xx, px, gx = [Xb({
            ns: ZF,
            name: "build"
          })],
          Zx = [];
        px = class {
          constructor() {
            this.item = []
          }
        };
        return (0, Lx.o)(px, "ThreeMfBuild"), (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Lx.h)(null, xx = {
            value: px
          }, gx, {
            kind: "class",
            name: px.name,
            metadata: Px
          }, null, Zx), px = xx.value, Px && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          }), (0, Lx.l)(px, Zx)
        })(), px
      })(),
      tF = (() => {
        let xx, px, gx, Zx, Px, Ux = [Xb({
            ns: ZF,
            name: "item"
          })],
          bx = [],
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        px = class {
          constructor(xx, px, gx) {
            this.objectid = (0, Lx.l)(this, Fx, void 0), this.transform = ((0, Lx.l)(this, fx), (0, Lx.l)(this, zx, void 0)), this.partnumber = ((0, Lx.l)(this, kx), (0, Lx.l)(this, sx, void 0)), this.metadatagroup = (0, Lx.l)(this, ax), this.objectid = xx, this.transform = px, this.partnumber = gx
          }
        };
        return (0, Lx.o)(px, "ThreeMfItem"), (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          gx = [Db({
            name: "objectid"
          })], Zx = [Db({
            name: "transform",
            formatter: hF
          })], Px = [Db({
            name: "partnumber"
          })], (0, Lx.h)(null, null, gx, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: xx => "objectid" in xx,
              get: xx => xx.objectid,
              set: (xx, px) => {
                xx.objectid = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Lx.h)(null, null, Zx, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: xx => "transform" in xx,
              get: xx => xx.transform,
              set: (xx, px) => {
                xx.transform = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Lx.h)(null, null, Px, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: xx => "partnumber" in xx,
              get: xx => xx.partnumber,
              set: (xx, px) => {
                xx.partnumber = px
              }
            },
            metadata: wx
          }, sx, ax), (0, Lx.h)(null, xx = {
            value: px
          }, Ux, {
            kind: "class",
            name: px.name,
            metadata: wx
          }, null, bx), px = xx.value, wx && Object.defineProperty(px, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          }), (0, Lx.l)(px, bx)
        })(), px
      })();
    class OF {
      constructor(xx, px) {
        this._object = new CF(xx, px)
      }
      withName(xx) {
        return this._object.name = xx, this
      }
      withThumbnail(xx) {
        return this._object.thumbnail = xx, this
      }
      withProperty(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = xx, this._object.id = px, this
      }
      build() {
        return this._object
      }
      reset(xx, px) {
        this._object = new CF(xx, px)
      }
    }
    class VF extends OF {
      constructor(xx) {
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF.model), this._object.content = new DF
      }
      withComponent(xx, px) {
        return this._object.content.component.push(new JF(xx, px)), this
      }
    }
    class MF extends OF {
      constructor(xx) {
        super(xx, bF.model)
      }
      withPostProcessHandlers(xx, px) {
        return this._vh = xx, this._th = px, this
      }
      withData(xx) {
        return this._object.content = this._buildMesh(xx), this
      }
      withMaterial(xx, px) {
        return this._object.pid = xx, this._object.pindex = px, this
      }
      _buildMesh(xx) {
        const px = this._buildVertices(xx.positions),
          gx = this._buildTriangle(xx.indices);
        return new HF(px, gx)
      }
      _buildVertices(xx) {
        const px = new BF;
        if (xx)
          for (let gx = 0; gx < xx.length;) {
            const Zx = xx[gx++],
              Px = xx[gx++],
              Ux = xx[gx++];
            let bx = new eF(Zx, Px, Ux);
            this._vh && (bx = this._vh(bx)), px.vertex.push(bx)
          }
        return px
      }
      _buildTriangle(xx) {
        const px = new XF;
        if (xx)
          for (let gx = 0; gx < xx.length;) {
            const Zx = xx[gx++],
              Px = xx[gx++],
              Ux = xx[gx++];
            let bx = new yF(Zx, Px, Ux);
            this._th && (bx = this._th(bx)), px.triangle.push(bx)
          }
        return px
      }
    }
    class GF {
      constructor(xx) {
        this._m = new QF(xx)
      }
      withColor(xx, px) {
        this._m.base = this._m.base ?? [];
        let gx = this._m.base.find((px => px.name.toLowerCase() === xx.toLowerCase()));
        return gx ? (gx.displaycolor = this._rgbaToHex(px), this) : (gx = new KF(xx, this._rgbaToHex(px)), this._m.base.push(gx), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(xx) {
        const px = xx => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(xx, 1 / 2.2)))),
          gx = px(xx.r).toString(16).padStart(2, "0").toUpperCase(),
          Zx = px(xx.g).toString(16).padStart(2, "0").toUpperCase(),
          Px = px(xx.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof xx.a) {
          return `#${gx}${Zx}${Px}${Math.round(Math.min(255,Math.max(0,255*xx.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${gx}${Zx}${Px}`
      }
    }
    class SF {
      constructor() {
        this._model = new nF, this._objects = new Map
      }
      withMetaData(xx, px, gx, Zx) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new oF(xx, px, gx, Zx)), this
      }
      withMaterial(xx) {
        return xx instanceof GF && (xx = xx.build()), xx && (this._model.resources = this._model.resources ?? new TF, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(xx)), this
      }
      withMesh(xx) {
        return xx instanceof MF && (xx = xx.build()), this._model.resources = this._model.resources ?? new TF, this._model.resources.object.push(xx), this
      }
      withComponents(xx) {
        return xx instanceof VF && (xx = xx.build()), this._model.resources = this._model.resources ?? new TF, this._model.resources.object.push(xx), this
      }
      withBuild(xx, px, gx) {
        return this._model.build = this._model.build ?? new WF, this._model.build.item?.push(new tF(xx, px, gx)), this
      }
      withUnit(xx) {
        return this._model.unit = xx, this
      }
      reset() {
        return this._model = new nF, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    SF.KnownMetaSet = new Set(nF.KnownMeta.map((xx => xx.toLowerCase())));
    class uF {
      withContentType(xx) {
        this._cts || (this._cts = new IF);
        const px = this._cts.items;
        return px.some((px => px.ext === xx.ext && px.ct === xx.ct)) || px.push(xx), this
      }
      withRelationship(xx) {
        this._rs || (this._rs = new vF);
        const px = this._rs.items;
        return px.some((px => px.id === xx.id)) || px.push(xx), this.withContentType(new cF("rels", zF.Relationships)), this
      }
      withModel(xx) {
        return xx instanceof SF && (xx = xx.build()), this._m = xx, this.withContentType(new cF("model", zF.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const xx = `${sF}${aF}`;
        if (!this._rs) {
          const px = `/${xx}`;
          this.withRelationship(new dF("rel0", lF.ThreeDimModel, px))
        }
        return new YF(this._cts, this._rs, this._m)
      }
    }
    class iF {
      constructor(xx) {
        this._o = xx
      }
      get options() {
        return this._o
      }
      async serializeAsync(xx) {
        const px = await this.ensureZipLibReadyAsync();
        if (!px) return;
        const gx = px.Zip,
          Zx = px.ZipDeflate;
        if (!gx || !Zx) throw new Error("fflate Zip / ZipDeflate not available");
        const Px = function(xx, px, gx) {
          const Px = new Zx(px, {
            level: 6
          });
          xx.add(Px);
          const Ux = function(xx) {
              return {
                push: (px, gx) => xx.push(px, gx)
              }
            }(Px),
            bx = new gF(Ux),
            Fx = new xF(bx).dec("1.0", "UTF-8");
          new jb(Fx).serialize(gx), bx.finish()
        };
        for (var Ux = arguments.length, bx = new Array(Ux > 1 ? Ux - 1 : 0), Fx = 1; Fx < Ux; Fx++) bx[Fx - 1] = arguments[Fx];
        const fx = this.toDocument(...bx);
        if (!fx) return;
        const zx = new gx(xx);
        Px(zx, NF, fx.contentTypes), Px(zx, `${kF}${wF}`, fx.relationships), Px(zx, `${sF}${aF}`, fx.model), zx.end()
      }
      toDocument() {
        const xx = (new SF).withUnit(this._o?.unit ?? UF.millimeter);
        if (this.options.metadata)
          for (const Px in this.options.metadata) xx.withMetaData(Px, this.options.metadata[Px]);
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return (new uF).withModel(this.toModel(xx, ...gx)).build()
      }
    }
    class rF {
      static async SerializeToMemoryAsync(xx) {
        const px = new Array;
        let gx = 0;
        for (var Zx = arguments.length, Px = new Array(Zx > 1 ? Zx - 1 : 0), Ux = 1; Ux < Zx; Ux++) Px[Ux - 1] = arguments[Ux];
        if (await xx.serializeAsync((function(xx, Zx, Px) {
            px.push(Zx), gx += Zx.length
          }), ...Px), !gx) return;
        const bx = new Uint8Array(gx);
        let Fx = 0;
        for (const fx of px) bx.set(fx, Fx), Fx += fx.length;
        return bx
      }
    }
    class mF {}
    mF.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class EF {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = xx, this._to = px, this._step = gx, this._i = xx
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
    class jF extends iF {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...jF.DefaultOptions,
          ...xx
        })
      }
      toModel(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        gx = gx.filter((xx => xx instanceof kZ.d || xx instanceof wx.b));
        const Px = new EF,
          Ux = xx,
          bx = new Map,
          Fx = this.options.exportInstances ? [] : null;
        for (let fx = 0; fx < gx.length; fx++) {
          const xx = gx[fx];
          if (xx instanceof wx.b) {
            Fx?.push(xx);
            continue
          }
          const px = xx.name || `mesh${fx}`,
            Zx = xx.getWorldMatrix(),
            zx = this._handleBabylonTo3mfMatrixTransformToRef(Zx, qF.Zero()),
            kx = xx.iH;
          if (void 0 === kx) continue;
          const sx = 1 == kx.length;
          for (let gx = 0; gx < kx.length; gx++) {
            const Zx = kx[gx],
              Fx = this._extractSubMesh(xx, Zx);
            if (Fx) {
              const xx = sx ? `${px}` : `${px}_${gx}`,
                fx = new MF(Px.next()).withData(Fx).withName(xx).build();
              Ux.withMesh(fx), Ux.withBuild(fx.id, zx), bx.set(Zx, fx)
            }
          }
        }
        if (Fx && Fx.length) {
          const xx = this._groupBy(Fx, (xx => xx.Mzx));
          for (const [px, gx] of Array.from(xx.entries()))
            if (gx && gx.length)
              for (let xx = 0; xx < gx.length; xx++) {
                const Zx = gx[xx].getWorldMatrix(),
                  Px = px.iH;
                for (let xx = 0; xx < Px.length; xx++) {
                  const px = Px[xx],
                    gx = bx.get(px);
                  gx && Ux.withBuild(gx.id, this._handleBabylonTo3mfMatrixTransformToRef(Zx, qF.Zero()))
                }
              }
        }
        return Ux.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const xx = globalThis;
          return xx.fflate || await Px.Tools.LoadScriptAsync(mF.FFLATEUrl), xx.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(xx, px) {
        const gx = xx.qbx();
        if (!gx) return;
        const Zx = xx.getVerticesData(jF._PositionKind);
        if (!Zx) return;
        if (0 == px.indexStart && px.indexCount == gx.length) return {
          positions: Zx,
          indices: gx
        };
        const Px = px.indexStart,
          Ux = new Map,
          bx = [],
          Fx = new Uint32Array(px.indexCount);
        for (let fx = 0; fx < px.indexCount; fx++) {
          const xx = gx[Px + fx];
          let px = Ux.get(xx);
          if (void 0 === px) {
            px = Ux.size, Ux.set(xx, px);
            const gx = 3 * xx;
            bx.push(Zx[gx], Zx[gx + 1], Zx[gx + 2])
          }
          Fx[fx] = px
        }
        return {
          positions: new Float32Array(bx),
          indices: Fx
        }
      }
      _groupBy(xx, px) {
        const gx = new Map;
        for (const Zx of xx) {
          const xx = px(Zx),
            Px = gx.get(xx);
          Px ? Px.push(Zx) : gx.set(xx, [Zx])
        }
        return gx
      }
      _handleBabylonTo3mfMatrixTransformToRef(xx, px) {
        const gx = xx.multiplyToRef(jF._R_BJS_TO_3MF, Wx.b.Zero()).m;
        return px.values = [gx[0], gx[1], gx[2], gx[4], gx[5], gx[6], gx[8], gx[9], gx[10], gx[12], gx[13], gx[14]], px
      }
    }
    jF.DefaultOptions = {
      unit: UF.meter,
      exportInstances: !1
    }, jF._PositionKind = "position", jF._R_BJS_TO_3MF = Wx.b.RotationX(Math.PI / 2).multiply(Wx.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);