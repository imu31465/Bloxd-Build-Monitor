export const id = 290;
export const ids = [290, 295];
export const modules = {
  56891: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(56837),
      aU = FU(43761);
    let gU = !1;

    function pU() {
      gU || (gU = !0, aU.e.prototype._sphericalPolynomialTargetSize = 0, aU.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aU.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((UU => {
              this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(UU) {
          this._texture && (this._texture._sphericalPolynomial = UU)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  40512: (UU, uU, FU) => {
    FU.d(uU, {
      Color3: () => tU.c,
      d: () => tU.e
    });
    var tU = FU(40516);
    (0, tU.f)()
  },
  41077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41083);
    class aU {
      static GetPlanes(UU) {
        const uU = [];
        for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
        return aU.GetPlanesToRef(UU, uU), uU
      }
      static GetNearPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
      }
      static GetFarPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
      }
      static GetLeftPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
      }
      static GetRightPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
      }
      static GetTopPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
      }
      static GetBottomPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
      }
      static GetPlanesToRef(UU, uU) {
        aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
      }
      static IsPointInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; FU++)
          if (uU[FU].dotCoordinate(UU) < 0) return !1;
        return !0
      }
    }
  },
  41083: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU, aU) {
        this.normal = new tU.p(UU, uU, FU), this.d = aU
      }
      opU() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let UU = this.normal.getHashCode();
        return UU = 397 * UU ^ this.d, UU
      }
      normalize() {
        const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let uU = 0;
        return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
      }
      transform(UU) {
        const uU = aU._TmpMatrix;
        UU.invertToRef(uU);
        const FU = uU.m,
          tU = this.normal.x,
          gU = this.normal.y,
          pU = this.normal.z,
          nU = this.d,
          NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
          dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
          AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
          oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
        return new aU(NU, dU, AU, oU)
      }
      dotCoordinate(UU) {
        return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
      }
      copyFromPoints(UU, uU, FU) {
        const tU = uU.x - UU.x,
          aU = uU.y - UU.y,
          gU = uU.z - UU.z,
          pU = FU.x - UU.x,
          nU = FU.y - UU.y,
          NU = FU.z - UU.z,
          dU = aU * NU - gU * nU,
          AU = gU * pU - tU * NU,
          oU = tU * nU - aU * pU,
          WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
        let KU;
        return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
      }
      isFrontFacingTo(UU, uU) {
        return tU.p.Dot(this.normal, UU) <= uU
      }
      signedDistanceTo(UU) {
        return tU.p.Dot(UU, this.normal) + this.d
      }
      static FromArray(UU) {
        return new aU(UU[0], UU[1], UU[2], UU[3])
      }
      static FromPoints(UU, uU, FU) {
        const tU = new aU(0, 0, 0, 0);
        return tU.copyFromPoints(UU, uU, FU), tU
      }
      static FromPositionAndNormal(UU, uU) {
        const FU = new aU(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(UU, uU, FU)
      }
      static FromPositionAndNormalToRef(UU, uU, FU) {
        return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
      }
      static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
        const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
        return tU.p.Dot(FU, uU) + aU
      }
    }
    aU._TmpMatrix = tU.e.Identity()
  },
  40392: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Matrix: () => tU.e,
      Quaternion: () => tU.h,
      RegisterMathVector: () => tU.j,
      TmpVectors: () => tU.m,
      Vector2: () => tU.n,
      tL: () => tU.p,
      Vector4: () => tU.s
    });
    var tU = FU(40401);
    (0, tU.j)()
  },
  41436: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU, uU, FU, tU) {
        this.x = UU, this.y = uU, this.width = FU, this.height = tU
      }
      toGlobal(UU, uU) {
        return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
      }
      toGlobalToRef(UU, uU, FU) {
        return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
      }
      clone() {
        return new tU(this.x, this.y, this.width, this.height)
      }
    }
  },
  56837: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(43759),
      pU = FU(40409),
      nU = FU(40516);
    class NU {
      constructor(UU, uU, FU, tU) {
        this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
      }
    }
    class dU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.vY()?.uL().flushFramebuffer();
        const uU = UU.getSize().width,
          FU = UU._sphericalPolynomialTargetSize,
          tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
          aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          gU = tU > 0 && tU < uU && aU,
          pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
          nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
          NU = UU.readPixels(0, pU, void 0, !1),
          dU = UU.readPixels(1, pU, void 0, !1);
        let AU, oU;
        UU.isRenderTarget ? (AU = UU.readPixels(3, pU, void 0, !1), oU = UU.readPixels(2, pU, void 0, !1)) : (AU = UU.readPixels(2, pU, void 0, !1), oU = UU.readPixels(3, pU, void 0, !1));
        const WU = UU.readPixels(4, pU, void 0, !1),
          KU = UU.readPixels(5, pU, void 0, !1),
          xU = UU.gammaSpace,
          LU = tU > 0 && tU < uU && !gU;
        return new Promise((UU => {
          Promise.all([dU, NU, AU, oU, WU, KU]).then((FU => {
            let [aU, gU, pU, NU, dU, AU] = FU, oU = nU;
            if (LU) {
              const UU = 4;
              aU = this._DownsampleFace(aU, uU, tU, UU), gU = this._DownsampleFace(gU, uU, tU, UU), pU = this._DownsampleFace(pU, uU, tU, UU), NU = this._DownsampleFace(NU, uU, tU, UU), dU = this._DownsampleFace(dU, uU, tU, UU), AU = this._DownsampleFace(AU, uU, tU, UU), oU = tU
            }
            const WU = {
              size: oU,
              right: gU,
              left: aU,
              up: pU,
              down: NU,
              front: dU,
              back: AU,
              format: 5,
              type: aU instanceof Float32Array ? 1 : 0,
              gammaSpace: xU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(WU))
          }))
        }))
      }
      static _AreaElement(UU, uU) {
        return Math.atan2(UU * uU, Math.sqrt(UU * UU + uU * uU + 1))
      }
      static _DownsampleFace(UU, uU, FU, tU) {
        const aU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          gU = FU * FU * tU,
          pU = new Float32Array(gU),
          nU = uU / FU,
          NU = 1 / (nU * nU);
        for (let AU = 0; AU < FU; AU++) {
          const UU = Math.floor(AU * nU),
            gU = Math.floor((AU + 1) * nU);
          for (let dU = 0; dU < FU; dU++) {
            const oU = Math.floor(dU * nU),
              WU = Math.floor((dU + 1) * nU),
              KU = (AU * FU + dU) * tU;
            for (let FU = 0; FU < tU; FU++) {
              let nU = 0;
              for (let pU = UU; pU < gU; pU++)
                for (let UU = oU; UU < WU; UU++) nU += aU[(pU * uU + UU) * tU + FU];
              pU[KU + FU] = nU * NU
            }
          }
        }
        if (UU instanceof Float32Array) return pU;
        const dU = new(0, UU.constructor)(gU);
        for (let AU = 0; AU < gU; AU++) dU[AU] = pU[AU] + .5 | 0;
        return dU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
        if (FU > 0 && UU.size > FU) {
          const uU = 5 === UU.format ? 4 : 3,
            tU = ["right", "left", "up", "down", "front", "back"],
            aU = {};
          for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
          UU = {
            ...UU,
            ...aU,
            size: FU
          }
        }
        const tU = new gU.b;
        let NU = 0;
        const dU = 2 / UU.size,
          AU = dU,
          oU = .5 * dU,
          WU = oU - 1;
        for (let gU = 0; gU < 6; gU++) {
          const uU = this._FileFaces[gU],
            FU = UU[uU.name];
          let KU = WU;
          const xU = 5 === UU.format ? 4 : 3;
          for (let gU = 0; gU < UU.size; gU++) {
            let LU = WU;
            for (let AU = 0; AU < UU.size; AU++) {
              const WU = uU.worldAxisForFileX.scale(LU).add(uU.worldAxisForFileY.scale(KU)).add(uU.worldAxisForNormal);
              WU.normalize();
              const eU = this._AreaElement(LU - oU, KU - oU) - this._AreaElement(LU - oU, KU + oU) - this._AreaElement(LU + oU, KU - oU) + this._AreaElement(LU + oU, KU + oU);
              let bU = FU[gU * UU.size * xU + AU * xU + 0],
                qU = FU[gU * UU.size * xU + AU * xU + 1],
                CU = FU[gU * UU.size * xU + AU * xU + 2];
              isNaN(bU) && (bU = 0), isNaN(qU) && (qU = 0), isNaN(CU) && (CU = 0), 0 === UU.type && (bU /= 255, qU /= 255, CU /= 255), UU.gammaSpace && (bU = Math.pow((0, aU.Clamp)(bU), pU.k), qU = Math.pow((0, aU.Clamp)(qU), pU.k), CU = Math.pow((0, aU.Clamp)(CU), pU.k));
              const vU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(bU, qU, CU);
                if (UU > vU) {
                  const uU = vU / UU;
                  bU *= uU, qU *= uU, CU *= uU
                }
              } else bU = (0, aU.Clamp)(bU, 0, vU), qU = (0, aU.Clamp)(qU, 0, vU), CU = (0, aU.Clamp)(CU, 0, vU);
              const iU = new nU.c(bU, qU, CU);
              tU.addLight(WU, iU, eU), NU += eU, LU += dU
            }
            KU += AU
          }
        }
        const KU = 6 * (4 * Math.PI) / 6 / NU;
        return tU.scaleInPlace(KU), tU.convertIncidentRadianceToIrradiance(), tU.convertIrradianceToLambertianRadiance(), gU.e.FromHarmonics(tU)
      }
    }
    dU._FileFaces = [new NU("right", new tU.p(1, 0, 0), new tU.p(0, 0, -1), new tU.p(0, -1, 0)), new NU("left", new tU.p(-1, 0, 0), new tU.p(0, 0, 1), new tU.p(0, -1, 0)), new NU("up", new tU.p(0, 1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, 1)), new NU("down", new tU.p(0, -1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, -1)), new NU("front", new tU.p(0, 0, 1), new tU.p(1, 0, 0), new tU.p(0, -1, 0)), new NU("back", new tU.p(0, 0, -1), new tU.p(-1, 0, 0), new tU.p(0, -1, 0))], dU.MAX_HDRI_VALUE = 4096, dU.PRESERVE_CLAMPED_COLORS = !1
  },
  56723: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.g,
      d: () => tU.o
    });
    var tU = FU(43811);
    (0, tU.t)()
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  56877: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(56862),
      aU = FU(56880);
    class gU {
      static ExpandRGBDTexture(UU) {
        const uU = UU._texture;
        if (!uU || !UU.isRGBD) return;
        const aU = uU.uL(),
          gU = aU.getCaps(),
          pU = uU.isReady;
        let nU = !1;
        gU.textureHalfFloatRender && gU.textureHalfFloatLinearFiltering ? (nU = !0, uU.type = 2) : gU.textureFloatRender && gU.textureFloatLinearFiltering && (nU = !0, uU.type = 1), nU && (uU.isReady = !1, uU._isRGBD = !1, uU.invertY = !1);
        const NU = async () => {
          const gU = aU.isWebGPU,
            pU = gU ? 1 : 0;
          uU.isReady = !1, gU ? await FU.e(695).then((() => FU(67460))) : await FU.e(677).then((() => FU(67462)));
          const nU = new tU.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aU, !1, void 0, uU.type, void 0, null, !1, void 0, pU);
          nU.externalTextureSamplerBinding = !0;
          const NU = aU.createRenderTargetTexture(uU.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: uU.samplingMode,
            type: uU.type,
            format: 5
          });
          nU.onEffectCreatedObservable.addOnce((FU => {
            FU.executeWhenCompiled((() => {
              nU.onApply = UU => {
                UU._bindTexture("textureSampler", uU), UU.setFloat2("scale", 1, 1)
              }, UU.vY()?.postProcessManager.directRender([nU], NU, !0), aU.restoreDefaultFramebuffer(), aU._releaseTexture(uU), nU && nU.dispose(), NU._swapAndDie(uU), uU.isReady = !0
            }))
          }))
        };
        nU && (pU ? NU() : UU.onLoadObservable.addOnce(NU))
      }
      static async EncodeTextureToRGBD(UU, uU) {
        let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return uU.uL().isWebGPU ? await FU.e(696).then((() => FU(67478))) : await FU.e(678).then((() => FU(67472))), await (0, aU.c)("rgbdEncode", UU, uU, tU, 1, 5)
      }
    }
  },
  67270: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AsyncLoop: () => tU.d,
      RegisterTools: () => tU.f,
      Tools: () => tU.i,
      className: () => tU.m
    });
    var tU = FU(43859);
    (0, tU.f)()
  },
  56909: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    class tU {
      constructor(UU) {
        this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
          workerPromise: Promise.resolve(UU),
          idle: !0
        })))
      }
      dispose() {
        for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
          UU.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(UU) {
        this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
      }
      _executeOnIdleWorker(UU) {
        for (const uU of this._workerInfos)
          if (uU.idle) return this._execute(uU, UU), !0;
        return !1
      }
      _execute(UU, uU) {
        UU.idle = !1, UU.workerPromise.then((FU => {
          uU(FU, (() => {
            const uU = this._pendingActions.shift();
            uU ? this._execute(UU, uU) : UU.idle = !0
          }))
        }))
      }
    }
    class aU extends tU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.DefaultOptions;
        super([]), this._maxWorkers = UU, this._createWorkerAsync = uU, this._options = FU
      }
      push(UU) {
        if (!this._executeOnIdleWorker(UU))
          if (this._workerInfos.length < this._maxWorkers) {
            const uU = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(uU), this._execute(uU, UU)
          } else this._pendingActions.push(UU)
      }
      _execute(UU, uU) {
        UU.timeoutId && (clearTimeout(UU.timeoutId), delete UU.timeoutId), super._execute(UU, ((FU, tU) => {
          uU(FU, (() => {
            tU(), UU.idle && (UU.timeoutId = setTimeout((() => {
              UU.workerPromise.then((UU => {
                UU.terminate()
              }));
              const uU = this._workerInfos.indexOf(UU); - 1 !== uU && this._workerInfos.splice(uU, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aU.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67306: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AbstractThreeMfSerializer: () => Yn,
      BVHExporter: () => yp,
      ContentTypeFileName: () => en,
      DefaultXmlSerializerFormatOptions: () => fp,
      DefaultXmlSerializerNumberOptions: () => Rp,
      EXT_lights_area: () => ba,
      EXT_mesh_gpu_instancing: () => Bt,
      EXT_texture_avif: () => pp,
      EXT_texture_webp: () => Fp,
      GLTF2Export: () => rt,
      GLTFData: () => dU,
      GetXmlFieldMeta: () => Ip,
      GetXmlName: () => kp,
      IsQualifiedName: () => cp,
      KHR_draco_mesh_compression: () => Vt,
      KHR_interactivity: () => Aa,
      KHR_lights_punctual: () => pa,
      KHR_materials_anisotropy: () => ia,
      KHR_materials_clearcoat: () => Ea,
      KHR_materials_coat: () => Za,
      KHR_materials_diffuse_roughness: () => Ig,
      KHR_materials_diffuse_transmission: () => Ba,
      KHR_materials_dispersion: () => fa,
      KHR_materials_emissive_strength: () => Ha,
      KHR_materials_fuzz: () => og,
      KHR_materials_ior: () => Va,
      KHR_materials_iridescence: () => Fg,
      KHR_materials_openpbr: () => Xg,
      KHR_materials_sheen: () => pg,
      KHR_materials_specular: () => Lg,
      KHR_materials_transmission: () => Cg,
      KHR_materials_unlit: () => Pg,
      KHR_materials_volume: () => cg,
      KHR_materials_volume_scatter: () => Zg,
      KHR_texture_basisu: () => Yg,
      KHR_texture_transform: () => Og,
      Known3mfRelationshipTypes: () => bn,
      KnownI3mfContentType: () => An,
      Matrix3d: () => Pn,
      MatrixFormatter: () => hn,
      ModelFileName: () => xn,
      NumberFormatter: () => Tp,
      OBJExport: () => pU,
      Object3dDirName: () => Kn,
      OpenXmlContentTypesNamespace: () => Nn,
      OpenXmlRelationshipsNamespace: () => dn,
      RegisterEXT_lights_area: () => Ca,
      RegisterEXT_mesh_gpu_instancing: () => Xt,
      RegisterEXT_texture_avif: () => Np,
      RegisterEXT_texture_webp: () => ap,
      RegisterKHR_draco_mesh_compression: () => Ua,
      RegisterKHR_interactivity: () => Wa,
      RegisterKHR_lights_punctual: () => Na,
      RegisterKHR_materials_anisotropy: () => Ga,
      RegisterKHR_materials_clearcoat: () => ca,
      RegisterKHR_materials_coat: () => Qa,
      RegisterKHR_materials_diffuse_roughness: () => Bg,
      RegisterKHR_materials_diffuse_transmission: () => Xa,
      RegisterKHR_materials_dispersion: () => Oa,
      RegisterKHR_materials_emissive_strength: () => wa,
      RegisterKHR_materials_fuzz: () => Kg,
      RegisterKHR_materials_ior: () => Ug,
      RegisterKHR_materials_iridescence: () => ag,
      RegisterKHR_materials_openpbr: () => fg,
      RegisterKHR_materials_sheen: () => Ng,
      RegisterKHR_materials_specular: () => bg,
      RegisterKHR_materials_transmission: () => ig,
      RegisterKHR_materials_unlit: () => Eg,
      RegisterKHR_materials_volume: () => Jg,
      RegisterKHR_materials_volume_scatter: () => Qg,
      RegisterKHR_texture_basisu: () => Dg,
      RegisterKHR_texture_transform: () => Hg,
      RelationshipDirName: () => Wn,
      RelationshipFileName: () => Ln,
      ResolveFormatOptions: () => Op,
      ResolveNumberOptions: () => lp,
      STLExport: () => dp,
      ST_ObjectType: () => nn,
      ST_Unit: () => pn,
      StringXmlWriter: () => Fn,
      ThreeDimModelNamespace: () => an,
      ThreeMf: () => Vn,
      ThreeMfBase: () => Mn,
      ThreeMfBaseMaterials: () => Bn,
      ThreeMfBuild: () => Xn,
      ThreeMfComponent: () => kn,
      ThreeMfComponents: () => In,
      ThreeMfComponentsBuilder: () => On,
      ThreeMfContentType: () => Cn,
      ThreeMfContentTypes: () => qn,
      ThreeMfDocument: () => Gn,
      ThreeMfDocumentBuilder: () => wn,
      ThreeMfItem: () => Rn,
      ThreeMfMaterialBuilder: () => Hn,
      ThreeMfMesh: () => Sn,
      ThreeMfMeshBuilder: () => Tn,
      ThreeMfMeta: () => yn,
      ThreeMfMetadataGroup: () => cn,
      ThreeMfModel: () => En,
      ThreeMfModelBuilder: () => mn,
      ThreeMfObject: () => Jn,
      ThreeMfObjectBuilder: () => fn,
      ThreeMfRelationship: () => sn,
      ThreeMfRelationships: () => vn,
      ThreeMfResources: () => zn,
      ThreeMfSerializer: () => uN,
      ThreeMfSerializerGlobalConfiguration: () => Dn,
      ThreeMfTriangle: () => rn,
      ThreeMfTriangles: () => Qn,
      ThreeMfVertex: () => jn,
      ThreeMfVertices: () => Zn,
      ToQualifiedString: () => Xp,
      TokenType: () => Un,
      TriangleSetsNamespace: () => gn,
      USDZExportAsync: () => hp,
      Utf8XmlWriterToBytes: () => tn,
      XmlAttr: () => Qp,
      XmlBuilder: () => un,
      XmlElem: () => rp,
      XmlIgnore: () => jp,
      XmlName: () => Zp,
      XmlNameToParts: () => Mp,
      XmlSerializer: () => Vp,
      _ConvertToGLTFPBRMetallicRoughness: () => hF,
      _SolveMetallic: () => PF,
      __IGLTFExporterExtension: () => nU
    });
    var tU = FU(40392),
      aU = FU(67270),
      gU = FU(44063);
    class pU {
      static OBJ(UU, uU, FU, pU) {
        const nU = [];
        let NU = 1,
          dU = 1;
        uU && (FU || (FU = "mat"), nU.push("mtllib " + FU + ".mtl"));
        for (let AU = 0; AU < UU.length; AU++) {
          const FU = UU[AU],
            oU = FU.name || `mesh${AU}}`;
          nU.push(`o ${oU}`);
          let WU = null;
          if (pU) {
            const UU = FU.computeWorldMatrix(!0);
            WU = new tU.Matrix, UU.invertToRef(WU), FU.bakeTransformIntoVertices(UU)
          }
          if (uU) {
            const UU = FU.material;
            UU && nU.push("usemtl " + UU.id)
          }
          const KU = FU.geometry;
          if (!KU) {
            aU.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const xU = KU.getVerticesData("position"),
            LU = KU.getVerticesData("normal"),
            eU = KU.getVerticesData("uv"),
            bU = KU.WpU();
          let qU = 0,
            CU = 0;
          if (!xU || !bU) {
            aU.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const vU = UU[0].vY().useRightHandedSystem ? 1 : -1;
          for (let UU = 0; UU < xU.length; UU += 3) nU.push("v " + xU[UU] * vU + " " + xU[UU + 1] + " " + xU[UU + 2]), qU++;
          if (null != LU)
            for (let UU = 0; UU < LU.length; UU += 3) nU.push("vn " + LU[UU] * vU + " " + LU[UU + 1] + " " + LU[UU + 2]);
          if (null != eU)
            for (let UU = 0; UU < eU.length; UU += 2) nU.push("vt " + eU[UU] + " " + eU[UU + 1]), CU++;
          const iU = ["", "", ""],
            sU = (FU.material || FU.vY().defaultMaterial)._getEffectiveOrientation(FU),
            [GU, PU] = sU === gU.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let UU = 0; UU < bU.length; UU += 3) {
            const uU = [String(bU[UU] + NU), String(bU[UU + GU] + NU), String(bU[UU + PU] + NU)],
              FU = [String(bU[UU] + dU), String(bU[UU + GU] + dU), String(bU[UU + PU] + dU)],
              tU = uU,
              aU = null != eU ? FU : iU,
              gU = null != LU ? uU : iU;
            nU.push("f " + tU[0] + "/" + aU[0] + "/" + gU[0] + " " + tU[1] + "/" + aU[1] + "/" + gU[1] + " " + tU[2] + "/" + aU[2] + "/" + gU[2])
          }
          pU && WU && FU.bakeTransformIntoVertices(WU), NU += qU, dU += CU
        }
        return nU.join("\n")
      }
      static MTL(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const FU = [],
          tU = UU.material;
        FU.push("newmtl " + uU), FU.push("  Ns " + tU.specularPower.toFixed(4)), FU.push("  Ni 1.5000"), FU.push("  d " + tU.alpha.toFixed(4)), FU.push("  Tr 0.0000"), FU.push("  Tf 1.0000 1.0000 1.0000"), FU.push("  illum 2"), FU.push("  Ka " + tU.ambientColor.r.toFixed(4) + " " + tU.ambientColor.g.toFixed(4) + " " + tU.ambientColor.b.toFixed(4)), FU.push("  Kd " + tU.diffuseColor.r.toFixed(4) + " " + tU.diffuseColor.g.toFixed(4) + " " + tU.diffuseColor.b.toFixed(4)), FU.push("  Ks " + tU.specularColor.r.toFixed(4) + " " + tU.specularColor.g.toFixed(4) + " " + tU.specularColor.b.toFixed(4)), FU.push("  Ke " + tU.emissiveColor.r.toFixed(4) + " " + tU.emissiveColor.g.toFixed(4) + " " + tU.emissiveColor.b.toFixed(4));
        tU.ambientTexture && FU.push("  map_Ka " + tU.ambientTexture.name), tU.diffuseTexture && FU.push("  map_Kd " + tU.diffuseTexture.name), tU.specularTexture && FU.push("  map_Ks " + tU.specularTexture.name), tU.bumpTexture && FU.push("  map_bump -imfchan z " + tU.bumpTexture.name), tU.opacityTexture && FU.push("  map_d " + tU.opacityTexture.name);
        return FU.join("\n")
      }
    }
    var nU = 0,
      NU = FU(56723);
    class dU {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const UU in this.files) {
          const uU = this.files[UU],
            FU = new Blob([uU], {
              type: (0, NU.c)(UU)
            });
          aU.Tools.Download(FU, UU)
        }
      }
    }
    var AU = FU(44914),
      oU = FU(44877),
      WU = FU(56714),
      KU = FU(44883),
      xU = FU(43605),
      LU = FU(40425),
      eU = FU(40512),
      bU = FU(40429);
    const qU = bU.HighestCommonFactor,
      CU = {
        ...bU,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: qU
      };
    var vU = FU(56880),
      iU = FU(44895),
      sU = FU(56678),
      GU = FU(56683),
      PU = FU(56888);
    (0, PU.RegisterDumpTools)();
    var hU = FU(43768),
      EU = FU(43775),
      yU = FU(42047),
      cU = FU(43867),
      zU = FU(44262),
      JU = FU(56877);
    let SU = 0;
    const ZU = (UU, uU, FU, tU) => {
        if (!UU[FU]) {
          const aU = UU.useDelayedTextureLoading;
          UU.useDelayedTextureLoading = !1;
          const gU = UU._blockEntityCollection;
          UU._blockEntityCollection = !1;
          const pU = zU.h.CreateFromBase64String(uU, tU + SU++, UU, !0, !1, zU.h.BILINEAR_SAMPLINGMODE);
          UU._blockEntityCollection = gU;
          const nU = UU.uL().getLoadedTexturesCache(),
            NU = nU.indexOf(pU.getInternalTexture()); - 1 !== NU && nU.splice(NU, 1), pU.isRGBD = !0, pU.wrapU = zU.h.CLAMP_ADDRESSMODE, pU.wrapV = zU.h.CLAMP_ADDRESSMODE, UU[FU] = pU, UU.useDelayedTextureLoading = aU, JU.e.ExpandRGBDTexture(pU);
          const dU = UU.uL().UL.add((() => {
            pU.isRGBD = !0;
            const uU = UU.onBeforeRenderObservable.add((() => {
              pU.isReady() && (UU.onBeforeRenderObservable.remove(uU), JU.e.ExpandRGBDTexture(pU))
            }))
          }));
          UU.EY.add((() => {
            UU.uL().UL.remove(dU)
          }))
        }
        return UU[FU]
      },
      jU = UU => ZU(UU, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      QU = UU => ZU(UU, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      rU = UU => ZU(UU, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAABGSklEQVR42u3cx4tb6brvcf0DmmpUoxrUoAY1KCgwFAZjME1jjGmMTWNs2tjY2MY2DjjinHPOOeec3dXOOeecU2VlaSksSc/9aq1X0pJKqmD3Dn3upvnCSe197v38nlfS2fscW1x+kbCMloAsFY/skEY5KbVySb7JXfkoT+WtvJGX8ol/67s8lDr+o065KW65Jl7+q/zyF3/nWTpJx+gQ/7H94pPd/Oe38yduEZds4E9dK/Wykj95GX/OYvkq8/kz58h7mcmfP41/hMnyTCbIIxkn9/nv5raMlOsyTK7IELkgg6RKBshp6ScnpI8ckd5yQHrJHvmd/3578I/QjX+E32SNdOEfobMskV9lAf+vmiOdZIZ0lKnSQSZKe/7kSv7kdjKchkoFf2q59Ke+UsafWCY9pZQ/rZQ/rUS6Umcp5k8q5k8p5k8p4k8p4k8o4u928Hc7+Dsd/F1mpWLn7zArVhWpHOlsRvYC/Yf++t8A/j8fQCxrADvTA/j6vwH8/zGAaOzX/w3g/+cBaJEuEkqMMQbg/t8A2jiA8n/+AHzB7qLFx8K2zBhAA5Q16QE8+98A/q8PwOXvLYHYePEllsO666cGcPR/A/jnDaDRN0C80Ynija8QV2K3GsBlywDe5h3AVYAvAv0X4IUH4P7fAP7bB9DgGyau0BRx6yvFGd8j9YlTUp24LF+g/gDKGwbwAqwnwD1o5QD2/VcPYMT/BmD9q94/Thq0GeKMrpbG2B6pi5+S78kBJAoNoDFrAFU/PICP/+UD6PL/xwDqAlOlNjBH6sMQ6XulJnZavsWvyGcG8D7BABJvsgZwxxiAK2sAZ9ID8P/gAF78QwbQ/v/eAGqDc6Tav1BqtA1SE90v1fpp+Rq7Ip/id+UdA3jNAJ4nPsnjRGYAN0C9whe8C+kB+BmAP2sAu/jPNx1AjRrAlzwDeNqKARz/3wD+7r+qtSXy1QdLcJN8Dx+Qb9Ez8kW/Ih9id+Vt/Jm8sgzgfqL5ARwxBuBjAN70ADbznSE5gDWMJzWARekBvGsygLFy738D+Hf+9T20Sj77VsuXwFb5oh2SL5Gz8lG/Ku8ZwJvYM3kZfyPP4h/lUeIbA6iV24lGuZ5IDcALjQ8aP4+zOYCD/Pt70wNwqQE0WAbwLWcAr/MM4FbOAP78Bw+g6L97AN/CG+Sjb6N89O+Qj9oR+Rg+J++jV+Wtfk9eMYAXsTfyhAE8jH+TuwzgVqLBGMDlhFvOJ7zyZyI5AB8D8EHjyxrAtjYN4EnWAEYYA7j8XzCAXwoMoOJvHsB/aARfwtvkvS/ZHnkfOCbvtCp5G74mb6L35KX+TJ4xgMexj/IgOYB4rdyMN8i1hFMuGQPwyDlGcJoRHE+YAzgA/l7jn1VwqwE0WgZQLUuNAXxmAB+MAcyQVxClBvCQAdxtxQD25x1A1x8ewB9tGEAljO3+7wzgU2SPvPPvlje+A/LGf0LeBP+S16Fr8jJyT55Hn8kT/Y080j/K/dhXuROvYQD1cjWeHIBL/lIDOEXH6TAdoD0JcwBbGcAmBrCeL4Br+AWQO4DZ/MQ0B/C8mQGczxnA4YIDaM0LUNmqAfz2LxmA/b9xAB8iB+VN4IC88h2Rl/5T8jJwXl5o1+V56L48jTyTx9HX8kD/IHf1r3IrViPXY/VyJd4oF+IuqYq75SzYJ0E/ZgzAI/tpD6/DDgaylZdiE9efHMBqYwDfGcBXBvBJ5uUMYJIxgAeWAVyzDODcv2gAA35oAEV5BpAZwT9sAO+iR+VV4Ii88B2X576z8tx/QZ4Fb8gT7b48Dj+Vh5HXcj/6Qe7oX+SmXi3XYnVyOdbAAJwMwCVnGMHJuEeOAn/IGICbAbiMAWzhC+NGvjOs49fD6kSNrFADWGgM4L0awEs1gMeWAdxUA7jUxgGs+Le8AP+nBvAmelJeBE/IM99peeqrkif+S/I4cFMeMYAHoadyP/xK7kTey63oF7muf5creq1c4hU4H2uUczGXnGYEJxjBETpE+4DfbQzAqQZQzwBqZVWiWlbwS2JJ4ossTHxUA3ijBvDMGMB4YwB3ZFTeAZz6FwzA+gL0+jcN4L/sl8BL/Yw8004Df04e+87LI98Veei/JQ+CD+Se9lTuhF7JrfB7uRH5JNei3+SyXiMX9Hqp0hvkbMwppxjBcTrCEA7SXtrF67Ad/C1c/wauf60awHJjAJ8ZwAeZm3gnsxJvZHrihUxNpAZwvxUDOKQGsJsBbP+bB/A7df/JAfzD/mcBz3WuXvtTHvmr5IHvotz3XZN7DOBu4IHcCT6VW9oruRF6J9fCn+RK5KtcjFbL+Wid/MkITuuNcpIRHKPDjGA/8HtoJ98RtvFrYTNfGDeAv5bnf2XiOwP4KosTn2SBMYC3DOCVMYApiacyKfFIxifuy5hEcgA3YLrKAC7KYPlLBjKA/nKSARzLM4DNagCr/4UD6PRvGsB/YARPda5eOy8PAhfknu+y3PVdlzu+O3LL/0BuBp7Kde2lXNPeyZXQR7kU/irnI9+lKlojZxnBKV6B44zgCB3iI2E/7aEd4G8Ff1O8Tjbw03FNvFpW8jNyGc//Yp7/BYn3lgE8ZwBPZKIxgHsM4LaMSlyXEYkrMjTBABJVDOCsMYC+lgH0VAPo/hMDqGhxAJ1bOYCyf+4AHuuX+Ky/yMVfAv6q3PLdlJsM4Ib/oVxnANeCL+WK9lYuaR/kQuiLVIW/yblItZyO1spJRnCMl+AwQzhAe2kXXxB38B1hC18WN4K/HvzV8e8M4KssjX+WRfGPMp/nfw7P/8zES5mWHsADGZe4ywBuGQMYbgzggjmAxBnpn2AAiaPSJ5EcwD4GsAuubWoA6/83gB/964F+Re6Grsjt4FW56b8uN3y35LrvrlzzPZQr/qdyOfBSLgbfyHntvVRpn+Rc6KucCX+Xk5EaOR6plSOM4FC0XvYzhD20U6+TbeBvidXKBn42rot9l1Vc/4r4FwbwiQF8kHnxtzI7/lpmxl8wgGcyOfE4awAjE9cYwGXLAE4zgBMM4AgDOCi9E3ulZ4IBJBhAYpN0S6QGsByyxX/bAEqyBtDxJwbwX/xL4J5+TW6Hr8nN4HW57r8B/G254rsnl32P5BIDuOB/IecDb6Qq+F7OaR/ljPZFToW+yXFGcJQRHGYEB3gN9tJufiHsoK18UdzET8YN4K+JfZOVsa+yPPZJlsQ+yML4OwbwhgG8khnx5zI1/lQmxx/JhPh9BnBHRiduqgFcYgDnGcCfWQP4Iz2AndkDSKySLgkGkGAAifnyS2K2GsCUv2UAxQUH8A//HwbdiV2Xm2HwtRtyNXAL/DtyyXdfLjCA876n8hcDqAq8lnOBd3Im+EFO8QqcYATHGMFhRnAwXC37GcIe2sl3g+18SdwC/kZ+Mq7Xv8lq/SsD+CzLYh9lcey9LIi9lbmx1zIr/lKmx58xgCcyKf6QAdyTsfHbMjp+Q0bGrxoDGMIABiXOqQEcVwM4wAD2qAFsVQNYl38ACQaQYAAJBpBgAIm2DKDrDwzg7/gp+G8ewc3YTbkevilXtZs897flov8u+PfBfyRVDOCc74Wc9b+S04G3cpJX4ETwoxzTPssR7ascYgT7+U6whyHs4svhDtoa/S6b+Lm4Afi1+hdZpX+WFfpHWap/kEWxdzI/9kbmxF7JzNgLmR57KlPijxnAAxkfv8sAbjEAvgDGr8iw+EUZEv9LBsX5CZjgJ6AxgMMMgF8AxgB2SA9jABuNAXRt7QASDCDBABIMIMEAEgwgwQAShQbQ+n9VUNP/WcA/4HvA9RhXH7nFl7xbciFwR84zgCrfA/mTAZzzPZEzvudy2v9STvrfyHFegaO8AkcYwSFGsJ+XYC/fCXbTDoawLfJNtvBTcSOtj36RNdFPshL85eAv0d/JQv2tzNNfyWzwZ8aeybTYE5kceyQTY/dlfOyOjInflFHxawzgMgO4wACqGMBZGRDnJ2D8mPSNH8oZwBY1gLUMYCUDWMYAFlkGML1tA0gwgAQDSDCARKEBFP7nA/6RA7jCAC5FbssFDfwg+P57wD8A/pGcZgAnGcAJ30s57n8tR/1v5XDgvRxiBPsZwV4+DvYwhJ38OthOW8JfZBNtiHyWtZFPsir6UVZEP8jS6DtZBP4C/bXM1V/KLP25zNCfylT9MQN4IBNid2Vc7LaMid2QUTGe/xif/3E+/+N/MoDTagD8AkgOIM4A4rulZ5wBxJMD2JBnAPPyDGAs+KPyDKBf4QEkGECCASQYQIIBJP5d/7OAf+MILvH/8Rcid+Sv0B35kwGcC9zn4h/IKQZwkgEc9z2TY3wMHPG9kkO8AgcZwX5GsJcR7GEEO/liuJ0hbAl9ks20IfxR1tHqyAdZGXkvyyPvZEn0rSyMvpZ50ZcyR+f69WcyHfwp+kOZpN+XCfodGcsQR/N9ZGTsCgO4KENjf8ngGJ//DKB//DgD4BdAnC+A8X0MgF8A8e3mAOIb5Lf4GukaTw5gqWUAsywDmNDGAXQrPIAEA0gwgAQDSDCABANIMIBEqZE9UaIqVhVZcqSzJf5LBnCep7cqeoefd3flrHaPz/r7PPcPuPpH4D+RowzgMK/AIV6BA3wX2M8I9vJ9YDcfBzv5TrCdIWzVPshm2hj6IOtpTei9rAy/kxW0NPJWFkVeywLw50ZfyOzoM5kRfSLT9EcyWX8gE/W7Ml6/LWP1GzKaXyQjYjz/sQsMoIoBnJWBsZPSP8bnf+wwA+ALYHwvA+ALYHwbA9icPYA4A4gvlF/jc+WXeGoAk/+GAfzSigGUtXEAagS5/bsHUMUAzkXv8tv+Lt/w78lJBnCcARxlAEd8j4F/KgcZwH5egX2MYA8j2M0IdjCC7bQ1+E4200btnayntbQq9FZW0rLwG1kSfiULIy9lXuSFzIk8k1ngT48+lqnRBzI5es+4/nH6TRmjX5dR+hUZoV+SYfp5GRLj+Y/x/BsD4PM/xvMf2y+9Y3z+x3YwgK0MgF8AcX4CxlczgBUMYEn2AOLTpGOcAcStAxje4gBK/5MDSGfL9K/86xwDOM0ATjGAEwzgePC+HAk8kMP+R+A/lgO8Avt5BfYygj2MYBcj2MEItvOdYEvgjWymjcE3sp7Wam9kNa2k5aFXsoQWhV/K/PBzmRt+JrMjT2RG5LFMizyUKdH7Mol/3PHRWzI2al7/SP2yDNe5fr1KhujnZJDOAHSe/9gRywB2mwOI8fzH+AIY4ydgfBUDWK4GsEANYGb2AOIMIM4A4gwgzgDihb4E9rAMoMvfMIDiHxxAzghy+7v+Os0ATgJxnAEcYwBHGMAhBnDQ/xD4R1z9Y+CfyG5GsJMR7GAE22gLvww2M4SNgVeyntYGX8lqWqm9kuXaS1lKi7UXsiD0XOaFnsmc8BOZGX4s08MPZWrkvkyO3JWJfPkcF+X6o9dkVJTrj15kAOcZwJ8yWD8jA/WT5gB0nn/9gPyh8/zHdjGA7WoAfAGMrZXfYiula4wBxBYbA/glPqd1A4gzgDgDiDOAOAOIM4A4A4gzgDgDiDOAeGoAnZoZQL7vAcXNvgI/PYC21NxfJ+N35Difw0cZwJHQPb7h35cDDGA/HwN7eQX2MIBdDGAHbWcEW2kLQ9jECDb4X8h6Wht4IatpZfCFLKelwefgP5eF2jOZrz2VOaHHMiv0SGaEHsi08H2Zwj/WJPAnRG7KuMh1GRO5ygAuMYALMizK9UfN6x+on5D++lHpqx9iAFy/vkd66Tulp87nf2yzGsAaYwBdYvwCiPEFMMZPwNgc6RSbwQCmMoBJDGA8AxhjGcCQtg0gzgDiDCDOAOK5A/iZL4L/xhEU6hgDOMIADnORB/kiuF+7L/sYwR5GsJtXYCevwA5GsI22MILNfCfYxAg20Hpa638uq2ll4LksDzyTpbQ4+EwWBp+A/0Tmao9ltvZIZoI/PQQ+/xiTwuCHwQ9fl7Hgj45clpGRCzI8wvVHuf7oGRkU5fqjxxkAz79+kOvfxwB2MwCef53Pf32TdNfXSzedz39jAEvVAPgFEJttDKBjjAHEGECMAcSSAxj59wwgzgDiDCBeYfZPHsARBnCIL2IHGcB+cPbyMbCHAeziy+AOXoHtvgdc/SPwH4H/WDbSBoawjtbQKlrpfyLLaWngiSymhYHHMj/4WOYGH4H/QGYyqun8uVO1uzI5dFsmhm7K+BD44WsyOnxFRoUvygjwh0W4/shZGRzh+qMnGMBR6Rfl+qP7jee/t87zr/P861sYAJ//Op//Op//Ol8AdT7/db4A6skB8AUwxi+AGD8BYxNpnDmA2EhpFxtGDCDGAGL9pTzGAGIMINaaAXTMGUBqBAwgXqZiAPF/0AAOxW/LAQawL3JH9jCA3SDtDN7jW/592ea/L1sZwRZGsMn3EPhHXP0jWUtrGMIqWknLaan/sSzmI2MhzQ88lLm8ILMZ0kyaEbwr07Q7MkW7JZO0mzJBuy7jQtdkTAj80CUZGT4vw8NVMjR8jgGclkERrj/C9Ue4/uhBcwBRnv/oDukZ3coAeP51nn+dz3+dz3+dz3+dz3+dL4A6XwB1BqAzAJ0B6AxAZwD6aKnUrQMY2HQAMQYQYwCx/AMoNgaQ7xXIMwCjYktFmbIG4PjPDmA/A9jH7/A9DGBX+I7sAGo7I9gWuMu3/Ht80bvP1d8H/z5X/wD8B7KaVjKIFbSMlvLvL6aFjGU+zeXvmc3fO4s/Y0bwjkwL3pYpwQz+eO2qjNWuyOgkfuiCjAhVybAQ+OEzMjh8UgaGjzOAI9Ivckj6RsCPcP2RXQyA649y/dGN0j3K8x9drQawjAEsYgDzGQBfAHW+AOp8AdT5AqjzBTA9gBHSTmcA+mCp0AeC38wAYgwgxgBi/BSMtXUApc0PIO5IZzOym/0nRrAnfkv26LdkV/S27OCzeXvojmxlBFuA2wTgBv9dvujdBf8eV3+fq78vK733ZQUt499eQotoIc3nv2Yu/7WzaZb/jswI3JZpgVsyJXBTJgevy8TgNRkfTOJfljHaRRmlga/9JcNDf8rQ0BkZEjolg0I8/eGj0j98WPqFuf7wPgawhwFw/ZFt8ntkMwPYwADWMgCe/yjPf5TP/yjPf5TnPzqb+AKo8/mvT1IDGEujmg5AZwA6A9AZgJ4aQPecAfxqDiDGAGIMIMYAYgwg1poBlLRtAAWzFe5nB7ArflN2MoAd/B7fFr4lW/iM3qzd5rf9HdkQuAP+Hb7o3eHq73L1Zsu9d2UpLaFF/PsLaL7vjsyl2b7b4N+SGTTNfxP8GzI5AH4giX9FxgUvyZhgEv+8jNSqZLj2pwzTzsoQ7bQMDnH9oWMyIMT1h7j+8H4GAH6Y6w9vZwBbGABf/iJcf4Rv/xGuP8LzH+H5j/L8R3n+ozz/0enEAKIMIDo+ZwBDCw9AZwA6A9AZgN6KAcQYQIwBxMpVDCBWavT3DqCFEfzMQHYwgO36TdnK7/EtDGBT6JZs4LN6A0/2Oq53DVe8yn8b+Ns8+be5+js8+Xdksfe2LKQFNM93C/xb4N+Smb6bMoOm+a/LFJrsvyYT/VdkQuCyjAuAH7ggo4PgB6tkRPCcgT80ia+dlEEaT792RPqD3y8Efmiv/BHazQC4/jCf/WGuP8z1h9dJtzDPf2QFA1jKAHj+Izz/EZ7/yExjAB2jU2iiOYAoXwCjDCA63DIAfgHo/ahP4QHoDEBnADoD0Ns4gFiJqlhVZCl3AI5/3QBaalv8hmzRb8jm6A3ZyO/yDXxDX89n9VpaHbwpq3i+V3LNy2kZwEtoMS303pT5NI/m0GzvDfCvy3Sa5rsmU2iy74qJ778k4/wXZWwSPwB+APzAORkePCNDg6dlSNDEH5jE18DXDkhfbZ/00bj+0E7pFeL6Q1x/aKP0CK1nAFx/mOsPc/3hJbRQOofnMQCe/wjPf4TP/wif/5EJDIDP/yif/9GR5gCifAGM8gsgah1A79YNQGcAOgPQGYDOAHQGoLd2AHlGoLIZ2bP7dw1gS/y6bNKvy4YoRa7LOn6br9FuyGpaGbwhK3jCl/tv8C3/BvA3ePJv8OTfAP+6zKU5NItmeq/JdJrmuwr+FfAvy0TfJZnguwj+BRnrPy+j/VUyyv+niR8AP3BKhgROyOAg+MEjMiB4iAFk8P/QdklvbYf00rh+jevXuP4Q1x/i+kMMIMSXvxDPf5jnP8zzH55FPP9hnv/IJHMAEZ7/CAOIjGAAw7IHEGUAUQYQZQDRnj8+AL1cxQD0UiO7/pMDyJvN7O8cwMb4NdmgX5P10WuyNnJN1vDbfBW/0VfybX0FX9yW8fm9hBbznC/kqhfQPJpLswGf5b0qM7xXwL8iU2mK95JMoonAj/ddkHG+8zLW95eM9iXxz8kI/1kZ7j8tw/wnTfzAMRkUAD8AfvCg9Avul75B8IMZ/J4a169x/RrXr62RbtpK+U1bzgC4/hDXH+L6Qzz/YZ7/8DTi+Q/z/Id5/iNjaJQxgHYRBhBhABF+Akb6Nx1AlAFEGUCUAUQZQJQBRFszgArLAMoyAzAqtlRklncAjtYPoFA/MoAN8auyLnZV1uhXZXXkqqwMX5UVoauynJ9qS/nGvoQWBa7yE+8qP/Gugn9F5tBsmgn4DO9lmQb4VJrivQj+BZlI473nZZz3L/CrwP9TRvnA952R4T6F7z8ug/3g+4/IwCR+4ID0C4Af2CN9ArsYAPjBbdIzCH4Q/CDXr/HNX1sFPp/9Gp/9Gtevcf2hucTzH+L5D3H9ockMgOsP8/yH+fwP8/yHef7DfP5HBmcGEOlLfP5HGECEAUR6GAMoif6WPYAoA4gygCgDiLZ1ACVNB2DkSGfT/6YBtKXUANbGr8ia2BVZpV+RlZErsiJ8RZaFrshSfqcvpkV8c18QuAL+ZX7iXQb/ksyimTQd9GmgTwV8Mk0CfQKN91aBXyVjvH/KaO85GeU9A/5p8E/KMN8JGeoD33fUxPcfkgF+8P3g+8H3gx/YIb0D26RXYIv0DGyS3wMbGMBa6R5cLd2CyetfxgC4fo3r17h+jevXZhLPf4jrD/H8h8YTz39otGUAQ4jnP8zzH2YAYQYQTg6gV2YAEQYQYQARBhApMIAoA4gygCgDiFaYNRlAaQsDyDMC3d60f+UIkq2OX5KVMdIvyfLoJVkaviRLQpdkkXZJFtJ8frbN49v7XJrNF7lZPO0zeNqn0zTQpwA+mSZy7RNAHw/6ONDH0GjgR3lPywjvKRnuBd97HPxj4B+RQb7DMtAHvu+A9Pftk74+he8H3w++H3y/wg+sk+4B8APgB3n6g1x/kG/+wQUMgOvXuH6N69f48qdx/RrPv8bzr/H8h3j+Q3z+h3j+Qzz/IQYQSg6A5z/M858cQJgBhHn+wwwg3M0ygM5SHGEAEQYQYQARBhApMIAoA4iWqcCP/k0DaJItu58dwMr4RVkRuyjL9IuyNHpRFkcuyqLQRVmgXZD5NDd4Qebw7X02zeSL3Ayaxuf6VD7Xp4A+CfSJNAH48aCP9Z4F/wz4p2Uk8COAH+49YeJ7j8pgL/jeQzLQe1AGePcb+P3A7+sD3we+D3wf+D7w/eD7wfevMfEDK2ipdA0sli4B8INcf5DrD3L9Qa5f4/o1rl/j+dd4/rXRxPVrXL/G86/x/Id4/kNcf4gBhBhAiOc/xC8A6wDCDCDchRhAOM8AIgwgwgAiDCDSzACiJapiS3/zAFpboQEsj1+QZbELskS/IIujF2Rh5IIsCJ+XeaHzMlc7L7P5zT6LZgb+kun+v/h9XwV+Fd/y/5RJNBH0JPw44MeCPoZGeU7JSM9JGeE5IcM9x2WY55gM8RwB/7DCP2Die/dKPy/43l3Sx7tD/vBuk97eLQxgEwPYIL/71ksP3xoGsEq6+cH38/T7efoDPP2B+TRHfg3wzT/A9QenEtcf5PqDPP9Bnn+N69e4fo3r14aYA9AYgMYANJ7/0B9qADz/IQYQ4gtgiAGEcgYQZgBhBhBmAOE8AzBiAJEyVakaQYEBpHOks/07RpCvpfHzsjh2Xhbp52VB9LzMj/wl88J/yZzQXzJbq5KZNCNYJdP57T6Vn3BT+CY/mS90k2iC7yz4Z8A/beCP5tpHAT8S+BHADwd+GPBDPIdlsOeQDPIclIGe/TLAs0/6e/ZIP89u6evZKX08Fnwv+F7wvQrfB76P6/cpfP8iAt/P0++fbeD/EuCbf4DrD0wirj/I9Qd5/oMMIMgAguYAKjSef43nX+tnDkBjABrPv8YAtB6WAfD8hxhAiAGEGEAoZwBhBhBmAGEGEC4wALJHSlTFZs0NIJ29af/KASyOV8nCWJUs0KtkXrRK5kaqZE64SmaF/gT/T5mhnZNpwXMyld/uUwJnZZL/DD/xzoB/mp95SfhTXP1J8E+Afxz84+Cb8EMN/EPgHwT/gMLfq/B3gb8D/O3yh2er9PaA7wHfo/C94HvB9ybxl9MS6eoD38fT75tn4P/q5+n38/T7uX4/1+/n+gPjCPwA+AGe/wDPf5DnP8j1B7n+INcfTA6A51/rrQbwuzkAjQFoXL/GALScAYQ6SVGIAYQYQChnAEYMIFymKjAAoyJLjjwjsLciW3Y/M4CF8T9lfuxPmaefkznRczI7ck5mhc/JjNA5ma6dlWk0JXhGJgdOyySayG/48f5T/L4/yU+8k+CfAP84X/aOAX+Uqz+i8A8p/AMyyL1fBrr3yQD3Hunv3i393Dulrxt8N/hu8N0WfM866eEB32Pid/OC7+Vz3wu+18Tv7OPp9/H0+7h+H9fvM/E7+nn6/Tz9fj77/Ul8rj/A9Qd4/gNcf2CAGgDXH2QAQQYQtA6A67cOQGMAGvga15/GVwMIMYAQAwhVmOUOgOzhElWxWZMBqBGobEb27FozgNZUaADz4udkbuyszNHPyqzoWZkZOSMzwmdkeui0TNVOyxSaHDwlEwOnZELgJPgnZZz/BPjHZYzPhB/Jl7sRfLkbzlM/DHQT/4AMBn4Q8AOBN/F3gb9D4W8Dfwv4m6WXe6P0dIPvBt9t4nf3gO8B3wO+hy99ngUMAHwv+F7wveB7k/g8/T6efh9Pv4/r93H9fq7fD76f6/dz/X6uPzDQGEB5gOsPMIDAH2oAPP9BBhDk+oMMIJgaQBL/18wANAagga+1V+UMIMQAQmWqUqMmAzAqyslhlh5AnhHkzWYW/cnmxk/L7NhpmaWflpnR0zI9clqmhU/J1NAp8E/KJJoYPCkTgidkfOA4+MD7j8lofseP4ufcSOBH8OVuOOjDeOqHAj+Ep34w8IPcexX+bvB3Sj8X+K7t0se1Vf5wge/aJL1cG8BfD/5aA7+HG3w3+G7w3SZ+V89CBsDnvofPfQ9Pv4en38vT7+Xp93L9Xp5+L9fv4/p9XL+P6/cNJ67fz/X7uX4/A/Bz/f4kPtcfAD/A9QcYQKCHZQDgB7n+IAMIMoBgMwPQGIBWoWIAWs4AQiWqYksFBkC2dPbsmhtAS7U0gNnxUzIzdkpm6KdkevSkTIuclCnhkzI5dEIm0UTtuIwPAh88JmMDx8A/KqP9R0x8fseP4Fv9MK8F3pMfvh/wfV3bwN8C/mbwN5r4LvBd4LtW00rp7loB/jLw+cx3g+8G3w2+ey4pfM90At8DvoenP4nvHUtcv5fr944w8X1cv4/r94Hv4/n39zMH4Of6/QzA35N+NwcQYAABrj/AAAI5AwgygCADCDKAYAq/wACMSo3sWolZ1giKcnKks4UKDCBvNrPITzYzflJmxIDXT8jU6AmZEjkuk8PHZSJNCB2T8doxGacdlbHBIzImALz/sIz0Aw/+cN9B8A/w+34/+PvA38uXvT3g7wZ/F/g71NVvM67exN9kwV8H/ppsfBf4riW0SLq6ePZdFnw3+G7w3eC7JzMAnn4PT7+Hp98DvmcUA+D6vVy/F3wv1+8dpAbA9fsYgK8PMQBfL2MApckB+MH3c/1+BuBXAwgwgAADCDCAAAMIWAYQrFQxgGCFWXMDMCpWFWWXOwAje/7yDaClWhrA9PhxmRY7LlN14PVjMil6TCZGjsqE8FEZHzoiYzXgtcMyOnhIRgUOgX9QRvgPgL9fhtFQ7z4Zwu/5wcAP4mfdQOAHAG/ibwN/a/rq/wC+N/C9uPqeXL2Jv0rhL8+DP4/Ad4Hvmkngu5L4Uwh89wQC383T7+Hp94Dv4fo9XL8HfA/X7wXfy/V7wfdy/d4kfm9zAD7wfVy/jwH4UgMA3w++H3w/+H4T3xhAgAEEGEAA/EA7I3MA5aoyVamRPZhvALkjcKSzpbMXHkE6W3bhH2xq/JhMiR0F/6hM0o/IxOgRGR85IuPCh2Vs6BD4h2Q0jQoelJGBA+Dvl+H+JP4+GerbA/4eGezdDf4ufubtUPjbwd8K/hbwN6ur36Dw10lPJ/hOrt650qi7M4m/FPjFOfhzmuK7wHeB7wLfNd7A7+AG3831u8F3D6OhBn47D9fvAd/D9XuS+H3MAXjB9/L8exmAt4eBX+oD38f1+xiAjwH4LAPwg+/voMoZQIABBMpVZWbWAaQrttSKARSquRE0V6EBTIkfkUkx4MGfoB+W8dFDMi5ySMaGwQ8dBP+AjNT2y4gg8IF9Msy/V4b6gQd/sA94r4I38LeDv5Vv+lsU/qb01fd2rpdewPd0rgF/lcJfAf4y6eYE3wm+c6F0dYLvBN8JvhN8Zwb/l1x8F/gunn4X+C7wXcNNfDfX7wbfzfW7+zOAfuYAPOB7uH4PA/AofC/X7+X6vQzAywC8DMCrBuBjAD4G4GMAPvB97c0B+BmAH3wjBuAvN0sNIFBqZA+UWMoZQDpHOluwFQPIyta0UBubFD8kE2OHwD8k42ls9KCMiRyQ0eH9Miq038TX9snw4F4ZFthj4vt3g79TBvl2yEBvEh94zzYD3sTfDP5G8JNXn4RfR2vAXw3+SoW/XOHz5DsXKfz5FvxZJr4TfCf4TvCd4Dsn5sEfaeK7ePpd4Lu4flcSf4AxgHI3+G6u380A3En8nuYAPAzAwwA84HvA9yh8L/he8L2dVJYB+CpV4PsqzFID8JepwDcqMUsNIF2RJUfTERjZm9aaAbQm6wAmxA/K+NhBGacfkLH6fhkT3S+jI+CH98nI0F7w98hwGhbcLUMDu8DfKYP9OxT+dhng3QY+8NSX3/R9+U3fB3gTf526+tW0SuGbV9+dq+/WyNU3gt+4QLo2gt84l8BvBL9xBmXjd0riO8F3gu8E3wm+cyQDMPErXUMVPtfvAt/F9bu4fhf4riR+b3MAbvDd4LvBd3P9bssAPAzAwwA8DMCj8I0YgJcBeCtVDMCrBuArV5WpwPdZBmBUbKnILDUAS7Z0drNgc9my+5ExjI/vl3Gx/Sa+vk9GR/fKqAjwYeBDwGvAa8AHd8qQwA4T379dBvq2gb9F+nuT+En4TdLHvUHhrwd/bfrqewL/u+XquzcuUfgLFf48hT87G78R/EbwG8FvBL9xPPGlr3EMAxht4jt5+p3gO8F3gu9M4g+04PdVAwDfBb6L63cxABcDcCUHAL4bfDf47s5GxW4G4FYD8IDv6aBiAB7wPe0yAzAqV5Wp1AB8Jari7FIDMHJkZUuVGkCz2ZqOoLnyDWBcfJ+Mie2V0Trw+h4ZGd0jIyK7ZXh4twwL7QIfeA34IPAB4P1bZYB/iwzwJfE3Sz/vJunr2Wjg/+FeD/468NfwZS9z9b9z9T0M+KUKf5HCn6/w5yj8mQp/msKfrPAnZOM3gt8IfiP4jeA3JvGHGPjtnOA7uX4n+E7wneA7uX5nHnwX1+9iAC4G4GIALvBdCt/dScUA3OC726vMATiMwPeUq8pUpeYAjEpUxZl8RTk5skoPwG8vnHUALdXSKMbE98jo2B4TX98tI6K7ZHhkpwwL75ChoR3gb5fB2jYZFNwqAwNbDPz+/s3S37cJ/I3gc/Ue4N3rjKvvDXwvftr1VPC/c/U9LFffTV29ic/VN4DfMEs6N4DfMJ3AbwC/AfwG8BvAbwC/gWe/AfwGK/5wE78R/EauvxH8RvAbuf5G8BtT+L3NATgZgJMBOMF38s3facW3DMDFAFzguzoaFbkYgEvhG4HvrlCVqywDILtRicoyAG9RTg6z1ADS2ZuWdxC2pgXa0Oj4bhkV2wX+Lhmh75Th0R0yLAJ+eLsMCW0Df6sM0rbIwCD4AeD9wPuA922Qvt714K+TPzzAu9cY8L34Td/Tlbn6Hs7k1S82rr6b5eq7NiTxZyv8GRb8KQp/Yn78BvAbwG8Av2Eogd8AfgP4DeA3JPG5fmMAfxD4jeA3gt8IfiPX32gOoCQ5ACcDcILvBN8JvvMXMzWANL5RpYoBuCpU5WbJARiVGtndJZmSA0hXlJMjMwKypbNn8jWXLZO/DaUGMDK+U0bEdshwHXgaGgU+Anx4qwwObTHxtc0yILhJ+gc2Sj//BgO/j2+d9PGuBX8N+Fy9e6XC5+pdyw34HnzD7+40r76b5eq7GlefxJ9pwZ+ajV8Pfj349eDXg18Pfj349SMYQC7+oAx+A/gN4Ddw/Q3gN4DfAH6DBb+R628EvxH8RvAbOxsVN6YGAL6zo1GRkwE426vAd7bLPwBXmarUyO6yDMBdbKkou+QALNnS2c28LWXLHkFL5Q5hRBz82Hbwt8lQGhIFPgJ8GPjQZvA3yQBto/QPbpB+AfD9wPuA966h1dLbs8rAT8L3BP531zKFvxj8RQp/PvjzFL559Sa+efW/1oNfD349T359Cn+cBX9UBr8e/Hrw68GvB7+ez/168OvBrwe/Hvx68Ot5+uutAwDfiAE0cP0NDKCBATQwgAaF3/iLigE0gt/YQQV+Y6UZA3AYge8sV5VlDcCeGkC6YktFZukROLKypbNnRtBcyQG0pkKDGB7fJsNiW8HfIkNocBT8CPBh4EPAaxtM/OB66RtYK338wPtWg78KfK6eerqXg78MfOBdSwz47vyu7+Y0r/63JDxf9LpannwDvz6Jn4SfbMEf3zJ+Hfh14Ncl8Qem8Sss+OVJ/Hrw68Gv5/rrwa8Hv57rrwe/Hvx6E98YQAMDaAC/AfyGjkZFDeA3tDczBtDOyNFYoSo3Sw7AqNTIblSSKd8A0jmysqVKDqCljBHYWq65YQyLb5GhsST+ZhlMg6KbZGBkowwIAx8CXlsP/joTPwC8H3jfSuntTeKvMPB/dy8Ffwn4XL0rib8AfPPqM/iz0k++iT/Vgm9evYFfB34d+HWjCfw68OvAr+Pbfl0Ofh34deDXgV8Hfh34deDXgV8Hfh34deDXgV8Hfp0VXw2gHvx68Ot/UTGAevDrO5gZA6hUtTNyNFSo1AAay1SlRnajkkzOYktFORUYgMvefOkh2JqvpXEMjW+WIbFN4G+SQfpGGRjdIAMi4IeBDwGvrZW+wTXgrwIfeOrlWyG9vFy9Z5nCXww+8K6FGXznXPCB5+ediW/Cd1ZP/q/qyU/j14034DvWjcnBH94Uvxb8WvBrwa8Fvxb8WvBrwa8FvzaDX2bFp5I6BlAHfh34dVx/HfhG4NeBX9fRqKguOYD2qkoV+PUVqnJzAA1llkqN7A0lmRqLcyrKLjkAS7Z09kzNjsFWOHcrGhLfKINjG8HfIANpQHS99I+sk35h4EPAa6ulTxD8QBIfeN9yWiY9vcB7uHp3Eh94F/Cu+eDPU/jANwLPb/sMvgn/q3ryDfy6JP64PPhcfS34teDXgl8Lfm0r8WvBrwW/FnwjBlDLAGrBrwW/FvzazkbFteDXgl/bySyFbwR+XaWqnZGjzjIAozJVqZHdqMTMGEFxTkXZNTrS2bKyZ3I2l83M9YMNjm+QQbEk/noZoK+T/tG14K8BH3htFa2UP4LgB8D3A+9bCv4S8IH3LGIAKfx5BLxzDqXwZ4BvXn02/kQyrz4bf5R0qOXqa5viV6bwa/jCVwN+Dfg14NeAXwN+TW8Cv6aniqe/Bvwa8GvArwG/BvyaLioGUAN+zS9mxgA6GhXVgl/bXlWpAr9WDcCoXFWmKjWyG5WYGUMotlTUtAZHOltW9kyNzWUzc7ay3AEMiq+XgbF14K+V/voa6RdZLX3DwIeAT+JrK6R3kKsPgO8H37dYfvcC71kI/gLw51vwgXfOAn9mDr4J/6u6+mz8McTV1xbArwG/Bvyaga3A79UCftcc/NQAOqnAr+mgAr+mUtXOyFFboSpXlVkqNbIblWRGUFdsqahp9Y50tqzsmRqay2bW2MpyBzEwvlYGxNaAv1r6RVdJ38hK6RMGPrQC/OXSW1smvYLAB5YwAPB94HsXMID50t1twndzcfUuhe8EvnE6mVffFN+E76SuvmNtHvyaYWn4yppB2fjV4Ff3JfCrwa/ubVRWDX41+NU8/dXgV4NfDX71b0Yl1eBXg1/d2ai4Gvxq8Ks7qbj+auCN2qsqzZL4RhWqclWZqtTIblRilhxBbXFORU2rc6SzZWXPVN9ctkwNrcw6iAHx1dI/tkr66SulbxT8CPDh5QxgGfhLpZcGfHAxA1gkv/u5eh9X7wXfA77bhP/NlYSfmQcf+IZJ4JtX3zy+Cd++ZmhT/Grwq1vA/w7+d/C/g/8d/O/dVOB/B/87+N87q8D//osK/O8djYq+d1BZ8KvbGTmqK1TllspUpUZ2o5LMCGqKcyrKCfjaTLas7NnVFcqWXX0rS42hfxz8GPgMoE8U/AhXHwY/lMH/PbAQfK7eB7x3HvhzTXy3wnfNAB945zTwgW/k6hX+L03wzSe/o4LvYLn6LPxq8KtN/HZW/O/gfwf/e2+jsu/N4H8D/xv437qowP8G/rdfVJ1UOfhGlSrwjSpU5aoyS6VG9u8lZtWpii0V5clhjkBlS2dvWm2hbE2ra2XJIfSLgx9bIX10rj4KfGQpA1givUJcvcbVB8EPgO8H3we+d4508wDvngX+TBPfZeJ3dqbwufoG4BsUfL159Xnxa3Lwq/Pgfwf/ewH8b+B/A/8b+N/A/9ZNVQj/1yb4xd+AN2qvqlS1M3J8q1CVWypTlRrZjUrMjCEU51SUJ4c5ApUtnT1/+YZRY8tfbSvrG18ufWLL5A8d+OgSBrBYeoUXSc8Q8NoCBjBfegSA989lAOB7wfeA755pwHd1cfVJeOcU8Ln6xjz49T+I/z0P/jfwvyXh8+HTV/C/gv+1qwr8r+B/Bd4I/K+dVB2Nir52UIH/tVLVzsjxtcJSuarMUqmR3agkM4JvxTkV5clhxhBsWdmbL2sYtsLVtKI+cfBj4OvgR8GPgB8GPwS+Bn4Q/MAcBjBbuvmA985kAFy9W+G7FL5T4Tcq/AYFX6/g+YnXUcF3sDz57S3wlQY8fc/B/wb+tzz4X8H/Cv7X7ioTvzSF/wX8L51V4H/5RQX+l45GRV86qNqrKlXtjBxfKlTllspUpUZ2oxJzAOmKcyrKyZGV7Zs1e8ulB2FrueZG8kcc+NhiBrBIekUXSs8I8OH5DGCe9NC4+iD4AfD9VnwTvosLeNdk8E34XxuT8OPz49e1Al/Bp/G/5cH/miwP/hfwv4D/JQnfEr4awGfgjdqrKlXtjByfKyyVq8oslRrZjUrMERgV51SUJ0dWtmRfU9lb3zdb68s3jj/i4MfA18GPgh8BP6zwNfCDs8AH3jeDAXD1HvDdOfhOhd+Yg1//I/hJ+Bz8r+Cn4RX+F/C/dFdZ8D8nA/9zZxX4n4H/lKyTqqNR0SfwP7VXVaraGTmMKlTlqjJLpUZ2o5KcinMqyu5zMkdWNmtf7G3IZva1jaVG0Tu+UHrFFkhPHfjoPAYwV3qEgddmE/gB8P3g+8D3gu8B353En0TAOycQ8I3jwAe+YQz4wNeb8B3rTPgOtcNaid83g/81g1+ewv9i4pel8D+D/xn8JPynZOB/6qwC36gA/sdk7VWVqnZGjo8VqnJLZZZKjexGJZaK81TUtE+OrGzp7K3rcypb0760oV5x8GPzGQD4UfAj4IcUfhD8wHQGME26+oD3TgGfq3crfJcFv7EAfp3CrzXh2xs/8fLgW66+Cf6XJHwO/meF/wn8T3nwPwJvBP7HTqqORia8Bf9DpaqdkeNDhaVyVZmlUiO7UUlOxTkV5cmR6SPoWdnbGIiffrDkWHrGwY+Br4MfBT4yiwHMlG4aVx8EPwC+H3wf+J48+E4LfoPCr28O34QviG/A5+L/bvYZ/CT8p2Q5+B+7qEz8kjS+GsCHjirgjdqrcvDfJ6tQlVsqs1RqZDcqyak4p6I8ObKypfqQzN7GbE372IZ6xufK77E50kMHPwp+GPwQ+Br4QfAD4PvB94LvmcgAgHeNJ+CdY8EHvnE0+MA3jGwVfuonXrP4Xyz4nxX+pxz8j0n4HPwPvxoVf/hFlYP/Pll7VaWldkZp/HfllsoslRrZjUpyKs6pqECOrGxZ2TO9b022lvvQTL/HwY/NZgDgR8EPgx8CXwM/OIUBTOb6uXov+B7w3QrfBb5T4Tem8EcQ8HXDaKiJX6vwa3Lx++XB750f/1MKv5vZxxz8D8ny4L/vpAL/fQ7+u2SVqnZGjncVlhT+2zJLpensRiWWivNUlCdHVrYm2Qv3Ll+2Hys1jh5x8GPg6+BHpzOAaQxgqnTVwA+C7wffB743D77Tgt+Qiw987eBm8NWXva8W/C8WfAM+B/9jBr/0Q1cFb8F/D/77X1QW/Hd87r/roLLgv03WzsjxtsJSuSXg36QqNbIbleRUnFNRgRxZ2bKy/0A2s7c/WI/4TOkemyHddPAj4IfBD4GvgR8A3w++D3wP+G6F77LgN1rw63PxB6XxK1vE75WD3yOD/9GC/yEH/31nAz4L/10nVUcV8G+TtVdl4xe9YQBvKlTllpriO16Db1Riqbhpr4oK5MjKlpW9cK8LZWu5N83UPT6DAYCvgx8BPwx+CHxtEgMA3w++F3wP8O4x4APvGsUARmbwGyz4dQq/NolvwjfF75Mf/3MO/kcL/gcL/vsuKgv+u19UCv9tR5UF/02ySlW7dAb861TlZq/Kcio1shuV5FSc3ctkRXlyZGVrkr2N2bJ79QN1j4MfA1+fygDADyv8IPgB4P3jGAD4HvDdFnwn8I3DwR9m4tfnwa9J4vc3/gkdA/975vO+IufLnoH/KQ/+Bwv++xz8d78apfHfdlJZ8N90UPAK/3WqdkaOVxWWyi0p+JfJSo3sRiU5FWf3IllRgRxZ2bKy/0C2H8s6mm5x8GPg6+BHwA+Dr02QzsHxDAB8H/heC77Lgt8IfMPQDH5dK/C/tYD/sRX473Lw31rw33RUWfBftzfRX6VqZ5SGf5ms3FKZJfBfmNmNSnIqzu55sqI8OZpky8r+A9l+vm5x8GPg65MZAPgh8DXwg+AHxjIA8L2jGYCJ38kFvtOKD3z94Ax+rcKvSeL3y4Pfuxn87k3x31vw31nw3/6q4BX+mxz81x1M+FftLfD0sp2RiW7Bf5GqzJIF/3mykpyKm/asqECOrGxNsv9Atp/vtzj4MfCjE6VLBPwQ+Br4QfD94PvA94DvVvgu8J3gN4LfkMIfZNQEv7pvC/i/N8VPX70FPw3f2YA3U/hvLPivkwH/qoOCV72sVJn4RS8YwIsKlQX/eVlOpUYG/rOSPBVn97SoQKA/yc6Wlf0Hs/18v8XB17n86AQGAH4IfA38IPh+8L3ge8B358FvAL/egl+bB//7D+C/z4P/Ngf/jQU/Cf8qmQX/ZSqF/6JdujT+82TllkB/lqo0nf2ZGsBTa4A/ya0of48dWdmaZG97j5LZfr6u8UkMAPwo+JFxDAB8DfwA+H7wveB7FL4LfCf4jUMYgMKvB77Ogl+Twu+Tg9+rbfjvCuC/seC/7qTgTfzilx0s8PSiUqXwn7dT6Kpn5ZYs+E9L09mfJCvJSYE/tlaUv0eOJtmaZM/fw+aytb0Heeoa5+nXwY+CHwE/NIYBgB8A3w++F3y3wneB7wS/EfyGHPxaC361Bf/bT+C/teC/seAb8Bb8lxb8F6kU/vN26Uz0VBb8p2VmT5KVpjPwH5fkSaE/slaUv4eOrGzJHlizt637qWx/T13iE9QAwA+DHwJfG8UAwPeNYADgu4cxgBz8BuDrga+z4NdY8L9b8L/+BP4bC/7rXxS8wn9pwX9hwX9eqVL4z9pZ4OlpudmTcoVu6XFpOvtjNYBH1izoD1MVmT3IzdEk2/3c7M13r1C27O7+YF3i4OtcfxT8MPgh8IPgB8D3ge8B3w2+C3wn+I0mfvsUfh34tRb86gx+hRX/S/Zv/Dbhv87Bf2nBf5HEVwN4bsF/VmnAmyXR6UmFQrfgP7YG/CMzu5FCf5gK7Ae5WcDv5+bI7h7gWQF5t43dSWX7e+oSB1/n+o0BgK+BHwTfD74PfI/Cd4HvBL8R/IYB6vot+DU5+N9y8D9n45dZ8d8p/LcK/00O/qs8+C8s+M8t+M8s+E+TpeAV/mNrCv5RWRrewH9YaoI/yA3w+7lZwO9Zuutoks3aHYcFs4Vu58tmdusn6xwHXwc/yvUbAwA/CL4ffC/4HhO/gwt8J/iNwBsD6M8AwK818c3rB/+7Bf+riV+ehd8tD34XKW0J/6XCf2HBf67wn7XPwD+tNOGfJFPwj1Mp+EflCl0FuNED4I0U+H1rFvR7qZLQBQI4N1uq26ksoLda2c1kth/vRk6d4+Dr4EfBD3P9xgDA9w9lAOC7W8Cv7aOu34L/LQ/+pzz47wvgv6ZXzeA/z4P/VPWkXboMfIVCt+A/VD0oM+CN7oNvZIG/V2Ji381XEjpfgN+2dAvsJllBW9ENawrv+k90TfVrfDQDAD8Kfhh8jetXA+igBtBeDaDSGAD49eDX5eBXg/89B//LT+K/VPgv8uA/U/hpeAv+Ywv+Iwv+w3ILuup+aToD/55Cv5vKAn7HmsK+rbplzZHpJth5y0Wl663omj2D15quttCvcfD1kQwA/PBwBgB+AHwf+F7w3eC7uH4n+I3gN4BfD35dH2MAFTU5+N/A/6rwP1vwP7YevyQf/nMTv/hZDv4TC/5jhf+oItNDBf+g3IKeSuHfA/5uqQWd7qSyoN9W3Spq2s1UjuxugJ3qeqpCsM10NZUF70obulwgcwDgR8APga/x9AfA9/H0exS+C3yniV+ZD7+6lxpAHvxP/wL8p+0t8JVp+KJHyVLwFRb48hz4MgPdcdcsjX8npzR4blZw1Y0iA9voeiabtWupCuGqrjRXHsRLbehiTr/ER6YH0DEEvgZ+AHwf+B4LfiP4DX0t1w9+TR78rz3Mf+Wugd89g/8h81Ov9F0L+C8U/vOOaXgD/2kO/uNKC7zCT8I/qMjA3y+3oKvuZvAdd0ot4KpbJdngN61Zwem6NQV/LVMa/WqqFoAvW7qUr2YwL7Sh86pf4uDrXH9kmGUAgxgA+J4BDAB8Zz9jAO2MAYBfB34t+DW9jAGUfwf/2++W6+9uefpbif8yH37HbPwn7S3wOfhp+AoLvMpAT2Wip7LfLrWgW/Bv5nSjOA84XUtlgb9qZruSpxaBVRctXbDWDGZz/ZWnKmMA4OvgR8APgR/k+v1cv5cBuLl+NYB2jbn4vbPxv6Wuv7vl6c/+Z/XMp/9n8Ntn8NPw9MCCnwVfboEvy4J3JOFvlWbQb1pLgdP1VLngqqsqcHOzXVZdStVaZEvnrbWAWtWK/sypkzEA8CNDGAD4QfD94HvBd4Pv4vqd4DeAXw9+XW/L9YP/PQf/cw7+hxz8t23Af9rBAq/wHxXAv1+RA2/Bv6O6bcI7blnwrfA3SnLQ6VqqXHBrgF9WXTKzWbuYqjXIlv6yVGVvPeq5FjprqVN8WHoAHYwBgO/n6feC7wbfBX4j+A1/WAYAfg346QGA/7W7un6F/zEXv0vr8J+1At+AV/j3LaXhyzPoBnyZgZ7KfrM0B52ul+RBVzUBp8uqS47sLlrAL1hrBXRVgf5M1QbYZGdyOp2nTnHwda4/An6I61cDqPRYrl8NoKI+P37m+rsZA8jCf9/F8rmf/YWvJI3fqQl+cSvwi9LwFRl4K74Bb8G/aZaGv24pC1x1pbgp+iVrJrjRhUwG+HlrhS66APS5fP0AbqpTOZ20ZA4A/Ahf/DTwg1y/D3yPun4n+I3J6we/rpcxgHJjAOB/72G5/m6W6++qBtCl6Ze+tuI/UvgPKxU83W9n4hvwFvw75TnwZVnwjhvgJ8uCT2VFV13Og35RdaEoC91+3iyN/pelghddAPus6oyl1uCebKYTOR1XdYwPSQ+gfXIAAfB94HvAd4HvBL+ht3n9xgDAr8mDb1x/U/yCn/vN4T9uI/4dVRZ8WRa843oSvjQHna6WZMNfVl0qLoBuwT9v6S8zW1VOzWGfzYN9Ok+tQc6Hm69jOXWMg69z/WHwtQF5B1BhDAD8OoWvrr/sW3fL9Vs+9z90UQNoBf7zVuLfV6XhKzLwufg3y7Lg0/i58FdKsuEvWcqHfj5VNrq9yswEV51L1VZs1UlrbUC24h7N6UiesgcAfgB8H/hu8F1cfyP4DeDX98xcfzXX/727GkDy+n+zXH8e/Dd5vvQ1we/QFP9BK/Bv061yC3xZFryBf63Ucu0p+JKca0/BFxdAp79UVY7sssBVZx0/iK06oTpubz3ykQIdtnQop45x8HXwwwMyA/BmBlCRGkDy+mvBr+lhuX7wv/xmDCD99BsDsPwrePN97reE/7AZ/DsVGfi8+GUZ/GtmTeFLsuEvpuCLm0FPZYIbncuURj+j+mHsnFoL3RxyqoOWDqg6pAfQnwGAH+jLAMB3c/1O8BvN6y+v+90cQPr6u6UHkPzf0W96/Zl/Tj/7S19T/OKW8IEvysW/pcqCL8uCd1wtbQp/qSTn2i2dL86Gr7L0Z1ETdPtZswy6pULgzWKrjqqO2NsOnQ852f4CdYgPZAADjAFUJgfg5/q94LvAd4Lf2DMzgOT1V4OfGoBx/V3VALpYrj/zr+BN47/M81v/ieVzPx/+vVbgp+HLMvAp/CbwqrzwxXmuXcGfS5VBtwNuP52LrmoNeF7snA7b2wZdCHmfpb2W9qgBtI9y/WHwNa7f3yd7AA3g1yevv4cxgLLq1PX/Zrn+LvmffuP6O2U//Xnx27eMf7vCAt8MPvCOK0n80jzwJU3RDfjiZtDpbFEWujUTPKd86C2BH1YdspaD3dJFF0LO125Vh/gAYwCVagDt/OB7wHeB7+T6G35Xz39yAMnr75YeQPL/KldmAJ0LX39z3/gftbd84au04LdrHf61six4A/9yDr4BX1IAvrh5+DNFTeFBt2eBq447mqK3CZwOqg7YC2Pnu+jmkJPtsrTTUodYcgDgh7n+YJ/sAfD8lxsDAL+2u3n9xgCS19/V+L/MVfDpV9ef/fRn8ItbgV+UDz/r6pviO5L4TeBLCsAXq8/23GtX8KeLmqCnykZXNXflrQKn/al+EDsf9I4Cbaf2sf7mAEJqAL7eDAB8F9ffCH59D3MAyeuvBv/7b5br75K+fuN/T/+d+b+2ZV5/HvxnzXzps+LfycG/mcIvz8a/WpYF77hU2hTeip8Fr2py7Sl4OlXUBN7eBF111NE69ILgqn2qtmDvbAF7u6Vtqq2qzADAD/5hDKDCbQ6gPDWA5PXXdDMHkLz+r10tA8jz9L9Ofe7n/LN7hb70tQX/Whvwz6vywhdnw5/OgT9ZlIVuP54pG52OOLLRm7vyguCqPfafu+xcaCv2ljy1j4Ef7WsZAPhurt8JfmOP7AEkr/+bwv+s8Ft7/blP/8NWPPst4St4Az8vfEkB+OIW4IvywtuboKsKoee78rzglnbb8193a7C3toC9WbXJUmYA4Ae5fusAGpLPP/i13SzPf3IAXTLX/yEH/3Whpz/P5376d34ufkUG/3oO/pV8+KUt46fhi5uHP1GUDX9M1QRddcjxc+i7VbtUhcCbe8Zbi71RtcFS+xj4Ua4/OYAAA/AmBwC+s0fOANT1pwfQ2RhA9vV3Utdv+RdzNvnWn/Ol767l6W8rPvCOC6V54EsKwNPp4mbg6XhRBv6o6ohZNrqqNeh7WkKnHal+4Lpbi51qvaXKrAGA7+X6XakBgF8Hfs1vlgF0ST//qf/TbCXvLNf/Kv/T3+LnfnP4V/9m/ILwRRn4I5aaoKvaim4Fz0JXWdHbct2twV5naa1qjU3+HwuefjlXE4+yAAAAAElFTkSuQmCC", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var IU = FU(43850),
      kU = FU(40401),
      BU = FU(43903),
      MU = FU(44057),
      XU = FU(44129);
    class RU extends MU.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let fU = (() => {
      var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
      let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU = XU.e,
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [];
      return UU = class extends CU {
        get useEnergyConservation() {
          return (0, hU.c)(this, uU, "f")
        }
        set useEnergyConservation(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, hU.c)(this, FU, "f")
        }
        set useSmithVisibilityHeightCorrelated(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get useSphericalHarmonics() {
          return (0, hU.c)(this, tU, "f")
        }
        set useSphericalHarmonics(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, hU.c)(this, aU, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(UU) {
          (0, hU.g)(this, aU, UU, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, hU.c)(this, gU, "f")
        }
        set mixIblRadianceWithIrradiance(UU) {
          (0, hU.g)(this, gU, UU, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, hU.c)(this, pU, "f")
        }
        set useLegacySpecularEnergyConservation(UU) {
          (0, hU.g)(this, pU, UU, "f")
        }
        get baseDiffuseModel() {
          return (0, hU.c)(this, nU, "f")
        }
        set baseDiffuseModel(UU) {
          (0, hU.g)(this, nU, UU, "f")
        }
        get dielectricSpecularModel() {
          return (0, hU.c)(this, NU, "f")
        }
        set dielectricSpecularModel(UU) {
          (0, hU.g)(this, NU, UU, "f")
        }
        get conductorSpecularModel() {
          return (0, hU.c)(this, dU, "f")
        }
        set conductorSpecularModel(UU) {
          (0, hU.g)(this, dU, UU, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(AU) {
          let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(AU, "PBRBRDF", 90, new RU, oU), this._useEnergyConservation = UU.DEFAULT_USE_ENERGY_CONSERVATION, uU.set(this, (0, hU.l)(this, vU, UU.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, hU.l)(this, iU), UU.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), FU.set(this, (0, hU.l)(this, sU, UU.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, hU.l)(this, GU), UU.DEFAULT_USE_SPHERICAL_HARMONICS), tU.set(this, (0, hU.l)(this, PU, UU.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, hU.l)(this, yU), UU.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), aU.set(this, (0, hU.l)(this, cU, UU.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, hU.l)(this, zU), UU.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), gU.set(this, (0, hU.l)(this, JU, UU.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, hU.l)(this, SU), UU.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), pU.set(this, (0, hU.l)(this, ZU, UU.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, hU.l)(this, jU), UU.DEFAULT_DIFFUSE_MODEL), nU.set(this, (0, hU.l)(this, QU, UU.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, hU.l)(this, rU), UU.DEFAULT_DIELECTRIC_SPECULAR_MODEL), NU.set(this, (0, hU.l)(this, IU, UU.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, hU.l)(this, kU), UU.DEFAULT_CONDUCTOR_SPECULAR_MODEL), dU.set(this, (0, hU.l)(this, BU, UU.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, hU.l)(this, MU), this._internalMarkAllSubMeshesAsMiscDirty = AU._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(UU) {
          UU.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, UU.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, UU.SPHERICAL_HARMONICS = this._useSphericalHarmonics, UU.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, UU.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, UU.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, UU.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, UU.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, UU.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, aU = new WeakMap, gU = new WeakMap, pU = new WeakMap, nU = new WeakMap, NU = new WeakMap, dU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(CU[Symbol.metadata] ?? null) : void 0;
        AU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], oU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], WU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], KU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], xU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], LU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], eU = [(0, EU.K)("baseDiffuseModel"), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], bU = [(0, EU.K)("dielectricSpecularModel"), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], qU = [(0, EU.K)("conductorSpecularModel"), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], (0, hU.j)(UU, null, AU, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: UU => "useEnergyConservation" in UU,
            get: UU => UU.useEnergyConservation,
            set: (UU, uU) => {
              UU.useEnergyConservation = uU
            }
          },
          metadata: uU
        }, vU, iU), (0, hU.j)(UU, null, oU, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSmithVisibilityHeightCorrelated" in UU,
            get: UU => UU.useSmithVisibilityHeightCorrelated,
            set: (UU, uU) => {
              UU.useSmithVisibilityHeightCorrelated = uU
            }
          },
          metadata: uU
        }, sU, GU), (0, hU.j)(UU, null, WU, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSphericalHarmonics" in UU,
            get: UU => UU.useSphericalHarmonics,
            set: (UU, uU) => {
              UU.useSphericalHarmonics = uU
            }
          },
          metadata: uU
        }, PU, yU), (0, hU.j)(UU, null, KU, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSpecularGlossinessInputEnergyConservation" in UU,
            get: UU => UU.useSpecularGlossinessInputEnergyConservation,
            set: (UU, uU) => {
              UU.useSpecularGlossinessInputEnergyConservation = uU
            }
          },
          metadata: uU
        }, cU, zU), (0, hU.j)(UU, null, xU, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: UU => "mixIblRadianceWithIrradiance" in UU,
            get: UU => UU.mixIblRadianceWithIrradiance,
            set: (UU, uU) => {
              UU.mixIblRadianceWithIrradiance = uU
            }
          },
          metadata: uU
        }, JU, SU), (0, hU.j)(UU, null, LU, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: UU => "useLegacySpecularEnergyConservation" in UU,
            get: UU => UU.useLegacySpecularEnergyConservation,
            set: (UU, uU) => {
              UU.useLegacySpecularEnergyConservation = uU
            }
          },
          metadata: uU
        }, ZU, jU), (0, hU.j)(UU, null, eU, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: UU => "baseDiffuseModel" in UU,
            get: UU => UU.baseDiffuseModel,
            set: (UU, uU) => {
              UU.baseDiffuseModel = uU
            }
          },
          metadata: uU
        }, QU, rU), (0, hU.j)(UU, null, bU, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: UU => "dielectricSpecularModel" in UU,
            get: UU => UU.dielectricSpecularModel,
            set: (UU, uU) => {
              UU.dielectricSpecularModel = uU
            }
          },
          metadata: uU
        }, IU, kU), (0, hU.j)(UU, null, qU, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: UU => "conductorSpecularModel" in UU,
            get: UU => UU.conductorSpecularModel,
            set: (UU, uU) => {
              UU.conductorSpecularModel = uU
            }
          },
          metadata: uU
        }, BU, MU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU.DEFAULT_USE_ENERGY_CONSERVATION = !0, UU.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, UU.DEFAULT_USE_SPHERICAL_HARMONICS = !0, UU.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, UU.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, UU.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, UU.DEFAULT_DIFFUSE_MODEL = 0, UU.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, UU.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, UU
    })();
    var lU = FU(44042),
      OU = FU(40516),
      TU = FU(44049),
      HU = FU(43875),
      mU = FU(44113),
      wU = FU(44110),
      YU = FU(44120),
      VU = FU(44099);
    class DU extends MU.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let Uu = (() => {
      var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
      let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU = XU.e,
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        RU = [],
        fU = [],
        lU = [],
        TU = [],
        HU = [],
        mU = [],
        YU = [],
        Uu = [],
        uu = [],
        Fu = [],
        tu = [],
        au = [],
        gu = [],
        pu = [],
        nu = [];
      return UU = class extends PU {
        get isEnabled() {
          return (0, hU.c)(this, uU, "f")
        }
        set isEnabled(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get indexOfRefraction() {
          return (0, hU.c)(this, FU, "f")
        }
        set indexOfRefraction(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get texture() {
          return (0, hU.c)(this, tU, "f")
        }
        set texture(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, hU.c)(this, aU, "f")
        }
        set useRoughnessFromMainTexture(UU) {
          (0, hU.g)(this, aU, UU, "f")
        }
        get textureRoughness() {
          return (0, hU.c)(this, gU, "f")
        }
        set textureRoughness(UU) {
          (0, hU.g)(this, gU, UU, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, hU.c)(this, pU, "f")
        }
        set remapF0OnInterfaceChange(UU) {
          (0, hU.g)(this, pU, UU, "f")
        }
        get bumpTexture() {
          return (0, hU.c)(this, nU, "f")
        }
        set bumpTexture(UU) {
          (0, hU.g)(this, nU, UU, "f")
        }
        get isTintEnabled() {
          return (0, hU.c)(this, NU, "f")
        }
        set isTintEnabled(UU) {
          (0, hU.g)(this, NU, UU, "f")
        }
        get tintTexture() {
          return (0, hU.c)(this, dU, "f")
        }
        set tintTexture(UU) {
          (0, hU.g)(this, dU, UU, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(AU) {
          let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(AU, "PBRClearCoat", 100, new DU, oU), this._isEnabled = !1, uU.set(this, (0, hU.l)(this, yU, !1)), this.intensity = ((0, hU.l)(this, cU), (0, hU.l)(this, zU, 1)), this.roughness = ((0, hU.l)(this, JU), (0, hU.l)(this, SU, 0)), this._indexOfRefraction = ((0, hU.l)(this, ZU), UU._DefaultIndexOfRefraction), FU.set(this, (0, hU.l)(this, jU, UU._DefaultIndexOfRefraction)), this._texture = ((0, hU.l)(this, QU), null), tU.set(this, (0, hU.l)(this, rU, null)), this._useRoughnessFromMainTexture = ((0, hU.l)(this, IU), !0), aU.set(this, (0, hU.l)(this, kU, !0)), this._textureRoughness = ((0, hU.l)(this, BU), null), gU.set(this, (0, hU.l)(this, MU, null)), this._remapF0OnInterfaceChange = ((0, hU.l)(this, RU), !0), pU.set(this, (0, hU.l)(this, fU, !0)), this._bumpTexture = ((0, hU.l)(this, lU), null), nU.set(this, (0, hU.l)(this, TU, null)), this._isTintEnabled = ((0, hU.l)(this, HU), !1), NU.set(this, (0, hU.l)(this, mU, !1)), this.tintColor = ((0, hU.l)(this, YU), (0, hU.l)(this, Uu, OU.c.White())), this.tintColorAtDistance = ((0, hU.l)(this, uu), (0, hU.l)(this, Fu, 1)), this.tintThickness = ((0, hU.l)(this, tu), (0, hU.l)(this, au, 1)), this._tintTexture = ((0, hU.l)(this, gu), null), dU.set(this, (0, hU.l)(this, pu, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hU.l)(this, nu), this._internalMarkAllSubMeshesAsTexturesDirty = AU._dirtyCallbacks[1]
        }
        isReadyForSubMesh(UU, uU, FU) {
          if (!this._isEnabled) return !0;
          const tU = this._material._disableBumpMap;
          if (UU._areTexturesDirty && uU.texturesEnabled) {
            if (this._texture && wU.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && wU.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (FU.getCaps().standardDerivatives && this._bumpTexture && wU.e.ClearCoatBumpTextureEnabled && !tU && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && wU.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(uU, FU) {
          this._isEnabled ? (uU.CLEARCOAT = !0, uU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, uU.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, uU._areTexturesDirty && FU.texturesEnabled && (this._texture && wU.e.ClearCoatTextureEnabled ? (0, VU.$)(this._texture, uU, "CLEARCOAT_TEXTURE") : uU.CLEARCOAT_TEXTURE = !1, this._textureRoughness && wU.e.ClearCoatTextureEnabled ? (0, VU.$)(this._textureRoughness, uU, "CLEARCOAT_TEXTURE_ROUGHNESS") : uU.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && wU.e.ClearCoatBumpTextureEnabled ? (0, VU.$)(this._bumpTexture, uU, "CLEARCOAT_BUMP") : uU.CLEARCOAT_BUMP = !1, uU.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === UU._DefaultIndexOfRefraction, this._isTintEnabled ? (uU.CLEARCOAT_TINT = !0, this._tintTexture && wU.e.ClearCoatTintTextureEnabled ? ((0, VU.$)(this._tintTexture, uU, "CLEARCOAT_TINT_TEXTURE"), uU.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : uU.CLEARCOAT_TINT_TEXTURE = !1) : (uU.CLEARCOAT_TINT = !1, uU.CLEARCOAT_TINT_TEXTURE = !1))) : (uU.CLEARCOAT = !1, uU.CLEARCOAT_TEXTURE = !1, uU.CLEARCOAT_TEXTURE_ROUGHNESS = !1, uU.CLEARCOAT_BUMP = !1, uU.CLEARCOAT_TINT = !1, uU.CLEARCOAT_TINT_TEXTURE = !1, uU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, uU.CLEARCOAT_DEFAULTIOR = !1, uU.CLEARCOAT_TEXTUREDIRECTUV = 0, uU.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, uU.CLEARCOAT_BUMPDIRECTUV = 0, uU.CLEARCOAT_REMAP_F0 = !1, uU.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, uU.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(UU, uU, FU, tU) {
          if (!this._isEnabled) return;
          const aU = tU.materialDefines,
            gU = this._material.isFrozen,
            pU = this._material._disableBumpMap,
            nU = this._material._invertNormalMapX,
            NU = this._material._invertNormalMapY;
          if (!UU.useUbo || !gU || !UU.isSync) {
            (this._texture || this._textureRoughness) && wU.e.ClearCoatTextureEnabled && (UU.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, VU.x)(this._texture, UU, "clearCoat"), this._textureRoughness && !aU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, VU.x)(this._textureRoughness, UU, "clearCoatRoughness")), this._bumpTexture && FU.getCaps().standardDerivatives && wU.e.ClearCoatTextureEnabled && !pU && (UU.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, VU.x)(this._bumpTexture, UU, "clearCoatBump"), uU._mirroredCameraPosition ? UU.updateFloat2("vClearCoatTangentSpaceParams", nU ? 1 : -1, NU ? 1 : -1) : UU.updateFloat2("vClearCoatTangentSpaceParams", nU ? -1 : 1, NU ? -1 : 1)), this._tintTexture && wU.e.ClearCoatTintTextureEnabled && (UU.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, VU.x)(this._tintTexture, UU, "clearCoatTint")), UU.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const tU = 1 - this._indexOfRefraction,
              gU = 1 + this._indexOfRefraction,
              dU = Math.pow(-tU / gU, 2),
              AU = 1 / this._indexOfRefraction;
            UU.updateFloat4("vClearCoatRefractionParams", dU, AU, tU, gU), this._isTintEnabled && (UU.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), UU.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          uU.texturesEnabled && (this._texture && wU.e.ClearCoatTextureEnabled && UU.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !aU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && wU.e.ClearCoatTextureEnabled && UU.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && FU.getCaps().standardDerivatives && wU.e.ClearCoatBumpTextureEnabled && !pU && UU.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && wU.e.ClearCoatTintTextureEnabled && UU.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(UU) {
          return this._texture === UU || (this._textureRoughness === UU || (this._bumpTexture === UU || this._tintTexture === UU))
        }
        getActiveTextures(UU) {
          this._texture && UU.push(this._texture), this._textureRoughness && UU.push(this._textureRoughness), this._bumpTexture && UU.push(this._bumpTexture), this._tintTexture && UU.push(this._tintTexture)
        }
        getAnimatables(UU) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && UU.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && UU.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && UU.push(this._tintTexture)
        }
        dispose(UU) {
          UU && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(UU, uU, FU) {
          return UU.CLEARCOAT_BUMP && uU.addFallback(FU++, "CLEARCOAT_BUMP"), UU.CLEARCOAT_TINT && uU.addFallback(FU++, "CLEARCOAT_TINT"), UU.CLEARCOAT && uU.addFallback(FU++, "CLEARCOAT"), FU
        }
        getSamplers(UU) {
          UU.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, aU = new WeakMap, gU = new WeakMap, pU = new WeakMap, nU = new WeakMap, NU = new WeakMap, dU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(PU[Symbol.metadata] ?? null) : void 0;
        AU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], oU = [(0, EU.K)()], WU = [(0, EU.K)()], KU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], xU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], LU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], eU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], bU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], qU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], CU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], vU = [(0, EU.m)()], iU = [(0, EU.K)()], sU = [(0, EU.K)()], GU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], (0, hU.j)(UU, null, AU, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: uU
        }, yU, cU), (0, hU.j)(UU, null, KU, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: UU => "indexOfRefraction" in UU,
            get: UU => UU.indexOfRefraction,
            set: (UU, uU) => {
              UU.indexOfRefraction = uU
            }
          },
          metadata: uU
        }, jU, QU), (0, hU.j)(UU, null, xU, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: UU => "texture" in UU,
            get: UU => UU.texture,
            set: (UU, uU) => {
              UU.texture = uU
            }
          },
          metadata: uU
        }, rU, IU), (0, hU.j)(UU, null, LU, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRoughnessFromMainTexture" in UU,
            get: UU => UU.useRoughnessFromMainTexture,
            set: (UU, uU) => {
              UU.useRoughnessFromMainTexture = uU
            }
          },
          metadata: uU
        }, kU, BU), (0, hU.j)(UU, null, eU, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "textureRoughness" in UU,
            get: UU => UU.textureRoughness,
            set: (UU, uU) => {
              UU.textureRoughness = uU
            }
          },
          metadata: uU
        }, MU, RU), (0, hU.j)(UU, null, bU, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: UU => "remapF0OnInterfaceChange" in UU,
            get: UU => UU.remapF0OnInterfaceChange,
            set: (UU, uU) => {
              UU.remapF0OnInterfaceChange = uU
            }
          },
          metadata: uU
        }, fU, lU), (0, hU.j)(UU, null, qU, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "bumpTexture" in UU,
            get: UU => UU.bumpTexture,
            set: (UU, uU) => {
              UU.bumpTexture = uU
            }
          },
          metadata: uU
        }, TU, HU), (0, hU.j)(UU, null, CU, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isTintEnabled" in UU,
            get: UU => UU.isTintEnabled,
            set: (UU, uU) => {
              UU.isTintEnabled = uU
            }
          },
          metadata: uU
        }, mU, YU), (0, hU.j)(UU, null, GU, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintTexture" in UU,
            get: UU => UU.tintTexture,
            set: (UU, uU) => {
              UU.tintTexture = uU
            }
          },
          metadata: uU
        }, pu, nu), (0, hU.j)(null, null, oU, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensity" in UU,
            get: UU => UU.intensity,
            set: (UU, uU) => {
              UU.intensity = uU
            }
          },
          metadata: uU
        }, zU, JU), (0, hU.j)(null, null, WU, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "roughness" in UU,
            get: UU => UU.roughness,
            set: (UU, uU) => {
              UU.roughness = uU
            }
          },
          metadata: uU
        }, SU, ZU), (0, hU.j)(null, null, vU, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintColor" in UU,
            get: UU => UU.tintColor,
            set: (UU, uU) => {
              UU.tintColor = uU
            }
          },
          metadata: uU
        }, Uu, uu), (0, hU.j)(null, null, iU, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintColorAtDistance" in UU,
            get: UU => UU.tintColorAtDistance,
            set: (UU, uU) => {
              UU.tintColorAtDistance = uU
            }
          },
          metadata: uU
        }, Fu, tu), (0, hU.j)(null, null, sU, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintThickness" in UU,
            get: UU => UU.tintThickness,
            set: (UU, uU) => {
              UU.tintThickness = uU
            }
          },
          metadata: uU
        }, au, gu), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU._DefaultIndexOfRefraction = 1.5, UU
    })();
    class uu extends MU.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let Fu = (() => {
      var UU, uU, FU, tU;
      let aU, gU, pU, nU, NU, dU, AU, oU = XU.e,
        WU = [],
        KU = [],
        xU = [],
        LU = [],
        eU = [],
        bU = [],
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        yU = [];
      return UU = class extends oU {
        get isEnabled() {
          return (0, hU.c)(this, uU, "f")
        }
        set isEnabled(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get texture() {
          return (0, hU.c)(this, FU, "f")
        }
        set texture(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get thicknessTexture() {
          return (0, hU.c)(this, tU, "f")
        }
        set thicknessTexture(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(aU) {
          let gU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(aU, "PBRIridescence", 110, new uu, gU), this._isEnabled = !1, uU.set(this, (0, hU.l)(this, WU, !1)), this.intensity = ((0, hU.l)(this, KU), (0, hU.l)(this, xU, 1)), this.minimumThickness = ((0, hU.l)(this, LU), (0, hU.l)(this, eU, UU._DefaultMinimumThickness)), this.maximumThickness = ((0, hU.l)(this, bU), (0, hU.l)(this, qU, UU._DefaultMaximumThickness)), this.indexOfRefraction = ((0, hU.l)(this, CU), (0, hU.l)(this, vU, UU._DefaultIndexOfRefraction)), this._texture = ((0, hU.l)(this, iU), null), FU.set(this, (0, hU.l)(this, sU, null)), this._thicknessTexture = ((0, hU.l)(this, GU), null), tU.set(this, (0, hU.l)(this, PU, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hU.l)(this, yU), this._internalMarkAllSubMeshesAsTexturesDirty = aU._dirtyCallbacks[1]
        }
        isReadyForSubMesh(UU, uU) {
          if (!this._isEnabled) return !0;
          if (UU._areTexturesDirty && uU.texturesEnabled) {
            if (this._texture && wU.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && wU.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(UU, uU) {
          this._isEnabled ? (UU.IRIDESCENCE = !0, UU._areTexturesDirty && uU.texturesEnabled && (this._texture && wU.e.IridescenceTextureEnabled ? (0, VU.$)(this._texture, UU, "IRIDESCENCE_TEXTURE") : UU.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && wU.e.IridescenceTextureEnabled ? (0, VU.$)(this._thicknessTexture, UU, "IRIDESCENCE_THICKNESS_TEXTURE") : UU.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (UU.IRIDESCENCE = !1, UU.IRIDESCENCE_TEXTURE = !1, UU.IRIDESCENCE_THICKNESS_TEXTURE = !1, UU.IRIDESCENCE_TEXTUREDIRECTUV = 0, UU.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(UU, uU) {
          if (!this._isEnabled) return;
          const FU = this._material.isFrozen;
          UU.useUbo && FU && UU.isSync || ((this._texture || this._thicknessTexture) && wU.e.IridescenceTextureEnabled && (UU.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, VU.x)(this._texture, UU, "iridescence"), this._thicknessTexture && (0, VU.x)(this._thicknessTexture, UU, "iridescenceThickness")), UU.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), uU.texturesEnabled && (this._texture && wU.e.IridescenceTextureEnabled && UU.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && wU.e.IridescenceTextureEnabled && UU.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(UU) {
          return this._texture === UU || this._thicknessTexture === UU
        }
        getActiveTextures(UU) {
          this._texture && UU.push(this._texture), this._thicknessTexture && UU.push(this._thicknessTexture)
        }
        getAnimatables(UU) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && UU.push(this._thicknessTexture)
        }
        dispose(UU) {
          UU && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(UU, uU, FU) {
          return UU.IRIDESCENCE && uU.addFallback(FU++, "IRIDESCENCE"), FU
        }
        getSamplers(UU) {
          UU.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(oU[Symbol.metadata] ?? null) : void 0;
        aU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], gU = [(0, EU.K)()], pU = [(0, EU.K)()], nU = [(0, EU.K)()], NU = [(0, EU.K)()], dU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], AU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], (0, hU.j)(UU, null, aU, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: uU
        }, WU, KU), (0, hU.j)(UU, null, dU, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: UU => "texture" in UU,
            get: UU => UU.texture,
            set: (UU, uU) => {
              UU.texture = uU
            }
          },
          metadata: uU
        }, sU, GU), (0, hU.j)(UU, null, AU, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "thicknessTexture" in UU,
            get: UU => UU.thicknessTexture,
            set: (UU, uU) => {
              UU.thicknessTexture = uU
            }
          },
          metadata: uU
        }, PU, yU), (0, hU.j)(null, null, gU, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensity" in UU,
            get: UU => UU.intensity,
            set: (UU, uU) => {
              UU.intensity = uU
            }
          },
          metadata: uU
        }, xU, LU), (0, hU.j)(null, null, pU, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: UU => "minimumThickness" in UU,
            get: UU => UU.minimumThickness,
            set: (UU, uU) => {
              UU.minimumThickness = uU
            }
          },
          metadata: uU
        }, eU, bU), (0, hU.j)(null, null, nU, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: UU => "maximumThickness" in UU,
            get: UU => UU.maximumThickness,
            set: (UU, uU) => {
              UU.maximumThickness = uU
            }
          },
          metadata: uU
        }, qU, CU), (0, hU.j)(null, null, NU, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: UU => "indexOfRefraction" in UU,
            get: UU => UU.indexOfRefraction,
            set: (UU, uU) => {
              UU.indexOfRefraction = uU
            }
          },
          metadata: uU
        }, vU, iU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU._DefaultMinimumThickness = 100, UU._DefaultMaximumThickness = 400, UU._DefaultIndexOfRefraction = 1.3, UU
    })();
    class tu extends MU.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let au = (() => {
      var UU, uU, FU, tU;
      let aU, gU, pU, nU, NU, dU = XU.e,
        AU = [],
        oU = [],
        WU = [],
        KU = [],
        xU = [],
        LU = [],
        eU = [],
        bU = [],
        qU = [],
        CU = [];
      return UU = class extends dU {
        get isEnabled() {
          return (0, hU.c)(this, uU, "f")
        }
        set isEnabled(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        set angle(UU) {
          this.direction.x = Math.cos(UU), this.direction.y = Math.sin(UU)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, hU.c)(this, FU, "f")
        }
        set texture(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get legacy() {
          return (0, hU.c)(this, tU, "f")
        }
        set legacy(UU) {
          (0, hU.g)(this, tU, UU, "f")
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
        constructor(UU) {
          let aU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(UU, "PBRAnisotropic", 110, new tu, aU), this._isEnabled = !1, uU.set(this, (0, hU.l)(this, AU, !1)), this.intensity = ((0, hU.l)(this, oU), (0, hU.l)(this, WU, 1)), this.direction = ((0, hU.l)(this, KU), (0, hU.l)(this, xU, new kU.n(1, 0))), this._texture = ((0, hU.l)(this, LU), null), FU.set(this, (0, hU.l)(this, eU, null)), this._legacy = ((0, hU.l)(this, bU), !1), tU.set(this, (0, hU.l)(this, qU, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hU.l)(this, CU), this._internalMarkAllSubMeshesAsTexturesDirty = UU._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = UU._dirtyCallbacks[16]
        }
        isReadyForSubMesh(UU, uU) {
          return !this._isEnabled || !(UU._areTexturesDirty && uU.texturesEnabled && this._texture && wU.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(UU, uU, FU) {
          this._isEnabled ? (UU.ANISOTROPIC = this._isEnabled, this._isEnabled && !FU.isVerticesDataPresent(BU.n.TangentKind) && (UU._needUVs = !0, UU.MAINUV1 = !0), UU._areTexturesDirty && uU.texturesEnabled && (this._texture && wU.e.AnisotropicTextureEnabled ? (0, VU.$)(this._texture, UU, "ANISOTROPIC_TEXTURE") : UU.ANISOTROPIC_TEXTURE = !1), UU._areMiscDirty && (UU.ANISOTROPIC_LEGACY = this._legacy)) : (UU.ANISOTROPIC = !1, UU.ANISOTROPIC_TEXTURE = !1, UU.ANISOTROPIC_TEXTUREDIRECTUV = 0, UU.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(UU, uU) {
          if (!this._isEnabled) return;
          const FU = this._material.isFrozen;
          UU.useUbo && FU && UU.isSync || (this._texture && wU.e.AnisotropicTextureEnabled && (UU.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, VU.x)(this._texture, UU, "anisotropy")), UU.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), uU.texturesEnabled && this._texture && wU.e.AnisotropicTextureEnabled && UU.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(UU) {
          return this._texture === UU
        }
        getActiveTextures(UU) {
          this._texture && UU.push(this._texture)
        }
        getAnimatables(UU) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture)
        }
        dispose(UU) {
          UU && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(UU, uU, FU) {
          return UU.ANISOTROPIC && uU.addFallback(FU++, "ANISOTROPIC"), FU
        }
        getSamplers(UU) {
          UU.push("anisotropySampler")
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
        parse(UU, uU, FU) {
          super.parse(UU, uU, FU), void 0 === UU.legacy && (this.legacy = !0)
        }
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(dU[Symbol.metadata] ?? null) : void 0;
        aU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], gU = [(0, EU.K)()], pU = [(0, EU.F)()], nU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], NU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], (0, hU.j)(UU, null, aU, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: uU
        }, AU, oU), (0, hU.j)(UU, null, nU, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: UU => "texture" in UU,
            get: UU => UU.texture,
            set: (UU, uU) => {
              UU.texture = uU
            }
          },
          metadata: uU
        }, eU, bU), (0, hU.j)(UU, null, NU, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: UU => "legacy" in UU,
            get: UU => UU.legacy,
            set: (UU, uU) => {
              UU.legacy = uU
            }
          },
          metadata: uU
        }, qU, CU), (0, hU.j)(null, null, gU, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensity" in UU,
            get: UU => UU.intensity,
            set: (UU, uU) => {
              UU.intensity = uU
            }
          },
          metadata: uU
        }, WU, KU), (0, hU.j)(null, null, pU, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: UU => "direction" in UU,
            get: UU => UU.direction,
            set: (UU, uU) => {
              UU.direction = uU
            }
          },
          metadata: uU
        }, xU, LU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU
    })();
    class gu extends MU.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let pu = (() => {
      var UU, uU, FU, tU, aU, gU, pU, nU;
      let NU, dU, AU, oU, WU, KU, xU, LU, eU, bU = XU.e,
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [];
      return UU = class extends bU {
        get isEnabled() {
          return (0, hU.c)(this, uU, "f")
        }
        set isEnabled(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, hU.c)(this, FU, "f")
        }
        set linkSheenWithAlbedo(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get texture() {
          return (0, hU.c)(this, tU, "f")
        }
        set texture(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, hU.c)(this, aU, "f")
        }
        set useRoughnessFromMainTexture(UU) {
          (0, hU.g)(this, aU, UU, "f")
        }
        get roughness() {
          return (0, hU.c)(this, gU, "f")
        }
        set roughness(UU) {
          (0, hU.g)(this, gU, UU, "f")
        }
        get textureRoughness() {
          return (0, hU.c)(this, pU, "f")
        }
        set textureRoughness(UU) {
          (0, hU.g)(this, pU, UU, "f")
        }
        get albedoScaling() {
          return (0, hU.c)(this, nU, "f")
        }
        set albedoScaling(UU) {
          (0, hU.g)(this, nU, UU, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(UU) {
          let NU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(UU, "Sheen", 120, new gu, NU), this._isEnabled = !1, uU.set(this, (0, hU.l)(this, qU, !1)), this._linkSheenWithAlbedo = ((0, hU.l)(this, CU), !1), FU.set(this, (0, hU.l)(this, vU, !1)), this.intensity = ((0, hU.l)(this, iU), (0, hU.l)(this, sU, 1)), this.color = ((0, hU.l)(this, GU), (0, hU.l)(this, PU, OU.c.White())), this._texture = ((0, hU.l)(this, yU), null), tU.set(this, (0, hU.l)(this, cU, null)), this._useRoughnessFromMainTexture = ((0, hU.l)(this, zU), !0), aU.set(this, (0, hU.l)(this, JU, !0)), this._roughness = ((0, hU.l)(this, SU), null), gU.set(this, (0, hU.l)(this, ZU, null)), this._textureRoughness = ((0, hU.l)(this, jU), null), pU.set(this, (0, hU.l)(this, QU, null)), this._albedoScaling = ((0, hU.l)(this, rU), !1), nU.set(this, (0, hU.l)(this, IU, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hU.l)(this, kU), this._internalMarkAllSubMeshesAsTexturesDirty = UU._dirtyCallbacks[1]
        }
        isReadyForSubMesh(UU, uU) {
          if (!this._isEnabled) return !0;
          if (UU._areTexturesDirty && uU.texturesEnabled) {
            if (this._texture && wU.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && wU.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(UU, uU) {
          this._isEnabled ? (UU.SHEEN = !0, UU.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, UU.SHEEN_ROUGHNESS = null !== this._roughness, UU.SHEEN_ALBEDOSCALING = this._albedoScaling, UU.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, UU._areTexturesDirty && uU.texturesEnabled && (this._texture && wU.e.SheenTextureEnabled ? ((0, VU.$)(this._texture, UU, "SHEEN_TEXTURE"), UU.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : UU.SHEEN_TEXTURE = !1, this._textureRoughness && wU.e.SheenTextureEnabled ? (0, VU.$)(this._textureRoughness, UU, "SHEEN_TEXTURE_ROUGHNESS") : UU.SHEEN_TEXTURE_ROUGHNESS = !1)) : (UU.SHEEN = !1, UU.SHEEN_TEXTURE = !1, UU.SHEEN_TEXTURE_ROUGHNESS = !1, UU.SHEEN_LINKWITHALBEDO = !1, UU.SHEEN_ROUGHNESS = !1, UU.SHEEN_ALBEDOSCALING = !1, UU.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, UU.SHEEN_GAMMATEXTURE = !1, UU.SHEEN_TEXTUREDIRECTUV = 0, UU.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(UU, uU, FU, tU) {
          if (!this._isEnabled) return;
          const aU = tU.materialDefines,
            gU = this._material.isFrozen;
          UU.useUbo && gU && UU.isSync || ((this._texture || this._textureRoughness) && wU.e.SheenTextureEnabled && (UU.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, VU.x)(this._texture, UU, "sheen"), this._textureRoughness && !aU.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, VU.x)(this._textureRoughness, UU, "sheenRoughness")), UU.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && UU.updateFloat("vSheenRoughness", this._roughness)), uU.texturesEnabled && (this._texture && wU.e.SheenTextureEnabled && UU.setTexture("sheenSampler", this._texture), this._textureRoughness && !aU.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && wU.e.SheenTextureEnabled && UU.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(UU) {
          return this._texture === UU || this._textureRoughness === UU
        }
        getActiveTextures(UU) {
          this._texture && UU.push(this._texture), this._textureRoughness && UU.push(this._textureRoughness)
        }
        getAnimatables(UU) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && UU.push(this._textureRoughness)
        }
        dispose(UU) {
          UU && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(UU, uU, FU) {
          return UU.SHEEN && uU.addFallback(FU++, "SHEEN"), FU
        }
        getSamplers(UU) {
          UU.push("sheenSampler", "sheenRoughnessSampler")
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
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, aU = new WeakMap, gU = new WeakMap, pU = new WeakMap, nU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(bU[Symbol.metadata] ?? null) : void 0;
        NU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], dU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], AU = [(0, EU.K)()], oU = [(0, EU.m)()], WU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], KU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], xU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], LU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], eU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], (0, hU.j)(UU, null, NU, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: uU
        }, qU, CU), (0, hU.j)(UU, null, dU, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: UU => "linkSheenWithAlbedo" in UU,
            get: UU => UU.linkSheenWithAlbedo,
            set: (UU, uU) => {
              UU.linkSheenWithAlbedo = uU
            }
          },
          metadata: uU
        }, vU, iU), (0, hU.j)(UU, null, WU, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: UU => "texture" in UU,
            get: UU => UU.texture,
            set: (UU, uU) => {
              UU.texture = uU
            }
          },
          metadata: uU
        }, cU, zU), (0, hU.j)(UU, null, KU, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRoughnessFromMainTexture" in UU,
            get: UU => UU.useRoughnessFromMainTexture,
            set: (UU, uU) => {
              UU.useRoughnessFromMainTexture = uU
            }
          },
          metadata: uU
        }, JU, SU), (0, hU.j)(UU, null, xU, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "roughness" in UU,
            get: UU => UU.roughness,
            set: (UU, uU) => {
              UU.roughness = uU
            }
          },
          metadata: uU
        }, ZU, jU), (0, hU.j)(UU, null, LU, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "textureRoughness" in UU,
            get: UU => UU.textureRoughness,
            set: (UU, uU) => {
              UU.textureRoughness = uU
            }
          },
          metadata: uU
        }, QU, rU), (0, hU.j)(UU, null, eU, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: UU => "albedoScaling" in UU,
            get: UU => UU.albedoScaling,
            set: (UU, uU) => {
              UU.albedoScaling = uU
            }
          },
          metadata: uU
        }, IU, kU), (0, hU.j)(null, null, AU, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensity" in UU,
            get: UU => UU.intensity,
            set: (UU, uU) => {
              UU.intensity = uU
            }
          },
          metadata: uU
        }, sU, GU), (0, hU.j)(null, null, oU, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: UU => "color" in UU,
            get: UU => UU.color,
            set: (UU, uU) => {
              UU.color = uU
            }
          },
          metadata: uU
        }, PU, yU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU
    })();
    class nu extends MU.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let Nu = (() => {
      var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU;
      let bU, qU, CU, vU, iU, sU, GU, PU, yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU, BU, MU, RU, fU, lU, TU, HU, mU, YU, DU, Uu, uu, Fu = XU.e,
        tu = [],
        au = [],
        gu = [],
        pu = [],
        Nu = [],
        du = [],
        Au = [],
        ou = [],
        Wu = [],
        Ku = [],
        xu = [],
        Lu = [],
        eu = [],
        bu = [],
        qu = [],
        Cu = [],
        vu = [],
        iu = [],
        su = [],
        Gu = [],
        Pu = [],
        hu = [],
        Eu = [],
        yu = [],
        cu = [],
        zu = [],
        Ju = [],
        Su = [],
        Zu = [],
        ju = [],
        Qu = [],
        ru = [],
        Iu = [],
        ku = [],
        Bu = [],
        Mu = [],
        Xu = [],
        Ru = [],
        fu = [],
        lu = [],
        Ou = [],
        Tu = [],
        Hu = [],
        mu = [],
        wu = [],
        Yu = [],
        Vu = [],
        Du = [],
        UF = [],
        uF = [],
        FF = [],
        tF = [],
        aF = [],
        gF = [],
        pF = [],
        nF = [],
        NF = [],
        dF = [],
        AF = [],
        oF = [];
      return UU = class extends Fu {
        get isRefractionEnabled() {
          return (0, hU.c)(this, uU, "f")
        }
        set isRefractionEnabled(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get isTranslucencyEnabled() {
          return (0, hU.c)(this, FU, "f")
        }
        set isTranslucencyEnabled(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get isDispersionEnabled() {
          return (0, hU.c)(this, tU, "f")
        }
        set isDispersionEnabled(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        get isScatteringEnabled() {
          return (0, hU.c)(this, aU, "f")
        }
        set isScatteringEnabled(UU) {
          (0, hU.g)(this, aU, UU, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(UU) {
          this._scene.enableSubSurfaceForPrePass() && UU && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(UU))
        }
        get useAlbedoToTintRefraction() {
          return (0, hU.c)(this, gU, "f")
        }
        set useAlbedoToTintRefraction(UU) {
          (0, hU.g)(this, gU, UU, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, hU.c)(this, pU, "f")
        }
        set useAlbedoToTintTranslucency(UU) {
          (0, hU.g)(this, pU, UU, "f")
        }
        get thicknessTexture() {
          return (0, hU.c)(this, nU, "f")
        }
        set thicknessTexture(UU) {
          (0, hU.g)(this, nU, UU, "f")
        }
        get refractionTexture() {
          return (0, hU.c)(this, NU, "f")
        }
        set refractionTexture(UU) {
          (0, hU.g)(this, NU, UU, "f")
        }
        get indexOfRefraction() {
          return (0, hU.c)(this, dU, "f")
        }
        set indexOfRefraction(UU) {
          (0, hU.g)(this, dU, UU, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(UU) {
          const uU = UU >= 1 ? UU : -1;
          this._volumeIndexOfRefraction !== uU && (this._volumeIndexOfRefraction = uU, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, hU.c)(this, AU, "f")
        }
        set invertRefractionY(UU) {
          (0, hU.g)(this, AU, UU, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, hU.c)(this, oU, "f")
        }
        set linkRefractionWithTransparency(UU) {
          (0, hU.g)(this, oU, UU, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, hU.c)(this, WU, "f")
        }
        set useMaskFromThicknessTexture(UU) {
          (0, hU.g)(this, WU, UU, "f")
        }
        get refractionIntensityTexture() {
          return (0, hU.c)(this, KU, "f")
        }
        set refractionIntensityTexture(UU) {
          (0, hU.g)(this, KU, UU, "f")
        }
        get translucencyIntensityTexture() {
          return (0, hU.c)(this, xU, "f")
        }
        set translucencyIntensityTexture(UU) {
          (0, hU.g)(this, xU, UU, "f")
        }
        get translucencyColorTexture() {
          return (0, hU.c)(this, LU, "f")
        }
        set translucencyColorTexture(UU) {
          (0, hU.g)(this, LU, UU, "f")
        }
        get useGltfStyleTextures() {
          return (0, hU.c)(this, eU, "f")
        }
        set useGltfStyleTextures(UU) {
          (0, hU.g)(this, eU, UU, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(UU) {
          this.legacyTranslucency = UU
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
        constructor(bU) {
          let qU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bU, "PBRSubSurface", 130, new nu, qU), this._isRefractionEnabled = !1, uU.set(this, (0, hU.l)(this, tu, !1)), this._isTranslucencyEnabled = ((0, hU.l)(this, au), !1), FU.set(this, (0, hU.l)(this, gu, !1)), this._isDispersionEnabled = ((0, hU.l)(this, pu), !1), tU.set(this, (0, hU.l)(this, Nu, !1)), this._isScatteringEnabled = ((0, hU.l)(this, du), !1), aU.set(this, (0, hU.l)(this, Au, !1)), this._scatteringDiffusionProfileIndex = ((0, hU.l)(this, ou), (0, hU.l)(this, Wu, 0)), this.refractionIntensity = ((0, hU.l)(this, Ku), (0, hU.l)(this, xu, 1)), this.translucencyIntensity = ((0, hU.l)(this, Lu), (0, hU.l)(this, eu, 1)), this._useAlbedoToTintRefraction = ((0, hU.l)(this, bu), !1), gU.set(this, (0, hU.l)(this, qu, !1)), this._useAlbedoToTintTranslucency = ((0, hU.l)(this, Cu), !1), pU.set(this, (0, hU.l)(this, vu, !1)), this._thicknessTexture = ((0, hU.l)(this, iu), null), nU.set(this, (0, hU.l)(this, su, null)), this._refractionTexture = ((0, hU.l)(this, Gu), null), NU.set(this, (0, hU.l)(this, Pu, null)), this._indexOfRefraction = ((0, hU.l)(this, hu), 1.5), dU.set(this, (0, hU.l)(this, Eu, 1.5)), this._volumeIndexOfRefraction = ((0, hU.l)(this, yu), (0, hU.l)(this, cu, -1)), this._invertRefractionY = ((0, hU.l)(this, zu), !1), AU.set(this, (0, hU.l)(this, Ju, !1)), this._linkRefractionWithTransparency = ((0, hU.l)(this, Su), !1), oU.set(this, (0, hU.l)(this, Zu, !1)), this.minimumThickness = ((0, hU.l)(this, ju), (0, hU.l)(this, Qu, 0)), this.maximumThickness = ((0, hU.l)(this, ru), (0, hU.l)(this, Iu, 1)), this.useThicknessAsDepth = ((0, hU.l)(this, ku), (0, hU.l)(this, Bu, !1)), this.tintColor = ((0, hU.l)(this, Mu), (0, hU.l)(this, Xu, OU.c.White())), this.tintColorAtDistance = ((0, hU.l)(this, Ru), (0, hU.l)(this, fu, 1)), this.dispersion = ((0, hU.l)(this, lu), (0, hU.l)(this, Ou, 0)), this.diffusionDistance = ((0, hU.l)(this, Tu), (0, hU.l)(this, Hu, OU.c.White())), this._useMaskFromThicknessTexture = ((0, hU.l)(this, mu), !1), WU.set(this, (0, hU.l)(this, wu, !1)), this._refractionIntensityTexture = ((0, hU.l)(this, Yu), null), KU.set(this, (0, hU.l)(this, Vu, null)), this._translucencyIntensityTexture = ((0, hU.l)(this, Du), null), xU.set(this, (0, hU.l)(this, UF, null)), this.translucencyColor = ((0, hU.l)(this, uF), (0, hU.l)(this, FF, null)), this._translucencyColorTexture = ((0, hU.l)(this, tF), null), LU.set(this, (0, hU.l)(this, aF, null)), this._useGltfStyleTextures = ((0, hU.l)(this, gF), !0), eU.set(this, (0, hU.l)(this, pF, !0)), this.applyAlbedoAfterSubSurface = ((0, hU.l)(this, nF), (0, hU.l)(this, NF, UU.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, hU.l)(this, dF), (0, hU.l)(this, AF, UU.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, hU.l)(this, oF), this._scene = bU.vY(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = bU._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = bU._dirtyCallbacks[32]
        }
        isReadyForSubMesh(UU, uU) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (UU._areTexturesDirty && uU.texturesEnabled) {
            if (this._thicknessTexture && wU.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && wU.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && wU.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && wU.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const UU = this._getRefractionTexture(uU);
            if (UU && wU.e.RefractionTextureEnabled && !UU.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(UU, uU) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return UU.SUBSURFACE = !1, UU.SS_DISPERSION = !1, UU.SS_TRANSLUCENCY = !1, UU.SS_SCATTERING = !1, UU.SS_REFRACTION = !1, UU.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, UU.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, UU.SS_THICKNESSANDMASK_TEXTURE = !1, UU.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, UU.SS_HAS_THICKNESS = !1, UU.SS_REFRACTIONINTENSITY_TEXTURE = !1, UU.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, UU.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, UU.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, UU.SS_REFRACTIONMAP_3D = !1, UU.SS_REFRACTIONMAP_OPPOSITEZ = !1, UU.SS_LODINREFRACTIONALPHA = !1, UU.SS_GAMMAREFRACTION = !1, UU.SS_RGBDREFRACTION = !1, UU.SS_LINEARSPECULARREFRACTION = !1, UU.SS_LINKREFRACTIONTOTRANSPARENCY = !1, UU.SS_ALBEDOFORREFRACTIONTINT = !1, UU.SS_ALBEDOFORTRANSLUCENCYTINT = !1, UU.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, UU.SS_USE_THICKNESS_AS_DEPTH = !1, UU.SS_USE_GLTF_TEXTURES = !1, UU.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, UU.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, UU.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(UU.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (UU._areTexturesDirty) {
            if (UU.SUBSURFACE = !0, UU.SS_DISPERSION = this._isDispersionEnabled, UU.SS_TRANSLUCENCY = this._isTranslucencyEnabled, UU.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, UU.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, UU.SS_SCATTERING = this._isScatteringEnabled, UU.SS_THICKNESSANDMASK_TEXTURE = !1, UU.SS_REFRACTIONINTENSITY_TEXTURE = !1, UU.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, UU.SS_HAS_THICKNESS = !1, UU.SS_USE_GLTF_TEXTURES = !1, UU.SS_REFRACTION = !1, UU.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, UU.SS_REFRACTIONMAP_3D = !1, UU.SS_GAMMAREFRACTION = !1, UU.SS_RGBDREFRACTION = !1, UU.SS_LINEARSPECULARREFRACTION = !1, UU.SS_REFRACTIONMAP_OPPOSITEZ = !1, UU.SS_LODINREFRACTIONALPHA = !1, UU.SS_LINKREFRACTIONTOTRANSPARENCY = !1, UU.SS_ALBEDOFORREFRACTIONTINT = !1, UU.SS_ALBEDOFORTRANSLUCENCYTINT = !1, UU.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, UU.SS_USE_THICKNESS_AS_DEPTH = !1, UU.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, UU.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, UU._areTexturesDirty && uU.texturesEnabled && (this._thicknessTexture && wU.e.ThicknessTextureEnabled && (0, VU.$)(this._thicknessTexture, UU, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && wU.e.RefractionIntensityTextureEnabled && (0, VU.$)(this._refractionIntensityTexture, UU, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && wU.e.TranslucencyIntensityTextureEnabled && (0, VU.$)(this._translucencyIntensityTexture, UU, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && wU.e.TranslucencyColorTextureEnabled && ((0, VU.$)(this._translucencyColorTexture, UU, "SS_TRANSLUCENCYCOLOR_TEXTURE"), UU.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), UU.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, UU.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, UU.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, UU.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && uU.texturesEnabled) {
              const FU = this._getRefractionTexture(uU);
              FU && wU.e.RefractionTextureEnabled && (UU.SS_REFRACTION = !0, UU.SS_REFRACTIONMAP_3D = FU.isCube, UU.SS_GAMMAREFRACTION = FU.gammaSpace, UU.SS_RGBDREFRACTION = FU.isRGBD, UU.SS_LINEARSPECULARREFRACTION = FU.linearSpecularLOD, UU.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && FU.isCube ? !FU.invertZ : FU.invertZ, UU.SS_LODINREFRACTIONALPHA = FU.lodLevelInAlpha, UU.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, UU.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, UU.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = FU.isCube && FU.boundingBoxSize, UU.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (UU.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(UU, uU, FU, tU) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) UU.updateFloat2("vThicknessParam", 0, 0);
            else {
              tU.getRenderingMesh().getWorldMatrix().decompose(kU.m.tL[0]);
              const uU = Math.max(Math.abs(kU.m.tL[0].x), Math.abs(kU.m.tL[0].y), Math.abs(kU.m.tL[0].z));
              UU.updateFloat2("vThicknessParam", this.minimumThickness * uU, (this.maximumThickness - this.minimumThickness) * uU)
            }
        }
        bindForSubMesh(UU, uU, FU, tU) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const aU = tU.materialDefines,
            gU = this._material.isFrozen,
            pU = this._material.realTimeFiltering,
            nU = aU.LODBASEDMICROSFURACE,
            NU = this._getRefractionTexture(uU);
          if (!UU.useUbo || !gU || !UU.isSync) {
            if (this._thicknessTexture && wU.e.ThicknessTextureEnabled && (UU.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, VU.x)(this._thicknessTexture, UU, "thickness")), this._refractionIntensityTexture && wU.e.RefractionIntensityTextureEnabled && aU.SS_REFRACTIONINTENSITY_TEXTURE && (UU.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, VU.x)(this._refractionIntensityTexture, UU, "refractionIntensity")), this._translucencyColorTexture && wU.e.TranslucencyColorTextureEnabled && aU.SS_TRANSLUCENCYCOLOR_TEXTURE && (UU.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, VU.x)(this._translucencyColorTexture, UU, "translucencyColor")), this._translucencyIntensityTexture && wU.e.TranslucencyIntensityTextureEnabled && aU.SS_TRANSLUCENCYINTENSITY_TEXTURE && (UU.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, VU.x)(this._translucencyIntensityTexture, UU, "translucencyIntensity")), NU && wU.e.RefractionTextureEnabled) {
              UU.cFU("refractionMatrix", NU.getRefractionTextureMatrix());
              let uU = 1;
              NU.isCube || NU.depth && (uU = NU.depth);
              const FU = NU.getSize().width,
                tU = this.volumeIndexOfRefraction;
              if (UU.updateFloat4("vRefractionInfos", NU.level, 1 / tU, uU, this._invertRefractionY ? -1 : 1), UU.updateFloat4("vRefractionMicrosurfaceInfos", FU, NU.lodGenerationScale, NU.lodGenerationOffset, 1 / this.indexOfRefraction), pU && UU.updateFloat2("vRefractionFilteringInfo", FU, Math.log2(FU)), NU.boundingBoxSize) {
                const uU = NU;
                UU.updateVector3("vRefractionPosition", uU.boundingBoxPosition), UU.updateVector3("vRefractionSize", uU.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && UU.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), UU.updateColor3("vDiffusionDistance", this.diffusionDistance), UU.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), UU.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), UU.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), UU.updateFloat("dispersion", this.dispersion)
          }
          uU.texturesEnabled && (this._thicknessTexture && wU.e.ThicknessTextureEnabled && UU.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && wU.e.RefractionIntensityTextureEnabled && aU.SS_REFRACTIONINTENSITY_TEXTURE && UU.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && wU.e.TranslucencyIntensityTextureEnabled && aU.SS_TRANSLUCENCYINTENSITY_TEXTURE && UU.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && wU.e.TranslucencyColorTextureEnabled && aU.SS_TRANSLUCENCYCOLOR_TEXTURE && UU.setTexture("translucencyColorSampler", this._translucencyColorTexture), NU && wU.e.RefractionTextureEnabled && (nU ? UU.setTexture("refractionSampler", NU) : (UU.setTexture("refractionSampler", NU._lodTextureMid || NU), UU.setTexture("refractionSamplerLow", NU._lodTextureLow || NU), UU.setTexture("refractionSamplerHigh", NU._lodTextureHigh || NU))))
        }
        _getRefractionTexture(UU) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? UU.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(UU) {
          wU.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && UU.push(this._refractionTexture)
        }
        hasTexture(UU) {
          return this._thicknessTexture === UU || (this._refractionTexture === UU || (this._refractionIntensityTexture === UU || (this._translucencyIntensityTexture === UU || this._translucencyColorTexture === UU)))
        }
        hasRenderTargetTextures() {
          return !!(wU.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(UU) {
          this._thicknessTexture && UU.push(this._thicknessTexture), this._refractionTexture && UU.push(this._refractionTexture), this._refractionIntensityTexture && UU.push(this._refractionIntensityTexture), this._translucencyColorTexture && UU.push(this._translucencyColorTexture), this._translucencyIntensityTexture && UU.push(this._translucencyIntensityTexture)
        }
        getAnimatables(UU) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && UU.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && UU.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && UU.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && UU.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && UU.push(this._translucencyIntensityTexture)
        }
        dispose(UU) {
          UU && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(UU, uU, FU) {
          return UU.SS_SCATTERING && uU.addFallback(FU++, "SS_SCATTERING"), UU.SS_TRANSLUCENCY && uU.addFallback(FU++, "SS_TRANSLUCENCY"), FU
        }
        getSamplers(UU) {
          UU.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, aU = new WeakMap, gU = new WeakMap, pU = new WeakMap, nU = new WeakMap, NU = new WeakMap, dU = new WeakMap, AU = new WeakMap, oU = new WeakMap, WU = new WeakMap, KU = new WeakMap, xU = new WeakMap, LU = new WeakMap, eU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fu[Symbol.metadata] ?? null) : void 0;
        bU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], qU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], CU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], vU = [(0, EU.K)(), (0, EU.e)("_markScenePrePassDirty")], iU = [(0, EU.K)()], sU = [(0, EU.K)()], GU = [(0, EU.K)()], PU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], yU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], cU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], zU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], JU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], SU = [(0, EU.K)()], ZU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], jU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], QU = [(0, EU.K)()], rU = [(0, EU.K)()], IU = [(0, EU.K)()], BU = [(0, EU.m)()], MU = [(0, EU.K)()], RU = [(0, EU.K)()], fU = [(0, EU.m)()], lU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], TU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], HU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], mU = [(0, EU.m)()], YU = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], DU = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Uu = [(0, EU.K)()], uu = [(0, EU.K)()], (0, hU.j)(UU, null, bU, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isRefractionEnabled" in UU,
            get: UU => UU.isRefractionEnabled,
            set: (UU, uU) => {
              UU.isRefractionEnabled = uU
            }
          },
          metadata: uU
        }, tu, au), (0, hU.j)(UU, null, qU, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isTranslucencyEnabled" in UU,
            get: UU => UU.isTranslucencyEnabled,
            set: (UU, uU) => {
              UU.isTranslucencyEnabled = uU
            }
          },
          metadata: uU
        }, gu, pu), (0, hU.j)(UU, null, CU, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isDispersionEnabled" in UU,
            get: UU => UU.isDispersionEnabled,
            set: (UU, uU) => {
              UU.isDispersionEnabled = uU
            }
          },
          metadata: uU
        }, Nu, du), (0, hU.j)(UU, null, vU, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isScatteringEnabled" in UU,
            get: UU => UU.isScatteringEnabled,
            set: (UU, uU) => {
              UU.isScatteringEnabled = uU
            }
          },
          metadata: uU
        }, Au, ou), (0, hU.j)(UU, null, PU, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAlbedoToTintRefraction" in UU,
            get: UU => UU.useAlbedoToTintRefraction,
            set: (UU, uU) => {
              UU.useAlbedoToTintRefraction = uU
            }
          },
          metadata: uU
        }, qu, Cu), (0, hU.j)(UU, null, yU, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAlbedoToTintTranslucency" in UU,
            get: UU => UU.useAlbedoToTintTranslucency,
            set: (UU, uU) => {
              UU.useAlbedoToTintTranslucency = uU
            }
          },
          metadata: uU
        }, vu, iu), (0, hU.j)(UU, null, cU, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "thicknessTexture" in UU,
            get: UU => UU.thicknessTexture,
            set: (UU, uU) => {
              UU.thicknessTexture = uU
            }
          },
          metadata: uU
        }, su, Gu), (0, hU.j)(UU, null, zU, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "refractionTexture" in UU,
            get: UU => UU.refractionTexture,
            set: (UU, uU) => {
              UU.refractionTexture = uU
            }
          },
          metadata: uU
        }, Pu, hu), (0, hU.j)(UU, null, JU, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: UU => "indexOfRefraction" in UU,
            get: UU => UU.indexOfRefraction,
            set: (UU, uU) => {
              UU.indexOfRefraction = uU
            }
          },
          metadata: uU
        }, Eu, yu), (0, hU.j)(UU, null, ZU, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: UU => "invertRefractionY" in UU,
            get: UU => UU.invertRefractionY,
            set: (UU, uU) => {
              UU.invertRefractionY = uU
            }
          },
          metadata: uU
        }, Ju, Su), (0, hU.j)(UU, null, jU, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: UU => "linkRefractionWithTransparency" in UU,
            get: UU => UU.linkRefractionWithTransparency,
            set: (UU, uU) => {
              UU.linkRefractionWithTransparency = uU
            }
          },
          metadata: uU
        }, Zu, ju), (0, hU.j)(UU, null, lU, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "useMaskFromThicknessTexture" in UU,
            get: UU => UU.useMaskFromThicknessTexture,
            set: (UU, uU) => {
              UU.useMaskFromThicknessTexture = uU
            }
          },
          metadata: uU
        }, wu, Yu), (0, hU.j)(UU, null, TU, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "refractionIntensityTexture" in UU,
            get: UU => UU.refractionIntensityTexture,
            set: (UU, uU) => {
              UU.refractionIntensityTexture = uU
            }
          },
          metadata: uU
        }, Vu, Du), (0, hU.j)(UU, null, HU, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "translucencyIntensityTexture" in UU,
            get: UU => UU.translucencyIntensityTexture,
            set: (UU, uU) => {
              UU.translucencyIntensityTexture = uU
            }
          },
          metadata: uU
        }, UF, uF), (0, hU.j)(UU, null, YU, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "translucencyColorTexture" in UU,
            get: UU => UU.translucencyColorTexture,
            set: (UU, uU) => {
              UU.translucencyColorTexture = uU
            }
          },
          metadata: uU
        }, aF, gF), (0, hU.j)(UU, null, DU, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: UU => "useGltfStyleTextures" in UU,
            get: UU => UU.useGltfStyleTextures,
            set: (UU, uU) => {
              UU.useGltfStyleTextures = uU
            }
          },
          metadata: uU
        }, pF, nF), (0, hU.j)(null, null, iU, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: UU => "_scatteringDiffusionProfileIndex" in UU,
            get: UU => UU._scatteringDiffusionProfileIndex,
            set: (UU, uU) => {
              UU._scatteringDiffusionProfileIndex = uU
            }
          },
          metadata: uU
        }, Wu, Ku), (0, hU.j)(null, null, sU, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "refractionIntensity" in UU,
            get: UU => UU.refractionIntensity,
            set: (UU, uU) => {
              UU.refractionIntensity = uU
            }
          },
          metadata: uU
        }, xu, Lu), (0, hU.j)(null, null, GU, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "translucencyIntensity" in UU,
            get: UU => UU.translucencyIntensity,
            set: (UU, uU) => {
              UU.translucencyIntensity = uU
            }
          },
          metadata: uU
        }, eu, bu), (0, hU.j)(null, null, SU, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: UU => "_volumeIndexOfRefraction" in UU,
            get: UU => UU._volumeIndexOfRefraction,
            set: (UU, uU) => {
              UU._volumeIndexOfRefraction = uU
            }
          },
          metadata: uU
        }, cu, zu), (0, hU.j)(null, null, QU, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: UU => "minimumThickness" in UU,
            get: UU => UU.minimumThickness,
            set: (UU, uU) => {
              UU.minimumThickness = uU
            }
          },
          metadata: uU
        }, Qu, ru), (0, hU.j)(null, null, rU, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: UU => "maximumThickness" in UU,
            get: UU => UU.maximumThickness,
            set: (UU, uU) => {
              UU.maximumThickness = uU
            }
          },
          metadata: uU
        }, Iu, ku), (0, hU.j)(null, null, IU, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: UU => "useThicknessAsDepth" in UU,
            get: UU => UU.useThicknessAsDepth,
            set: (UU, uU) => {
              UU.useThicknessAsDepth = uU
            }
          },
          metadata: uU
        }, Bu, Mu), (0, hU.j)(null, null, BU, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintColor" in UU,
            get: UU => UU.tintColor,
            set: (UU, uU) => {
              UU.tintColor = uU
            }
          },
          metadata: uU
        }, Xu, Ru), (0, hU.j)(null, null, MU, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: UU => "tintColorAtDistance" in UU,
            get: UU => UU.tintColorAtDistance,
            set: (UU, uU) => {
              UU.tintColorAtDistance = uU
            }
          },
          metadata: uU
        }, fu, lu), (0, hU.j)(null, null, RU, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: UU => "dispersion" in UU,
            get: UU => UU.dispersion,
            set: (UU, uU) => {
              UU.dispersion = uU
            }
          },
          metadata: uU
        }, Ou, Tu), (0, hU.j)(null, null, fU, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: UU => "diffusionDistance" in UU,
            get: UU => UU.diffusionDistance,
            set: (UU, uU) => {
              UU.diffusionDistance = uU
            }
          },
          metadata: uU
        }, Hu, mu), (0, hU.j)(null, null, mU, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "translucencyColor" in UU,
            get: UU => UU.translucencyColor,
            set: (UU, uU) => {
              UU.translucencyColor = uU
            }
          },
          metadata: uU
        }, FF, tF), (0, hU.j)(null, null, Uu, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: UU => "applyAlbedoAfterSubSurface" in UU,
            get: UU => UU.applyAlbedoAfterSubSurface,
            set: (UU, uU) => {
              UU.applyAlbedoAfterSubSurface = uU
            }
          },
          metadata: uU
        }, NF, dF), (0, hU.j)(null, null, uu, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: UU => "legacyTranslucency" in UU,
            get: UU => UU.legacyTranslucency,
            set: (UU, uU) => {
              UU.legacyTranslucency = uU
            }
          },
          metadata: uU
        }, AF, oF), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, UU.DEFAULT_LEGACY_TRANSLUCENCY = !1, UU
    })();
    var du = FU(44124),
      Au = FU(44102),
      ou = FU(44137),
      Wu = FU(44141),
      Ku = FU(44148),
      xu = FU(44155),
      Lu = FU(44162),
      eu = FU(44170),
      bu = FU(43658);
    const qu = {
      effect: null,
      subMesh: null
    };
    class Cu extends((0, Lu.c)((0, xu.b)(MU.b))) {}
    class vu extends((0, TU.g)(Cu)) {
      constructor(UU) {
        super(UU), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class iu extends((0, eu.d)(mU.e)) {}
    let su = (() => {
      var UU, uU;
      let tU, aU = iu,
        pU = [],
        nU = [];
      return UU = class extends aU {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(UU) {
          this._realTimeFiltering = UU, this.SaU(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(UU) {
          this._realTimeFilteringQuality = UU, this.SaU(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, hU.c)(this, uU, "f")
        }
        set debugMode(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        constructor(FU, tU) {
          super(FU, tU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || UU.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new kU.s(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = UU.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = OU.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new OU.c(0, 0, 0), this._albedoColor = new OU.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new OU.c(1, 1, 1), this._reflectionColor = new OU.c(1, 1, 1), this._emissiveColor = new OU.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = UU.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new cU.g(16), this._globalAmbientColor = new OU.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, uU.set(this, (0, hU.l)(this, pU, 0)), this.debugLimit = ((0, hU.l)(this, nU), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new fU(this), this.clearCoat = new Uu(this), this.iridescence = new Fu(this), this.anisotropy = new au(this), this.sheen = new pu(this), this.subSurface = new Nu(this), this.detailMap = new du.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), wU.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = jU(this.vY()), this.prePassConfiguration = new lU.d
        }
        get hasRenderTargetTextures() {
          return !!(wU.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === UU.PBRMATERIAL_OPAQUE || this._transparencyMode === UU.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === UU.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== UU.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(UU, uU, FU) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const tU = uU._drawWrapper;
          if (tU.effect && this.isFrozen && tU._wasPreviouslyReady && tU._wasPreviouslyUsingInstances === FU) return !0;
          uU.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), uU.materialDefines = new vu(this._eventInfo.defineNames));
          const aU = uU.materialDefines;
          if (this._isReadyForSubMesh(uU)) return !0;
          const gU = this.vY(),
            pU = gU.uL();
          if (aU._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, gU.texturesEnabled)) {
            if (this._albedoTexture && wU.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && wU.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && wU.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && wU.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && wU.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const UU = this._getReflectionTexture();
            if (UU && wU.e.ReflectionTextureEnabled) {
              if (!UU.isReadyOrNotBlocking()) return !1;
              if (UU.irradianceTexture) {
                if (!UU.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!UU.sphericalPolynomial && UU.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && wU.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && wU.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (wU.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (pU.getCaps().standardDerivatives && this._bumpTexture && wU.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && wU.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = aU, this._eventInfo.subMesh = uU, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (aU._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (aU.AREALIGHTUSED || aU.CLUSTLIGHT_BATCH)
            for (let oU = 0; oU < UU.lightSources.length; oU++)
              if (!UU.lightSources[oU]._isReady()) return !1;
          if (pU.getCaps().standardDerivatives || UU.isVerticesDataPresent(BU.n.NormalKind) || (UU.createNormals(!0), yU.c.Warn("PBRMaterial: Normals have been created for the mesh: " + UU.name)), !(0, VU.c)(gU, UU, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const nU = uU.effect,
            NU = aU._areLightsDisposed,
            dU = this._prepareEffect(UU, uU.getRenderingMesh(), aU, this.onCompiled, this.onError, FU, null);
          let AU = !1;
          if (dU)
            if (this._onEffectCreatedObservable && (qu.effect = dU, qu.subMesh = uU, this._onEffectCreatedObservable.notifyObservers(qu)), this.allowShaderHotSwapping && nU && !dU.isReady()) {
              if (aU.markAsUnprocessed(), AU = this.isFrozen, NU) return aU._areLightsDisposed = !0, !1
            } else gU.resetCachedMaterial(), uU.setEffect(dU, aU, this._materialContext);
          return !(!uU.effect || !uU.effect.isReady()) && (aU._renderId = gU.getRenderId(), tU._wasPreviouslyReady = !AU, tU._wasPreviouslyUsingInstances = !!FU, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(uU, FU, tU) {
          let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(uU, FU, tU, pU, nU), !tU.isDirty) return null;
          tU.markAsProcessed();
          const NU = this.vY().uL(),
            dU = new YU.e;
          let AU = 0;
          tU.USESPHERICALINVERTEX && dU.addFallback(AU++, "USESPHERICALINVERTEX"), tU.FOG && dU.addFallback(AU, "FOG"), tU.SPECULARAA && dU.addFallback(AU, "SPECULARAA"), tU.POINTSIZE && dU.addFallback(AU, "POINTSIZE"), tU.LOGARITHMICDEPTH && dU.addFallback(AU, "LOGARITHMICDEPTH"), tU.PARALLAX && dU.addFallback(AU, "PARALLAX"), tU.PARALLAX_RHS && dU.addFallback(AU, "PARALLAX_RHS"), tU.PARALLAXOCCLUSION && dU.addFallback(AU++, "PARALLAXOCCLUSION"), tU.ENVIRONMENTBRDF && dU.addFallback(AU++, "ENVIRONMENTBRDF"), tU.TANGENT && dU.addFallback(AU++, "TANGENT"), tU.BUMP && dU.addFallback(AU++, "BUMP"), AU = (0, VU.y)(tU, dU, this._maxSimultaneousLights, AU), tU.SPECULARTERM && dU.addFallback(AU++, "SPECULARTERM"), tU.USESPHERICALFROMREFLECTIONMAP && dU.addFallback(AU++, "USESPHERICALFROMREFLECTIONMAP"), tU.USEIRRADIANCEMAP && dU.addFallback(AU++, "USEIRRADIANCEMAP"), tU.LIGHTMAP && dU.addFallback(AU++, "LIGHTMAP"), tU.NORMAL && dU.addFallback(AU++, "NORMAL"), tU.AMBIENT && dU.addFallback(AU++, "AMBIENT"), tU.EMISSIVE && dU.addFallback(AU++, "EMISSIVE"), tU.VERTEXCOLOR && dU.addFallback(AU++, "VERTEXCOLOR"), tU.MORPHTARGETS && dU.addFallback(AU++, "MORPHTARGETS"), tU.MULTIVIEW && dU.addFallback(0, "MULTIVIEW");
          const oU = [BU.n.PositionKind];
          tU.NORMAL && oU.push(BU.n.NormalKind), tU.TANGENT && oU.push(BU.n.TangentKind);
          for (let UU = 1; UU <= 6; ++UU) tU["UV" + UU] && oU.push(`uv${1===UU?"":UU}`);
          tU.VERTEXCOLOR && oU.push(BU.n.ColorKind), (0, VU.F)(oU, uU, tU, dU), (0, VU.J)(oU, tU), (0, VU.K)(oU, uU, tU), (0, VU.C)(oU, uU, tU);
          let WU = "pbr";
          const KU = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            xU = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, VU.tb)(KU, xU, !0);
          const LU = ["Material", "Scene", "Mesh"],
            eU = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: tU.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = dU, this._eventInfo.fallbackRank = AU, this._eventInfo.defines = tU, this._eventInfo.uniforms = KU, this._eventInfo.attributes = oU, this._eventInfo.samplers = xU, this._eventInfo.uniformBuffersNames = LU, this._eventInfo.customCode = void 0, this._eventInfo.mesh = uU, this._eventInfo.indexParameters = eU, this._callbackPluginEventGeneric(128, this._eventInfo), Ku.d.AddUniformsAndSamplers(KU, xU), lU.d.AddUniforms(KU), lU.d.AddSamplers(xU), (0, Au.e)(KU), this._useVertexPulling) {
            const UU = FU?.geometry;
            UU && (this._vertexPullingMetadata = (0, ou.e)(UU), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((UU, uU) => {
              KU.push(`vp_${uU}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          HU.e && (HU.e.PrepareUniforms(KU, tU), HU.e.PrepareSamplers(xU, tU)), (0, VU.vb)({
            uniformsNames: KU,
            uniformBuffersNames: LU,
            samplers: xU,
            defines: tU,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const bU = {};
          this.customShaderNameResolve && (WU = this.customShaderNameResolve(WU, KU, LU, xU, tU, oU, bU));
          const qU = tU.toString(),
            CU = NU.createEffect(WU, {
              attributes: oU,
              uniformsNames: KU,
              uniformBuffersNames: LU,
              samplers: xU,
              defines: qU,
              fallbacks: dU,
              onCompiled: aU,
              onError: gU,
              indexParameters: eU,
              processFinalCode: bU.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: tU.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: UU._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, NU);
          return this._eventInfo.customCode = void 0, CU
        }
        _prepareDefines(uU, FU, tU) {
          let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const pU = FU.hasThinInstances,
            nU = this.vY(),
            NU = nU.uL();
          (0, VU.Y)(nU, uU, tU, !0, this._maxSimultaneousLights, this._disableLighting), tU._needNormals = !0, (0, VU.gb)(nU, tU);
          const dU = this.needAlphaBlendingForMesh(uU) && this.vY().useOrderIndependentTransparency;
          if ((0, VU.nb)(nU, tU, this.canRenderToMRT && !dU), (0, VU.jb)(nU, tU, dU), Ku.d.PrepareDefines(NU.currentRenderPassId, uU, tU), tU.METALLICWORKFLOW = this.isMetallicWorkflow(), tU._areTexturesDirty) {
            tU._needUVs = !1;
            for (let UU = 1; UU <= 6; ++UU) tU["MAINUV" + UU] = !1;
            if (nU.texturesEnabled) {
              tU.ALBEDODIRECTUV = 0, tU.BASE_WEIGHTDIRECTUV = 0, tU.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, tU.AMBIENTDIRECTUV = 0, tU.OPACITYDIRECTUV = 0, tU.EMISSIVEDIRECTUV = 0, tU.REFLECTIVITYDIRECTUV = 0, tU.MICROSURFACEMAPDIRECTUV = 0, tU.METALLIC_REFLECTANCEDIRECTUV = 0, tU.REFLECTANCEDIRECTUV = 0, tU.BUMPDIRECTUV = 0, tU.LIGHTMAPDIRECTUV = 0, NU.getCaps().textureLOD && (tU.LODBASEDMICROSFURACE = !0), this._albedoTexture && wU.e.DiffuseTextureEnabled ? ((0, VU.$)(this._albedoTexture, tU, "ALBEDO"), tU.GAMMAALBEDO = this._albedoTexture.gammaSpace) : tU.ALBEDO = !1, this._baseWeightTexture && wU.e.BaseWeightTextureEnabled ? (0, VU.$)(this._baseWeightTexture, tU, "BASE_WEIGHT") : tU.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && wU.e.BaseDiffuseRoughnessTextureEnabled ? (0, VU.$)(this._baseDiffuseRoughnessTexture, tU, "BASE_DIFFUSE_ROUGHNESS") : tU.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && wU.e.AmbientTextureEnabled ? ((0, VU.$)(this._ambientTexture, tU, "AMBIENT"), tU.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : tU.AMBIENT = !1, this._opacityTexture && wU.e.OpacityTextureEnabled ? ((0, VU.$)(this._opacityTexture, tU, "OPACITY"), tU.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : tU.OPACITY = !1;
              const UU = this._getReflectionTexture(),
                uU = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || NU.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, VU.X)(nU, UU, tU, this.realTimeFiltering, this.realTimeFilteringQuality, !uU), this._lightmapTexture && wU.e.LightmapTextureEnabled ? ((0, VU.$)(this._lightmapTexture, tU, "LIGHTMAP"), tU.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, tU.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, tU.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : tU.LIGHTMAP = !1, this._emissiveTexture && wU.e.EmissiveTextureEnabled ? ((0, VU.$)(this._emissiveTexture, tU, "EMISSIVE"), tU.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : tU.EMISSIVE = !1, wU.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, VU.$)(this._metallicTexture, tU, "REFLECTIVITY"), tU.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, tU.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, tU.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, tU.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, tU.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, VU.$)(this._reflectivityTexture, tU, "REFLECTIVITY"), tU.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, tU.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, tU.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : tU.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (tU.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, VU.$)(this._metallicReflectanceTexture, tU, "METALLIC_REFLECTANCE"), tU.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : tU.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, VU.$)(this._reflectanceTexture, tU, "REFLECTANCE"), tU.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : tU.REFLECTANCE = !1) : (tU.METALLIC_REFLECTANCE = !1, tU.REFLECTANCE = !1), this._microSurfaceTexture ? (0, VU.$)(this._microSurfaceTexture, tU, "MICROSURFACEMAP") : tU.MICROSURFACEMAP = !1) : (tU.REFLECTIVITY = !1, tU.MICROSURFACEMAP = !1), NU.getCaps().standardDerivatives && this._bumpTexture && wU.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, VU.$)(this._bumpTexture, tU, "BUMP"), this._useParallax && this._albedoTexture && wU.e.DiffuseTextureEnabled ? (tU.PARALLAX = !0, tU.PARALLAX_RHS = nU.useRightHandedSystem, tU.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tU.PARALLAX = !1, tU.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tU.BUMP = !1, tU.PARALLAX = !1, tU.PARALLAX_RHS = !1, tU.PARALLAXOCCLUSION = !1, tU.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && wU.e.ReflectionTextureEnabled ? (tU.ENVIRONMENTBRDF = !0, tU.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tU.ENVIRONMENTBRDF = !1, tU.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? tU.ALPHAFROMALBEDO = !0 : tU.ALPHAFROMALBEDO = !1
            }
            tU.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === UU.LIGHTFALLOFF_STANDARD ? (tU.USEPHYSICALLIGHTFALLOFF = !1, tU.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === UU.LIGHTFALLOFF_GLTF ? (tU.USEPHYSICALLIGHTFALLOFF = !1, tU.USEGLTFLIGHTFALLOFF = !0) : (tU.USEPHYSICALLIGHTFALLOFF = !0, tU.USEGLTFLIGHTFALLOFF = !1), tU.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? tU.TWOSIDEDLIGHTING = !0 : tU.TWOSIDEDLIGHTING = !1, tU.MIRRORED = !!nU._mirroredCameraPosition, tU.SPECULARAA = NU.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(tU._areTexturesDirty || tU._areMiscDirty) && (tU.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tU.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tU.ALPHABLEND = this.needAlphaBlendingForMesh(uU), tU.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, tU.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), tU._areTexturesDirty && (tU.TEXTURE_REPETITION_MODE = NU.version > 1 || NU.isWebGPU ? this.textureRepetitionMode : 0), tU._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tU), tU.FORCENORMALFORWARD = this._forceNormalForward, tU.RADIANCEOCCLUSION = this._useRadianceOcclusion, tU.HORIZONOCCLUSION = this._useHorizonOcclusion, tU._areMiscDirty && ((0, VU.db)(uU, nU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(uU), tU, this._applyDecalMapAfterDetailMap, this._useVertexPulling, FU, this._isVertexOutputInvariant), tU.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !uU.isVerticesDataPresent(BU.n.NormalKind), tU.DEBUGMODE = this._debugMode), (0, VU.V)(nU, NU, this, tU, !!aU, gU, pU), this._eventInfo.defines = tU, this._eventInfo.mesh = uU, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, VU.R)(uU, tU, !0, !0, !0, this._transparencyMode !== UU.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(UU, uU, FU) {
          const tU = {
            clipPlane: !1,
            useInstances: !1,
            ...FU
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const FU = new vu(this._eventInfo.defineNames),
              aU = this._prepareEffect(UU, UU, FU, void 0, void 0, tU.useInstances, tU.clipPlane);
            this._onEffectCreatedObservable && (qu.effect = aU, qu.subMesh = null, this._onEffectCreatedObservable.notifyObservers(qu)), aU.isReady() ? uU && uU(this) : aU.onCompileObservable.add((() => {
              uU && uU(this)
            }))
          })()
        }
        buildUniformLayout() {
          const UU = this._uniformBuffer;
          UU.addUniform("vAlbedoInfos", 2), UU.addUniform("vBaseWeightInfos", 2), UU.addUniform("vBaseDiffuseRoughnessInfos", 2), UU.addUniform("vAmbientInfos", 4), UU.addUniform("vOpacityInfos", 2), UU.addUniform("vEmissiveInfos", 2), UU.addUniform("vLightmapInfos", 2), UU.addUniform("vReflectivityInfos", 3), UU.addUniform("vMicroSurfaceSamplerInfos", 2), UU.addUniform("vBumpInfos", 3), UU.addUniform("albedoMatrix", 16), UU.addUniform("baseWeightMatrix", 16), UU.addUniform("baseDiffuseRoughnessMatrix", 16), UU.addUniform("ambientMatrix", 16), UU.addUniform("opacityMatrix", 16), UU.addUniform("emissiveMatrix", 16), UU.addUniform("lightmapMatrix", 16), UU.addUniform("reflectivityMatrix", 16), UU.addUniform("microSurfaceSamplerMatrix", 16), UU.addUniform("bumpMatrix", 16), UU.addUniform("vTangentSpaceParams", 2), UU.addUniform("vAlbedoColor", 4), UU.addUniform("baseWeight", 1), UU.addUniform("baseDiffuseRoughness", 1), UU.addUniform("vLightingIntensity", 4), UU.addUniform("pointSize", 1), UU.addUniform("vReflectivityColor", 4), UU.addUniform("vEmissiveColor", 3), UU.addUniform("vAmbientColor", 3), UU.addUniform("vDebugMode", 2), UU.addUniform("vMetallicReflectanceFactors", 4), UU.addUniform("vMetallicReflectanceInfos", 2), UU.addUniform("metallicReflectanceMatrix", 16), UU.addUniform("vReflectanceInfos", 2), UU.addUniform("reflectanceMatrix", 16), UU.addUniform("cameraInfo", 4), UU.addUniform("vTextureRepetitionHexTilingParams", 4), (0, VU.pb)(UU, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(UU, uU, FU) {
          const tU = this.vY(),
            aU = FU.materialDefines;
          if (!aU) return;
          const gU = FU.effect;
          if (!gU) return;
          this._activeEffect = gU, uU.getMeshUniformBuffer().bindToEffect(gU, "Mesh"), uU.transferToEffect(UU);
          const pU = tU.uL();
          this._uniformBuffer.bindToEffect(gU, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, tU, uU, UU, this.isFrozen), Ku.d.Bind(pU.currentRenderPassId, this._activeEffect, uU, UU, this);
          const nU = tU.activeCamera;
          nU ? this._uniformBuffer.updateFloat4("cameraInfo", nU.minZ, nU.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const NU = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", NU[0], NU[1], NU[2], NU[3]), this._eventInfo.subMesh = FU, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), aU.OBJECTSPACE_NORMALMAP && (UU.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const dU = this._mustRebind(tU, gU, FU, uU.visibility),
            AU = pU._features.needToAlwaysBindUniformBuffers;
          (0, VU.d)(uU, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, ou.b)(this._activeEffect, this._vertexPullingMetadata);
          let oU = null;
          const WU = this._uniformBuffer;
          if (dU) {
            if (this.bindViewProjection(gU), oU = this._getReflectionTexture(), !WU.useUbo || !this.isFrozen || !WU.isSync || FU._drawWrapper._forceRebindOnNextCall) {
              if (tU.texturesEnabled && (this._albedoTexture && wU.e.DiffuseTextureEnabled && (WU.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, VU.x)(this._albedoTexture, WU, "albedo")), this._baseWeightTexture && wU.e.BaseWeightTextureEnabled && (WU.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, VU.x)(this._baseWeightTexture, WU, "baseWeight")), this._baseDiffuseRoughnessTexture && wU.e.BaseDiffuseRoughnessTextureEnabled && (WU.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, VU.x)(this._baseDiffuseRoughnessTexture, WU, "baseDiffuseRoughness")), this._ambientTexture && wU.e.AmbientTextureEnabled && (WU.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, VU.x)(this._ambientTexture, WU, "ambient")), this._opacityTexture && wU.e.OpacityTextureEnabled && (WU.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, VU.x)(this._opacityTexture, WU, "opacity")), this._emissiveTexture && wU.e.EmissiveTextureEnabled && (WU.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, VU.x)(this._emissiveTexture, WU, "emissive")), this._lightmapTexture && wU.e.LightmapTextureEnabled && (WU.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, VU.x)(this._lightmapTexture, WU, "lightmap")), wU.e.SpecularTextureEnabled && (this._metallicTexture ? (WU.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, VU.x)(this._metallicTexture, WU, "reflectivity")) : this._reflectivityTexture && (WU.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, VU.x)(this._reflectivityTexture, WU, "reflectivity")), this._metallicReflectanceTexture && (WU.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, VU.x)(this._metallicReflectanceTexture, WU, "metallicReflectance")), this._reflectanceTexture && aU.REFLECTANCE && (WU.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, VU.x)(this._reflectanceTexture, WU, "reflectance")), this._microSurfaceTexture && (WU.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, VU.x)(this._microSurfaceTexture, WU, "microSurfaceSampler"))), this._bumpTexture && pU.getCaps().standardDerivatives && wU.e.BumpTextureEnabled && !this._disableBumpMap && (WU.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, VU.x)(this._bumpTexture, WU, "bump"), tU._mirroredCameraPosition ? WU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : WU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, VU.h)(tU, aU, WU, this._reflectionColor, oU, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && WU.updateFloat("pointSize", this.pointSize), aU.METALLICWORKFLOW) {
                OU.g.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, OU.g.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const UU = this.subSurface?._indexOfRefraction ?? 1.5,
                  uU = 1;
                OU.g.Color4[0].b = UU;
                const FU = Math.pow((UU - uU) / (UU + uU), 2);
                OU.g.Color4[0].a = FU, WU.updateDirectColor4("vReflectivityColor", OU.g.Color4[0]), WU.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else WU.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              WU.updateColor3("vEmissiveColor", wU.e.EmissiveTextureEnabled ? this._emissiveColor : OU.c.BlackReadOnly), !aU.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? WU.updateColor4("vAlbedoColor", this._albedoColor, 1) : WU.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), WU.updateFloat("baseWeight", this._baseWeight), WU.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * tU.environmentIntensity, this._lightingInfos.w = this._specularIntensity, WU.updateVector4("vLightingIntensity", this._lightingInfos), tU.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), WU.updateColor3("vAmbientColor", this._globalAmbientColor), WU.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            tU.texturesEnabled && (this._albedoTexture && wU.e.DiffuseTextureEnabled && WU.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && wU.e.BaseWeightTextureEnabled && WU.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && wU.e.BaseDiffuseRoughnessTextureEnabled && WU.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && wU.e.AmbientTextureEnabled && WU.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && wU.e.OpacityTextureEnabled && WU.setTexture("opacitySampler", this._opacityTexture), (0, VU.i)(tU, aU, WU, oU, this.realTimeFiltering), aU.ENVIRONMENTBRDF && WU.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && wU.e.EmissiveTextureEnabled && WU.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && wU.e.LightmapTextureEnabled && WU.setTexture("lightmapSampler", this._lightmapTexture), wU.e.SpecularTextureEnabled && (this._metallicTexture ? WU.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && WU.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && WU.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && aU.REFLECTANCE && WU.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && WU.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && pU.getCaps().standardDerivatives && wU.e.BumpTextureEnabled && !this._disableBumpMap && WU.setTexture("bumpSampler", this._bumpTexture)), this.vY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(uU) && this.vY().depthPeelingRenderer.bind(gU), this._eventInfo.subMesh = FU, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Au.g)(this._activeEffect, this, tU), this.bindEyePosition(gU)
          } else AU && (this._needToBindSceneUbo = !0);
          !dU && this.isFrozen && !AU || !tU.lightsEnabled || this._disableLighting || (0, VU.m)(tU, uU, this._activeEffect, aU, this._maxSimultaneousLights), !dU && this.isFrozen || ((tU.fogEnabled && uU.applyFog && tU.fogMode !== IU.g.FOGMODE_NONE || oU || this.subSurface.refractionTexture || uU.receiveShadows || aU.PREPASS || aU.CLUSTLIGHT_BATCH) && this.bindView(gU), (0, VU.e)(tU, uU, this._activeEffect, !0), aU.NUM_MORPH_INFLUENCERS && (0, VU.r)(uU, this._activeEffect), aU.BAKED_VERTEX_ANIMATION_TEXTURE && uU.bakedVertexAnimationManager?.bind(gU, aU.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, VU.p)(aU, this._activeEffect, tU)), this._afterBind(uU, this._activeEffect, FU), WU.update()
        }
        getAnimatables() {
          const UU = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && UU.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && UU.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && UU.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && UU.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && UU.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && UU.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && UU.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? UU.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && UU.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && UU.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && UU.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && UU.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && UU.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && UU.push(this._microSurfaceTexture), UU
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.vY().environmentTexture
        }
        getActiveTextures() {
          const UU = super.getActiveTextures();
          return this._albedoTexture && UU.push(this._albedoTexture), this._baseWeightTexture && UU.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && UU.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && UU.push(this._ambientTexture), this._opacityTexture && UU.push(this._opacityTexture), this._reflectionTexture && UU.push(this._reflectionTexture), this._emissiveTexture && UU.push(this._emissiveTexture), this._reflectivityTexture && UU.push(this._reflectivityTexture), this._metallicTexture && UU.push(this._metallicTexture), this._metallicReflectanceTexture && UU.push(this._metallicReflectanceTexture), this._reflectanceTexture && UU.push(this._reflectanceTexture), this._microSurfaceTexture && UU.push(this._microSurfaceTexture), this._bumpTexture && UU.push(this._bumpTexture), this._lightmapTexture && UU.push(this._lightmapTexture), UU
        }
        hasTexture(UU) {
          return !!super.hasTexture(UU) || (this._albedoTexture === UU || (this._baseWeightTexture === UU || (this._baseDiffuseRoughnessTexture === UU || (this._ambientTexture === UU || (this._opacityTexture === UU || (this._reflectionTexture === UU || (this._emissiveTexture === UU || (this._reflectivityTexture === UU || (this._metallicTexture === UU || (this._metallicReflectanceTexture === UU || (this._reflectanceTexture === UU || (this._microSurfaceTexture === UU || (this._bumpTexture === UU || this._lightmapTexture === UU)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const UU = this.vY().enableSubSurfaceForPrePass();
          return UU && (UU.enabled = !0), !0
        }
        dispose(UU, uU) {
          this._breakShaderLoadedCheck = !0, uU && (this._environmentBRDFTexture && this.vY().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(UU, uU)
        }
      }, uU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(aU[Symbol.metadata] ?? null) : void 0;
        tU = [(0, EU.e)("_markAllSubMeshesAsMiscDirty")], (0, hU.j)(UU, null, tU, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "debugMode" in UU,
            get: UU => UU.debugMode,
            set: (UU, uU) => {
              UU.debugMode = uU
            }
          },
          metadata: uU
        }, pU, nU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU.PBRMATERIAL_OPAQUE = gU.c.MATERIAL_OPAQUE, UU.PBRMATERIAL_ALPHATEST = gU.c.MATERIAL_ALPHATEST, UU.PBRMATERIAL_ALPHABLEND = gU.c.MATERIAL_ALPHABLEND, UU.PBRMATERIAL_ALPHATESTANDBLEND = gU.c.MATERIAL_ALPHATESTANDBLEND, UU.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, UU.LIGHTFALLOFF_PHYSICAL = 0, UU.LIGHTFALLOFF_GLTF = 1, UU.LIGHTFALLOFF_STANDARD = 2, UU.ForceGLSL = !1, UU._ShaderLoader = new Wu.e((() => [Promise.all([FU.e(670), FU.e(681)]).then((() => FU(67571))), Promise.all([FU.e(675), FU.e(671), FU.e(733), FU.e(684), FU.e(732)]).then((() => FU(67592)))]), (() => [Promise.all([FU.e(689), FU.e(691), FU.e(698)]).then((() => FU(67676))), Promise.all([FU.e(689), FU.e(692), FU.e(736), FU.e(702), FU.e(735)]).then((() => FU(67698)))])), UU
    })();
    Object.getOwnPropertyDescriptor(su.prototype, "decalMap") || Object.defineProperty(su.prototype, "decalMap", (0, bu.c)("PBRBaseMaterial", "decalMap")), (0, FU(56891).c)();
    var Gu = FU(43795);
    var Pu = FU(43859),
      hu = FU(56883),
      Eu = FU(43616),
      yu = FU(43626),
      cu = FU(43714);
    let zu = !1;
    const Ju = new OU.e,
      Su = new OU.e;
    class Zu extends hu.d {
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
      set wrapU(UU) {
        if (this._textures)
          for (let uU = 0; uU < this._textures.length; uU++) this._textures[uU].wrapU = UU
      }
      set wrapV(UU) {
        if (this._textures)
          for (let uU = 0; uU < this._textures.length; uU++) this._textures[uU].wrapV = UU
      }
      constructor(UU, uU, FU, tU, aU, gU) {
        const pU = !(!aU || !aU.generateMipMaps) && aU.generateMipMaps,
          nU = !(!aU || !aU.generateDepthTexture) && aU.generateDepthTexture,
          NU = aU && aU.depthTextureFormat ? aU.depthTextureFormat : 15,
          dU = !aU || void 0 === aU.doNotChangeAspectRatio || aU.doNotChangeAspectRatio,
          AU = !(!aU || !aU.drawOnlyOnFirstAttachmentByDefault) && aU.drawOnlyOnFirstAttachmentByDefault;
        if (super(UU, uU, tU, pU, dU, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), zu || (zu = !0, yu.ThinEngine.prototype.restoreSingleAttachment = function() {
            const UU = this._gl;
            this.bindAttachments([UU.BACK])
          }, yu.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const UU = this._gl;
            this.bindAttachments([UU.COLOR_ATTACHMENT0])
          }, yu.ThinEngine.prototype.buildTextureLayout = function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const FU = this._gl,
              tU = [];
            if (uU) tU.push(FU.BACK);
            else
              for (let aU = 0; aU < UU.length; aU++) UU[aU] ? tU.push(FU["COLOR_ATTACHMENT" + aU]) : tU.push(FU.NONE);
            return tU
          }, yu.ThinEngine.prototype.bindAttachments = function(UU) {
            const uU = this._gl,
              FU = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, FU)
              for (let tU = 0; tU < UU.length; tU++) UU[tU] !== uU.NONE && FU[tU] && (0, cu.j)(FU[tU].format) && (this._integerMRTAttachmentsMask |= 1 << tU);
            uU.drawBuffers(UU)
          }, yu.ThinEngine.prototype.clearAttachments = function(UU, uU, FU, tU) {
            let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const pU = this._currentRenderTarget?.textures;
            let nU = !1;
            if (FU && UU && pU)
              for (let NU = 0; NU < uU.length; NU++) {
                const UU = pU[NU];
                if (uU[NU] !== this._gl.NONE && UU && (0, cu.j)(UU.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  nU = !0;
                  break
                }
              }
            if (!nU || !UU || !pU) return this.bindAttachments(uU), void this.clear(UU, FU, tU, aU, gU);
            this.bindAttachments(uU), this._applyColorWriteState();
            for (let NU = 0; NU < uU.length; NU++) {
              const FU = pU[NU];
              if (uU[NU] !== this._gl.NONE && FU) {
                let uU = UU;
                if ((0, cu.j)(FU.format)) {
                  const tU = (0, cu.n)(FU.type);
                  uU = tU ? Ju : Su;
                  const aU = tU ? 255 : 1;
                  uU.r = Math.round(UU.r * aU), uU.g = Math.round(UU.g * aU), uU.b = Math.round(UU.b * aU), uU.a = Math.round(UU.a * aU)
                }
                this._clearColorAttachment(NU, uU, FU.format, FU.type)
              }
            }
            if (tU || aU) {
              const UU = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, tU, aU, gU)
              } finally {
                this._integerMRTAttachmentsMask = UU
              }
            }
          }, yu.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, UU.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(UU), uU || this.generateMipMapsMultiFramebuffer(UU), FU && (UU._MSAAFramebuffer && this._bindUnboundFramebuffer(UU._framebuffer), FU()), this._bindUnboundFramebuffer(null)
          }, yu.ThinEngine.prototype.createMultipleRenderTarget = function(UU, uU) {
            let FU, tU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              aU = !1,
              gU = !0,
              pU = !1,
              nU = !1,
              NU = 1,
              dU = 1,
              AU = [],
              oU = [],
              WU = [],
              KU = [],
              xU = [],
              LU = [],
              eU = [],
              bU = [],
              qU = [],
              CU = !1;
            const vU = this._createHardwareRenderTargetWrapper(!0, !1, UU);
            void 0 !== uU && (aU = void 0 !== uU.generateMipMaps && uU.generateMipMaps, gU = void 0 === uU.generateDepthBuffer || uU.generateDepthBuffer, pU = void 0 !== uU.generateStencilBuffer && uU.generateStencilBuffer, nU = void 0 !== uU.generateDepthTexture && uU.generateDepthTexture, NU = uU.BdU ?? 1, dU = uU.samples ?? dU, AU = uU.types || AU, oU = uU.samplingModes || oU, WU = uU.useSRGBBuffers || WU, KU = uU.formats || KU, xU = uU.targetTypes || xU, LU = uU.faceIndex || LU, eU = uU.layerIndex || eU, bU = uU.layerCounts || bU, qU = uU.labels || qU, CU = uU.dontCreateTextures ?? !1, this.zL > 1 && (13 === uU.depthTextureFormat || 17 === uU.depthTextureFormat || 16 === uU.depthTextureFormat || 14 === uU.depthTextureFormat || 18 === uU.depthTextureFormat) && (FU = uU.depthTextureFormat)), void 0 === FU && (FU = pU ? 13 : 14);
            const iU = this._gl,
              sU = this._currentFramebuffer,
              GU = iU.createFramebuffer();
            this._bindUnboundFramebuffer(GU);
            const PU = UU.width ?? UU,
              hU = UU.height ?? UU,
              EU = [],
              cU = [],
              zU = this.zL > 1 && (13 === FU || 17 === FU || 18 === FU);
            vU.label = uU?.label ?? "MultiRenderTargetWrapper", vU._framebuffer = GU, vU._generateDepthBuffer = nU || gU, vU._generateStencilBuffer = nU ? zU : pU, vU._depthStencilBuffer = this._setupFramebufferDepthAttachments(vU._generateStencilBuffer, vU._generateDepthBuffer, PU, hU, 1, FU), vU._attachments = cU;
            for (let JU = 0; JU < NU; JU++) {
              let UU = oU[JU] || 3,
                uU = AU[JU] || 0,
                FU = WU[JU] || !1;
              const tU = KU[JU] || 5,
                gU = xU[JU] || 3553,
                pU = bU[JU] ?? 1;
              (1 !== uU || this._caps.textureFloatLinearFiltering) && (2 !== uU || this._caps.textureHalfFloatLinearFiltering) || (UU = 1);
              const nU = this._getSamplingParameters(UU, aU);
              1 !== uU || this._caps.textureFloat || (uU = 0, yU.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), FU = FU && this._caps.supportSRGBBuffers && (this.zL > 1 || this.isWebGPU);
              const NU = this.zL > 1,
                dU = iU[NU ? "COLOR_ATTACHMENT" + JU : "COLOR_ATTACHMENT" + JU + "_WEBGL"];
              if (cU.push(dU), -1 === gU || CU) continue;
              const LU = new Eu.b(this, 6);
              EU[JU] = LU, iU.activeTexture(iU["TEXTURE" + JU]), iU.bindTexture(gU, LU._hardwareTexture.underlyingResource), iU.texParameteri(gU, iU.TEXTURE_MAG_FILTER, nU.mag), iU.texParameteri(gU, iU.TEXTURE_MIN_FILTER, nU.min), iU.texParameteri(gU, iU.TEXTURE_WRAP_S, iU.CLAMP_TO_EDGE), iU.texParameteri(gU, iU.TEXTURE_WRAP_T, iU.CLAMP_TO_EDGE);
              const eU = this._getRGBABufferInternalSizedFormat(uU, tU, FU),
                sU = this._getInternalFormat(tU),
                GU = this._getWebGLTextureType(uU);
              if (!NU || 35866 !== gU && 32879 !== gU)
                if (34067 === gU) {
                  for (let UU = 0; UU < 6; UU++) iU.texImage2D(iU.TEXTURE_CUBE_MAP_POSITIVE_X + UU, 0, eU, PU, hU, 0, sU, GU, null);
                  LU.isCube = !0
                } else iU.texImage2D(iU.TEXTURE_2D, 0, eU, PU, hU, 0, sU, GU, null);
              else 35866 === gU ? LU.is2DArray = !0 : LU.is3D = !0, LU.baseDepth = LU.depth = pU, iU.texImage3D(gU, 0, eU, PU, hU, pU, 0, sU, GU, null);
              aU && iU.generateMipmap(gU), this._bindTextureDirectly(gU, null), LU.baseWidth = PU, LU.baseHeight = hU, LU.width = PU, LU.height = hU, LU.isReady = !0, LU.samples = 1, LU.generateMipMaps = aU, LU.samplingMode = UU, LU.type = uU, LU._useSRGBBuffer = FU, LU.format = tU, LU.label = qU[JU] ?? vU.label + "-Texture" + JU, this._internalTexturesCache.push(LU)
            }
            if (nU && this._caps.depthTextureExtension && !CU) {
              const UU = new Eu.b(this, 14);
              let uU = 5,
                tU = iU.DEPTH_COMPONENT16,
                gU = iU.DEPTH_COMPONENT,
                pU = iU.UNSIGNED_SHORT,
                nU = iU.DEPTH_ATTACHMENT;
              this.zL < 2 ? tU = iU.DEPTH_COMPONENT : 14 === FU ? (uU = 1, pU = iU.FLOAT, tU = iU.DEPTH_COMPONENT32F) : 18 === FU ? (uU = 0, pU = iU.FLOAT_32_UNSIGNED_INT_24_8_REV, tU = iU.DEPTH32F_STENCIL8, gU = iU.DEPTH_STENCIL, nU = iU.DEPTH_STENCIL_ATTACHMENT) : 16 === FU ? (uU = 0, pU = iU.UNSIGNED_INT, tU = iU.DEPTH_COMPONENT24, nU = iU.DEPTH_ATTACHMENT) : 13 !== FU && 17 !== FU || (uU = 12, pU = iU.UNSIGNED_INT_24_8, tU = iU.DEPTH24_STENCIL8, gU = iU.DEPTH_STENCIL, nU = iU.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(iU.TEXTURE_2D, UU, !0), iU.texParameteri(iU.TEXTURE_2D, iU.TEXTURE_MAG_FILTER, iU.NEAREST), iU.texParameteri(iU.TEXTURE_2D, iU.TEXTURE_MIN_FILTER, iU.NEAREST), iU.texParameteri(iU.TEXTURE_2D, iU.TEXTURE_WRAP_S, iU.CLAMP_TO_EDGE), iU.texParameteri(iU.TEXTURE_2D, iU.TEXTURE_WRAP_T, iU.CLAMP_TO_EDGE), iU.texImage2D(iU.TEXTURE_2D, 0, tU, PU, hU, 0, gU, pU, null), iU.framebufferTexture2D(iU.FRAMEBUFFER, nU, iU.TEXTURE_2D, UU._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(iU.TEXTURE_2D, null), vU._depthStencilTexture = UU, vU._depthStencilTextureWithStencil = zU, UU.baseWidth = PU, UU.baseHeight = hU, UU.width = PU, UU.height = hU, UU.isReady = !0, UU.samples = 1, UU.generateMipMaps = aU, UU.samplingMode = 1, UU.format = FU, UU.type = uU, UU.label = vU.label + "-DepthStencil", EU[NU] = UU, this._internalTexturesCache.push(UU)
            }
            if (vU.setTextures(EU), tU && iU.drawBuffers(cU), this._bindUnboundFramebuffer(sU), vU.setLayerAndFaceIndices(eU, LU), this.resetTextureCache(), CU) {
              if (dU > 1) {
                const UU = iU.createFramebuffer();
                if (!UU) throw new Error("Unable to create multi sampled framebuffer");
                vU._samples = dU, vU._MSAAFramebuffer = UU, NU > 0 && tU && (this._bindUnboundFramebuffer(UU), iU.drawBuffers(cU), this._bindUnboundFramebuffer(sU))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(vU, dU, tU);
            return vU
          }, yu.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(UU, uU) {
            let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.zL < 2 || !UU) return 1;
            if (UU.samples === uU) return uU;
            const tU = this._gl;
            uU = Math.min(uU, this.getCaps().maxMSAASamples), UU._depthStencilBuffer && (tU.deleteRenderbuffer(UU._depthStencilBuffer), UU._depthStencilBuffer = null), UU._MSAAFramebuffer && (tU.deleteFramebuffer(UU._MSAAFramebuffer), UU._MSAAFramebuffer = null);
            const aU = UU._attachments.length;
            for (let pU = 0; pU < aU; pU++) {
              const uU = UU.textures[pU]._hardwareTexture;
              uU?.releaseMSAARenderBuffers()
            }
            if (uU > 1 && "function" === typeof tU.renderbufferStorageMultisample) {
              const gU = tU.createFramebuffer();
              if (!gU) throw new Error("Unable to create multi sampled framebuffer");
              UU._MSAAFramebuffer = gU, this._bindUnboundFramebuffer(gU);
              const pU = [];
              for (let FU = 0; FU < aU; FU++) {
                const aU = UU.textures[FU],
                  gU = aU._hardwareTexture,
                  nU = tU[this.zL > 1 ? "COLOR_ATTACHMENT" + FU : "COLOR_ATTACHMENT" + FU + "_WEBGL"],
                  NU = this._createRenderBuffer(aU.width, aU.height, uU, -1, this._getRGBABufferInternalSizedFormat(aU.type, aU.format, aU._useSRGBBuffer), nU);
                if (!NU) throw new Error("Unable to create multi sampled framebuffer");
                gU.addMSAARenderBuffer(NU), aU.samples = uU, pU.push(nU)
              }
              FU && tU.drawBuffers(pU)
            } else this._bindUnboundFramebuffer(UU._framebuffer);
            const gU = UU._depthStencilTexture ? UU._depthStencilTexture.format : void 0;
            return UU._depthStencilBuffer = this._setupFramebufferDepthAttachments(UU._generateStencilBuffer, UU._generateDepthBuffer, UU.width, UU.height, uU, gU), this._bindUnboundFramebuffer(null), UU._samples = uU, uU
          }, yu.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(UU) {
            const uU = UU,
              FU = this._gl;
            if (uU.isMulti)
              for (let tU = 0; tU < uU._attachments.length; tU++) {
                const UU = uU.textures[tU];
                !UU?.generateMipMaps || UU?.isCube || UU?.is3D || (this._bindTextureDirectly(FU.TEXTURE_2D, UU, !0), FU.generateMipmap(FU.TEXTURE_2D), this._bindTextureDirectly(FU.TEXTURE_2D, null))
              }
          }, yu.ThinEngine.prototype.resolveMultiFramebuffer = function(UU) {
            const uU = UU,
              FU = this._gl;
            if (!uU._MSAAFramebuffer || !uU.isMulti) return;
            let tU = uU.resolveMSAAColors ? FU.COLOR_BUFFER_BIT : 0;
            tU |= uU._generateDepthBuffer && uU.resolveMSAADepth ? FU.DEPTH_BUFFER_BIT : 0, tU |= uU._generateStencilBuffer && uU.resolveMSAAStencil ? FU.STENCIL_BUFFER_BIT : 0;
            const aU = uU._attachments,
              gU = aU.length;
            FU.bindFramebuffer(FU.READ_FRAMEBUFFER, uU._MSAAFramebuffer), FU.bindFramebuffer(FU.DRAW_FRAMEBUFFER, uU._framebuffer);
            for (let pU = 0; pU < gU; pU++) {
              const UU = uU.textures[pU];
              for (let uU = 0; uU < gU; uU++) aU[uU] = FU.NONE;
              aU[pU] = FU[this.zL > 1 ? "COLOR_ATTACHMENT" + pU : "COLOR_ATTACHMENT" + pU + "_WEBGL"], FU.readBuffer(aU[pU]), FU.drawBuffers(aU), FU.blitFramebuffer(0, 0, UU.width, UU.height, 0, 0, UU.width, UU.height, tU, FU.NEAREST)
            }
            for (let pU = 0; pU < gU; pU++) aU[pU] = FU[this.zL > 1 ? "COLOR_ATTACHMENT" + pU : "COLOR_ATTACHMENT" + pU + "_WEBGL"];
            FU.drawBuffers(aU), FU.bindFramebuffer(this._gl.FRAMEBUFFER, uU._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = gU;
        const oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [],
          bU = [],
          qU = [];
        this._initTypes(FU, oU, WU, KU, xU, LU, eU, bU, qU, aU);
        const CU = !aU || void 0 === aU.generateDepthBuffer || aU.generateDepthBuffer,
          vU = !(!aU || void 0 === aU.generateStencilBuffer) && aU.generateStencilBuffer,
          iU = aU && aU.samples ? aU.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: WU,
          generateMipMaps: pU,
          generateDepthBuffer: CU,
          generateStencilBuffer: vU,
          generateDepthTexture: nU,
          depthTextureFormat: NU,
          types: oU,
          BdU: FU,
          useSRGBBuffers: KU,
          samples: iU,
          formats: xU,
          targetTypes: LU,
          faceIndex: eU,
          layerIndex: bU,
          layerCounts: qU,
          labels: gU,
          label: UU
        }, this._count = FU, this._drawOnlyOnFirstAttachmentByDefault = AU, FU > 0 && (this._createInternalTextures(), this._createTextures(gU))
      }
      _initTypes(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        for (let AU = 0; AU < UU; AU++) dU && dU.types && void 0 !== dU.types[AU] ? uU.push(dU.types[AU]) : uU.push(dU && dU.defaultType ? dU.defaultType : 0), dU && dU.samplingModes && void 0 !== dU.samplingModes[AU] ? FU.push(dU.samplingModes[AU]) : FU.push(zU.h.BILINEAR_SAMPLINGMODE), dU && dU.useSRGBBuffers && void 0 !== dU.useSRGBBuffers[AU] ? tU.push(dU.useSRGBBuffers[AU]) : tU.push(!1), dU && dU.formats && void 0 !== dU.formats[AU] ? aU.push(dU.formats[AU]) : aU.push(5), dU && dU.targetTypes && void 0 !== dU.targetTypes[AU] ? gU.push(dU.targetTypes[AU]) : gU.push(3553), dU && dU.faceIndex && void 0 !== dU.faceIndex[AU] ? pU.push(dU.faceIndex[AU]) : pU.push(0), dU && dU.layerIndex && void 0 !== dU.layerIndex[AU] ? nU.push(dU.layerIndex[AU]) : nU.push(0), dU && dU.layerCounts && void 0 !== dU.layerCounts[AU] ? NU.push(dU.layerCounts[AU]) : NU.push(1)
      }
      _createInternaTextureIndexMapping() {
        const UU = {},
          uU = [];
        if (!this._renderTarget) return uU;
        const FU = this._renderTarget.textures;
        for (let tU = 0; tU < FU.length; tU++) {
          const aU = FU[tU];
          if (!aU) continue;
          const gU = UU[aU.uniqueId];
          void 0 !== gU ? uU[tU] = gU : UU[aU.uniqueId] = tU
        }
        return uU
      }
      _rebuild() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || UU) return;
        const tU = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), uU && (this._releaseTextures(), this._createTextures(FU));
        const aU = this._renderTarget.textures;
        for (let gU = 0; gU < aU.length; gU++) {
          const UU = this._textures[gU];
          void 0 !== tU[gU] && this._renderTarget.setTexture(aU[tU[gU]], gU), UU._texture = aU[gU], UU._texture && (UU._noMipmap = !UU._texture.useMipMaps, UU._useSRGBBuffer = UU._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let UU = 0; UU < this._textures.length; UU++) this._textures[UU]._texture = null, this._textures[UU].dispose()
      }
      _createTextures(UU) {
        const uU = this._renderTarget.textures;
        this._textures = [];
        for (let FU = 0; FU < uU.length; FU++) {
          const tU = new zU.h(null, this.vY());
          UU?.[FU] && (tU.name = UU[FU]), tU._texture = uU[FU], tU._texture && (tU._noMipmap = !tU._texture.useMipMaps, tU._useSRGBBuffer = tU._texture._useSRGBBuffer), this._textures.push(tU)
        }
      }
      setInternalTexture(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === uU && (this._texture = UU), this.renderTarget.setTexture(UU, uU, FU), this.textures[uU] || (this.textures[uU] = new zU.h(null, this.vY()), this.textures[uU].name = this._textureNames?.[uU] ?? this.textures[uU].name), this.textures[uU]._texture = UU, this.textures[uU]._noMipmap = !UU.useMipMaps, this.textures[uU]._useSRGBBuffer = UU._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[uU] = UU.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[uU] = UU.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[uU] = UU._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[uU])) {
          let FU;
          FU = UU.is2DArray ? 35866 : UU.isCube ? 34067 : UU.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[uU] = FU
        }
      }
      setLayerAndFaceIndex(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[UU] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[UU] = uU), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[UU] = FU), this.renderTarget.setLayerAndFaceIndex(UU, uU, FU))
      }
      setLayerAndFaceIndices(UU, uU) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = UU, this._multiRenderTargetOptions.faceIndex = uU, this.renderTarget.setLayerAndFaceIndices(UU, uU))
      }
      get samples() {
        return this._samples
      }
      set samples(UU) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(UU) : this._samples = UU
      }
      resize(UU) {
        this._processSizeParameter(UU), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(UU, uU, FU) {
        this._multiRenderTargetOptions.BdU = UU, this._count = UU;
        const tU = [],
          aU = [],
          gU = [],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [];
        this._textureNames = FU, this._initTypes(UU, tU, aU, gU, pU, nU, NU, dU, AU, uU), this._multiRenderTargetOptions.types = tU, this._multiRenderTargetOptions.samplingModes = aU, this._multiRenderTargetOptions.useSRGBBuffers = gU, this._multiRenderTargetOptions.formats = pU, this._multiRenderTargetOptions.targetTypes = nU, this._multiRenderTargetOptions.faceIndex = NU, this._multiRenderTargetOptions.layerIndex = dU, this._multiRenderTargetOptions.layerCounts = AU, this._multiRenderTargetOptions.labels = FU, this._rebuild(!1, !0, FU)
      }
      _unbindFrameBuffer(UU, uU) {
        this._renderTarget && UU.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(uU)
        }))
      }
      dispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), UU ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const UU = this._renderTarget?.textures;
        if (UU) {
          for (let uU = UU.length - 1; uU >= 0; uU--) this._textures[uU]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var ju = FU(43929);
    class Qu {
      constructor(UU) {
        this.name = ju.e.NAME_GEOMETRYBUFFERRENDERER, this.de = UU
      }
      register() {
        this.de._gatherRenderTargetsStage.registerStep(ju.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(UU) {
        this.de._geometryBufferRenderer && UU.push(this.de._geometryBufferRenderer.getGBuffer())
      }
    }
    let ru = !1;
    var Iu;
    ! function(UU) {
      UU[UU.Small = 0] = "Small", UU[UU.Medium = 1] = "Medium", UU[UU.Large = 2] = "Large", UU[UU.ExtraLarge = 3] = "ExtraLarge"
    }(Iu || (Iu = {}));
    const ku = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      Bu = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Mu {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(UU) {
        if (UU && this._enableMeshBlendTag && !this._scene.uL().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = UU
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(UU) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = UU, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(UU, uU) {
        UU === Mu.POSITION_TEXTURE_TYPE ? (this._positionIndex = uU, this._enablePosition = !0) : UU === Mu.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = uU, this._enableVelocity = !0) : UU === Mu.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = uU, this._enableVelocityLinear = !0) : UU === Mu.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = uU, this._enableReflectivity = !0) : UU === Mu.DEPTH_TEXTURE_TYPE ? (this._depthIndex = uU, this._enableDepth = !0) : UU === Mu.NORMAL_TEXTURE_TYPE ? (this._normalIndex = uU, this._enableNormal = !0) : UU === Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = uU, this._enableScreenspaceDepth = !0) : UU === Mu.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = uU, this._enableIrradiance = !0) : UU === Mu.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = uU, this._enableObjectId = !0) : UU === Mu.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = uU, this._enableMeshBlendTag = !0)
      }
      _setAttachments(UU) {
        this._attachmentsFromPrePass = UU
      }
      _linkInternalTexture(UU) {
        this._multiRenderTarget.setInternalTexture(UU, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(UU) {
        this._multiRenderTarget.renderList = UU
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(UU) {
        switch (UU) {
          case Mu.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Mu.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Mu.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Mu.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Mu.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Mu.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Mu.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Mu.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Mu.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(UU) {
        this._enableDepth = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(UU) {
        this._enableNormal = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(UU) {
        this._enablePosition = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(UU) {
        this._enableVelocity = UU, UU || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = UU
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(UU) {
        this._enableVelocityLinear = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(UU) {
        this._enableReflectivity = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(UU) {
        this._enableScreenspaceDepth = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(UU) {
        this._enableIrradiance = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(UU) {
        if (UU && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (UU && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (UU && !this._enableObjectId && !this._linkedWithPrePass) {
          const UU = this._scene.uL(),
            uU = Math.min(UU.getCaps().maxDrawBuffers ?? 1, 8),
            FU = this._assignRenderTargetIndices()[0] + 1;
          if (UU.getCaps().drawBuffersExtension && FU > uU) throw new Error(`GeometryBufferRenderer: ${FU} color attachments were requested, but this engine supports at most ${uU}`)
        }
        this._enableObjectId = UU, UU || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(UU) {
        if (this._enableMeshBlendTag !== UU) {
          if (UU) {
            const UU = this._scene.uL();
            if (! function(UU) {
                return "NATIVE" !== UU.shaderPlatformName && (UU.isWebGPU || 2 === UU.zL)
              }(UU)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !UU.isWebGPU && !UU.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const uU = Math.min(UU.getCaps().maxDrawBuffers ?? 1, 8),
                FU = this._assignRenderTargetIndices()[0] + 1;
              if (UU.getCaps().drawBuffersExtension && FU > uU) throw new Error(`GeometryBufferRenderer: ${FU} color attachments were requested, but this engine supports at most ${uU}`)
            }
          }
          this._enableMeshBlendTag = UU, UU || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get de() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        var aU;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new OU.e(0, 0, 0, 0), this._clearDepthColor = new OU.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = UU, this._ratioOrDimensions = uU, this._useUbo = UU.uL().supportsUniformBuffers, this._depthFormat = FU, this._textureTypesAndFormats = tU || {}, this._initShaderSourceAsync(), aU = Mu, ru || (ru = !0, Object.defineProperty(IU.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(UU) {
            UU && UU.isSupported && (this._geometryBufferRenderer = UU)
          },
          enumerable: !0,
          configurable: !0
        }), IU.g.prototype.enableGeometryBufferRenderer = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            FU = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new aU(this, UU, uU, FU), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, IU.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, aU._SceneComponentInitialization = UU => {
          let uU = UU._getComponent(ju.e.NAME_GEOMETRYBUFFERRENDERER);
          uU || (uU = new Qu(UU), UU.XgU(uU))
        }), Mu._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.uL().isWebGPU && !Mu.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([FU.e(690).then((() => FU(67865))), Promise.all([FU.e(689), FU.e(701)]).then((() => FU(67872)))])) : await Promise.all([FU.e(673).then((() => FU(67874))), FU.e(672).then((() => FU(67883)))]), this._shadersLoaded = !0
      }
      isReady(UU, uU) {
        if (!this._shadersLoaded) return !1;
        const FU = UU.pL();
        if (FU && FU.disableDepthWrite) return !1;
        if (function(UU) {
            return UU._isGaussianSplatting || "GaussianSplattingMesh" === (uU = UU.getClassName()) || "GaussianSplattingStream" === uU;
            var uU
          }(UU.getMesh())) return !1;
        const tU = [],
          aU = [BU.n.PositionKind],
          gU = UU.getMesh();
        gU.isVerticesDataPresent(BU.n.NormalKind) && (tU.push("#define HAS_NORMAL_ATTRIBUTE"), aU.push(BU.n.NormalKind));
        let pU = !1,
          nU = !1;
        if (FU) {
          let UU = !1;
          if (FU.needAlphaTestingForMesh(gU) && FU.getAlphaTestTexture() && (tU.push("#define ALPHATEST"), tU.push(`#define ALPHATEST_UV${FU.getAlphaTestTexture().coordinatesIndex+1}`), UU = !0), (FU.bumpTexture || FU.normalTexture || FU.geometryNormalTexture) && wU.e.BumpTextureEnabled) {
            const uU = FU.bumpTexture || FU.normalTexture || FU.geometryNormalTexture;
            tU.push("#define BUMP"), tU.push(`#define BUMP_UV${uU.coordinatesIndex+1}`), UU = !0
          }
          if (this._enableReflectivity) {
            let uU = !1;
            if ("PBRMetallicRoughnessMaterial" === FU.getClassName()) FU.metallicRoughnessTexture && (tU.push("#define ORMTEXTURE"), tU.push(`#define REFLECTIVITY_UV${FU.metallicRoughnessTexture.coordinatesIndex+1}`), tU.push("#define METALLICWORKFLOW"), UU = !0, uU = !0), null != FU.metallic && (tU.push("#define METALLIC"), tU.push("#define METALLICWORKFLOW"), uU = !0), null != FU.roughness && (tU.push("#define ROUGHNESS"), tU.push("#define METALLICWORKFLOW"), uU = !0), uU && (FU.baseTexture && (tU.push("#define ALBEDOTEXTURE"), tU.push(`#define ALBEDO_UV${FU.baseTexture.coordinatesIndex+1}`), FU.baseTexture.gammaSpace && tU.push("#define GAMMAALBEDO"), UU = !0), FU.baseColor && tU.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === FU.getClassName()) FU.specularGlossinessTexture ? (tU.push("#define SPECULARGLOSSINESSTEXTURE"), tU.push(`#define REFLECTIVITY_UV${FU.specularGlossinessTexture.coordinatesIndex+1}`), UU = !0, FU.specularGlossinessTexture.gammaSpace && tU.push("#define GAMMAREFLECTIVITYTEXTURE")) : FU.specularColor && tU.push("#define REFLECTIVITYCOLOR"), null != FU.glossiness && tU.push("#define GLOSSINESS");
            else if ("PBRMaterial" === FU.getClassName()) FU.metallicTexture && (tU.push("#define ORMTEXTURE"), tU.push(`#define REFLECTIVITY_UV${FU.metallicTexture.coordinatesIndex+1}`), tU.push("#define METALLICWORKFLOW"), UU = !0, uU = !0), null != FU.metallic && (tU.push("#define METALLIC"), tU.push("#define METALLICWORKFLOW"), uU = !0), null != FU.roughness && (tU.push("#define ROUGHNESS"), tU.push("#define METALLICWORKFLOW"), uU = !0), uU ? (FU.albedoTexture && (tU.push("#define ALBEDOTEXTURE"), tU.push(`#define ALBEDO_UV${FU.albedoTexture.coordinatesIndex+1}`), FU.albedoTexture.gammaSpace && tU.push("#define GAMMAALBEDO"), UU = !0), FU.albedoColor && tU.push("#define ALBEDOCOLOR")) : (FU.reflectivityTexture ? (tU.push("#define SPECULARGLOSSINESSTEXTURE"), tU.push(`#define REFLECTIVITY_UV${FU.reflectivityTexture.coordinatesIndex+1}`), FU.reflectivityTexture.gammaSpace && tU.push("#define GAMMAREFLECTIVITYTEXTURE"), UU = !0) : FU.reflectivityColor && tU.push("#define REFLECTIVITYCOLOR"), null != FU.microSurface && tU.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === FU.getClassName()) FU.specularTexture && (tU.push("#define REFLECTIVITYTEXTURE"), tU.push(`#define REFLECTIVITY_UV${FU.specularTexture.coordinatesIndex+1}`), FU.specularTexture.gammaSpace && tU.push("#define GAMMAREFLECTIVITYTEXTURE"), UU = !0), FU.specularColor && tU.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === FU.getClassName()) {
              const uU = FU;
              tU.push("#define METALLIC"), tU.push("#define ROUGHNESS"), uU._useRoughnessFromMetallicTextureGreen && uU.baseMetalnessTexture ? (tU.push("#define ORMTEXTURE"), tU.push(`#define REFLECTIVITY_UV${uU.baseMetalnessTexture.coordinatesIndex+1}`), UU = !0) : uU.baseMetalnessTexture ? (tU.push("#define METALLIC_TEXTURE"), tU.push(`#define METALLIC_UV${uU.baseMetalnessTexture.coordinatesIndex+1}`), UU = !0) : uU.specularRoughnessTexture && (tU.push("#define ROUGHNESS_TEXTURE"), tU.push(`#define ROUGHNESS_UV${uU.specularRoughnessTexture.coordinatesIndex+1}`), UU = !0), uU.baseColorTexture && (tU.push("#define ALBEDOTEXTURE"), tU.push(`#define ALBEDO_UV${uU.baseColorTexture.coordinatesIndex+1}`), uU.baseColorTexture.gammaSpace && tU.push("#define GAMMAALBEDO"), UU = !0), uU.baseColor && tU.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (tU.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === FU.getClassName())) {
            const uU = FU;
            uU.subsurfaceWeight > 0 && uU.subsurfaceWeightTexture && (tU.push("#define SUBSURFACE_WEIGHT"), tU.push(`#define SUBSURFACEWEIGHT_UV${uU.subsurfaceWeightTexture.coordinatesIndex+1}`), UU = !0), uU.transmissionWeight > 0 && uU.transmissionWeightTexture && (tU.push("#define TRANSMISSION_WEIGHT"), tU.push(`#define TRANSMISSIONWEIGHT_UV${uU.transmissionWeightTexture.coordinatesIndex+1}`), UU = !0)
          }
          UU && (tU.push("#define NEED_UV"), gU.isVerticesDataPresent(BU.n.UVKind) && (aU.push(BU.n.UVKind), tU.push("#define UV1"), pU = !0), gU.isVerticesDataPresent(BU.n.UV2Kind) && (aU.push(BU.n.UV2Kind), tU.push("#define UV2"), nU = !0))
        }
        if (this._enableDepth && (tU.push("#define DEPTH"), tU.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (tU.push("#define NORMAL"), tU.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (tU.push("#define POSITION"), tU.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (tU.push("#define VELOCITY"), tU.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(gU) && tU.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (tU.push("#define VELOCITY_LINEAR"), tU.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(gU) && tU.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (tU.push("#define REFLECTIVITY"), tU.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (tU.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), tU.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          tU.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), tU.push("#define IRRADIANCE");
          const UU = this._scene;
          if (UU.environmentTexture) {
            const uU = {};
            let aU = !1,
              gU = 0;
            "OpenPBRMaterial" !== FU.getClassName() && "StandardMaterial" !== FU.getClassName() && "PBRMetallicRoughnessMaterial" !== FU.getClassName() && "PBRSpecularGlossinessMaterial" !== FU.getClassName() && "PBRMaterial" !== FU.getClassName() || (aU = !!FU.realtimeFiltering, gU = FU.realtimeFilteringQuality || 0), (0, VU.X)(UU, UU.environmentTexture, uU, aU, gU, !0);
            for (const UU in uU) uU[UU] && tU.push("#define " + UU);
            uU.USEIRRADIANCEMAP || tU.push("#define SPHERICAL_HARMONICS");
            const pU = UU.postProcessRenderPipelineManager.supportedPipelines.find((UU => "IBLShadowsRenderPipeline" === UU.getClassName()));
            if (pU) {
              const UU = pU;
              UU._getAccumulatedTexture() && (tU.push("#define IBL_SHADOW_TEXTURE"), UU.coloredShadows && tU.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (tU.push("#define OBJECT_ID"), tU.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (tU.push("#define MESH_BLEND_TAG"), tU.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && tU.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && tU.push("#define ENCODE_NORMAL"), gU.useBones && gU.computeBonesUsingShaders && gU.skeleton ? (aU.push(BU.n.MatricesIndicesKind), aU.push(BU.n.MatricesWeightsKind), gU.numBoneInfluencers > 4 && (aU.push(BU.n.MatricesIndicesExtraKind), aU.push(BU.n.MatricesWeightsExtraKind)), tU.push("#define NUM_BONE_INFLUENCERS " + gU.numBoneInfluencers), tU.push("#define BONETEXTURE " + gU.skeleton.isUsingTextureForMatrices), tU.push("#define BonesPerMesh " + (gU.skeleton.bones.length + 1))) : (tU.push("#define NUM_BONE_INFLUENCERS 0"), tU.push("#define BONETEXTURE false"), tU.push("#define BonesPerMesh 0"));
        const NU = gU.morphTargetManager ? (0, VU.O)(gU.morphTargetManager, tU, aU, gU, !0, !0, !1, pU, nU, !1) : 0;
        uU && (tU.push("#define INSTANCES"), (0, VU.zb)(aU, this._enableVelocity || this._enableVelocityLinear), UU.getRenderingMesh().hasThinInstances && tU.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? tU.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : tU.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, Au.k)(FU, this._scene, tU);
        const dU = this._scene.uL(),
          AU = UU._getDrawWrapper(void 0, !0),
          oU = AU.defines,
          WU = tU.join("\n");
        return oU !== WU && AU.setEffect(dU.createEffect("geometry", {
          attributes: aU,
          uniformsNames: Bu,
          samplers: ku,
          defines: WU,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: NU
          },
          shaderLanguage: this.shaderLanguage
        }, dU), WU), AU.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(UU) {
        if (this._enableObjectId && 1 !== UU) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== UU) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = UU
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.uL().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.de.uL()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.de.uL().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const UU = [],
          uU = [];
        let FU = 0;
        return this._enableDepth && (this._depthIndex = FU, FU++, UU.push("gBuffer_Depth"), uU.push(this._textureTypesAndFormats[Mu.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = FU, FU++, UU.push("gBuffer_Normal"), uU.push(this._textureTypesAndFormats[Mu.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = FU, FU++, UU.push("gBuffer_Position"), uU.push(this._textureTypesAndFormats[Mu.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = FU, FU++, UU.push("gBuffer_Velocity"), uU.push(this._textureTypesAndFormats[Mu.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = FU, FU++, UU.push("gBuffer_VelocityLinear"), uU.push(this._textureTypesAndFormats[Mu.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = FU, FU++, UU.push("gBuffer_Reflectivity"), uU.push(this._textureTypesAndFormats[Mu.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = FU, FU++, UU.push("gBuffer_ScreenspaceDepth"), uU.push(this._textureTypesAndFormats[Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = FU, FU++, UU.push("gBuffer_Irradiance"), uU.push(this._textureTypesAndFormats[Mu.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = FU, FU++, UU.push("gBuffer_ObjectId"), uU.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = FU, FU++, UU.push("gBuffer_MeshBlendTag"), uU.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [FU, UU, uU]
      }
      _createRenderTargets() {
        const UU = this._scene.uL(),
          [uU, FU, tU] = this._assignRenderTargetIndices(),
          aU = Math.min(UU.getCaps().maxDrawBuffers ?? 1, 8);
        if (UU.getCaps().drawBuffersExtension && uU > aU) throw new Error(`GeometryBufferRenderer: ${uU} color attachments were requested, but this engine supports at most ${aU}`);
        let pU = 0;
        UU._caps.textureFloat && UU._caps.textureFloatLinearFiltering ? pU = 1 : UU._caps.textureHalfFloat && UU._caps.textureHalfFloatLinearFiltering && (pU = 2);
        const nU = this._getRenderTargetDimensions(),
          NU = [],
          dU = [],
          AU = [];
        for (const gU of tU) gU ? (NU.push(gU.textureType), dU.push(gU.textureFormat), AU.push(gU.samplingMode ?? 2)) : (NU.push(pU), dU.push(5), AU.push(2));
        if (this._normalsAreUnsigned = 11 === NU[Mu.NORMAL_TEXTURE_TYPE] || 13 === NU[Mu.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new Zu("gBuffer", nU, uU, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: NU,
            formats: dU,
            samplingModes: AU,
            depthTextureFormat: this._depthFormat
          }, FU.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = zU.h.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = zU.h.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const oU = [!0],
          WU = [!1],
          KU = [!0];
        for (let gU = 1; gU < uU; ++gU) oU.push(!0), KU.push(!1), WU.push(!0);
        const xU = UU.buildTextureLayout(oU),
          LU = UU.buildTextureLayout(WU),
          eU = UU.buildTextureLayout(KU);
        this._multiRenderTarget.onClearObservable.add((UU => {
          const uU = this.useSpecificClearForDepthTexture ? LU : xU;
          UU.clearAttachments(this._clearColor, uU, !0, !0, !0), this.useSpecificClearForDepthTexture && UU.clearAttachments(this._clearDepthColor, eU, !0, !1, !1), UU.bindAttachments(xU)
        })), this._resizeObserver = UU.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const bU = UU => {
          const uU = UU.getRenderingMesh(),
            FU = UU.getEffectiveMesh(),
            tU = this._scene,
            aU = tU.uL(),
            pU = UU.pL();
          if (!pU) return;
          if (FU._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[FU.uniqueId] && (this._previousTransformationMatrices[FU.uniqueId] = {
              fo: kU.e.Identity(),
              viewProjection: tU.getTransformMatrix()
            }, uU.skeleton)) {
            const UU = uU.skeleton.getTransformMatrices(uU);
            this._previousBonesTransformationMatrices[uU.uniqueId] = this._copyBonesTransformationMatrices(UU, new Float32Array(UU.length))
          }
          const nU = uU._getInstancesRenderList(UU._id, !!UU.getReplacementMesh());
          if (nU.mustReturn) return;
          const NU = aU.getCaps().instancedArrays && (null !== nU.visibleInstances[UU._id] || uU.hasThinInstances),
            dU = FU.getWorldMatrix();
          if (this.isReady(UU, NU)) {
            const AU = UU._getDrawWrapper();
            if (!AU) return;
            const oU = AU.effect;
            let WU;
            aU.enableEffect(AU), NU || uU._bind(UU, oU, pU.fillMode), this._useUbo ? ((0, VU.t)(oU, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (oU.setMatrix("viewProjection", tU.getTransformMatrix()), oU.setMatrix("view", tU.getViewMatrix()), this._scene.bindEyePosition(oU, "vEyePosition"));
            if (uU._instanceDataStorage.isFrozen || !pU.backFaceCulling && null === pU.sideOrientation) WU = uU._effectiveSideOrientation;
            else {
              const UU = FU._getWorldMatrixDeterminant();
              WU = pU._getEffectiveOrientation(uU), UU < 0 && (WU = WU === gU.c.ClockWiseSideOrientation ? gU.c.CounterClockWiseSideOrientation : gU.c.ClockWiseSideOrientation)
            }
            if (pU._preBind(AU, WU), pU.needAlphaTestingForMesh(FU)) {
              const UU = pU.getAlphaTestTexture();
              UU && (oU.setTexture("diffuseSampler", UU), oU.setMatrix("diffuseMatrix", UU.getTextureMatrix()), oU.setFloat("alphaCutOff", pU.alphaCutOff ?? .4))
            }
            if ((pU.bumpTexture || pU.normalTexture || pU.geometryNormalTexture) && tU.uL().getCaps().standardDerivatives && wU.e.BumpTextureEnabled) {
              const UU = pU.bumpTexture || pU.normalTexture || pU.geometryNormalTexture;
              oU.setFloat3("vBumpInfos", UU.coordinatesIndex, 1 / UU.level, pU.parallaxScaleBias), oU.setMatrix("bumpMatrix", UU.getTextureMatrix()), oU.setTexture("bumpSampler", UU), oU.setFloat2("vTangentSpaceParams", pU.invertNormalMapX ? -1 : 1, pU.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === pU.getClassName()) null !== pU.metallicRoughnessTexture && (oU.setTexture("reflectivitySampler", pU.metallicRoughnessTexture), oU.setMatrix("reflectivityMatrix", pU.metallicRoughnessTexture.getTextureMatrix())), null !== pU.metallic && oU.setFloat("metallic", pU.metallic), null !== pU.roughness && oU.setFloat("glossiness", 1 - pU.roughness), null !== pU.baseTexture && (oU.setTexture("albedoSampler", pU.baseTexture), oU.setMatrix("albedoMatrix", pU.baseTexture.getTextureMatrix())), null !== pU.baseColor && oU.setColor3("albedoColor", pU.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === pU.getClassName()) null !== pU.specularGlossinessTexture ? (oU.setTexture("reflectivitySampler", pU.specularGlossinessTexture), oU.setMatrix("reflectivityMatrix", pU.specularGlossinessTexture.getTextureMatrix())) : null !== pU.specularColor && oU.setColor3("reflectivityColor", pU.specularColor), null !== pU.glossiness && oU.setFloat("glossiness", pU.glossiness);
            else if ("PBRMaterial" === pU.getClassName()) null !== pU.metallicTexture && (oU.setTexture("reflectivitySampler", pU.metallicTexture), oU.setMatrix("reflectivityMatrix", pU.metallicTexture.getTextureMatrix())), null !== pU.metallic && oU.setFloat("metallic", pU.metallic), null !== pU.roughness && oU.setFloat("glossiness", 1 - pU.roughness), null !== pU.roughness || null !== pU.metallic || null !== pU.metallicTexture ? (null !== pU.albedoTexture && (oU.setTexture("albedoSampler", pU.albedoTexture), oU.setMatrix("albedoMatrix", pU.albedoTexture.getTextureMatrix())), null !== pU.albedoColor && oU.setColor3("albedoColor", pU.albedoColor)) : (null !== pU.reflectivityTexture ? (oU.setTexture("reflectivitySampler", pU.reflectivityTexture), oU.setMatrix("reflectivityMatrix", pU.reflectivityTexture.getTextureMatrix())) : null !== pU.reflectivityColor && oU.setColor3("reflectivityColor", pU.reflectivityColor), null !== pU.microSurface && oU.setFloat("glossiness", pU.microSurface));
            else if ("StandardMaterial" === pU.getClassName()) null !== pU.specularTexture && (oU.setTexture("reflectivitySampler", pU.specularTexture), oU.setMatrix("reflectivityMatrix", pU.specularTexture.getTextureMatrix())), null !== pU.specularColor && oU.setColor3("reflectivityColor", pU.specularColor);
            else if ("OpenPBRMaterial" === pU.getClassName()) {
              const UU = pU;
              UU._useRoughnessFromMetallicTextureGreen && UU.baseMetalnessTexture ? (oU.setTexture("reflectivitySampler", UU.baseMetalnessTexture), oU.setMatrix("reflectivityMatrix", UU.baseMetalnessTexture.getTextureMatrix())) : UU.baseMetalnessTexture ? (oU.setTexture("metallicSampler", UU.baseMetalnessTexture), oU.setMatrix("metallicMatrix", UU.baseMetalnessTexture.getTextureMatrix())) : UU.specularRoughnessTexture && (oU.setTexture("roughnessSampler", UU.specularRoughnessTexture), oU.setMatrix("roughnessMatrix", UU.specularRoughnessTexture.getTextureMatrix())), oU.setFloat("metallic", UU.baseMetalness), oU.setFloat("glossiness", 1 - UU.specularRoughness), null !== UU.baseColorTexture && (oU.setTexture("albedoSampler", UU.baseColorTexture), oU.setMatrix("albedoMatrix", UU.baseColorTexture.getTextureMatrix())), null !== UU.baseColor && oU.setColor3("albedoColor", UU.baseColor)
            }
            if (this._enableIrradiance && tU.environmentTexture) {
              const UU = tU.environmentTexture,
                uU = tU.postProcessRenderPipelineManager.supportedPipelines.find((UU => "IBLShadowsRenderPipeline" === UU.getClassName()));
              if (uU) {
                const UU = uU._getAccumulatedTexture();
                UU && (oU.setTexture("iblShadowSampler", UU), oU.setFloat2("shadowTextureSize", UU.getSize().width, UU.getSize().height))
              }
              if (oU.setMatrix("reflectionMatrix", UU.getReflectionTextureMatrix()), oU.setFloat2("vReflectionInfos", UU.level * tU.iblIntensity, 0), oU.setTexture("reflectionSampler", UU), UU.irradianceTexture && (oU.setTexture("irradianceSampler", UU.irradianceTexture), UU.irradianceTexture._dominantDirection && oU.setVector3("vReflectionDominantDirection", UU.irradianceTexture._dominantDirection)), UU.sphericalPolynomial) {
                const uU = UU.sphericalPolynomial;
                if (uU.preScaledHarmonics) {
                  const UU = uU.preScaledHarmonics;
                  oU.setVector3("vSphericalL00", UU.l00), oU.setVector3("vSphericalL1_1", UU.l1_1), oU.setVector3("vSphericalL10", UU.l10), oU.setVector3("vSphericalL11", UU.l11), oU.setVector3("vSphericalL2_2", UU.l2_2), oU.setVector3("vSphericalL2_1", UU.l2_1), oU.setVector3("vSphericalL20", UU.l20), oU.setVector3("vSphericalL21", UU.l21), oU.setVector3("vSphericalL22", UU.l22)
                } else oU.setFloat3("vSphericalX", uU.x.x, uU.x.y, uU.x.z), oU.setFloat3("vSphericalY", uU.y.x, uU.y.y, uU.y.z), oU.setFloat3("vSphericalZ", uU.z.x, uU.z.y, uU.z.z), oU.setFloat3("vSphericalXX_ZZ", uU.xx.x - uU.zz.x, uU.xx.y - uU.zz.y, uU.xx.z - uU.zz.z), oU.setFloat3("vSphericalYY_ZZ", uU.yy.x - uU.zz.x, uU.yy.y - uU.zz.y, uU.yy.z - uU.zz.z), oU.setFloat3("vSphericalZZ", uU.zz.x, uU.zz.y, uU.zz.z), oU.setFloat3("vSphericalXY", uU.xy.x, uU.xy.y, uU.xy.z), oU.setFloat3("vSphericalYZ", uU.yz.x, uU.yz.y, uU.yz.z), oU.setFloat3("vSphericalZX", uU.zx.x, uU.zx.y, uU.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === pU.getClassName()) {
                const UU = pU;
                oU.setFloat("vSubsurfaceWeight", UU.subsurfaceWeight), UU.subsurfaceWeightTexture && (oU.setTexture("subsurfaceWeightSampler", UU.subsurfaceWeightTexture), oU.setMatrix("subsurfaceWeightMatrix", UU.subsurfaceWeightTexture.getTextureMatrix())), oU.setFloat("vTransmissionWeight", UU.transmissionWeight), UU.transmissionWeightTexture && (oU.setTexture("transmissionWeightSampler", UU.transmissionWeightTexture), oU.setMatrix("transmissionWeightMatrix", UU.transmissionWeightTexture.getTextureMatrix())), oU.setFloat("vTransmissionScatterAnisotropy", UU.transmissionScatterAnisotropy), oU.setFloat("vSubsurfaceScatterAnisotropy", UU.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, Au.g)(oU, pU, this._scene), uU.useBones && uU.computeBonesUsingShaders && uU.skeleton) {
              const UU = uU.skeleton;
              if (UU.isUsingTextureForMatrices && oU.getUniformIndex("boneTextureInfo") > -1) {
                const FU = UU.getTransformMatrixTexture(uU);
                oU.setTexture("boneSampler", FU), oU.setFloat2("boneTextureInfo", UU._textureWidth, UU._textureHeight)
              } else oU.setMatrices("mBones", uU.skeleton.getTransformMatrices(uU));
              (this._enableVelocity || this._enableVelocityLinear) && oU.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[uU.uniqueId])
            }
            if ((0, VU.r)(uU, oU), uU.morphTargetManager && uU.morphTargetManager.isUsingTextureForTargets && uU.morphTargetManager._bind(oU), (this._enableVelocity || this._enableVelocityLinear) && (oU.setMatrix("previousWorld", this._previousTransformationMatrices[FU.uniqueId].fo), oU.setMatrix("previousViewProjection", this._previousTransformationMatrices[FU.uniqueId].viewProjection)), this._enableObjectId) {
              let UU = uU.uniqueId;
              if (this.objectIdProvider) UU = (0, Ku.k)(uU, this.objectIdProvider);
              else if (UU > 16777215) throw new Error(`Invalid geometry object ID ${UU} for mesh "${uU.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              oU.setFloat("objectId", UU)
            }
            if (this._enableMeshBlendTag) {
              const UU = this.meshBlendTagProvider ? (0, Ku.h)(uU, this.meshBlendTagProvider) : uU.meshBlendingTag;
              oU.setInt("meshBlendTag", UU)
            }
            NU && uU.hasThinInstances && oU.setMatrix("world", dU), uU._processRendering(FU, UU, oU, pU.fillMode, nU, NU, ((UU, uU) => {
              UU || oU.setMatrix("world", uU)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[FU.uniqueId].fo = dU.clone(), this._previousTransformationMatrices[FU.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), uU.skeleton && this._copyBonesTransformationMatrices(uU.skeleton.getTransformMatrices(uU), this._previousBonesTransformationMatrices[FU.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (uU, FU, tU) => {
          if ((tU || 0 === FU) && uU.LJ)
            for (let aU = 0; aU < uU.LJ.length; ++aU) {
              const FU = uU.LJ[aU],
                tU = FU.pL(),
                gU = FU.getRenderingMesh();
              if (!tU) continue;
              const pU = gU._getInstancesRenderList(FU._id, !!FU.getReplacementMesh()),
                nU = UU.getCaps().instancedArrays && (null !== pU.visibleInstances[FU._id] || gU.hasThinInstances);
              if (!this.isReady(FU, nU)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (uU, FU, tU, aU) => {
          let gU;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.uL().bindAttachments(this._attachmentsFromPrePass)
          }
          if (aU.length) {
            for (UU.setColorWrite(!1), gU = 0; gU < aU.length; gU++) bU(aU.data[gU]);
            UU.setColorWrite(!0)
          }
          for (gU = 0; gU < uU.length; gU++) bU(uU.data[gU]);
          for (UU.setDepthWrite(!1), gU = 0; gU < FU.length; gU++) bU(FU.data[gU]);
          if (this.renderTransparentMeshes)
            for (gU = 0; gU < tU.length; gU++) bU(tU.data[gU]);
          UU.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const UU = this._scene.uL();
        return {
          width: Math.max(1, Math.floor(UU.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(UU.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(UU, uU) {
        for (let FU = 0; FU < UU.length; FU++) uU[FU] = UU[FU];
        return uU
      }
    }
    Mu.ForceGLSL = !1, Mu.DEPTH_TEXTURE_TYPE = 0, Mu.NORMAL_TEXTURE_TYPE = 1, Mu.POSITION_TEXTURE_TYPE = 2, Mu.VELOCITY_TEXTURE_TYPE = 3, Mu.REFLECTIVITY_TEXTURE_TYPE = 4, Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Mu.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Mu.IRRADIANCE_TEXTURE_TYPE = 7, Mu.OBJECT_ID_TEXTURE_TYPE = 8, Mu.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Mu._SceneComponentInitialization = UU => {
      throw (0, bu.i)("GeometryBufferRendererSceneComponent")
    };
    var Xu = FU(40440);
    const Ru = {
      effect: null,
      subMesh: null
    };

    function fu(UU) {
      if ("number" === typeof UU) return 1;
      if (UU instanceof kU.n) return 2;
      if (UU instanceof kU.p || UU instanceof OU.c) return 3;
      if (UU instanceof kU.s || UU instanceof OU.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class lu {
      populateVectorFromLinkedProperties(UU) {
        const uU = fu(UU);
        for (const FU in this.linkedProperties) {
          const UU = this.linkedProperties[FU],
            tU = UU.numComponents;
          if (uU < tU || UU.targetUniformComponentOffset > uU - tU) return void(1 == tU ? yU.c.Error(`Float property ${UU.name} has an offset that is too large.`) : yU.c.Error(`Vector${tU} property ${UU.name} won't fit in Vector${uU} or has an offset that is too large.`));
          "number" === typeof UU.value ? lu._tmpArray[UU.targetUniformComponentOffset] = UU.value : UU.value.toArray(lu._tmpArray, UU.targetUniformComponentOffset)
        }
        UU.Ao(lu._tmpArray)
      }
      constructor(UU, uU) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = UU, this.numComponents = uU
      }
    }
    lu._tmpArray = [0, 0, 0, 0];
    class Ou {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = UU, this.targetUniformName = FU, this.defaultValue = uU, this.value = uU, this.targetUniformComponentNum = tU, this.targetUniformComponentOffset = aU, this.requiredDefine = gU
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : fu(this.defaultValue)
      }
    }
    class Tu {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(UU, uU, FU) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = UU, this.samplerPrefix = uU, this.textureDefine = FU
      }
    }
    class Hu extends((0, Lu.c)((0, xu.b)(MU.b))) {}
    class mu extends(function(UU) {
      return class extends UU {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(Hu)) {}
    class wu extends((0, TU.g)(mu)) {
      constructor(UU) {
        super(UU), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class Yu extends((0, eu.d)(mU.e)) {}
    let Vu = (() => {
        var UU, uU, tU, aU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, JU, SU, ZU, jU, IU, MU, XU, RU, fU, TU, mU, DU, Uu, uu, Fu, tu, au, gu, pu, nu, Nu, du, xu, Lu, eu, bu, qu, Cu, vu, iu, su, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Xu, fu, Hu, mu, Vu, Du, UF, uF, FF, tF, aF, gF, pF, nF, NF, dF, AF, oF, WF, KF, xF, LF, eF, bF, qF, CF, vF, iF, sF, GF, PF, hF, EF, yF, cF;
        let zF, JF, SF, ZF, jF, QF, rF, IF, kF, BF, MF, XF, RF, fF, lF, OF, TF, HF, mF, wF, YF, VF, DF, Ut, ut, Ft, tt, gt, pt, nt, Nt, dt, At, ot, Wt, Kt, xt, Lt, et, bt, qt, Ct, vt, it, st, Gt, Pt, ht, Et, yt, ct, zt, Jt, St, Zt, jt, Qt, rt, It, kt, Bt, Mt, Xt, Rt, ft, lt, Ot, Tt, Ht, mt, wt, Yt, Vt, Dt, Ua, ua, Fa, ta, aa, ga, pa, na, Na, da, Aa, oa, Wa, Ka, xa, La, ea, ba, qa, Ca, va, ia, sa, Ga, Pa, ha, Ea, ya, ca, za, Ja, Sa = Yu,
          Za = [],
          ja = [],
          Qa = [],
          ra = [],
          Ia = [],
          ka = [],
          Ba = [],
          Ma = [],
          Xa = [],
          Ra = [],
          fa = [],
          la = [],
          Oa = [],
          Ta = [],
          Ha = [],
          ma = [],
          wa = [],
          Ya = [],
          Va = [],
          Da = [],
          Ug = [],
          ug = [],
          Fg = [],
          tg = [],
          ag = [],
          gg = [],
          pg = [],
          ng = [],
          Ng = [],
          dg = [],
          Ag = [],
          og = [],
          Wg = [],
          Kg = [],
          xg = [],
          Lg = [],
          eg = [],
          bg = [],
          qg = [],
          Cg = [],
          vg = [],
          ig = [],
          sg = [],
          Gg = [],
          Pg = [],
          hg = [],
          Eg = [],
          yg = [],
          cg = [],
          zg = [],
          Jg = [],
          Sg = [],
          Zg = [],
          jg = [],
          Qg = [],
          rg = [],
          Ig = [],
          kg = [],
          Bg = [],
          Mg = [],
          Xg = [],
          Rg = [],
          fg = [],
          lg = [],
          Og = [],
          Tg = [],
          Hg = [],
          mg = [],
          wg = [],
          Yg = [],
          Vg = [],
          Dg = [],
          Up = [],
          Fp = [],
          tp = [],
          ap = [],
          gp = [],
          pp = [],
          np = [],
          Np = [],
          dp = [],
          Ap = [],
          op = [],
          Wp = [],
          Kp = [],
          xp = [],
          Lp = [],
          ep = [],
          bp = [],
          qp = [],
          Cp = [],
          vp = [],
          ip = [],
          sp = [],
          Gp = [],
          Pp = [],
          hp = [],
          Ep = [],
          yp = [],
          cp = [],
          zp = [],
          Jp = [],
          Sp = [],
          Zp = [],
          jp = [],
          Qp = [],
          rp = [],
          Ip = [],
          kp = [],
          Bp = [],
          Mp = [],
          Xp = [],
          Rp = [],
          fp = [],
          lp = [],
          Op = [],
          Tp = [],
          Hp = [],
          mp = [],
          wp = [],
          Yp = [],
          Vp = [],
          Dp = [],
          Un = [],
          un = [],
          Fn = [],
          tn = [],
          an = [],
          gn = [],
          pn = [],
          nn = [],
          Nn = [],
          dn = [],
          An = [],
          Wn = [],
          Kn = [],
          xn = [],
          Ln = [],
          en = [],
          bn = [],
          qn = [],
          Cn = [],
          vn = [],
          sn = [],
          Gn = [],
          Pn = [],
          hn = [],
          En = [],
          yn = [],
          cn = [],
          zn = [],
          Jn = [],
          Sn = [],
          Zn = [],
          jn = [],
          Qn = [],
          rn = [],
          In = [],
          kn = [],
          Bn = [],
          Mn = [],
          Xn = [],
          Rn = [],
          fn = [],
          On = [],
          Tn = [],
          Hn = [],
          mn = [],
          wn = [],
          Yn = [],
          Vn = [],
          Dn = [],
          UN = [],
          uN = [],
          FN = [],
          tN = [],
          aN = [],
          gN = [],
          pN = [],
          nN = [],
          NN = [],
          dN = [],
          AN = [],
          oN = [],
          WN = [],
          KN = [],
          xN = [],
          LN = [],
          eN = [],
          bN = [],
          qN = [],
          CN = [],
          vN = [],
          iN = [],
          sN = [],
          GN = [],
          PN = [],
          hN = [],
          EN = [],
          yN = [],
          cN = [],
          zN = [],
          JN = [],
          SN = [],
          ZN = [];
        return UU = class extends Sa {
          get baseWeight() {
            return (0, hU.c)(this, uU, "f")
          }
          set baseWeight(UU) {
            (0, hU.g)(this, uU, UU, "f")
          }
          get baseWeightTexture() {
            return (0, hU.c)(this, tU, "f")
          }
          set baseWeightTexture(UU) {
            (0, hU.g)(this, tU, UU, "f")
          }
          get baseColor() {
            return (0, hU.c)(this, aU, "f")
          }
          set baseColor(UU) {
            (0, hU.g)(this, aU, UU, "f")
          }
          get baseColorTexture() {
            return (0, hU.c)(this, pU, "f")
          }
          set baseColorTexture(UU) {
            (0, hU.g)(this, pU, UU, "f")
          }
          get baseDiffuseRoughness() {
            return (0, hU.c)(this, nU, "f")
          }
          set baseDiffuseRoughness(UU) {
            (0, hU.g)(this, nU, UU, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, hU.c)(this, NU, "f")
          }
          set baseDiffuseRoughnessTexture(UU) {
            (0, hU.g)(this, NU, UU, "f")
          }
          get baseMetalness() {
            return (0, hU.c)(this, dU, "f")
          }
          set baseMetalness(UU) {
            (0, hU.g)(this, dU, UU, "f")
          }
          get baseMetalnessTexture() {
            return (0, hU.c)(this, AU, "f")
          }
          set baseMetalnessTexture(UU) {
            (0, hU.g)(this, AU, UU, "f")
          }
          get specularWeight() {
            return (0, hU.c)(this, oU, "f")
          }
          set specularWeight(UU) {
            (0, hU.g)(this, oU, UU, "f")
          }
          get specularWeightTexture() {
            return (0, hU.c)(this, WU, "f")
          }
          set specularWeightTexture(UU) {
            (0, hU.g)(this, WU, UU, "f")
          }
          get specularColor() {
            return (0, hU.c)(this, KU, "f")
          }
          set specularColor(UU) {
            (0, hU.g)(this, KU, UU, "f")
          }
          get specularColorTexture() {
            return (0, hU.c)(this, xU, "f")
          }
          set specularColorTexture(UU) {
            (0, hU.g)(this, xU, UU, "f")
          }
          get specularRoughness() {
            return (0, hU.c)(this, LU, "f")
          }
          set specularRoughness(UU) {
            (0, hU.g)(this, LU, UU, "f")
          }
          get specularRoughnessTexture() {
            return (0, hU.c)(this, eU, "f")
          }
          set specularRoughnessTexture(UU) {
            (0, hU.g)(this, eU, UU, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, hU.c)(this, bU, "f")
          }
          set specularRoughnessAnisotropy(UU) {
            (0, hU.g)(this, bU, UU, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, hU.c)(this, qU, "f")
          }
          set specularRoughnessAnisotropyTexture(UU) {
            (0, hU.g)(this, qU, UU, "f")
          }
          get specularIor() {
            return (0, hU.c)(this, CU, "f")
          }
          set specularIor(UU) {
            (0, hU.g)(this, CU, UU, "f")
          }
          get transmissionWeight() {
            return (0, hU.c)(this, vU, "f")
          }
          set transmissionWeight(UU) {
            (0, hU.g)(this, vU, UU, "f")
          }
          get transmissionWeightTexture() {
            return (0, hU.c)(this, iU, "f")
          }
          set transmissionWeightTexture(UU) {
            (0, hU.g)(this, iU, UU, "f")
          }
          get transmissionColor() {
            return (0, hU.c)(this, sU, "f")
          }
          set transmissionColor(UU) {
            (0, hU.g)(this, sU, UU, "f")
          }
          get transmissionColorTexture() {
            return (0, hU.c)(this, GU, "f")
          }
          set transmissionColorTexture(UU) {
            (0, hU.g)(this, GU, UU, "f")
          }
          get transmissionDepth() {
            return (0, hU.c)(this, PU, "f")
          }
          set transmissionDepth(UU) {
            (0, hU.g)(this, PU, UU, "f")
          }
          get transmissionDepthTexture() {
            return (0, hU.c)(this, JU, "f")
          }
          set transmissionDepthTexture(UU) {
            (0, hU.g)(this, JU, UU, "f")
          }
          get transmissionScatter() {
            return (0, hU.c)(this, SU, "f")
          }
          set transmissionScatter(UU) {
            (0, hU.g)(this, SU, UU, "f")
          }
          get transmissionScatterTexture() {
            return (0, hU.c)(this, ZU, "f")
          }
          set transmissionScatterTexture(UU) {
            (0, hU.g)(this, ZU, UU, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, hU.c)(this, jU, "f")
          }
          set transmissionScatterAnisotropy(UU) {
            (0, hU.g)(this, jU, UU, "f")
          }
          get transmissionDispersionScale() {
            return (0, hU.c)(this, IU, "f")
          }
          set transmissionDispersionScale(UU) {
            (0, hU.g)(this, IU, UU, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, hU.c)(this, MU, "f")
          }
          set transmissionDispersionScaleTexture(UU) {
            (0, hU.g)(this, MU, UU, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, hU.c)(this, XU, "f")
          }
          set transmissionDispersionAbbeNumber(UU) {
            (0, hU.g)(this, XU, UU, "f")
          }
          get subsurfaceWeight() {
            return (0, hU.c)(this, RU, "f")
          }
          set subsurfaceWeight(UU) {
            (0, hU.g)(this, RU, UU, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, hU.c)(this, fU, "f")
          }
          set subsurfaceWeightTexture(UU) {
            (0, hU.g)(this, fU, UU, "f")
          }
          get subsurfaceColor() {
            return (0, hU.c)(this, TU, "f")
          }
          set subsurfaceColor(UU) {
            (0, hU.g)(this, TU, UU, "f")
          }
          get subsurfaceColorTexture() {
            return (0, hU.c)(this, mU, "f")
          }
          set subsurfaceColorTexture(UU) {
            (0, hU.g)(this, mU, UU, "f")
          }
          get subsurfaceRadius() {
            return (0, hU.c)(this, DU, "f")
          }
          set subsurfaceRadius(UU) {
            (0, hU.g)(this, DU, UU, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, hU.c)(this, Uu, "f")
          }
          set subsurfaceRadiusScale(UU) {
            (0, hU.g)(this, Uu, UU, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, hU.c)(this, uu, "f")
          }
          set subsurfaceRadiusScaleTexture(UU) {
            (0, hU.g)(this, uu, UU, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, hU.c)(this, Fu, "f")
          }
          set subsurfaceScatterAnisotropy(UU) {
            (0, hU.g)(this, Fu, UU, "f")
          }
          get coatWeight() {
            return (0, hU.c)(this, tu, "f")
          }
          set coatWeight(UU) {
            (0, hU.g)(this, tu, UU, "f")
          }
          get coatWeightTexture() {
            return (0, hU.c)(this, au, "f")
          }
          set coatWeightTexture(UU) {
            (0, hU.g)(this, au, UU, "f")
          }
          get coatColor() {
            return (0, hU.c)(this, gu, "f")
          }
          set coatColor(UU) {
            (0, hU.g)(this, gu, UU, "f")
          }
          get coatColorTexture() {
            return (0, hU.c)(this, pu, "f")
          }
          set coatColorTexture(UU) {
            (0, hU.g)(this, pu, UU, "f")
          }
          get coatRoughness() {
            return (0, hU.c)(this, nu, "f")
          }
          set coatRoughness(UU) {
            (0, hU.g)(this, nu, UU, "f")
          }
          get coatRoughnessTexture() {
            return (0, hU.c)(this, Nu, "f")
          }
          set coatRoughnessTexture(UU) {
            (0, hU.g)(this, Nu, UU, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, hU.c)(this, du, "f")
          }
          set coatRoughnessAnisotropy(UU) {
            (0, hU.g)(this, du, UU, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, hU.c)(this, xu, "f")
          }
          set coatRoughnessAnisotropyTexture(UU) {
            (0, hU.g)(this, xu, UU, "f")
          }
          get coatIor() {
            return (0, hU.c)(this, Lu, "f")
          }
          set coatIor(UU) {
            (0, hU.g)(this, Lu, UU, "f")
          }
          get coatDarkening() {
            return (0, hU.c)(this, eu, "f")
          }
          set coatDarkening(UU) {
            (0, hU.g)(this, eu, UU, "f")
          }
          get coatDarkeningTexture() {
            return (0, hU.c)(this, bu, "f")
          }
          set coatDarkeningTexture(UU) {
            (0, hU.g)(this, bu, UU, "f")
          }
          get fuzzWeight() {
            return (0, hU.c)(this, qu, "f")
          }
          set fuzzWeight(UU) {
            (0, hU.g)(this, qu, UU, "f")
          }
          get fuzzWeightTexture() {
            return (0, hU.c)(this, Cu, "f")
          }
          set fuzzWeightTexture(UU) {
            (0, hU.g)(this, Cu, UU, "f")
          }
          get fuzzColor() {
            return (0, hU.c)(this, vu, "f")
          }
          set fuzzColor(UU) {
            (0, hU.g)(this, vu, UU, "f")
          }
          get fuzzColorTexture() {
            return (0, hU.c)(this, iu, "f")
          }
          set fuzzColorTexture(UU) {
            (0, hU.g)(this, iu, UU, "f")
          }
          get fuzzRoughness() {
            return (0, hU.c)(this, su, "f")
          }
          set fuzzRoughness(UU) {
            (0, hU.g)(this, su, UU, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, hU.c)(this, hu, "f")
          }
          set fuzzRoughnessTexture(UU) {
            (0, hU.g)(this, hu, UU, "f")
          }
          get geometryThinWalled() {
            return (0, hU.c)(this, Eu, "f")
          }
          set geometryThinWalled(UU) {
            (0, hU.g)(this, Eu, UU, "f")
          }
          get geometryNormalTexture() {
            return (0, hU.c)(this, yu, "f")
          }
          set geometryNormalTexture(UU) {
            (0, hU.g)(this, yu, UU, "f")
          }
          get geometryTangent() {
            return (0, hU.c)(this, cu, "f")
          }
          set geometryTangent(UU) {
            (0, hU.g)(this, cu, UU, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(UU) {
            this.geometryTangent = new kU.n(Math.cos(UU), Math.sin(UU))
          }
          get geometryTangentTexture() {
            return (0, hU.c)(this, zu, "f")
          }
          set geometryTangentTexture(UU) {
            (0, hU.g)(this, zu, UU, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, hU.c)(this, Ju, "f")
          }
          set geometryCoatNormalTexture(UU) {
            (0, hU.g)(this, Ju, UU, "f")
          }
          get geometryCoatTangent() {
            return (0, hU.c)(this, Su, "f")
          }
          set geometryCoatTangent(UU) {
            (0, hU.g)(this, Su, UU, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(UU) {
            this.geometryCoatTangent = new kU.n(Math.cos(UU), Math.sin(UU))
          }
          get geometryCoatTangentTexture() {
            return (0, hU.c)(this, Zu, "f")
          }
          set geometryCoatTangentTexture(UU) {
            (0, hU.g)(this, Zu, UU, "f")
          }
          get geometryOpacity() {
            return (0, hU.c)(this, ju, "f")
          }
          set geometryOpacity(UU) {
            (0, hU.g)(this, ju, UU, "f")
          }
          get geometryOpacityTexture() {
            return (0, hU.c)(this, Qu, "f")
          }
          set geometryOpacityTexture(UU) {
            (0, hU.g)(this, Qu, UU, "f")
          }
          get geometryThickness() {
            return (0, hU.c)(this, ru, "f")
          }
          set geometryThickness(UU) {
            (0, hU.g)(this, ru, UU, "f")
          }
          get geometryThicknessTexture() {
            return (0, hU.c)(this, Iu, "f")
          }
          set geometryThicknessTexture(UU) {
            (0, hU.g)(this, Iu, UU, "f")
          }
          get emissionLuminance() {
            return (0, hU.c)(this, ku, "f")
          }
          set emissionLuminance(UU) {
            (0, hU.g)(this, ku, UU, "f")
          }
          get emissionColor() {
            return (0, hU.c)(this, Bu, "f")
          }
          set emissionColor(UU) {
            (0, hU.g)(this, Bu, UU, "f")
          }
          get emissionColorTexture() {
            return (0, hU.c)(this, Xu, "f")
          }
          set emissionColorTexture(UU) {
            (0, hU.g)(this, Xu, UU, "f")
          }
          get thinFilmWeight() {
            return (0, hU.c)(this, fu, "f")
          }
          set thinFilmWeight(UU) {
            (0, hU.g)(this, fu, UU, "f")
          }
          get thinFilmWeightTexture() {
            return (0, hU.c)(this, Hu, "f")
          }
          set thinFilmWeightTexture(UU) {
            (0, hU.g)(this, Hu, UU, "f")
          }
          get thinFilmThickness() {
            return (0, hU.c)(this, mu, "f")
          }
          set thinFilmThickness(UU) {
            (0, hU.g)(this, mu, UU, "f")
          }
          get thinFilmThicknessMin() {
            return (0, hU.c)(this, Vu, "f")
          }
          set thinFilmThicknessMin(UU) {
            (0, hU.g)(this, Vu, UU, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, hU.c)(this, Du, "f")
          }
          set thinFilmThicknessTexture(UU) {
            (0, hU.g)(this, Du, UU, "f")
          }
          get thinFilmIor() {
            return (0, hU.c)(this, UF, "f")
          }
          set thinFilmIor(UU) {
            (0, hU.g)(this, UF, UU, "f")
          }
          get ambientOcclusionTexture() {
            return (0, hU.c)(this, uF, "f")
          }
          set ambientOcclusionTexture(UU) {
            (0, hU.g)(this, uF, UU, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(UU) {
            this._sssQuality !== UU && (this._sssQuality = UU, this.SaU(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(UU) {
            this._sssIrradianceTexture !== UU && (this._sssIrradianceTexture = UU, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(UU) {
            this._sssDepthTexture !== UU && (this._sssDepthTexture = UU, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, hU.c)(this, FF, "f")
          }
          set directIntensity(UU) {
            (0, hU.g)(this, FF, UU, "f")
          }
          get environmentIntensity() {
            return (0, hU.c)(this, tF, "f")
          }
          set environmentIntensity(UU) {
            (0, hU.g)(this, tF, UU, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, hU.c)(this, aF, "f")
          }
          set useSpecularWeightFromTextureAlpha(UU) {
            (0, hU.g)(this, aF, UU, "f")
          }
          get forceAlphaTest() {
            return (0, hU.c)(this, gF, "f")
          }
          set forceAlphaTest(UU) {
            (0, hU.g)(this, gF, UU, "f")
          }
          get alphaCutOff() {
            return (0, hU.c)(this, pF, "f")
          }
          set alphaCutOff(UU) {
            (0, hU.g)(this, pF, UU, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, hU.c)(this, nF, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(UU) {
            (0, hU.g)(this, nF, UU, "f")
          }
          get useAmbientInGrayScale() {
            return (0, hU.c)(this, NF, "f")
          }
          set useAmbientInGrayScale(UU) {
            (0, hU.g)(this, NF, UU, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(OU.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === gU.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(UU) {
            UU !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = UU ? gU.c.LIGHTFALLOFF_PHYSICAL : gU.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === gU.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(UU) {
            UU !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = UU ? gU.c.LIGHTFALLOFF_GLTF : gU.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, hU.c)(this, dF, "f")
          }
          set useObjectSpaceNormalMap(UU) {
            (0, hU.g)(this, dF, UU, "f")
          }
          get useParallax() {
            return (0, hU.c)(this, AF, "f")
          }
          set useParallax(UU) {
            (0, hU.g)(this, AF, UU, "f")
          }
          get useParallaxOcclusion() {
            return (0, hU.c)(this, oF, "f")
          }
          set useParallaxOcclusion(UU) {
            (0, hU.g)(this, oF, UU, "f")
          }
          get parallaxScaleBias() {
            return (0, hU.c)(this, WF, "f")
          }
          set parallaxScaleBias(UU) {
            (0, hU.g)(this, WF, UU, "f")
          }
          get disableLighting() {
            return (0, hU.c)(this, KF, "f")
          }
          set disableLighting(UU) {
            (0, hU.g)(this, KF, UU, "f")
          }
          get forceIrradianceInFragment() {
            return (0, hU.c)(this, xF, "f")
          }
          set forceIrradianceInFragment(UU) {
            (0, hU.g)(this, xF, UU, "f")
          }
          get maxSimultaneousLights() {
            return (0, hU.c)(this, LF, "f")
          }
          set maxSimultaneousLights(UU) {
            (0, hU.g)(this, LF, UU, "f")
          }
          get invertNormalMapX() {
            return (0, hU.c)(this, eF, "f")
          }
          set invertNormalMapX(UU) {
            (0, hU.g)(this, eF, UU, "f")
          }
          get invertNormalMapY() {
            return (0, hU.c)(this, bF, "f")
          }
          set invertNormalMapY(UU) {
            (0, hU.g)(this, bF, UU, "f")
          }
          get twoSidedLighting() {
            return (0, hU.c)(this, qF, "f")
          }
          set twoSidedLighting(UU) {
            (0, hU.g)(this, qF, UU, "f")
          }
          get useAlphaFresnel() {
            return (0, hU.c)(this, CF, "f")
          }
          set useAlphaFresnel(UU) {
            (0, hU.g)(this, CF, UU, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, hU.c)(this, vF, "f")
          }
          set useLinearAlphaFresnel(UU) {
            (0, hU.g)(this, vF, UU, "f")
          }
          get environmentBRDFTexture() {
            return (0, hU.c)(this, iF, "f")
          }
          set environmentBRDFTexture(UU) {
            (0, hU.g)(this, iF, UU, "f")
          }
          get forceNormalForward() {
            return (0, hU.c)(this, sF, "f")
          }
          set forceNormalForward(UU) {
            (0, hU.g)(this, sF, UU, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, hU.c)(this, GF, "f")
          }
          set enableSpecularAntiAliasing(UU) {
            (0, hU.g)(this, GF, UU, "f")
          }
          get useHorizonOcclusion() {
            return (0, hU.c)(this, PF, "f")
          }
          set useHorizonOcclusion(UU) {
            (0, hU.g)(this, PF, UU, "f")
          }
          get useRadianceOcclusion() {
            return (0, hU.c)(this, hF, "f")
          }
          set useRadianceOcclusion(UU) {
            (0, hU.g)(this, hF, UU, "f")
          }
          get unlit() {
            return (0, hU.c)(this, EF, "f")
          }
          set unlit(UU) {
            (0, hU.g)(this, EF, UU, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, hU.c)(this, yF, "f")
          }
          set applyDecalMapAfterDetailMap(UU) {
            (0, hU.g)(this, yF, UU, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(UU) {
            this._backgroundRefractionTexture = UU, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(UU) {
            this._refractionHighQualityBlur !== UU && (this._refractionHighQualityBlur = UU, this.SaU(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(UU) {
            this._realTimeFiltering = UU, this.SaU(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(UU) {
            this._realTimeFilteringQuality = UU, this.SaU(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(UU) {
            this._fuzzSampleNumber = UU, this.SaU(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, hU.c)(this, cF, "f")
          }
          set debugMode(UU) {
            (0, hU.g)(this, cF, UU, "f")
          }
          constructor(FU, EU) {
            super(FU, EU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || UU.ForceGLSL), uU.set(this, ((0, hU.l)(this, Za), (0, hU.l)(this, ja, void 0))), this._baseWeight = ((0, hU.l)(this, Qa), new Ou("base_weight", 1, "vBaseWeight", 1)), tU.set(this, (0, hU.l)(this, ra, void 0)), this._baseWeightTexture = ((0, hU.l)(this, Ia), new Tu("base_weight", "baseWeight", "BASE_WEIGHT")), aU.set(this, (0, hU.l)(this, ka, void 0)), this._baseColor = ((0, hU.l)(this, Ba), new Ou("base_color", OU.c.White(), "vBaseColor", 4)), pU.set(this, (0, hU.l)(this, Ma, void 0)), this._baseColorTexture = ((0, hU.l)(this, Xa), new Tu("base_color", "baseColor", "BASE_COLOR")), nU.set(this, (0, hU.l)(this, Ra, void 0)), this._baseDiffuseRoughness = ((0, hU.l)(this, fa), new Ou("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), NU.set(this, (0, hU.l)(this, la, void 0)), this._baseDiffuseRoughnessTexture = ((0, hU.l)(this, Oa), new Tu("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), dU.set(this, (0, hU.l)(this, Ta, void 0)), this._baseMetalness = ((0, hU.l)(this, Ha), new Ou("base_metalness", 0, "vReflectanceInfo", 4, 0)), AU.set(this, (0, hU.l)(this, ma, void 0)), this._baseMetalnessTexture = ((0, hU.l)(this, wa), new Tu("base_metalness", "baseMetalness", "BASE_METALNESS")), oU.set(this, (0, hU.l)(this, Ya, void 0)), this._specularWeight = ((0, hU.l)(this, Va), new Ou("specular_weight", 1, "vReflectanceInfo", 4, 3)), WU.set(this, (0, hU.l)(this, Da, void 0)), this._specularWeightTexture = ((0, hU.l)(this, Ug), new Tu("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), KU.set(this, (0, hU.l)(this, ug, void 0)), this._specularColor = ((0, hU.l)(this, Fg), new Ou("specular_color", OU.c.White(), "vSpecularColor", 4)), xU.set(this, (0, hU.l)(this, tg, void 0)), this._specularColorTexture = ((0, hU.l)(this, ag), new Tu("specular_color", "specularColor", "SPECULAR_COLOR")), LU.set(this, (0, hU.l)(this, gg, void 0)), this._specularRoughness = ((0, hU.l)(this, pg), new Ou("specular_roughness", .3, "vReflectanceInfo", 4, 1)), eU.set(this, (0, hU.l)(this, ng, void 0)), this._specularRoughnessTexture = ((0, hU.l)(this, Ng), new Tu("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), bU.set(this, (0, hU.l)(this, dg, void 0)), this._specularRoughnessAnisotropy = ((0, hU.l)(this, Ag), new Ou("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), qU.set(this, (0, hU.l)(this, og, void 0)), this._specularRoughnessAnisotropyTexture = ((0, hU.l)(this, Wg), new Tu("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), CU.set(this, (0, hU.l)(this, Kg, void 0)), this._specularIor = ((0, hU.l)(this, xg), new Ou("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), vU.set(this, (0, hU.l)(this, Lg, void 0)), this._transmissionWeight = ((0, hU.l)(this, eg), new Ou("transmission_weight", 0, "vTransmissionWeight", 1)), iU.set(this, (0, hU.l)(this, bg, void 0)), this._transmissionWeightTexture = ((0, hU.l)(this, qg), new Tu("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), sU.set(this, (0, hU.l)(this, Cg, void 0)), this._transmissionColor = ((0, hU.l)(this, vg), new Ou("transmission_color", OU.c.White(), "vTransmissionColor", 3, 0)), GU.set(this, (0, hU.l)(this, ig, void 0)), this._transmissionColorTexture = ((0, hU.l)(this, sg), new Tu("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), PU.set(this, (0, hU.l)(this, Gg, void 0)), this._transmissionDepth = ((0, hU.l)(this, Pg), new Ou("transmission_depth", 0, "vTransmissionDepth", 1, 0)), JU.set(this, (0, hU.l)(this, hg, void 0)), this._transmissionDepthTexture = ((0, hU.l)(this, Eg), new Tu("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), SU.set(this, (0, hU.l)(this, yg, void 0)), this._transmissionScatter = ((0, hU.l)(this, cg), new Ou("transmission_scatter", OU.c.Black(), "vTransmissionScatter", 3, 0)), ZU.set(this, (0, hU.l)(this, zg, void 0)), this._transmissionScatterTexture = ((0, hU.l)(this, Jg), new Tu("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), jU.set(this, (0, hU.l)(this, Sg, void 0)), this._transmissionScatterAnisotropy = ((0, hU.l)(this, Zg), new Ou("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), IU.set(this, (0, hU.l)(this, jg, void 0)), this._transmissionDispersionScale = ((0, hU.l)(this, Qg), new Ou("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), MU.set(this, (0, hU.l)(this, rg, void 0)), this._transmissionDispersionScaleTexture = ((0, hU.l)(this, Ig), new Tu("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), XU.set(this, (0, hU.l)(this, kg, void 0)), this._transmissionDispersionAbbeNumber = ((0, hU.l)(this, Bg), new Ou("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), RU.set(this, (0, hU.l)(this, Mg, void 0)), this._subsurfaceWeight = ((0, hU.l)(this, Xg), new Ou("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), fU.set(this, (0, hU.l)(this, Rg, void 0)), this._subsurfaceWeightTexture = ((0, hU.l)(this, fg), new Tu("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), TU.set(this, (0, hU.l)(this, lg, void 0)), this._subsurfaceColor = ((0, hU.l)(this, Og), new Ou("subsurface_color", new OU.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), mU.set(this, (0, hU.l)(this, Tg, void 0)), this._subsurfaceColorTexture = ((0, hU.l)(this, Hg), new Tu("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), DU.set(this, (0, hU.l)(this, mg, void 0)), this._subsurfaceRadius = ((0, hU.l)(this, wg), new Ou("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), Uu.set(this, (0, hU.l)(this, Yg, void 0)), this._subsurfaceRadiusScale = ((0, hU.l)(this, Vg), new Ou("subsurface_radius_scale", new OU.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), uu.set(this, (0, hU.l)(this, Dg, void 0)), this._subsurfaceRadiusScaleTexture = ((0, hU.l)(this, Up), new Tu("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), Fu.set(this, (0, hU.l)(this, Fp, void 0)), this._subsurfaceScatterAnisotropy = ((0, hU.l)(this, tp), new Ou("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), tu.set(this, (0, hU.l)(this, ap, void 0)), this._coatWeight = ((0, hU.l)(this, gp), new Ou("coat_weight", 0, "vCoatWeight", 1, 0)), au.set(this, (0, hU.l)(this, pp, void 0)), this._coatWeightTexture = ((0, hU.l)(this, np), new Tu("coat_weight", "coatWeight", "COAT_WEIGHT")), gu.set(this, (0, hU.l)(this, Np, void 0)), this._coatColor = ((0, hU.l)(this, dp), new Ou("coat_color", OU.c.White(), "vCoatColor", 3, 0)), pu.set(this, (0, hU.l)(this, Ap, void 0)), this._coatColorTexture = ((0, hU.l)(this, op), new Tu("coat_color", "coatColor", "COAT_COLOR")), nu.set(this, (0, hU.l)(this, Wp, void 0)), this._coatRoughness = ((0, hU.l)(this, Kp), new Ou("coat_roughness", 0, "vCoatRoughness", 1, 0)), Nu.set(this, (0, hU.l)(this, xp, void 0)), this._coatRoughnessTexture = ((0, hU.l)(this, Lp), new Tu("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), du.set(this, (0, hU.l)(this, ep, void 0)), this._coatRoughnessAnisotropy = ((0, hU.l)(this, bp), new Ou("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), xu.set(this, (0, hU.l)(this, qp, void 0)), this._coatRoughnessAnisotropyTexture = ((0, hU.l)(this, Cp), new Tu("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), Lu.set(this, (0, hU.l)(this, vp, void 0)), this._coatIor = ((0, hU.l)(this, ip), new Ou("coat_ior", 1.5, "vCoatIor", 1, 0)), eu.set(this, (0, hU.l)(this, sp, void 0)), this._coatDarkening = ((0, hU.l)(this, Gp), new Ou("coat_darkening", 1, "vCoatDarkening", 1, 0)), bu.set(this, (0, hU.l)(this, Pp, void 0)), this._coatDarkeningTexture = ((0, hU.l)(this, hp), new Tu("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, qu.set(this, (0, hU.l)(this, Ep, void 0)), this._fuzzWeight = ((0, hU.l)(this, yp), new Ou("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Cu.set(this, (0, hU.l)(this, cp, void 0)), this._fuzzWeightTexture = ((0, hU.l)(this, zp), new Tu("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), vu.set(this, (0, hU.l)(this, Jp, void 0)), this._fuzzColor = ((0, hU.l)(this, Sp), new Ou("fuzz_color", OU.c.White(), "vFuzzColor", 3, 0)), iu.set(this, (0, hU.l)(this, Zp, void 0)), this._fuzzColorTexture = ((0, hU.l)(this, jp), new Tu("fuzz_color", "fuzzColor", "FUZZ_COLOR")), su.set(this, (0, hU.l)(this, Qp, void 0)), this._fuzzRoughness = ((0, hU.l)(this, rp), new Ou("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), hu.set(this, (0, hU.l)(this, Ip, void 0)), this._fuzzRoughnessTexture = ((0, hU.l)(this, kp), new Tu("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Eu.set(this, (0, hU.l)(this, Bp, void 0)), this._geometryThinWalled = ((0, hU.l)(this, Mp), new Ou("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), yu.set(this, (0, hU.l)(this, Xp, void 0)), this._geometryNormalTexture = ((0, hU.l)(this, Rp), new Tu("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), cu.set(this, (0, hU.l)(this, fp, void 0)), this._geometryTangent = ((0, hU.l)(this, lp), new Ou("geometry_tangent", new kU.n(1, 0), "vSpecularAnisotropy", 3, 0)), zu.set(this, (0, hU.l)(this, Op, void 0)), this._geometryTangentTexture = ((0, hU.l)(this, Tp), new Tu("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), Ju.set(this, (0, hU.l)(this, Hp, void 0)), this._geometryCoatNormalTexture = ((0, hU.l)(this, mp), new Tu("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Su.set(this, (0, hU.l)(this, wp, void 0)), this._geometryCoatTangent = ((0, hU.l)(this, Yp), new Ou("geometry_coat_tangent", new kU.n(1, 0), "vGeometryCoatTangent", 2, 0)), Zu.set(this, (0, hU.l)(this, Vp, void 0)), this._geometryCoatTangentTexture = ((0, hU.l)(this, Dp), new Tu("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), ju.set(this, (0, hU.l)(this, Un, void 0)), this._geometryOpacity = ((0, hU.l)(this, un), new Ou("geometry_opacity", 1, "vBaseColor", 4, 3)), Qu.set(this, (0, hU.l)(this, Fn, void 0)), this._geometryOpacityTexture = ((0, hU.l)(this, tn), new Tu("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), ru.set(this, (0, hU.l)(this, an, void 0)), this._geometryThickness = ((0, hU.l)(this, gn), new Ou("geometry_thickness", 0, "vGeometryThickness", 1, 0)), Iu.set(this, (0, hU.l)(this, pn, void 0)), this._geometryThicknessTexture = ((0, hU.l)(this, nn), new Tu("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), ku.set(this, (0, hU.l)(this, Nn, void 0)), this._emissionLuminance = ((0, hU.l)(this, dn), new Ou("emission_luminance", 1, "vLightingIntensity", 4, 1)), Bu.set(this, (0, hU.l)(this, An, void 0)), this._emissionColor = ((0, hU.l)(this, Wn), new Ou("emission_color", OU.c.Black(), "vEmissionColor", 3)), Xu.set(this, (0, hU.l)(this, Kn, void 0)), this._emissionColorTexture = ((0, hU.l)(this, xn), new Tu("emission_color", "emissionColor", "EMISSION_COLOR")), fu.set(this, (0, hU.l)(this, Ln, void 0)), this._thinFilmWeight = ((0, hU.l)(this, en), new Ou("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), Hu.set(this, (0, hU.l)(this, bn, void 0)), this._thinFilmWeightTexture = ((0, hU.l)(this, qn), new Tu("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), mu.set(this, (0, hU.l)(this, Cn, void 0)), this._thinFilmThickness = ((0, hU.l)(this, vn), new Ou("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), Vu.set(this, (0, hU.l)(this, sn, void 0)), this._thinFilmThicknessMin = ((0, hU.l)(this, Gn), new Ou("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), Du.set(this, (0, hU.l)(this, Pn, void 0)), this._thinFilmThicknessTexture = ((0, hU.l)(this, hn), new Tu("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), UF.set(this, (0, hU.l)(this, En, void 0)), this._thinFilmIor = ((0, hU.l)(this, yn), new Ou("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), uF.set(this, (0, hU.l)(this, cn, void 0)), this._ambientOcclusionTexture = ((0, hU.l)(this, zn), new Tu("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = UU.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, FF.set(this, (0, hU.l)(this, Jn, 1)), tF.set(this, ((0, hU.l)(this, Sn), (0, hU.l)(this, Zn, 1))), aF.set(this, ((0, hU.l)(this, jn), (0, hU.l)(this, Qn, !1))), gF.set(this, ((0, hU.l)(this, rn), (0, hU.l)(this, In, !1))), pF.set(this, ((0, hU.l)(this, kn), (0, hU.l)(this, Bn, .4))), nF.set(this, ((0, hU.l)(this, Mn), (0, hU.l)(this, Xn, !1))), NF.set(this, ((0, hU.l)(this, Rn), (0, hU.l)(this, fn, !1))), dF.set(this, ((0, hU.l)(this, On), (0, hU.l)(this, Tn, !1))), AF.set(this, ((0, hU.l)(this, Hn), (0, hU.l)(this, mn, !1))), oF.set(this, ((0, hU.l)(this, wn), (0, hU.l)(this, Yn, !1))), WF.set(this, ((0, hU.l)(this, Vn), (0, hU.l)(this, Dn, .05))), KF.set(this, ((0, hU.l)(this, UN), (0, hU.l)(this, uN, !1))), xF.set(this, ((0, hU.l)(this, FN), (0, hU.l)(this, tN, !1))), LF.set(this, ((0, hU.l)(this, aN), (0, hU.l)(this, gN, 4))), eF.set(this, ((0, hU.l)(this, pN), (0, hU.l)(this, nN, !1))), bF.set(this, ((0, hU.l)(this, NN), (0, hU.l)(this, dN, !1))), qF.set(this, ((0, hU.l)(this, AN), (0, hU.l)(this, oN, !1))), CF.set(this, ((0, hU.l)(this, WN), (0, hU.l)(this, KN, !1))), vF.set(this, ((0, hU.l)(this, xN), (0, hU.l)(this, LN, !1))), iF.set(this, ((0, hU.l)(this, eN), (0, hU.l)(this, bN, null))), sF.set(this, ((0, hU.l)(this, qN), (0, hU.l)(this, CN, !1))), GF.set(this, ((0, hU.l)(this, vN), (0, hU.l)(this, iN, !1))), PF.set(this, ((0, hU.l)(this, sN), (0, hU.l)(this, GN, !0))), hF.set(this, ((0, hU.l)(this, PN), (0, hU.l)(this, hN, !0))), EF.set(this, ((0, hU.l)(this, EN), (0, hU.l)(this, yN, !1))), yF.set(this, ((0, hU.l)(this, cN), (0, hU.l)(this, zN, !1))), this._lightingInfos = ((0, hU.l)(this, JN), new kU.s(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = gU.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new cU.g(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, cF.set(this, (0, hU.l)(this, SN, 0)), this.debugLimit = ((0, hU.l)(this, ZN), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = gU.c.MATERIAL_OPAQUE, this.vY() && !this.vY()?.uL().isWebGPU && this.vY().uL().zL < 2 && yU.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), UU._noiseTextures[this.vY().uniqueId] || (UU._noiseTextures[this.vY().uniqueId] = new zU.h(Pu.i.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.vY(), !1, !0, 1), this.vY().EY.addOnce((() => {
              UU._noiseTextures[this.vY().uniqueId]?.dispose(), delete UU._noiseTextures[this.vY().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), wU.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), wU.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = rU(this.vY()), this._environmentFuzzBRDFTexture = QU(this.vY()), this.prePassConfiguration = new lU.d, this._propertyList = {};
            for (const UU of Object.getOwnPropertyNames(this)) {
              const uU = this[UU];
              uU instanceof Ou && (this._propertyList[UU] = uU)
            }
            Object.keys(this._propertyList).forEach((UU => {
              const uU = this._propertyList[UU];
              let FU = this._uniformsList[uU.targetUniformName];
              FU ? FU.numComponents !== uU.targetUniformComponentNum ? yU.c.Error(`Uniform ${uU.targetUniformName} already exists of size ${FU.numComponents}, but trying to set it to ${uU.targetUniformComponentNum}.`) : FU.requiredDefine !== uU.requiredDefine && (FU.requiredDefine = void 0) : (FU = new lu(uU.targetUniformName, uU.targetUniformComponentNum), FU.requiredDefine = uU.requiredDefine, this._uniformsList[uU.targetUniformName] = FU), "" === FU.firstLinkedKey && (FU.firstLinkedKey = uU.name), FU.linkedProperties[uU.name] = uU
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const UU of Object.getOwnPropertyNames(this)) {
              const uU = this[UU];
              uU instanceof Tu && (this._samplersList[UU] = uU)
            }
            for (const UU in this._samplersList) {
              const uU = this._samplersList[UU].textureDefine;
              this._samplerDefines[uU] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[uU + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[uU + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(wU.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(wU.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(UU) {
            this._transparencyMode !== UU && (this._transparencyMode = UU, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== gU.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(UU) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(UU)
          }
          clone(uU) {
            let FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aU = Gu.b.Clone((() => new UU(uU, this.vY())), this, {
              cloneTexturesOnlyOnce: FU
            });
            return aU.id = uU, aU.name = uU, this.stencil.copyTo(aU.stencil), this._clonePlugins(aU, tU), aU
          }
          serialize() {
            const UU = super.serialize();
            return UU.customType = "BABYLON.OpenPBRMaterial", UU
          }
          static Parse(uU, FU, tU) {
            const aU = Gu.b.Parse((() => new UU(uU.name, FU)), uU, FU, tU);
            return uU.stencil && aU.stencil.parse(uU.stencil, FU, tU), gU.c._ParsePlugins(uU, aU, FU, tU), aU
          }
          forceCompilation(UU, uU, FU) {
            const tU = {
              clipPlane: !1,
              useInstances: !1,
              ...FU
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const FU = new wu({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                aU = this._prepareEffect(UU, UU, FU, void 0, void 0, tU.useInstances, tU.clipPlane);
              this._onEffectCreatedObservable && (Ru.effect = aU, Ru.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Ru)), aU.isReady() ? uU && uU(this) : aU.onCompileObservable.add((() => {
                uU && uU(this)
              }))
            })()
          }
          isReadyForSubMesh(uU, FU, tU) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aU = FU._drawWrapper;
            if (aU.effect && this.isFrozen && aU._wasPreviouslyReady && aU._wasPreviouslyUsingInstances === tU) return !0;
            FU.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), FU.materialDefines = new wu({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const gU = FU.materialDefines;
            if (this._isReadyForSubMesh(FU)) return !0;
            const pU = this.vY(),
              nU = pU.uL();
            if (gU._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, pU.texturesEnabled)) {
              for (const UU in this._samplersList) {
                const uU = this._samplersList[UU];
                if (uU.value && !uU.value.isReadyOrNotBlocking()) return !1
              }
              const uU = this._getRadianceTexture();
              if (uU && wU.e.ReflectionTextureEnabled) {
                if (!uU.isReadyOrNotBlocking()) return !1;
                if (uU.irradianceTexture) {
                  if (!uU.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!uU.sphericalPolynomial && uU.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && wU.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && wU.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && wU.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (UU._noiseTextures[pU.uniqueId] && !UU._noiseTextures[pU.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = gU, this._eventInfo.subMesh = FU, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (gU._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (gU.AREALIGHTUSED)
              for (let UU = 0; UU < uU.lightSources.length; UU++)
                if (!uU.lightSources[UU]._isReady()) return !1;
            if (nU.getCaps().standardDerivatives || uU.isVerticesDataPresent(BU.n.NormalKind) || (uU.createNormals(!0), yU.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + uU.name)), !(0, VU.c)(pU, uU, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const NU = FU.effect,
              dU = gU._areLightsDisposed,
              AU = this._prepareEffect(uU, FU.getRenderingMesh(), gU, this.onCompiled, this.onError, tU, null);
            let oU = !1;
            if (AU)
              if (this._onEffectCreatedObservable && (Ru.effect = AU, Ru.subMesh = FU, this._onEffectCreatedObservable.notifyObservers(Ru)), this.allowShaderHotSwapping && NU && !AU.isReady()) {
                if (gU.markAsUnprocessed(), oU = this.isFrozen, dU) return gU._areLightsDisposed = !0, !1
              } else pU.resetCachedMaterial(), FU.setEffect(AU, gU, this._materialContext);
            return !(!FU.effect || !FU.effect.isReady()) && (gU._renderId = pU.getRenderId(), aU._wasPreviouslyReady = !oU, aU._wasPreviouslyUsingInstances = !!tU, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const UU = this._uniformBuffer;
            UU.addUniform("vTangentSpaceParams", 2), UU.addUniform("vLightingIntensity", 4), UU.addUniform("pointSize", 1), UU.addUniform("vDebugMode", 2), UU.addUniform("renderTargetSize", 2), UU.addUniform("cameraInfo", 4), UU.addUniform("vTextureRepetitionHexTilingParams", 4), UU.addUniform("backgroundRefractionMatrix", 16), UU.addUniform("vBackgroundRefractionInfos", 3), (0, VU.pb)(UU, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((uU => {
              UU.addUniform(uU.name, uU.numComponents)
            })), Object.values(this._samplersList).forEach((uU => {
              UU.addUniform(uU.samplerInfoName, 2), UU.addUniform(uU.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(UU, uU, FU, tU) {
            if (0 === this.geometryThickness) UU.updateFloat("vGeometryThickness", 0);
            else {
              tU.getRenderingMesh().getWorldMatrix().decompose(kU.m.tL[0]);
              const uU = Math.max(Math.abs(kU.m.tL[0].x), Math.abs(kU.m.tL[0].y), Math.abs(kU.m.tL[0].z));
              UU.updateFloat("vGeometryThickness", this.geometryThickness * uU)
            }
          }
          bindForSubMesh(uU, FU, tU) {
            const aU = this.vY(),
              gU = tU.materialDefines;
            if (!gU) return;
            const pU = tU.effect;
            if (!pU) return;
            this._activeEffect = pU, FU.getMeshUniformBuffer().bindToEffect(pU, "Mesh"), FU.transferToEffect(uU);
            const nU = aU.uL();
            this._uniformBuffer.bindToEffect(pU, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aU, FU, uU, this.isFrozen), Ku.d.Bind(nU.currentRenderPassId, this._activeEffect, FU, uU, this);
            const NU = aU.activeCamera;
            NU ? this._uniformBuffer.updateFloat4("cameraInfo", NU.minZ, NU.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const dU = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", dU[0], dU[1], dU[2], dU[3]), this._eventInfo.subMesh = tU, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), gU.OBJECTSPACE_NORMALMAP && (uU.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const AU = this._mustRebind(aU, pU, tU, FU.visibility),
              oU = nU._features.needToAlwaysBindUniformBuffers;
            (0, VU.d)(FU, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, ou.b)(this._activeEffect, this._vertexPullingMetadata);
            const WU = this._uniformBuffer;
            if (AU) {
              this.bindViewProjection(pU);
              const uU = this._getRadianceTexture();
              if (!WU.useUbo || !this.isFrozen || !WU.isSync || tU._drawWrapper._forceRebindOnNextCall) {
                if (aU.texturesEnabled) {
                  for (const UU in this._samplersList) {
                    const uU = this._samplersList[UU];
                    uU.value && (WU.updateFloat2(uU.samplerInfoName, uU.value.coordinatesIndex, uU.value.level), (0, VU.x)(uU.value, WU, uU.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (aU._mirroredCameraPosition ? WU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : WU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, VU.h)(aU, gU, WU, OU.c.White(), uU, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && WU.updateFloat("pointSize", this.pointSize);
                const UU = this._uniformsArray;
                for (let uU = 0, FU = UU.length; uU < FU; uU++) {
                  const FU = UU[uU];
                  (void 0 === FU.requiredDefine || gU[FU.requiredDefine]) && (4 === FU.numComponents ? (FU.populateVectorFromLinkedProperties(kU.m.Vector4[0]), WU.updateVector4(FU.name, kU.m.Vector4[0])) : 3 === FU.numComponents ? (FU.populateVectorFromLinkedProperties(kU.m.tL[0]), WU.updateVector3(FU.name, kU.m.tL[0])) : 2 === FU.numComponents ? (FU.populateVectorFromLinkedProperties(kU.m.Vector2[0]), WU.updateFloat2(FU.name, kU.m.Vector2[0].x, kU.m.Vector2[0].y)) : 1 === FU.numComponents && WU.updateFloat(FU.name, FU.linkedProperties[FU.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * aU.environmentIntensity, this._lightingInfos.w = 1, WU.updateVector4("vLightingIntensity", this._lightingInfos), WU.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (aU.texturesEnabled) {
                for (const UU in this._samplersList) {
                  const uU = this._samplersList[UU];
                  uU.value && WU.setTexture(uU.samplerName, uU.value)
                }
                if ((0, VU.i)(aU, gU, WU, uU, this.realTimeFiltering), gU.ENVIRONMENTBRDF && WU.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), gU.FUZZENVIRONMENTBRDF && WU.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), gU.REFRACTED_BACKGROUND && (WU.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), WU.cFU("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), kU.m.tL[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), WU.updateVector3("vBackgroundRefractionInfos", kU.m.tL[1])), (gU.ANISOTROPIC || gU.FUZZ || gU.REFRACTED_BACKGROUND || gU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && WU.setTexture("blueNoiseSampler", UU._noiseTextures[this.vY().uniqueId]), gU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const UU = this.sssIrradianceTexture.getSize().width,
                    uU = this.sssIrradianceTexture.getSize().height;
                  WU.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), WU.setTexture("sceneDepthSampler", this.sssDepthTexture), WU.updateFloat2("renderTargetSize", UU, uU)
                }
              }
              this.vY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(FU) && this.vY().depthPeelingRenderer.bind(pU), this._eventInfo.subMesh = tU, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Au.g)(this._activeEffect, this, aU), this.bindEyePosition(pU)
            } else oU && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, aU, aU.uL(), tU), !AU && this.isFrozen && !oU || !aU.lightsEnabled || this._disableLighting || (0, VU.m)(aU, FU, this._activeEffect, gU, this._maxSimultaneousLights), !AU && this.isFrozen || (this.bindView(pU), (0, VU.e)(aU, FU, this._activeEffect, !0), gU.NUM_MORPH_INFLUENCERS && (0, VU.r)(FU, this._activeEffect), gU.BAKED_VERTEX_ANIMATION_TEXTURE && FU.bakedVertexAnimationManager?.bind(pU, gU.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, VU.p)(gU, this._activeEffect, aU)), this._afterBind(FU, this._activeEffect, tU), WU.update()
          }
          getAnimatables() {
            const UU = super.getAnimatables();
            for (const uU in this._samplersList) {
              const FU = this._samplersList[uU];
              FU.value && FU.value.animations && FU.value.animations.length > 0 && UU.push(FU.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && UU.push(this._radianceTexture), UU
          }
          getActiveTextures() {
            const UU = super.getActiveTextures();
            for (const uU in this._samplersList) {
              const FU = this._samplersList[uU];
              FU.value && UU.push(FU.value)
            }
            return this._radianceTexture && UU.push(this._radianceTexture), UU
          }
          hasTexture(UU) {
            if (super.hasTexture(UU)) return !0;
            for (const uU in this._samplersList) {
              if (this._samplersList[uU].value === UU) return !0
            }
            return this._radianceTexture === UU
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(UU, uU) {
            if (this._breakShaderLoadedCheck = !0, uU) {
              this._environmentBRDFTexture && this.vY().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.vY().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const UU in this._samplersList) {
                const uU = this._samplersList[UU];
                uU.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(UU, uU)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.vY().environmentTexture
          }
          _prepareEffect(uU, FU, tU) {
            let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(uU, FU, tU, pU, nU), !tU.isDirty) return null;
            tU.markAsProcessed();
            const NU = this.vY().uL(),
              dU = new YU.e;
            let AU = 0;
            tU.USESPHERICALINVERTEX && dU.addFallback(AU++, "USESPHERICALINVERTEX"), tU.FOG && dU.addFallback(AU, "FOG"), tU.SPECULARAA && dU.addFallback(AU, "SPECULARAA"), tU.POINTSIZE && dU.addFallback(AU, "POINTSIZE"), tU.LOGARITHMICDEPTH && dU.addFallback(AU, "LOGARITHMICDEPTH"), tU.PARALLAX && dU.addFallback(AU, "PARALLAX"), tU.PARALLAX_RHS && dU.addFallback(AU, "PARALLAX_RHS"), tU.PARALLAXOCCLUSION && dU.addFallback(AU++, "PARALLAXOCCLUSION"), tU.ENVIRONMENTBRDF && dU.addFallback(AU++, "ENVIRONMENTBRDF"), tU.TANGENT && dU.addFallback(AU++, "TANGENT"), AU = (0, VU.y)(tU, dU, this._maxSimultaneousLights, AU), tU.SPECULARTERM && dU.addFallback(AU++, "SPECULARTERM"), tU.USESPHERICALFROMREFLECTIONMAP && dU.addFallback(AU++, "USESPHERICALFROMREFLECTIONMAP"), tU.USEIRRADIANCEMAP && dU.addFallback(AU++, "USEIRRADIANCEMAP"), tU.NORMAL && dU.addFallback(AU++, "NORMAL"), tU.VERTEXCOLOR && dU.addFallback(AU++, "VERTEXCOLOR"), tU.MORPHTARGETS && dU.addFallback(AU++, "MORPHTARGETS"), tU.MULTIVIEW && dU.addFallback(0, "MULTIVIEW");
            const oU = [BU.n.PositionKind];
            tU.NORMAL && oU.push(BU.n.NormalKind), tU.TANGENT && oU.push(BU.n.TangentKind);
            for (let UU = 1; UU <= 6; ++UU) tU["UV" + UU] && oU.push(`uv${1===UU?"":UU}`);
            tU.VERTEXCOLOR && oU.push(BU.n.ColorKind), (0, VU.F)(oU, uU, tU, dU), (0, VU.J)(oU, tU), (0, VU.K)(oU, uU, tU), (0, VU.C)(oU, uU, tU);
            let WU = "openpbr";
            const KU = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const UU in this._uniformsList) KU.push(UU);
            const xU = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            tU.FUZZENVIRONMENTBRDF && xU.push("environmentFuzzBrdfSampler"), tU.REFRACTED_BACKGROUND && xU.push("backgroundRefractionSampler"), (tU.ANISOTROPIC || tU.FUZZ || tU.REFRACTED_BACKGROUND || tU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && xU.push("blueNoiseSampler"), tU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (xU.push("sceneIrradianceSampler"), xU.push("sceneDepthSampler"));
            for (const UU in this._samplersList) {
              const uU = this._samplersList[UU];
              xU.push(uU.samplerName), KU.push(uU.samplerInfoName), KU.push(uU.samplerMatrixName)
            }(0, VU.tb)(KU, xU, !0);
            const LU = ["Material", "Scene", "Mesh"],
              eU = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: tU.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = dU, this._eventInfo.fallbackRank = AU, this._eventInfo.defines = tU, this._eventInfo.uniforms = KU, this._eventInfo.attributes = oU, this._eventInfo.samplers = xU, this._eventInfo.uniformBuffersNames = LU, this._eventInfo.customCode = void 0, this._eventInfo.mesh = uU, this._eventInfo.indexParameters = eU, this._callbackPluginEventGeneric(128, this._eventInfo), Ku.d.AddUniformsAndSamplers(KU, xU), lU.d.AddUniforms(KU), lU.d.AddSamplers(xU), (0, Au.e)(KU), this._useVertexPulling) {
              const UU = FU?.geometry;
              UU && (this._vertexPullingMetadata = (0, ou.e)(UU), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((UU, uU) => {
                KU.push(`vp_${uU}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            HU.e && (HU.e.PrepareUniforms(KU, tU), HU.e.PrepareSamplers(xU, tU)), (0, VU.vb)({
              uniformsNames: KU,
              uniformBuffersNames: LU,
              samplers: xU,
              defines: tU,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const bU = {};
            this.customShaderNameResolve && (WU = this.customShaderNameResolve(WU, KU, LU, xU, tU, oU, bU));
            const qU = tU.toString(),
              CU = NU.createEffect(WU, {
                attributes: oU,
                uniformsNames: KU,
                uniformBuffersNames: LU,
                samplers: xU,
                defines: qU,
                fallbacks: dU,
                onCompiled: aU,
                onError: gU,
                indexParameters: eU,
                processFinalCode: bU.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: tU.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: UU._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, NU);
            return this._eventInfo.customCode = void 0, CU
          }
          _prepareDefines(uU, FU, tU) {
            let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              pU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const nU = FU.hasThinInstances,
              NU = this.vY(),
              dU = NU.uL();
            (0, VU.Y)(NU, uU, tU, !0, this._maxSimultaneousLights, this._disableLighting), tU._needNormals = !0, (0, VU.gb)(NU, tU);
            const AU = this.needAlphaBlendingForMesh(uU) && this.vY().useOrderIndependentTransparency;
            if ((0, VU.nb)(NU, tU, this.canRenderToMRT && !AU), (0, VU.jb)(NU, tU, AU), Ku.d.PrepareDefines(dU.currentRenderPassId, uU, tU), tU._areTexturesDirty) {
              tU._needUVs = !1;
              for (let UU = 1; UU <= 6; ++UU) tU["MAINUV" + UU] = !1;
              if (NU.texturesEnabled) {
                for (const FU in this._samplersList) {
                  const UU = this._samplersList[FU];
                  UU.value ? ((0, VU.$)(UU.value, tU, UU.textureDefine), tU[UU.textureDefine + "_GAMMA"] = UU.value.gammaSpace) : tU[UU.textureDefine] = !1
                }
                const UU = this._getRadianceTexture(),
                  uU = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || dU.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, VU.X)(NU, UU, tU, this.realTimeFiltering, this.realTimeFilteringQuality, !uU), this._baseMetalnessTexture && (tU.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), tU.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, tU.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, tU.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, tU.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, tU.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, tU.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, tU.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, tU.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, tU.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, tU.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, tU.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && wU.e.DiffuseTextureEnabled ? (tU.PARALLAX = !0, tU.PARALLAX_RHS = NU.useRightHandedSystem, tU.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tU.PARALLAX = !1, tU.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tU.PARALLAX = !1, tU.PARALLAX_RHS = !1, tU.PARALLAXOCCLUSION = !1, tU.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && wU.e.ReflectionTextureEnabled ? (tU.ENVIRONMENTBRDF = !0, tU.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tU.ENVIRONMENTBRDF = !1, tU.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? tU.FUZZENVIRONMENTBRDF = !0 : tU.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  tU.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && wU.e.RefractionTextureEnabled, tU.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, tU.REFRACTED_LIGHTS = !0;
                  const UU = this._getRadianceTexture();
                  UU ? (tU.REFRACTED_ENVIRONMENT = wU.e.RefractionTextureEnabled, tU.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.vY().useRightHandedSystem ? !UU.invertZ : UU.invertZ, tU.REFRACTED_ENVIRONMENT_LOCAL_CUBE = UU.isCube && UU.boundingBoxSize) : tU.REFRACTED_ENVIRONMENT = !1
                } else tU.REFRACTED_BACKGROUND = !1, tU.REFRACTED_LIGHTS = !1, tU.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? tU.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : tU.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === gU.c.LIGHTFALLOFF_STANDARD ? (tU.USEPHYSICALLIGHTFALLOFF = !1, tU.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === gU.c.LIGHTFALLOFF_GLTF ? (tU.USEPHYSICALLIGHTFALLOFF = !1, tU.USEGLTFLIGHTFALLOFF = !0) : (tU.USEPHYSICALLIGHTFALLOFF = !0, tU.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? tU.TWOSIDEDLIGHTING = !0 : tU.TWOSIDEDLIGHTING = !1, tU.MIRRORED = !!NU._mirroredCameraPosition, tU.SPECULARAA = dU.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(tU._areTexturesDirty || tU._areMiscDirty) && (tU.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tU.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tU.ALPHABLEND = this.needAlphaBlendingForMesh(uU)), tU._areTexturesDirty && (tU.TEXTURE_REPETITION_MODE = dU.version > 1 || dU.isWebGPU ? this.textureRepetitionMode : 0), tU._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tU), tU.FORCENORMALFORWARD = this._forceNormalForward, tU.RADIANCEOCCLUSION = this._useRadianceOcclusion, tU.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && UU._noiseTextures[NU.uniqueId] && wU.e.ReflectionTextureEnabled ? (tU.ANISOTROPIC = !0, uU.isVerticesDataPresent(BU.n.TangentKind) || (tU._needUVs = !0, tU.MAINUV1 = !0), this._useGltfStyleAnisotropy && (tU.USE_GLTF_STYLE_ANISOTROPY = !0), tU.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, tU.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (tU.ANISOTROPIC = !1, tU.USE_GLTF_STYLE_ANISOTROPY = !1, tU.ANISOTROPIC_BASE = !1, tU.ANISOTROPIC_COAT = !1), tU.THIN_FILM = this.thinFilmWeight > 0, tU.IRIDESCENCE = this.thinFilmWeight > 0, tU.DISPERSION = this.transmissionDispersionScale > 0, tU.SCATTERING = this.hasScattering;
            if (tU.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, tU.TRANSMISSION_SLAB = this.transmissionWeight > 0, tU.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, tU.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !tU.PREPASS && (tU.SUBSURFACE_SLAB || tU.TRANSMISSION_SLAB_VOLUME)) {
              let UU = !1;
              if (!this.sssIrradianceTexture && NU.geometryBufferRenderer) {
                const uU = NU.geometryBufferRenderer.getTextureIndex(Mu.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = NU.geometryBufferRenderer.getGBuffer().textures[uU], UU = !0
              }
              if (!this.sssDepthTexture && NU.geometryBufferRenderer) {
                const uU = NU.geometryBufferRenderer.getTextureIndex(Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = NU.geometryBufferRenderer.getGBuffer().textures[uU], UU = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (tU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, UU && (tU.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            tU.FUZZ = this.fuzzWeight > 0 && wU.e.ReflectionTextureEnabled, tU.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, tU.FUZZ ? (uU.isVerticesDataPresent(BU.n.TangentKind) || (tU._needUVs = !0, tU.MAINUV1 = !0), this._environmentFuzzBRDFTexture = QU(this.vY()), tU.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, tU.FUZZENVIRONMENTBRDF = !1, tU.FUZZ_IBL_SAMPLES = 0), tU._areMiscDirty && ((0, VU.db)(uU, NU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(uU), tU, this._applyDecalMapAfterDetailMap, this._useVertexPulling, FU, this._isVertexOutputInvariant), tU.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !uU.isVerticesDataPresent(BU.n.NormalKind), tU.DEBUGMODE = this._debugMode), (0, VU.V)(NU, dU, this, tU, !!aU, pU, nU), this._eventInfo.defines = tU, this._eventInfo.mesh = uU, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, VU.R)(uU, tU, !0, !0, !0, this._transparencyMode !== gU.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, uU = new WeakMap, tU = new WeakMap, aU = new WeakMap, pU = new WeakMap, nU = new WeakMap, NU = new WeakMap, dU = new WeakMap, AU = new WeakMap, oU = new WeakMap, WU = new WeakMap, KU = new WeakMap, xU = new WeakMap, LU = new WeakMap, eU = new WeakMap, bU = new WeakMap, qU = new WeakMap, CU = new WeakMap, vU = new WeakMap, iU = new WeakMap, sU = new WeakMap, GU = new WeakMap, PU = new WeakMap, JU = new WeakMap, SU = new WeakMap, ZU = new WeakMap, jU = new WeakMap, IU = new WeakMap, MU = new WeakMap, XU = new WeakMap, RU = new WeakMap, fU = new WeakMap, TU = new WeakMap, mU = new WeakMap, DU = new WeakMap, Uu = new WeakMap, uu = new WeakMap, Fu = new WeakMap, tu = new WeakMap, au = new WeakMap, gu = new WeakMap, pu = new WeakMap, nu = new WeakMap, Nu = new WeakMap, du = new WeakMap, xu = new WeakMap, Lu = new WeakMap, eu = new WeakMap, bu = new WeakMap, qu = new WeakMap, Cu = new WeakMap, vu = new WeakMap, iu = new WeakMap, su = new WeakMap, hu = new WeakMap, Eu = new WeakMap, yu = new WeakMap, cu = new WeakMap, zu = new WeakMap, Ju = new WeakMap, Su = new WeakMap, Zu = new WeakMap, ju = new WeakMap, Qu = new WeakMap, ru = new WeakMap, Iu = new WeakMap, ku = new WeakMap, Bu = new WeakMap, Xu = new WeakMap, fu = new WeakMap, Hu = new WeakMap, mu = new WeakMap, Vu = new WeakMap, Du = new WeakMap, UF = new WeakMap, uF = new WeakMap, FF = new WeakMap, tF = new WeakMap, aF = new WeakMap, gF = new WeakMap, pF = new WeakMap, nF = new WeakMap, NF = new WeakMap, dF = new WeakMap, AF = new WeakMap, oF = new WeakMap, WF = new WeakMap, KF = new WeakMap, xF = new WeakMap, LF = new WeakMap, eF = new WeakMap, bF = new WeakMap, qF = new WeakMap, CF = new WeakMap, vF = new WeakMap, iF = new WeakMap, sF = new WeakMap, GF = new WeakMap, PF = new WeakMap, hF = new WeakMap, EF = new WeakMap, yF = new WeakMap, cF = new WeakMap, (() => {
          const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sa[Symbol.metadata] ?? null) : void 0;
          zF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], JF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], SF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], jF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], QF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], rF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], IF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], kF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], BF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], MF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], XF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], RF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], fF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], lF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], OF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], TF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], HF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], mF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], wF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], YF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], VF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], DF = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ft = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], tt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], pt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Nt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], At = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], et = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], bt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ct = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], vt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], it = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], st = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ht = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Et = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], St = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Zt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], It = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Bt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Xt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ht = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], wt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Yt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], Ua = [(0, EU.b)("_markAllSubMeshesAsTexturesDirty")], ua = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Fa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ta = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], aa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], ga = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], pa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], na = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Na = [(0, EU.K)()], da = [(0, EU.K)()], Aa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], oa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Wa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ka = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], xa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsLightsDirty")], La = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ea = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsLightsDirty")], ba = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], qa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ca = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], va = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ia = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], sa = [(0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ga = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Pa = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ha = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ea = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ya = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], ca = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], za = [(0, EU.e)("_markAllSubMeshesAsMiscDirty")], Ja = [(0, EU.K)()], (0, hU.j)(UU, null, zF, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseWeight" in UU,
              get: UU => UU.baseWeight,
              set: (UU, uU) => {
                UU.baseWeight = uU
              }
            },
            metadata: uU
          }, ja, Qa), (0, hU.j)(UU, null, JF, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseWeightTexture" in UU,
              get: UU => UU.baseWeightTexture,
              set: (UU, uU) => {
                UU.baseWeightTexture = uU
              }
            },
            metadata: uU
          }, ra, Ia), (0, hU.j)(UU, null, SF, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseColor" in UU,
              get: UU => UU.baseColor,
              set: (UU, uU) => {
                UU.baseColor = uU
              }
            },
            metadata: uU
          }, ka, Ba), (0, hU.j)(UU, null, ZF, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseColorTexture" in UU,
              get: UU => UU.baseColorTexture,
              set: (UU, uU) => {
                UU.baseColorTexture = uU
              }
            },
            metadata: uU
          }, Ma, Xa), (0, hU.j)(UU, null, jF, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseDiffuseRoughness" in UU,
              get: UU => UU.baseDiffuseRoughness,
              set: (UU, uU) => {
                UU.baseDiffuseRoughness = uU
              }
            },
            metadata: uU
          }, Ra, fa), (0, hU.j)(UU, null, QF, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseDiffuseRoughnessTexture" in UU,
              get: UU => UU.baseDiffuseRoughnessTexture,
              set: (UU, uU) => {
                UU.baseDiffuseRoughnessTexture = uU
              }
            },
            metadata: uU
          }, la, Oa), (0, hU.j)(UU, null, rF, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseMetalness" in UU,
              get: UU => UU.baseMetalness,
              set: (UU, uU) => {
                UU.baseMetalness = uU
              }
            },
            metadata: uU
          }, Ta, Ha), (0, hU.j)(UU, null, IF, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "baseMetalnessTexture" in UU,
              get: UU => UU.baseMetalnessTexture,
              set: (UU, uU) => {
                UU.baseMetalnessTexture = uU
              }
            },
            metadata: uU
          }, ma, wa), (0, hU.j)(UU, null, kF, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularWeight" in UU,
              get: UU => UU.specularWeight,
              set: (UU, uU) => {
                UU.specularWeight = uU
              }
            },
            metadata: uU
          }, Ya, Va), (0, hU.j)(UU, null, BF, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularWeightTexture" in UU,
              get: UU => UU.specularWeightTexture,
              set: (UU, uU) => {
                UU.specularWeightTexture = uU
              }
            },
            metadata: uU
          }, Da, Ug), (0, hU.j)(UU, null, MF, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularColor" in UU,
              get: UU => UU.specularColor,
              set: (UU, uU) => {
                UU.specularColor = uU
              }
            },
            metadata: uU
          }, ug, Fg), (0, hU.j)(UU, null, XF, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularColorTexture" in UU,
              get: UU => UU.specularColorTexture,
              set: (UU, uU) => {
                UU.specularColorTexture = uU
              }
            },
            metadata: uU
          }, tg, ag), (0, hU.j)(UU, null, RF, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularRoughness" in UU,
              get: UU => UU.specularRoughness,
              set: (UU, uU) => {
                UU.specularRoughness = uU
              }
            },
            metadata: uU
          }, gg, pg), (0, hU.j)(UU, null, fF, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularRoughnessTexture" in UU,
              get: UU => UU.specularRoughnessTexture,
              set: (UU, uU) => {
                UU.specularRoughnessTexture = uU
              }
            },
            metadata: uU
          }, ng, Ng), (0, hU.j)(UU, null, lF, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularRoughnessAnisotropy" in UU,
              get: UU => UU.specularRoughnessAnisotropy,
              set: (UU, uU) => {
                UU.specularRoughnessAnisotropy = uU
              }
            },
            metadata: uU
          }, dg, Ag), (0, hU.j)(UU, null, OF, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularRoughnessAnisotropyTexture" in UU,
              get: UU => UU.specularRoughnessAnisotropyTexture,
              set: (UU, uU) => {
                UU.specularRoughnessAnisotropyTexture = uU
              }
            },
            metadata: uU
          }, og, Wg), (0, hU.j)(UU, null, TF, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularIor" in UU,
              get: UU => UU.specularIor,
              set: (UU, uU) => {
                UU.specularIor = uU
              }
            },
            metadata: uU
          }, Kg, xg), (0, hU.j)(UU, null, HF, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionWeight" in UU,
              get: UU => UU.transmissionWeight,
              set: (UU, uU) => {
                UU.transmissionWeight = uU
              }
            },
            metadata: uU
          }, Lg, eg), (0, hU.j)(UU, null, mF, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionWeightTexture" in UU,
              get: UU => UU.transmissionWeightTexture,
              set: (UU, uU) => {
                UU.transmissionWeightTexture = uU
              }
            },
            metadata: uU
          }, bg, qg), (0, hU.j)(UU, null, wF, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionColor" in UU,
              get: UU => UU.transmissionColor,
              set: (UU, uU) => {
                UU.transmissionColor = uU
              }
            },
            metadata: uU
          }, Cg, vg), (0, hU.j)(UU, null, YF, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionColorTexture" in UU,
              get: UU => UU.transmissionColorTexture,
              set: (UU, uU) => {
                UU.transmissionColorTexture = uU
              }
            },
            metadata: uU
          }, ig, sg), (0, hU.j)(UU, null, VF, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionDepth" in UU,
              get: UU => UU.transmissionDepth,
              set: (UU, uU) => {
                UU.transmissionDepth = uU
              }
            },
            metadata: uU
          }, Gg, Pg), (0, hU.j)(UU, null, DF, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionDepthTexture" in UU,
              get: UU => UU.transmissionDepthTexture,
              set: (UU, uU) => {
                UU.transmissionDepthTexture = uU
              }
            },
            metadata: uU
          }, hg, Eg), (0, hU.j)(UU, null, Ut, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionScatter" in UU,
              get: UU => UU.transmissionScatter,
              set: (UU, uU) => {
                UU.transmissionScatter = uU
              }
            },
            metadata: uU
          }, yg, cg), (0, hU.j)(UU, null, ut, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionScatterTexture" in UU,
              get: UU => UU.transmissionScatterTexture,
              set: (UU, uU) => {
                UU.transmissionScatterTexture = uU
              }
            },
            metadata: uU
          }, zg, Jg), (0, hU.j)(UU, null, Ft, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionScatterAnisotropy" in UU,
              get: UU => UU.transmissionScatterAnisotropy,
              set: (UU, uU) => {
                UU.transmissionScatterAnisotropy = uU
              }
            },
            metadata: uU
          }, Sg, Zg), (0, hU.j)(UU, null, tt, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionDispersionScale" in UU,
              get: UU => UU.transmissionDispersionScale,
              set: (UU, uU) => {
                UU.transmissionDispersionScale = uU
              }
            },
            metadata: uU
          }, jg, Qg), (0, hU.j)(UU, null, gt, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionDispersionScaleTexture" in UU,
              get: UU => UU.transmissionDispersionScaleTexture,
              set: (UU, uU) => {
                UU.transmissionDispersionScaleTexture = uU
              }
            },
            metadata: uU
          }, rg, Ig), (0, hU.j)(UU, null, pt, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: UU => "transmissionDispersionAbbeNumber" in UU,
              get: UU => UU.transmissionDispersionAbbeNumber,
              set: (UU, uU) => {
                UU.transmissionDispersionAbbeNumber = uU
              }
            },
            metadata: uU
          }, kg, Bg), (0, hU.j)(UU, null, nt, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceWeight" in UU,
              get: UU => UU.subsurfaceWeight,
              set: (UU, uU) => {
                UU.subsurfaceWeight = uU
              }
            },
            metadata: uU
          }, Mg, Xg), (0, hU.j)(UU, null, Nt, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceWeightTexture" in UU,
              get: UU => UU.subsurfaceWeightTexture,
              set: (UU, uU) => {
                UU.subsurfaceWeightTexture = uU
              }
            },
            metadata: uU
          }, Rg, fg), (0, hU.j)(UU, null, dt, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceColor" in UU,
              get: UU => UU.subsurfaceColor,
              set: (UU, uU) => {
                UU.subsurfaceColor = uU
              }
            },
            metadata: uU
          }, lg, Og), (0, hU.j)(UU, null, At, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceColorTexture" in UU,
              get: UU => UU.subsurfaceColorTexture,
              set: (UU, uU) => {
                UU.subsurfaceColorTexture = uU
              }
            },
            metadata: uU
          }, Tg, Hg), (0, hU.j)(UU, null, ot, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceRadius" in UU,
              get: UU => UU.subsurfaceRadius,
              set: (UU, uU) => {
                UU.subsurfaceRadius = uU
              }
            },
            metadata: uU
          }, mg, wg), (0, hU.j)(UU, null, Wt, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceRadiusScale" in UU,
              get: UU => UU.subsurfaceRadiusScale,
              set: (UU, uU) => {
                UU.subsurfaceRadiusScale = uU
              }
            },
            metadata: uU
          }, Yg, Vg), (0, hU.j)(UU, null, Kt, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceRadiusScaleTexture" in UU,
              get: UU => UU.subsurfaceRadiusScaleTexture,
              set: (UU, uU) => {
                UU.subsurfaceRadiusScaleTexture = uU
              }
            },
            metadata: uU
          }, Dg, Up), (0, hU.j)(UU, null, xt, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: UU => "subsurfaceScatterAnisotropy" in UU,
              get: UU => UU.subsurfaceScatterAnisotropy,
              set: (UU, uU) => {
                UU.subsurfaceScatterAnisotropy = uU
              }
            },
            metadata: uU
          }, Fp, tp), (0, hU.j)(UU, null, Lt, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatWeight" in UU,
              get: UU => UU.coatWeight,
              set: (UU, uU) => {
                UU.coatWeight = uU
              }
            },
            metadata: uU
          }, ap, gp), (0, hU.j)(UU, null, et, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatWeightTexture" in UU,
              get: UU => UU.coatWeightTexture,
              set: (UU, uU) => {
                UU.coatWeightTexture = uU
              }
            },
            metadata: uU
          }, pp, np), (0, hU.j)(UU, null, bt, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatColor" in UU,
              get: UU => UU.coatColor,
              set: (UU, uU) => {
                UU.coatColor = uU
              }
            },
            metadata: uU
          }, Np, dp), (0, hU.j)(UU, null, qt, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatColorTexture" in UU,
              get: UU => UU.coatColorTexture,
              set: (UU, uU) => {
                UU.coatColorTexture = uU
              }
            },
            metadata: uU
          }, Ap, op), (0, hU.j)(UU, null, Ct, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatRoughness" in UU,
              get: UU => UU.coatRoughness,
              set: (UU, uU) => {
                UU.coatRoughness = uU
              }
            },
            metadata: uU
          }, Wp, Kp), (0, hU.j)(UU, null, vt, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatRoughnessTexture" in UU,
              get: UU => UU.coatRoughnessTexture,
              set: (UU, uU) => {
                UU.coatRoughnessTexture = uU
              }
            },
            metadata: uU
          }, xp, Lp), (0, hU.j)(UU, null, it, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatRoughnessAnisotropy" in UU,
              get: UU => UU.coatRoughnessAnisotropy,
              set: (UU, uU) => {
                UU.coatRoughnessAnisotropy = uU
              }
            },
            metadata: uU
          }, ep, bp), (0, hU.j)(UU, null, st, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatRoughnessAnisotropyTexture" in UU,
              get: UU => UU.coatRoughnessAnisotropyTexture,
              set: (UU, uU) => {
                UU.coatRoughnessAnisotropyTexture = uU
              }
            },
            metadata: uU
          }, qp, Cp), (0, hU.j)(UU, null, Gt, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatIor" in UU,
              get: UU => UU.coatIor,
              set: (UU, uU) => {
                UU.coatIor = uU
              }
            },
            metadata: uU
          }, vp, ip), (0, hU.j)(UU, null, Pt, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatDarkening" in UU,
              get: UU => UU.coatDarkening,
              set: (UU, uU) => {
                UU.coatDarkening = uU
              }
            },
            metadata: uU
          }, sp, Gp), (0, hU.j)(UU, null, ht, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "coatDarkeningTexture" in UU,
              get: UU => UU.coatDarkeningTexture,
              set: (UU, uU) => {
                UU.coatDarkeningTexture = uU
              }
            },
            metadata: uU
          }, Pp, hp), (0, hU.j)(UU, null, Et, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzWeight" in UU,
              get: UU => UU.fuzzWeight,
              set: (UU, uU) => {
                UU.fuzzWeight = uU
              }
            },
            metadata: uU
          }, Ep, yp), (0, hU.j)(UU, null, yt, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzWeightTexture" in UU,
              get: UU => UU.fuzzWeightTexture,
              set: (UU, uU) => {
                UU.fuzzWeightTexture = uU
              }
            },
            metadata: uU
          }, cp, zp), (0, hU.j)(UU, null, ct, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzColor" in UU,
              get: UU => UU.fuzzColor,
              set: (UU, uU) => {
                UU.fuzzColor = uU
              }
            },
            metadata: uU
          }, Jp, Sp), (0, hU.j)(UU, null, zt, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzColorTexture" in UU,
              get: UU => UU.fuzzColorTexture,
              set: (UU, uU) => {
                UU.fuzzColorTexture = uU
              }
            },
            metadata: uU
          }, Zp, jp), (0, hU.j)(UU, null, Jt, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzRoughness" in UU,
              get: UU => UU.fuzzRoughness,
              set: (UU, uU) => {
                UU.fuzzRoughness = uU
              }
            },
            metadata: uU
          }, Qp, rp), (0, hU.j)(UU, null, St, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "fuzzRoughnessTexture" in UU,
              get: UU => UU.fuzzRoughnessTexture,
              set: (UU, uU) => {
                UU.fuzzRoughnessTexture = uU
              }
            },
            metadata: uU
          }, Ip, kp), (0, hU.j)(UU, null, Zt, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryThinWalled" in UU,
              get: UU => UU.geometryThinWalled,
              set: (UU, uU) => {
                UU.geometryThinWalled = uU
              }
            },
            metadata: uU
          }, Bp, Mp), (0, hU.j)(UU, null, jt, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryNormalTexture" in UU,
              get: UU => UU.geometryNormalTexture,
              set: (UU, uU) => {
                UU.geometryNormalTexture = uU
              }
            },
            metadata: uU
          }, Xp, Rp), (0, hU.j)(UU, null, Qt, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryTangent" in UU,
              get: UU => UU.geometryTangent,
              set: (UU, uU) => {
                UU.geometryTangent = uU
              }
            },
            metadata: uU
          }, fp, lp), (0, hU.j)(UU, null, rt, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryTangentTexture" in UU,
              get: UU => UU.geometryTangentTexture,
              set: (UU, uU) => {
                UU.geometryTangentTexture = uU
              }
            },
            metadata: uU
          }, Op, Tp), (0, hU.j)(UU, null, It, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryCoatNormalTexture" in UU,
              get: UU => UU.geometryCoatNormalTexture,
              set: (UU, uU) => {
                UU.geometryCoatNormalTexture = uU
              }
            },
            metadata: uU
          }, Hp, mp), (0, hU.j)(UU, null, kt, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryCoatTangent" in UU,
              get: UU => UU.geometryCoatTangent,
              set: (UU, uU) => {
                UU.geometryCoatTangent = uU
              }
            },
            metadata: uU
          }, wp, Yp), (0, hU.j)(UU, null, Bt, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryCoatTangentTexture" in UU,
              get: UU => UU.geometryCoatTangentTexture,
              set: (UU, uU) => {
                UU.geometryCoatTangentTexture = uU
              }
            },
            metadata: uU
          }, Vp, Dp), (0, hU.j)(UU, null, Mt, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryOpacity" in UU,
              get: UU => UU.geometryOpacity,
              set: (UU, uU) => {
                UU.geometryOpacity = uU
              }
            },
            metadata: uU
          }, Un, un), (0, hU.j)(UU, null, Xt, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryOpacityTexture" in UU,
              get: UU => UU.geometryOpacityTexture,
              set: (UU, uU) => {
                UU.geometryOpacityTexture = uU
              }
            },
            metadata: uU
          }, Fn, tn), (0, hU.j)(UU, null, Rt, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryThickness" in UU,
              get: UU => UU.geometryThickness,
              set: (UU, uU) => {
                UU.geometryThickness = uU
              }
            },
            metadata: uU
          }, an, gn), (0, hU.j)(UU, null, ft, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "geometryThicknessTexture" in UU,
              get: UU => UU.geometryThicknessTexture,
              set: (UU, uU) => {
                UU.geometryThicknessTexture = uU
              }
            },
            metadata: uU
          }, pn, nn), (0, hU.j)(UU, null, lt, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissionLuminance" in UU,
              get: UU => UU.emissionLuminance,
              set: (UU, uU) => {
                UU.emissionLuminance = uU
              }
            },
            metadata: uU
          }, Nn, dn), (0, hU.j)(UU, null, Ot, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissionColor" in UU,
              get: UU => UU.emissionColor,
              set: (UU, uU) => {
                UU.emissionColor = uU
              }
            },
            metadata: uU
          }, An, Wn), (0, hU.j)(UU, null, Tt, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissionColorTexture" in UU,
              get: UU => UU.emissionColorTexture,
              set: (UU, uU) => {
                UU.emissionColorTexture = uU
              }
            },
            metadata: uU
          }, Kn, xn), (0, hU.j)(UU, null, Ht, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmWeight" in UU,
              get: UU => UU.thinFilmWeight,
              set: (UU, uU) => {
                UU.thinFilmWeight = uU
              }
            },
            metadata: uU
          }, Ln, en), (0, hU.j)(UU, null, mt, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmWeightTexture" in UU,
              get: UU => UU.thinFilmWeightTexture,
              set: (UU, uU) => {
                UU.thinFilmWeightTexture = uU
              }
            },
            metadata: uU
          }, bn, qn), (0, hU.j)(UU, null, wt, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmThickness" in UU,
              get: UU => UU.thinFilmThickness,
              set: (UU, uU) => {
                UU.thinFilmThickness = uU
              }
            },
            metadata: uU
          }, Cn, vn), (0, hU.j)(UU, null, Yt, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmThicknessMin" in UU,
              get: UU => UU.thinFilmThicknessMin,
              set: (UU, uU) => {
                UU.thinFilmThicknessMin = uU
              }
            },
            metadata: uU
          }, sn, Gn), (0, hU.j)(UU, null, Vt, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmThicknessTexture" in UU,
              get: UU => UU.thinFilmThicknessTexture,
              set: (UU, uU) => {
                UU.thinFilmThicknessTexture = uU
              }
            },
            metadata: uU
          }, Pn, hn), (0, hU.j)(UU, null, Dt, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: UU => "thinFilmIor" in UU,
              get: UU => UU.thinFilmIor,
              set: (UU, uU) => {
                UU.thinFilmIor = uU
              }
            },
            metadata: uU
          }, En, yn), (0, hU.j)(UU, null, Ua, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "ambientOcclusionTexture" in UU,
              get: UU => UU.ambientOcclusionTexture,
              set: (UU, uU) => {
                UU.ambientOcclusionTexture = uU
              }
            },
            metadata: uU
          }, cn, zn), (0, hU.j)(UU, null, ua, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: UU => "directIntensity" in UU,
              get: UU => UU.directIntensity,
              set: (UU, uU) => {
                UU.directIntensity = uU
              }
            },
            metadata: uU
          }, Jn, Sn), (0, hU.j)(UU, null, Fa, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: UU => "environmentIntensity" in UU,
              get: UU => UU.environmentIntensity,
              set: (UU, uU) => {
                UU.environmentIntensity = uU
              }
            },
            metadata: uU
          }, Zn, jn), (0, hU.j)(UU, null, ta, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "useSpecularWeightFromTextureAlpha" in UU,
              get: UU => UU.useSpecularWeightFromTextureAlpha,
              set: (UU, uU) => {
                UU.useSpecularWeightFromTextureAlpha = uU
              }
            },
            metadata: uU
          }, Qn, rn), (0, hU.j)(UU, null, aa, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceAlphaTest" in UU,
              get: UU => UU.forceAlphaTest,
              set: (UU, uU) => {
                UU.forceAlphaTest = uU
              }
            },
            metadata: uU
          }, In, kn), (0, hU.j)(UU, null, ga, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaCutOff" in UU,
              get: UU => UU.alphaCutOff,
              set: (UU, uU) => {
                UU.alphaCutOff = uU
              }
            },
            metadata: uU
          }, Bn, Mn), (0, hU.j)(UU, null, pa, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: UU => "useAmbientOcclusionFromMetallicTextureRed" in UU,
              get: UU => UU.useAmbientOcclusionFromMetallicTextureRed,
              set: (UU, uU) => {
                UU.useAmbientOcclusionFromMetallicTextureRed = uU
              }
            },
            metadata: uU
          }, Xn, Rn), (0, hU.j)(UU, null, na, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "useAmbientInGrayScale" in UU,
              get: UU => UU.useAmbientInGrayScale,
              set: (UU, uU) => {
                UU.useAmbientInGrayScale = uU
              }
            },
            metadata: uU
          }, fn, On), (0, hU.j)(UU, null, Na, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: UU => "usePhysicalLightFalloff" in UU,
              get: UU => UU.usePhysicalLightFalloff
            },
            metadata: uU
          }, null, Za), (0, hU.j)(UU, null, da, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: UU => "useGLTFLightFalloff" in UU,
              get: UU => UU.useGLTFLightFalloff
            },
            metadata: uU
          }, null, Za), (0, hU.j)(UU, null, Aa, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "useObjectSpaceNormalMap" in UU,
              get: UU => UU.useObjectSpaceNormalMap,
              set: (UU, uU) => {
                UU.useObjectSpaceNormalMap = uU
              }
            },
            metadata: uU
          }, Tn, Hn), (0, hU.j)(UU, null, oa, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: UU => "useParallax" in UU,
              get: UU => UU.useParallax,
              set: (UU, uU) => {
                UU.useParallax = uU
              }
            },
            metadata: uU
          }, mn, wn), (0, hU.j)(UU, null, Wa, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: UU => "useParallaxOcclusion" in UU,
              get: UU => UU.useParallaxOcclusion,
              set: (UU, uU) => {
                UU.useParallaxOcclusion = uU
              }
            },
            metadata: uU
          }, Yn, Vn), (0, hU.j)(UU, null, Ka, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: UU => "parallaxScaleBias" in UU,
              get: UU => UU.parallaxScaleBias,
              set: (UU, uU) => {
                UU.parallaxScaleBias = uU
              }
            },
            metadata: uU
          }, Dn, UN), (0, hU.j)(UU, null, xa, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "disableLighting" in UU,
              get: UU => UU.disableLighting,
              set: (UU, uU) => {
                UU.disableLighting = uU
              }
            },
            metadata: uU
          }, uN, FN), (0, hU.j)(UU, null, La, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceIrradianceInFragment" in UU,
              get: UU => UU.forceIrradianceInFragment,
              set: (UU, uU) => {
                UU.forceIrradianceInFragment = uU
              }
            },
            metadata: uU
          }, tN, aN), (0, hU.j)(UU, null, ea, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: UU => "maxSimultaneousLights" in UU,
              get: UU => UU.maxSimultaneousLights,
              set: (UU, uU) => {
                UU.maxSimultaneousLights = uU
              }
            },
            metadata: uU
          }, gN, pN), (0, hU.j)(UU, null, ba, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: UU => "invertNormalMapX" in UU,
              get: UU => UU.invertNormalMapX,
              set: (UU, uU) => {
                UU.invertNormalMapX = uU
              }
            },
            metadata: uU
          }, nN, NN), (0, hU.j)(UU, null, qa, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: UU => "invertNormalMapY" in UU,
              get: UU => UU.invertNormalMapY,
              set: (UU, uU) => {
                UU.invertNormalMapY = uU
              }
            },
            metadata: uU
          }, dN, AN), (0, hU.j)(UU, null, Ca, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "twoSidedLighting" in UU,
              get: UU => UU.twoSidedLighting,
              set: (UU, uU) => {
                UU.twoSidedLighting = uU
              }
            },
            metadata: uU
          }, oN, WN), (0, hU.j)(UU, null, va, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: UU => "useAlphaFresnel" in UU,
              get: UU => UU.useAlphaFresnel,
              set: (UU, uU) => {
                UU.useAlphaFresnel = uU
              }
            },
            metadata: uU
          }, KN, xN), (0, hU.j)(UU, null, ia, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: UU => "useLinearAlphaFresnel" in UU,
              get: UU => UU.useLinearAlphaFresnel,
              set: (UU, uU) => {
                UU.useLinearAlphaFresnel = uU
              }
            },
            metadata: uU
          }, LN, eN), (0, hU.j)(UU, null, sa, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "environmentBRDFTexture" in UU,
              get: UU => UU.environmentBRDFTexture,
              set: (UU, uU) => {
                UU.environmentBRDFTexture = uU
              }
            },
            metadata: uU
          }, bN, qN), (0, hU.j)(UU, null, Ga, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceNormalForward" in UU,
              get: UU => UU.forceNormalForward,
              set: (UU, uU) => {
                UU.forceNormalForward = uU
              }
            },
            metadata: uU
          }, CN, vN), (0, hU.j)(UU, null, Pa, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: UU => "enableSpecularAntiAliasing" in UU,
              get: UU => UU.enableSpecularAntiAliasing,
              set: (UU, uU) => {
                UU.enableSpecularAntiAliasing = uU
              }
            },
            metadata: uU
          }, iN, sN), (0, hU.j)(UU, null, ha, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: UU => "useHorizonOcclusion" in UU,
              get: UU => UU.useHorizonOcclusion,
              set: (UU, uU) => {
                UU.useHorizonOcclusion = uU
              }
            },
            metadata: uU
          }, GN, PN), (0, hU.j)(UU, null, Ea, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: UU => "useRadianceOcclusion" in UU,
              get: UU => UU.useRadianceOcclusion,
              set: (UU, uU) => {
                UU.useRadianceOcclusion = uU
              }
            },
            metadata: uU
          }, hN, EN), (0, hU.j)(UU, null, ya, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: UU => "unlit" in UU,
              get: UU => UU.unlit,
              set: (UU, uU) => {
                UU.unlit = uU
              }
            },
            metadata: uU
          }, yN, cN), (0, hU.j)(UU, null, ca, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "applyDecalMapAfterDetailMap" in UU,
              get: UU => UU.applyDecalMapAfterDetailMap,
              set: (UU, uU) => {
                UU.applyDecalMapAfterDetailMap = uU
              }
            },
            metadata: uU
          }, zN, JN), (0, hU.j)(UU, null, za, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "debugMode" in UU,
              get: UU => UU.debugMode,
              set: (UU, uU) => {
                UU.debugMode = uU
              }
            },
            metadata: uU
          }, SN, ZN), (0, hU.j)(UU, null, Ja, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "transparencyMode" in UU,
              get: UU => UU.transparencyMode
            },
            metadata: uU
          }, null, Za), uU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uU
          })
        })(), UU.SSS_QUALITY_LOW = 0, UU.SSS_QUALITY_MEDIUM = 1, UU.SSS_QUALITY_HIGH = 2, UU._noiseTextures = {}, UU.ForceGLSL = !1, UU._ShaderLoader = new Wu.e((() => [Promise.all([FU.e(670), FU.e(734)]).then((() => FU(67771))), Promise.all([FU.e(675), FU.e(671), FU.e(733), FU.e(738)]).then((() => FU(67785)))]), (() => [Promise.all([FU.e(689), FU.e(691), FU.e(737)]).then((() => FU(67824))), Promise.all([FU.e(689), FU.e(692), FU.e(736), FU.e(739)]).then((() => FU(67835)))])), UU
      })(),
      Du = !1;
    Du || (Du = !0, (0, HU.i)(), (0, Xu.f)("BABYLON.OpenPBRMaterial", Vu));
    var UF = FU(40427);
    class uF {
      constructor(UU) {
        this.name = ju.e.NAME_PROCEDURALTEXTURE, this.de = UU
      }
      register() {
        this.de._beforeClearStage.registerStep(ju.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.de.proceduralTexturesEnabled) {
          Pu.i.StartPerformanceCounter("Procedural textures", this.de.proceduralTextures.length > 0);
          for (let UU = 0; UU < this.de.proceduralTextures.length; UU++) {
            const uU = this.de.proceduralTextures[UU];
            uU._shouldRender() && uU.render()
          }
          Pu.i.EndPerformanceCounter("Procedural textures", this.de.proceduralTextures.length > 0)
        }
      }
    }
    var FF = FU(44090);
    let tF = (() => {
      var UU;
      let uU, tU, aU, pU, nU, NU = zU.h,
        dU = [],
        AU = [],
        oU = [],
        WU = [],
        KU = [],
        xU = [],
        eU = [],
        bU = [],
        qU = [];
      return UU = class extends NU {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(UU, uU, FU, tU) {
          let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, tU, !gU), this.isEnabled = ((0, hU.l)(this, dU), (0, hU.l)(this, AU, !0)), this.autoClear = ((0, hU.l)(this, oU), (0, hU.l)(this, WU, !0)), this.onGenerated = (0, hU.l)(this, KU), this.onGeneratedObservable = new UF.c, this.onBeforeGenerationObservable = new UF.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, hU.l)(this, xU, void 0), this._drawWrapper = (0, hU.l)(this, eU), this._textures = {}, this._size = (0, hU.l)(this, bU, void 0), this._textureType = (0, hU.l)(this, qU), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === aU || aU instanceof zU.h ? (this._options = {}, this._fallbackTexture = aU) : (this._options = aU, this._fallbackTexture = aU.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let NU = (tU = this.vY() || LU.e.LastCreatedScene)._getComponent(ju.e.NAME_PROCEDURALTEXTURE);
          NU || (NU = new uF(tU), tU.XgU(NU)), this._options.skipSceneRegistration || tU.proceduralTextures.push(this), this._fullEngine = tU.uL(), this.name = UU, this.isRenderTarget = !0, this._size = uU, this._textureType = nU, this._generateMipMaps = gU, this._drawWrapper = new FF.b(this._fullEngine), this.setFragment(FU);
          const CU = this._createRtWrapper(pU, uU, gU, nU);
          this._texture = CU.texture;
          const vU = [];
          vU.push(1, 1), vU.push(-1, 1), vU.push(-1, -1), vU.push(1, -1), this._vertexBuffers[BU.n.PositionKind] = new BU.n(this._fullEngine, vU, BU.n.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(UU, uU, FU, tU) {
          return UU ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(uU, {
            generateMipMaps: FU,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tU,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(uU, {
            generateMipMaps: FU,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tU,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(UU) {
          this._drawWrapper.effect = UU
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((UU => {
            this._contentData = this.readPixels(0, 0, UU), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const UU = this._fullEngine,
            uU = [];
          uU.push(0), uU.push(1), uU.push(2), uU.push(0), uU.push(2), uU.push(3), this._indexBuffer = UU.createIndexBuffer(uU)
        }
        _rebuild() {
          const UU = this._vertexBuffers[BU.n.PositionKind];
          UU && UU._rebuild(), this._createIndexBuffer(), this.refreshRate === hu.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = hu.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(UU) {
          if (this.isReady()) return void UU(this);
          const uU = this.getEffect();
          uU && uU.executeWhenCompiled((() => {
            UU(this)
          }))
        }
        isReady() {
          const UU = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const uU = this._getDefines();
          if (this._drawWrapper.effect && uU === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const tU = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== uU && (this._cachedDefines = uU, this._drawWrapper.effect = UU.createEffect(tU, [BU.n.PositionKind], this._uniforms, this._samplers, uU, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([FU.e(742).then((() => FU(67905))), this._options.extraInitializationsAsync()]) : await Promise.all([FU.e(743).then((() => FU(67907))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await FU.e(742).then((() => FU(67905))) : await FU.e(743).then((() => FU(67907)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(UU) {
          this._fragment = UU
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(UU) {
          this._refreshRate = UU, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(UU, uU) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const FU = this._texture.isCube;
          this._rtWrapper.dispose();
          const tU = this._createRtWrapper(FU, UU, uU, this._textureType);
          this._texture = tU.texture, this._size = UU, this._generateMipMaps = uU
        }
        _checkUniform(UU) {
          -1 === this._uniforms.indexOf(UU) && this._uniforms.push(UU)
        }
        setTexture(UU, uU) {
          return -1 === this._samplers.indexOf(UU) && this._samplers.push(UU), this._textures[UU] = uU, this
        }
        setFloat(UU, uU) {
          return this._checkUniform(UU), this._floats[UU] = uU, this
        }
        setInt(UU, uU) {
          return this._checkUniform(UU), this._ints[UU] = uU, this
        }
        setFloats(UU, uU) {
          return this._checkUniform(UU), this._floatsArrays[UU] = uU, this
        }
        setColor3(UU, uU) {
          return this._checkUniform(UU), this._colors3[UU] = uU, this
        }
        setColor4(UU, uU) {
          return this._checkUniform(UU), this._colors4[UU] = uU, this
        }
        setVector2(UU, uU) {
          return this._checkUniform(UU), this._vectors2[UU] = uU, this
        }
        setVector3(UU, uU) {
          return this._checkUniform(UU), this._vectors3[UU] = uU, this
        }
        setVector4(UU, uU) {
          return this._checkUniform(UU), this._vectors4[UU] = uU, this
        }
        setMatrix(UU, uU) {
          return this._checkUniform(UU), this._matrices[UU] = uU, this
        }
        render(UU) {
          const uU = this.vY();
          if (!uU) return;
          const FU = this._fullEngine;
          if (FU.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), FU.setState(!1), !this.nodeMaterialSource) {
            for (const UU in this._textures) this._drawWrapper.effect.setTexture(UU, this._textures[UU]);
            for (const UU in this._ints) this._drawWrapper.effect.setInt(UU, this._ints[UU]);
            for (const UU in this._floats) this._drawWrapper.effect.setFloat(UU, this._floats[UU]);
            for (const UU in this._floatsArrays) this._drawWrapper.effect.setArray(UU, this._floatsArrays[UU]);
            for (const UU in this._colors3) this._drawWrapper.effect.setColor3(UU, this._colors3[UU]);
            for (const UU in this._colors4) {
              const uU = this._colors4[UU];
              this._drawWrapper.effect.setFloat4(UU, uU.r, uU.g, uU.b, uU.a)
            }
            for (const UU in this._vectors2) this._drawWrapper.effect.setVector2(UU, this._vectors2[UU]);
            for (const UU in this._vectors3) this._drawWrapper.effect.setVector3(UU, this._vectors3[UU]);
            for (const UU in this._vectors4) this._drawWrapper.effect.setVector4(UU, this._vectors4[UU]);
            for (const UU in this._matrices) this._drawWrapper.effect.setMatrix(UU, this._matrices[UU])
          }
          if (!this._texture || !this._rtWrapper) return;
          FU._enableGPUDebugMarkers && FU._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const tU = FU.currentViewport;
          if (this.isCube)
            for (let aU = 0; aU < 6; aU++) FU.bindFramebuffer(this._rtWrapper, aU, void 0, void 0, !0), FU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", aU), this.autoClear && FU.clear(uU.clearColor, !0, !1, !1), FU.drawElementsType(gU.c.TriangleFillMode, 0, 6), FU.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let UU = 1;
            this._rtWrapper.is3D ? UU = this._rtWrapper.depth : this._rtWrapper.is2DArray && (UU = this._rtWrapper.layers);
            for (let tU = 0; tU < UU; tU++) {
              if (FU.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, tU), FU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== UU ? tU / (UU - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", tU);
                for (const UU in this._textures) this._drawWrapper.effect.setTexture(UU, this._textures[UU])
              }
              this.autoClear && FU.clear(uU.clearColor, !0, !1, !1), FU.drawElementsType(gU.c.TriangleFillMode, 0, 6), FU.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          tU && FU.setViewport(tU), this.isCube && FU.generateMipMapsForCubemap(this._texture, !0), FU._enableGPUDebugMarkers && FU._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const uU = this.getSize(),
            FU = new UU(this.name, uU.width, this._fragment, this.vY(), this._fallbackTexture, this._generateMipMaps);
          return FU.hasAlpha = this.hasAlpha, FU.level = this.level, FU.coordinatesMode = this.coordinatesMode, FU
        }
        dispose() {
          const UU = this.vY();
          if (!UU) return;
          const uU = UU.proceduralTextures.indexOf(this);
          uU >= 0 && UU.proceduralTextures.splice(uU, 1);
          const FU = this._vertexBuffers[BU.n.PositionKind];
          FU && (FU.dispose(), this._vertexBuffers[BU.n.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(NU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, EU.K)()], tU = [(0, EU.K)()], aU = [(0, EU.K)()], pU = [(0, EU.K)()], nU = [(0, EU.K)()], (0, hU.j)(UU, null, nU, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: UU => "refreshRate" in UU,
            get: UU => UU.refreshRate
          },
          metadata: FU
        }, null, dU), (0, hU.j)(null, null, uU, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: FU
        }, AU, oU), (0, hU.j)(null, null, tU, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: UU => "autoClear" in UU,
            get: UU => UU.autoClear,
            set: (UU, uU) => {
              UU.autoClear = uU
            }
          },
          metadata: FU
        }, WU, KU), (0, hU.j)(null, null, aU, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: UU => "_generateMipMaps" in UU,
            get: UU => UU._generateMipMaps,
            set: (UU, uU) => {
              UU._generateMipMaps = uU
            }
          },
          metadata: FU
        }, xU, eU), (0, hU.j)(null, null, pU, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: UU => "_size" in UU,
            get: UU => UU._size,
            set: (UU, uU) => {
              UU._size = uU
            }
          },
          metadata: FU
        }, bU, qU), FU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FU
        })
      })(), UU
    })();

    function aF(UU) {
      return "texture" in UU
    }

    function gF(UU) {
      return "value" in UU
    }
    async function pF(UU, uU, tU) {
      const aU = [uU.red, uU.green, uU.blue, uU.alpha],
        gU = [],
        pU = [];
      for (let FU = 0; FU < 4; FU++) {
        const UU = aU[FU];
        if (UU)
          if (aF(UU)) {
            if (UU.sourceChannel < 0 || UU.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let uU = gU.indexOf(UU.texture); - 1 === uU && (uU = gU.length, gU.push(UU.texture)), pU[FU] = uU
          } else {
            if (!gF(UU)) throw new Error("Invalid channel input configuration");
            if (UU.value < 0 || UU.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            pU[FU] = -1
          }
        else pU[FU] = -1
      }
      let nU = uU.outputSize;
      if (!nU && gU.length > 0) {
        let UU = 0;
        for (const uU of gU) {
          const FU = uU.getSize(),
            tU = Math.max(FU.width, FU.height);
          tU > UU && (UU = tU, nU = FU.width === FU.height ? UU : FU)
        }
      }
      nU = nU || 512;
      const NU = [],
        dU = new Set;
      for (let FU = 0; FU < 4; FU++) {
        const UU = aU[FU],
          uU = ["RED", "GREEN", "BLUE", "ALPHA"][FU];
        if (UU && aF(UU)) {
          NU.push(`${uU}_FROM_TEXTURE`);
          const UU = pU[FU];
          dU.add(UU)
        }
      }
      dU.forEach((UU => {
        NU.push(`USE_TEXTURE${UU}`)
      }));
      const AU = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: tU.uL().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            tU.uL().isWebGPU ? await Promise.all([FU.e(740).then((() => FU(67890)))]) : await Promise.all([FU.e(741).then((() => FU(67896)))])
          },
          skipSceneRegistration: !0
        },
        oU = new tF(UU, nU, "textureMerger", tU, AU);
      oU.refreshRate = -1, oU.defines = NU.length > 0 ? "#define " + NU.join("\n#define ") + "\n" : "";
      for (let FU = 0; FU < gU.length; FU++) WU = gU[FU], (KU = oU).uOffset = WU.uOffset, KU.vOffset = WU.vOffset, KU.uScale = WU.uScale, KU.vScale = WU.vScale, KU.uAng = WU.uAng, KU.vAng = WU.vAng, KU.wAng = WU.wAng, KU.uRotationCenter = WU.uRotationCenter, KU.vRotationCenter = WU.vRotationCenter, oU.setTexture(`inputTexture${FU}`, gU[FU]);
      var WU, KU;
      for (let FU = 0; FU < 4; FU++) {
        const UU = aU[FU],
          uU = ["red", "green", "blue", "alpha"][FU];
        if (UU && aF(UU)) {
          const tU = pU[FU];
          oU.setInt(`${uU}TextureIndex`, tU), oU.setInt(`${uU}SourceChannel`, UU.sourceChannel)
        } else {
          let tU;
          tU = UU && gF(UU) ? UU.value : 3 === FU ? 1 : 0, oU.setFloat(`${uU}ConstantValue`, tU)
        }
      }
      return await new Promise(((UU, uU) => {
        oU.executeWhenReady((() => {
          try {
            oU.render(), UU(oU)
          } catch (FU) {
            uU(FU instanceof Error ? FU : new Error(String(FU)))
          }
        }))
      }))
    }

    function nF(UU, uU) {
      return {
        texture: UU,
        sourceChannel: uU
      }
    }

    function NF(UU) {
      return {
        value: UU
      }
    }

    function dF(UU, uU, FU, tU) {
      return {
        red: UU,
        green: uU,
        blue: FU,
        alpha: tU
      }
    }
    var AF = FU(43614),
      oF = FU(43700),
      WF = FU(40420),
      KF = FU(43750),
      xF = FU(43692);
    class LF {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class eF extends AF.b {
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
        return !!this._options?.enableMultiview || this.zL > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new LF;
        super(null), void 0 === UU.deterministicLockstep && (UU.deterministicLockstep = !1), void 0 !== UU.timeStep && (this._timeStep = UU.timeStep), void 0 === UU.lockstepMaxSteps && (UU.lockstepMaxSteps = 4), this._options = UU, WF.e.SetMatrixPrecision(!!UU.useHighPrecisionMatrix), this._caps = {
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
        }, UU.enableMultiview && (this._caps.multiview = {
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
        }, UU.renderingCanvas && (this._renderingCanvas = UU.renderingCanvas), yU.c.Log(`Babylon.js v${AF.b.Version} - Null engine`);
        const uU = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (uU.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (uU.Blob = function() {})
      }
      createVertexBuffer(UU) {
        const uU = new oF.c;
        return uU.references = 1, uU
      }
      createIndexBuffer(UU) {
        const uU = new oF.c;
        return uU.references = 1, uU
      }
      clear(UU, uU, FU) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(UU, uU, FU) {
        this._cachedViewport = UU
      }
      createUniformBuffer(UU) {
        const uU = new oF.c;
        return uU.references = 1, uU.capacity = UU instanceof Array ? UU.length * Float32Array.BYTES_PER_ELEMENT : UU.byteLength, uU
      }
      createDynamicUniformBuffer(UU) {
        return this.createUniformBuffer(UU)
      }
      updateUniformBuffer(UU, uU, FU, tU) {}
      bindUniformBufferBase(UU, uU, FU) {}
      bindUniformBlock(UU, uU, FU) {}
      createShaderProgram(UU, uU, FU, tU, aU) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(UU, uU) {
        return []
      }
      getAttributes(UU, uU) {
        return []
      }
      bindSamplers(UU) {
        this._currentEffect = null
      }
      enableEffect(UU) {
        UU = null !== UU && (0, xF.c)(UU) ? UU.effect : UU, this._currentEffect = UU, UU && (UU.onBind && UU.onBind(UU), UU._onBindObservable && UU._onBindObservable.notifyObservers(UU))
      }
      setStateCullFaceType(UU, uU) {}
      setState(UU) {}
      setIntArray(UU, uU) {
        return !0
      }
      setIntArray2(UU, uU) {
        return !0
      }
      setIntArray3(UU, uU) {
        return !0
      }
      setIntArray4(UU, uU) {
        return !0
      }
      setFloatArray(UU, uU) {
        return !0
      }
      setFloatArray2(UU, uU) {
        return !0
      }
      setFloatArray3(UU, uU) {
        return !0
      }
      setFloatArray4(UU, uU) {
        return !0
      }
      setArray(UU, uU) {
        return !0
      }
      setArray2(UU, uU) {
        return !0
      }
      setArray3(UU, uU) {
        return !0
      }
      setArray4(UU, uU) {
        return !0
      }
      setMatrices(UU, uU) {
        return !0
      }
      setMatrix3x3(UU, uU) {
        return !0
      }
      setMatrix2x2(UU, uU) {
        return !0
      }
      setFloat(UU, uU) {
        return !0
      }
      setFloat2(UU, uU, FU) {
        return !0
      }
      setFloat3(UU, uU, FU, tU) {
        return !0
      }
      setBool(UU, uU) {
        return !0
      }
      setFloat4(UU, uU, FU, tU, aU) {
        return !0
      }
      setAlphaMode(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[FU] !== UU && (this.alphaState.setAlphaBlend(0 !== UU, 0), uU || this.setDepthWrite(0 === UU), this._alphaMode[FU] = UU)
      }
      bindBuffers(UU, uU, FU) {}
      wipeCaches(UU) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, UU && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(UU, uU, FU, tU) {}
      drawElementsType(UU, uU, FU, tU) {}
      drawArraysType(UU, uU, FU, tU) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(UU) {}
      createTexture(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          pU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          nU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const NU = new Eu.b(this, 1),
          dU = String(UU);
        return NU.url = dU, NU.generateMipMaps = !uU, NU.samplingMode = aU, NU.invertY = FU, NU.baseWidth = this._options.textureSize, NU.baseHeight = this._options.textureSize, NU.width = this._options.textureSize, NU.height = this._options.textureSize, nU && (NU.format = nU), pU && (NU._buffer = pU), NU.isReady = !0, gU && setTimeout((() => {
          gU(NU)
        })), this._internalTexturesCache.push(NU), NU
      }
      _createHardwareRenderTargetWrapper(UU, uU, FU) {
        const tU = new KF.b(UU, uU, FU, this);
        return this._renderTargetWrapperCache.push(tU), tU
      }
      createRenderTargetTexture(UU, uU) {
        const FU = this._createHardwareRenderTargetWrapper(!1, !1, UU),
          tU = {};
        void 0 !== uU && "object" === typeof uU ? (tU.generateMipMaps = uU.generateMipMaps, tU.generateDepthBuffer = void 0 === uU.generateDepthBuffer || uU.generateDepthBuffer, tU.generateStencilBuffer = tU.generateDepthBuffer && uU.generateStencilBuffer, tU.type = void 0 === uU.type ? 0 : uU.type, tU.samplingMode = void 0 === uU.samplingMode ? 3 : uU.samplingMode) : (tU.generateMipMaps = uU, tU.generateDepthBuffer = !0, tU.generateStencilBuffer = !1, tU.type = 0, tU.samplingMode = 3);
        const aU = new Eu.b(this, 5);
        FU.setTexture(aU);
        const gU = UU.width || UU,
          pU = UU.height || UU;
        return FU._generateDepthBuffer = tU.generateDepthBuffer, FU._generateStencilBuffer = !!tU.generateStencilBuffer, aU.baseWidth = gU, aU.baseHeight = pU, aU.width = gU, aU.height = pU, aU.isReady = !0, aU.samples = 1, aU.generateMipMaps = !!tU.generateMipMaps, aU.samplingMode = tU.samplingMode, aU.type = tU.type, this._internalTexturesCache.push(aU), FU
      }
      createMultiviewRenderTargetTexture(UU, uU) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const FU = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: UU,
            height: uU
          }),
          tU = new Eu.b(this, 5, !0);
        return tU.baseWidth = UU, tU.baseHeight = uU, tU.width = UU, tU.height = uU, tU.isMultiview = !0, tU.isReady = !0, tU.format = 5, tU.samples = 1, FU.setTextures(tU), FU
      }
      bindMultiviewFramebuffer(UU) {
        this.bindFramebuffer(UU, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(UU, uU) {
        const FU = this._createHardwareRenderTargetWrapper(!1, !0, UU),
          tU = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...uU
          };
        tU.generateStencilBuffer = tU.generateDepthBuffer && tU.generateStencilBuffer, (1 !== tU.type || this._caps.textureFloatLinearFiltering) && (2 !== tU.type || this._caps.textureHalfFloatLinearFiltering) || (tU.samplingMode = 1), FU._generateDepthBuffer = tU.generateDepthBuffer, FU._generateStencilBuffer = !!tU.generateStencilBuffer;
        const aU = new Eu.b(this, 5);
        return aU.baseWidth = UU, aU.baseHeight = UU, aU.width = UU, aU.height = UU, aU.isReady = !0, aU.isCube = !0, aU.samples = 1, aU.generateMipMaps = !!tU.generateMipMaps, aU.samplingMode = tU.samplingMode, aU.type = tU.type, this._internalTexturesCache.push(aU), FU
      }
      updateTextureSamplingMode(UU, uU) {
        uU.samplingMode = UU
      }
      createRawTexture(UU, uU, FU, tU, aU, gU, pU) {
        let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          dU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const AU = new Eu.b(this, 3);
        return AU.baseWidth = uU, AU.baseHeight = FU, AU.width = uU, AU.height = FU, AU.format = tU, AU.generateMipMaps = aU, AU.samplingMode = pU, AU.invertY = gU, AU._compression = nU, AU.type = NU, AU._useSRGBBuffer = dU, this._doNotHandleContextLost || (AU._bufferView = UU), AU
      }
      updateRawTexture(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        UU && (UU._bufferView = uU, UU.format = FU, UU.invertY = tU, UU._compression = aU, UU.type = gU, UU._useSRGBBuffer = pU)
      }
      bindFramebuffer(UU, uU, FU, tU, aU) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = UU, this._currentFramebuffer = null, this._cachedViewport && !aU && this.setViewport(this._cachedViewport, FU, tU)
      }
      unBindFramebuffer(UU) {
        let uU = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, uU && uU(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(UU) {
        const uU = new oF.c;
        return uU.references = 1, uU.capacity = 1, uU
      }
      updateDynamicTexture(UU, uU, FU) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(UU) {}
      updateDynamicIndexBuffer(UU, uU) {}
      updateDynamicVertexBuffer(UU, uU, FU, tU) {}
      _bindTextureDirectly(UU, uU) {
        return this._boundTexturesCache[this._activeChannel] !== uU && (this._boundTexturesCache[this._activeChannel] = uU, !0)
      }
      _bindTexture(UU, uU) {
        UU < 0 || this._bindTextureDirectly(0, uU)
      }
      _deleteBuffer(UU) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(UU) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(UU, uU, FU, tU, aU) {}
      _uploadDataToTextureDirectly(UU, uU) {}
      _uploadArrayBufferViewToTexture(UU, uU) {}
      _uploadImageToTexture(UU, uU) {}
    }
    FU(43805), FU(43836), FU(43799);
    async function bF(UU) {
      const uU = UU.getInternalTexture();
      if (!uU || 1 !== uU.source) return null;
      if (uU.invertY) {
        const uU = UU.vY()?.uL();
        if (!(uU instanceof eF)) return null
      }
      const FU = uU._buffer;
      let tU, gU = UU.mimeType;
      try {
        FU ? ArrayBuffer.isView(FU) ? tU = FU.buffer.slice(FU.byteOffset, FU.byteOffset + FU.byteLength) : FU instanceof ArrayBuffer ? tU = FU : FU instanceof Blob ? (tU = await FU.arrayBuffer(), gU = FU.type || gU) : "string" === typeof FU ? (tU = await aU.Tools.LoadFileAsync(FU), gU = (0, NU.c)(FU) || gU) : "undefined" !== typeof HTMLImageElement && FU instanceof HTMLImageElement && (tU = await aU.Tools.LoadFileAsync(FU.src), gU = (0, NU.c)(FU.src) || gU) : (tU = await aU.Tools.LoadFileAsync(uU.url), gU = (0, NU.c)(uU.url) || gU)
      } catch {
        return null
      }
      if (tU && !gU && uU.url) {
        const UU = uU.url.match(/^data:([^;,]+)/);
        gU = UU ? UU[1] : (0, NU.c)(uU.url)
      }
      return tU && gU ? {
        data: tU,
        mimeType: gU
      } : null
    }
    const qF = 1e-6,
      CF = new eU.Color3(.04, .04, .04),
      vF = 1024,
      iF = eU.Color3.White(),
      sF = eU.Color3.BlackReadOnly;

    function GF(UU) {
      switch (UU) {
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

    function PF(UU, uU, FU) {
      if (uU < CF.r) return 0;
      const tU = CF.r,
        aU = UU * FU / (1 - CF.r) + uU - 2 * CF.r,
        gU = aU * aU - 4 * tU * (CF.r - uU);
      return CU.Clamp((-aU + Math.sqrt(gU)) / (2 * tU), 0, 1)
    }

    function hF(UU) {
      const uU = UU.diffuseColor.toLinearSpace(UU.vY().uL().useExactSrgbConversions).scale(.5),
        FU = UU.alpha,
        tU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kU.n(0, 1),
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new kU.n(0, .1),
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kU.n(0, .1),
            aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kU.n(1300, .1);
          return function(UU, uU, FU, tU, aU) {
            return (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * (1 - UU) * (1 - UU) * UU * FU + 3 * (1 - UU) * UU * UU * tU + UU * UU * UU * aU
          }(Math.pow(UU / aU.x, .333333), uU.y, FU.y, tU.y, aU.y)
        }(CU.Clamp(UU.specularPower, 0, vF));
      return {
        baseColorFactor: [uU.r, uU.g, uU.b, FU],
        metallicFactor: 0,
        roughnessFactor: tU
      }
    }

    function EF(UU, uU) {
      uU.needAlphaBlending() ? UU.alphaMode = "BLEND" : uU.needAlphaTesting() && (UU.alphaMode = "MASK", UU.alphaCutoff = uU.alphaCutOff)
    }

    function yF(UU, uU, FU) {
      const tU = new Uint8Array(UU * uU * 4);
      for (let aU = 0; aU < tU.length; aU += 4) tU[aU] = tU[aU + 1] = tU[aU + 2] = tU[aU + 3] = 255;
      return sU.e.CreateRGBATexture(tU, UU, uU, FU)
    }

    function cF(UU) {
      if (UU instanceof Uint8Array) {
        const uU = UU.length,
          FU = new Float32Array(UU.length);
        for (let tU = 0; tU < uU; ++tU) FU[tU] = UU[tU] / 255;
        return FU
      }
      if (UU instanceof Float32Array) return UU;
      throw new Error("Unsupported pixel format!")
    }
    class zF {
      constructor(UU) {
        this._exporter = UU, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(UU) {
        return UU ? this._textureMap.get(UU.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(UU, uU) {
        const FU = hF(UU),
          tU = {
            name: UU.name
          };
        if (null == UU.backFaceCulling || UU.backFaceCulling || (UU.twoSidedLighting || aU.Tools.Warn(UU.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), tU.doubleSided = !0), uU) {
          const uU = [],
            aU = UU.diffuseTexture;
          aU && uU.push(this.exportTextureAsync(aU).then((UU => {
            UU && (FU.baseColorTexture = UU)
          })));
          const gU = UU.bumpTexture;
          gU && uU.push(this.exportTextureAsync(gU).then((UU => {
            UU && (tU.normalTexture = UU, 1 !== gU.level && (tU.normalTexture.scale = gU.level))
          })));
          const pU = UU.emissiveTexture;
          pU && (tU.emissiveFactor = [1, 1, 1], uU.push(this.exportTextureAsync(pU).then((UU => {
            UU && (tU.emissiveTexture = UU)
          }))));
          const nU = UU.ambientTexture;
          nU && uU.push(this.exportTextureAsync(nU).then((UU => {
            if (UU) {
              const uU = {
                index: UU.index
              };
              tU.occlusionTexture = uU
            }
          }))), uU.length > 0 && (this._exporter._materialNeedsUVsSet.add(UU), await Promise.all(uU))
        }(UU.alpha < 1 || UU.opacityTexture) && (UU.alphaMode === GU.e.ALPHA_COMBINE ? tU.alphaMode = "BLEND" : aU.Tools.Warn(UU.name + ": glTF 2.0 does not support alpha mode: " + UU.alphaMode.toString())), UU.emissiveColor && !UU.emissiveColor.equalsWithEpsilon(sF, qF) && (tU.emissiveFactor = UU.emissiveColor.opU()), tU.pbrMetallicRoughness = FU, EF(tU, UU), await this._finishMaterialAsync(tU, UU);
        const gU = this._exporter._materials;
        return gU.push(tU), gU.length - 1
      }
      async _finishMaterialAsync(UU, uU) {
        const FU = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", UU, uU),
          tU = [];
        for (const aU of FU) tU.push(this.exportTextureAsync(aU));
        await Promise.all(tU), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", UU, uU)
      }
      _resizeTexturesToSameDimensions(UU, uU, FU) {
        const tU = UU ? UU.getSize() : {
            width: 0,
            height: 0
          },
          aU = uU ? uU.getSize() : {
            width: 0,
            height: 0
          };
        let gU, pU;
        return tU.width < aU.width ? (gU = UU && UU instanceof iU.b ? vU.g.CreateResizedCopy(UU, aU.width, aU.height, !0) : yF(aU.width, aU.height, FU), pU = uU) : tU.width > aU.width ? (pU = uU && uU instanceof iU.b ? vU.g.CreateResizedCopy(uU, tU.width, tU.height, !0) : yF(tU.width, tU.height, FU), gU = UU) : (gU = UU, pU = uU), {
          texture1: gU,
          texture2: pU
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(UU, uU, FU) {
        const tU = new Array;
        if (!UU && !uU) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const aU = UU ? UU.vY() : uU ? uU.vY() : null;
        if (aU) {
          const gU = this._resizeTexturesToSameDimensions(UU, uU, aU),
            pU = gU.texture1?.getSize();
          let nU, NU;
          const dU = pU.width,
            AU = pU.height,
            oU = await gU.texture1.readPixels(),
            WU = await gU.texture2.readPixels();
          if (!oU) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (nU = cF(oU), !WU) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          NU = cF(WU);
          const KU = NU.byteLength,
            xU = new Uint8Array(KU),
            LU = new Uint8Array(KU),
            bU = 4,
            qU = new eU.Color3(0, 0, 0);
          let CU = 0,
            vU = 0;
          for (let UU = 0; UU < AU; ++UU)
            for (let uU = 0; uU < dU; ++uU) {
              const tU = (dU * UU + uU) * bU,
                pU = {
                  diffuseColor: new eU.Color3(nU[tU], nU[tU + 1], nU[tU + 2]).toLinearSpace(aU.uL().useExactSrgbConversions).multiply(FU.diffuseColor),
                  specularColor: new eU.Color3(NU[tU], NU[tU + 1], NU[tU + 2]).toLinearSpace(aU.uL().useExactSrgbConversions).multiply(FU.specularColor),
                  glossiness: NU[tU + 3] * FU.glossiness
                },
                AU = this._convertSpecularGlossinessToMetallicRoughness(pU);
              qU.r = Math.max(qU.r, AU.baseColor.r), qU.g = Math.max(qU.g, AU.baseColor.g), qU.b = Math.max(qU.b, AU.baseColor.b), CU = Math.max(CU, AU.metallic), vU = Math.max(vU, AU.roughness), LU[tU] = 255 * AU.baseColor.r, LU[tU + 1] = 255 * AU.baseColor.g, LU[tU + 2] = 255 * AU.baseColor.b, LU[tU + 3] = gU.texture1.hasAlpha ? 255 * nU[tU + 3] : 255, xU[tU] = 0, xU[tU + 1] = 255 * AU.roughness, xU[tU + 2] = 255 * AU.metallic, xU[tU + 3] = 255
            }
          const iU = {
            baseColor: qU,
            metallic: CU,
            roughness: vU
          };
          let sU = !1,
            GU = !1;
          for (let UU = 0; UU < AU; ++UU)
            for (let uU = 0; uU < dU; ++uU) {
              const FU = (dU * UU + uU) * bU;
              LU[FU] /= iU.baseColor.r > qF ? iU.baseColor.r : 1, LU[FU + 1] /= iU.baseColor.g > qF ? iU.baseColor.g : 1, LU[FU + 2] /= iU.baseColor.b > qF ? iU.baseColor.b : 1;
              const tU = eU.Color3.FromInts(LU[FU], LU[FU + 1], LU[FU + 2]).toGammaSpace(aU.uL().useExactSrgbConversions);
              LU[FU] = 255 * tU.r, LU[FU + 1] = 255 * tU.g, LU[FU + 2] = 255 * tU.b, tU.equalsWithEpsilon(iF, qF) || (GU = !0), xU[FU + 1] /= iU.roughness > qF ? iU.roughness : 1, xU[FU + 2] /= iU.metallic > qF ? iU.metallic : 1;
              eU.Color3.FromInts(255, xU[FU + 1], xU[FU + 2]).equalsWithEpsilon(iF, qF) || (sU = !0)
            }
          return sU && tU.push((0, PU.EncodeImageAsync)(xU, dU, AU).then((UU => {
            iU.metallicRoughnessTextureData = UU
          }))), GU && tU.push((0, PU.EncodeImageAsync)(LU, dU, AU).then((UU => {
            iU.baseColorTextureData = UU
          }))), await Promise.all(tU).then((() => iU))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(UU) {
        const uU = this._getPerceivedBrightness(UU.diffuseColor),
          FU = this._getPerceivedBrightness(UU.specularColor),
          tU = 1 - this._getMaxComponent(UU.specularColor),
          aU = PF(uU, FU, tU),
          gU = UU.diffuseColor.scale(tU / (1 - CF.r) / Math.max(1 - aU, qF)),
          pU = UU.specularColor.subtract(CF.scale(1 - aU)).scale(1 / Math.max(aU, qF));
        let nU = eU.Color3.Lerp(gU, pU, aU * aU);
        nU = nU.clampToRef(0, 1, nU);
        return {
          baseColor: nU,
          metallic: aU,
          roughness: 1 - UU.glossiness
        }
      }
      _getPerceivedBrightness(UU) {
        return Math.sqrt(.299 * UU.r * UU.r + .587 * UU.g * UU.g + .114 * UU.b * UU.b)
      }
      _getMaxComponent(UU) {
        return Math.max(UU.r, Math.max(UU.g, UU.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = [],
          AU = {
            baseColor: UU,
            metallic: uU,
            roughness: FU
          };
        if (NU)
          if (pU instanceof Vu) {
            if (pU.geometryOpacityTexture) {
              const UU = tU && tU.getInternalTexture() ? tU.getInternalTexture().uniqueId : 0,
                uU = pU.geometryOpacityTexture && pU.geometryOpacityTexture.getInternalTexture() ? pU.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                FU = Number(`${UU}${uU}`),
                aU = this._textureMap.get(FU);
              aU ? nU.baseColorTexture = aU : dU.push(pF("baseColorOpacityTexture", dF(tU ? nF(tU, 0) : NF(1), tU ? nF(tU, 1) : NF(1), tU ? nF(tU, 2) : NF(1), nF(pU.geometryOpacityTexture, 0)), pU.vY()).then((async UU => {
                const uU = await this.exportTextureAsync(UU, FU);
                uU && (nU.baseColorTexture = uU)
              })))
            } else tU && dU.push(this.exportTextureAsync(tU).then((UU => {
              UU && (nU.baseColorTexture = UU)
            })));
            if (pU._useMetallicFromMetallicTextureBlue && aU) dU.push(this.exportTextureAsync(aU).then((UU => {
              UU && (nU.metallicRoughnessTexture = UU)
            })));
            else if (gU || aU) {
              const UU = aU && aU.getInternalTexture() ? aU.getInternalTexture().uniqueId : 0,
                uU = gU && gU.getInternalTexture() ? gU.getInternalTexture().uniqueId : 0,
                FU = Number(`${UU}${uU}`),
                tU = this._textureMap.get(FU);
              tU ? nU.metallicRoughnessTexture = tU : dU.push(pF("MetalRoughTexture", dF(pU.ambientOcclusionTexture ? nF(pU.ambientOcclusionTexture, 0) : NF(1), gU ? nF(gU, 0) : NF(1), aU ? nF(aU, 0) : NF(1)), pU.vY()).then((async UU => {
                const uU = await this.exportTextureAsync(UU, FU);
                uU && (nU.metallicRoughnessTexture = uU)
              })))
            }
          } else tU && dU.push(this.exportTextureAsync(tU).then((UU => {
            UU && (nU.baseColorTexture = UU)
          }))), aU && dU.push(this.exportTextureAsync(aU).then((UU => {
            UU && (nU.metallicRoughnessTexture = UU)
          })));
        return dU.length > 0 && (this._exporter._materialNeedsUVsSet.add(pU), await Promise.all(dU)), AU
      }
      _getTextureSampler(UU) {
        const uU = {};
        if (!UU || !(UU instanceof iU.b)) return uU;
        const FU = this._getGLTFTextureWrapMode(UU.wrapU);
        10497 !== FU && (uU.wrapS = FU);
        const tU = this._getGLTFTextureWrapMode(UU.wrapV);
        switch (10497 !== tU && (uU.wrapT = tU), UU.samplingMode) {
          case iU.b.LINEAR_LINEAR:
            uU.magFilter = 9729, uU.minFilter = 9729;
            break;
          case iU.b.LINEAR_NEAREST:
            uU.magFilter = 9729, uU.minFilter = 9728;
            break;
          case iU.b.NEAREST_LINEAR:
            uU.magFilter = 9728, uU.minFilter = 9729;
            break;
          case iU.b.NEAREST_LINEAR_MIPLINEAR:
            uU.magFilter = 9728, uU.minFilter = 9987;
            break;
          case iU.b.NEAREST_NEAREST:
            uU.magFilter = 9728, uU.minFilter = 9728;
            break;
          case iU.b.NEAREST_LINEAR_MIPNEAREST:
            uU.magFilter = 9728, uU.minFilter = 9985;
            break;
          case iU.b.LINEAR_NEAREST_MIPNEAREST:
            uU.magFilter = 9729, uU.minFilter = 9984;
            break;
          case iU.b.LINEAR_NEAREST_MIPLINEAR:
            uU.magFilter = 9729, uU.minFilter = 9986;
            break;
          case iU.b.NEAREST_NEAREST_MIPLINEAR:
            uU.magFilter = 9728, uU.minFilter = 9986;
            break;
          case iU.b.LINEAR_LINEAR_MIPLINEAR:
            uU.magFilter = 9729, uU.minFilter = 9987;
            break;
          case iU.b.LINEAR_LINEAR_MIPNEAREST:
            uU.magFilter = 9729, uU.minFilter = 9985;
            break;
          case iU.b.NEAREST_NEAREST_MIPNEAREST:
            uU.magFilter = 9728, uU.minFilter = 9984
        }
        return uU
      }
      _getGLTFTextureWrapMode(UU) {
        switch (UU) {
          case iU.b.WRAP_ADDRESSMODE:
            return 10497;
          case iU.b.CLAMP_ADDRESSMODE:
            return 33071;
          case iU.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return aU.Tools.Error(`Unsupported Texture Wrap Mode ${UU}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(UU, uU, FU) {
        const tU = {
            diffuseColor: UU._albedoColor,
            specularColor: UU._reflectivityColor,
            glossiness: UU._microSurface
          },
          aU = UU._albedoTexture,
          gU = UU._reflectivityTexture,
          pU = UU._useMicroSurfaceFromReflectivityMapAlpha;
        if (gU && !pU) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((aU || gU) && FU) {
          this._exporter._materialNeedsUVsSet.add(UU);
          const FU = this._exportTextureSampler(aU || gU),
            pU = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(aU, gU, tU),
            nU = this._exporter._textures;
          if (pU.baseColorTextureData) {
            const UU = await this._exportImageAsync(`baseColor${nU.length}`, pU.baseColorTextureData);
            uU.baseColorTexture = this._exportTextureInfo(UU, FU, aU?.coordinatesIndex)
          }
          if (pU.metallicRoughnessTextureData) {
            const UU = await this._exportImageAsync(`metallicRoughness${nU.length}`, pU.metallicRoughnessTextureData);
            uU.metallicRoughnessTexture = this._exportTextureInfo(UU, FU, gU?.coordinatesIndex)
          }
          return pU
        }
        return this._convertSpecularGlossinessToMetallicRoughness(tU)
      }
      async exportPBRMaterialAsync(UU, uU) {
        const FU = {},
          tU = {
            name: UU.name
          },
          aU = UU.isMetallicWorkflow();
        if (aU) {
          const uU = UU._albedoColor,
            tU = UU.alpha;
          uU && (FU.baseColorFactor = [uU.r, uU.g, uU.b, tU])
        }
        const gU = aU ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(UU._albedoColor, UU._metallic, UU._roughness, UU._albedoTexture, UU._metallicTexture, UU._metallicTexture, UU, FU, uU) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(UU, FU, uU);
        await this._setMetallicRoughnessPbrMaterialAsync(gU, UU, tU, FU, uU), await this._finishMaterialAsync(tU, UU);
        const pU = this._exporter._materials;
        return pU.push(tU), pU.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(UU, uU, FU, tU, gU) {
        if (EF(FU, uU), UU.baseColor.equalsWithEpsilon(iF, qF) && CU.WithinEpsilon(uU.alpha, 1, qF) || (tU.baseColorFactor = [UU.baseColor.r, UU.baseColor.g, UU.baseColor.b, uU.alpha]), null != UU.metallic && 1 !== UU.metallic && (tU.metallicFactor = UU.metallic), null != UU.roughness && 1 !== UU.roughness && (tU.roughnessFactor = UU.roughness), null == uU.backFaceCulling || uU.backFaceCulling || (uU._twoSidedLighting || aU.Tools.Warn(uU.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), FU.doubleSided = !0), gU) {
          const UU = [],
            aU = uU instanceof su ? uU._bumpTexture : uU.geometryNormalTexture;
          aU && UU.push(this.exportTextureAsync(aU).then((UU => {
            UU && (FU.normalTexture = UU, 1 !== aU.level && (FU.normalTexture.scale = aU.level))
          })));
          const gU = uU instanceof su ? uU._ambientTexture : uU.ambientOcclusionTexture;
          gU && UU.push(new Promise((async UU => {
            if (uU instanceof Vu && tU.metallicRoughnessTexture) {
              const uU = this._exportTextureSampler(gU),
                FU = this._exporter._textures[tU.metallicRoughnessTexture.index].source,
                aU = this._exportTextureInfo(FU, uU, gU.coordinatesIndex);
              return this._textureMap.set(gU.uniqueId, aU), this._exporter._extensionsPostExportTextures("exporter", aU, gU), UU(aU)
            }
            return UU(await this.exportTextureAsync(gU))
          })).then((async UU => {
            if (UU) {
              const tU = {
                index: UU.index,
                texCoord: UU.texCoord,
                extensions: UU.extensions
              };
              FU.occlusionTexture = tU, tU.strength = uU instanceof su ? uU._ambientTextureStrength : uU.ambientOcclusionTexture.level
            }
          })));
          const pU = uU instanceof su ? uU._emissiveTexture : uU.emissionColorTexture;
          pU && UU.push(this.exportTextureAsync(pU).then((UU => {
            UU && (FU.emissiveTexture = UU)
          }))), UU.length > 0 && (this._exporter._materialNeedsUVsSet.add(uU), await Promise.all(UU))
        }
        const pU = uU instanceof su ? uU._emissiveColor : uU.emissionColor;
        pU.equalsWithEpsilon(sF, qF) || (FU.emissiveFactor = pU.opU()), FU.pbrMetallicRoughness = tU
      }
      async exportOpenPBRMaterialAsync(UU, uU) {
        const FU = {},
          tU = {
            name: UU.name
          },
          aU = UU.baseColor,
          gU = UU.geometryOpacity;
        aU && (FU.baseColorFactor = [aU.r, aU.g, aU.b, gU]);
        const pU = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(UU.baseColor, UU.baseMetalness, UU.specularRoughness, UU.baseColorTexture, UU.baseMetalnessTexture, UU.specularRoughnessTexture, UU, FU, uU);
        await this._setMetallicRoughnessPbrMaterialAsync(pU, UU, tU, FU, uU), await this._finishMaterialAsync(tU, UU);
        const nU = this._exporter._materials;
        return nU.push(tU), nU.length - 1
      }
      async exportTextureAsync(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = this._textureMap.get(uU ?? UU.uniqueId);
        if (FU) return FU;
        const tU = this._exportTextureSampler(UU),
          aU = await this._exportTextureImageAsync(UU);
        return FU = this._exportTextureInfo(aU, tU, UU.coordinatesIndex), this._textureMap.set(uU ?? UU.uniqueId, FU), this._exporter._extensionsPostExportTextures("exporter", FU, UU), FU
      }
      async _exportTextureImageAsync(UU) {
        const uU = UU.mimeType ?? "none",
          FU = this._internalTextureToImage,
          tU = UU.getInternalTexture().uniqueId;
        FU[tU] = FU[tU] || {};
        let gU = FU[tU][uU];
        return void 0 === gU && (gU = (async () => {
          const FU = await bF(UU);
          if (FU && GF(FU.mimeType) && ("none" === uU || FU.mimeType === uU)) return await this._exportImageAsync(UU.name, new Blob([FU.data], {
            type: FU.mimeType
          }));
          let tU = "image/png";
          "none" !== uU && (GF(uU) ? tU = uU : (tU = "image/png", aU.Tools.Warn(`Unsupported media type: ${uU}. Exporting texture as PNG.`)));
          const gU = UU.getSize(),
            pU = await (0, vU.e)(UU),
            nU = await (0, PU.EncodeImageAsync)(pU, gU.width, gU.height, tU);
          return await this._exportImageAsync(UU.name, nU)
        })(), FU[tU][uU] = gU), await gU
      }
      async _exportImageAsync(UU, uU) {
        const FU = this._exporter._images;
        let tU;
        if (this._exporter._shouldUseGlb) {
          tU = {
            name: UU,
            mimeType: uU.type,
            bufferView: void 0
          };
          const FU = await uU.arrayBuffer(),
            aU = this._exporter._bufferManager.createBufferView(new Uint8Array(FU));
          this._exporter._bufferManager.setBufferView(tU, aU)
        } else {
          const gU = UU.replace(/\.\/|\/|\.\\|\\/g, "_"),
            pU = function(UU) {
              switch (UU) {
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
            }(uU.type);
          let nU = gU + pU;
          FU.some((UU => UU.uri === nU)) && (nU = `${gU}_${aU.Tools.RandomId()}${pU}`), tU = {
            name: UU,
            uri: nU
          }, this._exporter._imageData[nU] = uU
        }
        return FU.push(tU), FU.length - 1
      }
      _exportTextureInfo(UU, uU, FU) {
        const tU = this._exporter._textures;
        let aU = tU.findIndex((FU => FU.sampler == uU && FU.source === UU)); - 1 === aU && (aU = tU.length, tU.push({
          source: UU,
          sampler: uU
        }));
        const gU = {
          index: aU
        };
        return FU && (gU.texCoord = FU), gU
      }
      _exportTextureSampler(UU) {
        const uU = this._getTextureSampler(UU),
          FU = this._exporter._samplers,
          tU = FU.findIndex((UU => UU.minFilter === uU.minFilter && UU.magFilter === uU.magFilter && UU.wrapS === uU.wrapS && UU.wrapT === uU.wrapT));
        return -1 !== tU ? tU : (FU.push(uU), FU.length - 1)
      }
    }
    var JF = FU(43825),
      SF = FU(43968);
    (0, SF.d)();
    var ZF = FU(40409);
    const jF = tU.Matrix.Compose(new tU.tL(-1, 1, 1), tU.Quaternion.Identity(), tU.tL.Zero());

    function QF(UU, uU) {
      if (!(UU instanceof oU.c)) return !1;
      if (uU) {
        if (!UU.getWorldMatrix().equalsWithEpsilon(tU.Matrix.IdentityReadOnly, ZF.d)) return !1
      } else {
        if (!UU.getWorldMatrix().multiplyToRef(jF, tU.TmpVectors.Matrix[0]).equalsWithEpsilon(tU.Matrix.IdentityReadOnly, ZF.d)) return !1
      }
      return !(UU instanceof WU.b && UU.geometry)
    }
    const rF = tU.tL.ZeroReadOnly,
      IF = tU.Quaternion.Identity(),
      kF = tU.tL.OneReadOnly,
      BF = new tU.tL(-1, 1, 1);

    function MF(UU, uU) {
      const {
        byteOffset: FU,
        byteStride: tU,
        type: aU,
        normalized: gU
      } = UU, pU = UU.getSize(), nU = uU.reduce(((UU, uU) => uU.getTotalVertices() > UU ? uU.getTotalVertices() : UU), -Number.MAX_VALUE);
      return {
        byteOffset: FU,
        byteStride: tU,
        componentCount: pU,
        type: aU,
        count: nU * pU,
        normalized: gU,
        totalVertices: nU,
        kind: UU.getKind()
      }
    }

    function XF(UU) {
      switch (UU) {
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

    function RF(UU) {
      switch (UU) {
        case AU.h.PositionKind:
        case AU.h.NormalKind:
        case AU.h.TangentKind:
        case AU.h.ColorKind:
        case AU.h.MatricesIndicesKind:
        case AU.h.MatricesIndicesExtraKind:
        case AU.h.MatricesWeightsKind:
        case AU.h.MatricesWeightsExtraKind:
        case AU.h.UVKind:
        case AU.h.UV2Kind:
        case AU.h.UV3Kind:
        case AU.h.UV4Kind:
        case AU.h.UV5Kind:
        case AU.h.UV6Kind:
          return !0
      }
      return !1
    }

    function fF(UU) {
      const uU = Math.sqrt(UU.x * UU.x + UU.y * UU.y + UU.z * UU.z);
      uU > 0 && (UU.x /= uU, UU.y /= uU, UU.z /= uU)
    }

    function lF(UU) {
      return UU.x *= -1, UU
    }

    function OF(UU) {
      if (UU.x * UU.x + UU.y * UU.y > .5) {
        const uU = Math.abs(UU.x),
          FU = Math.abs(UU.y);
        if (uU > FU) {
          const FU = Math.sign(UU.x);
          UU.x = uU, UU.y *= -FU, UU.z *= -FU, UU.w *= FU
        } else {
          const uU = Math.sign(UU.y);
          UU.x *= -uU, UU.y = FU, UU.z *= uU, UU.w *= -uU
        }
      } else {
        const uU = Math.abs(UU.z),
          FU = Math.abs(UU.w);
        if (uU > FU) {
          const FU = Math.sign(UU.z);
          UU.x *= -FU, UU.y *= FU, UU.z = uU, UU.w *= -FU
        } else {
          const uU = Math.sign(UU.w);
          UU.x *= uU, UU.y *= -uU, UU.z *= -uU, UU.w = FU
        }
      }
      return UU
    }

    function TF(UU) {
      UU.lFU(-UU.z, UU.w, UU.x, -UU.y)
    }

    function HF(UU, uU) {
      const FU = tU.tL.FromArrayToRef(uU.translation || [0, 0, 0], 0, tU.TmpVectors.tL[0]),
        aU = tU.Quaternion.FromArrayToRef(uU.rotation || [0, 0, 0, 1], 0, tU.TmpVectors.Quaternion[0]),
        gU = tU.Matrix.ComposeToRef(kF, aU, FU, tU.TmpVectors.Matrix[0]),
        pU = tU.tL.FromArrayToRef(UU.translation || [0, 0, 0], 0, tU.TmpVectors.tL[2]),
        nU = tU.Quaternion.FromArrayToRef(UU.rotation || [0, 0, 0, 1], 0, tU.TmpVectors.Quaternion[1]),
        NU = tU.Matrix.ComposeToRef(kF, nU, pU, tU.TmpVectors.Matrix[1]);
      gU.multiplyToRef(NU, NU), NU.decompose(void 0, aU, FU), FU.equalsWithEpsilon(rF, ZF.d) ? delete uU.translation : uU.translation = FU.opU(), aU.equalsWithEpsilon(IF, ZF.d) ? delete uU.rotation : uU.rotation = aU.opU(), uU.scale && delete uU.scale
    }

    function mF(UU, uU) {
      if (!(uU instanceof oU.c)) return !1;
      if (!(1 === uU.getChildren().length && 0 === UU.getChildren().length && UU.parent === uU)) return !1;
      const FU = UU.vY(),
        tU = UU instanceof SF.e && !FU.useRightHandedSystem ? BF : kF;
      return !!uU.Qo.equalsWithEpsilon(tU, ZF.d) || (yU.c.Warn(`Cannot collapse node ${UU.name} into parent node ${uU.name} with modified scaling.`), !1)
    }

    function wF(UU) {
      if (UU instanceof Array) {
        const uU = new Float32Array(UU);
        return new Uint8Array(uU.buffer, uU.byteOffset, uU.byteLength)
      }
      return ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU)
    }

    function YF(UU, uU) {
      for (const [FU, tU] of Object.entries(UU)) {
        const aU = uU[FU];
        (Array.isArray(tU) && Array.isArray(aU) && VF(tU, aU) || tU === aU) && delete UU[FU]
      }
      return UU
    }

    function VF(UU, uU) {
      return UU.length === uU.length && UU.every(((UU, FU) => UU === uU[FU]))
    }
    const DF = new Map([
      [Int8Array, (UU, uU, FU) => UU.setInt8(uU, FU)],
      [Uint8Array, (UU, uU, FU) => UU.setUint8(uU, FU)],
      [Uint8ClampedArray, (UU, uU, FU) => UU.setUint8(uU, FU)],
      [Int16Array, (UU, uU, FU) => UU.setInt16(uU, FU, !0)],
      [Uint16Array, (UU, uU, FU) => UU.setUint16(uU, FU, !0)],
      [Int32Array, (UU, uU, FU) => UU.setInt32(uU, FU, !0)],
      [Uint32Array, (UU, uU, FU) => UU.setUint32(uU, FU, !0)],
      [Float32Array, (UU, uU, FU) => UU.setFloat32(uU, FU, !0)],
      [Float64Array, (UU, uU, FU) => UU.setFloat64(uU, FU, !0)]
    ]);
    class Ut {
      writeTypedArray(UU) {
        this._checkGrowBuffer(UU.byteLength);
        const uU = DF.get(UU.constructor);
        for (let FU = 0; FU < UU.length; FU++) uU(this._dataView, this._byteOffset, UU[FU]), this._byteOffset += UU.BYTES_PER_ELEMENT
      }
      constructor(UU) {
        this._data = new Uint8Array(UU), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(UU) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, UU), this._byteOffset++
      }
      writeInt8(UU) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, UU), this._byteOffset++
      }
      writeInt16(UU) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, UU, !0), this._byteOffset += 2
      }
      writeUInt16(UU) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, UU, !0), this._byteOffset += 2
      }
      writeInt32(UU) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, UU, !0), this._byteOffset += 4
      }
      writeUInt32(UU) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, UU, !0), this._byteOffset += 4
      }
      writeFloat32(UU) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, UU, !0), this._byteOffset += 4
      }
      writeFloat64(UU) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, UU, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(UU) {
        const uU = this.byteOffset + UU;
        if (uU > this._data.byteLength) {
          const UU = new Uint8Array(2 * uU);
          UU.set(this._data), this._data = UU, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function ut(UU) {
      return UU % 4 === 0 ? 4 : UU % 2 === 0 ? 2 : 1
    }
    class Ft {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(UU) {
        let uU = 0;
        this._bufferViewToData.forEach((UU => {
          uU += UU.byteLength
        }));
        const FU = new Ut(uU),
          tU = Array.from(this._bufferViewToData.keys()).sort(((UU, uU) => ut(uU.byteLength) - ut(UU.byteLength)));
        for (const aU of tU) {
          aU.byteOffset = FU.byteOffset, UU.push(aU);
          const uU = UU.length - 1,
            tU = this.getPropertiesWithBufferView(aU);
          for (const UU of tU) UU.bufferView = uU;
          FU.writeTypedArray(this._bufferViewToData.get(aU)), this._bufferViewToData.delete(aU)
        }
        return FU.getOutputData()
      }
      createBufferView(UU, uU) {
        const FU = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: UU.byteLength,
          byteStride: uU
        };
        return this._bufferViewToData.set(FU, UU), FU
      }
      createAccessor(UU, uU, FU, tU, aU, gU, pU) {
        this._verifyBufferView(UU);
        const nU = {
          bufferView: void 0,
          componentType: FU,
          count: tU,
          type: uU,
          min: gU?.min,
          max: gU?.max,
          normalized: pU,
          byteOffset: aU
        };
        return this.setBufferView(nU, UU), this._accessorToBufferView.set(nU, UU), nU
      }
      setBufferView(UU, uU) {
        this._verifyBufferView(uU);
        this.getPropertiesWithBufferView(uU).push(UU)
      }
      removeBufferView(UU) {
        const uU = this.getPropertiesWithBufferView(UU);
        for (const FU of uU) void 0 !== FU.bufferView && delete FU.bufferView;
        this._bufferViewToData.delete(UU), this._bufferViewToProperties.delete(UU), this._accessorToBufferView.forEach(((uU, FU) => {
          uU === UU && (void 0 !== FU.byteOffset && delete FU.byteOffset, this._accessorToBufferView.delete(FU))
        }))
      }
      getBufferView(UU) {
        const uU = this._accessorToBufferView.get(UU);
        return this._verifyBufferView(uU), uU
      }
      getPropertiesWithBufferView(UU) {
        return this._verifyBufferView(UU), this._bufferViewToProperties.set(UU, this._bufferViewToProperties.get(UU) ?? []), this._bufferViewToProperties.get(UU)
      }
      getData(UU) {
        return this._verifyBufferView(UU), this._bufferViewToData.get(UU)
      }
      _verifyBufferView(UU) {
        if (void 0 === UU || !this._bufferViewToData.has(UU)) throw new Error(`BufferView ${UU} not found in BufferManager.`)
      }
    }
    var tt = FU(43972);
    (0, tt.f)();
    var gt = FU(44227);
    (0, gt.f)();
    var pt = FU(44034),
      nt = FU(44872);
    (0, nt.e)();
    let Nt = (() => {
      var UU;
      let uU, FU, tU = [],
        aU = [],
        gU = [],
        pU = [];
      return UU = class {
        get influence() {
          return this._influence
        }
        set influence(UU) {
          if (this._influence === UU) return;
          const uU = this._influence;
          this._influence = UU, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === uU || 0 === UU)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(UU) {
          this._animationPropertiesOverride = UU
        }
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = UU, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new UF.c, this._onDataLayoutChanged = new UF.c, this.id = (0, hU.l)(this, tU, void 0), this.morphTargetManager = ((0, hU.l)(this, aU), (0, hU.l)(this, gU, null)), this._animationPropertiesOverride = ((0, hU.l)(this, pU), null), this.id = UU, this.morphTargetManager = nU, this._scene = FU || LU.e.LastCreatedScene, this.influence = uU, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        MdU(UU) {
          const uU = this.hasPositions;
          this._positions = UU, uU !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(UU) {
          const uU = this.hasNormals;
          this._normals = UU, uU !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(UU) {
          const uU = this.hasTangents;
          this._tangents = UU, uU !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(UU) {
          const uU = this.hasUVs;
          this._uvs = UU, uU !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(UU) {
          const uU = this.hasUV2s;
          this._uv2s = UU, uU !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(UU) {
          const uU = this.hasColors;
          this._colors = UU, uU !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const uU = Gu.b.Clone((() => new UU(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return uU._positions = this._positions, uU._normals = this._normals, uU._tangents = this._tangents, uU._uvs = this._uvs, uU._uv2s = this._uv2s, uU._colors = this._colors, uU
        }
        serialize() {
          const UU = {};
          return UU.name = this.name, UU.influence = this.influence, null != this.id && (UU.id = this.id), UU.uniqueId = this.uniqueId, UU.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (UU.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (UU.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (UU.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (UU.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (UU.colors = Array.prototype.slice.call(this.getColors())), Gu.b.AppendSerializedAnimations(this, UU), UU
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(uU, FU) {
          let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const aU = new UU(uU.name, uU.influence, FU, tU);
          if (aU.MdU(uU.positions), null != uU.id && (aU.id = uU.id), uU.normals && aU.setNormals(uU.normals), uU.tangents && aU.setTangents(uU.tangents), uU.uvs && aU.setUVs(uU.uvs), uU.uv2s && aU.setUV2s(uU.uv2s), uU.colors && aU.setColors(uU.colors), uU.animations) {
            for (let UU = 0; UU < uU.animations.length; UU++) {
              const FU = uU.animations[UU],
                tU = (0, Xu.c)("BABYLON.Animation");
              tU && aU.animations.push(tU.Parse(FU))
            }
            uU.autoAnimate && FU && FU.beginAnimation(aU, uU.autoAnimateFrom, uU.autoAnimateTo, uU.autoAnimateLoop, uU.autoAnimateSpeed || 1)
          }
          return aU
        }
        static FromMesh(uU, FU, tU) {
          FU || (FU = uU.name);
          const aU = new UU(FU, tU, uU.vY(), uU.morphTargetManager);
          return aU.MdU(uU.getVerticesData(BU.n.PositionKind)), uU.isVerticesDataPresent(BU.n.NormalKind) && aU.setNormals(uU.getVerticesData(BU.n.NormalKind)), uU.isVerticesDataPresent(BU.n.TangentKind) && aU.setTangents(uU.getVerticesData(BU.n.TangentKind)), uU.isVerticesDataPresent(BU.n.UVKind) && aU.setUVs(uU.getVerticesData(BU.n.UVKind)), uU.isVerticesDataPresent(BU.n.UV2Kind) && aU.setUV2s(uU.getVerticesData(BU.n.UV2Kind)), uU.isVerticesDataPresent(BU.n.ColorKind) && aU.setColors(uU.getVerticesData(BU.n.ColorKind)), aU
        }
      }, (() => {
        const nU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, EU.K)()], FU = [(0, EU.K)()], (0, hU.j)(null, null, uU, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: UU => "id" in UU,
            get: UU => UU.id,
            set: (UU, uU) => {
              UU.id = uU
            }
          },
          metadata: nU
        }, tU, aU), (0, hU.j)(null, null, FU, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: UU => "morphTargetManager" in UU,
            get: UU => UU.morphTargetManager,
            set: (UU, uU) => {
              UU.morphTargetManager = uU
            }
          },
          metadata: nU
        }, gU, pU), nU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nU
        })
      })(), UU
    })();
    var dt, At = FU(44921),
      ot = FU(44027);
    ! function(UU) {
      UU[UU.INTANGENT = 0] = "INTANGENT", UU[UU.OUTTANGENT = 1] = "OUTTANGENT"
    }(dt || (dt = {}));
    class Wt {
      static _IsTransformable(UU) {
        return UU && (UU instanceof oU.c || UU instanceof tt.d || UU instanceof ot.c)
      }
      static _CreateNodeAnimation(UU, uU, FU, tU, gU) {
        if (this._IsTransformable(UU)) {
          const pU = [],
            nU = [],
            NU = uU.getKeys(),
            dU = Wt._CalculateMinMaxKeyFrames(NU),
            AU = Wt._DeduceInterpolation(NU, FU, tU),
            oU = AU.interpolationType,
            WU = AU.shouldBakeAnimation;
          if (WU ? Wt._CreateBakedAnimation(UU, uU, FU, dU.min, dU.max, uU.framePerSecond, gU, pU, nU, dU, tU) : "LINEAR" === oU || "STEP" === oU ? Wt._CreateLinearOrStepAnimation(UU, uU, FU, pU, nU, tU) : "CUBICSPLINE" === oU ? Wt._CreateCubicSplineAnimation(UU, uU, FU, pU, nU, tU) : Wt._CreateBakedAnimation(UU, uU, FU, dU.min, dU.max, uU.framePerSecond, gU, pU, nU, dU, tU), pU.length && nU.length) {
            return {
              inputs: pU,
              outputs: nU,
              samplerInterpolation: oU,
              inputsMin: WU ? dU.min : aU.Tools.FloatRound(dU.min / uU.framePerSecond),
              inputsMax: WU ? dU.max : aU.Tools.FloatRound(dU.max / uU.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(UU) {
        let uU = null,
          FU = "VEC3",
          tU = !1;
        const gU = UU.targetProperty.split(".");
        switch (gU[0]) {
          case "Qo":
            uU = "scale";
            break;
          case "position":
            uU = "translation";
            break;
          case "rotation":
            FU = "VEC4", uU = "rotation";
            break;
          case "rotationQuaternion":
            FU = "VEC4", tU = !0, uU = "rotation";
            break;
          case "influence":
            FU = "SCALAR", uU = "weights";
            break;
          default:
            aU.Tools.Error(`Unsupported animatable property ${gU[0]}`)
        }
        return uU ? {
          animationChannelTargetPath: uU,
          dataAccessorType: FU,
          useQuaternion: tU
        } : (aU.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        let oU;
        if (Wt._IsTransformable(UU) && UU.animations)
          for (const WU of UU.animations) {
            if (AU && !AU(WU)) continue;
            const aU = Wt._DeduceAnimationInfo(WU);
            aU && (oU = {
              name: WU.name,
              samplers: [],
              channels: []
            }, Wt._AddAnimation(`${WU.name}`, WU.hasRunningRuntimeAnimations ? uU : oU, UU, WU, aU.dataAccessorType, aU.animationChannelTargetPath, tU, gU, pU, nU, aU.useQuaternion, NU, dU), oU.samplers.length && oU.channels.length && FU.push(oU))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        let oU;
        if (UU instanceof At.b) {
          const aU = UU.morphTargetManager;
          if (aU)
            for (let WU = 0; WU < aU.numTargets; ++WU) {
              const KU = aU.getTarget(WU);
              for (const xU of KU.animations) {
                if (AU && !AU(xU)) continue;
                const KU = new nt.c(`${xU.name}`, "influence", xU.framePerSecond, xU.dataType, xU.rU, xU.enableBlending),
                  LU = [],
                  eU = xU.getKeys();
                for (let UU = 0; UU < eU.length; ++UU) {
                  const uU = eU[UU];
                  for (let UU = 0; UU < aU.numTargets; ++UU) UU == WU ? LU.push(uU) : LU.push({
                    frame: uU.frame,
                    value: 0
                  })
                }
                KU.setKeys(LU, !0);
                const bU = Wt._DeduceAnimationInfo(KU);
                bU && (oU = {
                  name: KU.name,
                  samplers: [],
                  channels: []
                }, Wt._AddAnimation(xU.name, xU.hasRunningRuntimeAnimations ? uU : oU, UU, KU, bU.dataAccessorType, bU.animationChannelTargetPath, tU, gU, pU, nU, bU.useQuaternion, NU, dU, aU.numTargets), oU.samplers.length && oU.channels.length && FU.push(oU))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        let AU;
        if (UU.animationGroups) {
          const oU = UU.animationGroups;
          for (const WU of oU) {
            const oU = new Map,
              KU = new Map,
              xU = new Set,
              LU = WU.to - WU.from;
            AU = {
              name: WU.name,
              channels: [],
              samplers: []
            };
            for (let uU = 0; uU < WU.targetedAnimations.length; ++uU) {
              const dU = WU.targetedAnimations[uU],
                LU = dU.target,
                eU = dU.animation;
              if (NU && !NU(eU)) continue;
              const bU = nU.has(LU);
              if (this._IsTransformable(LU) || 1 === LU.length && this._IsTransformable(LU[0])) {
                const UU = Wt._DeduceAnimationInfo(dU.animation);
                if (UU) {
                  const uU = this._IsTransformable(LU) ? LU : this._IsTransformable(LU[0]) ? LU[0] : null;
                  uU && Wt._AddAnimation(`${eU.name}`, AU, uU, eU, UU.dataAccessorType, UU.animationChannelTargetPath, FU, tU, aU, gU, UU.useQuaternion, pU, bU)
                }
              } else if (LU instanceof Nt || 1 === LU.length && LU[0] instanceof Nt) {
                if (Wt._DeduceAnimationInfo(dU.animation)) {
                  const uU = LU instanceof Nt ? LU : LU[0];
                  if (uU) {
                    const FU = UU.morphTargetManagers.find((UU => {
                      for (let FU = 0; FU < UU.numTargets; ++FU)
                        if (UU.getTarget(FU) === uU) return !0;
                      return !1
                    }));
                    if (FU) {
                      const tU = UU.meshes.find((UU => UU.morphTargetManager === FU));
                      tU && (oU.has(tU) || oU.set(tU, new Map), oU.get(tU)?.set(uU, eU), xU.add(tU), KU.set(tU, eU))
                    }
                  }
                }
              }
            }
            xU.forEach((UU => {
              const uU = UU.morphTargetManager;
              let nU = null;
              const NU = [],
                dU = KU.get(UU).getKeys(),
                xU = dU.length;
              for (let FU = 0; FU < xU; ++FU)
                for (let tU = 0; tU < uU.numTargets; ++tU) {
                  const aU = uU.getTarget(tU),
                    gU = oU.get(UU);
                  if (gU) {
                    const uU = gU.get(aU);
                    uU ? (nU || (nU = new nt.c(`${WU.name}_${UU.name}_MorphWeightAnimation`, "influence", uU.framePerSecond, nt.c.ANIMATIONTYPE_FLOAT, uU.rU, uU.enableBlending)), NU.push(uU.getKeys()[FU])) : NU.push({
                      frame: WU.from + LU / xU * FU,
                      value: aU.influence,
                      inTangent: dU[0].inTangent ? 0 : void 0,
                      outTangent: dU[0].outTangent ? 0 : void 0
                    })
                  }
                }
              nU.setKeys(NU, !0);
              const eU = Wt._DeduceAnimationInfo(nU);
              eU && Wt._AddAnimation(`${WU.name}_${UU.name}_MorphWeightAnimation`, AU, UU, nU, eU.dataAccessorType, eU.animationChannelTargetPath, FU, tU, aU, gU, eU.useQuaternion, pU, !1, uU?.numTargets)
            })), AU.channels.length && AU.samplers.length && (dU?.set(WU, uU.length), uU.push(AU))
          }
        }
      }
      static _AddAnimation(UU, uU, FU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU) {
        const LU = Wt._CreateNodeAnimation(FU, aU, pU, oU, WU);
        let eU, bU, qU, CU, vU, iU;
        if (LU) {
          if (xU) {
            let UU, uU = 0;
            const FU = [];
            for (; LU.inputs.length > 0;) UU = LU.inputs.shift(), uU % xU == 0 && FU.push(UU), uU++;
            LU.inputs = FU
          }
          const UU = nU.get(FU),
            aU = new Float32Array(LU.inputs);
          eU = NU.createBufferView(aU), bU = NU.createAccessor(eU, "SCALAR", 5126, LU.inputs.length, void 0, {
            min: [LU.inputsMin],
            max: [LU.inputsMax]
          }), AU.push(bU), qU = AU.length - 1;
          const dU = new tU.Quaternion,
            oU = new tU.tL,
            WU = new tU.tL,
            sU = FU instanceof tt.d,
            GU = XF(gU),
            PU = new Float32Array(LU.outputs.length * GU);
          LU.outputs.forEach((function(UU, uU) {
            let FU = UU;
            switch (pU) {
              case "translation":
                KU && (tU.tL.FromArrayToRef(UU, 0, WU), lF(WU), WU.toArray(FU));
                break;
              case "rotation":
                4 === UU.length ? tU.Quaternion.FromArrayToRef(UU, 0, dU) : (FU = new Array(4), tU.tL.FromArrayToRef(UU, 0, oU), tU.Quaternion.FromEulerVectorToRef(oU, dU)), KU && (OF(dU), sU && TF(dU)), dU.toArray(FU)
            }
            PU.set(FU, uU * GU)
          })), eU = NU.createBufferView(PU), bU = NU.createAccessor(eU, gU, 5126, LU.outputs.length), AU.push(bU), CU = AU.length - 1, vU = {
            interpolation: LU.samplerInterpolation,
            input: qU,
            output: CU
          }, uU.samplers.push(vU), iU = {
            sampler: uU.samplers.length - 1,
            target: {
              node: UU,
              path: pU
            }
          }, uU.channels.push(iU)
        }
      }
      static _CreateBakedAnimation(UU, uU, FU, gU, pU, nU, NU, dU, AU, oU, WU) {
        let KU;
        const xU = tU.Quaternion.Identity();
        let LU, eU, bU, qU, CU, vU = null,
          iU = null;
        oU.min = aU.Tools.FloatRound(gU / nU);
        const sU = uU.getKeys();
        for (let tU = 0, GU = sU.length; tU < GU; ++tU) {
          if (eU = sU[tU], tU + 1 < GU)
            if (bU = sU[tU + 1], eU.value.equals && eU.value.equals(bU.value) || eU.value === bU.value) {
              if (0 !== tU) continue;
              CU = eU.frame
            } else CU = bU.frame;
          else {
            if (qU = sU[tU - 1], eU.value.equals && eU.value.equals(qU.value) || eU.value === qU.value) continue;
            CU = pU
          }
          if (CU)
            for (let tU = eU.frame; tU <= CU; tU += NU) {
              if (LU = aU.Tools.FloatRound(tU / nU), LU === vU) continue;
              vU = LU, iU = LU;
              const gU = {
                key: 0,
                repeatCount: 0,
                rU: uU.rU
              };
              KU = uU._interpolate(tU, gU), Wt._SetInterpolatedValue(UU, KU, LU, uU, FU, xU, dU, AU, WU)
            }
        }
        iU && (oU.max = iU)
      }
      static _ConvertFactorToVector3OrQuaternion(UU, uU, FU, gU, pU) {
        const nU = Wt._GetBasePositionRotationOrScale(uU, gU, pU),
          NU = FU.targetProperty.split("."),
          dU = NU ? NU[1] : "",
          AU = pU ? tU.Quaternion.FromArray(nU).normalize() : tU.tL.FromArray(nU);
        switch (dU) {
          case "x":
          case "y":
          case "z":
            AU[dU] = UU;
            break;
          case "w":
            AU.w = UU;
            break;
          default:
            aU.Tools.Error(`glTFAnimation: Unsupported component name "${dU}"!`)
        }
        return AU
      }
      static _SetInterpolatedValue(UU, uU, FU, aU, gU, pU, nU, NU, dU) {
        let AU;
        nU.push(FU), "weights" !== gU ? (aU.dataType === nt.c.ANIMATIONTYPE_FLOAT && (uU = this._ConvertFactorToVector3OrQuaternion(uU, UU, aU, gU, dU)), "rotation" === gU ? (dU ? pU = uU : (AU = uU, tU.Quaternion.RotationYawPitchRollToRef(AU.y, AU.x, AU.z, pU)), NU.push(pU.opU())) : (AU = uU, NU.push(AU.opU()))) : NU.push([uU])
      }
      static _CreateLinearOrStepAnimation(UU, uU, FU, tU, aU, gU) {
        for (const pU of uU.getKeys()) tU.push(pU.frame / uU.framePerSecond), Wt._AddKeyframeValue(pU, uU, aU, FU, UU, gU)
      }
      static _CreateCubicSplineAnimation(UU, uU, FU, tU, aU, gU) {
        uU.getKeys().forEach((function(pU) {
          tU.push(pU.frame / uU.framePerSecond), Wt._AddSplineTangent(dt.INTANGENT, aU, FU, "CUBICSPLINE", pU, gU), Wt._AddKeyframeValue(pU, uU, aU, FU, UU, gU), Wt._AddSplineTangent(dt.OUTTANGENT, aU, FU, "CUBICSPLINE", pU, gU)
        }))
      }
      static _GetBasePositionRotationOrScale(UU, uU, FU) {
        let aU;
        if ("rotation" === uU)
          if (FU) {
            aU = (UU.rotationQuaternion ?? tU.Quaternion.Identity()).opU()
          } else {
            aU = (UU.rotation ?? tU.tL.Zero()).opU()
          }
        else if ("translation" === uU) {
          aU = (UU.position ?? tU.tL.Zero()).opU()
        } else {
          aU = (UU.Qo ?? tU.tL.One()).opU()
        }
        return aU
      }
      static _AddKeyframeValue(UU, uU, FU, gU, pU, nU) {
        let NU;
        const dU = uU.dataType;
        if (dU === nt.c.ANIMATIONTYPE_VECTOR3) {
          let uU = UU.value.opU();
          if ("rotation" === gU) {
            const UU = tU.tL.FromArray(uU);
            uU = tU.Quaternion.RotationYawPitchRoll(UU.y, UU.x, UU.z).opU()
          }
          FU.push(uU)
        } else if (dU === nt.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === gU) FU.push([UU.value]);
          else if (NU = this._ConvertFactorToVector3OrQuaternion(UU.value, pU, uU, gU, nU), NU) {
            if ("rotation" === gU) {
              const UU = nU ? NU : tU.Quaternion.RotationYawPitchRoll(NU.y, NU.x, NU.z).normalize();
              FU.push(UU.opU())
            }
            FU.push(NU.opU())
          }
        } else dU === nt.c.ANIMATIONTYPE_QUATERNION ? FU.push(UU.value.normalize().opU()) : aU.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(UU, uU, FU) {
        let tU, aU, gU = !1;
        if ("rotation" === uU && !FU) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let pU = 0, nU = UU.length; pU < nU; ++pU)
          if (aU = UU[pU], aU.inTangent || aU.outTangent)
            if (tU) {
              if ("CUBICSPLINE" !== tU) {
                tU = "LINEAR", gU = !0;
                break
              }
            } else tU = "CUBICSPLINE";
        else if (tU) {
          if ("CUBICSPLINE" === tU || aU.interpolation && 1 === aU.interpolation && "STEP" !== tU) {
            tU = "LINEAR", gU = !0;
            break
          }
        } else tU = aU.interpolation && 1 === aU.interpolation ? "STEP" : "LINEAR";
        return tU || (tU = "LINEAR"), {
          interpolationType: tU,
          shouldBakeAnimation: gU
        }
      }
      static _AddSplineTangent(UU, uU, FU, aU, gU, pU) {
        let nU;
        const NU = UU === dt.INTANGENT ? gU.inTangent : gU.outTangent;
        if ("CUBICSPLINE" === aU) {
          if ("rotation" === FU)
            if (NU)
              if (pU) nU = NU.opU();
              else {
                const UU = NU;
                nU = tU.Quaternion.RotationYawPitchRoll(UU.y, UU.x, UU.z).opU()
              }
          else nU = [0, 0, 0, 0];
          else nU = "weights" === FU ? NU ? [NU] : [0] : NU ? NU.opU() : [0, 0, 0];
          uU.push(nU)
        }
      }
      static _CalculateMinMaxKeyFrames(UU) {
        let uU = 1 / 0,
          FU = -1 / 0;
        return UU.forEach((function(UU) {
          uU = Math.min(uU, UU.frame), FU = Math.max(FU, UU.frame)
        })), {
          min: uU,
          max: FU
        }
      }
    }

    function Kt(UU, uU, FU, gU, pU, nU) {
      const NU = {
          attributes: {},
          influence: UU.influence,
          name: UU.name
        },
        dU = uU.geometry;
      if (!dU) return aU.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), NU;
      const oU = nU ? -1 : 1,
        WU = tU.tL.Zero();
      let KU, xU;
      if (UU.hasPositions) {
        const gU = UU.getPositions(),
          nU = dU.getVerticesData(AU.h.PositionKind);
        if (nU) {
          const UU = new Float32Array(nU.length),
            uU = [1 / 0, 1 / 0, 1 / 0],
            aU = [-1 / 0, -1 / 0, -1 / 0];
          xU = nU.length / 3, KU = 0;
          for (let FU = KU; FU < xU; ++FU) {
            const pU = tU.tL.FromArray(nU, 3 * FU);
            tU.tL.FromArray(gU, 3 * FU).subtractToRef(pU, WU), WU.x *= oU, uU[0] = Math.min(uU[0], WU.x), aU[0] = Math.max(aU[0], WU.x), uU[1] = Math.min(uU[1], WU.y), aU[1] = Math.max(aU[1], WU.y), uU[2] = Math.min(uU[2], WU.z), aU[2] = Math.max(aU[2], WU.z), UU[3 * FU] = WU.x, UU[3 * FU + 1] = WU.y, UU[3 * FU + 2] = WU.z
          }
          const dU = FU.createBufferView(UU, 12),
            AU = FU.createAccessor(dU, "VEC3", 5126, gU.length / 3, 0, {
              min: uU,
              max: aU
            });
          pU.push(AU), NU.attributes.POSITION = pU.length - 1
        } else aU.Tools.Warn(`Morph target positions for mesh ${uU.name} were not exported. Mesh does not have position vertex data`)
      }
      if (UU.hasNormals) {
        const gU = UU.getNormals(),
          nU = dU.getVerticesData(AU.h.NormalKind);
        if (nU) {
          const UU = new Float32Array(nU.length);
          xU = nU.length / 3, KU = 0;
          for (let FU = KU; FU < xU; ++FU) {
            const uU = tU.tL.FromArray(nU, 3 * FU).normalize();
            tU.tL.FromArray(gU, 3 * FU).normalize().subtractToRef(uU, WU), UU[3 * FU] = WU.x * oU, UU[3 * FU + 1] = WU.y, UU[3 * FU + 2] = WU.z
          }
          const uU = FU.createBufferView(UU, 12),
            aU = FU.createAccessor(uU, "VEC3", 5126, gU.length / 3, 0);
          pU.push(aU), NU.attributes.NORMAL = pU.length - 1
        } else aU.Tools.Warn(`Morph target normals for mesh ${uU.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (UU.hasTangents) {
        const gU = UU.getTangents(),
          nU = dU.getVerticesData(AU.h.TangentKind);
        if (nU) {
          xU = nU.length / 4;
          const UU = new Float32Array(3 * xU);
          KU = 0;
          for (let FU = KU; FU < xU; ++FU) {
            const uU = tU.tL.FromArray(nU, 4 * FU);
            fF(uU);
            const aU = tU.tL.FromArray(gU, 3 * FU);
            fF(aU), aU.subtractToRef(uU, WU), UU[3 * FU] = WU.x * oU, UU[3 * FU + 1] = WU.y, UU[3 * FU + 2] = WU.z
          }
          const uU = FU.createBufferView(UU, 12),
            aU = FU.createAccessor(uU, "VEC3", 5126, xU, 0);
          pU.push(aU), NU.attributes.TANGENT = pU.length - 1
        } else aU.Tools.Warn(`Morph target tangents for mesh ${uU.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (UU.hasColors) {
        const gU = UU.getColors(),
          nU = dU.getVerticesData(AU.h.ColorKind),
          oU = dU.getVertexBuffer(AU.h.ColorKind);
        if (nU && oU) {
          const UU = oU.getSize();
          xU = nU.length / UU;
          const uU = new Float32Array(xU * UU);
          KU = 0;
          for (let FU = KU; FU < xU; ++FU)
            if (3 === UU) {
              const aU = tU.tL.FromArray(nU, FU * UU);
              tU.tL.FromArray(gU, FU * UU).subtractToRef(aU, WU), uU[3 * FU] = WU.x, uU[3 * FU + 1] = WU.y, uU[3 * FU + 2] = WU.z
            } else if (4 === UU) {
            const aU = new tU.Vector4,
              pU = tU.Vector4.FromArray(nU, FU * UU);
            tU.Vector4.FromArray(gU, FU * UU).subtractToRef(pU, aU), uU[4 * FU] = aU.x, uU[4 * FU + 1] = aU.y, uU[4 * FU + 2] = aU.z, uU[4 * FU + 3] = aU.w
          } else aU.Tools.Warn(`Unsupported number of components for color attribute: ${UU}`);
          const dU = FU.createBufferView(uU, 4 * UU),
            AU = FU.createAccessor(dU, 3 === UU ? "VEC3" : "VEC4", 5126, xU, 0);
          pU.push(AU), NU.attributes.COLOR_0 = pU.length - 1
        } else aU.Tools.Warn(`Morph target colors for mesh ${uU.name} were not exported. Mesh does not have colors vertex data`)
      }
      return NU
    }
    var xt = FU(56664);
    class Lt {}
    Lt.DEFAULT_COLOR = OU.c.White(), Lt.DEFAULT_WIDTH_ATTENUATED = 1, Lt.DEFAULT_WIDTH = .1;
    var et = FU(44864);
    class bt {
      constructor(UU) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = UU
      }
      moveTo(UU, uU) {
        this._currentPath = new et.g(UU, uU), this._tempPaths.push(this._currentPath)
      }
      lineTo(UU, uU) {
        this._currentPath.addLineTo(UU, uU)
      }
      quadraticCurveTo(UU, uU, FU, tU) {
        this._currentPath.addQuadraticCurveTo(UU, uU, FU, tU, this._resolution)
      }
      bezierCurveTo(UU, uU, FU, tU, aU, gU) {
        this._currentPath.addBezierCurveTo(UU, uU, FU, tU, aU, gU, this._resolution)
      }
      extractHoles() {
        for (const UU of this._tempPaths) UU.area() > 0 ? this._holes.push(UU) : this._paths.push(UU);
        if (!this._paths.length && this._holes.length) {
          const UU = this._holes;
          this._holes = this._paths, this._paths = UU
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

    function qt(UU, uU, FU, tU, aU, gU) {
      const pU = gU.glyphs[UU] || gU.glyphs["?"];
      if (!pU) return null;
      const nU = new bt(aU);
      if (pU.o) {
        const UU = pU.o.split(" ");
        for (let aU = 0, gU = UU.length; aU < gU;) {
          switch (UU[aU++]) {
            case "m": {
              const gU = parseInt(UU[aU++]) * uU + FU,
                pU = parseInt(UU[aU++]) * uU + tU;
              nU.moveTo(gU, pU);
              break
            }
            case "l": {
              const gU = parseInt(UU[aU++]) * uU + FU,
                pU = parseInt(UU[aU++]) * uU + tU;
              nU.lineTo(gU, pU);
              break
            }
            case "q": {
              const gU = parseInt(UU[aU++]) * uU + FU,
                pU = parseInt(UU[aU++]) * uU + tU,
                NU = parseInt(UU[aU++]) * uU + FU,
                dU = parseInt(UU[aU++]) * uU + tU;
              nU.quadraticCurveTo(NU, dU, gU, pU);
              break
            }
            case "b": {
              const gU = parseInt(UU[aU++]) * uU + FU,
                pU = parseInt(UU[aU++]) * uU + tU,
                NU = parseInt(UU[aU++]) * uU + FU,
                dU = parseInt(UU[aU++]) * uU + tU,
                AU = parseInt(UU[aU++]) * uU + FU,
                oU = parseInt(UU[aU++]) * uU + tU;
              nU.bezierCurveTo(NU, dU, AU, oU, gU, pU);
              break
            }
          }
        }
      }
      return nU.extractHoles(), {
        offsetX: pU.ha * uU,
        shapePath: nU
      }
    }

    function Ct(UU, uU, FU, tU) {
      const aU = Array.from(UU),
        gU = uU / tU.resolution,
        pU = (tU.boundingBox.yMax - tU.boundingBox.yMin + tU.underlineThickness) * gU,
        nU = [];
      let NU = 0,
        dU = 0;
      for (let AU = 0; AU < aU.length; AU++) {
        const UU = aU[AU];
        if ("\n" === UU) NU = 0, dU -= pU;
        else {
          const uU = qt(UU, gU, NU, dU, FU, tU);
          uU && (NU += uU.offsetX, nU.push(uU.shapePath))
        }
      }
      return nU
    }
    class vt {
      static ConvertPoints(UU, uU) {
        if (UU.length && Array.isArray(UU) && "number" === typeof UU[0]) return [UU];
        if (UU.length && Array.isArray(UU[0]) && "number" === typeof UU[0][0]) return UU;
        if (UU.length && !Array.isArray(UU[0]) && UU[0] instanceof kU.p) {
          const uU = [];
          for (let FU = 0; FU < UU.length; FU++) {
            const tU = UU[FU];
            uU.push(tU.x, tU.y, tU.z)
          }
          return [uU]
        }
        if (UU.length > 0 && Array.isArray(UU[0]) && UU[0].length > 0 && UU[0][0] instanceof kU.p) {
          const uU = [],
            FU = UU;
          for (const UU of FU) uU.push(UU.flatMap((UU => [UU.x, UU.y, UU.z])));
          return uU
        }
        if (UU instanceof Float32Array) {
          if (uU?.floatArrayStride) {
            const FU = [],
              tU = 3 * uU.floatArrayStride;
            for (let uU = 0; uU < UU.length; uU += tU) {
              const aU = new Array(tU);
              for (let FU = 0; FU < tU; FU++) aU[FU] = UU[uU + FU];
              FU.push(aU)
            }
            return FU
          }
          return [Array.from(UU)]
        }
        if (UU.length && UU[0] instanceof Float32Array) {
          const uU = [];
          for (const FU of UU) uU.push(Array.from(FU));
          return uU
        }
        return []
      }
      static OmitZeroLengthPredicate(UU, uU, FU) {
        const tU = [];
        return uU.subtract(UU).lengthSquared() > 0 && tU.push([UU, uU]), FU.subtract(uU).lengthSquared() > 0 && tU.push([uU, FU]), UU.subtract(FU).lengthSquared() > 0 && tU.push([FU, UU]), 0 === tU.length ? null : tU
      }
      static OmitDuplicatesPredicate(UU, uU, FU, tU) {
        const aU = [];
        return vt._SearchInPoints(UU, uU, tU) || aU.push([UU, uU]), vt._SearchInPoints(uU, FU, tU) || aU.push([uU, FU]), vt._SearchInPoints(FU, UU, tU) || aU.push([FU, UU]), 0 === aU.length ? null : aU
      }
      static _SearchInPoints(UU, uU, FU) {
        for (const tU of FU)
          for (let FU = 0; FU < tU.length; FU++)
            if (tU[FU]?.equals(UU) && (tU[FU + 1]?.equals(uU) || tU[FU - 1]?.equals(uU))) return !0;
        return !1
      }
      static MeshesToLines(UU, uU) {
        const FU = [];
        for (let tU = 0; tU < UU.length; tU++) {
          const aU = UU[tU],
            gU = aU.getVerticesData(BU.n.PositionKind),
            pU = aU.WpU();
          if (gU && pU)
            for (let UU = 0, nU = 0; UU < pU.length; UU++) {
              const NU = 3 * pU[nU++],
                dU = 3 * pU[nU++],
                AU = 3 * pU[nU++],
                oU = new kU.p(gU[NU], gU[NU + 1], gU[NU + 2]),
                WU = new kU.p(gU[dU], gU[dU + 1], gU[dU + 2]),
                KU = new kU.p(gU[AU], gU[AU + 1], gU[AU + 2]);
              if (uU) {
                const nU = uU(oU, WU, KU, FU, UU, NU, aU, tU, gU, pU);
                if (nU)
                  for (const UU of nU) FU.push(UU)
              } else FU.push([oU, WU], [WU, KU], [KU, oU])
            }
        }
        return FU
      }
      static ToVector3Array(UU) {
        if (Array.isArray(UU[0])) {
          const uU = [],
            FU = UU;
          for (const UU of FU) {
            const FU = [];
            for (let uU = 0; uU < UU.length; uU += 3) FU.push(new kU.p(UU[uU], UU[uU + 1], UU[uU + 2]));
            uU.push(FU)
          }
          return uU
        }
        const uU = UU,
          FU = [];
        for (let tU = 0; tU < uU.length; tU += 3) FU.push(new kU.p(uU[tU], uU[tU + 1], uU[tU + 2]));
        return FU
      }
      static ToNumberArray(UU) {
        return UU.flatMap((UU => [UU.x, UU.y, UU.z]))
      }
      static GetPointsCountInfo(UU) {
        const uU = new Array(UU.length);
        let FU = 0;
        for (let tU = UU.length; tU--;) uU[tU] = UU[tU].length / 3, FU += uU[tU];
        return {
          total: FU,
          counts: uU
        }
      }
      static GetLineLength(UU) {
        if (0 === UU.length) return 0;
        let uU;
        uU = "number" === typeof UU[0] ? vt.ToVector3Array(UU) : UU;
        const FU = kU.m.tL[0];
        let tU = 0;
        for (let aU = 0; aU < uU.length - 1; aU++) {
          const UU = uU[aU];
          tU += uU[aU + 1].subtractToRef(UU, FU).length()
        }
        return tU
      }
      static GetLineLengthArray(UU, uU) {
        const FU = uU ? new Float32Array(uU, 0, UU.length / 3) : new Float32Array(UU.length / 3);
        let tU = 0;
        for (let aU = 0, gU = UU.length / 3 - 1; aU < gU; aU++) {
          let uU = UU[3 * aU + 0],
            gU = UU[3 * aU + 1],
            pU = UU[3 * aU + 2];
          uU -= UU[3 * aU + 3], gU -= UU[3 * aU + 4], pU -= UU[3 * aU + 5];
          tU += Math.sqrt(uU * uU + gU * gU + pU * pU), FU[aU + 1] = tU
        }
        return FU
      }
      static SegmentizeSegmentByCount(UU, uU, FU) {
        const tU = [],
          aU = uU.subtract(UU),
          gU = kU.m.tL[0];
        gU.xFU(FU);
        const pU = kU.m.tL[1];
        aU.divideToRef(gU, pU);
        let nU = UU.clone();
        tU.push(nU);
        for (let NU = 0; NU < FU; NU++) nU = nU.clone(), tU.push(nU.addInPlace(pU));
        return tU
      }
      static SegmentizeLineBySegmentLength(UU, uU) {
        const FU = UU[0] instanceof kU.p ? vt.GetLineSegments(UU) : "number" === typeof UU[0] ? vt.GetLineSegments(vt.ToVector3Array(UU)) : UU,
          tU = [];
        for (const aU of FU)
          if (aU.length > uU) {
            const UU = vt.SegmentizeSegmentByCount(aU.point1, aU.point2, Math.ceil(aU.length / uU));
            for (const uU of UU) tU.push(uU)
          } else tU.push(aU.point1), tU.push(aU.point2);
        return tU
      }
      static SegmentizeLineBySegmentCount(UU, uU) {
        const FU = "number" === typeof UU[0] ? vt.ToVector3Array(UU) : UU,
          tU = vt.GetLineLength(FU) / uU;
        return vt.SegmentizeLineBySegmentLength(FU, tU)
      }
      static GetLineSegments(UU) {
        const uU = [];
        for (let FU = 0; FU < UU.length - 1; FU++) {
          const tU = UU[FU],
            aU = UU[FU + 1],
            gU = aU.subtract(tU).length();
          uU.push({
            point1: tU,
            point2: aU,
            length: gU
          })
        }
        return uU
      }
      static GetMinMaxSegmentLength(UU) {
        const uU = vt.GetLineSegments(UU).sort((UU => UU.length));
        return {
          min: uU[0].length,
          max: uU[uU.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aU = uU * FU;
        let gU = 0,
          pU = 0;
        const nU = UU.length;
        for (let dU = 0; dU < nU; dU++) {
          if (aU <= gU + UU[dU].length) {
            pU = dU;
            break
          }
          gU += UU[dU].length
        }
        const NU = (aU - gU) / UU[pU].length;
        return UU[pU].point2.subtractToRef(UU[pU].point1, kU.m.tL[0]), kU.m.tL[0].scaleToRef(NU, kU.m.tL[1]), tU || kU.m.tL[1].addInPlace(UU[pU].point1), kU.m.tL[1].clone()
      }
      static GetCircleLinePoints(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / uU;
        const gU = [];
        for (let pU = 0; pU <= uU; pU++) gU.push(new kU.p(Math.cos(pU * aU) * UU, Math.sin(pU * aU) * tU, FU));
        return gU
      }
      static GetBezierLinePoints(UU, uU, FU, tU) {
        return et.e.CreateQuadraticBezier(UU, uU, FU, tU).getPoints().flatMap((UU => [UU.x, UU.y, UU.z]))
      }
      static GetArrowCap(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [UU.clone(), UU.add(uU.multiplyByFloats(FU, FU, FU))],
          widths: [tU, aU, gU, pU]
        }
      }
      static GetPointsFromText(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const pU = [],
          nU = Ct(UU, uU, FU, tU);
        for (const NU of nU) {
          for (const UU of NU.paths) {
            const uU = [],
              FU = UU.getPoints();
            for (const UU of FU) uU.push(UU.x, UU.y, aU);
            pU.push(uU)
          }
          if (gU)
            for (const UU of NU.holes) {
              const uU = [],
                FU = UU.getPoints();
              for (const UU of FU) uU.push(UU.x, UU.y, aU);
              pU.push(uU)
            }
        }
        return pU
      }
      static Color3toRGBAUint8(UU) {
        const uU = new Uint8Array(4 * UU.length);
        for (let FU = 0, tU = 0; FU < UU.length; FU++) uU[tU++] = 255 * UU[FU].r, uU[tU++] = 255 * UU[FU].g, uU[tU++] = 255 * UU[FU].b, uU[tU++] = 255;
        return uU
      }
      static CreateColorsTexture(UU, uU, FU, tU) {
        const aU = tU.uL().getCaps().maxTextureSize ?? 1,
          gU = uU.length > aU ? aU : uU.length,
          pU = Math.ceil(uU.length / aU);
        pU > 1 && (uU = [...uU, ...Array(gU * pU - uU.length).fill(uU[0])]);
        const nU = vt.Color3toRGBAUint8(uU),
          NU = new sU.e(nU, gU, pU, AF.b.TEXTUREFORMAT_RGBA, tU, !1, !0, FU);
        return NU.name = UU, NU
      }
      static PrepareEmptyColorsTexture(UU) {
        if (!Lt.EmptyColorsTexture) {
          const uU = new Uint8Array(4);
          Lt.EmptyColorsTexture = new sU.e(uU, 1, 1, AF.b.TEXTUREFORMAT_RGBA, UU, !1, !1, sU.e.NEAREST_NEAREST), Lt.EmptyColorsTexture.name = "grlEmptyColorsTexture", Lt.EmptyColorsTexture.EY.addOnce((() => {
            Lt.EmptyColorsTexture = null
          }))
        }
        return Lt.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        Lt.EmptyColorsTexture?.dispose(), Lt.EmptyColorsTexture = null
      }
      static BooleanToNumber(UU) {
        return UU ? 1 : 0
      }
    }
    class it extends MU.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class st extends XU.e {
      isCompatible(UU) {
        return !0
      }
      constructor(UU, uU, FU) {
        FU = FU || {
          color: Lt.DEFAULT_COLOR
        };
        const tU = new it;
        tU.GREASED_LINE_HAS_COLOR = !!FU.color && !FU.useColors, tU.GREASED_LINE_SIZE_ATTENUATION = FU.sizeAttenuation ?? !1, tU.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === FU.colorDistributionType, tU.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (uU ?? UU.vY()).useRightHandedSystem, tU.GREASED_LINE_CAMERA_FACING = FU.cameraFacing ?? !0, super(UU, st.GREASED_LINE_MATERIAL_NAME, 200, tU, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = FU?.forceGLSL || st.ForceGLSL, this._scene = uU ?? UU.vY(), this._engine = this._scene.uL(), this._cameraFacing = FU.cameraFacing ?? !0, this.visibility = FU.visibility ?? 1, this.useDash = FU.useDash ?? !1, this.dashRatio = FU.dashRatio ?? .5, this.dashOffset = FU.dashOffset ?? 0, this.width = FU.width ? FU.width : FU.sizeAttenuation ? Lt.DEFAULT_WIDTH_ATTENUATED : Lt.DEFAULT_WIDTH, this._sizeAttenuation = FU.sizeAttenuation ?? !1, this.colorMode = FU.colorMode ?? 0, this._color = FU.color ?? null, this.useColors = FU.useColors ?? !1, this._colorsDistributionType = FU.colorDistributionType ?? 0, this.colorsSampling = FU.colorsSampling ?? sU.e.NEAREST_NEAREST, this._colors = FU.colors ?? null, this.dashCount = FU.dashCount ?? 1, this.resolution = FU.resolution ?? new kU.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), FU.colorsTexture ? this.colorsTexture = FU.colorsTexture : this._colors ? this.colorsTexture = vt.CreateColorsTexture(`${UU.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? Lt.DEFAULT_COLOR, vt.PrepareEmptyColorsTexture(this._scene)), this._engine.EY.add((() => {
          vt.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(UU) {
        UU.push("grl_offsets"), UU.push("grl_widths"), UU.push("grl_colorPointers"), UU.push("grl_counters"), this._cameraFacing ? (UU.push("grl_previousAndSide"), UU.push("grl_nextAndCounters")) : UU.push("grl_slopes")
      }
      getSamplers(UU) {
        UU.push("grl_colors")
      }
      getActiveTextures(UU) {
        this.colorsTexture && UU.push(this.colorsTexture)
      }
      getUniforms() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const uU = [{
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
        return this._cameraFacing && uU.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === UU && uU.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: uU,
          vertex: this._cameraFacing && this._isGLSL(UU) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(UU) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(UU) {
        if (this._cameraFacing) {
          UU.cFU("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || UU.cFU("viewProjection", this._scene.getTransformMatrix());
          const uU = kU.m.Vector4[0];
          uU.x = this._aspect, uU.y = this._resolution.x, uU.z = this._resolution.y, uU.w = this.width, UU.updateVector4("grl_aspect_resolution_lineWidth", uU)
        }
        const uU = kU.m.Vector4[0];
        uU.x = vt.BooleanToNumber(this.useDash), uU.y = this._dashArray, uU.z = this.dashOffset, uU.w = this.dashRatio, UU.updateVector4("grl_dashOptions", uU);
        const FU = kU.m.Vector4[1];
        FU.x = this.colorMode, FU.y = this.visibility, FU.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, FU.w = vt.BooleanToNumber(this.useColors), UU.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", FU), this._color && UU.updateColor3("grl_singleColor", this._color);
        const tU = this.colorsTexture ?? Lt.EmptyColorsTexture;
        UU.setTexture("grl_colors", tU), UU.updateFloat2("grl_textureSize", tU?.getSize().width ?? 1, tU?.getSize().height ?? 1)
      }
      prepareDefines(UU, uU, FU) {
        UU.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, UU.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, UU.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, UU.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = uU.useRightHandedSystem, UU.GREASED_LINE_CAMERA_FACING = this._cameraFacing, UU.GREASED_LINE_USE_OFFSETS = !!FU.offsets
      }
      getClassName() {
        return st.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(uU) ? function(UU, uU) {
          if ("vertex" === UU) {
            const UU = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return uU && (UU["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), UU
          }
          return "fragment" === UU ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(UU, this._cameraFacing) : function(UU, uU) {
          if ("vertex" === UU) {
            const UU = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return uU && (UU["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), UU
          }
          return "fragment" === UU ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(UU, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(UU) {
        this.setColors(UU)
      }
      setColors(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this._colors?.length ?? 0;
        if (this._colors = UU, null !== UU && 0 !== UU.length) {
          if (!uU || FU)
            if (this.colorsTexture && tU === UU.length && !FU) {
              const uU = vt.Color3toRGBAUint8(UU);
              this.colorsTexture.update(uU)
            } else this.colorsTexture?.dispose(), this.colorsTexture = vt.CreateColorsTexture(`${this._material.name}-colors-texture`, UU, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(UU) {
        this._dashCount = UU, this._dashArray = 1 / UU
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(UU) {
        this._sizeAttenuation = UU, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(UU) {
        this.setColor(UU)
      }
      setColor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== UU || null !== this._color && null === UU ? (this._color = UU, uU || this.markAllDefinesAsDirty()) : this._color = UU
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(UU) {
        this._colorsDistributionType = UU, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(UU) {
        this._aspect = UU.x / UU.y, this._resolution = UU
      }
      serialize() {
        const UU = super.serialize(),
          uU = {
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
        return this._colors && (uU.colors = this._colors), this._color && (uU.color = this._color), UU.greasedLineMaterialOptions = uU, UU
      }
      parse(UU, uU, FU) {
        super.parse(UU, uU, FU);
        const tU = UU.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), tU.color && this.setColor(tU.color, !0), tU.colorDistributionType && (this.colorsDistributionType = tU.colorDistributionType), tU.colors && (this.colors = tU.colors), tU.colorsSampling && (this.colorsSampling = tU.colorsSampling), tU.colorMode && (this.colorMode = tU.colorMode), tU.useColors && (this.useColors = tU.useColors), tU.visibility && (this.visibility = tU.visibility), tU.useDash && (this.useDash = tU.useDash), tU.dashCount && (this.dashCount = tU.dashCount), tU.dashRatio && (this.dashRatio = tU.dashRatio), tU.dashOffset && (this.dashOffset = tU.dashOffset), tU.width && (this.width = tU.width), tU.sizeAttenuation && (this.sizeAttenuation = tU.sizeAttenuation), tU.resolution && (this.resolution = tU.resolution), this.colors ? this.colorsTexture = vt.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, uU) : vt.PrepareEmptyColorsTexture(uU), this.markAllDefinesAsDirty()
      }
      copyTo(UU) {
        const uU = UU;
        uU.colorsTexture?.dispose(), this._colors && (uU.colorsTexture = vt.CreateColorsTexture(`${uU._material.name}-colors-texture`, this._colors, uU.colorsSampling, this._scene)), uU.setColor(this.color, !0), uU.colorsDistributionType = this.colorsDistributionType, uU.colorsSampling = this.colorsSampling, uU.colorMode = this.colorMode, uU.useColors = this.useColors, uU.visibility = this.visibility, uU.useDash = this.useDash, uU.dashCount = this.dashCount, uU.dashRatio = this.dashRatio, uU.dashOffset = this.dashOffset, uU.width = this.width, uU.sizeAttenuation = this.sizeAttenuation, uU.resolution = this.resolution, uU.markAllDefinesAsDirty()
      }
      _isGLSL(UU) {
        return 0 === UU || this._forceGLSL
      }
    }
    st.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", st.ForceGLSL = !1;
    var Gt = FU(44183),
      Pt = FU(44188),
      ht = FU(42042),
      Et = FU(44256),
      yt = FU(43622);
    class ct extends Et.q {
      constructor(UU, uU, tU) {
        const aU = uU.uL(),
          gU = aU.isWebGPU && !(tU.forceGLSL || ct.ForceGLSL),
          pU = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        uU.useRightHandedSystem && pU.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const nU = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        tU.cameraFacing ? (pU.push("GREASED_LINE_CAMERA_FACING"), nU.push("grl_previousAndSide", "grl_nextAndCounters")) : (nU.push("grl_slopes"), nU.push("grl_counters"));
        const NU = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (gU || NU.push("world", "viewProjection", "view", "projection"), super(UU, uU, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: gU ? ["Scene", "Mesh"] : void 0,
            attributes: nU,
            uniforms: NU,
            samplers: gU ? [] : ["grlColors"],
            defines: pU,
            extraInitializationsAsync: async () => {
              gU ? await Promise.all([FU.e(687).then((() => FU(67914))), FU.e(744).then((() => FU(67916)))]) : await Promise.all([FU.e(680).then((() => FU(67924))), FU.e(745).then((() => FU(67932)))])
            },
            shaderLanguage: gU ? 1 : 0
          }), this._color = OU.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, tU = tU || {
            color: Lt.DEFAULT_COLOR
          }, this.visibility = tU.visibility ?? 1, this.useDash = tU.useDash ?? !1, this.dashRatio = tU.dashRatio ?? .5, this.dashOffset = tU.dashOffset ?? 0, this.dashCount = tU.dashCount ?? 1, this.width = tU.width ? tU.width : tU.sizeAttenuation && tU.cameraFacing ? Lt.DEFAULT_WIDTH_ATTENUATED : Lt.DEFAULT_WIDTH, this.sizeAttenuation = tU.sizeAttenuation ?? !1, this.color = tU.color ?? OU.c.White(), this.useColors = tU.useColors ?? !1, this.colorsDistributionType = tU.colorDistributionType ?? 0, this.colorsSampling = tU.colorsSampling ?? sU.e.NEAREST_NEAREST, this.colorMode = tU.colorMode ?? 0, this._colors = tU.colors ?? null, this._cameraFacing = tU.cameraFacing ?? !0, this.resolution = tU.resolution ?? new kU.n(aU.getRenderWidth(), aU.getRenderHeight()), tU.colorsTexture ? this.colorsTexture = tU.colorsTexture : this._colors ? this.colorsTexture = vt.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, uU) : (this._color = this._color ?? Lt.DEFAULT_COLOR, this.colorsTexture = vt.PrepareEmptyColorsTexture(uU)), gU) {
          const UU = new yt.b;
          UU.setParameters(), UU.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", UU)
        }
        aU.EY.add((() => {
          vt.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new kU.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(UU) {
        this.setColors(UU)
      }
      setColors(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this._colors?.length ?? 0;
        if (this._colors = UU, null !== UU && 0 !== UU.length) {
          if (!uU || FU)
            if (this._colorsTexture && tU === UU.length && !FU) {
              const uU = vt.Color3toRGBAUint8(UU);
              this._colorsTexture.update(uU)
            } else this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = vt.CreateColorsTexture(`${this.name}-colors-texture`, UU, this.colorsSampling, this.vY())
        } else {
          this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose();
          const UU = this.vY();
          UU && (this.colorsTexture = vt.PrepareEmptyColorsTexture(UU))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(UU) {
        this._colorsTexture = UU, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(UU) {
        this._width = UU, this.setFloat("grlWidth", UU)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(UU) {
        this._useColors = UU, this.setFloat("grlUseColors", vt.BooleanToNumber(UU))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(UU) {
        this._colorsSampling = UU
      }
      get visibility() {
        return this._visibility
      }
      set visibility(UU) {
        this._visibility = UU, this.setFloat("grlVisibility", UU)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(UU) {
        this._useDash = UU, this.setFloat("grlUseDash", vt.BooleanToNumber(UU))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(UU) {
        this._dashOffset = UU, this.setFloat("grlDashOffset", UU)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(UU) {
        this._dashRatio = UU, this.setFloat("grlDashRatio", UU)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(UU) {
        this._dashCount = UU, this._dashArray = 1 / UU, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(UU) {
        this._sizeAttenuation = UU, this.setFloat("grlSizeAttenuation", vt.BooleanToNumber(UU))
      }
      get color() {
        return this._color
      }
      set color(UU) {
        this.setColor(UU)
      }
      setColor(UU) {
        UU = UU ?? Lt.DEFAULT_COLOR, this._color = UU, this.setColor3("grlColor", UU)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(UU) {
        this._colorsDistributionType = UU, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(UU) {
        this._colorMode = UU, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(UU) {
        this._resolution = UU, this.setVector2("grlResolution", UU), this.setFloat("grlAspect", UU.x / UU.y)
      }
      serialize() {
        const UU = super.serialize(),
          uU = {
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
        return this._colors && (uU.colors = this._colors), UU.greasedLineMaterialOptions = uU, UU
      }
      parse(UU, uU, FU) {
        const tU = UU.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), tU.color && (this.color = tU.color), tU.colorDistributionType && (this.colorsDistributionType = tU.colorDistributionType), tU.colorsSampling && (this.colorsSampling = tU.colorsSampling), tU.colorMode && (this.colorMode = tU.colorMode), tU.useColors && (this.useColors = tU.useColors), tU.visibility && (this.visibility = tU.visibility), tU.useDash && (this.useDash = tU.useDash), tU.dashCount && (this.dashCount = tU.dashCount), tU.dashRatio && (this.dashRatio = tU.dashRatio), tU.dashOffset && (this.dashOffset = tU.dashOffset), tU.width && (this.width = tU.width), tU.sizeAttenuation && (this.sizeAttenuation = tU.sizeAttenuation), tU.resolution && (this.resolution = tU.resolution), tU.colors ? this.colorsTexture = vt.CreateColorsTexture(`${this.name}-colors-texture`, tU.colors, this.colorsSampling, this.vY()) : this.colorsTexture = vt.PrepareEmptyColorsTexture(uU), this._cameraFacing = tU.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var zt, Jt, St;
    ct.ForceGLSL = !1,
      function(UU) {
        UU[UU.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", UU[UU.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(zt || (zt = {})),
      function(UU) {
        UU[UU.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", UU[UU.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", UU[UU.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Jt || (Jt = {})),
      function(UU) {
        UU[UU.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", UU[UU.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", UU[UU.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", UU[UU.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", UU[UU.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(St || (St = {}));
    class Zt extends Gt.e {
      constructor(UU, uU, FU) {
        super(UU, uU, null, null, !1, !1), this.name = UU, this._options = FU, this._lazy = !1, this._updatable = !1, this._engine = uU.uL(), this._lazy = FU.lazy ?? !1, this._updatable = FU.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = FU.colorPointers ?? [], this._widths = FU.widths ?? new Array(FU.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(UU) {
        let uU = 0;
        for (const tU of this._points) uU += tU.length;
        const FU = uU / 3 * 2 - this._widths.length;
        for (let tU = 0; tU < FU; tU++) this._widths.push(UU)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.gL && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(UU, uU) {
        for (const FU of UU) this._points.push(FU);
        this._lazy || this.setPoints(this._points, uU)
      }
      dispose(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(UU, uU)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(UU) {
        this._uvs = UU instanceof Float32Array ? UU : new Float32Array(UU), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(UU) {
        this.material instanceof ct && this.material.setDefine("GREASED_LINE_USE_OFFSETS", UU?.length > 0), this._offsets = UU, this._offsetsBuffer ? this._offsetsBuffer.update(UU) : this._createOffsetsBuffer(UU)
      }
      get widths() {
        return this._widths
      }
      set widths(UU) {
        this._widths = UU, this._lazy || this._widthsBuffer && this._widthsBuffer.update(UU)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(UU) {
        this._colorPointers = UU, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(UU)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof ct) return this.material;
        const UU = this.material?.pluginManager?.getPlugin(st.GREASED_LINE_MATERIAL_NAME);
        return UU || void 0
      }
      get points() {
        const UU = [];
        return ht.e.DeepCopy(this._points, UU), UU
      }
      setPoints(UU, uU) {
        this._points = vt.ConvertPoints(UU, uU?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), uU?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, uU)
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
      serialize(UU) {
        super.serialize(UU), UU.type = this.getClassName(), UU.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new Pt.e;
        return uU.positions = this._vertexPositions, uU.indices = this._indices, uU.uvs = this._uvs, UU && (uU.normals = [], Pt.e.ComputeNormals(this._vertexPositions, this._indices, uU.normals)), uU.applyToMesh(this, this._options.updatable), uU
      }
      _createOffsetsBuffer(UU) {
        const uU = this._scene.uL(),
          FU = new BU.d(uU, UU, this._updatable, 3);
        this.setVerticesBuffer(FU.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = FU
      }
    }
    class jt {
      constructor(UU, uU) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = UU, this.wasAddedByNoopNode = uU
      }
      getIndicesAccessor(UU, uU, FU, tU, aU) {
        return this._indicesAccessorMap.get(UU)?.get(uU)?.get(FU)?.get(tU)?.get(aU)
      }
      setIndicesAccessor(UU, uU, FU, tU, aU, gU) {
        let pU = this._indicesAccessorMap.get(UU);
        pU || (pU = new Map, this._indicesAccessorMap.set(UU, pU));
        let nU = pU.get(uU);
        nU || (nU = new Map, pU.set(uU, nU));
        let NU = nU.get(FU);
        NU || (NU = new Map, nU.set(FU, NU));
        let dU = NU.get(tU);
        dU || (dU = new Map, NU.set(tU, dU)), dU.set(aU, gU)
      }
      pushExportedNode(UU) {
        this._exportedNodes.has(UU) || this._exportedNodes.add(UU)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(UU) {
        return this._vertexBufferViewMap.get(UU)
      }
      setVertexBufferView(UU, uU) {
        this._vertexBufferViewMap.set(UU, uU)
      }
      setRemappedBufferView(UU, uU, FU) {
        this._remappedBufferView.set(UU, new Map), this._remappedBufferView.get(UU).set(uU, FU)
      }
      getRemappedBufferView(UU, uU) {
        return this._remappedBufferView.get(UU)?.get(uU)
      }
      getVertexAccessor(UU, uU, FU) {
        return this._vertexAccessorMap.get(UU)?.get(uU)?.get(FU)
      }
      setVertexAccessor(UU, uU, FU, tU) {
        let aU = this._vertexAccessorMap.get(UU);
        aU || (aU = new Map, this._vertexAccessorMap.set(UU, aU));
        let gU = aU.get(uU);
        gU || (gU = new Map, aU.set(uU, gU)), gU.set(FU, tU)
      }
      hasVertexColorAlpha(UU) {
        return this._vertexMapColorAlpha.get(UU) || !1
      }
      setHasVertexColorAlpha(UU, uU) {
        return this._vertexMapColorAlpha.set(UU, uU)
      }
      getMesh(UU) {
        return this._meshMap.get(UU)
      }
      setMesh(UU, uU) {
        this._meshMap.set(UU, uU)
      }
      bindMorphDataToMesh(UU, uU) {
        const FU = this._meshMorphTargetMap.get(UU) || [];
        this._meshMorphTargetMap.set(UU, FU), -1 === FU.indexOf(uU) && FU.push(uU)
      }
      getMorphTargetsFromMesh(UU) {
        return this._meshMorphTargetMap.get(UU)
      }
    }
    class Qt {
      _ApplyExtension(UU, uU, FU, tU) {
        if (FU >= uU.length) return Promise.resolve(UU);
        const aU = tU(uU[FU], UU);
        return aU ? aU.then((async UU => UU ? await this._ApplyExtension(UU, uU, FU + 1, tU) : null)) : this._ApplyExtension(UU, uU, FU + 1, tU)
      }
      _ApplyExtensions(UU, uU) {
        const FU = [];
        for (const tU of Qt._ExtensionNames) FU.push(this._extensions[tU]);
        return this._ApplyExtension(UU, FU, 0, uU)
      }
      _extensionsPostExportNodeAsync(UU, uU, FU, tU, aU) {
        return this._ApplyExtensions(uU, ((uU, gU) => uU.postExportNodeAsync && uU.postExportNodeAsync(UU, gU, FU, tU, aU, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(UU, uU, FU) {
        return this._ApplyExtensions(uU, ((uU, tU) => uU.postExportMaterialAsync && uU.postExportMaterialAsync(UU, tU, FU)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        return await Promise.all(Qt._ExtensionNames.map((async aU => {
          const gU = this._extensions[aU];
          if (gU.postExportMaterialAdditionalTexturesAsync) {
            const aU = await gU.postExportMaterialAdditionalTexturesAsync(UU, uU, FU);
            tU.push(...aU)
          }
        }))), tU
      }
      _extensionsPostExportTextures(UU, uU, FU) {
        for (const tU of Qt._ExtensionNames) {
          const aU = this._extensions[tU];
          aU.postExportTexture && aU.postExportTexture(UU, uU, FU)
        }
      }
      _extensionsPostExportMeshPrimitive(UU) {
        for (const uU of Qt._ExtensionNames) {
          const FU = this._extensions[uU];
          FU.postExportMeshPrimitive && FU.postExportMeshPrimitive(UU, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const UU of Qt._ExtensionNames) {
          const uU = this._extensions[UU];
          uU.preGenerateBinaryAsync && await uU.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(UU) {
        for (const uU of Qt._ExtensionNames) {
          const FU = this._extensions[uU];
          FU.enabled && UU(FU)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((UU => {
          var uU, FU, tU;
          UU.wasUsed && ((uU = this._glTF).extensionsUsed || (uU.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(UU.name) && this._glTF.extensionsUsed.push(UU.name), UU.required && ((FU = this._glTF).extensionsRequired || (FU.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(UU.name) && this._glTF.extensionsRequired.push(UU.name)), (tU = this._glTF).extensions || (tU.extensions = {}), UU.onExporting && UU.onExporting())
        }))
      }
      _loadExtensions() {
        for (const UU of Qt._ExtensionNames) {
          const uU = Qt._ExtensionFactories[UU](this);
          this._extensions[UU] = uU
        }
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LU.e.LastCreatedScene,
          uU = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${xU.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new zF(this), this._extensions = {}, this._bufferManager = new Ft, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !UU) throw new Error("No scene available to export");
        this._babylonScene = UU, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: UU => UU?.Km?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...uU
        }, this._loadExtensions()
      }
      dispose() {
        for (const UU in this._extensions) {
          this._extensions[UU].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Qt.UnregisterExtension(UU) && aU.Tools.Warn(`Extension with the name ${UU} already exists`), Qt._ExtensionFactories[UU] = uU;
        const tU = FU ?? 0;
        Qt._ExtensionOrders[UU] = tU;
        let gU = Qt._ExtensionNames.length;
        for (let aU = 0; aU < Qt._ExtensionNames.length; aU++) {
          const UU = Qt._ExtensionNames[aU];
          if (tU < Qt._ExtensionOrders[UU]) {
            gU = aU;
            break
          }
        }
        Qt._ExtensionNames.splice(gU, 0, UU)
      }
      static UnregisterExtension(UU) {
        if (!Qt._ExtensionFactories[UU]) return !1;
        delete Qt._ExtensionFactories[UU], delete Qt._ExtensionOrders[UU];
        const uU = Qt._ExtensionNames.indexOf(UU);
        return -1 !== uU && Qt._ExtensionNames.splice(uU, 1), !0
      }
      _generateJSON(UU, uU, FU) {
        const tU = {
          byteLength: UU
        };
        return tU.byteLength && (this._glTF.buffers = [tU]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.de = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (tU.uri = uU + ".bin"), FU ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(UU) {
        const uU = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const FU = this._generateJSON(uU.byteLength, UU, !0),
          tU = new Blob([uU], {
            type: "application/octet-stream"
          }),
          aU = UU + ".gltf",
          gU = UU + ".bin",
          pU = new dU;
        if (pU.files[aU] = FU, pU.files[gU] = tU, this._imageData)
          for (const nU in this._imageData) pU.files[nU] = this._imageData[nU];
        return pU
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(UU) {
        const uU = UU % 4;
        return 0 === uU ? uU : 4 - uU
      }
      async generateGLBAsync(UU) {
        this._shouldUseGlb = !0;
        const uU = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const FU = this._generateJSON(uU.byteLength),
          tU = UU + ".glb";
        let aU, gU = FU.length;
        if ("undefined" !== typeof TextEncoder) {
          aU = (new TextEncoder).encode(FU), gU = aU.length
        }
        const pU = this._getPadding(gU),
          nU = this._getPadding(uU.byteLength),
          NU = 28 + gU + pU + uU.byteLength + nU,
          AU = new Ut(NU);
        if (AU.writeUInt32(1179937895), AU.writeUInt32(2), AU.writeUInt32(NU), AU.writeUInt32(gU + pU), AU.writeUInt32(1313821514), aU) AU.writeTypedArray(aU);
        else {
          const UU = "_".charCodeAt(0);
          for (let uU = 0; uU < gU; ++uU) {
            const tU = FU.charCodeAt(uU);
            tU != FU.codePointAt(uU) ? AU.writeUInt8(UU) : AU.writeUInt8(tU)
          }
        }
        for (let dU = 0; dU < pU; ++dU) AU.writeUInt8(32);
        AU.writeUInt32(uU.byteLength + nU), AU.writeUInt32(5130562), AU.writeTypedArray(uU);
        for (let dU = 0; dU < nU; ++dU) AU.writeUInt8(0);
        const oU = new dU;
        return oU.files[tU] = new Blob([AU.getOutputData()], {
          type: "application/octet-stream"
        }), oU
      }
      _setNodeTransformation(UU, uU, FU) {
        if (uU.getPivotPoint().equalsWithEpsilon(rF, ZF.d) || aU.Tools.Warn("Pivot points are not supported in the glTF serializer"), !uU.position.equalsWithEpsilon(rF, ZF.d)) {
          const aU = tU.TmpVectors.tL[0].XM(uU.position);
          FU && lF(aU), UU.translation = aU.opU()
        }
        uU.Qo.equalsWithEpsilon(kF, ZF.d) || (UU.scale = uU.Qo.opU());
        const gU = uU.rotationQuaternion?.clone() || tU.Quaternion.FromEulerAngles(uU.rotation.x, uU.rotation.y, uU.rotation.z);
        gU.equalsWithEpsilon(IF, ZF.d) || (FU && OF(gU), UU.rotation = gU.normalize().opU())
      }
      _setCameraTransformation(UU, uU, FU) {
        const aU = tU.TmpVectors.tL[0],
          gU = tU.TmpVectors.Quaternion[0],
          pU = uU.getWorldMatrix();
        if (uU.parent) {
          const UU = uU.parent.getWorldMatrix().invertToRef(tU.TmpVectors.Matrix[0]);
          pU.multiplyToRef(UU, tU.TmpVectors.Matrix[1]).decompose(void 0, gU, aU)
        } else pU.decompose(void 0, gU, aU);
        aU.equalsWithEpsilon(rF, ZF.d) || (FU && lF(aU), UU.translation = aU.opU()), FU && OF(gU), this._babylonScene.useRightHandedSystem || TF(gU), gU.equalsWithEpsilon(IF, ZF.d) || (UU.rotation = gU.opU())
      }
      _listAvailableCameras() {
        for (const UU of this._babylonScene.cameras) {
          const uU = {
            type: UU.mode === tt.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (UU.name && (uU.name = UU.name), "perspective" === uU.type) uU.perspective = {
            aspectRatio: UU.uL().getAspectRatio(UU),
            yfov: UU.fovMode === tt.d.FOVMODE_VERTICAL_FIXED ? UU.fov : UU.fov * UU.uL().getAspectRatio(UU),
            znear: UU.minZ,
            zfar: UU.maxZ
          };
          else if ("orthographic" === uU.type) {
            const FU = UU.orthoLeft && UU.orthoRight ? .5 * (UU.orthoRight - UU.orthoLeft) : .5 * UU.uL().getRenderWidth(),
              tU = UU.orthoBottom && UU.orthoTop ? .5 * (UU.orthoTop - UU.orthoBottom) : .5 * UU.uL().getRenderHeight();
            uU.orthographic = {
              xmag: FU,
              ymag: tU,
              znear: UU.minZ,
              zfar: UU.maxZ
            }
          }
          this._camerasMap.set(UU, uU)
        }
      }
      _exportAndAssignCameras() {
        const UU = Array.from(this._camerasMap.values());
        for (const uU of UU) {
          const UU = this._nodesCameraMap.get(uU);
          if (void 0 !== UU) {
            this._cameras.push(uU);
            for (const uU of UU) uU.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const UU of this._babylonScene.skeletons) {
          if (UU.bones.length <= 0) continue;
          const uU = {
            joints: []
          };
          this._skinMap.set(UU, uU)
        }
      }
      _exportAndAssignSkeletons(UU) {
        for (const FU of this._babylonScene.skeletons) {
          if (FU.bones.length <= 0) continue;
          const gU = this._skinMap.get(FU);
          if (void 0 == gU) continue;
          const pU = {};
          let nU = -1;
          for (let UU = 0; UU < FU.bones.length; ++UU) {
            const uU = FU.bones[UU],
              tU = uU.getIndex() ?? UU; - 1 !== tU && (pU[tU] = uU, tU > nU && (nU = tU))
          }
          const NU = [];
          for (let FU = 0; FU <= nU; ++FU) {
            const nU = pU[FU],
              dU = nU.getTransformNode(),
              AU = dU ? this._nodeMap.get(dU) : void 0;
            if (void 0 === AU) {
              aU.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            gU.joints.push(AU);
            const oU = nU.getAbsoluteInverseBindMatrix().clone();
            UU.has(dU) && (uU = oU, jF.invertToRef(tU.TmpVectors.Matrix[0]).multiplyToRef(uU, uU).multiplyToRef(jF, uU)), NU.push(oU)
          }
          const dU = this._nodesSkinMap.get(gU);
          if (gU.joints.length > 0 && void 0 !== dU) {
            const UU = new Float32Array(16 * NU.length);
            NU.forEach(((uU, FU) => {
              UU.set(uU.m, 16 * FU)
            }));
            const uU = this._bufferManager.createBufferView(UU);
            this._accessors.push(this._bufferManager.createAccessor(uU, "MAT4", 5126, NU.length)), gU.inverseBindMatrices = this._accessors.length - 1, this._skins.push(gU);
            const FU = this._skins.length - 1;
            for (const tU of dU) tU.skin = FU
          }
        }
        var uU
      }
      async _exportSceneAsync() {
        const UU = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const uU = this._options.metadataSelector(this._babylonScene.metadata);
          uU && (UU.extras = uU)
        }
        const uU = new Array,
          FU = new Array,
          tU = new Array,
          aU = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let gU;
        if (aU && !this._options.includeCoordinateSystemConversionNodes)
          for (const dU of this._babylonScene.animationGroups)
            for (const UU of dU.targetedAnimations) {
              const uU = UU.target;
              uU instanceof oU.c && !uU.parent && (gU ?? (gU = new Set)).add(uU)
            }
        for (const dU of this._babylonScene.rootNodes) {
          const UU = dU.animations,
            pU = !!UU && UU.length > 0 || gU?.has(dU);
          aU && !this._options.includeCoordinateSystemConversionNodes && QF(dU, this._babylonScene.useRightHandedSystem) && !pU ? tU.push(...dU.getChildren()) : this._babylonScene.useRightHandedSystem ? uU.push(dU) : FU.push(dU)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const pU = new jt(!0, !1);
        UU.nodes.push(...await this._exportNodesAsync(FU, pU));
        const nU = new jt(!1, !1);
        UU.nodes.push(...await this._exportNodesAsync(uU, nU));
        const NU = new jt(!1, !0);
        UU.nodes.push(...await this._exportNodesAsync(tU, NU)), UU.nodes.length && this._scenes.push(UU), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(pU.getNodesSet()), this._babylonScene.animationGroups.length && Wt._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, pU.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(UU) {
        return this._nodeMap.get(UU)
      }
      _getAnimationIndex(UU) {
        return this._animationGroupMap.get(UU)
      }
      _getCameraIndex(UU) {
        const uU = this._camerasMap.get(UU);
        if (!uU) return;
        const FU = this._cameras.indexOf(uU);
        return FU >= 0 ? FU : void 0
      }
      _getMaterialIndex(UU) {
        return this._materialMap.get(UU)
      }
      _getRootIndex(UU, uU) {
        switch (UU) {
          case "nodes":
            return this._getNodeIndex(uU);
          case "animations":
            return this._getAnimationIndex(uU);
          case "cameras":
            return this._getCameraIndex(uU);
          case "materials":
            return this._getMaterialIndex(uU);
          case "meshes": {
            const UU = this._getNodeIndex(uU);
            return void 0 === UU ? void 0 : this._nodes[UU]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(uU)?.index;
          case "images": {
            const UU = this._materialExporter.getTextureInfo(uU)?.index;
            if (void 0 === UU) return;
            const FU = this._textures[UU];
            for (const uU of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const UU = FU?.extensions?.[uU]?.source;
              if ("number" === typeof UU) return UU
            }
            return FU?.source
          }
          case "samplers": {
            const UU = this._materialExporter.getTextureInfo(uU)?.index;
            return void 0 === UU ? void 0 : this._textures[UU]?.sampler
          }
          case "skins": {
            const UU = this._skinMap.get(uU),
              FU = UU ? this._skins.indexOf(UU) : -1;
            return FU >= 0 ? FU : void 0
          }
          case "scenes":
            return uU === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(UU, uU, FU) {
        const tU = this._nodes[UU];
        if (!tU) throw new Error(`Cannot write ${uU}: glTF node ${UU} does not exist.`);
        tU.extensions || (tU.extensions = {}), tU.extensions[uU] = FU
      }
      _shouldExportNode(UU) {
        let uU = this._shouldExportNodeMap.get(UU);
        return void 0 === uU && (uU = this._options.shouldExportNode(UU), this._shouldExportNodeMap.set(UU, uU)), uU
      }
      async _exportNodesAsync(UU, uU) {
        const FU = new Array;
        this._exportBuffers(UU, uU);
        for (const tU of UU) await this._exportNodeAsync(tU, FU, uU);
        return FU
      }
      _collectBuffers(UU, uU, FU, tU, aU) {
        if (this._shouldExportNode(UU) && UU instanceof WU.b && UU.geometry) {
          const gU = UU.geometry.getVertexBuffers();
          if (gU)
            for (const tU in gU) {
              if (!RF(tU)) continue;
              const pU = gU[tU];
              aU.setHasVertexColorAlpha(pU, UU.hasVertexAlpha);
              const nU = pU._buffer,
                NU = uU.get(nU) || [];
              uU.set(nU, NU), -1 === NU.indexOf(pU) && NU.push(pU);
              const dU = FU.get(pU) || [];
              FU.set(pU, dU), -1 === dU.indexOf(UU) && dU.push(UU)
            }
          const pU = UU.morphTargetManager;
          if (pU)
            for (let uU = 0; uU < pU.numTargets; uU++) {
              const FU = pU.getTarget(uU),
                aU = tU.get(FU) || [];
              tU.set(FU, aU), -1 === aU.indexOf(UU) && aU.push(UU)
            }
        }
        for (const gU of UU.getChildren()) this._collectBuffers(gU, uU, FU, tU, aU)
      }
      _exportBuffers(UU, uU) {
        const FU = new Map,
          tU = new Map,
          aU = new Map;
        for (const nU of UU) this._collectBuffers(nU, FU, tU, aU, uU);
        const gU = Array.from(FU.keys());
        for (const nU of gU) {
          const UU = nU.getData();
          if (!UU) throw new Error("Buffer data is not available");
          const aU = FU.get(nU);
          if (!aU) continue;
          const gU = aU[0].byteStride;
          if (aU.some((UU => UU.byteStride !== gU))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const pU = wF(UU).slice();
          for (const uU of aU) {
            const UU = tU.get(uU),
              {
                byteOffset: FU,
                byteStride: aU,
                componentCount: gU,
                type: nU,
                count: NU,
                normalized: dU,
                kind: oU
              } = MF(uU, UU);
            switch (oU) {
              case AU.h.NormalKind:
              case AU.h.TangentKind:
                (0, JF.k)(pU, FU, aU, gU, nU, NU, dU, (UU => {
                  const uU = Math.sqrt(UU[0] * UU[0] + UU[1] * UU[1] + UU[2] * UU[2]);
                  if (uU > 0) {
                    const FU = 1 / uU;
                    UU[0] *= FU, UU[1] *= FU, UU[2] *= FU
                  }
                }));
                break;
              case AU.h.ColorKind: {
                const uU = UU.filter((UU => UU.material instanceof pt.StandardMaterial || null == UU.material)).length;
                if (0 == uU) break;
                if (uU != UU.length) {
                  yU.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                nU == AU.h.UNSIGNED_BYTE && yU.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const tU = new eU.Color3,
                  oU = new eU.d,
                  WU = this._babylonScene.uL().useExactSrgbConversions;
                (0, JF.k)(pU, FU, aU, gU, nU, NU, dU, (UU => {
                  3 === UU.length ? (tU.Ao(UU, 0), tU.toLinearSpaceToRef(tU, WU), tU.toArray(UU, 0)) : (oU.Ao(UU, 0), oU.toLinearSpaceToRef(oU, WU), oU.toArray(UU, 0))
                }))
              }
            }
          }
          if (uU.convertToRightHanded) {
            for (const UU of aU) {
              const uU = tU.get(UU),
                {
                  byteOffset: FU,
                  byteStride: aU,
                  componentCount: gU,
                  type: nU,
                  count: NU,
                  normalized: dU,
                  kind: oU
                } = MF(UU, uU);
              switch (oU) {
                case AU.h.PositionKind:
                case AU.h.NormalKind:
                case AU.h.TangentKind:
                  (0, JF.k)(pU, FU, aU, gU, nU, NU, dU, (UU => {
                    UU[0] = -UU[0]
                  }))
              }
            }
            uU.convertedToRightHandedBuffers.set(nU, pU)
          }
          const NU = this._bufferManager.createBufferView(pU, gU);
          uU.setVertexBufferView(nU, NU);
          const dU = new Map;
          for (const uU of aU) {
            const UU = tU.get(uU),
              {
                kind: FU,
                totalVertices: aU
              } = MF(uU, UU);
            switch (FU) {
              case AU.h.MatricesIndicesKind:
              case AU.h.MatricesIndicesExtraKind:
                if (uU.type == AU.h.FLOAT) {
                  const UU = uU.getFloatData(aU);
                  null !== UU && dU.set(uU, UU)
                }
            }
          }
          0 !== dU.size && yU.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const oU = Array.from(dU.keys());
          for (const FU of oU) {
            const UU = dU.get(FU);
            if (!UU) continue;
            const tU = UU.some((UU => UU >= 256)),
              aU = new(tU ? Uint16Array : Uint8Array)(UU.length);
            for (let uU = 0; uU < UU.length; uU++) aU[uU] = UU[uU];
            const gU = this._bufferManager.createBufferView(aU, 4 * (tU ? 2 : 1));
            uU.setRemappedBufferView(nU, FU, gU)
          }
        }
        const pU = Array.from(aU.keys());
        for (const nU of pU) {
          const UU = aU.get(nU);
          if (!UU) continue;
          const FU = Kt(nU, UU[0], this._bufferManager, this._bufferViews, this._accessors, uU.convertToRightHanded);
          for (const tU of UU) uU.bindMorphDataToMesh(tU, FU)
        }
      }
      async _exportNodeAsync(UU, uU, FU) {
        let tU = this._nodeMap.get(UU);
        if (void 0 !== tU) return void(uU.includes(tU) || uU.push(tU));
        const aU = await this._createNodeAsync(UU, FU);
        if (aU) {
          tU = this._nodes.length, this._nodes.push(aU), this._nodeMap.set(UU, tU), FU.pushExportedNode(UU), uU.push(tU);
          const gU = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            pU = [];
          this._babylonScene.animationGroups.length || (Wt._CreateMorphTargetAnimationFromMorphTargetAnimations(UU, gU, pU, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, FU.convertToRightHanded, this._options.shouldExportAnimation), UU.animations.length && Wt._CreateNodeAnimationFromNodeAnimations(UU, gU, pU, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, FU.convertToRightHanded, this._options.shouldExportAnimation)), gU.channels.length && gU.samplers.length && this._animations.push(gU), pU.forEach((UU => {
            UU.channels.length && UU.samplers.length && this._animations.push(UU)
          }))
        }
        const gU = aU ? [] : uU;
        for (const pU of UU.getChildren()) await this._exportNodeAsync(pU, gU, FU);
        aU && gU.length && (aU.children = gU)
      }
      async _createNodeAsync(UU, uU) {
        if (!this._shouldExportNode(UU)) return null;
        const FU = {};
        if (UU.name && (FU.name = UU.name), UU.metadata) {
          const uU = this._options.metadataSelector(UU.metadata);
          uU && (FU.extras = uU)
        }
        if (UU instanceof oU.c && (this._setNodeTransformation(FU, UU, uU.convertToRightHanded), UU instanceof WU.b)) {
          const tU = UU instanceof KU.e ? UU.rdU : UU;
          if (tU.LJ && tU.LJ.length > 0 && (FU.mesh = await this._exportMeshAsync(tU, uU)), UU.skeleton) {
            const uU = this._skinMap.get(UU.skeleton);
            void 0 !== uU && (void 0 === this._nodesSkinMap.get(uU) && this._nodesSkinMap.set(uU, []), this._nodesSkinMap.get(uU)?.push(FU))
          }
        }
        if (UU instanceof SF.e) {
          const tU = this._camerasMap.get(UU);
          if (tU) {
            void 0 === this._nodesCameraMap.get(tU) && this._nodesCameraMap.set(tU, []), this._setCameraTransformation(FU, UU, uU.convertToRightHanded);
            const aU = UU.parent;
            if (null !== aU && mF(UU, aU)) {
              const UU = this._nodeMap.get(aU);
              if (void 0 !== UU) {
                const uU = this._nodes[UU];
                return HF(FU, uU), this._nodesCameraMap.get(tU)?.push(uU), null
              }
            }
            this._nodesCameraMap.get(tU)?.push(FU)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", FU, UU, this._nodeMap, uU.convertToRightHanded) ? FU : (yU.c.Warn(`Not exporting node ${UU.name}`), null)
      }
      _exportIndices(UU, uU, FU, tU, aU, pU, nU, NU, dU) {
        let AU = null;
        dU.mode = function(UU) {
          switch (UU) {
            case gU.c.TriangleFillMode:
              return 4;
            case gU.c.TriangleStripDrawMode:
              return 5;
            case gU.c.TriangleFanDrawMode:
              return 6;
            case gU.c.PointListDrawMode:
            case gU.c.PointFillMode:
              return 0;
            case gU.c.LineLoopDrawMode:
              return 2;
            case gU.c.LineListDrawMode:
              return 1;
            case gU.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${UU}`)
        }(pU);
        const oU = nU !== gU.c.CounterClockWiseSideOrientation && function(UU) {
          switch (UU) {
            case gU.c.TriangleFillMode:
            case gU.c.TriangleStripDrawMode:
            case gU.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(pU);
        if (oU) {
          if (pU === gU.c.TriangleStripDrawMode || pU === gU.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const nU = uU ? new Uint32Array(tU) : new Uint16Array(tU);
          if (UU)
            for (let uU = 0; uU + 2 < tU; uU += 3) nU[uU] = UU[FU + uU] + aU, nU[uU + 1] = UU[FU + uU + 2] + aU, nU[uU + 2] = UU[FU + uU + 1] + aU;
          else
            for (let UU = 0; UU + 2 < tU; UU += 3) nU[UU] = UU, nU[UU + 1] = UU + 2, nU[UU + 2] = UU + 1;
          AU = nU
        } else if (UU && 0 !== aU) {
          const gU = uU ? new Uint32Array(tU) : new Uint16Array(tU);
          for (let uU = 0; uU < tU; uU++) gU[uU] = UU[FU + uU] + aU;
          AU = gU
        } else UU && (AU = function(UU, uU, FU, tU) {
          let aU = UU;
          return 0 === uU && FU === UU.length || (aU = Array.isArray(UU) ? UU.slice(uU, uU + FU) : UU.subarray(uU, uU + FU)), aU instanceof Int32Array ? new Uint32Array(aU.buffer, aU.byteOffset, aU.length) : Array.isArray(aU) ? tU ? new Uint32Array(aU) : new Uint16Array(aU) : aU
        }(UU, FU, tU, uU));
        if (AU) {
          let gU = NU.getIndicesAccessor(UU, FU, tU, aU, oU);
          if (void 0 === gU) {
            const pU = this._bufferManager.createBufferView(AU),
              nU = uU ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(pU, "SCALAR", nU, tU, 0)), gU = this._accessors.length - 1, NU.setIndicesAccessor(UU, FU, tU, aU, oU, gU)
          }
          dU.indices = gU
        }
      }
      _exportVertexBuffer(UU, uU, FU, tU, aU, gU) {
        const pU = UU.getKind();
        if (!RF(pU)) return;
        if (pU.startsWith("uv") && !this._options.exportUnusedUVs && (!uU || !this._materialNeedsUVsSet.has(uU))) return;
        let nU = aU.getVertexAccessor(UU, FU, tU);
        if (void 0 === nU) {
          const uU = aU.convertedToRightHandedBuffers.get(UU._buffer) || UU._buffer.getData(),
            gU = pU === AU.h.PositionKind ? function(UU, uU, FU, tU) {
              const {
                byteOffset: aU,
                byteStride: gU,
                type: pU,
                normalized: nU
              } = uU, NU = uU.getSize(), dU = new Array(NU).fill(1 / 0), AU = new Array(NU).fill(-1 / 0);
              return (0, JF.k)(UU, aU + FU * gU, gU, NU, pU, tU * NU, nU, (UU => {
                for (let uU = 0; uU < NU; uU++) dU[uU] = Math.min(dU[uU], UU[uU]), AU[uU] = Math.max(AU[uU], UU[uU])
              })), {
                min: dU,
                max: AU
              }
            }(uU, UU, FU, tU) : void 0,
            NU = (pU === AU.h.MatricesIndicesKind || pU === AU.h.MatricesIndicesExtraKind) && UU.type === AU.h.FLOAT,
            dU = NU ? AU.h.UNSIGNED_BYTE : UU.type,
            oU = NU ? void 0 : UU.normalized,
            WU = NU ? aU.getRemappedBufferView(UU._buffer, UU) : aU.getVertexBufferView(UU._buffer),
            KU = UU.byteOffset + FU * UU.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(WU, function(UU, uU) {
            if (UU == AU.h.ColorKind) return uU ? "VEC4" : "VEC3";
            switch (UU) {
              case AU.h.PositionKind:
              case AU.h.NormalKind:
                return "VEC3";
              case AU.h.TangentKind:
              case AU.h.MatricesIndicesKind:
              case AU.h.MatricesIndicesExtraKind:
              case AU.h.MatricesWeightsKind:
              case AU.h.MatricesWeightsExtraKind:
                return "VEC4";
              case AU.h.UVKind:
              case AU.h.UV2Kind:
              case AU.h.UV3Kind:
              case AU.h.UV4Kind:
              case AU.h.UV5Kind:
              case AU.h.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${UU}`)
          }(pU, aU.hasVertexColorAlpha(UU)), dU, tU, KU, gU, oU)), nU = this._accessors.length - 1, aU.setVertexAccessor(UU, FU, tU, nU)
        }
        gU.attributes[function(UU) {
          switch (UU) {
            case AU.h.PositionKind:
              return "POSITION";
            case AU.h.NormalKind:
              return "NORMAL";
            case AU.h.TangentKind:
              return "TANGENT";
            case AU.h.ColorKind:
              return "COLOR_0";
            case AU.h.UVKind:
              return "TEXCOORD_0";
            case AU.h.UV2Kind:
              return "TEXCOORD_1";
            case AU.h.UV3Kind:
              return "TEXCOORD_2";
            case AU.h.UV4Kind:
              return "TEXCOORD_3";
            case AU.h.UV5Kind:
              return "TEXCOORD_4";
            case AU.h.UV6Kind:
              return "TEXCOORD_5";
            case AU.h.MatricesIndicesKind:
              return "JOINTS_0";
            case AU.h.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case AU.h.MatricesWeightsKind:
              return "WEIGHTS_0";
            case AU.h.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${UU}`)
        }(pU)] = nU
      }
      async _exportMaterialAsync(UU, uU, FU, tU) {
        let aU = this._materialMap.get(UU);
        if (void 0 === aU) {
          const tU = uU && Object.keys(uU).some((UU => UU.startsWith("uv")));
          if ((UU = UU instanceof gt.d ? UU.BFU[FU.materialIndex] : UU) instanceof su) aU = await this._materialExporter.exportPBRMaterialAsync(UU, tU);
          else if (UU instanceof pt.StandardMaterial) aU = await this._materialExporter.exportStandardMaterialAsync(UU, tU);
          else {
            if (!(UU instanceof Vu)) return void yU.c.Warn(`Unsupported material '${UU.name}' with type ${UU.getClassName()}`);
            aU = await this._materialExporter.exportOpenPBRMaterialAsync(UU, tU)
          }
          this._materialMap.set(UU, aU)
        }
        tU.material = aU
      }
      async _exportMeshAsync(UU, uU) {
        let FU = uU.getMesh(UU);
        if (void 0 !== FU) return FU;
        const tU = {
          primitives: []
        };
        FU = this._meshes.length, this._meshes.push(tU), uU.setMesh(UU, FU);
        const aU = UU.isUnIndexed ? null : UU.WpU(),
          pU = UU.geometry?.getVertexBuffers(),
          nU = uU.getMorphTargetsFromMesh(UU),
          NU = UU instanceof xt.b,
          dU = UU instanceof Zt,
          AU = UU.LJ;
        if (pU && AU && AU.length > 0)
          for (const oU of AU) {
            const FU = {
                attributes: {}
              },
              AU = oU.pL() || this._babylonScene.defaultMaterial;
            if (dU) {
              const uU = {
                  name: AU.name
                },
                tU = UU,
                aU = eU.Color3.White(),
                gU = tU.material?.alpha ?? 1,
                pU = tU.greasedLineMaterial?.color ?? aU;
              (!pU.equalsWithEpsilon(aU, ZF.d) || gU < 1) && (uU.pbrMetallicRoughness = {
                baseColorFactor: [...pU.opU(), gU]
              }), this._materials.push(uU), FU.material = this._materials.length - 1
            } else if (NU) {
              const uU = {
                  name: AU.name
                },
                tU = UU;
              (!tU.color.equalsWithEpsilon(eU.Color3.White(), ZF.d) || tU.alpha < 1) && (uU.pbrMetallicRoughness = {
                baseColorFactor: [...tU.color.opU(), tU.alpha]
              }), this._materials.push(uU), FU.material = this._materials.length - 1
            } else await this._exportMaterialAsync(AU, pU, oU, FU);
            const WU = NU || dU ? gU.c.LineListDrawMode : UU.overrideRenderingFillMode ?? AU.fillMode;
            let KU = AU._getEffectiveOrientation(UU);
            uU.wasAddedByNoopNode && !UU.vY().useRightHandedSystem && (KU = KU === gU.c.ClockWiseSideOrientation ? gU.c.CounterClockWiseSideOrientation : gU.c.ClockWiseSideOrientation), this._exportIndices(aU, aU ? (0, JF.d)(aU, oU.indexCount, oU.indexStart, oU.verticesStart) : oU.verticesCount > 65535, aU ? oU.indexStart : oU.verticesStart, aU ? oU.indexCount : oU.verticesCount, -oU.verticesStart, WU, KU, uU, FU);
            for (const UU of Object.values(pU)) this._exportVertexBuffer(UU, AU, oU.verticesStart, oU.verticesCount, uU, FU);
            if (nU) {
              FU.targets = [];
              for (const UU of nU) FU.targets.push(UU.attributes)
            }
            tU.primitives.push(FU), this._extensionsPostExportMeshPrimitive(FU)
          }
        if (nU) {
          tU.weights = [], tU.extras || (tU.extras = {}), tU.extras.targetNames = [];
          for (const UU of nU) tU.weights.push(UU.influence), tU.extras.targetNames.push(UU.name)
        }
        return FU
      }
    }
    Qt._ExtensionNames = new Array, Qt._ExtensionFactories = {}, Qt._ExtensionOrders = {};
    class rt {
      static async GLTFAsync(UU, uU, FU) {
        FU && FU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
        const tU = new Qt(UU, FU),
          aU = await tU.generateGLTFAsync(uU.replace(/\.[^/.]+$/, ""));
        return tU.dispose(), aU
      }
      static async GLBAsync(UU, uU, FU) {
        FU && FU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
        const tU = new Qt(UU, FU),
          aU = await tU.generateGLBAsync(uU.replace(/\.[^/.]+$/, ""));
        return tU.dispose(), aU
      }
    }
    const It = "EXT_mesh_gpu_instancing";

    function kt(UU, uU) {
      const FU = new Float32Array(3 * uU);
      for (let tU = 0; tU < uU; tU++) FU[3 * tU + 0] = UU[4 * tU + 0], FU[3 * tU + 1] = UU[4 * tU + 1], FU[3 * tU + 2] = UU[4 * tU + 2];
      return FU
    }
    class Bt {
      constructor(UU) {
        this.name = It, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(UU, uU, FU, tU, aU, gU) {
        return await new Promise((UU => {
          if (uU && FU instanceof Gt.e && FU.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const UU = kU.p.Zero(),
              tU = kU.h.Identity(),
              pU = kU.p.One(),
              nU = FU.thinInstanceGetWorldMatrices(),
              NU = kU.m.tL[2],
              dU = kU.m.Quaternion[1],
              AU = kU.m.tL[3];
            let oU = !1,
              WU = !1,
              KU = !1;
            const xU = new Float32Array(3 * FU.iFU),
              LU = new Float32Array(4 * FU.iFU),
              eU = new Float32Array(3 * FU.iFU);
            let bU = 0;
            for (const uU of nU) uU.decompose(AU, dU, NU), aU && (lF(NU), OF(dU)), xU.set(NU.opU(), 3 * bU), LU.set(dU.normalize().opU(), 4 * bU), eU.set(AU.opU(), 3 * bU), oU = oU || !NU.equalsWithEpsilon(UU), WU = WU || !dU.equalsWithEpsilon(tU), KU = KU || !AU.equalsWithEpsilon(pU), bU++;
            const qU = {
              attributes: {}
            };
            oU && (qU.attributes.TRANSLATION = this._buildAccessor(xU, "VEC3", FU.iFU, gU)), WU && (qU.attributes.ROTATION = this._buildAccessor(LU, "VEC4", FU.iFU, gU)), KU && (qU.attributes.SCALE = this._buildAccessor(eU, "VEC3", FU.iFU, gU));
            let CU = FU._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (CU) {
              const UU = FU.iFU,
                uU = "VEC3";
              FU.hasVertexAlpha && CU.length === 4 * UU ? (this._instanceColorWarned || (yU.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), CU = kt(CU, UU)) : CU.length === 4 * UU && (CU = kt(CU, UU)), CU.length === 3 * UU && (qU.attributes._COLOR_0 = this._buildAccessor(CU, uU, UU, gU))
            }
            uU.extensions = uU.extensions || {}, uU.extensions[It] = qU
          }
          UU(uU)
        }))
      }
      _buildAccessor(UU, uU, FU, tU) {
        const aU = tU.createBufferView(UU),
          gU = tU.createAccessor(aU, uU, 5126, FU);
        return this._exporter._accessors.push(gU), this._exporter._accessors.length - 1
      }
    }
    let Mt = !1;

    function Xt() {
      Mt || (Mt = !0, Qt.RegisterExtension(It, (UU => new Bt(UU))))
    }
    FU(44266);
    Xt();
    var Rt = FU(56909);

    function ft(UU, uU, FU, tU) {
      const aU = UU;
      let gU = null,
        pU = null,
        nU = null,
        NU = null;
      const dU = {},
        AU = uU.find((UU => "POSITION" === UU.dracoName));
      if (!AU) throw new Error("Draco: Missing position attribute for encoding.");
      if (!FU) {
        const UU = AU.data.length / AU.size;
        FU = new(UU > 65535 ? Uint32Array : Uint16Array)(UU);
        for (let uU = 0; uU < UU; uU++) FU[uU] = uU
      }
      try {
        gU = new aU.Encoder, pU = new aU.MeshBuilder, nU = new aU.Mesh, pU.AddFacesToMesh(nU, FU.length / 3, FU);
        const UU = new Map([
          [Float32Array, (UU, uU, FU, tU, aU, gU) => UU.AddFloatAttribute(uU, FU, tU, aU, gU)],
          [Uint32Array, (UU, uU, FU, tU, aU, gU) => UU.AddUInt32Attribute(uU, FU, tU, aU, gU)],
          [Uint16Array, (UU, uU, FU, tU, aU, gU) => UU.AddUInt16Attribute(uU, FU, tU, aU, gU)],
          [Uint8Array, (UU, uU, FU, tU, aU, gU) => UU.AddUInt8Attribute(uU, FU, tU, aU, gU)],
          [Int32Array, (UU, uU, FU, tU, aU, gU) => UU.AddInt32Attribute(uU, FU, tU, aU, gU)],
          [Int16Array, (UU, uU, FU, tU, aU, gU) => UU.AddInt16Attribute(uU, FU, tU, aU, gU)],
          [Int8Array, (UU, uU, FU, tU, aU, gU) => UU.AddInt8Attribute(uU, FU, tU, aU, gU)]
        ]);
        for (const FU of uU) {
          FU.data instanceof Uint8ClampedArray && (FU.data = new Uint8Array(FU.data));
          const uU = UU.get(FU.data.constructor),
            NU = FU.data.length / FU.size;
          dU[FU.kind] = uU(pU, nU, aU[FU.dracoName], NU, FU.size, FU.data), tU.quantizationBits && tU.quantizationBits[FU.dracoName] && gU.SetAttributeQuantization(aU[FU.dracoName], tU.quantizationBits[FU.dracoName])
        }
        tU.method && gU.SetEncodingMethod(aU[tU.method]), void 0 !== tU.encodeSpeed && void 0 !== tU.decodeSpeed && gU.SetSpeedOptions(tU.encodeSpeed, tU.decodeSpeed), NU = new aU.DracoInt8Array;
        const AU = gU.EncodeMeshToDracoBuffer(nU, NU);
        if (AU <= 0) throw new Error("Draco: Failed to encode.");
        const oU = new Int8Array(AU);
        for (let uU = 0; uU < AU; uU++) oU[uU] = NU.GetValue(uU);
        return {
          data: oU,
          attributeIds: dU
        }
      } finally {
        nU && aU.destroy(nU), pU && aU.destroy(pU), gU && aU.destroy(gU), NU && aU.destroy(NU)
      }
    }

    function lt() {
      let UU;
      onmessage = uU => {
        const FU = uU.data;
        switch (FU.id) {
          case "init": {
            FU.url && importScripts(FU.url);
            const uU = FU.wasmBinary ? {
              wasmBinary: FU.wasmBinary
            } : {};
            UU = DracoEncoderModule(uU), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!UU) throw new Error("Draco: Encoder module is not available.");
            UU.then((UU => {
              const uU = ft(UU, FU.attributes, FU.indices, FU.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: uU
              }, uU ? [uU.data.buffer] : void 0)
            })).catch((UU => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: UU.message
              })
            }))
        }
      }
    }
    class Ot {
      constructor(UU) {
        if (UU.workerPool) return void(this._workerPoolPromise = Promise.resolve(UU.workerPool));
        const uU = UU.wasmBinary,
          FU = UU.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          tU = FU && "function" === typeof Worker && "function" === typeof URL,
          aU = tU || !UU.jsModule,
          gU = UU.wasmUrl && UU.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: aU ? Pu.i.GetBabylonScriptURL(UU.wasmUrl, !0) : "",
            wasmBinaryPromise: uU ? Promise.resolve(uU) : Pu.i.LoadFileAsync(Pu.i.GetBabylonScriptURL(UU.wasmBinaryUrl, !0))
          } : {
            url: aU ? Pu.i.GetBabylonScriptURL(UU.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        tU ? this._workerPoolPromise = gU.wasmBinaryPromise.then((UU => {
          const uU = this._getWorkerContent(),
            tU = URL.createObjectURL(new Blob([uU], {
              type: "application/javascript"
            }));
          return new Rt.e(FU, (() => async function(UU, uU, FU) {
            return await new Promise(((tU, aU) => {
              const gU = uU => {
                  UU.removeEventListener("error", gU), UU.removeEventListener("message", pU), aU(uU)
                },
                pU = uU => {
                  "initDone" === uU.data.id && (UU.removeEventListener("error", gU), UU.removeEventListener("message", pU), tU(UU))
                };
              if (UU.addEventListener("error", gU), UU.addEventListener("message", pU), uU) {
                const tU = uU.slice(0);
                UU.postMessage({
                  id: "init",
                  url: FU,
                  wasmBinary: tU
                }, [tU])
              } else UU.postMessage({
                id: "init",
                url: FU
              })
            }))
          }(new Worker(tU), UU, gU.url)))
        })) : this._modulePromise = gU.wasmBinaryPromise.then((async uU => {
          if (!this._isModuleAvailable() && !UU.jsModule) {
            if (!gU.url) throw new Error("Draco codec module is not available");
            await Pu.i.LoadBabylonScriptAsync(gU.url)
          }
          return await this._createModuleAsync(uU, UU.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((UU => {
          UU.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Tt() {
      const UU = UU => !!UU && "object" === typeof UU;
      for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
      return FU.reduce(((uU, FU) => {
        const tU = Object.keys(FU);
        for (const aU of tU) {
          const tU = uU[aU],
            gU = FU[aU];
          Array.isArray(tU) && Array.isArray(gU) ? uU[aU] = tU.concat(gU) : UU(tU) && UU(gU) ? uU[aU] = Tt(tU, gU) : uU[aU] = gU
        }
        return uU
      }), {})
    }

    function Ht(UU) {
      return UU === BU.n.PositionKind ? "POSITION" : UU === BU.n.NormalKind ? "NORMAL" : UU === BU.n.ColorKind ? "COLOR" : UU.startsWith(BU.n.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const mt = {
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
    class wt extends Ot {
      static get DefaultAvailable() {
        return !!((UU = wt.DefaultConfiguration).wasmUrl && (UU.wasmBinary || UU.wasmBinaryUrl) && "object" === typeof WebAssembly || UU.fallbackUrl);
        var UU
      }
      static get Default() {
        return wt._Default ?? (wt._Default = new wt), wt._Default
      }
      static ResetDefault(UU) {
        wt._Default && (UU || wt._Default.dispose(), wt._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(UU, uU) {
        return {
          module: await (uU || DracoEncoderModule)({
            wasmBinary: UU
          })
        }
      }
      _getWorkerContent() {
        return `${ft}(${lt})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wt.DefaultConfiguration)
      }
      async _encodeAsync(UU, uU, FU) {
        const tU = FU ? Tt(mt, FU) : mt;
        if (this._workerPoolPromise) {
          const FU = await this._workerPoolPromise;
          return await new Promise(((aU, gU) => {
            FU.push(((FU, pU) => {
              const nU = UU => {
                  FU.removeEventListener("error", nU), FU.removeEventListener("message", NU), gU(UU), pU()
                },
                NU = UU => {
                  "encodeMeshSuccess" === UU.data.id ? (FU.removeEventListener("error", nU), FU.removeEventListener("message", NU), aU(UU.data.encodedMeshData), pU()) : "encodeMeshError" === UU.data.id && (FU.removeEventListener("error", nU), FU.removeEventListener("message", NU), gU(new Error(UU.data.errorMessage)), pU())
                };
              FU.addEventListener("error", nU), FU.addEventListener("message", NU);
              const dU = [];
              for (const uU of UU) dU.push(uU.data.buffer);
              uU && dU.push(uU.buffer), FU.postMessage({
                id: "encodeMesh",
                attributes: UU,
                indices: uU,
                options: tU
              }, dU)
            }))
          }))
        }
        if (this._modulePromise) {
          return ft((await this._modulePromise).module, UU, uU, tU)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(UU, uU) {
        if (0 == UU.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        UU instanceof Gt.e && UU.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === uU?.method && (yU.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), uU.method = "MESH_SEQUENTIAL_ENCODING");
        const FU = function(UU) {
            let uU = UU.WpU(void 0, !0);
            return !uU || uU instanceof Uint32Array || uU instanceof Uint16Array || (uU = ((0, JF.d)(uU, uU.length) ? Uint32Array : Uint16Array).from(uU)), uU
          }(UU),
          tU = function(UU, uU) {
            const FU = [];
            for (const tU of UU.getVerticesDataKinds()) {
              if (uU?.includes(tU)) {
                if (tU === BU.n.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const aU = UU.getVertexBuffer(tU),
                gU = aU.getSize(),
                pU = (0, JF.x)(aU.getData(), gU, aU.type, aU.byteOffset, aU.byteStride, UU.getTotalVertices(), !0);
              FU.push({
                kind: tU,
                dracoName: Ht(tU),
                size: gU,
                data: pU
              })
            }
            return FU
          }(UU, uU?.excludedAttributes);
        return await this._encodeAsync(tU, FU, uU)
      }
    }
    wt.DefaultConfiguration = {
      wasmUrl: `${Pu.i._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Pu.i._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Pu.i._DefaultCdnUrl}/draco_encoder.js`
    }, wt._Default = null;
    const Yt = "KHR_draco_mesh_compression";
    class Vt {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(UU) {
        this.name = Yt, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === UU.options.meshCompressionMethod && wt.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(UU, uU, FU) {
        if (!this.enabled) return;
        if (4 !== UU.mode && 5 !== UU.mode) return void yU.c.Warn("Cannot compress primitive with mode " + UU.mode + ".");
        const tU = [],
          aU = [];
        let gU = null;
        if (void 0 !== UU.indices) {
          const pU = FU[UU.indices],
            nU = uU.getBufferView(pU);
          gU = uU.getData(nU).slice(), tU.push(nU), aU.push(pU)
        }
        const pU = [];
        for (const [AU, oU] of Object.entries(UU.attributes)) {
          const UU = FU[oU],
            gU = uU.getBufferView(UU),
            NU = XF(UU.type),
            dU = (0, JF.x)(uU.getData(gU), NU, UU.componentType, UU.byteOffset || 0, gU.byteStride || (0, JF.t)(UU.componentType) * NU, UU.count, !0);
          pU.push({
            kind: AU,
            dracoName: (nU = AU, "POSITION" === nU ? "POSITION" : "NORMAL" === nU ? "NORMAL" : nU.startsWith("COLOR") ? "COLOR" : nU.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: XF(UU.type),
            data: dU
          }), tU.push(gU), aU.push(UU)
        }
        var nU;
        const NU = {
            method: UU.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          dU = wt.Default._encodeAsync(pU, gU, NU).then((FU => {
            const gU = {
                bufferView: -1,
                attributes: FU.attributeIds
              },
              pU = uU.createBufferView(FU.data);
            uU.setBufferView(gU, pU);
            for (const UU of tU) this._bufferViewsUsed.add(UU);
            for (const UU of aU) this._accessorsUsed.add(UU);
            UU.extensions || (UU.extensions = {}), UU.extensions[Yt] = gU
          })).catch((UU => {
            yU.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + UU.message)
          }));
        this._encodePromises.push(dU), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(UU) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((uU => {
          UU.getPropertiesWithBufferView(uU).every((UU => this._accessorsUsed.has(UU))) && UU.removeBufferView(uU)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let Dt = !1;

    function Ua() {
      Dt || (Dt = !0, Qt.RegisterExtension(Yt, (UU => new Vt(UU))))
    }
    Ua();
    var ua = FU(56662);
    const Fa = "KHR_lights_punctual",
      ta = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      aa = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ga = kU.p.Backward();
    class pa {
      constructor(UU) {
        this.name = Fa, this.enabled = !0, this.required = !1, this._exporter = UU
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Fa] = this._lights
      }
      async postExportNodeAsync(UU, uU, FU, tU, aU) {
        return await new Promise((gU => {
          if (!(FU instanceof ot.c)) return void gU(uU);
          const pU = FU.getTypeID() == ot.c.LIGHTTYPEID_POINTLIGHT ? "point" : FU.getTypeID() == ot.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : FU.getTypeID() == ot.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!pU || !(FU instanceof ua.e)) return yU.c.Warn(`${UU}: Light ${FU.name} is not supported in ${Fa}`), void gU(uU);
          if (FU.falloffType !== ot.c.FALLOFF_GLTF && yU.c.Warn(`${UU}: Light falloff for ${FU.name} does not match the ${Fa} specification!`), !FU.position.XdU(0, 0, 0)) {
            const UU = kU.m.tL[0].XM(FU.position);
            aU && lF(UU), uU.translation = UU.opU()
          }
          if ("point" !== pU) {
            const UU = FU.direction.normalizeToRef(kU.m.tL[0]);
            aU && lF(UU);
            const tU = kU.h.FromUnitVectorsToRef(ga, UU, kU.m.Quaternion[0]);
            kU.h.IsIdentity(tU) || (uU.rotation = tU.opU())
          }
          const nU = {
            type: pU,
            name: FU.name,
            color: FU.diffuse.opU(),
            intensity: FU.intensity,
            range: FU.range
          };
          if (YF(nU, ta), "spot" === pU) {
            const UU = FU;
            nU.spot = {
              innerConeAngle: UU.innerAngle / 2,
              outerConeAngle: UU.angle / 2
            }, YF(nU.spot, aa)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(nU);
          const NU = {
              light: this._lights.lights.length - 1
            },
            dU = FU.parent;
          if (dU && mF(FU, dU)) {
            const UU = tU.get(dU);
            if (UU) {
              const FU = this._exporter._nodes[UU];
              return HF(uU, FU), FU.extensions || (FU.extensions = {}), FU.extensions[Fa] = NU, void gU(null)
            }
          }
          uU.extensions || (uU.extensions = {}), uU.extensions[Fa] = NU, gU(uU)
        }))
      }
    }
    let na = !1;

    function Na() {
      na || (na = !0, Qt.RegisterExtension(Fa, (UU => new pa(UU))))
    }
    Na();
    const da = "KHR_interactivity";
    class Aa {
      constructor(UU) {
        this._exporter = UU, this.name = da, this.enabled = !!UU.options.khrInteractivity, this.required = UU.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var UU, uU, FU;
        const tU = this._exporter.options.khrInteractivity;
        if (!tU) return;
        const aU = tU.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: UU => this._exporter._getNodeIndex(UU),
          getAnimationIndex: UU => this._exporter._getAnimationIndex(UU),
          getCameraIndex: UU => this._exporter._getCameraIndex(UU),
          getMaterialIndex: UU => this._exporter._getMaterialIndex(UU),
          getRootIndex: (UU, uU) => this._exporter._getRootIndex(UU, uU),
          setNodeExtension: (UU, uU, FU) => this._exporter._setNodeExtension(UU, uU, FU)
        });
        this._exporter._glTF.extensions[da] = aU;
        for (const gU of tU.additionalExtensionsUsed)(UU = this._exporter._glTF).extensionsUsed || (UU.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(gU) && this._exporter._glTF.extensionsUsed.push(gU);
        for (const gU of tU.additionalExtensionsRequired)(uU = this._exporter._glTF).extensionsUsed || (uU.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(gU) && this._exporter._glTF.extensionsUsed.push(gU), (FU = this._exporter._glTF).extensionsRequired || (FU.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(gU) && this._exporter._glTF.extensionsRequired.push(gU)
      }
    }
    let oa = !1;

    function Wa() {
      oa || (oa = !0, Qt.RegisterExtension(da, (UU => new Aa(UU)), 200))
    }
    Wa();
    const Ka = "EXT_lights_area",
      xa = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      La = {
        aspect: 1
      },
      ea = kU.p.Backward();
    class ba {
      constructor(UU) {
        this.name = Ka, this.enabled = !0, this.required = !1, this._exporter = UU
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Ka] = this._lights
      }
      async postExportNodeAsync(UU, uU, FU, tU, aU) {
        return await new Promise((gU => {
          if (!(FU instanceof ot.c)) return void gU(uU);
          const pU = FU.getTypeID() == ot.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!pU) return yU.c.Warn(`${UU}: Light ${FU.name} is not supported in ${Ka}`), void gU(uU);
          const nU = FU;
          if (nU.falloffType !== ot.c.FALLOFF_GLTF && yU.c.Warn(`${UU}: Light falloff for ${FU.name} does not match the ${Ka} specification!`), !nU.position.XdU(0, 0, 0)) {
            const UU = kU.m.tL[0].XM(nU.position);
            aU && lF(UU), uU.translation = UU.opU()
          }
          const NU = kU.p.Forward();
          aU && lF(NU);
          const dU = kU.h.FromUnitVectorsToRef(ea, NU, kU.m.Quaternion[0]);
          kU.h.IsIdentity(dU) || (uU.rotation = dU.opU());
          const AU = {
            type: pU,
            name: nU.name,
            color: nU.diffuse.opU(),
            intensity: nU.intensity,
            size: nU.height,
            rect: {
              aspect: nU.width / nU.height
            }
          };
          YF(AU, xa), AU.rect && YF(AU.rect, La), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(AU);
          const oU = {
              light: this._lights.lights.length - 1
            },
            WU = FU.parent;
          if (WU && mF(nU, WU)) {
            const UU = tU.get(WU);
            if (UU) {
              const FU = this._exporter._nodes[UU];
              return HF(uU, FU), FU.extensions || (FU.extensions = {}), FU.extensions[Ka] = oU, void gU(null)
            }
          }
          uU.extensions || (uU.extensions = {}), uU.extensions[Ka] = oU, gU(uU)
        }))
      }
    }
    let qa = !1;

    function Ca() {
      qa || (qa = !0, Qt.RegisterExtension(Ka, (UU => new ba(UU))))
    }
    Ca();
    const va = "KHR_materials_anisotropy";
    class ia {
      constructor(UU) {
        this.name = va, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof su) {
          if (FU.anisotropy.isEnabled && !FU.anisotropy.legacy) return FU.anisotropy.texture && tU.push(FU.anisotropy.texture), tU
        } else if (FU instanceof Vu && FU.specularRoughnessAnisotropy > 0) {
          const UU = function(UU) {
            const uU = UU.specularRoughnessAnisotropyTexture,
              FU = UU.geometryTangentTexture;
            return `${uU&&uU.getInternalTexture()?uU.getInternalTexture().uniqueId:"NoStrength"}_${FU&&FU.getInternalTexture()?FU.getInternalTexture().uniqueId:"NoTangent"}`
          }(FU);
          if (this._anisoTexturesMap[UU]) tU.push(this._anisoTexturesMap[UU]);
          else {
            const uU = await async function(UU) {
              const uU = UU.vY(),
                FU = UU.specularRoughnessAnisotropyTexture,
                tU = UU.geometryTangentTexture;
              return FU || tU ? await pF("AnisotropyTexture", dF(tU ? nF(tU, 0) : NF(1), tU ? nF(tU, 1) : NF(0), FU ? nF(FU, 0) : NF(1)), uU) : null
            }(FU);
            uU && (tU.push(uU), this._anisoTexturesMap[UU] = uU)
          }
          return tU
        }
        return []
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          var tU;
          if (FU instanceof su) {
            if (!FU.anisotropy.isEnabled || FU.anisotropy.legacy) return void UU(uU);
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const tU = this._exporter._materialExporter.getTextureInfo(FU.anisotropy.texture),
              aU = {
                anisotropyStrength: FU.anisotropy.intensity,
                anisotropyRotation: FU.anisotropy.angle,
                anisotropyTexture: tU ?? void 0
              };
            null !== aU.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[va] = aU
          } else if (FU instanceof Vu && FU.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            let aU = FU.specularRoughnessTexture;
            FU._useRoughnessFromMetallicTextureGreen && (aU = FU.baseMetalnessTexture);
            const gU = this._anisoTexturesMap[FU.id];
            if (!aU && !gU) {
              let tU = FU.specularRoughness,
                aU = FU.specularRoughnessAnisotropy;
              if (!FU._useGltfStyleAnisotropy) {
                const UU = function(UU, uU) {
                  const FU = UU * UU,
                    tU = FU * Math.sqrt(2 / (1 + (1 - uU) * (1 - uU))),
                    aU = (1 - uU) * tU;
                  return {
                    newBaseRoughness: Math.sqrt(aU),
                    newAnisotropyStrength: Math.min(Math.sqrt((tU - FU) / Math.max(1 - FU, 1e-4)), 1)
                  }
                }(FU.specularRoughness, FU.specularRoughnessAnisotropy);
                tU = UU.newBaseRoughness, aU = UU.newAnisotropyStrength
              }
              uU.pbrMetallicRoughness && (uU.pbrMetallicRoughness.roughnessFactor = tU);
              const gU = {
                anisotropyStrength: aU,
                anisotropyRotation: FU.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return uU.extensions[va] = gU, UU(uU)
            }
            const pU = gU ? this._exporter._materialExporter.getTextureInfo(gU) : null,
              nU = {
                anisotropyStrength: FU.specularRoughnessAnisotropy,
                anisotropyRotation: FU.geometryTangentAngle,
                anisotropyTexture: pU || void 0,
                extensions: {}
              };
            FU._useGltfStyleAnisotropy || (uU.extensions.KHR_materials_openpbr = {}, (tU = this._exporter._glTF).extensionsUsed || (tU.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[va] = nU
          }
          UU(uU)
        }))
      }
    }
    let sa = !1;

    function Ga() {
      sa || (sa = !0, Qt.RegisterExtension(va, (UU => new ia(UU))))
    }
    Ga();
    const Pa = "KHR_materials_clearcoat";

    function ha(UU, uU) {
      const FU = new zU.h(uU.name, uU.vY());
      return FU._texture = UU, FU.coordinatesIndex = uU.coordinatesIndex, uU instanceof zU.h && (FU.uOffset = uU.uOffset, FU.vOffset = uU.vOffset, FU.uScale = uU.uScale, FU.vScale = uU.vScale, FU.wAng = uU.wAng), FU.wrapU = uU.wrapU, FU.wrapV = uU.wrapV, FU
    }
    class Ea {
      constructor(UU) {
        this.name = Pa, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
      }
      dispose() {
        for (const UU of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[UU].dispose()
        }
        this._mergedTexturesMap = {};
        for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[UU].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof su) {
          if (FU.clearCoat.isEnabled) return FU.clearCoat.texture && tU.push(FU.clearCoat.texture), !FU.clearCoat.useRoughnessFromMainTexture && FU.clearCoat.textureRoughness && tU.push(FU.clearCoat.textureRoughness), FU.clearCoat.bumpTexture && tU.push(FU.clearCoat.bumpTexture), tU
        } else if (FU instanceof Vu && FU.coatWeight > 0) {
          let UU = !1;
          if (FU.coatWeightTexture ? FU.coatRoughnessTexture ? FU._useCoatRoughnessFromGreenChannel && FU.coatWeightTexture.getInternalTexture() === FU.coatRoughnessTexture.getInternalTexture() ? (tU.push(FU.coatWeightTexture), tU.push(FU.coatRoughnessTexture)) : UU = !0 : tU.push(FU.coatWeightTexture) : FU.coatRoughnessTexture && (FU._useCoatRoughnessFromGreenChannel ? tU.push(FU.coatRoughnessTexture) : UU = !0), UU) {
            const UU = function(UU) {
              const uU = UU.coatWeightTexture,
                FU = uU && uU.getInternalTexture() ? uU.getInternalTexture().uniqueId : "NoCoat",
                tU = UU.coatRoughnessTexture;
              return `${FU}_${tU&&tU.getInternalTexture()?tU.getInternalTexture().uniqueId:"NoRoughness"}`
            }(FU);
            if (!this._cachedInternalTexturesMap[UU]) {
              const uU = await async function(UU) {
                const uU = UU.vY(),
                  FU = UU.coatWeightTexture,
                  tU = UU.coatRoughnessTexture;
                return FU || tU ? (await pF("CoatTexture", dF(FU ? nF(FU, 0) : NF(1), tU ? nF(tU, UU._useCoatRoughnessFromGreenChannel ? 1 : 0) : NF(1)), uU)).getInternalTexture() : null
              }(FU);
              uU && (this._cachedInternalTexturesMap[UU] = uU)
            }
            this._cachedInternalTexturesMap[UU] && (FU.coatWeightTexture && (this._mergedTexturesMap[FU.coatWeightTexture.uniqueId] = ha(this._cachedInternalTexturesMap[UU], FU.coatWeightTexture), tU.push(this._mergedTexturesMap[FU.coatWeightTexture.uniqueId])), FU.coatRoughnessTexture && (this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId] = ha(this._cachedInternalTexturesMap[UU], FU.coatRoughnessTexture), tU.push(this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId])))
          }
          return FU.geometryCoatNormalTexture && tU.push(FU.geometryCoatNormalTexture), tU
        }
        return []
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof su) {
            if (!FU.clearCoat.isEnabled) return void UU(uU);
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const tU = this._exporter._materialExporter.getTextureInfo(FU.clearCoat.texture);
            let aU;
            aU = FU.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(FU.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(FU.clearCoat.textureRoughness), FU.clearCoat.isTintEnabled && Pu.i.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${FU.name}`), FU.clearCoat.remapF0OnInterfaceChange && Pu.i.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${FU.name}`);
            const gU = this._exporter._materialExporter.getTextureInfo(FU.clearCoat.bumpTexture),
              pU = {
                clearcoatFactor: FU.clearCoat.intensity,
                clearcoatTexture: tU ?? void 0,
                clearcoatRoughnessFactor: FU.clearCoat.roughness,
                clearcoatRoughnessTexture: aU ?? void 0,
                clearcoatNormalTexture: gU ?? void 0
              };
            null === pU.clearcoatTexture && null === pU.clearcoatRoughnessTexture && null === pU.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[Pa] = pU
          } else if (FU instanceof Vu) {
            if (0 == FU.coatWeight) return void UU(uU);
            let tU, aU, gU, pU;
            this._wasUsed = !0, uU.extensions = uU.extensions || {}, FU.coatWeightTexture && (tU = this._mergedTexturesMap[FU.coatWeightTexture.uniqueId], aU = this._exporter._materialExporter.getTextureInfo(tU)), FU.coatRoughnessTexture && (gU = this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId], pU = this._exporter._materialExporter.getTextureInfo(gU)), FU.coatColorTexture && Pu.i.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${FU.name}`);
            const nU = this._exporter._materialExporter.getTextureInfo(FU.geometryCoatNormalTexture),
              NU = {
                clearcoatFactor: FU.coatWeight,
                clearcoatTexture: aU ?? void 0,
                clearcoatRoughnessFactor: FU.coatRoughness,
                clearcoatRoughnessTexture: pU ?? void 0,
                clearcoatNormalTexture: nU ?? void 0
              };
            null === NU.clearcoatTexture && null === NU.clearcoatRoughnessTexture && null === NU.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[Pa] = NU
          }
          UU(uU)
        }))
      }
    }
    let ya = !1;

    function ca() {
      ya || (ya = !0, Qt.RegisterExtension(Pa, (UU => new Ea(UU))))
    }
    ca();
    const za = "KHR_materials_coat";

    function Ja(UU) {
      const uU = UU.coatRoughnessAnisotropyTexture,
        FU = UU.geometryCoatTangentTexture;
      return `${uU&&uU.getInternalTexture()?uU.getInternalTexture().uniqueId:"NoStrength"}_${FU&&FU.getInternalTexture()?FU.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Sa(UU, uU) {
      const FU = new zU.h(uU.name, uU.vY());
      return FU._texture = UU, FU.coordinatesIndex = uU.coordinatesIndex, uU instanceof zU.h && (FU.uOffset = uU.uOffset, FU.vOffset = uU.vOffset, FU.uScale = uU.uScale, FU.vScale = uU.vScale, FU.wAng = uU.wAng), FU.wrapU = uU.wrapU, FU.wrapV = uU.wrapV, FU
    }
    class Za {
      constructor(UU) {
        this.name = za, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
      }
      dispose() {
        for (const UU of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[UU].dispose()
        }
        this._mergedTexturesMap = {};
        for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[UU].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof su) {
          if (FU.clearCoat.isEnabled) return FU.clearCoat.texture && tU.push(FU.clearCoat.texture), !FU.clearCoat.useRoughnessFromMainTexture && FU.clearCoat.textureRoughness && tU.push(FU.clearCoat.textureRoughness), FU.clearCoat.bumpTexture && tU.push(FU.clearCoat.bumpTexture), FU.clearCoat.tintTexture && tU.push(FU.clearCoat.tintTexture), tU
        } else if (FU instanceof Vu && FU.coatWeight > 0) {
          let UU = !1;
          if (FU.coatWeightTexture ? FU.coatRoughnessTexture ? FU._useCoatRoughnessFromGreenChannel && FU.coatWeightTexture.getInternalTexture() === FU.coatRoughnessTexture.getInternalTexture() ? (tU.push(FU.coatWeightTexture), tU.push(FU.coatRoughnessTexture)) : UU = !0 : tU.push(FU.coatWeightTexture) : FU.coatRoughnessTexture && (FU._useCoatRoughnessFromGreenChannel ? tU.push(FU.coatRoughnessTexture) : UU = !0), UU) {
            const UU = function(UU) {
              const uU = UU.coatWeightTexture,
                FU = uU && uU.getInternalTexture() ? uU.getInternalTexture().uniqueId : "NoCoat",
                tU = UU.coatRoughnessTexture;
              return `${FU}_${tU&&tU.getInternalTexture()?tU.getInternalTexture().uniqueId:"NoRoughness"}`
            }(FU);
            if (!this._cachedInternalTexturesMap[UU]) {
              const uU = await async function(UU) {
                const uU = UU.vY(),
                  FU = UU.coatWeightTexture,
                  tU = UU.coatRoughnessTexture;
                return FU || tU ? (await pF("CoatTexture", dF(FU ? nF(FU, 0) : NF(1), tU ? nF(tU, UU._useCoatRoughnessFromGreenChannel ? 1 : 0) : NF(1)), uU)).getInternalTexture() : null
              }(FU);
              uU && (this._cachedInternalTexturesMap[UU] = uU)
            }
            this._cachedInternalTexturesMap[UU] && (FU.coatWeightTexture && (this._mergedTexturesMap[FU.coatWeightTexture.uniqueId] = Sa(this._cachedInternalTexturesMap[UU], FU.coatWeightTexture), tU.push(this._mergedTexturesMap[FU.coatWeightTexture.uniqueId])), FU.coatRoughnessTexture && (this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId] = Sa(this._cachedInternalTexturesMap[UU], FU.coatRoughnessTexture), tU.push(this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId])))
          }
          if (FU.geometryCoatNormalTexture && tU.push(FU.geometryCoatNormalTexture), FU.coatColorTexture && tU.push(FU.coatColorTexture), FU.coatRoughnessAnisotropy > 0) {
            const UU = Ja(FU);
            if (this._mergedTexturesMap[UU]) tU.push(this._mergedTexturesMap[UU]);
            else {
              const uU = await async function(UU) {
                const uU = UU.vY(),
                  FU = UU.coatRoughnessAnisotropyTexture,
                  tU = UU.geometryCoatTangentTexture;
                return FU || tU ? await pF("AnisotropyTexture", dF(tU ? nF(tU, 0) : NF(1), tU ? nF(tU, 1) : NF(0), FU ? nF(FU, 0) : NF(1)), uU) : null
              }(FU);
              uU && (tU.push(uU), this._mergedTexturesMap[UU] = uU)
            }
            return tU
          }
          return tU
        }
        return []
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          var tU;
          if (FU instanceof su) {
            if (!FU.clearCoat.isEnabled) return void UU(uU);
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const tU = this._exporter._materialExporter.getTextureInfo(FU.clearCoat.texture);
            let aU, gU;
            aU = FU.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(FU.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(FU.clearCoat.textureRoughness), FU.clearCoat.isTintEnabled && (gU = this._exporter._materialExporter.getTextureInfo(FU.clearCoat.tintTexture));
            const pU = this._exporter._materialExporter.getTextureInfo(FU.clearCoat.bumpTexture),
              nU = FU.clearCoat.indexOfRefraction,
              NU = {
                coatFactor: FU.clearCoat.intensity,
                coatTexture: tU ?? void 0,
                coatRoughnessFactor: FU.clearCoat.roughness,
                coatRoughnessTexture: aU ?? void 0,
                coatNormalTexture: pU ?? void 0,
                coatColorFactor: FU.clearCoat.tintColor.opU(),
                coatColorTexture: gU ?? void 0,
                coatIor: 1.5 !== nU ? nU : void 0
              };
            null === NU.coatTexture && null === NU.coatRoughnessTexture && null === NU.coatRoughnessTexture && null === NU.coatColorTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[za] = NU
          } else if (FU instanceof Vu) {
            if (0 == FU.coatWeight) return void UU(uU);
            let aU, gU, pU, nU;
            this._wasUsed = !0, uU.extensions = uU.extensions || {}, FU.coatWeightTexture && (aU = this._mergedTexturesMap[FU.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[FU.coatWeightTexture.uniqueId] : FU.coatWeightTexture, gU = this._exporter._materialExporter.getTextureInfo(aU)), FU.coatRoughnessTexture && (pU = this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[FU.coatRoughnessTexture.uniqueId] : FU.coatRoughnessTexture, nU = this._exporter._materialExporter.getTextureInfo(pU));
            const NU = this._exporter._materialExporter.getTextureInfo(FU.geometryCoatNormalTexture),
              dU = this._exporter._materialExporter.getTextureInfo(FU.coatColorTexture),
              AU = FU.coatIor,
              oU = FU.coatDarkening,
              WU = FU.coatRoughnessTexture,
              KU = Ja(FU),
              xU = this._mergedTexturesMap[KU];
            let LU, eU = 0,
              bU = 0;
            if (FU.coatRoughnessAnisotropy > 0) {
              if (WU || xU) {
                const UU = xU ? this._exporter._materialExporter.getTextureInfo(xU) : null;
                eU = FU.coatRoughnessAnisotropy, bU = FU.geometryCoatTangentAngle, LU = UU || void 0
              } else {
                let UU = FU.coatRoughness,
                  tU = FU.coatRoughnessAnisotropy;
                if (!FU._useGltfStyleAnisotropy) {
                  const uU = function(UU, uU) {
                    const FU = UU * UU,
                      tU = FU * Math.sqrt(2 / (1 + (1 - uU) * (1 - uU))),
                      aU = (1 - uU) * tU;
                    return {
                      newBaseRoughness: Math.sqrt(aU),
                      newAnisotropyStrength: Math.min(Math.sqrt((tU - FU) / Math.max(1 - FU, 1e-4)), 1)
                    }
                  }(FU.coatRoughness, FU.coatRoughnessAnisotropy);
                  UU = uU.newBaseRoughness, tU = uU.newAnisotropyStrength
                }
                uU.pbrMetallicRoughness && (uU.pbrMetallicRoughness.roughnessFactor = UU), eU = tU, bU = FU.geometryCoatTangentAngle + .5 * Math.PI, LU = void 0
              }
              FU._useGltfStyleAnisotropy || (uU.extensions.KHR_materials_openpbr = {}, (tU = this._exporter._glTF).extensionsUsed || (tU.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const qU = {
              coatFactor: FU.coatWeight,
              coatTexture: gU ?? void 0,
              coatRoughnessFactor: FU.coatRoughness,
              coatRoughnessTexture: nU ?? void 0,
              coatNormalTexture: NU ?? void 0,
              coatColorFactor: FU.coatColor.opU(),
              coatColorTexture: dU ?? void 0,
              coatIor: 1.5 !== AU ? AU : void 0,
              coatDarkeningFactor: 1 !== oU ? oU : void 0,
              coatAnisotropyRotation: bU,
              coatAnisotropyStrength: eU,
              coatAnisotropyTexture: LU
            };
            null === qU.coatTexture && null === qU.coatRoughnessTexture && null === qU.coatRoughnessTexture && null === qU.coatAnisotropyTexture && null === qU.coatColorTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[za] = qU
          }
          UU(uU)
        }))
      }
    }
    let ja = !1;

    function Qa() {
      ja || (ja = !0, Qt.RegisterExtension(za, (UU => new Za(UU))))
    }
    Qa();
    let ra = (() => {
      var UU, uU, FU, tU, aU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, yU, cU, zU, JU, SU, ZU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, TU, HU, mU, wU, YU, VU, DU, Uu, uu, Fu, tu, au, gu, pu, nu, Nu, du, Au, ou, Wu, Ku, xu, Lu, eu, bu, qu, Cu;
      let vu, iu, Pu, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Mu, Xu, Ru, fu, lu, Ou, Tu, Hu, mu, wu, Yu, Vu, Du, UF, uF, FF, tF, aF, gF, pF, nF, NF, dF, AF, oF, WF, KF, xF, LF, eF, bF, qF, CF, vF, iF, sF, GF, PF, hF, EF, yF, cF, zF, JF, SF, ZF, jF, QF, rF, IF, kF, BF = su,
        MF = [],
        XF = [],
        RF = [],
        fF = [],
        lF = [],
        OF = [],
        TF = [],
        HF = [],
        mF = [],
        wF = [],
        YF = [],
        VF = [],
        DF = [],
        Ut = [],
        ut = [],
        Ft = [],
        tt = [],
        gt = [],
        pt = [],
        nt = [],
        Nt = [],
        dt = [],
        At = [],
        ot = [],
        Wt = [],
        Kt = [],
        xt = [],
        Lt = [],
        et = [],
        bt = [],
        qt = [],
        Ct = [],
        vt = [],
        it = [],
        st = [],
        Gt = [],
        Pt = [],
        ht = [],
        Et = [],
        yt = [],
        ct = [],
        zt = [],
        Jt = [],
        St = [],
        Zt = [],
        jt = [],
        Qt = [],
        rt = [],
        It = [],
        kt = [],
        Bt = [],
        Mt = [],
        Xt = [],
        Rt = [],
        ft = [],
        lt = [],
        Ot = [],
        Tt = [],
        Ht = [],
        mt = [],
        wt = [],
        Yt = [],
        Vt = [],
        Dt = [],
        Ua = [],
        ua = [],
        Fa = [],
        ta = [],
        aa = [],
        ga = [],
        pa = [],
        na = [],
        Na = [],
        da = [],
        Aa = [],
        oa = [],
        Wa = [],
        Ka = [],
        xa = [],
        La = [],
        ea = [],
        ba = [],
        qa = [],
        Ca = [],
        va = [],
        ia = [],
        sa = [],
        Ga = [],
        Pa = [],
        ha = [],
        Ea = [],
        ya = [],
        ca = [],
        za = [],
        Ja = [],
        Sa = [],
        Za = [],
        ja = [],
        Qa = [],
        ra = [],
        Ia = [],
        ka = [],
        Ba = [],
        Ma = [],
        Xa = [],
        Ra = [],
        fa = [],
        la = [],
        Oa = [],
        Ta = [],
        Ha = [],
        ma = [],
        wa = [],
        Ya = [],
        Va = [],
        Da = [],
        Ug = [],
        ug = [],
        Fg = [],
        tg = [],
        ag = [],
        gg = [],
        pg = [],
        ng = [],
        Ng = [],
        dg = [],
        Ag = [],
        og = [],
        Wg = [],
        Kg = [],
        xg = [],
        Lg = [],
        eg = [];
      return UU = class extends BF {
        get directIntensity() {
          return (0, hU.c)(this, uU, "f")
        }
        set directIntensity(UU) {
          (0, hU.g)(this, uU, UU, "f")
        }
        get emissiveIntensity() {
          return (0, hU.c)(this, FU, "f")
        }
        set emissiveIntensity(UU) {
          (0, hU.g)(this, FU, UU, "f")
        }
        get environmentIntensity() {
          return (0, hU.c)(this, tU, "f")
        }
        set environmentIntensity(UU) {
          (0, hU.g)(this, tU, UU, "f")
        }
        get specularIntensity() {
          return (0, hU.c)(this, aU, "f")
        }
        set specularIntensity(UU) {
          (0, hU.g)(this, aU, UU, "f")
        }
        get disableBumpMap() {
          return (0, hU.c)(this, pU, "f")
        }
        set disableBumpMap(UU) {
          (0, hU.g)(this, pU, UU, "f")
        }
        get albedoTexture() {
          return (0, hU.c)(this, nU, "f")
        }
        set albedoTexture(UU) {
          (0, hU.g)(this, nU, UU, "f")
        }
        get baseWeightTexture() {
          return (0, hU.c)(this, NU, "f")
        }
        set baseWeightTexture(UU) {
          (0, hU.g)(this, NU, UU, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, hU.c)(this, dU, "f")
        }
        set baseDiffuseRoughnessTexture(UU) {
          (0, hU.g)(this, dU, UU, "f")
        }
        get ambientTexture() {
          return (0, hU.c)(this, AU, "f")
        }
        set ambientTexture(UU) {
          (0, hU.g)(this, AU, UU, "f")
        }
        get ambientTextureStrength() {
          return (0, hU.c)(this, oU, "f")
        }
        set ambientTextureStrength(UU) {
          (0, hU.g)(this, oU, UU, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, hU.c)(this, WU, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(UU) {
          (0, hU.g)(this, WU, UU, "f")
        }
        get opacityTexture() {
          return (0, hU.c)(this, KU, "f")
        }
        set opacityTexture(UU) {
          (0, hU.g)(this, KU, UU, "f")
        }
        get reflectionTexture() {
          return (0, hU.c)(this, xU, "f")
        }
        set reflectionTexture(UU) {
          (0, hU.g)(this, xU, UU, "f")
        }
        get emissiveTexture() {
          return (0, hU.c)(this, LU, "f")
        }
        set emissiveTexture(UU) {
          (0, hU.g)(this, LU, UU, "f")
        }
        get reflectivityTexture() {
          return (0, hU.c)(this, eU, "f")
        }
        set reflectivityTexture(UU) {
          (0, hU.g)(this, eU, UU, "f")
        }
        get metallicTexture() {
          return (0, hU.c)(this, bU, "f")
        }
        set metallicTexture(UU) {
          (0, hU.g)(this, bU, UU, "f")
        }
        get metallic() {
          return (0, hU.c)(this, qU, "f")
        }
        set metallic(UU) {
          (0, hU.g)(this, qU, UU, "f")
        }
        get roughness() {
          return (0, hU.c)(this, CU, "f")
        }
        set roughness(UU) {
          (0, hU.g)(this, CU, UU, "f")
        }
        get metallicF0Factor() {
          return (0, hU.c)(this, vU, "f")
        }
        set metallicF0Factor(UU) {
          (0, hU.g)(this, vU, UU, "f")
        }
        get metallicReflectanceColor() {
          return (0, hU.c)(this, iU, "f")
        }
        set metallicReflectanceColor(UU) {
          (0, hU.g)(this, iU, UU, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, hU.c)(this, sU, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(UU) {
          (0, hU.g)(this, sU, UU, "f")
        }
        get metallicReflectanceTexture() {
          return (0, hU.c)(this, GU, "f")
        }
        set metallicReflectanceTexture(UU) {
          (0, hU.g)(this, GU, UU, "f")
        }
        get reflectanceTexture() {
          return (0, hU.c)(this, PU, "f")
        }
        set reflectanceTexture(UU) {
          (0, hU.g)(this, PU, UU, "f")
        }
        get microSurfaceTexture() {
          return (0, hU.c)(this, yU, "f")
        }
        set microSurfaceTexture(UU) {
          (0, hU.g)(this, yU, UU, "f")
        }
        get bumpTexture() {
          return (0, hU.c)(this, cU, "f")
        }
        set bumpTexture(UU) {
          (0, hU.g)(this, cU, UU, "f")
        }
        get lightmapTexture() {
          return (0, hU.c)(this, zU, "f")
        }
        set lightmapTexture(UU) {
          (0, hU.g)(this, zU, UU, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(UU) {
          this.subSurface.refractionTexture = UU, UU ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, hU.c)(this, JU, "f")
        }
        set ambientColor(UU) {
          (0, hU.g)(this, JU, UU, "f")
        }
        get albedoColor() {
          return (0, hU.c)(this, SU, "f")
        }
        set albedoColor(UU) {
          (0, hU.g)(this, SU, UU, "f")
        }
        get baseWeight() {
          return (0, hU.c)(this, ZU, "f")
        }
        set baseWeight(UU) {
          (0, hU.g)(this, ZU, UU, "f")
        }
        get baseDiffuseRoughness() {
          return (0, hU.c)(this, QU, "f")
        }
        set baseDiffuseRoughness(UU) {
          (0, hU.g)(this, QU, UU, "f")
        }
        get reflectivityColor() {
          return (0, hU.c)(this, rU, "f")
        }
        set reflectivityColor(UU) {
          (0, hU.g)(this, rU, UU, "f")
        }
        get reflectionColor() {
          return (0, hU.c)(this, IU, "f")
        }
        set reflectionColor(UU) {
          (0, hU.g)(this, IU, UU, "f")
        }
        get emissiveColor() {
          return (0, hU.c)(this, kU, "f")
        }
        set emissiveColor(UU) {
          (0, hU.g)(this, kU, UU, "f")
        }
        get microSurface() {
          return (0, hU.c)(this, BU, "f")
        }
        set microSurface(UU) {
          (0, hU.g)(this, BU, UU, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(UU) {
          this.subSurface.indexOfRefraction = UU
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(UU) {
          this.subSurface.invertRefractionY = UU
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(UU) {
          this.subSurface.linkRefractionWithTransparency = UU, UU && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, hU.c)(this, MU, "f")
        }
        set useLightmapAsShadowmap(UU) {
          (0, hU.g)(this, MU, UU, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, hU.c)(this, XU, "f")
        }
        set useAlphaFromAlbedoTexture(UU) {
          (0, hU.g)(this, XU, UU, "f")
        }
        get forceAlphaTest() {
          return (0, hU.c)(this, RU, "f")
        }
        set forceAlphaTest(UU) {
          (0, hU.g)(this, RU, UU, "f")
        }
        get alphaCutOff() {
          return (0, hU.c)(this, fU, "f")
        }
        set alphaCutOff(UU) {
          (0, hU.g)(this, fU, UU, "f")
        }
        get useSpecularOverAlpha() {
          return (0, hU.c)(this, lU, "f")
        }
        set useSpecularOverAlpha(UU) {
          (0, hU.g)(this, lU, UU, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, hU.c)(this, TU, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(UU) {
          (0, hU.g)(this, TU, UU, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, hU.c)(this, HU, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(UU) {
          (0, hU.g)(this, HU, UU, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, hU.c)(this, mU, "f")
        }
        set useRoughnessFromMetallicTextureGreen(UU) {
          (0, hU.g)(this, mU, UU, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, hU.c)(this, wU, "f")
        }
        set useMetallnessFromMetallicTextureBlue(UU) {
          (0, hU.g)(this, wU, UU, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, hU.c)(this, YU, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(UU) {
          (0, hU.g)(this, YU, UU, "f")
        }
        get useAmbientInGrayScale() {
          return (0, hU.c)(this, VU, "f")
        }
        set useAmbientInGrayScale(UU) {
          (0, hU.g)(this, VU, UU, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, hU.c)(this, DU, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(UU) {
          (0, hU.g)(this, DU, UU, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === su.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(UU) {
          UU !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = UU ? su.LIGHTFALLOFF_PHYSICAL : su.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === su.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(UU) {
          UU !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = UU ? su.LIGHTFALLOFF_GLTF : su.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, hU.c)(this, Uu, "f")
        }
        set useRadianceOverAlpha(UU) {
          (0, hU.g)(this, Uu, UU, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, hU.c)(this, uu, "f")
        }
        set useObjectSpaceNormalMap(UU) {
          (0, hU.g)(this, uu, UU, "f")
        }
        get useParallax() {
          return (0, hU.c)(this, Fu, "f")
        }
        set useParallax(UU) {
          (0, hU.g)(this, Fu, UU, "f")
        }
        get useParallaxOcclusion() {
          return (0, hU.c)(this, tu, "f")
        }
        set useParallaxOcclusion(UU) {
          (0, hU.g)(this, tu, UU, "f")
        }
        get parallaxScaleBias() {
          return (0, hU.c)(this, au, "f")
        }
        set parallaxScaleBias(UU) {
          (0, hU.g)(this, au, UU, "f")
        }
        get disableLighting() {
          return (0, hU.c)(this, gu, "f")
        }
        set disableLighting(UU) {
          (0, hU.g)(this, gu, UU, "f")
        }
        get forceIrradianceInFragment() {
          return (0, hU.c)(this, pu, "f")
        }
        set forceIrradianceInFragment(UU) {
          (0, hU.g)(this, pu, UU, "f")
        }
        get maxSimultaneousLights() {
          return (0, hU.c)(this, nu, "f")
        }
        set maxSimultaneousLights(UU) {
          (0, hU.g)(this, nu, UU, "f")
        }
        get invertNormalMapX() {
          return (0, hU.c)(this, Nu, "f")
        }
        set invertNormalMapX(UU) {
          (0, hU.g)(this, Nu, UU, "f")
        }
        get invertNormalMapY() {
          return (0, hU.c)(this, du, "f")
        }
        set invertNormalMapY(UU) {
          (0, hU.g)(this, du, UU, "f")
        }
        get twoSidedLighting() {
          return (0, hU.c)(this, Au, "f")
        }
        set twoSidedLighting(UU) {
          (0, hU.g)(this, Au, UU, "f")
        }
        get useAlphaFresnel() {
          return (0, hU.c)(this, ou, "f")
        }
        set useAlphaFresnel(UU) {
          (0, hU.g)(this, ou, UU, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, hU.c)(this, Wu, "f")
        }
        set useLinearAlphaFresnel(UU) {
          (0, hU.g)(this, Wu, UU, "f")
        }
        get environmentBRDFTexture() {
          return (0, hU.c)(this, Ku, "f")
        }
        set environmentBRDFTexture(UU) {
          (0, hU.g)(this, Ku, UU, "f")
        }
        get forceNormalForward() {
          return (0, hU.c)(this, xu, "f")
        }
        set forceNormalForward(UU) {
          (0, hU.g)(this, xu, UU, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, hU.c)(this, Lu, "f")
        }
        set enableSpecularAntiAliasing(UU) {
          (0, hU.g)(this, Lu, UU, "f")
        }
        get useHorizonOcclusion() {
          return (0, hU.c)(this, eu, "f")
        }
        set useHorizonOcclusion(UU) {
          (0, hU.g)(this, eu, UU, "f")
        }
        get useRadianceOcclusion() {
          return (0, hU.c)(this, bu, "f")
        }
        set useRadianceOcclusion(UU) {
          (0, hU.g)(this, bu, UU, "f")
        }
        get unlit() {
          return (0, hU.c)(this, qu, "f")
        }
        set unlit(UU) {
          (0, hU.g)(this, qu, UU, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, hU.c)(this, Cu, "f")
        }
        set applyDecalMapAfterDetailMap(UU) {
          (0, hU.g)(this, Cu, UU, "f")
        }
        constructor(gU, EU) {
          super(gU, EU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), uU.set(this, ((0, hU.l)(this, MF), (0, hU.l)(this, XF, 1))), FU.set(this, ((0, hU.l)(this, RF), (0, hU.l)(this, fF, 1))), tU.set(this, ((0, hU.l)(this, lF), (0, hU.l)(this, OF, 1))), aU.set(this, ((0, hU.l)(this, TF), (0, hU.l)(this, HF, 1))), pU.set(this, ((0, hU.l)(this, mF), (0, hU.l)(this, wF, !1))), nU.set(this, ((0, hU.l)(this, YF), (0, hU.l)(this, VF, void 0))), NU.set(this, ((0, hU.l)(this, DF), (0, hU.l)(this, Ut, void 0))), dU.set(this, ((0, hU.l)(this, ut), (0, hU.l)(this, Ft, void 0))), AU.set(this, ((0, hU.l)(this, tt), (0, hU.l)(this, gt, void 0))), oU.set(this, ((0, hU.l)(this, pt), (0, hU.l)(this, nt, 1))), WU.set(this, ((0, hU.l)(this, Nt), (0, hU.l)(this, dt, UU.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), KU.set(this, ((0, hU.l)(this, At), (0, hU.l)(this, ot, void 0))), xU.set(this, ((0, hU.l)(this, Wt), (0, hU.l)(this, Kt, void 0))), LU.set(this, ((0, hU.l)(this, xt), (0, hU.l)(this, Lt, void 0))), eU.set(this, ((0, hU.l)(this, et), (0, hU.l)(this, bt, void 0))), bU.set(this, ((0, hU.l)(this, qt), (0, hU.l)(this, Ct, void 0))), qU.set(this, ((0, hU.l)(this, vt), (0, hU.l)(this, it, void 0))), CU.set(this, ((0, hU.l)(this, st), (0, hU.l)(this, Gt, void 0))), vU.set(this, ((0, hU.l)(this, Pt), (0, hU.l)(this, ht, 1))), iU.set(this, ((0, hU.l)(this, Et), (0, hU.l)(this, yt, OU.c.White()))), sU.set(this, ((0, hU.l)(this, ct), (0, hU.l)(this, zt, !1))), GU.set(this, ((0, hU.l)(this, Jt), (0, hU.l)(this, St, void 0))), PU.set(this, ((0, hU.l)(this, Zt), (0, hU.l)(this, jt, void 0))), yU.set(this, ((0, hU.l)(this, Qt), (0, hU.l)(this, rt, void 0))), cU.set(this, ((0, hU.l)(this, It), (0, hU.l)(this, kt, void 0))), zU.set(this, ((0, hU.l)(this, Bt), (0, hU.l)(this, Mt, void 0))), JU.set(this, ((0, hU.l)(this, Xt), (0, hU.l)(this, Rt, new OU.c(0, 0, 0)))), SU.set(this, ((0, hU.l)(this, ft), (0, hU.l)(this, lt, new OU.c(1, 1, 1)))), ZU.set(this, ((0, hU.l)(this, Ot), (0, hU.l)(this, Tt, 1))), QU.set(this, ((0, hU.l)(this, Ht), (0, hU.l)(this, mt, void 0))), rU.set(this, ((0, hU.l)(this, wt), (0, hU.l)(this, Yt, new OU.c(1, 1, 1)))), IU.set(this, ((0, hU.l)(this, Vt), (0, hU.l)(this, Dt, new OU.c(1, 1, 1)))), kU.set(this, ((0, hU.l)(this, Ua), (0, hU.l)(this, ua, new OU.c(0, 0, 0)))), BU.set(this, ((0, hU.l)(this, Fa), (0, hU.l)(this, ta, 1))), MU.set(this, ((0, hU.l)(this, aa), (0, hU.l)(this, ga, !1))), XU.set(this, ((0, hU.l)(this, pa), (0, hU.l)(this, na, !1))), RU.set(this, ((0, hU.l)(this, Na), (0, hU.l)(this, da, !1))), fU.set(this, ((0, hU.l)(this, Aa), (0, hU.l)(this, oa, .4))), lU.set(this, ((0, hU.l)(this, Wa), (0, hU.l)(this, Ka, !0))), TU.set(this, ((0, hU.l)(this, xa), (0, hU.l)(this, La, !1))), HU.set(this, ((0, hU.l)(this, ea), (0, hU.l)(this, ba, !0))), mU.set(this, ((0, hU.l)(this, qa), (0, hU.l)(this, Ca, !1))), wU.set(this, ((0, hU.l)(this, va), (0, hU.l)(this, ia, !1))), YU.set(this, ((0, hU.l)(this, sa), (0, hU.l)(this, Ga, !1))), VU.set(this, ((0, hU.l)(this, Pa), (0, hU.l)(this, ha, !1))), DU.set(this, ((0, hU.l)(this, Ea), (0, hU.l)(this, ya, !1))), Uu.set(this, ((0, hU.l)(this, ca), (0, hU.l)(this, za, !0))), uu.set(this, ((0, hU.l)(this, Ja), (0, hU.l)(this, Sa, !1))), Fu.set(this, ((0, hU.l)(this, Za), (0, hU.l)(this, ja, !1))), tu.set(this, ((0, hU.l)(this, Qa), (0, hU.l)(this, ra, !1))), au.set(this, ((0, hU.l)(this, Ia), (0, hU.l)(this, ka, .05))), gu.set(this, ((0, hU.l)(this, Ba), (0, hU.l)(this, Ma, !1))), pu.set(this, ((0, hU.l)(this, Xa), (0, hU.l)(this, Ra, !1))), nu.set(this, ((0, hU.l)(this, fa), (0, hU.l)(this, la, 4))), Nu.set(this, ((0, hU.l)(this, Oa), (0, hU.l)(this, Ta, !1))), du.set(this, ((0, hU.l)(this, Ha), (0, hU.l)(this, ma, !1))), Au.set(this, ((0, hU.l)(this, wa), (0, hU.l)(this, Ya, !1))), ou.set(this, ((0, hU.l)(this, Va), (0, hU.l)(this, Da, !1))), Wu.set(this, ((0, hU.l)(this, Ug), (0, hU.l)(this, ug, !1))), Ku.set(this, ((0, hU.l)(this, Fg), (0, hU.l)(this, tg, null))), xu.set(this, ((0, hU.l)(this, ag), (0, hU.l)(this, gg, !1))), Lu.set(this, ((0, hU.l)(this, pg), (0, hU.l)(this, ng, !1))), eu.set(this, ((0, hU.l)(this, Ng), (0, hU.l)(this, dg, !0))), bu.set(this, ((0, hU.l)(this, Ag), (0, hU.l)(this, og, !0))), qu.set(this, ((0, hU.l)(this, Wg), (0, hU.l)(this, Kg, !1))), Cu.set(this, ((0, hU.l)(this, xg), (0, hU.l)(this, Lg, !1))), (0, hU.l)(this, eg), this._environmentBRDFTexture = jU(this.vY())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(uU) {
          let FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aU = Gu.b.Clone((() => new UU(uU, this.vY())), this, {
            cloneTexturesOnlyOnce: FU
          });
          return aU.id = uU, aU.name = uU, this.stencil.copyTo(aU.stencil), this._clonePlugins(aU, tU), aU
        }
        serialize() {
          const UU = super.serialize();
          return UU.customType = "BABYLON.PBRMaterial", UU
        }
        static Parse(uU, FU, tU) {
          const aU = Gu.b.Parse((() => new UU(uU.name, FU)), uU, FU, tU);
          return uU.stencil && aU.stencil.parse(uU.stencil, FU, tU), gU.c._ParsePlugins(uU, aU, FU, tU), uU.clearCoat && aU.clearCoat.parse(uU.clearCoat, FU, tU), uU.anisotropy && aU.anisotropy.parse(uU.anisotropy, FU, tU), uU.brdf && aU.brdf.parse(uU.brdf, FU, tU), uU.sheen && aU.sheen.parse(uU.sheen, FU, tU), uU.subSurface && aU.subSurface.parse(uU.subSurface, FU, tU), uU.iridescence && aU.iridescence.parse(uU.iridescence, FU, tU), aU
        }
      }, uU = new WeakMap, FU = new WeakMap, tU = new WeakMap, aU = new WeakMap, pU = new WeakMap, nU = new WeakMap, NU = new WeakMap, dU = new WeakMap, AU = new WeakMap, oU = new WeakMap, WU = new WeakMap, KU = new WeakMap, xU = new WeakMap, LU = new WeakMap, eU = new WeakMap, bU = new WeakMap, qU = new WeakMap, CU = new WeakMap, vU = new WeakMap, iU = new WeakMap, sU = new WeakMap, GU = new WeakMap, PU = new WeakMap, yU = new WeakMap, cU = new WeakMap, zU = new WeakMap, JU = new WeakMap, SU = new WeakMap, ZU = new WeakMap, QU = new WeakMap, rU = new WeakMap, IU = new WeakMap, kU = new WeakMap, BU = new WeakMap, MU = new WeakMap, XU = new WeakMap, RU = new WeakMap, fU = new WeakMap, lU = new WeakMap, TU = new WeakMap, HU = new WeakMap, mU = new WeakMap, wU = new WeakMap, YU = new WeakMap, VU = new WeakMap, DU = new WeakMap, Uu = new WeakMap, uu = new WeakMap, Fu = new WeakMap, tu = new WeakMap, au = new WeakMap, gu = new WeakMap, pu = new WeakMap, nu = new WeakMap, Nu = new WeakMap, du = new WeakMap, Au = new WeakMap, ou = new WeakMap, Wu = new WeakMap, Ku = new WeakMap, xu = new WeakMap, Lu = new WeakMap, eu = new WeakMap, bu = new WeakMap, qu = new WeakMap, Cu = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(BF[Symbol.metadata] ?? null) : void 0;
        vu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], iu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Pu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], hu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Eu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], yu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], cu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], zu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ju = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Su = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Zu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ju = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Qu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ru = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Iu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ku = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Bu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Mu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Xu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ru = [(0, EU.m)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], fu = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], lu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Ou = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Tu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Hu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], mu = [(0, EU.D)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty", null)], wu = [(0, EU.m)("ambient"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Yu = [(0, EU.m)("albedo"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Vu = [(0, EU.K)("baseWeight"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], Du = [(0, EU.K)("baseDiffuseRoughness"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], UF = [(0, EU.m)("reflectivity"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], uF = [(0, EU.m)("reflection"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], FF = [(0, EU.m)("emissive"), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], tF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], aF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], gF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], pF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], nF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], NF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], dF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], AF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], oF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], WF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], KF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], xF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], LF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], eF = [(0, EU.K)()], bF = [(0, EU.K)()], qF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], CF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], vF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], iF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], sF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], GF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsLightsDirty")], PF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], hF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsLightsDirty")], EF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], yF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], cF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], zF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], JF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], SF = [(0, EU.e)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], jF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], QF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], rF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsTexturesDirty")], IF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], kF = [(0, EU.K)(), (0, EU.e)("_markAllSubMeshesAsMiscDirty")], (0, hU.j)(UU, null, vu, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "directIntensity" in UU,
            get: UU => UU.directIntensity,
            set: (UU, uU) => {
              UU.directIntensity = uU
            }
          },
          metadata: uU
        }, XF, RF), (0, hU.j)(UU, null, iu, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "emissiveIntensity" in UU,
            get: UU => UU.emissiveIntensity,
            set: (UU, uU) => {
              UU.emissiveIntensity = uU
            }
          },
          metadata: uU
        }, fF, lF), (0, hU.j)(UU, null, Pu, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "environmentIntensity" in UU,
            get: UU => UU.environmentIntensity,
            set: (UU, uU) => {
              UU.environmentIntensity = uU
            }
          },
          metadata: uU
        }, OF, TF), (0, hU.j)(UU, null, hu, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "specularIntensity" in UU,
            get: UU => UU.specularIntensity,
            set: (UU, uU) => {
              UU.specularIntensity = uU
            }
          },
          metadata: uU
        }, HF, mF), (0, hU.j)(UU, null, Eu, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: UU => "disableBumpMap" in UU,
            get: UU => UU.disableBumpMap,
            set: (UU, uU) => {
              UU.disableBumpMap = uU
            }
          },
          metadata: uU
        }, wF, YF), (0, hU.j)(UU, null, yu, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "albedoTexture" in UU,
            get: UU => UU.albedoTexture,
            set: (UU, uU) => {
              UU.albedoTexture = uU
            }
          },
          metadata: uU
        }, VF, DF), (0, hU.j)(UU, null, cu, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "baseWeightTexture" in UU,
            get: UU => UU.baseWeightTexture,
            set: (UU, uU) => {
              UU.baseWeightTexture = uU
            }
          },
          metadata: uU
        }, Ut, ut), (0, hU.j)(UU, null, zu, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "baseDiffuseRoughnessTexture" in UU,
            get: UU => UU.baseDiffuseRoughnessTexture,
            set: (UU, uU) => {
              UU.baseDiffuseRoughnessTexture = uU
            }
          },
          metadata: uU
        }, Ft, tt), (0, hU.j)(UU, null, Ju, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "ambientTexture" in UU,
            get: UU => UU.ambientTexture,
            set: (UU, uU) => {
              UU.ambientTexture = uU
            }
          },
          metadata: uU
        }, gt, pt), (0, hU.j)(UU, null, Su, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: UU => "ambientTextureStrength" in UU,
            get: UU => UU.ambientTextureStrength,
            set: (UU, uU) => {
              UU.ambientTextureStrength = uU
            }
          },
          metadata: uU
        }, nt, Nt), (0, hU.j)(UU, null, Zu, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: UU => "ambientTextureImpactOnAnalyticalLights" in UU,
            get: UU => UU.ambientTextureImpactOnAnalyticalLights,
            set: (UU, uU) => {
              UU.ambientTextureImpactOnAnalyticalLights = uU
            }
          },
          metadata: uU
        }, dt, At), (0, hU.j)(UU, null, ju, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "opacityTexture" in UU,
            get: UU => UU.opacityTexture,
            set: (UU, uU) => {
              UU.opacityTexture = uU
            }
          },
          metadata: uU
        }, ot, Wt), (0, hU.j)(UU, null, Qu, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "reflectionTexture" in UU,
            get: UU => UU.reflectionTexture,
            set: (UU, uU) => {
              UU.reflectionTexture = uU
            }
          },
          metadata: uU
        }, Kt, xt), (0, hU.j)(UU, null, ru, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "emissiveTexture" in UU,
            get: UU => UU.emissiveTexture,
            set: (UU, uU) => {
              UU.emissiveTexture = uU
            }
          },
          metadata: uU
        }, Lt, et), (0, hU.j)(UU, null, Iu, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "reflectivityTexture" in UU,
            get: UU => UU.reflectivityTexture,
            set: (UU, uU) => {
              UU.reflectivityTexture = uU
            }
          },
          metadata: uU
        }, bt, qt), (0, hU.j)(UU, null, ku, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "metallicTexture" in UU,
            get: UU => UU.metallicTexture,
            set: (UU, uU) => {
              UU.metallicTexture = uU
            }
          },
          metadata: uU
        }, Ct, vt), (0, hU.j)(UU, null, Bu, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: UU => "metallic" in UU,
            get: UU => UU.metallic,
            set: (UU, uU) => {
              UU.metallic = uU
            }
          },
          metadata: uU
        }, it, st), (0, hU.j)(UU, null, Mu, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "roughness" in UU,
            get: UU => UU.roughness,
            set: (UU, uU) => {
              UU.roughness = uU
            }
          },
          metadata: uU
        }, Gt, Pt), (0, hU.j)(UU, null, Xu, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: UU => "metallicF0Factor" in UU,
            get: UU => UU.metallicF0Factor,
            set: (UU, uU) => {
              UU.metallicF0Factor = uU
            }
          },
          metadata: uU
        }, ht, Et), (0, hU.j)(UU, null, Ru, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "metallicReflectanceColor" in UU,
            get: UU => UU.metallicReflectanceColor,
            set: (UU, uU) => {
              UU.metallicReflectanceColor = uU
            }
          },
          metadata: uU
        }, yt, ct), (0, hU.j)(UU, null, fu, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "useOnlyMetallicFromMetallicReflectanceTexture" in UU,
            get: UU => UU.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (UU, uU) => {
              UU.useOnlyMetallicFromMetallicReflectanceTexture = uU
            }
          },
          metadata: uU
        }, zt, Jt), (0, hU.j)(UU, null, lu, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "metallicReflectanceTexture" in UU,
            get: UU => UU.metallicReflectanceTexture,
            set: (UU, uU) => {
              UU.metallicReflectanceTexture = uU
            }
          },
          metadata: uU
        }, St, Zt), (0, hU.j)(UU, null, Ou, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "reflectanceTexture" in UU,
            get: UU => UU.reflectanceTexture,
            set: (UU, uU) => {
              UU.reflectanceTexture = uU
            }
          },
          metadata: uU
        }, jt, Qt), (0, hU.j)(UU, null, Tu, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "microSurfaceTexture" in UU,
            get: UU => UU.microSurfaceTexture,
            set: (UU, uU) => {
              UU.microSurfaceTexture = uU
            }
          },
          metadata: uU
        }, rt, It), (0, hU.j)(UU, null, Hu, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "bumpTexture" in UU,
            get: UU => UU.bumpTexture,
            set: (UU, uU) => {
              UU.bumpTexture = uU
            }
          },
          metadata: uU
        }, kt, Bt), (0, hU.j)(UU, null, mu, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "lightmapTexture" in UU,
            get: UU => UU.lightmapTexture,
            set: (UU, uU) => {
              UU.lightmapTexture = uU
            }
          },
          metadata: uU
        }, Mt, Xt), (0, hU.j)(UU, null, wu, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "ambientColor" in UU,
            get: UU => UU.ambientColor,
            set: (UU, uU) => {
              UU.ambientColor = uU
            }
          },
          metadata: uU
        }, Rt, ft), (0, hU.j)(UU, null, Yu, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "albedoColor" in UU,
            get: UU => UU.albedoColor,
            set: (UU, uU) => {
              UU.albedoColor = uU
            }
          },
          metadata: uU
        }, lt, Ot), (0, hU.j)(UU, null, Vu, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: UU => "baseWeight" in UU,
            get: UU => UU.baseWeight,
            set: (UU, uU) => {
              UU.baseWeight = uU
            }
          },
          metadata: uU
        }, Tt, Ht), (0, hU.j)(UU, null, Du, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: UU => "baseDiffuseRoughness" in UU,
            get: UU => UU.baseDiffuseRoughness,
            set: (UU, uU) => {
              UU.baseDiffuseRoughness = uU
            }
          },
          metadata: uU
        }, mt, wt), (0, hU.j)(UU, null, UF, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "reflectivityColor" in UU,
            get: UU => UU.reflectivityColor,
            set: (UU, uU) => {
              UU.reflectivityColor = uU
            }
          },
          metadata: uU
        }, Yt, Vt), (0, hU.j)(UU, null, uF, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "reflectionColor" in UU,
            get: UU => UU.reflectionColor,
            set: (UU, uU) => {
              UU.reflectionColor = uU
            }
          },
          metadata: uU
        }, Dt, Ua), (0, hU.j)(UU, null, FF, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: UU => "emissiveColor" in UU,
            get: UU => UU.emissiveColor,
            set: (UU, uU) => {
              UU.emissiveColor = uU
            }
          },
          metadata: uU
        }, ua, Fa), (0, hU.j)(UU, null, tF, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: UU => "microSurface" in UU,
            get: UU => UU.microSurface,
            set: (UU, uU) => {
              UU.microSurface = uU
            }
          },
          metadata: uU
        }, ta, aa), (0, hU.j)(UU, null, aF, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: UU => "useLightmapAsShadowmap" in UU,
            get: UU => UU.useLightmapAsShadowmap,
            set: (UU, uU) => {
              UU.useLightmapAsShadowmap = uU
            }
          },
          metadata: uU
        }, ga, pa), (0, hU.j)(UU, null, gF, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAlphaFromAlbedoTexture" in UU,
            get: UU => UU.useAlphaFromAlbedoTexture,
            set: (UU, uU) => {
              UU.useAlphaFromAlbedoTexture = uU
            }
          },
          metadata: uU
        }, na, Na), (0, hU.j)(UU, null, pF, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: UU => "forceAlphaTest" in UU,
            get: UU => UU.forceAlphaTest,
            set: (UU, uU) => {
              UU.forceAlphaTest = uU
            }
          },
          metadata: uU
        }, da, Aa), (0, hU.j)(UU, null, nF, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: UU => "alphaCutOff" in UU,
            get: UU => UU.alphaCutOff,
            set: (UU, uU) => {
              UU.alphaCutOff = uU
            }
          },
          metadata: uU
        }, oa, Wa), (0, hU.j)(UU, null, NF, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSpecularOverAlpha" in UU,
            get: UU => UU.useSpecularOverAlpha,
            set: (UU, uU) => {
              UU.useSpecularOverAlpha = uU
            }
          },
          metadata: uU
        }, Ka, xa), (0, hU.j)(UU, null, dF, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "useMicroSurfaceFromReflectivityMapAlpha" in UU,
            get: UU => UU.useMicroSurfaceFromReflectivityMapAlpha,
            set: (UU, uU) => {
              UU.useMicroSurfaceFromReflectivityMapAlpha = uU
            }
          },
          metadata: uU
        }, La, ea), (0, hU.j)(UU, null, AF, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRoughnessFromMetallicTextureAlpha" in UU,
            get: UU => UU.useRoughnessFromMetallicTextureAlpha,
            set: (UU, uU) => {
              UU.useRoughnessFromMetallicTextureAlpha = uU
            }
          },
          metadata: uU
        }, ba, qa), (0, hU.j)(UU, null, oF, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRoughnessFromMetallicTextureGreen" in UU,
            get: UU => UU.useRoughnessFromMetallicTextureGreen,
            set: (UU, uU) => {
              UU.useRoughnessFromMetallicTextureGreen = uU
            }
          },
          metadata: uU
        }, Ca, va), (0, hU.j)(UU, null, WF, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: UU => "useMetallnessFromMetallicTextureBlue" in UU,
            get: UU => UU.useMetallnessFromMetallicTextureBlue,
            set: (UU, uU) => {
              UU.useMetallnessFromMetallicTextureBlue = uU
            }
          },
          metadata: uU
        }, ia, sa), (0, hU.j)(UU, null, KF, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAmbientOcclusionFromMetallicTextureRed" in UU,
            get: UU => UU.useAmbientOcclusionFromMetallicTextureRed,
            set: (UU, uU) => {
              UU.useAmbientOcclusionFromMetallicTextureRed = uU
            }
          },
          metadata: uU
        }, Ga, Pa), (0, hU.j)(UU, null, xF, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAmbientInGrayScale" in UU,
            get: UU => UU.useAmbientInGrayScale,
            set: (UU, uU) => {
              UU.useAmbientInGrayScale = uU
            }
          },
          metadata: uU
        }, ha, Ea), (0, hU.j)(UU, null, LF, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAutoMicroSurfaceFromReflectivityMap" in UU,
            get: UU => UU.useAutoMicroSurfaceFromReflectivityMap,
            set: (UU, uU) => {
              UU.useAutoMicroSurfaceFromReflectivityMap = uU
            }
          },
          metadata: uU
        }, ya, ca), (0, hU.j)(UU, null, eF, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: UU => "usePhysicalLightFalloff" in UU,
            get: UU => UU.usePhysicalLightFalloff
          },
          metadata: uU
        }, null, MF), (0, hU.j)(UU, null, bF, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: UU => "useGLTFLightFalloff" in UU,
            get: UU => UU.useGLTFLightFalloff
          },
          metadata: uU
        }, null, MF), (0, hU.j)(UU, null, qF, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRadianceOverAlpha" in UU,
            get: UU => UU.useRadianceOverAlpha,
            set: (UU, uU) => {
              UU.useRadianceOverAlpha = uU
            }
          },
          metadata: uU
        }, za, Ja), (0, hU.j)(UU, null, CF, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: UU => "useObjectSpaceNormalMap" in UU,
            get: UU => UU.useObjectSpaceNormalMap,
            set: (UU, uU) => {
              UU.useObjectSpaceNormalMap = uU
            }
          },
          metadata: uU
        }, Sa, Za), (0, hU.j)(UU, null, vF, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: UU => "useParallax" in UU,
            get: UU => UU.useParallax,
            set: (UU, uU) => {
              UU.useParallax = uU
            }
          },
          metadata: uU
        }, ja, Qa), (0, hU.j)(UU, null, iF, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: UU => "useParallaxOcclusion" in UU,
            get: UU => UU.useParallaxOcclusion,
            set: (UU, uU) => {
              UU.useParallaxOcclusion = uU
            }
          },
          metadata: uU
        }, ra, Ia), (0, hU.j)(UU, null, sF, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: UU => "parallaxScaleBias" in UU,
            get: UU => UU.parallaxScaleBias,
            set: (UU, uU) => {
              UU.parallaxScaleBias = uU
            }
          },
          metadata: uU
        }, ka, Ba), (0, hU.j)(UU, null, GF, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: UU => "disableLighting" in UU,
            get: UU => UU.disableLighting,
            set: (UU, uU) => {
              UU.disableLighting = uU
            }
          },
          metadata: uU
        }, Ma, Xa), (0, hU.j)(UU, null, PF, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: UU => "forceIrradianceInFragment" in UU,
            get: UU => UU.forceIrradianceInFragment,
            set: (UU, uU) => {
              UU.forceIrradianceInFragment = uU
            }
          },
          metadata: uU
        }, Ra, fa), (0, hU.j)(UU, null, hF, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: UU => "maxSimultaneousLights" in UU,
            get: UU => UU.maxSimultaneousLights,
            set: (UU, uU) => {
              UU.maxSimultaneousLights = uU
            }
          },
          metadata: uU
        }, la, Oa), (0, hU.j)(UU, null, EF, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: UU => "invertNormalMapX" in UU,
            get: UU => UU.invertNormalMapX,
            set: (UU, uU) => {
              UU.invertNormalMapX = uU
            }
          },
          metadata: uU
        }, Ta, Ha), (0, hU.j)(UU, null, yF, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: UU => "invertNormalMapY" in UU,
            get: UU => UU.invertNormalMapY,
            set: (UU, uU) => {
              UU.invertNormalMapY = uU
            }
          },
          metadata: uU
        }, ma, wa), (0, hU.j)(UU, null, cF, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: UU => "twoSidedLighting" in UU,
            get: UU => UU.twoSidedLighting,
            set: (UU, uU) => {
              UU.twoSidedLighting = uU
            }
          },
          metadata: uU
        }, Ya, Va), (0, hU.j)(UU, null, zF, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAlphaFresnel" in UU,
            get: UU => UU.useAlphaFresnel,
            set: (UU, uU) => {
              UU.useAlphaFresnel = uU
            }
          },
          metadata: uU
        }, Da, Ug), (0, hU.j)(UU, null, JF, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: UU => "useLinearAlphaFresnel" in UU,
            get: UU => UU.useLinearAlphaFresnel,
            set: (UU, uU) => {
              UU.useLinearAlphaFresnel = uU
            }
          },
          metadata: uU
        }, ug, Fg), (0, hU.j)(UU, null, SF, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "environmentBRDFTexture" in UU,
            get: UU => UU.environmentBRDFTexture,
            set: (UU, uU) => {
              UU.environmentBRDFTexture = uU
            }
          },
          metadata: uU
        }, tg, ag), (0, hU.j)(UU, null, ZF, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: UU => "forceNormalForward" in UU,
            get: UU => UU.forceNormalForward,
            set: (UU, uU) => {
              UU.forceNormalForward = uU
            }
          },
          metadata: uU
        }, gg, pg), (0, hU.j)(UU, null, jF, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: UU => "enableSpecularAntiAliasing" in UU,
            get: UU => UU.enableSpecularAntiAliasing,
            set: (UU, uU) => {
              UU.enableSpecularAntiAliasing = uU
            }
          },
          metadata: uU
        }, ng, Ng), (0, hU.j)(UU, null, QF, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: UU => "useHorizonOcclusion" in UU,
            get: UU => UU.useHorizonOcclusion,
            set: (UU, uU) => {
              UU.useHorizonOcclusion = uU
            }
          },
          metadata: uU
        }, dg, Ag), (0, hU.j)(UU, null, rF, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: UU => "useRadianceOcclusion" in UU,
            get: UU => UU.useRadianceOcclusion,
            set: (UU, uU) => {
              UU.useRadianceOcclusion = uU
            }
          },
          metadata: uU
        }, og, Wg), (0, hU.j)(UU, null, IF, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: UU => "unlit" in UU,
            get: UU => UU.unlit,
            set: (UU, uU) => {
              UU.unlit = uU
            }
          },
          metadata: uU
        }, Kg, xg), (0, hU.j)(UU, null, kF, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: UU => "applyDecalMapAfterDetailMap" in UU,
            get: UU => UU.applyDecalMapAfterDetailMap,
            set: (UU, uU) => {
              UU.applyDecalMapAfterDetailMap = uU
            }
          },
          metadata: uU
        }, Lg, eg), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU.PBRMATERIAL_OPAQUE = su.PBRMATERIAL_OPAQUE, UU.PBRMATERIAL_ALPHATEST = su.PBRMATERIAL_ALPHATEST, UU.PBRMATERIAL_ALPHABLEND = su.PBRMATERIAL_ALPHABLEND, UU.PBRMATERIAL_ALPHATESTANDBLEND = su.PBRMATERIAL_ALPHATESTANDBLEND, UU.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = su.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, UU
    })();
    const Ia = "KHR_materials_diffuse_transmission";

    function ka(UU, uU) {
      const FU = uU.subSurface;
      let tU = null;
      return FU.translucencyIntensityTexture ? tU = FU.translucencyIntensityTexture : FU.thicknessTexture && FU.useMaskFromThicknessTexture && (tU = FU.thicknessTexture), tU && !FU.useGltfStyleTextures ? (yU.c.Warn(`${UU}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${uU.name}`, 1), null) : tU
    }
    class Ba {
      constructor(UU) {
        this.name = Ia, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof ra && this._isExtensionEnabled(FU)) {
          const uU = ka(UU, FU);
          return uU && tU.push(uU), FU.subSurface.translucencyColorTexture && tU.push(FU.subSurface.translucencyColorTexture), tU
        }
        return tU
      }
      _isExtensionEnabled(UU) {
        if (UU.unlit) return !1;
        const uU = UU.subSurface;
        return !!uU.isTranslucencyEnabled && (!UU.unlit && !uU.useAlbedoToTintTranslucency && uU.useGltfStyleTextures && 1 === uU.volumeIndexOfRefraction && 0 === uU.minimumThickness && 0 === uU.maximumThickness)
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((tU => {
          if (FU instanceof ra && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            const tU = FU.subSurface,
              aU = ka(UU, FU),
              gU = 0 == tU.translucencyIntensity ? void 0 : tU.translucencyIntensity,
              pU = this._exporter._materialExporter.getTextureInfo(aU) ?? void 0,
              nU = !tU.translucencyColor || tU.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : tU.translucencyColor.opU(),
              NU = this._exporter._materialExporter.getTextureInfo(tU.translucencyColorTexture) ?? void 0,
              dU = {
                diffuseTransmissionFactor: gU,
                diffuseTransmissionTexture: pU,
                diffuseTransmissionColorFactor: nU,
                diffuseTransmissionColorTexture: NU
              };
            (pU || NU) && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions = uU.extensions || {}, uU.extensions[Ia] = dU
          }
          tU(uU)
        }))
      }
    }
    let Ma = !1;

    function Xa() {
      Ma || (Ma = !0, Qt.RegisterExtension(Ia, (UU => new Ba(UU))))
    }
    Xa();
    const Ra = "KHR_materials_dispersion";
    class fa {
      constructor() {
        this.name = Ra, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(UU) {
        if (UU.unlit) return !1;
        const uU = UU.subSurface;
        return !(!uU.isRefractionEnabled && !uU.isDispersionEnabled)
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof ra && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            const UU = {
              dispersion: FU.subSurface.dispersion
            };
            uU.extensions = uU.extensions || {}, uU.extensions[Ra] = UU
          }
          UU(uU)
        }))
      }
    }
    let la = !1;

    function Oa() {
      la || (la = !0, Qt.RegisterExtension(Ra, (() => new fa)))
    }
    Oa();
    const Ta = "KHR_materials_emissive_strength";
    class Ha {
      constructor() {
        this.name = Ta, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(UU, uU, FU) {
        return await new Promise((UU => {
          if (!(FU instanceof ra)) return UU(uU);
          const tU = FU.emissiveColor.scale(FU.emissiveIntensity),
            aU = Math.max(...tU.opU());
          if (aU > 1) {
            uU.emissiveFactor = tU.scale(1 / aU).opU(), this._wasUsed = !0;
            const UU = {
              emissiveStrength: aU
            };
            uU.extensions || (uU.extensions = {}), uU.extensions[Ta] = UU
          } else uU.emissiveFactor = tU.opU();
          return UU(uU)
        }))
      }
    }
    let ma = !1;

    function wa() {
      ma || (ma = !0, Qt.RegisterExtension(Ta, (() => new Ha)))
    }
    wa();
    const Ya = "KHR_materials_ior";
    class Va {
      constructor() {
        this.name = Ya, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(UU) {
        return !UU.unlit && (UU instanceof Vu ? 1.5 != UU.specularIor : UU instanceof ra && (void 0 != UU.indexOfRefraction && 1.5 != UU.indexOfRefraction))
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof ra && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            const UU = {
              ior: FU.indexOfRefraction
            };
            uU.extensions = uU.extensions || {}, uU.extensions[Ya] = UU
          } else if (FU instanceof Vu && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            const UU = {
              ior: FU.specularIor
            };
            uU.extensions = uU.extensions || {}, uU.extensions[Ya] = UU
          }
          UU(uU)
        }))
      }
    }
    let Da = !1;

    function Ug() {
      Da || (Da = !0, Qt.RegisterExtension(Ya, (() => new Va)))
    }
    Ug();
    const ug = "KHR_materials_iridescence";
    class Fg {
      constructor(UU) {
        this.name = ug, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof su) {
          if (FU.iridescence.isEnabled) return FU.iridescence.texture && tU.push(FU.iridescence.texture), FU.iridescence.thicknessTexture && FU.iridescence.thicknessTexture !== FU.iridescence.texture && tU.push(FU.iridescence.thicknessTexture), tU
        } else if (FU instanceof Vu && FU.thinFilmWeight > 0) return FU.thinFilmWeightTexture && tU.push(FU.thinFilmWeightTexture), FU.thinFilmThicknessTexture && FU.thinFilmThicknessTexture !== FU.thinFilmWeightTexture && tU.push(FU.thinFilmThicknessTexture), tU;
        return []
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof su) {
            if (!FU.iridescence.isEnabled) return void UU(uU);
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const tU = this._exporter._materialExporter.getTextureInfo(FU.iridescence.texture),
              aU = this._exporter._materialExporter.getTextureInfo(FU.iridescence.thicknessTexture),
              gU = {
                iridescenceFactor: FU.iridescence.intensity,
                iridescenceIor: FU.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: FU.iridescence.minimumThickness,
                iridescenceThicknessMaximum: FU.iridescence.maximumThickness,
                iridescenceTexture: tU ?? void 0,
                iridescenceThicknessTexture: aU ?? void 0
              };
            null === gU.iridescenceTexture && null === gU.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[ug] = gU
          } else if (FU instanceof Vu) {
            if (FU.thinFilmWeight <= 0) return void UU(uU);
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const tU = this._exporter._materialExporter.getTextureInfo(FU.thinFilmWeightTexture),
              aU = this._exporter._materialExporter.getTextureInfo(FU.thinFilmThicknessTexture),
              gU = {
                iridescenceFactor: FU.thinFilmWeight,
                iridescenceIor: FU.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * FU.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * FU.thinFilmThickness,
                iridescenceTexture: tU ?? void 0,
                iridescenceThicknessTexture: aU ?? void 0
              };
            null === gU.iridescenceTexture && null === gU.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[ug] = gU
          }
          UU(uU)
        }))
      }
    }
    let tg = !1;

    function ag() {
      tg || (tg = !0, Qt.RegisterExtension(ug, (UU => new Fg(UU))))
    }
    ag();
    const gg = "KHR_materials_sheen";
    class pg {
      constructor(UU) {
        this.name = gg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        return FU instanceof ra && FU.sheen.isEnabled && FU.sheen.texture ? [FU.sheen.texture] : []
      }
      async postExportMaterialAsync(UU, uU, FU) {
        return await new Promise((UU => {
          if (FU instanceof ra) {
            if (!FU.sheen.isEnabled) return void UU(uU);
            this._wasUsed = !0, null == uU.extensions && (uU.extensions = {});
            const tU = {
              sheenColorFactor: FU.sheen.color.opU(),
              sheenRoughnessFactor: FU.sheen.roughness ?? 0
            };
            null === tU.sheenColorTexture && null === tU.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(FU), FU.sheen.texture && (tU.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(FU.sheen.texture) ?? void 0), FU.sheen.textureRoughness && !FU.sheen.useRoughnessFromMainTexture ? tU.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(FU.sheen.textureRoughness) ?? void 0 : FU.sheen.texture && FU.sheen.useRoughnessFromMainTexture && (tU.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(FU.sheen.texture) ?? void 0), uU.extensions[gg] = tU
          }
          UU(uU)
        }))
      }
    }
    let ng = !1;

    function Ng() {
      ng || (ng = !0, Qt.RegisterExtension(gg, (UU => new pg(UU))))
    }
    Ng();
    const dg = "KHR_materials_fuzz";

    function Ag(UU, uU) {
      const FU = new zU.h(uU.name, uU.vY());
      return FU._texture = UU, FU.coordinatesIndex = uU.coordinatesIndex, uU instanceof zU.h && (FU.uOffset = uU.uOffset, FU.vOffset = uU.vOffset, FU.uScale = uU.uScale, FU.vScale = uU.vScale, FU.wAng = uU.wAng), FU.wrapU = uU.wrapU, FU.wrapV = uU.wrapV, FU
    }
    class og {
      constructor(UU) {
        this.name = dg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
      }
      dispose() {
        for (const UU of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[UU].dispose()
        }
        this._mergedTexturesMap = {};
        for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[UU].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        if (FU instanceof Vu) {
          const UU = [];
          if (FU.fuzzWeight > 0) {
            FU.fuzzWeightTexture && UU.push(FU.fuzzWeightTexture);
            let uU = !1;
            if (FU.fuzzRoughnessTexture && (FU._useFuzzRoughnessFromTextureAlpha ? UU.push(FU.fuzzRoughnessTexture) : uU = !0), FU.fuzzColorTexture && !uU && UU.push(FU.fuzzColorTexture), uU) {
              const uU = function(UU) {
                const uU = UU.fuzzColorTexture,
                  FU = uU && uU.getInternalTexture() ? uU.getInternalTexture().uniqueId : "NoFuzzColor",
                  tU = UU.fuzzRoughnessTexture;
                return `FuzzColor_${FU}_FuzzRoughness_${tU&&tU.getInternalTexture()?tU.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(FU);
              if (!this._cachedInternalTexturesMap[uU]) {
                const UU = await async function(UU) {
                  const uU = UU.vY(),
                    FU = UU.fuzzColorTexture,
                    tU = UU.fuzzRoughnessTexture;
                  return FU || tU ? (await pF("FuzzTexture", dF(FU ? nF(FU, 0) : NF(1), FU ? nF(FU, 1) : NF(1), FU ? nF(FU, 2) : NF(1), tU ? nF(tU, UU._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : NF(1)), uU)).getInternalTexture() : null
                }(FU);
                UU && (this._cachedInternalTexturesMap[uU] = UU)
              }
              this._cachedInternalTexturesMap[uU] && (FU.fuzzColorTexture && (this._mergedTexturesMap[FU.fuzzColorTexture.uniqueId] = Ag(this._cachedInternalTexturesMap[uU], FU.fuzzColorTexture), UU.push(this._mergedTexturesMap[FU.fuzzColorTexture.uniqueId])), FU.fuzzRoughnessTexture && (this._mergedTexturesMap[FU.fuzzRoughnessTexture.uniqueId] = Ag(this._cachedInternalTexturesMap[uU], FU.fuzzRoughnessTexture), UU.push(this._mergedTexturesMap[FU.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return UU
        }
        return []
      }
      async postExportMaterialAsync(UU, uU, FU) {
        return await new Promise((UU => {
          if (FU instanceof Vu) {
            if (0 == FU.fuzzWeight) return void UU(uU);
            this._wasUsed = !0, null == uU.extensions && (uU.extensions = {});
            const tU = {
              fuzzFactor: FU.fuzzWeight,
              fuzzColorFactor: FU.fuzzColor.opU(),
              fuzzRoughnessFactor: FU.fuzzRoughness
            };
            let aU, gU;
            FU.fuzzWeightTexture && (tU.fuzzTexture = this._exporter._materialExporter.getTextureInfo(FU.fuzzWeightTexture) ?? void 0), FU.fuzzColorTexture && (aU = this._mergedTexturesMap[FU.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[FU.fuzzColorTexture.uniqueId] : FU.fuzzColorTexture, tU.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(aU) ?? void 0), FU.fuzzRoughnessTexture && (gU = this._mergedTexturesMap[FU.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[FU.fuzzRoughnessTexture.uniqueId] : FU.fuzzRoughnessTexture, tU.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(gU) ?? void 0), null === tU.fuzzColorTexture && null === tU.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[dg] = tU
          }
          UU(uU)
        }))
      }
    }
    let Wg = !1;

    function Kg() {
      Wg || (Wg = !0, Qt.RegisterExtension(dg, (UU => new og(UU))))
    }
    Kg();
    const xg = "KHR_materials_specular";
    class Lg {
      constructor(UU) {
        this.name = xg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        return FU instanceof ra && this._isExtensionEnabled(FU) ? (FU.metallicReflectanceTexture && tU.push(FU.metallicReflectanceTexture), FU.reflectanceTexture && tU.push(FU.reflectanceTexture), tU) : tU
      }
      _isExtensionEnabled(UU) {
        return !UU.unlit && (void 0 != UU.metallicF0Factor && 1 != UU.metallicF0Factor || void 0 != UU.metallicReflectanceColor && !UU.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(UU))
      }
      _hasTexturesExtension(UU) {
        return null != UU.metallicReflectanceTexture || null != UU.reflectanceTexture
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          var tU;
          if (FU instanceof ra && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0, uU.extensions = uU.extensions || {};
            const UU = this._exporter._materialExporter.getTextureInfo(FU.metallicReflectanceTexture) ?? void 0,
              tU = this._exporter._materialExporter.getTextureInfo(FU.reflectanceTexture) ?? void 0,
              aU = {
                specularFactor: 1 == FU.metallicF0Factor ? void 0 : FU.metallicF0Factor,
                specularTexture: UU,
                specularColorFactor: FU.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : FU.metallicReflectanceColor.opU(),
                specularColorTexture: tU
              };
            this._hasTexturesExtension(FU) && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[xg] = aU
          } else if (FU instanceof Vu) {
            uU.extensions = uU.extensions || {};
            const aU = this._exporter._materialExporter.getTextureInfo(FU.specularWeightTexture) ?? void 0,
              gU = this._exporter._materialExporter.getTextureInfo(FU.specularColorTexture) ?? void 0,
              pU = 1 == FU.specularWeight ? void 0 : FU.specularWeight,
              nU = FU.specularColor.equalsFloats(1, 1, 1) ? void 0 : FU.specularColor.opU();
            if (!gU && !aU && void 0 === pU && void 0 === nU) return UU(uU);
            this._wasUsed = !0;
            const NU = {
                specularEdgeColorEnabled: !0
              },
              dU = {
                specularFactor: pU,
                specularTexture: aU,
                specularColorFactor: nU,
                specularColorTexture: gU,
                extensions: {}
              };
            dU.extensions.EXT_materials_specular_edge_color = NU, (tU = this._exporter._glTF).extensionsUsed || (tU.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (aU || gU) && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[xg] = dU
          }
          UU(uU)
        }))
      }
    }
    let eg = !1;

    function bg() {
      eg || (eg = !0, Qt.RegisterExtension(xg, (UU => new Lg(UU))))
    }
    bg();
    const qg = "KHR_materials_transmission";
    class Cg {
      constructor(UU) {
        this.name = qg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof ra) {
          if (this._isExtensionEnabled(FU)) return FU.subSurface.refractionIntensityTexture && FU.subSurface.useGltfStyleTextures && tU.push(FU.subSurface.refractionIntensityTexture), tU
        } else FU instanceof Vu && (FU.transmissionWeight > 0 && FU.transmissionWeightTexture && (tU.push(FU.transmissionWeightTexture), FU.transmissionColorTexture && tU.push(FU.transmissionColorTexture)), FU.subsurfaceWeight > 0 && FU.subsurfaceWeightTexture && tU.push(FU.subsurfaceWeightTexture));
        return tU
      }
      _isExtensionEnabled(UU) {
        if (UU instanceof Vu && !UU.unlit) return UU.transmissionWeight > 0 || UU.subsurfaceWeight > 0;
        if (UU instanceof ra && !UU.unlit) {
          const uU = UU.subSurface;
          return uU.isRefractionEnabled && void 0 != uU.refractionIntensity && 0 != uU.refractionIntensity || null != uU.refractionIntensityTexture && uU.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(UU, uU, FU) {
        if (!this._isExtensionEnabled(FU)) return uU;
        if (FU instanceof ra) {
          this._wasUsed = !0;
          const tU = FU.subSurface,
            aU = {
              transmissionFactor: 0 === tU.refractionIntensity ? void 0 : tU.refractionIntensity
            };
          if (tU.refractionIntensityTexture)
            if (tU.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(FU);
              const UU = this._exporter._materialExporter.getTextureInfo(tU.refractionIntensityTexture);
              UU && (aU.transmissionTexture = UU)
            } else yU.c.Warn(`${UU}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          uU.extensions || (uU.extensions = {}), uU.extensions[qg] = aU
        } else if (FU instanceof Vu) {
          this._wasUsed = !0;
          const UU = {
            transmissionFactor: (1 - FU.transmissionWeight) * FU.subsurfaceWeight + FU.transmissionWeight
          };
          if (FU.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(FU);
            const uU = this._exporter._materialExporter.getTextureInfo(FU.transmissionWeightTexture);
            uU && (UU.transmissionTexture = uU)
          } else if (FU.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(FU);
            const uU = this._exporter._materialExporter.getTextureInfo(FU.subsurfaceWeightTexture);
            uU && (UU.transmissionTexture = uU)
          }
          if (0 == FU.transmissionDepth && (!FU.transmissionColor.equals(OU.c.White()) || FU.transmissionColorTexture) && uU.pbrMetallicRoughness && (uU.pbrMetallicRoughness.baseColorFactor || (uU.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), uU.pbrMetallicRoughness.baseColorFactor[0] *= FU.transmissionColor.r, uU.pbrMetallicRoughness.baseColorFactor[1] *= FU.transmissionColor.g, uU.pbrMetallicRoughness.baseColorFactor[2] *= FU.transmissionColor.b, FU.transmissionColorTexture && !uU.pbrMetallicRoughness.baseColorTexture)) {
            const UU = this._exporter._materialExporter.getTextureInfo(FU.transmissionColorTexture);
            UU && (uU.pbrMetallicRoughness.baseColorTexture = UU, this._exporter._materialNeedsUVsSet.add(FU))
          }
          uU.extensions || (uU.extensions = {}), uU.extensions[qg] = UU
        }
        return uU
      }
    }
    let vg = !1;

    function ig() {
      vg || (vg = !0, Qt.RegisterExtension(qg, (UU => new Cg(UU))))
    }
    ig();
    var sg = FU(44037);
    const Gg = "KHR_materials_unlit";
    class Pg {
      constructor() {
        this.name = Gg, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          let tU = !1;
          FU instanceof ra ? tU = FU.unlit : FU instanceof sg.e && (tU = FU.disableLighting), tU && (this._wasUsed = !0, null == uU.extensions && (uU.extensions = {}), uU.extensions[Gg] = {}), UU(uU)
        }))
      }
    }
    let hg = !1;

    function Eg() {
      hg || (hg = !0, Qt.RegisterExtension(Gg, (() => new Pg)))
    }
    Eg();
    const yg = "KHR_materials_volume";
    class cg {
      constructor(UU) {
        this.name = yg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof ra) {
          if (this._isExtensionEnabled(FU)) return FU.subSurface.thicknessTexture && tU.push(FU.subSurface.thicknessTexture), tU
        } else FU instanceof Vu && (FU.transmissionWeight > 0 || FU.subsurfaceWeight > 0) && FU.geometryThicknessTexture && tU.push(FU.geometryThicknessTexture);
        return tU
      }
      _isExtensionEnabled(UU) {
        if (UU.unlit) return !1;
        const uU = UU.subSurface;
        return !(!uU.isRefractionEnabled && !uU.isTranslucencyEnabled) && (void 0 != uU.maximumThickness && 0 != uU.maximumThickness || void 0 != uU.tintColorAtDistance && uU.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != uU.tintColor && uU.tintColor != OU.c.White() || this._hasTexturesExtension(UU))
      }
      _hasTexturesExtension(UU) {
        return null != UU.subSurface.thicknessTexture
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof ra && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            const UU = FU.subSurface,
              tU = {
                thicknessFactor: 0 == UU.maximumThickness ? void 0 : UU.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(UU.thicknessTexture) ?? void 0,
                attenuationDistance: UU.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : UU.tintColorAtDistance,
                attenuationColor: UU.tintColor.equalsFloats(1, 1, 1) ? void 0 : UU.tintColor.opU()
              };
            this._hasTexturesExtension(FU) && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions = uU.extensions || {}, uU.extensions[yg] = tU
          } else if (FU instanceof Vu) {
            const UU = FU.transmissionWeight > 0 && !FU.geometryThinWalled,
              tU = FU.subsurfaceWeight > 0 && !FU.geometryThinWalled;
            if (UU || tU) {
              this._wasUsed = !0;
              const aU = FU.geometryThickness,
                gU = this._exporter._materialExporter.getTextureInfo(FU.geometryThicknessTexture) ?? void 0;
              let pU;
              gU && this._exporter._materialNeedsUVsSet.add(FU);
              const nU = OU.c.White().opU();
              if (UU && FU.transmissionDepth > 0) {
                const UU = 1 / FU.transmissionDepth;
                let uU = new kU.p(-Math.log(FU.transmissionColor.r) * UU, -Math.log(FU.transmissionColor.g) * UU, -Math.log(FU.transmissionColor.b) * UU);
                const tU = new kU.p(FU.transmissionScatter.r * UU, FU.transmissionScatter.g * UU, FU.transmissionScatter.b * UU),
                  aU = uU.subtract(tU),
                  gU = Math.min(aU.x, aU.y, aU.z);
                gU < 0 && (aU.x = aU.x - gU, aU.y = aU.y - gU, aU.z = aU.z - gU), uU = aU.add(tU);
                pU = 1 / Math.max(uU.x, uU.y, uU.z), nU[0] = Math.exp(-uU.x * pU), nU[1] = Math.exp(-uU.y * pU), nU[2] = Math.exp(-uU.z * pU)
              } else pU = Number.MAX_VALUE, nU[0] = 1, nU[1] = 1, nU[2] = 1;
              let NU = 1;
              const dU = OU.c.White().opU();
              if (tU) {
                const UU = FU.subsurfaceRadius,
                  uU = FU.subsurfaceRadiusScale,
                  tU = new kU.p(uU.r, uU.g, uU.b).multiplyByFloats(UU, UU, UU),
                  aU = new kU.p(1 / Math.max(tU.x, 1e-6), 1 / Math.max(tU.y, 1e-6), 1 / Math.max(tU.z, 1e-6));
                NU = 1 / Math.max(aU.x, aU.y, aU.z), dU[0] = Math.exp(-aU.x * NU), dU[1] = Math.exp(-aU.y * NU), dU[2] = Math.exp(-aU.z * NU)
              }
              const AU = (1 - FU.transmissionWeight) * FU.subsurfaceWeight,
                oU = AU + FU.transmissionWeight,
                WU = 1 / Math.max(oU, 1e-6),
                KU = FU.transmissionWeight * WU,
                xU = AU * WU,
                LU = nU.map(((UU, uU) => UU * KU + dU[uU] * xU)),
                eU = {
                  thicknessFactor: aU,
                  thicknessTexture: gU,
                  attenuationDistance: pU * KU + NU * xU,
                  attenuationColor: LU
                };
              uU.extensions = uU.extensions || {}, uU.extensions[yg] = eU
            }
          }
          UU(uU)
        }))
      }
    }
    let zg = !1;

    function Jg() {
      zg || (zg = !0, Qt.RegisterExtension(yg, (UU => new cg(UU))))
    }
    Jg();
    const Sg = "KHR_materials_volume_scatter";
    class Zg {
      constructor(UU) {
        this.name = Sg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        return FU instanceof Vu && (FU.transmissionWeight > 0 && FU.transmissionScatterTexture && tU.push(FU.transmissionScatterTexture), FU.subsurfaceWeight > 0 && FU.subsurfaceColorTexture && tU.push(FU.subsurfaceColorTexture)), tU
      }
      _isExtensionEnabled(UU) {
        if (UU.unlit) return !1;
        const uU = UU.transmissionWeight > 0 && !UU.geometryThinWalled && UU.transmissionDepth > 0 && !UU.transmissionScatter.equals(OU.c.Black()),
          FU = UU.subsurfaceWeight > 0 && !UU.geometryThinWalled;
        return !(!uU && !FU)
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          if (FU instanceof Vu && this._isExtensionEnabled(FU)) {
            this._wasUsed = !0;
            let UU = kU.p.Zero(),
              tU = 0;
            if (FU.transmissionWeight > 0) {
              UU = function(UU) {
                const uU = new kU.p(Math.sqrt(1 - UU.x), Math.sqrt(1 - UU.y), Math.sqrt(1 - UU.z)),
                  FU = new kU.p(1, 1, 1),
                  tU = FU.subtract(uU),
                  aU = FU.subtract(new kU.p(.139, .139, .139).multiplyInPlace(uU)),
                  gU = FU.add(new kU.p(1.17, 1.17, 1.17).multiplyInPlace(uU));
                return tU.multiplyInPlace(aU).divideInPlace(gU)
              }(new kU.p(FU.transmissionScatter.r, FU.transmissionScatter.g, FU.transmissionScatter.b)), tU = FU.transmissionScatterAnisotropy
            }
            const aU = kU.p.Zero();
            let gU = 0;
            FU.subsurfaceWeight > 0 && (aU.set(FU.subsurfaceColor.r, FU.subsurfaceColor.g, FU.subsurfaceColor.b), gU = FU.subsurfaceScatterAnisotropy);
            const pU = (1 - FU.transmissionWeight) * FU.subsurfaceWeight,
              nU = pU + FU.transmissionWeight,
              NU = 1 / Math.max(nU, 1e-6),
              dU = FU.transmissionWeight * NU,
              AU = pU * NU,
              oU = {
                multiscatterColorFactor: UU.multiplyByFloats(dU, dU, dU).addInPlace(aU.multiplyByFloats(AU, AU, AU)).opU(),
                scatterAnisotropy: tU * dU + gU * AU
              };
            if (FU.subsurfaceWeight > 0 && FU.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(FU);
              const UU = this._exporter._materialExporter.getTextureInfo(FU.subsurfaceColorTexture);
              UU && (oU.multiscatterColorTexture = UU)
            } else if (FU.transmissionWeight > 0 && FU.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(FU);
              const UU = this._exporter._materialExporter.getTextureInfo(FU.transmissionScatterTexture);
              UU && (oU.multiscatterColorTexture = UU)
            }
            uU.extensions = uU.extensions || {}, uU.extensions[Sg] = oU
          }
          UU(uU)
        }))
      }
    }
    let jg = !1;

    function Qg() {
      jg || (jg = !0, Qt.RegisterExtension(Sg, (UU => new Zg(UU)), 101))
    }
    Qg();
    const rg = "KHR_materials_diffuse_roughness";
    class Ig {
      constructor(UU) {
        this.name = rg, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(UU, uU, FU) {
        const tU = [];
        if (FU instanceof su) {
          if (FU._baseDiffuseRoughness) return FU._baseDiffuseRoughnessTexture && tU.push(FU._baseDiffuseRoughnessTexture), tU
        } else if (FU instanceof Vu && FU.baseDiffuseRoughness) return FU.baseDiffuseRoughnessTexture && tU.push(FU.baseDiffuseRoughnessTexture), tU;
        return []
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          let tU = null,
            aU = null;
          if (FU instanceof su ? (tU = FU._baseDiffuseRoughness, aU = FU._baseDiffuseRoughnessTexture) : FU instanceof Vu && (tU = FU.baseDiffuseRoughness, aU = FU.baseDiffuseRoughnessTexture), !tU) return void UU(uU);
          this._wasUsed = !0, uU.extensions = uU.extensions || {};
          const gU = {
            diffuseRoughnessFactor: tU,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(aU) ?? void 0
          };
          null !== gU.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(FU), uU.extensions[rg] = gU, UU(uU)
        }))
      }
    }
    let kg = !1;

    function Bg() {
      kg || (kg = !0, Qt.RegisterExtension(rg, (UU => new Ig(UU))))
    }
    Bg();
    const Mg = "KHR_materials_openpbr";
    class Xg {
      constructor() {
        this.name = Mg, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(UU, uU, FU) {
        return new Promise((UU => {
          FU instanceof Vu && (this._wasUsed = !0, uU.extensions = uU.extensions || {}, uU.extensions[Mg] = {}), UU(uU)
        }))
      }
    }
    let Rg = !1;

    function fg() {
      Rg || (Rg = !0, Qt.RegisterExtension(Mg, (() => new Xg)))
    }
    fg();
    const lg = "KHR_texture_transform";
    class Og {
      constructor() {
        this.name = lg, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(UU, uU, FU) {
        if (FU.vY() || Pu.i.Warn(`${UU}: "scene" is not defined for Babylon texture ${FU.name}!`), (0 !== FU.uAng || 0 !== FU.vAng) && (Pu.i.Warn(`${UU}: Texture ${FU.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== FU.uRotationCenter || 0 !== FU.vRotationCenter)) return;
        const tU = {};
        let aU = !1;
        if (0 === FU.uOffset && 0 === FU.vOffset || (tU.offset = [FU.uOffset, FU.vOffset], aU = !0), 1 === FU.uScale && 1 === FU.vScale || (tU.scale = [FU.uScale, FU.vScale], aU = !0), 0 !== FU.wAng) {
          if (0 !== FU.uRotationCenter || 0 !== FU.vRotationCenter) {
            if (FU.homogeneousRotationInUVTransform && FU.uScale !== FU.vScale) return void Pu.i.Warn(`${UU}: Texture ${FU.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${lg}.`);
            Pu.i.Warn(`${UU}: Texture ${FU.name} with non-origin rotation center will be exported using an adjusted offset with ${lg}.`), tU.offset = function(UU) {
              const {
                uOffset: uU,
                vOffset: FU,
                uRotationCenter: tU,
                vRotationCenter: aU,
                uScale: gU,
                vScale: pU,
                wAng: nU
              } = UU, NU = Math.cos(nU), dU = Math.sin(nU), AU = tU * gU, oU = aU * pU;
              return [uU + (AU * (1 - NU) + oU * dU), FU + (oU * (1 - NU) - AU * dU)]
            }(FU)
          }
          tU.rotation = -FU.wAng, aU = !0
        }
        0 !== FU.coordinatesIndex && (tU.texCoord = FU.coordinatesIndex, aU = !0), aU && (this._wasUsed = !0, uU.extensions || (uU.extensions = {}), uU.extensions[lg] = tU)
      }
    }
    let Tg = !1;

    function Hg() {
      Tg || (Tg = !0, Qt.RegisterExtension(lg, (() => new Og)))
    }
    Hg();
    var mg = FU(43811);
    const wg = "KHR_texture_basisu";
    class Yg {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(UU) {
        this.name = wg, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      postExportTexture(UU, uU) {
        const FU = this._exporter._textures[uU.index],
          tU = FU.source;
        if (void 0 === tU) return;
        const aU = this._exporter._images[tU];
        "image/ktx2" === (aU.mimeType || (0, mg.g)(aU.uri)) && (FU.source = void 0, FU.extensions || (FU.extensions = {}), FU.extensions[wg] = {
          source: tU
        }, this._wasUsed = !0)
      }
    }
    let Vg = !1;

    function Dg() {
      Vg || (Vg = !0, Qt.RegisterExtension(wg, (UU => new Yg(UU))))
    }
    Dg();
    const Up = "EXT_texture_webp";
    class Fp {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(UU) {
        this.name = Up, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      postExportTexture(UU, uU) {
        const FU = this._exporter._textures[uU.index],
          tU = FU.source;
        if (void 0 === tU) return;
        const aU = this._exporter._images[tU];
        "image/webp" === (aU.mimeType || (0, mg.g)(aU.uri)) && (FU.source = void 0, FU.extensions || (FU.extensions = {}), FU.extensions[Up] = {
          source: tU
        }, this._wasUsed = !0)
      }
    }
    let tp = !1;

    function ap() {
      tp || (tp = !0, Qt.RegisterExtension(Up, (UU => new Fp(UU))))
    }
    ap();
    const gp = "EXT_texture_avif";
    class pp {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(UU) {
        this.name = gp, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
      }
      dispose() {}
      postExportTexture(UU, uU) {
        const FU = this._exporter._textures[uU.index],
          tU = FU.source;
        if (void 0 === tU) return;
        const aU = this._exporter._images[tU];
        "image/avif" === (aU.mimeType || (0, mg.g)(aU.uri)) && (FU.source = void 0, FU.extensions || (FU.extensions = {}), FU.extensions[gp] = {
          source: tU
        }, this._wasUsed = !0)
      }
    }
    let np = !1;

    function Np() {
      np || (np = !0, Qt.RegisterExtension(gp, (UU => new pp(UU))))
    }
    Np();
    class dp {
      static CreateSTL(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const dU = function(UU, uU, FU) {
            const aU = [3 * UU[FU], 3 * UU[FU + 1], 3 * UU[FU + 2]],
              gU = [new tU.tL(uU[aU[0]], uU[aU[0] + 2], uU[aU[0] + 1]), new tU.tL(uU[aU[1]], uU[aU[1] + 2], uU[aU[1] + 1]), new tU.tL(uU[aU[2]], uU[aU[2] + 2], uU[aU[2] + 1])],
              pU = gU[0].subtract(gU[1]),
              nU = gU[2].subtract(gU[1]);
            return {
              v: gU,
              n: tU.tL.Cross(nU, pU).normalize()
            }
          },
          oU = function(UU, uU, FU, tU) {
            return uU = WU(UU, uU, FU.x, tU), uU = WU(UU, uU, FU.y, tU), WU(UU, uU, FU.z, tU)
          },
          WU = function(UU, uU, FU, tU) {
            return UU.setFloat32(uU, FU, tU), uU + 4
          },
          xU = function(UU) {
            if (nU) {
              let uU = UU;
              UU instanceof KU.e && (uU = UU.rdU);
              const FU = uU.getVerticesData(AU.h.PositionKind, !0, !0);
              if (!FU) return [];
              const aU = tU.tL.Zero();
              let gU;
              for (gU = 0; gU < FU.length; gU += 3) tU.tL.TransformCoordinatesFromFloatsToRef(FU[gU], FU[gU + 1], FU[gU + 2], UU.computeWorldMatrix(!0), aU).toArray(FU, gU);
              return FU
            }
            return UU.getVerticesData(AU.h.PositionKind) || []
          };
        nU && (pU = !0);
        let LU = "",
          eU = 0,
          bU = 0;
        if (aU) {
          for (let FU = 0; FU < UU.length; FU++) {
            const uU = UU[FU].WpU();
            eU += uU ? uU.length / 3 : 0
          }
          const uU = new ArrayBuffer(84 + 50 * eU);
          LU = new DataView(uU), bU += 80, LU.setUint32(bU, eU, gU), bU += 4
        } else NU || (LU = "solid stlmesh\r\n");
        for (let tU = 0; tU < UU.length; tU++) {
          const uU = UU[tU];
          !aU && NU && (LU += "solid " + uU.name + "\r\n"), !pU && uU instanceof At.b && uU.bakeCurrentTransformIntoVertices();
          const FU = xU(uU),
            nU = uU.WpU() || [];
          for (let UU = 0; UU < nU.length; UU += 3) {
            const uU = dU(nU, FU, UU);
            aU ? (bU = oU(LU, bU, uU.n, gU), bU = oU(LU, bU, uU.v[0], gU), bU = oU(LU, bU, uU.v[1], gU), bU = oU(LU, bU, uU.v[2], gU), bU += 2) : (LU += "\tfacet normal " + uU.n.x + " " + uU.n.y + " " + uU.n.z + "\r\n", LU += "\t\touter loop\r\n", LU += "\t\t\tvertex " + uU.v[0].x + " " + uU.v[0].y + " " + uU.v[0].z + "\r\n", LU += "\t\t\tvertex " + uU.v[1].x + " " + uU.v[1].y + " " + uU.v[1].z + "\r\n", LU += "\t\t\tvertex " + uU.v[2].x + " " + uU.v[2].y + " " + uU.v[2].z + "\r\n", LU += "\t\tendloop\r\n", LU += "\tendfacet\r\n")
          }!aU && NU && (LU += "endsolid " + name + "\r\n")
        }
        if (aU || NU || (LU += "endsolid stlmesh"), uU) {
          const UU = document.createElement("a"),
            uU = new Blob([LU], {
              type: "application/octet-stream"
            });
          UU.href = window.URL.createObjectURL(uU), UU.download = FU + ".stl", UU.click()
        }
        return LU
      }
    }

    function Ap(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aU = [];
      for (let gU = 0; gU < UU.length / FU; gU++) {
        const pU = UU[gU * FU] * (tU ? -1 : 1),
          nU = UU[gU * FU + 1],
          NU = UU[gU * FU + 2];
        aU.push(`(${pU.toPrecision(uU.precision)}, ${nU.toPrecision(uU.precision)}, ${NU.toPrecision(uU.precision)})`)
      }
      return aU.join(", ")
    }

    function op(UU, uU) {
      const FU = [];
      for (let tU = 0; tU < UU.length / 2; tU++) {
        const aU = UU[2 * tU],
          gU = UU[2 * tU + 1];
        FU.push(`(${aU.toPrecision(uU.precision)}, ${(1-gU).toPrecision(uU.precision)})`)
      }
      return FU.join(", ")
    }

    function Wp(UU, uU, FU, tU) {
      const aU = UU.getVerticesData(AU.h.PositionKind),
        gU = UU.getVerticesData(AU.h.NormalKind);
      if (aU && gU) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${FU}"\n\t\tint[] faceVertexCounts = [${function(UU){const uU=UU.WpU()?.length?UU.getTotalIndices():UU.getTotalVertices();return Array(uU/3).fill(3).join(", ")}(UU)}]\n\t\tint[] faceVertexIndices = [${function(UU){const uU=UU.WpU(),FU=uU?.length??UU.getTotalVertices(),tU=[];if(null!==uU)for(let aU=0;aU<FU;aU++)tU.push(uU[aU]);else for(let aU=0;aU<FU;aU++)tU.push(aU);return tU.join(", ")}(UU)}]\n\t\tnormal3f[] normals = [${Ap(gU,uU,void 0,tU)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${Ap(aU,uU,void 0,tU)}]\n        ${function(UU,uU){let FU="";for(let aU=0;aU<4;aU++){const tU=aU>0?aU:"",gU=UU.getVerticesData(AU.h.UVKind+(tU?tU+1:""));gU&&(FU+=`\n\t\ttexCoord2f[] primvars:st${tU} = [${op(gU,uU)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const tU=UU.getVerticesData(AU.h.ColorKind);return tU&&(FU+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        Ap(tU, uU, tU.length / UU.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),FU}(UU,uU)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function Kp(UU, uU, FU, tU) {
      return `\n        def "Geometry"\n        {\n        ${Wp(UU,uU,FU,tU)}\n        }\n        `
    }

    function xp(UU) {
      let uU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return uU += UU, fflate.strToU8(uU)
    }

    function Lp(UU) {
      const uU = UU.m;
      return `( ${ep(uU,0)}, ${ep(uU,4)}, ${ep(uU,8)}, ${ep(uU,12)} )`
    }

    function ep(UU, uU) {
      return `(${UU[uU+0]}, ${UU[uU+1]}, ${UU[uU+2]}, ${UU[uU+3]})`
    }

    function bp(UU, uU) {
      const FU = "Object_" + UU.uniqueId,
        tU = Lp(uU);
      return `def Xform "${FU}" (\n\tprepend references = @./geometries/Geometry_${UU.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${tU}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${UU.material.uniqueId}>\n}\n\n`
    }

    function qp(UU) {
      switch (UU) {
        case GU.e.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case GU.e.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case GU.e.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function Cp(UU) {
      return `(${UU.x}, ${UU.y})`
    }

    function vp(UU) {
      return `(${UU.r}, ${UU.g}, ${UU.b})`
    }

    function ip(UU) {
      return "image/jpeg" === UU || "image/png" === UU
    }

    function sp(UU, uU, FU, aU, gU, pU) {
      const nU = UU.getInternalTexture().uniqueId + "_" + UU.invertY,
        dU = UU.mimeType || (0, NU.c)(UU.getInternalTexture()?.url ?? ""),
        AU = ip(dU) ? dU : "image/png",
        oU = "image/jpeg" === AU ? "jpg" : "png";
      gU[nU] = {
        texture: UU,
        mimeType: AU,
        ext: oU
      };
      const WU = UU.coordinatesIndex > 0 ? "st" + UU.coordinatesIndex : "st",
        KU = new tU.Vector2(UU.uScale, UU.vScale),
        xU = new tU.Vector2(UU.uOffset, UU.vOffset),
        LU = UU.wAng,
        eU = Math.sin(LU),
        bU = Math.cos(LU);
      return xU.y = 1 - xU.y - KU.y, xU.x += eU * KU.x, xU.y += (1 - bU) * KU.y, `\n    def Shader "PrimvarReader_${FU}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${WU}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${FU}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${uU.uniqueId}/PrimvarReader_${FU}.outputs:result>\n        float inputs:rotation = ${(LU*(180/Math.PI)).toFixed(pU.precision)}\n        float2 inputs:scale = ${Cp(KU)}\n        float2 inputs:translation = ${Cp(xU)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${UU.uniqueId}_${FU}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${nU}.${oU}@\n        float2 inputs:st.connect = </Root/Materials/Material_${uU.uniqueId}/Transform2d_${FU}.outputs:result>\n        ${aU?"float4 inputs:scale = "+function(UU){return`(${UU.r}, ${UU.g}, ${UU.b}, 1.0)`}(aU):""}\n        token inputs:sourceColorSpace = "${UU.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${qp(UU.wrapU)}"\n        token inputs:wrapT = "${qp(UU.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${uU.needAlphaBlending()||uU.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function Gp(UU, uU, FU) {
      const tU = "\t\t\t",
        aU = [],
        gU = [],
        {
          diffuseMap: pU,
          diffuse: nU,
          alphaCutOff: NU,
          emissiveMap: dU,
          emissive: AU,
          normalMap: oU,
          roughnessMap: WU,
          roughnessChannel: KU,
          roughness: xU,
          metalnessMap: LU,
          metalnessChannel: bU,
          metalness: qU,
          aoMap: CU,
          aoMapChannel: vU,
          aoMapIntensity: iU,
          alphaMap: sU,
          ior: GU,
          clearCoatEnabled: PU,
          clearCoat: hU,
          clearCoatMap: EU,
          clearCoatRoughness: yU,
          clearCoatRoughnessMap: cU
        } = function(UU) {
          const uU = {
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
          return UU instanceof pt.StandardMaterial ? {
            ...uU,
            diffuseMap: UU.diffuseTexture,
            diffuse: UU.diffuseColor,
            alphaCutOff: UU.alphaCutOff,
            emissiveMap: UU.emissiveTexture,
            emissive: UU.emissiveColor,
            roughness: 1,
            alphaMap: UU.opacityTexture
          } : UU instanceof su ? {
            ...uU,
            diffuseMap: UU._albedoTexture,
            diffuse: UU._albedoColor,
            alphaCutOff: UU._alphaCutOff,
            emissiveMap: UU._emissiveTexture,
            emissive: UU._emissiveColor,
            normalMap: UU._bumpTexture,
            roughnessMap: UU._metallicTexture,
            roughnessChannel: UU._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: UU._roughness ?? 1,
            metalnessMap: UU._metallicTexture,
            metalnessChannel: UU._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: UU._metallic ?? 0,
            aoMap: UU._ambientTexture,
            aoMapChannel: UU._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: UU._ambientTextureStrength,
            alphaMap: UU._opacityTexture,
            ior: UU.subSurface.indexOfRefraction,
            clearCoatEnabled: UU.clearCoat.isEnabled,
            clearCoat: UU.clearCoat.intensity,
            clearCoatMap: UU.clearCoat.texture,
            clearCoatRoughness: UU.clearCoat.roughness,
            clearCoatRoughnessMap: UU.clearCoat.useRoughnessFromMainTexture ? UU.clearCoat.texture : UU.clearCoat.textureRoughness
          } : uU
        }(UU);
      return null !== pU ? (aU.push(`${tU}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${pU.uniqueId}_diffuse.outputs:rgb>`), UU.needAlphaBlending() ? aU.push(`${tU}float inputs:opacity.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${pU.uniqueId}_diffuse.outputs:a>`) : UU.needAlphaTesting() && (aU.push(`${tU}float inputs:opacity.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${pU.uniqueId}_diffuse.outputs:a>`), aU.push(`${tU}float inputs:opacityThreshold = ${NU}`)), gU.push(sp(pU, UU, "diffuse", nU, uU, FU))) : aU.push(`${tU}color3f inputs:diffuseColor = ${vp(nU||eU.Color3.White())}`), null !== dU ? (aU.push(`${tU}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${dU.uniqueId}_emissive.outputs:rgb>`), gU.push(sp(dU, UU, "emissive", AU, uU, FU))) : AU && AU.toLuminance() > 0 && aU.push(`${tU}color3f inputs:emissiveColor = ${vp(AU)}`), null !== oU && (aU.push(`${tU}normal3f inputs:normal.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${oU.uniqueId}_normal.outputs:rgb>`), gU.push(sp(oU, UU, "normal", null, uU, FU))), null !== CU && (aU.push(`${tU}float inputs:occlusion.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${CU.uniqueId}_occlusion.outputs:${vU}>`), gU.push(sp(CU, UU, "occlusion", new eU.Color3(iU, iU, iU), uU, FU))), null !== WU ? (aU.push(`${tU}float inputs:roughness.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${WU.uniqueId}_roughness.outputs:${KU}>`), gU.push(sp(WU, UU, "roughness", new eU.Color3(xU, xU, xU), uU, FU))) : aU.push(`${tU}float inputs:roughness = ${xU}`), null !== LU ? (aU.push(`${tU}float inputs:metallic.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${LU.uniqueId}_metallic.outputs:${bU}>`), gU.push(sp(LU, UU, "metallic", new eU.Color3(qU, qU, qU), uU, FU))) : aU.push(`${tU}float inputs:metallic = ${qU}`), null !== sU ? (aU.push(`${tU}float inputs:opacity.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${sU.uniqueId}_opacity.outputs:r>`), aU.push(`${tU}float inputs:opacityThreshold = 0.0001`), gU.push(sp(sU, UU, "opacity", null, uU, FU))) : aU.push(`${tU}float inputs:opacity = ${UU.alpha}`), PU && (null !== EU ? (aU.push(`${tU}float inputs:clearcoat.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${EU.uniqueId}_clearcoat.outputs:r>`), gU.push(sp(EU, UU, "clearcoat", new eU.Color3(hU, hU, hU), uU, FU))) : aU.push(`${tU}float inputs:clearcoat = ${hU}`), null !== cU ? (aU.push(`${tU}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${UU.uniqueId}/Texture_${cU.uniqueId}_clearcoatRoughness.outputs:g>`), gU.push(sp(cU, UU, "clearcoatRoughness", new eU.Color3(yU, yU, yU), uU, FU))) : aU.push(`${tU}float inputs:clearcoatRoughness = ${yU}`)), aU.push(`${tU}float inputs:ior = ${GU}`), `\n\tdef Material "Material_${UU.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${aU.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${UU.uniqueId}/PreviewSurface.outputs:surface>\n\n${gU.join("\n")}\n\n\t}\n`
    }

    function Pp(UU) {
      UU.computeWorldMatrix(!0);
      const uU = UU.getWorldMatrix().clone(),
        FU = UU.vY().useRightHandedSystem;
      let tU = UU.material?._getEffectiveOrientation(UU) ?? UU.sideOrientation,
        pU = !FU,
        nU = UU.parent;
      for (; nU;) {
        if (QF(nU, FU) && null === nU.parent) {
          FU || (uU.multiplyToRef(nU.getWorldMatrix().invert(), uU), tU = tU === gU.c.ClockWiseSideOrientation ? gU.c.CounterClockWiseSideOrientation : gU.c.ClockWiseSideOrientation), pU = !1;
          break
        }
        nU = nU.parent
      }
      return uU.determinant() < 0 && aU.Tools.Warn(`Mesh ${UU.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: uU,
        windingOrder: tU === gU.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: pU
      }
    }
    async function hp(UU, uU, FU) {
      const gU = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...uU
      };
      "undefined" === typeof fflate && await aU.Tools.LoadScriptAsync(gU.fflateUrl);
      const pU = {};
      pU[gU.modelFileName] = null;
      let nU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      nU += function(UU) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===UU.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${UU.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${UU.planeAnchoringAlignment}"`:""}\n            `
      }(gU);
      const NU = {};
      for (const tU of UU.meshes) {
        if (0 === tU.getTotalVertices()) continue;
        const UU = tU,
          uU = UU.geometry,
          dU = UU.material;
        if (!dU || !uU || FU && !FU(UU)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(dU.getClassName())) {
          const FU = "geometries/Geometry_" + uU.uniqueId + ".usda",
            {
              matrix: tU,
              windingOrder: aU,
              convertToRightHanded: AU
            } = Pp(UU);
          if (!(FU in pU)) {
            const UU = Kp(uU, gU, aU, AU);
            pU[FU] = xp(UU)
          }
          dU.uniqueId in NU || (NU[dU.uniqueId] = dU), nU += bp(UU, tU)
        } else aU.Tools.Warn("USDZExportAsync does not support this material type: " + dU.getClassName())
      }
      UU.activeCamera && gU.exportCamera && (nU += function(UU, uU) {
        const FU = "Camera_" + UU.uniqueId,
          aU = Lp(tU.Matrix.RotationY(Math.PI).multiply(UU.getWorldMatrix()));
        if (UU.mode === GU.e.ORTHOGRAPHIC_CAMERA) return `def Camera "${FU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(uU.precision)}, ${UU.maxZ.toPrecision(uU.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(UU.orthoLeft||1)+Math.abs(UU.orthoRight||1))).toPrecision(uU.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(UU.orthoTop||1)+Math.abs(UU.orthoBottom||1))).toPrecision(uU.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const tU = UU.uL().getAspectRatio(UU),
            gU = uU.cameraSensorWidth || 35;
          return `def Camera "${FU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(uU.precision)}, ${UU.maxZ.toPrecision(uU.precision)})\n\t\t\tfloat focalLength = ${(gU/(2*Math.tan(.5*UU.fov))).toPrecision(uU.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(gU*tU).toPrecision(uU.precision)}\n\t\t\tfloat verticalAperture = ${(gU/tU).toPrecision(uU.precision)}            \n\t\t}\n\t\n\t`
        }
      }(UU.activeCamera, gU)), nU += "\n            }\n        }";
      const dU = {};
      nU += function(UU, uU, FU) {
        const tU = [];
        for (const aU in UU) {
          const gU = UU[aU];
          tU.push(Gp(gU, uU, FU))
        }
        return `\n    def "Materials"\n{\n${tU.join("")}\n}\n\n`
      }(NU, dU, gU), nU += "\n    }", pU[gU.modelFileName] = fflate.strToU8(nU);
      for (const tU in dU) {
        const {
          texture: UU,
          ext: uU,
          mimeType: FU
        } = dU[tU], aU = await bF(UU);
        if (aU && ip(aU.mimeType) && aU.mimeType === FU) pU[`textures/Texture_${tU}.${uU}`] = new Uint8Array(aU.data);
        else {
          const aU = UU.getSize(),
            gU = await (0, vU.e)(UU),
            nU = await PU.DumpTools.DumpDataAsync(aU.width, aU.height, gU, FU, void 0, !1, !0);
          pU[`textures/Texture_${tU}.${uU}`] = new Uint8Array(nU).slice()
        }
      }
      let AU = 0;
      for (const tU in pU) {
        const UU = pU[tU];
        if (!UU) continue;
        AU += 34 + tU.length;
        const uU = 63 & AU;
        if (4 !== uU) {
          const FU = new Uint8Array(64 - uU);
          pU[tU] = [UU, {
            extra: {
              12345: FU
            }
          }]
        }
        AU = UU.length
      }
      return fflate.zipSync(pU, {
        level: 0
      })
    }
    var Ep = FU(44875);
    class yp {
      static Export(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (!UU || 0 === UU.bones.length) throw new Error("Invalid or empty skeleton provided");
        let tU = uU;
        uU && 0 !== uU.length || (tU = UU.animations.map((UU => UU.name)));
        let aU = null;
        for (const dU of tU) {
          const uU = UU.getAnimationRange(dU);
          uU && (aU = aU ? new Ep.d("animation-range", Math.min(aU.from, uU.from), Math.max(aU.to, uU.to)) : uU)
        }
        if (!aU && (UU.animations.length > 0 && (aU = UU.getAnimationRange(UU.animations[0].name)), !aU)) throw new Error("No animation range found in skeleton");
        const gU = FU || 1 / (UU.animations[0]?.framePerSecond || 30),
          pU = this._BuildBoneHierarchy(UU, tU);
        let nU = 0;
        for (const dU of pU) dU.positionKeys.length > 0 && (nU = Math.max(nU, dU.positionKeys.length)), dU.rotationKeys.length > 0 && (nU = Math.max(nU, dU.rotationKeys.length));
        0 === nU && (nU = Math.floor((aU.to - aU.from) / gU) + 1);
        let NU = "";
        return NU += "HIERARCHY\n", NU += this._ExportHierarchy(pU, 0), NU += "MOTION\n", NU += `Frames: ${nU}\n`, NU += `Frame Time: ${gU.toFixed(6)}\n`, NU += this._ExportMotionData(pU, nU, 0, tU), NU
      }
      static _BuildBoneHierarchy(UU, uU) {
        const FU = new Map,
          tU = [];
        for (const aU of UU.bones) {
          const UU = {
            bone: aU,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          FU.set(aU, UU)
        }
        for (const aU of UU.bones) {
          const UU = FU.get(aU);
          if (aU.animations.length > 0)
            for (const FU of aU.animations) uU.includes(FU.name) && ("position" === FU.targetProperty ? (UU.hasPositionChannels = !0, UU.positionKeys.push(...FU.getKeys())) : "rotationQuaternion" === FU.targetProperty && (UU.hasRotationChannels = !0, UU.rotationKeys.push(...FU.getKeys())));
          if (aU.getParent()) {
            const uU = FU.get(aU.getParent());
            uU && uU.children.push(UU)
          } else tU.push(UU)
        }
        return tU
      }
      static _ExportHierarchy(UU, uU) {
        let FU = "";
        const tU = "    ".repeat(uU);
        for (const aU of UU) {
          const UU = aU.bone;
          if (this._IsEndSite(aU)) {
            FU += `${tU}End Site\n`, FU += `${tU}{\n`;
            const uU = this._GetBoneOffset(UU);
            FU += `${tU}    OFFSET ${uU.x.toFixed(6)} ${uU.y.toFixed(6)} ${uU.z.toFixed(6)}\n`, FU += `${tU}}\n`
          } else {
            FU += `${0===uU?"ROOT":`${tU}JOINT`} ${UU.name}\n`, FU += `${tU}{\n`;
            const gU = this._GetBoneOffset(UU);
            FU += `${tU}    OFFSET ${gU.x.toFixed(6)} ${gU.y.toFixed(6)} ${gU.z.toFixed(6)}\n`;
            const pU = [];
            aU.hasPositionChannels && pU.push("Xposition", "Yposition", "Zposition"), aU.hasRotationChannels && pU.push("Zrotation", "Xrotation", "Yrotation"), pU.length > 0 && (FU += `${tU}    CHANNELS ${pU.length} ${pU.join(" ")}\n`), aU.children.length > 0 && (FU += this._ExportHierarchy(aU.children, uU + 1)), FU += `${tU}}\n`
          }
        }
        return FU
      }
      static _IsEndSite(UU) {
        return 0 === UU.children.length
      }
      static _GetBoneOffset(UU) {
        try {
          if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
          return UU.getLocalMatrix().getTranslation()
        } catch (uU) {
          return tU.tL.Zero()
        }
      }
      static _ExportMotionData(UU, uU, FU, tU) {
        let aU = "";
        for (let gU = 0; gU < uU; gU++) {
          const uU = [];
          this._CollectFrameValues(UU, gU + FU, uU, tU), aU += uU.map((UU => UU.toFixed(6))).join(" ") + "\n"
        }
        return aU
      }
      static _CollectFrameValues(UU, uU, FU, tU) {
        for (const aU of UU)
          if (!this._IsEndSite(aU)) {
            if (aU.hasPositionChannels) {
              const UU = this._GetPositionAtFrameIndex(aU.positionKeys, uU);
              FU.push(UU.x, UU.y, UU.z)
            }
            if (aU.hasRotationChannels) {
              const UU = this._GetRotationAtFrameIndex(aU.rotationKeys, uU),
                tU = this._QuaternionToEuler(UU);
              FU.push(tU.z, tU.x, tU.y)
            }
            aU.children.length > 0 && this._CollectFrameValues(aU.children, uU, FU, tU)
          }
      }
      static _GetPositionAtFrameIndex(UU, uU) {
        if (0 === UU.length) return tU.tL.Zero();
        return UU[Math.max(0, Math.min(uU, UU.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(UU, uU) {
        if (0 === UU.length) return tU.Quaternion.Identity();
        return UU[Math.max(0, Math.min(uU, UU.length - 1))].value.clone()
      }
      static _QuaternionToEuler(UU) {
        const uU = new tU.Matrix;
        UU.toRotationMatrix(uU);
        const FU = uU.m;
        let gU, pU, nU;
        const NU = Math.sqrt(FU[0] * FU[0] + FU[1] * FU[1]);
        return NU > ZF.d ? (gU = Math.atan2(FU[6], FU[10]), pU = Math.atan2(-FU[2], NU), nU = Math.atan2(FU[1], FU[0])) : (gU = Math.atan2(-FU[9], FU[5]), pU = Math.atan2(-FU[2], NU), nU = 0), new tU.tL(aU.Tools.ToDegrees(gU), aU.Tools.ToDegrees(pU), aU.Tools.ToDegrees(nU))
      }
    }

    function cp(UU) {
      return "string" === typeof UU?.name
    }
    const zp = Symbol("__xml:meta$__"),
      Jp = Symbol("__xml:name$__");

    function Sp(UU, uU) {
      Object.prototype.hasOwnProperty.call(UU.metadata, zp) || (UU.metadata[zp] = []), UU.metadata[zp].push(uU)
    }

    function Zp(UU) {
      return (uU, FU) => {
        uU[Jp] = UU
      }
    }

    function jp() {
      return (UU, uU) => Sp(uU, {
        kind: "none",
        prop: String(uU.name),
        ignore: !0
      })
    }

    function Qp(UU) {
      return (uU, FU) => Sp(FU, {
        kind: "attr",
        prop: String(FU.name),
        ...UU
      })
    }

    function rp(UU) {
      return (uU, FU) => Sp(FU, {
        kind: "elem",
        prop: String(FU.name),
        ...UU
      })
    }

    function Ip(UU) {
      const uU = "function" === typeof UU ? UU : UU?.constructor,
        FU = uU?.[Symbol.metadata];
      if (!FU) return [];
      const tU = [];
      let aU = FU;
      for (; aU;) Object.prototype.hasOwnProperty.call(aU, zp) && tU.push(...aU[zp]), aU = Object.getPrototypeOf(aU);
      return tU
    }

    function kp(UU) {
      const uU = UU?.constructor?.[Jp];
      return uU || void 0
    }

    function Bp(UU) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(UU)
    }

    function Mp(UU) {
      if (cp(UU)) return UU;
      const uU = (UU ?? "").trim();
      if (!uU) return {
        name: ""
      };
      const FU = uU.indexOf(":");
      if (-1 === FU) return {
        name: uU
      };
      if (-1 !== uU.indexOf(":", FU + 1)) return {
        name: uU
      };
      const tU = uU.slice(0, FU),
        aU = uU.slice(FU + 1);
      return Bp(tU) && Bp(aU) ? {
        ns: tU,
        name: aU
      } : {
        name: uU
      }
    }

    function Xp(UU, uU) {
      return uU ? `${uU}:${UU}` : UU
    }
    const Rp = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      fp = Object.freeze({
        number: Rp
      });

    function lp(UU) {
      const uU = UU?.eps ?? Rp.eps;
      return {
        eps: uU,
        maxDecimalsCap: UU?.maxDecimalsCap ?? Rp.maxDecimalsCap,
        trimTrailingZeros: UU?.trimTrailingZeros ?? Rp.trimTrailingZeros,
        fixedDecimals: UU?.fixedDecimals,
        allowScientific: UU?.allowScientific ?? Rp.allowScientific,
        snapNearZero: UU?.snapNearZero ?? Rp.snapNearZero,
        zeroThreshold: UU?.zeroThreshold ?? uU,
        perAttributeEps: UU?.perAttributeEps
      }
    }

    function Op(UU) {
      return {
        number: lp(UU?.number)
      }
    }
    class Tp {
      constructor(UU) {
        if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(UU) {
        if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
        const uU = this._o,
          FU = this._clampInt(uU.maxDecimalsCap ?? 15, 0, 20),
          tU = uU.trimTrailingZeros ?? !0,
          aU = uU.snapNearZero ?? !0,
          gU = uU.zeroThreshold ?? uU.eps,
          pU = 1 / uU.eps;
        let nU, NU = Math.round(UU * pU) / pU;
        if (Object.is(NU, -0) && (NU = 0), aU && Math.abs(NU) <= gU && (NU = 0), nU = void 0 !== uU.fixedDecimals ? this._clampInt(uU.fixedDecimals, 0, FU) : this._clampInt(Math.ceil(-Math.log10(uU.eps)), 0, FU), uU.allowScientific, 0 === nU) return String(Math.trunc(NU));
        let dU = NU.toFixed(nU);
        if (tU && void 0 === uU.fixedDecimals && (dU = dU.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(dU)) throw new Error(`Scientific notation not allowed in XML output: ${dU}`);
        return dU
      }
      _clampInt(UU, uU, FU) {
        return Number.isFinite(UU) ? (UU = Math.trunc(UU), Math.max(uU, Math.min(FU, UU))) : uU
      }
    }

    function Hp(UU) {
      return UU instanceof Date
    }

    function mp(UU) {
      return "string" === typeof UU
    }

    function wp(UU) {
      return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || Hp(UU)
    }

    function Yp(UU) {
      return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || Hp(UU)
    }
    class Vp {
      constructor(UU, uU) {
        this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = Op(uU), this._nFmt = new Tp(this._format)
      }
      withNamespace() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        for (const tU of uU) this._assignNamespace(tU);
        return this
      }
      serialize(UU, uU) {
        if (!(uU = uU ?? kp(UU))) throw new Error("can not find name for given object");
        const FU = Mp(uU);
        FU.ns && this._assignNamespace(FU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
        const tU = this._builder.ele(null, FU.name);
        for (const [aU, gU] of Array.from(this._ns.entries())) tU.att("xmlns", gU, aU);
        this._writeObjectContent(tU, UU, (new WeakSet).add(UU)), this._builder.end()
      }
      _writeObject(UU, uU, FU) {
        if (FU.has(uU)) return;
        if (FU.add(uU), Array.isArray(uU)) {
          for (const tU of uU) Yp(tU) || (mp(tU) ? this._builder.text(tU) : this._writeObject(UU, tU, FU));
          return
        }
        const tU = kp(uU);
        if (!tU) return;
        const aU = Mp(tU),
          gU = this._getPrefix(aU),
          pU = Xp(aU.name, gU);
        UU.ele(null, pU), this._writeObjectContent(UU, uU, FU), this._builder.end()
      }
      _getPrefix(UU) {
        if (UU.ns) {
          const uU = this._ns.get(UU.ns.toLowerCase());
          if ("xmlns" !== uU) return uU
        }
      }
      _writeObjectContent(UU, uU, FU) {
        const tU = Ip(uU) ?? [],
          aU = new Map;
        for (const pU of tU) {
          const UU = aU.get(pU.prop) ?? [];
          UU.push(pU), aU.set(pU.prop, UU)
        }
        const gU = Object.keys(uU).sort(((UU, uU) => {
          const FU = (aU.get(UU) ?? []).some((UU => "attr" === UU.kind));
          return FU === (aU.get(uU) ?? []).some((UU => "attr" === UU.kind)) ? 0 : FU ? -1 : 1
        }));
        for (const pU of gU) {
          const tU = uU[pU];
          if (null === tU || void 0 === tU) continue;
          const gU = aU.get(pU);
          if (gU) {
            if (gU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
            for (const uU of gU) {
              const FU = uU.name ?? uU.prop.toLowerCase();
              if (FU) switch (uU.kind) {
                case "attr": {
                  let aU = null;
                  if ("number" === typeof tU && this._nFmt && (aU = this._nFmt.toString(tU)), uU.formatter) {
                    aU = new uU.formatter(this._format).toString(tU)
                  }
                  if (aU = aU ?? tU.toString(), aU) {
                    const uU = Mp(FU),
                      tU = this._getPrefix(uU),
                      gU = Xp(uU.name, tU);
                    UU.att(null, gU, aU)
                  }
                  break
                }
              }
            }
          } else Yp(tU) || (mp(tU) ? this._builder.text(tU) : this._writeObject(UU, tU, FU))
        }
      }
      _gatherNamespaces(UU, uU) {
        if (uU.has(UU)) return;
        if (uU.add(UU), Array.isArray(UU)) {
          for (const FU of UU) wp(FU) || this._gatherNamespaces(FU, uU);
          return
        }
        const FU = kp(UU);
        FU && this._assignNamespace(FU);
        const tU = Ip(UU) ?? [],
          aU = new Map;
        for (const pU of tU) {
          const UU = aU.get(pU.prop) ?? [];
          UU.push(pU), aU.set(pU.prop, UU)
        }
        const gU = [];
        for (const pU of Object.keys(UU)) {
          const uU = UU[pU];
          if (null === uU || void 0 === uU) continue;
          const FU = aU.get(pU);
          if (FU) {
            if (FU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
            for (const UU of FU) UU.name && this._assignNamespace(UU.name)
          }
          gU.push(uU)
        }
        for (const pU of gU) wp(pU) || this._gatherNamespaces(pU, uU)
      }
      _assignNamespace(UU, uU) {
        const FU = Mp(UU);
        if (FU?.ns) {
          const UU = FU.ns.toLowerCase();
          this._ns.get(UU) || this._ns.set(UU, uU ?? this._buildNsPrefix(UU))
        } else if ("xmlns" === uU) {
          const UU = FU.name.toLowerCase();
          this._ns.get(UU) || this._ns.set(UU, uU ?? this._buildNsPrefix(UU))
        }
      }
      _buildNsPrefix(UU) {
        let uU, FU = !1;
        do {
          uU = "ns" + this._prefixCount++;
          for (const UU of Array.from(this._ns.values()))
            if (UU === uU) {
              FU = !0;
              break
            }
        } while (FU);
        return uU
      }
    }
    class Dp {}
    var Un;
    Dp.OpenTag = "<", Dp.CloseTag = ">", Dp.Slash = "/", Dp.Question = "?", Dp.Quote = '"', Dp.Equal = "=", Dp.Space = " ", Dp.Semicolon = ":", Dp.Dec = "<?xml", Dp.Xml = "xml", Dp.Xmlns = "xmlns", Dp.Xsi = "xsi", Dp.VersionKeyword = "version", Dp.EncodingKeyword = "encoding", Dp.StandaloneKeyword = "standalone",
      function(UU) {
        UU[UU.Declaration = 0] = "Declaration", UU[UU.Tag = 1] = "Tag", UU[UU.Attribute = 2] = "Attribute", UU[UU.Text = 3] = "Text"
      }(Un || (Un = {}));
    class un {
      constructor(UU) {
        this._ctxStack = [], this._d = 0, this._w = UU
      }
      dec(UU, uU, FU) {
        return this._w.write(Dp.Dec), this._writeAttStr(Dp.VersionKeyword, UU), uU && this._writeAttStr(Dp.EncodingKeyword, uU), void 0 !== FU && this._writeAttStr(Dp.StandaloneKeyword, FU ? "yes" : "no"), this._w.write(Dp.Question, Dp.CloseTag), this
      }
      att(UU, uU, FU) {
        const tU = this._peekContext();
        if (!tU) throw new Error("att() without open element");
        if (tU.closed) throw new Error(`att() after start tag closed for <${tU.name}>`);
        if (this._isXmlnsDecl(UU, uU)) {
          if (uU === Dp.Xmlns) tU.defaultNs = FU, this._registerNamespace(tU, "", FU), this._writeAttStr(Dp.Xmlns, FU);
          else if (UU) this._registerNamespace(tU, uU, FU), this._writeAttStr(`${UU}:${uU}`, FU);
          else {
            const UU = uU.slice(6);
            this._registerNamespace(tU, UU, FU), this._writeAttStr(uU, FU)
          }
          return tU.lastToken = Un.Attribute, this
        }
        let aU = uU;
        if (UU) {
          aU = `${this._ensurePrefixDeclared(tU,UU)}:${uU}`
        }
        return tU.lastToken = Un.Attribute, this._writeAttStr(aU, FU), this
      }
      ele(UU, uU) {
        const FU = this._peekContext();
        FU && this._closeOpenTagIfNeeded(FU);
        let tU = uU;
        if (UU) {
          tU = `${this._lookupPrefix(UU)??UU}:${uU}`
        }
        return this._pushContext(tU, ++this._d), this._w.write(Dp.OpenTag, tU), this
      }
      text(UU) {
        const uU = this._peekContext();
        if (!uU) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(uU), uU.lastToken = Un.Text, this._w.write(this._escText(UU)), this
      }
      end() {
        const UU = this._popContext();
        return UU && (this._d--, UU.closed ? this._w.write(Dp.OpenTag, Dp.Slash, UU.name, Dp.CloseTag) : this._w.write(Dp.Slash, Dp.CloseTag)), this
      }
      _pushContext(UU, uU) {
        const FU = new un.Context(UU, uU);
        return this._ctxStack.push(FU), FU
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
      _writeAttStr(UU, uU) {
        this._w.write(Dp.Space, UU, Dp.Equal, Dp.Quote, this._escAttr(uU), Dp.Quote)
      }
      _lookupPrefix(UU) {
        let uU = this._ctxStack.length - 1;
        if (uU >= 0)
          do {
            const FU = this._ctxStack[uU--],
              tU = FU.ns2prefix?.get(UU);
            if (tU) return tU
          } while (uU >= 0)
      }
      _escText(UU) {
        return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(UU) {
        return this._escText(UU).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(UU, uU) {
        if (UU) return UU === Dp.Xmlns;
        const FU = uU.length,
          tU = Dp.Xmlns.length;
        return FU >= tU && (uU.startsWith(Dp.Xmlns) && (uU.length == tU || uU[tU] == Dp.Semicolon))
      }
      _registerNamespace(UU, uU, FU) {
        if (uU === Dp.Xml || uU === Dp.Xmlns) throw new Error(`reserved prefix '${uU}'`);
        const tU = UU.prefix2ns.get(uU);
        if (tU && tU !== FU) throw new Error(`prefix '${uU}' already bound to a different namespace`);
        UU.ns2prefix.get(FU) || UU.ns2prefix.set(FU, uU), UU.prefix2ns.set(uU, FU)
      }
      _allocPrefix(UU) {
        let uU = 1;
        for (;;) {
          const FU = "ns" + uU++;
          if (!UU.prefix2ns.has(FU)) return FU
        }
      }
      _ensurePrefixDeclared(UU, uU) {
        const FU = this._lookupPrefix(uU);
        if (FU) return FU;
        if (UU.closed) throw new Error(`can not declare namespace after start tag closed for <${UU.name}>`);
        const tU = this._allocPrefix(UU);
        return this._writeAttStr(`${Dp.Xmlns}:${tU}`, uU), this._registerNamespace(UU, tU, uU), tU
      }
      _closeOpenTagIfNeeded(UU) {
        UU.closed || (this._w.write(Dp.CloseTag), UU.closed = !0)
      }
    }
    un.Context = class {
      constructor(UU, uU) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = uU
      }
    };
    class Fn {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        if (0 === uU.length) return this;
        const tU = uU.join("");
        return this._chunks.push(tU), this.count += tU.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class tn {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = UU, this._opts = uU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        if (0 === uU.length) return this;
        const tU = uU.join("");
        if (0 === tU.length) return this;
        this._pending += tU, this._pendingChars += tU.length;
        const aU = this._opts.flushChars ?? 65536;
        return this._pendingChars >= aU && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const UU = this._encoder.encode(this._pending);
        return this._sink.push(UU), this.count += UU.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const an = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      gn = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var pn, nn;
    ! function(UU) {
      UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
    }(pn || (pn = {})),
    function(UU) {
      UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
    }(nn || (nn = {}));
    const Nn = "http://schemas.openxmlformats.org/package/2006/content-types",
      dn = "http://schemas.openxmlformats.org/package/2006/relationships";
    var An;
    ! function(UU) {
      UU.Relationships = "application/vnd.openxmlformats-package.relationships+xml", UU.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", UU.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", UU.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", UU.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", UU.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", UU.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", UU.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", UU.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", UU.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", UU.Png = "image/png", UU.Jpeg = "image/jpeg", UU.Tiff = "image/tiff", UU.Xml = "application/xml"
    }(An || (An = {}));
    const Wn = "_rels/",
      Kn = "3D/",
      xn = "3dmodel.model",
      Ln = ".rels",
      en = "[Content_Types].xml";
    class bn {
      static IsKnown(UU) {
        return bn.Known.has(UU)
      }
      static IsThreeDimModel(UU) {
        return UU === bn.ThreeDimModel
      }
    }
    bn.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", bn.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", bn.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", bn.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", bn.Known = new Set([bn.ThreeDimModel, bn.Thumbnail, bn.PrintTicket, bn.MustPreserve]);
    let qn = (() => {
        let UU, uU, FU = [Zp({
            ns: Nn,
            name: "Types"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.items = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfContentTypes"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      Cn = (() => {
        let UU, uU, FU, tU, aU = [Zp({
            ns: Nn,
            name: "Default"
          })],
          gU = [],
          pU = [],
          nU = [],
          NU = [],
          dU = [];
        uU = class {
          constructor(UU, uU) {
            this.ext = (0, hU.l)(this, pU, void 0), this.ct = ((0, hU.l)(this, nU), (0, hU.l)(this, NU, void 0)), (0, hU.l)(this, dU), this.ext = UU, this.ct = uU
          }
        };
        return (0, hU.n)(uU, "ThreeMfContentType"), (() => {
          const AU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: {
              ns: Nn,
              name: "Extension"
            }
          })], tU = [Qp({
            name: {
              ns: Nn,
              name: "ContentType"
            }
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: UU => "ext" in UU,
              get: UU => UU.ext,
              set: (UU, uU) => {
                UU.ext = uU
              }
            },
            metadata: AU
          }, pU, nU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: UU => "ct" in UU,
              get: UU => UU.ct,
              set: (UU, uU) => {
                UU.ct = uU
              }
            },
            metadata: AU
          }, NU, dU), (0, hU.j)(null, UU = {
            value: uU
          }, aU, {
            kind: "class",
            name: uU.name,
            metadata: AU
          }, null, gU), uU = UU.value, AU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AU
          }), (0, hU.l)(uU, gU)
        })(), uU
      })(),
      vn = (() => {
        let UU, uU, FU = [Zp({
            ns: dn,
            name: "Relationships"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.items = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfRelationships"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      sn = (() => {
        let UU, uU, FU, tU, aU, gU = [Zp({
            ns: dn,
            name: "Relationship"
          })],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        uU = class {
          constructor(UU, uU, FU) {
            this.id = (0, hU.l)(this, nU, void 0), this.type = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.target = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), (0, hU.l)(this, WU), this.id = UU, this.type = uU, this.target = FU
          }
        };
        return (0, hU.n)(uU, "ThreeMfRelationship"), (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "Id"
          })], tU = [Qp({
            name: "Type"
          })], aU = [Qp({
            name: "Target"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: UU => "id" in UU,
              get: UU => UU.id,
              set: (UU, uU) => {
                UU.id = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: UU => "type" in UU,
              get: UU => UU.type,
              set: (UU, uU) => {
                UU.type = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: UU => "target" in UU,
              get: UU => UU.target,
              set: (UU, uU) => {
                UU.target = uU
              }
            },
            metadata: KU
          }, oU, WU), (0, hU.j)(null, UU = {
            value: uU
          }, gU, {
            kind: "class",
            name: uU.name,
            metadata: KU
          }, null, pU), uU = UU.value, KU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          }), (0, hU.l)(uU, pU)
        })(), uU
      })();
    class Gn {
      constructor(UU, uU, FU) {
        this.contentTypes = UU, this.relationships = uU, this.model = FU
      }
    }
    class Pn {
      static Zero() {
        return new Pn([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(UU) {
        this.values = UU
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class hn {
      constructor(UU) {
        this.o = UU, this._f = new Tp(UU)
      }
      toString(UU) {
        return UU.values.map((UU => this._f.toString(UU))).join(" ")
      }
    }
    let En = (() => {
        let UU, uU, FU, tU, aU, gU = [Zp({
            ns: an,
            name: "model"
          })],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        uU = class {
          constructor() {
            this.unit = (0, hU.l)(this, nU, pn.millimeter), this.requiredextensions = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.recommendedextensions = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), this.metadata = (0, hU.l)(this, WU)
          }
        };
        return (0, hU.n)(uU, "ThreeMfModel"), (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "unit"
          })], tU = [Qp({
            name: "requiredextensions"
          })], aU = [Qp({
            name: "recommendedextensions"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: UU => "unit" in UU,
              get: UU => UU.unit,
              set: (UU, uU) => {
                UU.unit = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: UU => "requiredextensions" in UU,
              get: UU => UU.requiredextensions,
              set: (UU, uU) => {
                UU.requiredextensions = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: UU => "recommendedextensions" in UU,
              get: UU => UU.recommendedextensions,
              set: (UU, uU) => {
                UU.recommendedextensions = uU
              }
            },
            metadata: KU
          }, oU, WU), (0, hU.j)(null, UU = {
            value: uU
          }, gU, {
            kind: "class",
            name: uU.name,
            metadata: KU
          }, null, pU), uU = UU.value, KU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          })
        })(), uU.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, hU.l)(uU, pU), uU
      })(),
      yn = (() => {
        let UU, uU, FU, tU, aU, gU = [Zp({
            ns: an,
            name: "meta"
          })],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        uU = class {
          constructor(UU, uU, FU, tU) {
            this.name = (0, hU.l)(this, nU, void 0), this.preserve = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.type = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), this.value = (0, hU.l)(this, WU), this.name = UU, this.value = uU, this.preserve = FU, this.type = tU
          }
        };
        return (0, hU.n)(uU, "ThreeMfMeta"), (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "name"
          })], tU = [Qp({
            name: "preserve"
          })], aU = [Qp({
            name: "type"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name,
              set: (UU, uU) => {
                UU.name = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: UU => "preserve" in UU,
              get: UU => UU.preserve,
              set: (UU, uU) => {
                UU.preserve = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: UU => "type" in UU,
              get: UU => UU.type,
              set: (UU, uU) => {
                UU.type = uU
              }
            },
            metadata: KU
          }, oU, WU), (0, hU.j)(null, UU = {
            value: uU
          }, gU, {
            kind: "class",
            name: uU.name,
            metadata: KU
          }, null, pU), uU = UU.value, KU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          }), (0, hU.l)(uU, pU)
        })(), uU
      })(),
      cn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "metadatagroup"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfMetadataGroup"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      zn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "resources"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.object = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfResources"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      Jn = (() => {
        let UU, uU, FU, tU, aU, gU, pU, nU, NU, dU = [Zp({
            ns: an,
            name: "object"
          })],
          AU = [],
          oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [],
          bU = [],
          qU = [],
          CU = [],
          vU = [],
          iU = [],
          sU = [],
          GU = [],
          PU = [];
        uU = class {
          constructor(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nn.model;
            this.id = (0, hU.l)(this, oU, void 0), this.type = ((0, hU.l)(this, WU), (0, hU.l)(this, KU, void 0)), this.thumbnail = ((0, hU.l)(this, xU), (0, hU.l)(this, LU, void 0)), this.partnumber = ((0, hU.l)(this, eU), (0, hU.l)(this, bU, void 0)), this.name = ((0, hU.l)(this, qU), (0, hU.l)(this, CU, void 0)), this.pid = ((0, hU.l)(this, vU), (0, hU.l)(this, iU, void 0)), this.pindex = ((0, hU.l)(this, sU), (0, hU.l)(this, GU, void 0)), this.metadatagroup = (0, hU.l)(this, PU), this.id = UU, this.type = uU
          }
        };
        return (0, hU.n)(uU, "ThreeMfObject"), (() => {
          const EU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "id"
          })], tU = [Qp({
            name: "type"
          })], aU = [Qp({
            name: "thumbnail"
          })], gU = [Qp({
            name: "partnumber"
          })], pU = [Qp({
            name: "name"
          })], nU = [Qp({
            name: "pid"
          })], NU = [Qp({
            name: "pindex"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: UU => "id" in UU,
              get: UU => UU.id,
              set: (UU, uU) => {
                UU.id = uU
              }
            },
            metadata: EU
          }, oU, WU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: UU => "type" in UU,
              get: UU => UU.type,
              set: (UU, uU) => {
                UU.type = uU
              }
            },
            metadata: EU
          }, KU, xU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: UU => "thumbnail" in UU,
              get: UU => UU.thumbnail,
              set: (UU, uU) => {
                UU.thumbnail = uU
              }
            },
            metadata: EU
          }, LU, eU), (0, hU.j)(null, null, gU, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: UU => "partnumber" in UU,
              get: UU => UU.partnumber,
              set: (UU, uU) => {
                UU.partnumber = uU
              }
            },
            metadata: EU
          }, bU, qU), (0, hU.j)(null, null, pU, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name,
              set: (UU, uU) => {
                UU.name = uU
              }
            },
            metadata: EU
          }, CU, vU), (0, hU.j)(null, null, nU, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: UU => "pid" in UU,
              get: UU => UU.pid,
              set: (UU, uU) => {
                UU.pid = uU
              }
            },
            metadata: EU
          }, iU, sU), (0, hU.j)(null, null, NU, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: UU => "pindex" in UU,
              get: UU => UU.pindex,
              set: (UU, uU) => {
                UU.pindex = uU
              }
            },
            metadata: EU
          }, GU, PU), (0, hU.j)(null, UU = {
            value: uU
          }, dU, {
            kind: "class",
            name: uU.name,
            metadata: EU
          }, null, AU), uU = UU.value, EU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: EU
          }), (0, hU.l)(uU, AU)
        })(), uU
      })(),
      Sn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "mesh"
          })],
          tU = [];
        uU = class {
          constructor(UU, uU) {
            this.vertices = UU ?? new Zn, this.triangles = uU ?? new Qn
          }
        };
        return (0, hU.n)(uU, "ThreeMfMesh"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      Zn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "vertices"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfVertices"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      jn = (() => {
        let UU, uU, FU, tU, aU, gU = [Zp({
            ns: an,
            name: "vertex"
          })],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        uU = class {
          constructor() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, hU.l)(this, nU, void 0), this.y = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.z = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), (0, hU.l)(this, WU), this.x = UU, this.y = uU, this.z = FU
          }
        };
        return (0, hU.n)(uU, "ThreeMfVertex"), (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "x"
          })], tU = [Qp({
            name: "y"
          })], aU = [Qp({
            name: "z"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: UU => "x" in UU,
              get: UU => UU.x,
              set: (UU, uU) => {
                UU.x = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: UU => "y" in UU,
              get: UU => UU.y,
              set: (UU, uU) => {
                UU.y = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: UU => "z" in UU,
              get: UU => UU.z,
              set: (UU, uU) => {
                UU.z = uU
              }
            },
            metadata: KU
          }, oU, WU), (0, hU.j)(null, UU = {
            value: uU
          }, gU, {
            kind: "class",
            name: uU.name,
            metadata: KU
          }, null, pU), uU = UU.value, KU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          }), (0, hU.l)(uU, pU)
        })(), uU
      })(),
      Qn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "triangles"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfTriangles"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      rn = (() => {
        let UU, uU, FU, tU, aU, gU, pU, nU, NU, dU = [Zp({
            ns: an,
            name: "triangle"
          })],
          AU = [],
          oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [],
          bU = [],
          qU = [],
          CU = [],
          vU = [],
          iU = [],
          sU = [],
          GU = [],
          PU = [];
        uU = class {
          constructor(UU, uU, FU) {
            this.v1 = (0, hU.l)(this, oU, void 0), this.v2 = ((0, hU.l)(this, WU), (0, hU.l)(this, KU, void 0)), this.v3 = ((0, hU.l)(this, xU), (0, hU.l)(this, LU, void 0)), this.p1 = ((0, hU.l)(this, eU), (0, hU.l)(this, bU, void 0)), this.p2 = ((0, hU.l)(this, qU), (0, hU.l)(this, CU, void 0)), this.p3 = ((0, hU.l)(this, vU), (0, hU.l)(this, iU, void 0)), this.pid = ((0, hU.l)(this, sU), (0, hU.l)(this, GU, void 0)), (0, hU.l)(this, PU), this.v1 = UU, this.v2 = uU, this.v3 = FU
          }
        };
        return (0, hU.n)(uU, "ThreeMfTriangle"), (() => {
          const EU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "v1"
          })], tU = [Qp({
            name: "v2"
          })], aU = [Qp({
            name: "v3"
          })], gU = [Qp({
            name: "p1"
          })], pU = [Qp({
            name: "p2"
          })], nU = [Qp({
            name: "p3"
          })], NU = [Qp({
            name: "pid"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: UU => "v1" in UU,
              get: UU => UU.v1,
              set: (UU, uU) => {
                UU.v1 = uU
              }
            },
            metadata: EU
          }, oU, WU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: UU => "v2" in UU,
              get: UU => UU.v2,
              set: (UU, uU) => {
                UU.v2 = uU
              }
            },
            metadata: EU
          }, KU, xU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: UU => "v3" in UU,
              get: UU => UU.v3,
              set: (UU, uU) => {
                UU.v3 = uU
              }
            },
            metadata: EU
          }, LU, eU), (0, hU.j)(null, null, gU, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: UU => "p1" in UU,
              get: UU => UU.p1,
              set: (UU, uU) => {
                UU.p1 = uU
              }
            },
            metadata: EU
          }, bU, qU), (0, hU.j)(null, null, pU, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: UU => "p2" in UU,
              get: UU => UU.p2,
              set: (UU, uU) => {
                UU.p2 = uU
              }
            },
            metadata: EU
          }, CU, vU), (0, hU.j)(null, null, nU, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: UU => "p3" in UU,
              get: UU => UU.p3,
              set: (UU, uU) => {
                UU.p3 = uU
              }
            },
            metadata: EU
          }, iU, sU), (0, hU.j)(null, null, NU, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: UU => "pid" in UU,
              get: UU => UU.pid,
              set: (UU, uU) => {
                UU.pid = uU
              }
            },
            metadata: EU
          }, GU, PU), (0, hU.j)(null, UU = {
            value: uU
          }, dU, {
            kind: "class",
            name: uU.name,
            metadata: EU
          }, null, AU), uU = UU.value, EU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: EU
          }), (0, hU.l)(uU, AU)
        })(), uU
      })(),
      In = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "components"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.component = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfComponents"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      kn = (() => {
        let UU, uU, FU, tU, aU = [Zp({
            ns: an,
            name: "component"
          })],
          gU = [],
          pU = [],
          nU = [],
          NU = [],
          dU = [];
        uU = class {
          constructor(UU, uU) {
            this.objectid = (0, hU.l)(this, pU, void 0), this.transform = ((0, hU.l)(this, nU), (0, hU.l)(this, NU, void 0)), (0, hU.l)(this, dU), this.objectid = UU, this.transform = uU
          }
        };
        return (0, hU.n)(uU, "ThreeMfComponent"), (() => {
          const AU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "objectid"
          })], tU = [Qp({
            name: "transform",
            formatter: hn
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: UU => "objectid" in UU,
              get: UU => UU.objectid,
              set: (UU, uU) => {
                UU.objectid = uU
              }
            },
            metadata: AU
          }, pU, nU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: UU => "transform" in UU,
              get: UU => UU.transform,
              set: (UU, uU) => {
                UU.transform = uU
              }
            },
            metadata: AU
          }, NU, dU), (0, hU.j)(null, UU = {
            value: uU
          }, aU, {
            kind: "class",
            name: uU.name,
            metadata: AU
          }, null, gU), uU = UU.value, AU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AU
          }), (0, hU.l)(uU, gU)
        })(), uU
      })(),
      Bn = (() => {
        let UU, uU, FU, tU = [Zp({
            ns: an,
            name: "basematerials"
          })],
          aU = [],
          gU = [],
          pU = [];
        uU = class {
          constructor(UU) {
            this.id = (0, hU.l)(this, gU, void 0), this.base = ((0, hU.l)(this, pU), []), this.id = UU
          }
        };
        return (0, hU.n)(uU, "ThreeMfBaseMaterials"), (() => {
          const nU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "id"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: UU => "id" in UU,
              get: UU => UU.id,
              set: (UU, uU) => {
                UU.id = uU
              }
            },
            metadata: nU
          }, gU, pU), (0, hU.j)(null, UU = {
            value: uU
          }, tU, {
            kind: "class",
            name: uU.name,
            metadata: nU
          }, null, aU), uU = UU.value, nU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nU
          }), (0, hU.l)(uU, aU)
        })(), uU
      })(),
      Mn = (() => {
        let UU, uU, FU, tU, aU = [Zp({
            ns: an,
            name: "base"
          })],
          gU = [],
          pU = [],
          nU = [],
          NU = [],
          dU = [];
        uU = class {
          constructor(UU, uU) {
            this.name = (0, hU.l)(this, pU, void 0), this.displaycolor = ((0, hU.l)(this, nU), (0, hU.l)(this, NU, void 0)), (0, hU.l)(this, dU), this.name = UU, this.displaycolor = uU
          }
        };
        return (0, hU.n)(uU, "ThreeMfBase"), (() => {
          const AU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "name"
          })], tU = [Qp({
            name: "displaycolor"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name,
              set: (UU, uU) => {
                UU.name = uU
              }
            },
            metadata: AU
          }, pU, nU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: UU => "displaycolor" in UU,
              get: UU => UU.displaycolor,
              set: (UU, uU) => {
                UU.displaycolor = uU
              }
            },
            metadata: AU
          }, NU, dU), (0, hU.j)(null, UU = {
            value: uU
          }, aU, {
            kind: "class",
            name: uU.name,
            metadata: AU
          }, null, gU), uU = UU.value, AU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AU
          }), (0, hU.l)(uU, gU)
        })(), uU
      })(),
      Xn = (() => {
        let UU, uU, FU = [Zp({
            ns: an,
            name: "build"
          })],
          tU = [];
        uU = class {
          constructor() {
            this.item = []
          }
        };
        return (0, hU.n)(uU, "ThreeMfBuild"), (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hU.j)(null, UU = {
            value: uU
          }, FU, {
            kind: "class",
            name: uU.name,
            metadata: aU
          }, null, tU), uU = UU.value, aU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          }), (0, hU.l)(uU, tU)
        })(), uU
      })(),
      Rn = (() => {
        let UU, uU, FU, tU, aU, gU = [Zp({
            ns: an,
            name: "item"
          })],
          pU = [],
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        uU = class {
          constructor(UU, uU, FU) {
            this.objectid = (0, hU.l)(this, nU, void 0), this.transform = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.partnumber = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), this.metadatagroup = (0, hU.l)(this, WU), this.objectid = UU, this.transform = uU, this.partnumber = FU
          }
        };
        return (0, hU.n)(uU, "ThreeMfItem"), (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FU = [Qp({
            name: "objectid"
          })], tU = [Qp({
            name: "transform",
            formatter: hn
          })], aU = [Qp({
            name: "partnumber"
          })], (0, hU.j)(null, null, FU, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: UU => "objectid" in UU,
              get: UU => UU.objectid,
              set: (UU, uU) => {
                UU.objectid = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, hU.j)(null, null, tU, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: UU => "transform" in UU,
              get: UU => UU.transform,
              set: (UU, uU) => {
                UU.transform = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, hU.j)(null, null, aU, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: UU => "partnumber" in UU,
              get: UU => UU.partnumber,
              set: (UU, uU) => {
                UU.partnumber = uU
              }
            },
            metadata: KU
          }, oU, WU), (0, hU.j)(null, UU = {
            value: uU
          }, gU, {
            kind: "class",
            name: uU.name,
            metadata: KU
          }, null, pU), uU = UU.value, KU && Object.defineProperty(uU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          }), (0, hU.l)(uU, pU)
        })(), uU
      })();
    class fn {
      constructor(UU, uU) {
        this._object = new Jn(UU, uU)
      }
      withName(UU) {
        return this._object.name = UU, this
      }
      withThumbnail(UU) {
        return this._object.thumbnail = UU, this
      }
      withProperty(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = UU, this._object.id = uU, this
      }
      build() {
        return this._object
      }
      reset(UU, uU) {
        this._object = new Jn(UU, uU)
      }
    }
    class On extends fn {
      constructor(UU) {
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nn.model), this._object.content = new In
      }
      withComponent(UU, uU) {
        return this._object.content.component.push(new kn(UU, uU)), this
      }
    }
    class Tn extends fn {
      constructor(UU) {
        super(UU, nn.model)
      }
      withPostProcessHandlers(UU, uU) {
        return this._vh = UU, this._th = uU, this
      }
      withData(UU) {
        return this._object.content = this._buildMesh(UU), this
      }
      withMaterial(UU, uU) {
        return this._object.pid = UU, this._object.pindex = uU, this
      }
      _buildMesh(UU) {
        const uU = this._buildVertices(UU.positions),
          FU = this._buildTriangle(UU.indices);
        return new Sn(uU, FU)
      }
      _buildVertices(UU) {
        const uU = new Zn;
        if (UU)
          for (let FU = 0; FU < UU.length;) {
            const tU = UU[FU++],
              aU = UU[FU++],
              gU = UU[FU++];
            let pU = new jn(tU, aU, gU);
            this._vh && (pU = this._vh(pU)), uU.vertex.push(pU)
          }
        return uU
      }
      _buildTriangle(UU) {
        const uU = new Qn;
        if (UU)
          for (let FU = 0; FU < UU.length;) {
            const tU = UU[FU++],
              aU = UU[FU++],
              gU = UU[FU++];
            let pU = new rn(tU, aU, gU);
            this._th && (pU = this._th(pU)), uU.triangle.push(pU)
          }
        return uU
      }
    }
    class Hn {
      constructor(UU) {
        this._m = new Bn(UU)
      }
      withColor(UU, uU) {
        this._m.base = this._m.base ?? [];
        let FU = this._m.base.find((uU => uU.name.toLowerCase() === UU.toLowerCase()));
        return FU ? (FU.displaycolor = this._rgbaToHex(uU), this) : (FU = new Mn(UU, this._rgbaToHex(uU)), this._m.base.push(FU), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(UU) {
        const uU = UU => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(UU, 1 / 2.2)))),
          FU = uU(UU.r).toString(16).padStart(2, "0").toUpperCase(),
          tU = uU(UU.g).toString(16).padStart(2, "0").toUpperCase(),
          aU = uU(UU.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof UU.a) {
          return `#${FU}${tU}${aU}${Math.round(Math.min(255,Math.max(0,255*UU.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${FU}${tU}${aU}`
      }
    }
    class mn {
      constructor() {
        this._model = new En, this._objects = new Map
      }
      withMetaData(UU, uU, FU, tU) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new yn(UU, uU, FU, tU)), this
      }
      withMaterial(UU) {
        return UU instanceof Hn && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new zn, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
      }
      withMesh(UU) {
        return UU instanceof Tn && (UU = UU.build()), this._model.resources = this._model.resources ?? new zn, this._model.resources.object.push(UU), this
      }
      withComponents(UU) {
        return UU instanceof On && (UU = UU.build()), this._model.resources = this._model.resources ?? new zn, this._model.resources.object.push(UU), this
      }
      withBuild(UU, uU, FU) {
        return this._model.build = this._model.build ?? new Xn, this._model.build.item?.push(new Rn(UU, uU, FU)), this
      }
      withUnit(UU) {
        return this._model.unit = UU, this
      }
      reset() {
        return this._model = new En, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    mn.KnownMetaSet = new Set(En.KnownMeta.map((UU => UU.toLowerCase())));
    class wn {
      withContentType(UU) {
        this._cts || (this._cts = new qn);
        const uU = this._cts.items;
        return uU.some((uU => uU.ext === UU.ext && uU.ct === UU.ct)) || uU.push(UU), this
      }
      withRelationship(UU) {
        this._rs || (this._rs = new vn);
        const uU = this._rs.items;
        return uU.some((uU => uU.id === UU.id)) || uU.push(UU), this.withContentType(new Cn("rels", An.Relationships)), this
      }
      withModel(UU) {
        return UU instanceof mn && (UU = UU.build()), this._m = UU, this.withContentType(new Cn("model", An.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const UU = `${Kn}${xn}`;
        if (!this._rs) {
          const uU = `/${UU}`;
          this.withRelationship(new sn("rel0", bn.ThreeDimModel, uU))
        }
        return new Gn(this._cts, this._rs, this._m)
      }
    }
    class Yn {
      constructor(UU) {
        this._o = UU
      }
      get options() {
        return this._o
      }
      async serializeAsync(UU) {
        const uU = await this.ensureZipLibReadyAsync();
        if (!uU) return;
        const FU = uU.Zip,
          tU = uU.ZipDeflate;
        if (!FU || !tU) throw new Error("fflate Zip / ZipDeflate not available");
        const aU = function(UU, uU, FU) {
          const aU = new tU(uU, {
            level: 6
          });
          UU.add(aU);
          const gU = function(UU) {
              return {
                push: (uU, FU) => UU.push(uU, FU)
              }
            }(aU),
            pU = new tn(gU),
            nU = new un(pU).dec("1.0", "UTF-8");
          new Vp(nU).serialize(FU), pU.finish()
        };
        for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
        const NU = this.toDocument(...pU);
        if (!NU) return;
        const dU = new FU(UU);
        aU(dU, en, NU.contentTypes), aU(dU, `${Wn}${Ln}`, NU.relationships), aU(dU, `${Kn}${xn}`, NU.model), dU.end()
      }
      toDocument() {
        const UU = (new mn).withUnit(this._o?.unit ?? pn.millimeter);
        if (this.options.metadata)
          for (const aU in this.options.metadata) UU.withMetaData(aU, this.options.metadata[aU]);
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return (new wn).withModel(this.toModel(UU, ...FU)).build()
      }
    }
    class Vn {
      static async SerializeToMemoryAsync(UU) {
        const uU = new Array;
        let FU = 0;
        for (var tU = arguments.length, aU = new Array(tU > 1 ? tU - 1 : 0), gU = 1; gU < tU; gU++) aU[gU - 1] = arguments[gU];
        if (await UU.serializeAsync((function(UU, tU, aU) {
            uU.push(tU), FU += tU.length
          }), ...aU), !FU) return;
        const pU = new Uint8Array(FU);
        let nU = 0;
        for (const NU of uU) pU.set(NU, nU), nU += NU.length;
        return pU
      }
    }
    class Dn {}
    Dn.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class UN {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = UU, this._to = uU, this._step = FU, this._i = UU
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const UU = this._i;
        return this._i += this._step, UU
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class uN extends Yn {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...uN.DefaultOptions,
          ...UU
        })
      }
      toModel(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        FU = FU.filter((UU => UU instanceof At.b || UU instanceof KU.e));
        const aU = new UN,
          gU = UU,
          pU = new Map,
          nU = this.options.exportInstances ? [] : null;
        for (let NU = 0; NU < FU.length; NU++) {
          const UU = FU[NU];
          if (UU instanceof KU.e) {
            nU?.push(UU);
            continue
          }
          const uU = UU.name || `mesh${NU}`,
            tU = UU.getWorldMatrix(),
            dU = this._handleBabylonTo3mfMatrixTransformToRef(tU, Pn.Zero()),
            AU = UU.LJ;
          if (void 0 === AU) continue;
          const oU = 1 == AU.length;
          for (let FU = 0; FU < AU.length; FU++) {
            const tU = AU[FU],
              nU = this._extractSubMesh(UU, tU);
            if (nU) {
              const UU = oU ? `${uU}` : `${uU}_${FU}`,
                NU = new Tn(aU.next()).withData(nU).withName(UU).build();
              gU.withMesh(NU), gU.withBuild(NU.id, dU), pU.set(tU, NU)
            }
          }
        }
        if (nU && nU.length) {
          const UU = this._groupBy(nU, (UU => UU.rdU));
          for (const [uU, FU] of Array.from(UU.entries()))
            if (FU && FU.length)
              for (let UU = 0; UU < FU.length; UU++) {
                const tU = FU[UU].getWorldMatrix(),
                  aU = uU.LJ;
                for (let UU = 0; UU < aU.length; UU++) {
                  const uU = aU[UU],
                    FU = pU.get(uU);
                  FU && gU.withBuild(FU.id, this._handleBabylonTo3mfMatrixTransformToRef(tU, Pn.Zero()))
                }
              }
        }
        return gU.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const UU = globalThis;
          return UU.fflate || await aU.Tools.LoadScriptAsync(Dn.FFLATEUrl), UU.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(UU, uU) {
        const FU = UU.WpU();
        if (!FU) return;
        const tU = UU.getVerticesData(uN._PositionKind);
        if (!tU) return;
        if (0 == uU.indexStart && uU.indexCount == FU.length) return {
          positions: tU,
          indices: FU
        };
        const aU = uU.indexStart,
          gU = new Map,
          pU = [],
          nU = new Uint32Array(uU.indexCount);
        for (let NU = 0; NU < uU.indexCount; NU++) {
          const UU = FU[aU + NU];
          let uU = gU.get(UU);
          if (void 0 === uU) {
            uU = gU.size, gU.set(UU, uU);
            const FU = 3 * UU;
            pU.push(tU[FU], tU[FU + 1], tU[FU + 2])
          }
          nU[NU] = uU
        }
        return {
          positions: new Float32Array(pU),
          indices: nU
        }
      }
      _groupBy(UU, uU) {
        const FU = new Map;
        for (const tU of UU) {
          const UU = uU(tU),
            aU = FU.get(UU);
          aU ? aU.push(tU) : FU.set(UU, [tU])
        }
        return FU
      }
      _handleBabylonTo3mfMatrixTransformToRef(UU, uU) {
        const FU = UU.multiplyToRef(uN._R_BJS_TO_3MF, kU.e.Zero()).m;
        return uU.values = [FU[0], FU[1], FU[2], FU[4], FU[5], FU[6], FU[8], FU[9], FU[10], FU[12], FU[13], FU[14]], uU
      }
    }
    uN.DefaultOptions = {
      unit: pn.meter,
      exportInstances: !1
    }, uN._PositionKind = "position", uN._R_BJS_TO_3MF = kU.e.RotationX(Math.PI / 2).multiply(kU.e.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);