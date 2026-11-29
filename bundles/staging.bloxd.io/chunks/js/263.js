export const id = 263;
export const ids = [263, 268];
export const modules = {
  54229: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(54158),
      aX = CX(41962);
    let nX = !1;

    function AX() {
      nX || (nX = !0, aX.c.prototype._sphericalPolynomialTargetSize = 0, aX.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aX.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = fX.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((XX => {
              this._texture._sphericalPolynomial = XX, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(XX) {
          this._texture && (this._texture._sphericalPolynomial = XX)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  38657: (XX, RX, CX) => {
    CX.d(RX, {
      Color3: () => fX.b,
      d: () => fX.d
    });
    var fX = CX(38664);
    (0, fX.h)()
  },
  39261: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(39263);
    class aX {
      static GetPlanes(XX) {
        const RX = [];
        for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
        return aX.GetPlanesToRef(XX, RX), RX
      }
      static GetNearPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
      }
      static GetFarPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
      }
      static GetLeftPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
      }
      static GetRightPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
      }
      static GetTopPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
      }
      static GetBottomPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
      }
      static GetPlanesToRef(XX, RX) {
        aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
      }
      static IsPointInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; CX++)
          if (RX[CX].dotCoordinate(XX) < 0) return !1;
        return !0
      }
    }
  },
  39263: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX, aX) {
        this.normal = new fX.r(XX, RX, CX), this.d = aX
      }
      CaX() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let XX = this.normal.getHashCode();
        return XX = 397 * XX ^ this.d, XX
      }
      normalize() {
        const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RX = 0;
        return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
      }
      transform(XX) {
        const RX = aX._TmpMatrix;
        XX.invertToRef(RX);
        const CX = RX.m,
          fX = this.normal.x,
          nX = this.normal.y,
          AX = this.normal.z,
          oX = this.d,
          iX = fX * CX[0] + nX * CX[1] + AX * CX[2] + oX * CX[3],
          LX = fX * CX[4] + nX * CX[5] + AX * CX[6] + oX * CX[7],
          cX = fX * CX[8] + nX * CX[9] + AX * CX[10] + oX * CX[11],
          dX = fX * CX[12] + nX * CX[13] + AX * CX[14] + oX * CX[15];
        return new aX(iX, LX, cX, dX)
      }
      dotCoordinate(XX) {
        return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
      }
      copyFromPoints(XX, RX, CX) {
        const fX = RX.x - XX.x,
          aX = RX.y - XX.y,
          nX = RX.z - XX.z,
          AX = CX.x - XX.x,
          oX = CX.y - XX.y,
          iX = CX.z - XX.z,
          LX = aX * iX - nX * oX,
          cX = nX * AX - fX * iX,
          dX = fX * oX - aX * AX,
          hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
        let PX;
        return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
      }
      isFrontFacingTo(XX, RX) {
        return fX.r.Dot(this.normal, XX) <= RX
      }
      signedDistanceTo(XX) {
        return fX.r.Dot(XX, this.normal) + this.d
      }
      static FromArray(XX) {
        return new aX(XX[0], XX[1], XX[2], XX[3])
      }
      static FromPoints(XX, RX, CX) {
        const fX = new aX(0, 0, 0, 0);
        return fX.copyFromPoints(XX, RX, CX), fX
      }
      static FromPositionAndNormal(XX, RX) {
        const CX = new aX(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(XX, RX, CX)
      }
      static FromPositionAndNormalToRef(XX, RX, CX) {
        return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
      }
      static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
        const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
        return fX.r.Dot(CX, RX) + aX
      }
    }
    aX._TmpMatrix = fX.b.Identity()
  },
  38542: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Matrix: () => fX.b,
      Quaternion: () => fX.f,
      RegisterMathVector: () => fX.j,
      TmpVectors: () => fX.m,
      Vector2: () => fX.n,
      tG: () => fX.r,
      Vector4: () => fX.t
    });
    var fX = CX(38547);
    (0, fX.j)()
  },
  39618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX, fX) {
        this.x = XX, this.y = RX, this.width = CX, this.height = fX
      }
      toGlobal(XX, RX) {
        return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
      }
      toGlobalToRef(XX, RX, CX) {
        return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
      }
      clone() {
        return new fX(this.x, this.y, this.width, this.height)
      }
    }
  },
  54158: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(41958),
      AX = CX(38552),
      oX = CX(38664);
    class iX {
      constructor(XX, RX, CX, fX) {
        this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
      }
    }
    class LX {
      static _NearestPow2Floor(XX) {
        return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(XX) {
        if (!XX.isCube) return null;
        XX.Bx()?.gG().flushFramebuffer();
        const RX = XX.getSize().width,
          CX = XX._sphericalPolynomialTargetSize,
          fX = CX > 0 ? this._NearestPow2Floor(CX) : 0,
          aX = !XX.noMipmap && !0 === XX._texture?.generateMipMaps,
          nX = fX > 0 && fX < RX && aX,
          AX = nX ? Math.max(0, Math.round(Math.log2(RX / fX))) : 0,
          oX = nX ? Math.max(1, Math.floor(RX / Math.pow(2, AX))) : RX,
          iX = XX.readPixels(0, AX, void 0, !1),
          LX = XX.readPixels(1, AX, void 0, !1);
        let cX, dX;
        XX.isRenderTarget ? (cX = XX.readPixels(3, AX, void 0, !1), dX = XX.readPixels(2, AX, void 0, !1)) : (cX = XX.readPixels(2, AX, void 0, !1), dX = XX.readPixels(3, AX, void 0, !1));
        const hX = XX.readPixels(4, AX, void 0, !1),
          PX = XX.readPixels(5, AX, void 0, !1),
          GX = XX.gammaSpace,
          NX = fX > 0 && fX < RX && !nX;
        return new Promise((XX => {
          Promise.all([LX, iX, cX, dX, hX, PX]).then((CX => {
            let [aX, nX, AX, iX, LX, cX] = CX, dX = oX;
            if (NX) {
              const XX = 4;
              aX = this._DownsampleFace(aX, RX, fX, XX), nX = this._DownsampleFace(nX, RX, fX, XX), AX = this._DownsampleFace(AX, RX, fX, XX), iX = this._DownsampleFace(iX, RX, fX, XX), LX = this._DownsampleFace(LX, RX, fX, XX), cX = this._DownsampleFace(cX, RX, fX, XX), dX = fX
            }
            const hX = {
              size: dX,
              right: nX,
              left: aX,
              up: AX,
              down: iX,
              front: LX,
              back: cX,
              format: 5,
              type: aX instanceof Float32Array ? 1 : 0,
              gammaSpace: GX
            };
            XX(this.ConvertCubeMapToSphericalPolynomial(hX))
          }))
        }))
      }
      static _AreaElement(XX, RX) {
        return Math.atan2(XX * RX, Math.sqrt(XX * XX + RX * RX + 1))
      }
      static _DownsampleFace(XX, RX, CX, fX) {
        const aX = XX instanceof Float32Array ? XX : Float32Array.from(XX),
          nX = CX * CX * fX,
          AX = new Float32Array(nX),
          oX = RX / CX,
          iX = 1 / (oX * oX);
        for (let cX = 0; cX < CX; cX++) {
          const XX = Math.floor(cX * oX),
            nX = Math.floor((cX + 1) * oX);
          for (let LX = 0; LX < CX; LX++) {
            const dX = Math.floor(LX * oX),
              hX = Math.floor((LX + 1) * oX),
              PX = (cX * CX + LX) * fX;
            for (let CX = 0; CX < fX; CX++) {
              let oX = 0;
              for (let AX = XX; AX < nX; AX++)
                for (let XX = dX; XX < hX; XX++) oX += aX[(AX * RX + XX) * fX + CX];
              AX[PX + CX] = oX * iX
            }
          }
        }
        if (XX instanceof Float32Array) return AX;
        const LX = new(0, XX.constructor)(nX);
        for (let cX = 0; cX < nX; cX++) LX[cX] = AX[cX] + .5 | 0;
        return LX
      }
      static ConvertCubeMapToSphericalPolynomial(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = RX > 0 ? this._NearestPow2Floor(RX) : 0;
        if (CX > 0 && XX.size > CX) {
          const RX = 5 === XX.format ? 4 : 3,
            fX = ["right", "left", "up", "down", "front", "back"],
            aX = {};
          for (const nX of fX) aX[nX] = this._DownsampleFace(XX[nX], XX.size, CX, RX);
          XX = {
            ...XX,
            ...aX,
            size: CX
          }
        }
        const fX = new nX.b;
        let iX = 0;
        const LX = 2 / XX.size,
          cX = LX,
          dX = .5 * LX,
          hX = dX - 1;
        for (let nX = 0; nX < 6; nX++) {
          const RX = this._FileFaces[nX],
            CX = XX[RX.name];
          let PX = hX;
          const GX = 5 === XX.format ? 4 : 3;
          for (let nX = 0; nX < XX.size; nX++) {
            let NX = hX;
            for (let cX = 0; cX < XX.size; cX++) {
              const hX = RX.worldAxisForFileX.scale(NX).add(RX.worldAxisForFileY.scale(PX)).add(RX.worldAxisForNormal);
              hX.normalize();
              const eX = this._AreaElement(NX - dX, PX - dX) - this._AreaElement(NX - dX, PX + dX) - this._AreaElement(NX + dX, PX - dX) + this._AreaElement(NX + dX, PX + dX);
              let bX = CX[nX * XX.size * GX + cX * GX + 0],
                QX = CX[nX * XX.size * GX + cX * GX + 1],
                TX = CX[nX * XX.size * GX + cX * GX + 2];
              isNaN(bX) && (bX = 0), isNaN(QX) && (QX = 0), isNaN(TX) && (TX = 0), 0 === XX.type && (bX /= 255, QX /= 255, TX /= 255), XX.gammaSpace && (bX = Math.pow((0, aX.Clamp)(bX), AX.f), QX = Math.pow((0, aX.Clamp)(QX), AX.f), TX = Math.pow((0, aX.Clamp)(TX), AX.f));
              const uX = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const XX = Math.max(bX, QX, TX);
                if (XX > uX) {
                  const RX = uX / XX;
                  bX *= RX, QX *= RX, TX *= RX
                }
              } else bX = (0, aX.Clamp)(bX, 0, uX), QX = (0, aX.Clamp)(QX, 0, uX), TX = (0, aX.Clamp)(TX, 0, uX);
              const jX = new oX.b(bX, QX, TX);
              fX.addLight(hX, jX, eX), iX += eX, NX += LX
            }
            PX += cX
          }
        }
        const PX = 6 * (4 * Math.PI) / 6 / iX;
        return fX.scaleInPlace(PX), fX.convertIncidentRadianceToIrradiance(), fX.convertIrradianceToLambertianRadiance(), nX.c.FromHarmonics(fX)
      }
    }
    LX._FileFaces = [new iX("right", new fX.r(1, 0, 0), new fX.r(0, 0, -1), new fX.r(0, -1, 0)), new iX("left", new fX.r(-1, 0, 0), new fX.r(0, 0, 1), new fX.r(0, -1, 0)), new iX("up", new fX.r(0, 1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, 1)), new iX("down", new fX.r(0, -1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, -1)), new iX("front", new fX.r(0, 0, 1), new fX.r(1, 0, 0), new fX.r(0, -1, 0)), new iX("back", new fX.r(0, 0, -1), new fX.r(-1, 0, 0), new fX.r(0, -1, 0))], LX.MAX_HDRI_VALUE = 4096, LX.PRESERVE_CLAMPED_COLORS = !1
  },
  54019: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX.j,
      g: () => fX.r
    });
    var fX = CX(42016);
    (0, fX.u)()
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  54202: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(54192),
      aX = CX(54209);
    class nX {
      static ExpandRGBDTexture(XX) {
        const RX = XX._texture;
        if (!RX || !XX.isRGBD) return;
        const aX = RX.gG(),
          nX = aX.getCaps(),
          AX = RX.isReady;
        let oX = !1;
        nX.textureHalfFloatRender && nX.textureHalfFloatLinearFiltering ? (oX = !0, RX.type = 2) : nX.textureFloatRender && nX.textureFloatLinearFiltering && (oX = !0, RX.type = 1), oX && (RX.isReady = !1, RX._isRGBD = !1, RX.invertY = !1);
        const iX = async () => {
          const nX = aX.isWebGPU,
            AX = nX ? 1 : 0;
          RX.isReady = !1, nX ? await CX.e(661).then((() => CX(64902))) : await CX.e(643).then((() => CX(64907)));
          const oX = new fX.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aX, !1, void 0, RX.type, void 0, null, !1, void 0, AX);
          oX.externalTextureSamplerBinding = !0;
          const iX = aX.createRenderTargetTexture(RX.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: RX.samplingMode,
            type: RX.type,
            format: 5
          });
          oX.onEffectCreatedObservable.addOnce((CX => {
            CX.executeWhenCompiled((() => {
              oX.onApply = XX => {
                XX._bindTexture("textureSampler", RX), XX.setFloat2("scale", 1, 1)
              }, XX.Bx()?.postProcessManager.directRender([oX], iX, !0), aX.restoreDefaultFramebuffer(), aX._releaseTexture(RX), oX && oX.dispose(), iX._swapAndDie(RX), RX.isReady = !0
            }))
          }))
        };
        oX && (AX ? iX() : XX.onLoadObservable.addOnce(iX))
      }
      static async EncodeTextureToRGBD(XX, RX) {
        let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return RX.gG().isWebGPU ? await CX.e(662).then((() => CX(64921))) : await CX.e(644).then((() => CX(64918))), await (0, aX.e)("rgbdEncode", XX, RX, fX, 1, 5)
      }
    }
  },
  64765: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AsyncLoop: () => fX.b,
      RegisterTools: () => fX.f,
      Tools: () => fX.h,
      className: () => fX.l
    });
    var fX = CX(42064);
    (0, fX.f)()
  },
  54251: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    class fX {
      constructor(XX) {
        this._pendingActions = new Array, this._workerInfos = XX.map((XX => ({
          workerPromise: Promise.resolve(XX),
          idle: !0
        })))
      }
      dispose() {
        for (const XX of this._workerInfos) XX.workerPromise.then((XX => {
          XX.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(XX) {
        this._executeOnIdleWorker(XX) || this._pendingActions.push(XX)
      }
      _executeOnIdleWorker(XX) {
        for (const RX of this._workerInfos)
          if (RX.idle) return this._execute(RX, XX), !0;
        return !1
      }
      _execute(XX, RX) {
        XX.idle = !1, XX.workerPromise.then((CX => {
          RX(CX, (() => {
            const RX = this._pendingActions.shift();
            RX ? this._execute(XX, RX) : XX.idle = !0
          }))
        }))
      }
    }
    class aX extends fX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.DefaultOptions;
        super([]), this._maxWorkers = XX, this._createWorkerAsync = RX, this._options = CX
      }
      push(XX) {
        if (!this._executeOnIdleWorker(XX))
          if (this._workerInfos.length < this._maxWorkers) {
            const RX = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(RX), this._execute(RX, XX)
          } else this._pendingActions.push(XX)
      }
      _execute(XX, RX) {
        XX.timeoutId && (clearTimeout(XX.timeoutId), delete XX.timeoutId), super._execute(XX, ((CX, fX) => {
          RX(CX, (() => {
            fX(), XX.idle && (XX.timeoutId = setTimeout((() => {
              XX.workerPromise.then((XX => {
                XX.terminate()
              }));
              const RX = this._workerInfos.indexOf(XX); - 1 !== RX && this._workerInfos.splice(RX, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aX.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  64803: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AbstractThreeMfSerializer: () => ro,
      BVHExporter: () => MA,
      ContentTypeFileName: () => To,
      DefaultXmlSerializerFormatOptions: () => HA,
      DefaultXmlSerializerNumberOptions: () => wA,
      EXT_lights_area: () => Qa,
      EXT_mesh_gpu_instancing: () => qf,
      EXT_texture_avif: () => LA,
      EXT_texture_webp: () => nA,
      GLTF2Export: () => mf,
      GLTFData: () => LX,
      GetXmlFieldMeta: () => qA,
      GetXmlName: () => lA,
      IsQualifiedName: () => UA,
      KHR_draco_mesh_compression: () => rf,
      KHR_interactivity: () => da,
      KHR_lights_punctual: () => oa,
      KHR_materials_anisotropy: () => Sa,
      KHR_materials_clearcoat: () => pa,
      KHR_materials_coat: () => xa,
      KHR_materials_diffuse_roughness: () => qn,
      KHR_materials_diffuse_transmission: () => qa,
      KHR_materials_dispersion: () => Ia,
      KHR_materials_emissive_strength: () => Oa,
      KHR_materials_fuzz: () => Gn,
      KHR_materials_ior: () => ra,
      KHR_materials_iridescence: () => fn,
      KHR_materials_openpbr: () => wn,
      KHR_materials_sheen: () => Ln,
      KHR_materials_specular: () => Qn,
      KHR_materials_transmission: () => Sn,
      KHR_materials_unlit: () => pn,
      KHR_materials_volume: () => Un,
      KHR_materials_volume_scatter: () => kn,
      KHR_texture_basisu: () => RA,
      KHR_texture_transform: () => gn,
      Known3mfRelationshipTypes: () => uo,
      KnownI3mfContentType: () => Go,
      Matrix3d: () => Jo,
      MatrixFormatter: () => po,
      ModelFileName: () => bo,
      NumberFormatter: () => gA,
      OBJExport: () => AX,
      Object3dDirName: () => eo,
      OpenXmlContentTypesNamespace: () => ho,
      OpenXmlRelationshipsNamespace: () => Po,
      RegisterEXT_lights_area: () => ua,
      RegisterEXT_mesh_gpu_instancing: () => Yf,
      RegisterEXT_texture_avif: () => dA,
      RegisterEXT_texture_webp: () => oA,
      RegisterKHR_draco_mesh_compression: () => Ra,
      RegisterKHR_interactivity: () => Pa,
      RegisterKHR_lights_punctual: () => La,
      RegisterKHR_materials_anisotropy: () => Wa,
      RegisterKHR_materials_clearcoat: () => Va,
      RegisterKHR_materials_coat: () => ka,
      RegisterKHR_materials_diffuse_roughness: () => Dn,
      RegisterKHR_materials_diffuse_transmission: () => Ya,
      RegisterKHR_materials_dispersion: () => Ha,
      RegisterKHR_materials_emissive_strength: () => Ea,
      RegisterKHR_materials_fuzz: () => en,
      RegisterKHR_materials_ior: () => Rn,
      RegisterKHR_materials_iridescence: () => nn,
      RegisterKHR_materials_openpbr: () => sn,
      RegisterKHR_materials_sheen: () => dn,
      RegisterKHR_materials_specular: () => un,
      RegisterKHR_materials_transmission: () => Wn,
      RegisterKHR_materials_unlit: () => Vn,
      RegisterKHR_materials_volume: () => xn,
      RegisterKHR_materials_volume_scatter: () => vn,
      RegisterKHR_texture_basisu: () => fA,
      RegisterKHR_texture_transform: () => tn,
      RelationshipDirName: () => No,
      RelationshipFileName: () => Qo,
      ResolveFormatOptions: () => OA,
      ResolveNumberOptions: () => sA,
      STLExport: () => hA,
      ST_ObjectType: () => co,
      ST_Unit: () => Lo,
      StringXmlWriter: () => no,
      ThreeDimModelNamespace: () => oo,
      ThreeMf: () => Xi,
      ThreeMfBase: () => Do,
      ThreeMfBaseMaterials: () => Yo,
      ThreeMfBuild: () => Io,
      ThreeMfComponent: () => qo,
      ThreeMfComponents: () => Ko,
      ThreeMfComponentsBuilder: () => so,
      ThreeMfContentType: () => So,
      ThreeMfContentTypes: () => jo,
      ThreeMfDocument: () => Zo,
      ThreeMfDocumentBuilder: () => to,
      ThreeMfItem: () => wo,
      ThreeMfMaterialBuilder: () => go,
      ThreeMfMesh: () => xo,
      ThreeMfMeshBuilder: () => Oo,
      ThreeMfMeta: () => Vo,
      ThreeMfMetadataGroup: () => Mo,
      ThreeMfModel: () => Bo,
      ThreeMfModelBuilder: () => Eo,
      ThreeMfObject: () => Fo,
      ThreeMfObjectBuilder: () => Ho,
      ThreeMfRelationship: () => Wo,
      ThreeMfRelationships: () => zo,
      ThreeMfResources: () => Uo,
      ThreeMfSerializer: () => fi,
      ThreeMfSerializerGlobalConfiguration: () => Ri,
      ThreeMfTriangle: () => vo,
      ThreeMfTriangles: () => mo,
      ThreeMfVertex: () => ko,
      ThreeMfVertices: () => yo,
      ToQualifiedString: () => IA,
      TokenType: () => fo,
      TriangleSetsNamespace: () => io,
      USDZExportAsync: () => BA,
      Utf8XmlWriterToBytes: () => Ao,
      XmlAttr: () => vA,
      XmlBuilder: () => ao,
      XmlElem: () => KA,
      XmlIgnore: () => mA,
      XmlName: () => kA,
      XmlNameToParts: () => DA,
      XmlSerializer: () => Ro,
      _ConvertToGLTFPBRMetallicRoughness: () => ZC,
      _SolveMetallic: () => WC,
      __IGLTFExporterExtension: () => oX
    });
    var fX = CX(38542),
      aX = CX(64765),
      nX = CX(42258);
    class AX {
      static OBJ(XX, RX, CX, AX) {
        const oX = [];
        let iX = 1,
          LX = 1;
        RX && (CX || (CX = "mat"), oX.push("mtllib " + CX + ".mtl"));
        for (let cX = 0; cX < XX.length; cX++) {
          const CX = XX[cX],
            dX = CX.name || `mesh${cX}}`;
          oX.push(`o ${dX}`);
          let hX = null;
          if (AX) {
            const XX = CX.computeWorldMatrix(!0);
            hX = new fX.Matrix, XX.invertToRef(hX), CX.bakeTransformIntoVertices(XX)
          }
          if (RX) {
            const XX = CX.material;
            XX && oX.push("usemtl " + XX.id)
          }
          const PX = CX.geometry;
          if (!PX) {
            aX.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const GX = PX.getVerticesData("position"),
            NX = PX.getVerticesData("normal"),
            eX = PX.getVerticesData("uv"),
            bX = PX.laX();
          let QX = 0,
            TX = 0;
          if (!GX || !bX) {
            aX.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const uX = XX[0].Bx().useRightHandedSystem ? 1 : -1;
          for (let XX = 0; XX < GX.length; XX += 3) oX.push("v " + GX[XX] * uX + " " + GX[XX + 1] + " " + GX[XX + 2]), QX++;
          if (null != NX)
            for (let XX = 0; XX < NX.length; XX += 3) oX.push("vn " + NX[XX] * uX + " " + NX[XX + 1] + " " + NX[XX + 2]);
          if (null != eX)
            for (let XX = 0; XX < eX.length; XX += 2) oX.push("vt " + eX[XX] + " " + eX[XX + 1]), TX++;
          const jX = ["", "", ""],
            SX = (CX.material || CX.Bx().defaultMaterial)._getEffectiveOrientation(CX),
            [zX, WX] = SX === nX.e.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let XX = 0; XX < bX.length; XX += 3) {
            const RX = [String(bX[XX] + iX), String(bX[XX + zX] + iX), String(bX[XX + WX] + iX)],
              CX = [String(bX[XX] + LX), String(bX[XX + zX] + LX), String(bX[XX + WX] + LX)],
              fX = RX,
              aX = null != eX ? CX : jX,
              nX = null != NX ? RX : jX;
            oX.push("f " + fX[0] + "/" + aX[0] + "/" + nX[0] + " " + fX[1] + "/" + aX[1] + "/" + nX[1] + " " + fX[2] + "/" + aX[2] + "/" + nX[2])
          }
          AX && hX && CX.bakeTransformIntoVertices(hX), iX += QX, LX += TX
        }
        return oX.join("\n")
      }
      static MTL(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const CX = [],
          fX = XX.material;
        CX.push("newmtl " + RX), CX.push("  Ns " + fX.specularPower.toFixed(4)), CX.push("  Ni 1.5000"), CX.push("  d " + fX.alpha.toFixed(4)), CX.push("  Tr 0.0000"), CX.push("  Tf 1.0000 1.0000 1.0000"), CX.push("  illum 2"), CX.push("  Ka " + fX.ambientColor.r.toFixed(4) + " " + fX.ambientColor.g.toFixed(4) + " " + fX.ambientColor.b.toFixed(4)), CX.push("  Kd " + fX.diffuseColor.r.toFixed(4) + " " + fX.diffuseColor.g.toFixed(4) + " " + fX.diffuseColor.b.toFixed(4)), CX.push("  Ks " + fX.specularColor.r.toFixed(4) + " " + fX.specularColor.g.toFixed(4) + " " + fX.specularColor.b.toFixed(4)), CX.push("  Ke " + fX.emissiveColor.r.toFixed(4) + " " + fX.emissiveColor.g.toFixed(4) + " " + fX.emissiveColor.b.toFixed(4));
        fX.ambientTexture && CX.push("  map_Ka " + fX.ambientTexture.name), fX.diffuseTexture && CX.push("  map_Kd " + fX.diffuseTexture.name), fX.specularTexture && CX.push("  map_Ks " + fX.specularTexture.name), fX.bumpTexture && CX.push("  map_bump -imfchan z " + fX.bumpTexture.name), fX.opacityTexture && CX.push("  map_d " + fX.opacityTexture.name);
        return CX.join("\n")
      }
    }
    var oX = 0,
      iX = CX(54019);
    class LX {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const XX in this.files) {
          const RX = this.files[XX],
            CX = new Blob([RX], {
              type: (0, iX.e)(XX)
            });
          aX.Tools.Download(CX, XX)
        }
      }
    }
    var cX = CX(43178),
      dX = CX(43121),
      hX = CX(54006),
      PX = CX(43131),
      GX = CX(41789),
      NX = CX(38574),
      eX = CX(38657),
      bX = CX(38584);
    const QX = bX.HighestCommonFactor,
      TX = {
        ...bX,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: QX
      };
    var uX = CX(54209),
      jX = CX(43158),
      SX = CX(53970),
      zX = CX(53972),
      WX = CX(54226);
    (0, WX.RegisterDumpTools)();
    var ZX = CX(41969),
      JX = CX(41975),
      pX = CX(40278),
      BX = CX(42074),
      VX = CX(42447),
      MX = CX(54202);
    let UX = 0;
    const FX = (XX, RX, CX, fX) => {
        if (!XX[CX]) {
          const aX = XX.useDelayedTextureLoading;
          XX.useDelayedTextureLoading = !1;
          const nX = XX._blockEntityCollection;
          XX._blockEntityCollection = !1;
          const AX = VX.e.CreateFromBase64String(RX, fX + UX++, XX, !0, !1, VX.e.BILINEAR_SAMPLINGMODE);
          XX._blockEntityCollection = nX;
          const oX = XX.gG().getLoadedTexturesCache(),
            iX = oX.indexOf(AX.getInternalTexture()); - 1 !== iX && oX.splice(iX, 1), AX.isRGBD = !0, AX.wrapU = VX.e.CLAMP_ADDRESSMODE, AX.wrapV = VX.e.CLAMP_ADDRESSMODE, XX[CX] = AX, XX.useDelayedTextureLoading = aX, MX.c.ExpandRGBDTexture(AX);
          const LX = XX.gG().OG.add((() => {
            AX.isRGBD = !0;
            const RX = XX.onBeforeRenderObservable.add((() => {
              AX.isReady() && (XX.onBeforeRenderObservable.remove(RX), MX.c.ExpandRGBDTexture(AX))
            }))
          }));
          XX.vx.add((() => {
            XX.gG().OG.remove(LX)
          }))
        }
        return XX[CX]
      },
      xX = XX => FX(XX, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      yX = XX => FX(XX, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAF9UlEQVR4nGWVy64eVxGF16X27u7/HMcyuZGYAINwmTBigngBXoc34El4B0ZMGDJjFCExQUIKiRKZYBITHdvn/L1rF4P+c+yEUqmH9WmtrrWLkdB4C1/91h/9yn947D8+8CfdlBeGGAMtqwNd6K7VWAJrw9qwLtw2nDaernh6wKuHPD3S1Vs6vaPT97W9r/Wx1seKUWj7Uzz6vX79T//wF/Gbx/7rw/jsFB/39nlrX7q99LKrp5bJZXAtrqW1uJIncbNOXafBU+o0tZW28got0AJ3KACsE4OfYvmzfvDMb/+4//Td9snD9rfr9vHWnyz9361/1fpNLLde0mt5pTZ7a9pCm32SrqQTfZI3aqNXHAwvcAB4BPwnk/oMEcqX8eaz1t9cHjxs7133f5z6p2v/Ylme9eWmLbexjlhnrPBirz3WxWv30rw0L/Yi96PpDrcDcPMEfq+qvQCfsFF1blcv2js3vb2xLNd9O/XT1p8u/Vlfnvd+25bResXC6BFLj2WJpUdv7uEe0exGByPoOAC//BH+cgNqUjfkU4mOEetde+O2vf+y8br71Nva+9q/XpYXvZ97z9ardUXrra3RerQWrUU4myLk4AzYiADwJ+NRQ41i7MSNEBIcM5YR1+f21rnlXcPWtbVYW1/a7dL21mZvbK211lv01lpEtIi0MxTmFGzMAABAN6gF1CTPxI1gkXa5Z5xGPNrbfo6xB/bQubW9nXvkHtXDPfqIJd2bI+1mpZjmNK17QFuxDzhBJued8Fy0KLvcp7fpNzJuM3JE7daIWGKMqAylW0bLiHQ0e1ppTXEK8Qrwkzv8fUIua6oG553wQpRIme7lbfpBxm3GnoEMZ+wZlYGMlu6pNh1pT3nqALCEugCeAB2ohKqYk9hZd4JFS5ThDm/lB9N305nGtKfnNKZiqk23qZhySZOcYhHFewXfI54UMCBDOYlU3TMkSaYWaCtdwXu5yprOKUxrqk9FyUWXNKXiBfCNgucGboGAUBwUJzFYO3G+MCwFtdAn6K6UZZSyXCXBAUVdGCoS5IVxAcQNujAHKCiLLHJqDtWZh1GHV0Et8EYNqOABTUhglKJoyKBBgSwCBC6Ajz7Azz+GiJbwhFTkZCXnEM6EJcuHDmmlztCkBE2IkMGAAhQoSCBBvgYA0G6xN4DgLE5IU5iqZA1hJ8zDqCY2qktJHfEnZSpIk6bE++kEXwHUEBMCmBBBFzE5UzNZuyBRshlSSF0aEg6MaDHIgyFCPAqvA/YdIjTgQ3WBLNZkpWoQPnRIUljdGiIkHd9jumgeO0ESEI97cNTPJj6Z4ISOZh1JUSVLwiAs7pRp02aTypRUhwIzjvhfPCKF1wH/BTqwA5pQlnYyipgs6dDBQVncZatZaZUlsUxZYVq0jyfm8kNeBzz/Gu0ETrjABAURAoTJOVVJpDAoM3ZOc5olfmMK42CYMrRTAr6tIK6QiSA84VtIIEosslSTNYUkUxyS5aEDQ6tMmQ7YDMOmjziYx8E56oPEl8DdDgM2/BLeIJVw9CRSTClZg97ZrDl0BF6m49V0GTIZQL4CvNuxFj47w4ASmqUkAalYU+DBoIbK8hAG506aZTLonWFG0IMa1AAHXlegW9wFGuAJG97hhFkqiuCxUZyqSSWR5GCZHKxB7nSwDcZADHiACQ4eJ/Oot9+BvsaLQD2Hby9RUEEs1cUlcdKpmWKSQ2VyqAY56J0RiEEPOqHxXYv2W4yJuANWxBkBOKEGFcwyjlhMYdLJSjLJpA8FAxqMwXZRQA0wgdQ94Hcf4nqDFnQhBDcY5YJUIqSSpnxpRqone6ol+2Af7Il2MJJxnN/8lgIA8yWQUKItaBMRsGEdDIrQoYNTnGSyBqdZQSY16IEYaANOOKn/A+htXH+OdgLOiB1BBOEGCz5ejmO6JpGEeexVJTmohJNORqIlnVDyO4CvvsT2AGm0BVEHo0IMHeEooeQipzDFY5eSNcigLgwoGYlIKHF/ky9Z+xD/WrCfoQUuRCGAKBhlwIBRQvmSuykkMYHkqx7EAPK+/wdqEbWmfB0bfwAAAABJRU5ErkJggg==", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      kX = XX => FX(XX, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var mX = CX(42062),
      vX = CX(38547),
      KX = CX(42111),
      qX = CX(42256),
      lX = CX(42336);
    class YX extends qX.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let DX = (() => {
      var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX;
      let cX, dX, hX, PX, GX, NX, eX, bX, QX, TX = lX.d,
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [];
      return XX = class extends TX {
        get useEnergyConservation() {
          return (0, ZX.b)(this, RX, "f")
        }
        set useEnergyConservation(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, ZX.b)(this, CX, "f")
        }
        set useSmithVisibilityHeightCorrelated(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get useSphericalHarmonics() {
          return (0, ZX.b)(this, fX, "f")
        }
        set useSphericalHarmonics(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, ZX.b)(this, aX, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(XX) {
          (0, ZX.f)(this, aX, XX, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, ZX.b)(this, nX, "f")
        }
        set mixIblRadianceWithIrradiance(XX) {
          (0, ZX.f)(this, nX, XX, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, ZX.b)(this, AX, "f")
        }
        set useLegacySpecularEnergyConservation(XX) {
          (0, ZX.f)(this, AX, XX, "f")
        }
        get baseDiffuseModel() {
          return (0, ZX.b)(this, oX, "f")
        }
        set baseDiffuseModel(XX) {
          (0, ZX.f)(this, oX, XX, "f")
        }
        get dielectricSpecularModel() {
          return (0, ZX.b)(this, iX, "f")
        }
        set dielectricSpecularModel(XX) {
          (0, ZX.f)(this, iX, XX, "f")
        }
        get conductorSpecularModel() {
          return (0, ZX.b)(this, LX, "f")
        }
        set conductorSpecularModel(XX) {
          (0, ZX.f)(this, LX, XX, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(cX) {
          let dX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(cX, "PBRBRDF", 90, new YX, dX), this._useEnergyConservation = XX.DEFAULT_USE_ENERGY_CONSERVATION, RX.set(this, (0, ZX.k)(this, uX, XX.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, ZX.k)(this, jX), XX.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), CX.set(this, (0, ZX.k)(this, SX, XX.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, ZX.k)(this, zX), XX.DEFAULT_USE_SPHERICAL_HARMONICS), fX.set(this, (0, ZX.k)(this, WX, XX.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, ZX.k)(this, pX), XX.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), aX.set(this, (0, ZX.k)(this, BX, XX.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, ZX.k)(this, VX), XX.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), nX.set(this, (0, ZX.k)(this, MX, XX.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, ZX.k)(this, UX), XX.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), AX.set(this, (0, ZX.k)(this, FX, XX.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, ZX.k)(this, xX), XX.DEFAULT_DIFFUSE_MODEL), oX.set(this, (0, ZX.k)(this, yX, XX.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, ZX.k)(this, kX), XX.DEFAULT_DIELECTRIC_SPECULAR_MODEL), iX.set(this, (0, ZX.k)(this, mX, XX.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, ZX.k)(this, vX), XX.DEFAULT_CONDUCTOR_SPECULAR_MODEL), LX.set(this, (0, ZX.k)(this, KX, XX.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, ZX.k)(this, qX), this._internalMarkAllSubMeshesAsMiscDirty = cX._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(XX) {
          XX.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, XX.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, XX.SPHERICAL_HARMONICS = this._useSphericalHarmonics, XX.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, XX.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, XX.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, XX.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, XX.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, XX.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(TX[Symbol.metadata] ?? null) : void 0;
        cX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], dX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], hX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], PX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], GX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], NX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], eX = [(0, JX.H)("baseDiffuseModel"), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], bX = [(0, JX.H)("dielectricSpecularModel"), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], QX = [(0, JX.H)("conductorSpecularModel"), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], (0, ZX.j)(XX, null, cX, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: XX => "useEnergyConservation" in XX,
            get: XX => XX.useEnergyConservation,
            set: (XX, RX) => {
              XX.useEnergyConservation = RX
            }
          },
          metadata: RX
        }, uX, jX), (0, ZX.j)(XX, null, dX, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: XX => "useSmithVisibilityHeightCorrelated" in XX,
            get: XX => XX.useSmithVisibilityHeightCorrelated,
            set: (XX, RX) => {
              XX.useSmithVisibilityHeightCorrelated = RX
            }
          },
          metadata: RX
        }, SX, zX), (0, ZX.j)(XX, null, hX, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: XX => "useSphericalHarmonics" in XX,
            get: XX => XX.useSphericalHarmonics,
            set: (XX, RX) => {
              XX.useSphericalHarmonics = RX
            }
          },
          metadata: RX
        }, WX, pX), (0, ZX.j)(XX, null, PX, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: XX => "useSpecularGlossinessInputEnergyConservation" in XX,
            get: XX => XX.useSpecularGlossinessInputEnergyConservation,
            set: (XX, RX) => {
              XX.useSpecularGlossinessInputEnergyConservation = RX
            }
          },
          metadata: RX
        }, BX, VX), (0, ZX.j)(XX, null, GX, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: XX => "mixIblRadianceWithIrradiance" in XX,
            get: XX => XX.mixIblRadianceWithIrradiance,
            set: (XX, RX) => {
              XX.mixIblRadianceWithIrradiance = RX
            }
          },
          metadata: RX
        }, MX, UX), (0, ZX.j)(XX, null, NX, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: XX => "useLegacySpecularEnergyConservation" in XX,
            get: XX => XX.useLegacySpecularEnergyConservation,
            set: (XX, RX) => {
              XX.useLegacySpecularEnergyConservation = RX
            }
          },
          metadata: RX
        }, FX, xX), (0, ZX.j)(XX, null, eX, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: XX => "baseDiffuseModel" in XX,
            get: XX => XX.baseDiffuseModel,
            set: (XX, RX) => {
              XX.baseDiffuseModel = RX
            }
          },
          metadata: RX
        }, yX, kX), (0, ZX.j)(XX, null, bX, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: XX => "dielectricSpecularModel" in XX,
            get: XX => XX.dielectricSpecularModel,
            set: (XX, RX) => {
              XX.dielectricSpecularModel = RX
            }
          },
          metadata: RX
        }, mX, vX), (0, ZX.j)(XX, null, QX, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: XX => "conductorSpecularModel" in XX,
            get: XX => XX.conductorSpecularModel,
            set: (XX, RX) => {
              XX.conductorSpecularModel = RX
            }
          },
          metadata: RX
        }, KX, qX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX.DEFAULT_USE_ENERGY_CONSERVATION = !0, XX.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, XX.DEFAULT_USE_SPHERICAL_HARMONICS = !0, XX.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, XX.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, XX.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, XX.DEFAULT_DIFFUSE_MODEL = 0, XX.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, XX.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, XX
    })();
    var IX = CX(42246),
      wX = CX(38664),
      HX = CX(42254),
      sX = CX(42079),
      OX = CX(42316),
      gX = CX(42308),
      EX = CX(42322),
      tX = CX(42297);
    class rX extends qX.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let XR = (() => {
      var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX;
      let cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX = lX.d,
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        YX = [],
        DX = [],
        IX = [],
        HX = [],
        sX = [],
        OX = [],
        EX = [],
        XR = [],
        RR = [],
        CR = [],
        fR = [],
        aR = [],
        nR = [],
        AR = [],
        oR = [];
      return XX = class extends WX {
        get isEnabled() {
          return (0, ZX.b)(this, RX, "f")
        }
        set isEnabled(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get indexOfRefraction() {
          return (0, ZX.b)(this, CX, "f")
        }
        set indexOfRefraction(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get texture() {
          return (0, ZX.b)(this, fX, "f")
        }
        set texture(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ZX.b)(this, aX, "f")
        }
        set useRoughnessFromMainTexture(XX) {
          (0, ZX.f)(this, aX, XX, "f")
        }
        get textureRoughness() {
          return (0, ZX.b)(this, nX, "f")
        }
        set textureRoughness(XX) {
          (0, ZX.f)(this, nX, XX, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, ZX.b)(this, AX, "f")
        }
        set remapF0OnInterfaceChange(XX) {
          (0, ZX.f)(this, AX, XX, "f")
        }
        get bumpTexture() {
          return (0, ZX.b)(this, oX, "f")
        }
        set bumpTexture(XX) {
          (0, ZX.f)(this, oX, XX, "f")
        }
        get isTintEnabled() {
          return (0, ZX.b)(this, iX, "f")
        }
        set isTintEnabled(XX) {
          (0, ZX.f)(this, iX, XX, "f")
        }
        get tintTexture() {
          return (0, ZX.b)(this, LX, "f")
        }
        set tintTexture(XX) {
          (0, ZX.f)(this, LX, XX, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(cX) {
          let dX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(cX, "PBRClearCoat", 100, new rX, dX), this._isEnabled = !1, RX.set(this, (0, ZX.k)(this, pX, !1)), this.intensity = ((0, ZX.k)(this, BX), (0, ZX.k)(this, VX, 1)), this.roughness = ((0, ZX.k)(this, MX), (0, ZX.k)(this, UX, 0)), this._indexOfRefraction = ((0, ZX.k)(this, FX), XX._DefaultIndexOfRefraction), CX.set(this, (0, ZX.k)(this, xX, XX._DefaultIndexOfRefraction)), this._texture = ((0, ZX.k)(this, yX), null), fX.set(this, (0, ZX.k)(this, kX, null)), this._useRoughnessFromMainTexture = ((0, ZX.k)(this, mX), !0), aX.set(this, (0, ZX.k)(this, vX, !0)), this._textureRoughness = ((0, ZX.k)(this, KX), null), nX.set(this, (0, ZX.k)(this, qX, null)), this._remapF0OnInterfaceChange = ((0, ZX.k)(this, YX), !0), AX.set(this, (0, ZX.k)(this, DX, !0)), this._bumpTexture = ((0, ZX.k)(this, IX), null), oX.set(this, (0, ZX.k)(this, HX, null)), this._isTintEnabled = ((0, ZX.k)(this, sX), !1), iX.set(this, (0, ZX.k)(this, OX, !1)), this.tintColor = ((0, ZX.k)(this, EX), (0, ZX.k)(this, XR, wX.b.White())), this.tintColorAtDistance = ((0, ZX.k)(this, RR), (0, ZX.k)(this, CR, 1)), this.tintThickness = ((0, ZX.k)(this, fR), (0, ZX.k)(this, aR, 1)), this._tintTexture = ((0, ZX.k)(this, nR), null), LX.set(this, (0, ZX.k)(this, AR, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZX.k)(this, oR), this._internalMarkAllSubMeshesAsTexturesDirty = cX._dirtyCallbacks[1]
        }
        isReadyForSubMesh(XX, RX, CX) {
          if (!this._isEnabled) return !0;
          const fX = this._material._disableBumpMap;
          if (XX._areTexturesDirty && RX.texturesEnabled) {
            if (this._texture && gX.d.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && gX.d.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (CX.getCaps().standardDerivatives && this._bumpTexture && gX.d.ClearCoatBumpTextureEnabled && !fX && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && gX.d.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(RX, CX) {
          this._isEnabled ? (RX.CLEARCOAT = !0, RX.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, RX.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, RX._areTexturesDirty && CX.texturesEnabled && (this._texture && gX.d.ClearCoatTextureEnabled ? (0, tX.bb)(this._texture, RX, "CLEARCOAT_TEXTURE") : RX.CLEARCOAT_TEXTURE = !1, this._textureRoughness && gX.d.ClearCoatTextureEnabled ? (0, tX.bb)(this._textureRoughness, RX, "CLEARCOAT_TEXTURE_ROUGHNESS") : RX.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && gX.d.ClearCoatBumpTextureEnabled ? (0, tX.bb)(this._bumpTexture, RX, "CLEARCOAT_BUMP") : RX.CLEARCOAT_BUMP = !1, RX.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === XX._DefaultIndexOfRefraction, this._isTintEnabled ? (RX.CLEARCOAT_TINT = !0, this._tintTexture && gX.d.ClearCoatTintTextureEnabled ? ((0, tX.bb)(this._tintTexture, RX, "CLEARCOAT_TINT_TEXTURE"), RX.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : RX.CLEARCOAT_TINT_TEXTURE = !1) : (RX.CLEARCOAT_TINT = !1, RX.CLEARCOAT_TINT_TEXTURE = !1))) : (RX.CLEARCOAT = !1, RX.CLEARCOAT_TEXTURE = !1, RX.CLEARCOAT_TEXTURE_ROUGHNESS = !1, RX.CLEARCOAT_BUMP = !1, RX.CLEARCOAT_TINT = !1, RX.CLEARCOAT_TINT_TEXTURE = !1, RX.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, RX.CLEARCOAT_DEFAULTIOR = !1, RX.CLEARCOAT_TEXTUREDIRECTUV = 0, RX.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, RX.CLEARCOAT_BUMPDIRECTUV = 0, RX.CLEARCOAT_REMAP_F0 = !1, RX.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, RX.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(XX, RX, CX, fX) {
          if (!this._isEnabled) return;
          const aX = fX.materialDefines,
            nX = this._material.isFrozen,
            AX = this._material._disableBumpMap,
            oX = this._material._invertNormalMapX,
            iX = this._material._invertNormalMapY;
          if (!XX.useUbo || !nX || !XX.isSync) {
            (this._texture || this._textureRoughness) && gX.d.ClearCoatTextureEnabled && (XX.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, tX.w)(this._texture, XX, "clearCoat"), this._textureRoughness && !aX.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, tX.w)(this._textureRoughness, XX, "clearCoatRoughness")), this._bumpTexture && CX.getCaps().standardDerivatives && gX.d.ClearCoatTextureEnabled && !AX && (XX.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, tX.w)(this._bumpTexture, XX, "clearCoatBump"), RX._mirroredCameraPosition ? XX.updateFloat2("vClearCoatTangentSpaceParams", oX ? 1 : -1, iX ? 1 : -1) : XX.updateFloat2("vClearCoatTangentSpaceParams", oX ? -1 : 1, iX ? -1 : 1)), this._tintTexture && gX.d.ClearCoatTintTextureEnabled && (XX.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, tX.w)(this._tintTexture, XX, "clearCoatTint")), XX.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const fX = 1 - this._indexOfRefraction,
              nX = 1 + this._indexOfRefraction,
              LX = Math.pow(-fX / nX, 2),
              cX = 1 / this._indexOfRefraction;
            XX.updateFloat4("vClearCoatRefractionParams", LX, cX, fX, nX), this._isTintEnabled && (XX.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), XX.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          RX.texturesEnabled && (this._texture && gX.d.ClearCoatTextureEnabled && XX.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !aX.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && gX.d.ClearCoatTextureEnabled && XX.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && CX.getCaps().standardDerivatives && gX.d.ClearCoatBumpTextureEnabled && !AX && XX.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && gX.d.ClearCoatTintTextureEnabled && XX.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(XX) {
          return this._texture === XX || (this._textureRoughness === XX || (this._bumpTexture === XX || this._tintTexture === XX))
        }
        getActiveTextures(XX) {
          this._texture && XX.push(this._texture), this._textureRoughness && XX.push(this._textureRoughness), this._bumpTexture && XX.push(this._bumpTexture), this._tintTexture && XX.push(this._tintTexture)
        }
        getAnimatables(XX) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && XX.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && XX.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && XX.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && XX.push(this._tintTexture)
        }
        dispose(XX) {
          XX && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(XX, RX, CX) {
          return XX.CLEARCOAT_BUMP && RX.addFallback(CX++, "CLEARCOAT_BUMP"), XX.CLEARCOAT_TINT && RX.addFallback(CX++, "CLEARCOAT_TINT"), XX.CLEARCOAT && RX.addFallback(CX++, "CLEARCOAT"), CX
        }
        getSamplers(XX) {
          XX.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(WX[Symbol.metadata] ?? null) : void 0;
        cX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], dX = [(0, JX.H)()], hX = [(0, JX.H)()], PX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], GX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], NX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], eX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], bX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], QX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], TX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], uX = [(0, JX.j)()], jX = [(0, JX.H)()], SX = [(0, JX.H)()], zX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], (0, ZX.j)(XX, null, cX, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: RX
        }, pX, BX), (0, ZX.j)(XX, null, PX, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: XX => "indexOfRefraction" in XX,
            get: XX => XX.indexOfRefraction,
            set: (XX, RX) => {
              XX.indexOfRefraction = RX
            }
          },
          metadata: RX
        }, xX, yX), (0, ZX.j)(XX, null, GX, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: XX => "texture" in XX,
            get: XX => XX.texture,
            set: (XX, RX) => {
              XX.texture = RX
            }
          },
          metadata: RX
        }, kX, mX), (0, ZX.j)(XX, null, NX, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRoughnessFromMainTexture" in XX,
            get: XX => XX.useRoughnessFromMainTexture,
            set: (XX, RX) => {
              XX.useRoughnessFromMainTexture = RX
            }
          },
          metadata: RX
        }, vX, KX), (0, ZX.j)(XX, null, eX, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "textureRoughness" in XX,
            get: XX => XX.textureRoughness,
            set: (XX, RX) => {
              XX.textureRoughness = RX
            }
          },
          metadata: RX
        }, qX, YX), (0, ZX.j)(XX, null, bX, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: XX => "remapF0OnInterfaceChange" in XX,
            get: XX => XX.remapF0OnInterfaceChange,
            set: (XX, RX) => {
              XX.remapF0OnInterfaceChange = RX
            }
          },
          metadata: RX
        }, DX, IX), (0, ZX.j)(XX, null, QX, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "bumpTexture" in XX,
            get: XX => XX.bumpTexture,
            set: (XX, RX) => {
              XX.bumpTexture = RX
            }
          },
          metadata: RX
        }, HX, sX), (0, ZX.j)(XX, null, TX, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isTintEnabled" in XX,
            get: XX => XX.isTintEnabled,
            set: (XX, RX) => {
              XX.isTintEnabled = RX
            }
          },
          metadata: RX
        }, OX, EX), (0, ZX.j)(XX, null, zX, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintTexture" in XX,
            get: XX => XX.tintTexture,
            set: (XX, RX) => {
              XX.tintTexture = RX
            }
          },
          metadata: RX
        }, AR, oR), (0, ZX.j)(null, null, dX, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensity" in XX,
            get: XX => XX.intensity,
            set: (XX, RX) => {
              XX.intensity = RX
            }
          },
          metadata: RX
        }, VX, MX), (0, ZX.j)(null, null, hX, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "roughness" in XX,
            get: XX => XX.roughness,
            set: (XX, RX) => {
              XX.roughness = RX
            }
          },
          metadata: RX
        }, UX, FX), (0, ZX.j)(null, null, uX, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintColor" in XX,
            get: XX => XX.tintColor,
            set: (XX, RX) => {
              XX.tintColor = RX
            }
          },
          metadata: RX
        }, XR, RR), (0, ZX.j)(null, null, jX, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintColorAtDistance" in XX,
            get: XX => XX.tintColorAtDistance,
            set: (XX, RX) => {
              XX.tintColorAtDistance = RX
            }
          },
          metadata: RX
        }, CR, fR), (0, ZX.j)(null, null, SX, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintThickness" in XX,
            get: XX => XX.tintThickness,
            set: (XX, RX) => {
              XX.tintThickness = RX
            }
          },
          metadata: RX
        }, aR, nR), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX._DefaultIndexOfRefraction = 1.5, XX
    })();
    class RR extends qX.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let CR = (() => {
      var XX, RX, CX, fX;
      let aX, nX, AX, oX, iX, LX, cX, dX = lX.d,
        hX = [],
        PX = [],
        GX = [],
        NX = [],
        eX = [],
        bX = [],
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        pX = [];
      return XX = class extends dX {
        get isEnabled() {
          return (0, ZX.b)(this, RX, "f")
        }
        set isEnabled(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get texture() {
          return (0, ZX.b)(this, CX, "f")
        }
        set texture(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get thicknessTexture() {
          return (0, ZX.b)(this, fX, "f")
        }
        set thicknessTexture(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(aX) {
          let nX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(aX, "PBRIridescence", 110, new RR, nX), this._isEnabled = !1, RX.set(this, (0, ZX.k)(this, hX, !1)), this.intensity = ((0, ZX.k)(this, PX), (0, ZX.k)(this, GX, 1)), this.minimumThickness = ((0, ZX.k)(this, NX), (0, ZX.k)(this, eX, XX._DefaultMinimumThickness)), this.maximumThickness = ((0, ZX.k)(this, bX), (0, ZX.k)(this, QX, XX._DefaultMaximumThickness)), this.indexOfRefraction = ((0, ZX.k)(this, TX), (0, ZX.k)(this, uX, XX._DefaultIndexOfRefraction)), this._texture = ((0, ZX.k)(this, jX), null), CX.set(this, (0, ZX.k)(this, SX, null)), this._thicknessTexture = ((0, ZX.k)(this, zX), null), fX.set(this, (0, ZX.k)(this, WX, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZX.k)(this, pX), this._internalMarkAllSubMeshesAsTexturesDirty = aX._dirtyCallbacks[1]
        }
        isReadyForSubMesh(XX, RX) {
          if (!this._isEnabled) return !0;
          if (XX._areTexturesDirty && RX.texturesEnabled) {
            if (this._texture && gX.d.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && gX.d.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(XX, RX) {
          this._isEnabled ? (XX.IRIDESCENCE = !0, XX._areTexturesDirty && RX.texturesEnabled && (this._texture && gX.d.IridescenceTextureEnabled ? (0, tX.bb)(this._texture, XX, "IRIDESCENCE_TEXTURE") : XX.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && gX.d.IridescenceTextureEnabled ? (0, tX.bb)(this._thicknessTexture, XX, "IRIDESCENCE_THICKNESS_TEXTURE") : XX.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (XX.IRIDESCENCE = !1, XX.IRIDESCENCE_TEXTURE = !1, XX.IRIDESCENCE_THICKNESS_TEXTURE = !1, XX.IRIDESCENCE_TEXTUREDIRECTUV = 0, XX.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(XX, RX) {
          if (!this._isEnabled) return;
          const CX = this._material.isFrozen;
          XX.useUbo && CX && XX.isSync || ((this._texture || this._thicknessTexture) && gX.d.IridescenceTextureEnabled && (XX.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, tX.w)(this._texture, XX, "iridescence"), this._thicknessTexture && (0, tX.w)(this._thicknessTexture, XX, "iridescenceThickness")), XX.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), RX.texturesEnabled && (this._texture && gX.d.IridescenceTextureEnabled && XX.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && gX.d.IridescenceTextureEnabled && XX.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(XX) {
          return this._texture === XX || this._thicknessTexture === XX
        }
        getActiveTextures(XX) {
          this._texture && XX.push(this._texture), this._thicknessTexture && XX.push(this._thicknessTexture)
        }
        getAnimatables(XX) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && XX.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && XX.push(this._thicknessTexture)
        }
        dispose(XX) {
          XX && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(XX, RX, CX) {
          return XX.IRIDESCENCE && RX.addFallback(CX++, "IRIDESCENCE"), CX
        }
        getSamplers(XX) {
          XX.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(dX[Symbol.metadata] ?? null) : void 0;
        aX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], nX = [(0, JX.H)()], AX = [(0, JX.H)()], oX = [(0, JX.H)()], iX = [(0, JX.H)()], LX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], cX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], (0, ZX.j)(XX, null, aX, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: RX
        }, hX, PX), (0, ZX.j)(XX, null, LX, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: XX => "texture" in XX,
            get: XX => XX.texture,
            set: (XX, RX) => {
              XX.texture = RX
            }
          },
          metadata: RX
        }, SX, zX), (0, ZX.j)(XX, null, cX, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "thicknessTexture" in XX,
            get: XX => XX.thicknessTexture,
            set: (XX, RX) => {
              XX.thicknessTexture = RX
            }
          },
          metadata: RX
        }, WX, pX), (0, ZX.j)(null, null, nX, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensity" in XX,
            get: XX => XX.intensity,
            set: (XX, RX) => {
              XX.intensity = RX
            }
          },
          metadata: RX
        }, GX, NX), (0, ZX.j)(null, null, AX, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: XX => "minimumThickness" in XX,
            get: XX => XX.minimumThickness,
            set: (XX, RX) => {
              XX.minimumThickness = RX
            }
          },
          metadata: RX
        }, eX, bX), (0, ZX.j)(null, null, oX, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: XX => "maximumThickness" in XX,
            get: XX => XX.maximumThickness,
            set: (XX, RX) => {
              XX.maximumThickness = RX
            }
          },
          metadata: RX
        }, QX, TX), (0, ZX.j)(null, null, iX, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: XX => "indexOfRefraction" in XX,
            get: XX => XX.indexOfRefraction,
            set: (XX, RX) => {
              XX.indexOfRefraction = RX
            }
          },
          metadata: RX
        }, uX, jX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX._DefaultMinimumThickness = 100, XX._DefaultMaximumThickness = 400, XX._DefaultIndexOfRefraction = 1.3, XX
    })();
    class fR extends qX.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let aR = (() => {
      var XX, RX, CX, fX;
      let aX, nX, AX, oX, iX, LX = lX.d,
        cX = [],
        dX = [],
        hX = [],
        PX = [],
        GX = [],
        NX = [],
        eX = [],
        bX = [],
        QX = [],
        TX = [];
      return XX = class extends LX {
        get isEnabled() {
          return (0, ZX.b)(this, RX, "f")
        }
        set isEnabled(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        set angle(XX) {
          this.direction.x = Math.cos(XX), this.direction.y = Math.sin(XX)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, ZX.b)(this, CX, "f")
        }
        set texture(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get legacy() {
          return (0, ZX.b)(this, fX, "f")
        }
        set legacy(XX) {
          (0, ZX.f)(this, fX, XX, "f")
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
        constructor(XX) {
          let aX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(XX, "PBRAnisotropic", 110, new fR, aX), this._isEnabled = !1, RX.set(this, (0, ZX.k)(this, cX, !1)), this.intensity = ((0, ZX.k)(this, dX), (0, ZX.k)(this, hX, 1)), this.direction = ((0, ZX.k)(this, PX), (0, ZX.k)(this, GX, new vX.n(1, 0))), this._texture = ((0, ZX.k)(this, NX), null), CX.set(this, (0, ZX.k)(this, eX, null)), this._legacy = ((0, ZX.k)(this, bX), !1), fX.set(this, (0, ZX.k)(this, QX, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZX.k)(this, TX), this._internalMarkAllSubMeshesAsTexturesDirty = XX._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = XX._dirtyCallbacks[16]
        }
        isReadyForSubMesh(XX, RX) {
          return !this._isEnabled || !(XX._areTexturesDirty && RX.texturesEnabled && this._texture && gX.d.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(XX, RX, CX) {
          this._isEnabled ? (XX.ANISOTROPIC = this._isEnabled, this._isEnabled && !CX.isVerticesDataPresent(KX.i.TangentKind) && (XX._needUVs = !0, XX.MAINUV1 = !0), XX._areTexturesDirty && RX.texturesEnabled && (this._texture && gX.d.AnisotropicTextureEnabled ? (0, tX.bb)(this._texture, XX, "ANISOTROPIC_TEXTURE") : XX.ANISOTROPIC_TEXTURE = !1), XX._areMiscDirty && (XX.ANISOTROPIC_LEGACY = this._legacy)) : (XX.ANISOTROPIC = !1, XX.ANISOTROPIC_TEXTURE = !1, XX.ANISOTROPIC_TEXTUREDIRECTUV = 0, XX.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(XX, RX) {
          if (!this._isEnabled) return;
          const CX = this._material.isFrozen;
          XX.useUbo && CX && XX.isSync || (this._texture && gX.d.AnisotropicTextureEnabled && (XX.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, tX.w)(this._texture, XX, "anisotropy")), XX.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), RX.texturesEnabled && this._texture && gX.d.AnisotropicTextureEnabled && XX.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(XX) {
          return this._texture === XX
        }
        getActiveTextures(XX) {
          this._texture && XX.push(this._texture)
        }
        getAnimatables(XX) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && XX.push(this._texture)
        }
        dispose(XX) {
          XX && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(XX, RX, CX) {
          return XX.ANISOTROPIC && RX.addFallback(CX++, "ANISOTROPIC"), CX
        }
        getSamplers(XX) {
          XX.push("anisotropySampler")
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
        parse(XX, RX, CX) {
          super.parse(XX, RX, CX), void 0 === XX.legacy && (this.legacy = !0)
        }
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(LX[Symbol.metadata] ?? null) : void 0;
        aX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], nX = [(0, JX.H)()], AX = [(0, JX.D)()], oX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], iX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], (0, ZX.j)(XX, null, aX, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: RX
        }, cX, dX), (0, ZX.j)(XX, null, oX, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: XX => "texture" in XX,
            get: XX => XX.texture,
            set: (XX, RX) => {
              XX.texture = RX
            }
          },
          metadata: RX
        }, eX, bX), (0, ZX.j)(XX, null, iX, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: XX => "legacy" in XX,
            get: XX => XX.legacy,
            set: (XX, RX) => {
              XX.legacy = RX
            }
          },
          metadata: RX
        }, QX, TX), (0, ZX.j)(null, null, nX, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensity" in XX,
            get: XX => XX.intensity,
            set: (XX, RX) => {
              XX.intensity = RX
            }
          },
          metadata: RX
        }, hX, PX), (0, ZX.j)(null, null, AX, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: XX => "direction" in XX,
            get: XX => XX.direction,
            set: (XX, RX) => {
              XX.direction = RX
            }
          },
          metadata: RX
        }, GX, NX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX
    })();
    class nR extends qX.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let AR = (() => {
      var XX, RX, CX, fX, aX, nX, AX, oX;
      let iX, LX, cX, dX, hX, PX, GX, NX, eX, bX = lX.d,
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [];
      return XX = class extends bX {
        get isEnabled() {
          return (0, ZX.b)(this, RX, "f")
        }
        set isEnabled(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, ZX.b)(this, CX, "f")
        }
        set linkSheenWithAlbedo(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get texture() {
          return (0, ZX.b)(this, fX, "f")
        }
        set texture(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ZX.b)(this, aX, "f")
        }
        set useRoughnessFromMainTexture(XX) {
          (0, ZX.f)(this, aX, XX, "f")
        }
        get roughness() {
          return (0, ZX.b)(this, nX, "f")
        }
        set roughness(XX) {
          (0, ZX.f)(this, nX, XX, "f")
        }
        get textureRoughness() {
          return (0, ZX.b)(this, AX, "f")
        }
        set textureRoughness(XX) {
          (0, ZX.f)(this, AX, XX, "f")
        }
        get albedoScaling() {
          return (0, ZX.b)(this, oX, "f")
        }
        set albedoScaling(XX) {
          (0, ZX.f)(this, oX, XX, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(XX) {
          let iX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(XX, "Sheen", 120, new nR, iX), this._isEnabled = !1, RX.set(this, (0, ZX.k)(this, QX, !1)), this._linkSheenWithAlbedo = ((0, ZX.k)(this, TX), !1), CX.set(this, (0, ZX.k)(this, uX, !1)), this.intensity = ((0, ZX.k)(this, jX), (0, ZX.k)(this, SX, 1)), this.color = ((0, ZX.k)(this, zX), (0, ZX.k)(this, WX, wX.b.White())), this._texture = ((0, ZX.k)(this, pX), null), fX.set(this, (0, ZX.k)(this, BX, null)), this._useRoughnessFromMainTexture = ((0, ZX.k)(this, VX), !0), aX.set(this, (0, ZX.k)(this, MX, !0)), this._roughness = ((0, ZX.k)(this, UX), null), nX.set(this, (0, ZX.k)(this, FX, null)), this._textureRoughness = ((0, ZX.k)(this, xX), null), AX.set(this, (0, ZX.k)(this, yX, null)), this._albedoScaling = ((0, ZX.k)(this, kX), !1), oX.set(this, (0, ZX.k)(this, mX, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZX.k)(this, vX), this._internalMarkAllSubMeshesAsTexturesDirty = XX._dirtyCallbacks[1]
        }
        isReadyForSubMesh(XX, RX) {
          if (!this._isEnabled) return !0;
          if (XX._areTexturesDirty && RX.texturesEnabled) {
            if (this._texture && gX.d.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && gX.d.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(XX, RX) {
          this._isEnabled ? (XX.SHEEN = !0, XX.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, XX.SHEEN_ROUGHNESS = null !== this._roughness, XX.SHEEN_ALBEDOSCALING = this._albedoScaling, XX.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, XX._areTexturesDirty && RX.texturesEnabled && (this._texture && gX.d.SheenTextureEnabled ? ((0, tX.bb)(this._texture, XX, "SHEEN_TEXTURE"), XX.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : XX.SHEEN_TEXTURE = !1, this._textureRoughness && gX.d.SheenTextureEnabled ? (0, tX.bb)(this._textureRoughness, XX, "SHEEN_TEXTURE_ROUGHNESS") : XX.SHEEN_TEXTURE_ROUGHNESS = !1)) : (XX.SHEEN = !1, XX.SHEEN_TEXTURE = !1, XX.SHEEN_TEXTURE_ROUGHNESS = !1, XX.SHEEN_LINKWITHALBEDO = !1, XX.SHEEN_ROUGHNESS = !1, XX.SHEEN_ALBEDOSCALING = !1, XX.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, XX.SHEEN_GAMMATEXTURE = !1, XX.SHEEN_TEXTUREDIRECTUV = 0, XX.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(XX, RX, CX, fX) {
          if (!this._isEnabled) return;
          const aX = fX.materialDefines,
            nX = this._material.isFrozen;
          XX.useUbo && nX && XX.isSync || ((this._texture || this._textureRoughness) && gX.d.SheenTextureEnabled && (XX.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, tX.w)(this._texture, XX, "sheen"), this._textureRoughness && !aX.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, tX.w)(this._textureRoughness, XX, "sheenRoughness")), XX.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && XX.updateFloat("vSheenRoughness", this._roughness)), RX.texturesEnabled && (this._texture && gX.d.SheenTextureEnabled && XX.setTexture("sheenSampler", this._texture), this._textureRoughness && !aX.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && gX.d.SheenTextureEnabled && XX.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(XX) {
          return this._texture === XX || this._textureRoughness === XX
        }
        getActiveTextures(XX) {
          this._texture && XX.push(this._texture), this._textureRoughness && XX.push(this._textureRoughness)
        }
        getAnimatables(XX) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && XX.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && XX.push(this._textureRoughness)
        }
        dispose(XX) {
          XX && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(XX, RX, CX) {
          return XX.SHEEN && RX.addFallback(CX++, "SHEEN"), CX
        }
        getSamplers(XX) {
          XX.push("sheenSampler", "sheenRoughnessSampler")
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
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(bX[Symbol.metadata] ?? null) : void 0;
        iX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], LX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], cX = [(0, JX.H)()], dX = [(0, JX.j)()], hX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], PX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], GX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], NX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], eX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], (0, ZX.j)(XX, null, iX, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: RX
        }, QX, TX), (0, ZX.j)(XX, null, LX, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: XX => "linkSheenWithAlbedo" in XX,
            get: XX => XX.linkSheenWithAlbedo,
            set: (XX, RX) => {
              XX.linkSheenWithAlbedo = RX
            }
          },
          metadata: RX
        }, uX, jX), (0, ZX.j)(XX, null, hX, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: XX => "texture" in XX,
            get: XX => XX.texture,
            set: (XX, RX) => {
              XX.texture = RX
            }
          },
          metadata: RX
        }, BX, VX), (0, ZX.j)(XX, null, PX, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRoughnessFromMainTexture" in XX,
            get: XX => XX.useRoughnessFromMainTexture,
            set: (XX, RX) => {
              XX.useRoughnessFromMainTexture = RX
            }
          },
          metadata: RX
        }, MX, UX), (0, ZX.j)(XX, null, GX, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "roughness" in XX,
            get: XX => XX.roughness,
            set: (XX, RX) => {
              XX.roughness = RX
            }
          },
          metadata: RX
        }, FX, xX), (0, ZX.j)(XX, null, NX, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "textureRoughness" in XX,
            get: XX => XX.textureRoughness,
            set: (XX, RX) => {
              XX.textureRoughness = RX
            }
          },
          metadata: RX
        }, yX, kX), (0, ZX.j)(XX, null, eX, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: XX => "albedoScaling" in XX,
            get: XX => XX.albedoScaling,
            set: (XX, RX) => {
              XX.albedoScaling = RX
            }
          },
          metadata: RX
        }, mX, vX), (0, ZX.j)(null, null, cX, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensity" in XX,
            get: XX => XX.intensity,
            set: (XX, RX) => {
              XX.intensity = RX
            }
          },
          metadata: RX
        }, SX, zX), (0, ZX.j)(null, null, dX, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: XX => "color" in XX,
            get: XX => XX.color,
            set: (XX, RX) => {
              XX.color = RX
            }
          },
          metadata: RX
        }, WX, pX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX
    })();
    class oR extends qX.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let iR = (() => {
      var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX;
      let bX, QX, TX, uX, jX, SX, zX, WX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, KX, qX, YX, DX, IX, HX, sX, OX, EX, rX, XR, RR, CR = lX.d,
        fR = [],
        aR = [],
        nR = [],
        AR = [],
        iR = [],
        LR = [],
        cR = [],
        dR = [],
        hR = [],
        PR = [],
        GR = [],
        NR = [],
        eR = [],
        bR = [],
        QR = [],
        TR = [],
        uR = [],
        jR = [],
        SR = [],
        zR = [],
        WR = [],
        ZR = [],
        JR = [],
        pR = [],
        BR = [],
        VR = [],
        MR = [],
        UR = [],
        FR = [],
        xR = [],
        yR = [],
        kR = [],
        mR = [],
        vR = [],
        KR = [],
        qR = [],
        lR = [],
        YR = [],
        DR = [],
        IR = [],
        wR = [],
        HR = [],
        sR = [],
        OR = [],
        gR = [],
        ER = [],
        tR = [],
        rR = [],
        XC = [],
        RC = [],
        CC = [],
        fC = [],
        aC = [],
        nC = [],
        AC = [],
        oC = [],
        iC = [],
        LC = [],
        cC = [],
        dC = [];
      return XX = class extends CR {
        get isRefractionEnabled() {
          return (0, ZX.b)(this, RX, "f")
        }
        set isRefractionEnabled(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get isTranslucencyEnabled() {
          return (0, ZX.b)(this, CX, "f")
        }
        set isTranslucencyEnabled(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get isDispersionEnabled() {
          return (0, ZX.b)(this, fX, "f")
        }
        set isDispersionEnabled(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        get isScatteringEnabled() {
          return (0, ZX.b)(this, aX, "f")
        }
        set isScatteringEnabled(XX) {
          (0, ZX.f)(this, aX, XX, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(XX) {
          this._scene.enableSubSurfaceForPrePass() && XX && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(XX))
        }
        get useAlbedoToTintRefraction() {
          return (0, ZX.b)(this, nX, "f")
        }
        set useAlbedoToTintRefraction(XX) {
          (0, ZX.f)(this, nX, XX, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, ZX.b)(this, AX, "f")
        }
        set useAlbedoToTintTranslucency(XX) {
          (0, ZX.f)(this, AX, XX, "f")
        }
        get thicknessTexture() {
          return (0, ZX.b)(this, oX, "f")
        }
        set thicknessTexture(XX) {
          (0, ZX.f)(this, oX, XX, "f")
        }
        get refractionTexture() {
          return (0, ZX.b)(this, iX, "f")
        }
        set refractionTexture(XX) {
          (0, ZX.f)(this, iX, XX, "f")
        }
        get indexOfRefraction() {
          return (0, ZX.b)(this, LX, "f")
        }
        set indexOfRefraction(XX) {
          (0, ZX.f)(this, LX, XX, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(XX) {
          const RX = XX >= 1 ? XX : -1;
          this._volumeIndexOfRefraction !== RX && (this._volumeIndexOfRefraction = RX, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, ZX.b)(this, cX, "f")
        }
        set invertRefractionY(XX) {
          (0, ZX.f)(this, cX, XX, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, ZX.b)(this, dX, "f")
        }
        set linkRefractionWithTransparency(XX) {
          (0, ZX.f)(this, dX, XX, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, ZX.b)(this, hX, "f")
        }
        set useMaskFromThicknessTexture(XX) {
          (0, ZX.f)(this, hX, XX, "f")
        }
        get refractionIntensityTexture() {
          return (0, ZX.b)(this, PX, "f")
        }
        set refractionIntensityTexture(XX) {
          (0, ZX.f)(this, PX, XX, "f")
        }
        get translucencyIntensityTexture() {
          return (0, ZX.b)(this, GX, "f")
        }
        set translucencyIntensityTexture(XX) {
          (0, ZX.f)(this, GX, XX, "f")
        }
        get translucencyColorTexture() {
          return (0, ZX.b)(this, NX, "f")
        }
        set translucencyColorTexture(XX) {
          (0, ZX.f)(this, NX, XX, "f")
        }
        get useGltfStyleTextures() {
          return (0, ZX.b)(this, eX, "f")
        }
        set useGltfStyleTextures(XX) {
          (0, ZX.f)(this, eX, XX, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(XX) {
          this.legacyTranslucency = XX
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
        constructor(bX) {
          let QX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bX, "PBRSubSurface", 130, new oR, QX), this._isRefractionEnabled = !1, RX.set(this, (0, ZX.k)(this, fR, !1)), this._isTranslucencyEnabled = ((0, ZX.k)(this, aR), !1), CX.set(this, (0, ZX.k)(this, nR, !1)), this._isDispersionEnabled = ((0, ZX.k)(this, AR), !1), fX.set(this, (0, ZX.k)(this, iR, !1)), this._isScatteringEnabled = ((0, ZX.k)(this, LR), !1), aX.set(this, (0, ZX.k)(this, cR, !1)), this._scatteringDiffusionProfileIndex = ((0, ZX.k)(this, dR), (0, ZX.k)(this, hR, 0)), this.refractionIntensity = ((0, ZX.k)(this, PR), (0, ZX.k)(this, GR, 1)), this.translucencyIntensity = ((0, ZX.k)(this, NR), (0, ZX.k)(this, eR, 1)), this._useAlbedoToTintRefraction = ((0, ZX.k)(this, bR), !1), nX.set(this, (0, ZX.k)(this, QR, !1)), this._useAlbedoToTintTranslucency = ((0, ZX.k)(this, TR), !1), AX.set(this, (0, ZX.k)(this, uR, !1)), this._thicknessTexture = ((0, ZX.k)(this, jR), null), oX.set(this, (0, ZX.k)(this, SR, null)), this._refractionTexture = ((0, ZX.k)(this, zR), null), iX.set(this, (0, ZX.k)(this, WR, null)), this._indexOfRefraction = ((0, ZX.k)(this, ZR), 1.5), LX.set(this, (0, ZX.k)(this, JR, 1.5)), this._volumeIndexOfRefraction = ((0, ZX.k)(this, pR), (0, ZX.k)(this, BR, -1)), this._invertRefractionY = ((0, ZX.k)(this, VR), !1), cX.set(this, (0, ZX.k)(this, MR, !1)), this._linkRefractionWithTransparency = ((0, ZX.k)(this, UR), !1), dX.set(this, (0, ZX.k)(this, FR, !1)), this.minimumThickness = ((0, ZX.k)(this, xR), (0, ZX.k)(this, yR, 0)), this.maximumThickness = ((0, ZX.k)(this, kR), (0, ZX.k)(this, mR, 1)), this.useThicknessAsDepth = ((0, ZX.k)(this, vR), (0, ZX.k)(this, KR, !1)), this.tintColor = ((0, ZX.k)(this, qR), (0, ZX.k)(this, lR, wX.b.White())), this.tintColorAtDistance = ((0, ZX.k)(this, YR), (0, ZX.k)(this, DR, 1)), this.dispersion = ((0, ZX.k)(this, IR), (0, ZX.k)(this, wR, 0)), this.diffusionDistance = ((0, ZX.k)(this, HR), (0, ZX.k)(this, sR, wX.b.White())), this._useMaskFromThicknessTexture = ((0, ZX.k)(this, OR), !1), hX.set(this, (0, ZX.k)(this, gR, !1)), this._refractionIntensityTexture = ((0, ZX.k)(this, ER), null), PX.set(this, (0, ZX.k)(this, tR, null)), this._translucencyIntensityTexture = ((0, ZX.k)(this, rR), null), GX.set(this, (0, ZX.k)(this, XC, null)), this.translucencyColor = ((0, ZX.k)(this, RC), (0, ZX.k)(this, CC, null)), this._translucencyColorTexture = ((0, ZX.k)(this, fC), null), NX.set(this, (0, ZX.k)(this, aC, null)), this._useGltfStyleTextures = ((0, ZX.k)(this, nC), !0), eX.set(this, (0, ZX.k)(this, AC, !0)), this.applyAlbedoAfterSubSurface = ((0, ZX.k)(this, oC), (0, ZX.k)(this, iC, XX.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, ZX.k)(this, LC), (0, ZX.k)(this, cC, XX.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, ZX.k)(this, dC), this._scene = bX.Bx(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = bX._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = bX._dirtyCallbacks[32]
        }
        isReadyForSubMesh(XX, RX) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (XX._areTexturesDirty && RX.texturesEnabled) {
            if (this._thicknessTexture && gX.d.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && gX.d.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && gX.d.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && gX.d.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const XX = this._getRefractionTexture(RX);
            if (XX && gX.d.RefractionTextureEnabled && !XX.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(XX, RX) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return XX.SUBSURFACE = !1, XX.SS_DISPERSION = !1, XX.SS_TRANSLUCENCY = !1, XX.SS_SCATTERING = !1, XX.SS_REFRACTION = !1, XX.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, XX.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, XX.SS_THICKNESSANDMASK_TEXTURE = !1, XX.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, XX.SS_HAS_THICKNESS = !1, XX.SS_REFRACTIONINTENSITY_TEXTURE = !1, XX.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, XX.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, XX.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, XX.SS_REFRACTIONMAP_3D = !1, XX.SS_REFRACTIONMAP_OPPOSITEZ = !1, XX.SS_LODINREFRACTIONALPHA = !1, XX.SS_GAMMAREFRACTION = !1, XX.SS_RGBDREFRACTION = !1, XX.SS_LINEARSPECULARREFRACTION = !1, XX.SS_LINKREFRACTIONTOTRANSPARENCY = !1, XX.SS_ALBEDOFORREFRACTIONTINT = !1, XX.SS_ALBEDOFORTRANSLUCENCYTINT = !1, XX.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, XX.SS_USE_THICKNESS_AS_DEPTH = !1, XX.SS_USE_GLTF_TEXTURES = !1, XX.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, XX.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, XX.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(XX.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (XX._areTexturesDirty) {
            if (XX.SUBSURFACE = !0, XX.SS_DISPERSION = this._isDispersionEnabled, XX.SS_TRANSLUCENCY = this._isTranslucencyEnabled, XX.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, XX.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, XX.SS_SCATTERING = this._isScatteringEnabled, XX.SS_THICKNESSANDMASK_TEXTURE = !1, XX.SS_REFRACTIONINTENSITY_TEXTURE = !1, XX.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, XX.SS_HAS_THICKNESS = !1, XX.SS_USE_GLTF_TEXTURES = !1, XX.SS_REFRACTION = !1, XX.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, XX.SS_REFRACTIONMAP_3D = !1, XX.SS_GAMMAREFRACTION = !1, XX.SS_RGBDREFRACTION = !1, XX.SS_LINEARSPECULARREFRACTION = !1, XX.SS_REFRACTIONMAP_OPPOSITEZ = !1, XX.SS_LODINREFRACTIONALPHA = !1, XX.SS_LINKREFRACTIONTOTRANSPARENCY = !1, XX.SS_ALBEDOFORREFRACTIONTINT = !1, XX.SS_ALBEDOFORTRANSLUCENCYTINT = !1, XX.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, XX.SS_USE_THICKNESS_AS_DEPTH = !1, XX.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, XX.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, XX._areTexturesDirty && RX.texturesEnabled && (this._thicknessTexture && gX.d.ThicknessTextureEnabled && (0, tX.bb)(this._thicknessTexture, XX, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && gX.d.RefractionIntensityTextureEnabled && (0, tX.bb)(this._refractionIntensityTexture, XX, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && gX.d.TranslucencyIntensityTextureEnabled && (0, tX.bb)(this._translucencyIntensityTexture, XX, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && gX.d.TranslucencyColorTextureEnabled && ((0, tX.bb)(this._translucencyColorTexture, XX, "SS_TRANSLUCENCYCOLOR_TEXTURE"), XX.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), XX.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, XX.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, XX.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, XX.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && RX.texturesEnabled) {
              const CX = this._getRefractionTexture(RX);
              CX && gX.d.RefractionTextureEnabled && (XX.SS_REFRACTION = !0, XX.SS_REFRACTIONMAP_3D = CX.isCube, XX.SS_GAMMAREFRACTION = CX.gammaSpace, XX.SS_RGBDREFRACTION = CX.isRGBD, XX.SS_LINEARSPECULARREFRACTION = CX.linearSpecularLOD, XX.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && CX.isCube ? !CX.invertZ : CX.invertZ, XX.SS_LODINREFRACTIONALPHA = CX.lodLevelInAlpha, XX.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, XX.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, XX.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = CX.isCube && CX.boundingBoxSize, XX.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (XX.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(XX, RX, CX, fX) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) XX.updateFloat2("vThicknessParam", 0, 0);
            else {
              fX.getRenderingMesh().getWorldMatrix().decompose(vX.m.tG[0]);
              const RX = Math.max(Math.abs(vX.m.tG[0].x), Math.abs(vX.m.tG[0].y), Math.abs(vX.m.tG[0].z));
              XX.updateFloat2("vThicknessParam", this.minimumThickness * RX, (this.maximumThickness - this.minimumThickness) * RX)
            }
        }
        bindForSubMesh(XX, RX, CX, fX) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const aX = fX.materialDefines,
            nX = this._material.isFrozen,
            AX = this._material.realTimeFiltering,
            oX = aX.LODBASEDMICROSFURACE,
            iX = this._getRefractionTexture(RX);
          if (!XX.useUbo || !nX || !XX.isSync) {
            if (this._thicknessTexture && gX.d.ThicknessTextureEnabled && (XX.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, tX.w)(this._thicknessTexture, XX, "thickness")), this._refractionIntensityTexture && gX.d.RefractionIntensityTextureEnabled && aX.SS_REFRACTIONINTENSITY_TEXTURE && (XX.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, tX.w)(this._refractionIntensityTexture, XX, "refractionIntensity")), this._translucencyColorTexture && gX.d.TranslucencyColorTextureEnabled && aX.SS_TRANSLUCENCYCOLOR_TEXTURE && (XX.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, tX.w)(this._translucencyColorTexture, XX, "translucencyColor")), this._translucencyIntensityTexture && gX.d.TranslucencyIntensityTextureEnabled && aX.SS_TRANSLUCENCYINTENSITY_TEXTURE && (XX.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, tX.w)(this._translucencyIntensityTexture, XX, "translucencyIntensity")), iX && gX.d.RefractionTextureEnabled) {
              XX.I9("refractionMatrix", iX.getRefractionTextureMatrix());
              let RX = 1;
              iX.isCube || iX.depth && (RX = iX.depth);
              const CX = iX.getSize().width,
                fX = this.volumeIndexOfRefraction;
              if (XX.updateFloat4("vRefractionInfos", iX.level, 1 / fX, RX, this._invertRefractionY ? -1 : 1), XX.updateFloat4("vRefractionMicrosurfaceInfos", CX, iX.lodGenerationScale, iX.lodGenerationOffset, 1 / this.indexOfRefraction), AX && XX.updateFloat2("vRefractionFilteringInfo", CX, Math.log2(CX)), iX.boundingBoxSize) {
                const RX = iX;
                XX.updateVector3("vRefractionPosition", RX.boundingBoxPosition), XX.updateVector3("vRefractionSize", RX.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && XX.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), XX.updateColor3("vDiffusionDistance", this.diffusionDistance), XX.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), XX.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), XX.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), XX.updateFloat("dispersion", this.dispersion)
          }
          RX.texturesEnabled && (this._thicknessTexture && gX.d.ThicknessTextureEnabled && XX.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && gX.d.RefractionIntensityTextureEnabled && aX.SS_REFRACTIONINTENSITY_TEXTURE && XX.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && gX.d.TranslucencyIntensityTextureEnabled && aX.SS_TRANSLUCENCYINTENSITY_TEXTURE && XX.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && gX.d.TranslucencyColorTextureEnabled && aX.SS_TRANSLUCENCYCOLOR_TEXTURE && XX.setTexture("translucencyColorSampler", this._translucencyColorTexture), iX && gX.d.RefractionTextureEnabled && (oX ? XX.setTexture("refractionSampler", iX) : (XX.setTexture("refractionSampler", iX._lodTextureMid || iX), XX.setTexture("refractionSamplerLow", iX._lodTextureLow || iX), XX.setTexture("refractionSamplerHigh", iX._lodTextureHigh || iX))))
        }
        _getRefractionTexture(XX) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? XX.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(XX) {
          gX.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && XX.push(this._refractionTexture)
        }
        hasTexture(XX) {
          return this._thicknessTexture === XX || (this._refractionTexture === XX || (this._refractionIntensityTexture === XX || (this._translucencyIntensityTexture === XX || this._translucencyColorTexture === XX)))
        }
        hasRenderTargetTextures() {
          return !!(gX.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(XX) {
          this._thicknessTexture && XX.push(this._thicknessTexture), this._refractionTexture && XX.push(this._refractionTexture), this._refractionIntensityTexture && XX.push(this._refractionIntensityTexture), this._translucencyColorTexture && XX.push(this._translucencyColorTexture), this._translucencyIntensityTexture && XX.push(this._translucencyIntensityTexture)
        }
        getAnimatables(XX) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && XX.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && XX.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && XX.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && XX.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && XX.push(this._translucencyIntensityTexture)
        }
        dispose(XX) {
          XX && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(XX, RX, CX) {
          return XX.SS_SCATTERING && RX.addFallback(CX++, "SS_SCATTERING"), XX.SS_TRANSLUCENCY && RX.addFallback(CX++, "SS_TRANSLUCENCY"), CX
        }
        getSamplers(XX) {
          XX.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, cX = new WeakMap, dX = new WeakMap, hX = new WeakMap, PX = new WeakMap, GX = new WeakMap, NX = new WeakMap, eX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(CR[Symbol.metadata] ?? null) : void 0;
        bX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], QX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], TX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], uX = [(0, JX.H)(), (0, JX.f)("_markScenePrePassDirty")], jX = [(0, JX.H)()], SX = [(0, JX.H)()], zX = [(0, JX.H)()], WX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], pX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], BX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], VX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], MX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], UX = [(0, JX.H)()], FX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], xX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], yX = [(0, JX.H)()], kX = [(0, JX.H)()], mX = [(0, JX.H)()], KX = [(0, JX.j)()], qX = [(0, JX.H)()], YX = [(0, JX.H)()], DX = [(0, JX.j)()], IX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], HX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], sX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], OX = [(0, JX.j)()], EX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], rX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], XR = [(0, JX.H)()], RR = [(0, JX.H)()], (0, ZX.j)(XX, null, bX, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isRefractionEnabled" in XX,
            get: XX => XX.isRefractionEnabled,
            set: (XX, RX) => {
              XX.isRefractionEnabled = RX
            }
          },
          metadata: RX
        }, fR, aR), (0, ZX.j)(XX, null, QX, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isTranslucencyEnabled" in XX,
            get: XX => XX.isTranslucencyEnabled,
            set: (XX, RX) => {
              XX.isTranslucencyEnabled = RX
            }
          },
          metadata: RX
        }, nR, AR), (0, ZX.j)(XX, null, TX, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isDispersionEnabled" in XX,
            get: XX => XX.isDispersionEnabled,
            set: (XX, RX) => {
              XX.isDispersionEnabled = RX
            }
          },
          metadata: RX
        }, iR, LR), (0, ZX.j)(XX, null, uX, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isScatteringEnabled" in XX,
            get: XX => XX.isScatteringEnabled,
            set: (XX, RX) => {
              XX.isScatteringEnabled = RX
            }
          },
          metadata: RX
        }, cR, dR), (0, ZX.j)(XX, null, WX, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAlbedoToTintRefraction" in XX,
            get: XX => XX.useAlbedoToTintRefraction,
            set: (XX, RX) => {
              XX.useAlbedoToTintRefraction = RX
            }
          },
          metadata: RX
        }, QR, TR), (0, ZX.j)(XX, null, pX, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAlbedoToTintTranslucency" in XX,
            get: XX => XX.useAlbedoToTintTranslucency,
            set: (XX, RX) => {
              XX.useAlbedoToTintTranslucency = RX
            }
          },
          metadata: RX
        }, uR, jR), (0, ZX.j)(XX, null, BX, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "thicknessTexture" in XX,
            get: XX => XX.thicknessTexture,
            set: (XX, RX) => {
              XX.thicknessTexture = RX
            }
          },
          metadata: RX
        }, SR, zR), (0, ZX.j)(XX, null, VX, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "refractionTexture" in XX,
            get: XX => XX.refractionTexture,
            set: (XX, RX) => {
              XX.refractionTexture = RX
            }
          },
          metadata: RX
        }, WR, ZR), (0, ZX.j)(XX, null, MX, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: XX => "indexOfRefraction" in XX,
            get: XX => XX.indexOfRefraction,
            set: (XX, RX) => {
              XX.indexOfRefraction = RX
            }
          },
          metadata: RX
        }, JR, pR), (0, ZX.j)(XX, null, FX, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: XX => "invertRefractionY" in XX,
            get: XX => XX.invertRefractionY,
            set: (XX, RX) => {
              XX.invertRefractionY = RX
            }
          },
          metadata: RX
        }, MR, UR), (0, ZX.j)(XX, null, xX, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: XX => "linkRefractionWithTransparency" in XX,
            get: XX => XX.linkRefractionWithTransparency,
            set: (XX, RX) => {
              XX.linkRefractionWithTransparency = RX
            }
          },
          metadata: RX
        }, FR, xR), (0, ZX.j)(XX, null, IX, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "useMaskFromThicknessTexture" in XX,
            get: XX => XX.useMaskFromThicknessTexture,
            set: (XX, RX) => {
              XX.useMaskFromThicknessTexture = RX
            }
          },
          metadata: RX
        }, gR, ER), (0, ZX.j)(XX, null, HX, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "refractionIntensityTexture" in XX,
            get: XX => XX.refractionIntensityTexture,
            set: (XX, RX) => {
              XX.refractionIntensityTexture = RX
            }
          },
          metadata: RX
        }, tR, rR), (0, ZX.j)(XX, null, sX, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "translucencyIntensityTexture" in XX,
            get: XX => XX.translucencyIntensityTexture,
            set: (XX, RX) => {
              XX.translucencyIntensityTexture = RX
            }
          },
          metadata: RX
        }, XC, RC), (0, ZX.j)(XX, null, EX, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "translucencyColorTexture" in XX,
            get: XX => XX.translucencyColorTexture,
            set: (XX, RX) => {
              XX.translucencyColorTexture = RX
            }
          },
          metadata: RX
        }, aC, nC), (0, ZX.j)(XX, null, rX, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: XX => "useGltfStyleTextures" in XX,
            get: XX => XX.useGltfStyleTextures,
            set: (XX, RX) => {
              XX.useGltfStyleTextures = RX
            }
          },
          metadata: RX
        }, AC, oC), (0, ZX.j)(null, null, jX, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: XX => "_scatteringDiffusionProfileIndex" in XX,
            get: XX => XX._scatteringDiffusionProfileIndex,
            set: (XX, RX) => {
              XX._scatteringDiffusionProfileIndex = RX
            }
          },
          metadata: RX
        }, hR, PR), (0, ZX.j)(null, null, SX, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "refractionIntensity" in XX,
            get: XX => XX.refractionIntensity,
            set: (XX, RX) => {
              XX.refractionIntensity = RX
            }
          },
          metadata: RX
        }, GR, NR), (0, ZX.j)(null, null, zX, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "translucencyIntensity" in XX,
            get: XX => XX.translucencyIntensity,
            set: (XX, RX) => {
              XX.translucencyIntensity = RX
            }
          },
          metadata: RX
        }, eR, bR), (0, ZX.j)(null, null, UX, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: XX => "_volumeIndexOfRefraction" in XX,
            get: XX => XX._volumeIndexOfRefraction,
            set: (XX, RX) => {
              XX._volumeIndexOfRefraction = RX
            }
          },
          metadata: RX
        }, BR, VR), (0, ZX.j)(null, null, yX, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: XX => "minimumThickness" in XX,
            get: XX => XX.minimumThickness,
            set: (XX, RX) => {
              XX.minimumThickness = RX
            }
          },
          metadata: RX
        }, yR, kR), (0, ZX.j)(null, null, kX, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: XX => "maximumThickness" in XX,
            get: XX => XX.maximumThickness,
            set: (XX, RX) => {
              XX.maximumThickness = RX
            }
          },
          metadata: RX
        }, mR, vR), (0, ZX.j)(null, null, mX, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: XX => "useThicknessAsDepth" in XX,
            get: XX => XX.useThicknessAsDepth,
            set: (XX, RX) => {
              XX.useThicknessAsDepth = RX
            }
          },
          metadata: RX
        }, KR, qR), (0, ZX.j)(null, null, KX, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintColor" in XX,
            get: XX => XX.tintColor,
            set: (XX, RX) => {
              XX.tintColor = RX
            }
          },
          metadata: RX
        }, lR, YR), (0, ZX.j)(null, null, qX, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: XX => "tintColorAtDistance" in XX,
            get: XX => XX.tintColorAtDistance,
            set: (XX, RX) => {
              XX.tintColorAtDistance = RX
            }
          },
          metadata: RX
        }, DR, IR), (0, ZX.j)(null, null, YX, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: XX => "dispersion" in XX,
            get: XX => XX.dispersion,
            set: (XX, RX) => {
              XX.dispersion = RX
            }
          },
          metadata: RX
        }, wR, HR), (0, ZX.j)(null, null, DX, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: XX => "diffusionDistance" in XX,
            get: XX => XX.diffusionDistance,
            set: (XX, RX) => {
              XX.diffusionDistance = RX
            }
          },
          metadata: RX
        }, sR, OR), (0, ZX.j)(null, null, OX, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "translucencyColor" in XX,
            get: XX => XX.translucencyColor,
            set: (XX, RX) => {
              XX.translucencyColor = RX
            }
          },
          metadata: RX
        }, CC, fC), (0, ZX.j)(null, null, XR, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: XX => "applyAlbedoAfterSubSurface" in XX,
            get: XX => XX.applyAlbedoAfterSubSurface,
            set: (XX, RX) => {
              XX.applyAlbedoAfterSubSurface = RX
            }
          },
          metadata: RX
        }, iC, LC), (0, ZX.j)(null, null, RR, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: XX => "legacyTranslucency" in XX,
            get: XX => XX.legacyTranslucency,
            set: (XX, RX) => {
              XX.legacyTranslucency = RX
            }
          },
          metadata: RX
        }, cC, dC), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, XX.DEFAULT_LEGACY_TRANSLUCENCY = !1, XX
    })();
    var LR = CX(42330),
      cR = CX(42302),
      dR = CX(42339),
      hR = CX(42341),
      PR = CX(42343),
      GR = CX(42352),
      NR = CX(42361),
      eR = CX(42366),
      bR = CX(41861);
    const QR = {
      effect: null,
      subMesh: null
    };
    class TR extends((0, NR.b)((0, GR.c)(qX.c))) {}
    class uR extends((0, HX.e)(TR)) {
      constructor(XX) {
        super(XX), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class jR extends((0, eR.c)(OX.d)) {}
    let SR = (() => {
      var XX, RX;
      let fX, aX = jR,
        AX = [],
        oX = [];
      return XX = class extends aX {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(XX) {
          this._realTimeFiltering = XX, this.XCX(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(XX) {
          this._realTimeFilteringQuality = XX, this.XCX(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, ZX.b)(this, RX, "f")
        }
        set debugMode(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        constructor(CX, fX) {
          super(CX, fX, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || XX.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new vX.t(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = XX.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = wX.b.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new wX.b(0, 0, 0), this._albedoColor = new wX.b(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new wX.b(1, 1, 1), this._reflectionColor = new wX.b(1, 1, 1), this._emissiveColor = new wX.b(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = XX.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new BX.h(16), this._globalAmbientColor = new wX.b(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, RX.set(this, (0, ZX.k)(this, AX, 0)), this.debugLimit = ((0, ZX.k)(this, oX), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new DX(this), this.clearCoat = new XR(this), this.iridescence = new CR(this), this.anisotropy = new aR(this), this.sheen = new AR(this), this.subSurface = new iR(this), this.detailMap = new LR.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), gX.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = xX(this.Bx()), this.prePassConfiguration = new IX.b
        }
        get hasRenderTargetTextures() {
          return !!(gX.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === XX.PBRMATERIAL_OPAQUE || this._transparencyMode === XX.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === XX.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== XX.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(XX, RX, CX) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const fX = RX._drawWrapper;
          if (fX.effect && this.isFrozen && fX._wasPreviouslyReady && fX._wasPreviouslyUsingInstances === CX) return !0;
          RX.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), RX.materialDefines = new uR(this._eventInfo.defineNames));
          const aX = RX.materialDefines;
          if (this._isReadyForSubMesh(RX)) return !0;
          const nX = this.Bx(),
            AX = nX.gG();
          if (aX._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, nX.texturesEnabled)) {
            if (this._albedoTexture && gX.d.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && gX.d.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && gX.d.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && gX.d.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && gX.d.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const XX = this._getReflectionTexture();
            if (XX && gX.d.ReflectionTextureEnabled) {
              if (!XX.isReadyOrNotBlocking()) return !1;
              if (XX.irradianceTexture) {
                if (!XX.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!XX.sphericalPolynomial && XX.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && gX.d.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && gX.d.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (gX.d.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (AX.getCaps().standardDerivatives && this._bumpTexture && gX.d.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && gX.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = aX, this._eventInfo.subMesh = RX, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (aX._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (aX.AREALIGHTUSED || aX.CLUSTLIGHT_BATCH)
            for (let dX = 0; dX < XX.lightSources.length; dX++)
              if (!XX.lightSources[dX]._isReady()) return !1;
          if (AX.getCaps().standardDerivatives || XX.isVerticesDataPresent(KX.i.NormalKind) || (XX.createNormals(!0), pX.e.Warn("PBRMaterial: Normals have been created for the mesh: " + XX.name)), !(0, tX.c)(nX, XX, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const oX = RX.effect,
            iX = aX._areLightsDisposed,
            LX = this._prepareEffect(XX, RX.getRenderingMesh(), aX, this.onCompiled, this.onError, CX, null);
          let cX = !1;
          if (LX)
            if (this._onEffectCreatedObservable && (QR.effect = LX, QR.subMesh = RX, this._onEffectCreatedObservable.notifyObservers(QR)), this.allowShaderHotSwapping && oX && !LX.isReady()) {
              if (aX.markAsUnprocessed(), cX = this.isFrozen, iX) return aX._areLightsDisposed = !0, !1
            } else nX.resetCachedMaterial(), RX.setEffect(LX, aX, this._materialContext);
          return !(!RX.effect || !RX.effect.isReady()) && (aX._renderId = nX.getRenderId(), fX._wasPreviouslyReady = !cX, fX._wasPreviouslyUsingInstances = !!CX, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(RX, CX, fX) {
          let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(RX, CX, fX, AX, oX), !fX.isDirty) return null;
          fX.markAsProcessed();
          const iX = this.Bx().gG(),
            LX = new EX.c;
          let cX = 0;
          fX.USESPHERICALINVERTEX && LX.addFallback(cX++, "USESPHERICALINVERTEX"), fX.FOG && LX.addFallback(cX, "FOG"), fX.SPECULARAA && LX.addFallback(cX, "SPECULARAA"), fX.POINTSIZE && LX.addFallback(cX, "POINTSIZE"), fX.LOGARITHMICDEPTH && LX.addFallback(cX, "LOGARITHMICDEPTH"), fX.PARALLAX && LX.addFallback(cX, "PARALLAX"), fX.PARALLAX_RHS && LX.addFallback(cX, "PARALLAX_RHS"), fX.PARALLAXOCCLUSION && LX.addFallback(cX++, "PARALLAXOCCLUSION"), fX.ENVIRONMENTBRDF && LX.addFallback(cX++, "ENVIRONMENTBRDF"), fX.TANGENT && LX.addFallback(cX++, "TANGENT"), fX.BUMP && LX.addFallback(cX++, "BUMP"), cX = (0, tX.z)(fX, LX, this._maxSimultaneousLights, cX), fX.SPECULARTERM && LX.addFallback(cX++, "SPECULARTERM"), fX.USESPHERICALFROMREFLECTIONMAP && LX.addFallback(cX++, "USESPHERICALFROMREFLECTIONMAP"), fX.USEIRRADIANCEMAP && LX.addFallback(cX++, "USEIRRADIANCEMAP"), fX.LIGHTMAP && LX.addFallback(cX++, "LIGHTMAP"), fX.NORMAL && LX.addFallback(cX++, "NORMAL"), fX.AMBIENT && LX.addFallback(cX++, "AMBIENT"), fX.EMISSIVE && LX.addFallback(cX++, "EMISSIVE"), fX.VERTEXCOLOR && LX.addFallback(cX++, "VERTEXCOLOR"), fX.MORPHTARGETS && LX.addFallback(cX++, "MORPHTARGETS"), fX.MULTIVIEW && LX.addFallback(0, "MULTIVIEW");
          const dX = [KX.i.PositionKind];
          fX.NORMAL && dX.push(KX.i.NormalKind), fX.TANGENT && dX.push(KX.i.TangentKind);
          for (let XX = 1; XX <= 6; ++XX) fX["UV" + XX] && dX.push(`uv${1===XX?"":XX}`);
          fX.VERTEXCOLOR && dX.push(KX.i.ColorKind), (0, tX.H)(dX, RX, fX, LX), (0, tX.L)(dX, fX), (0, tX.O)(dX, RX, fX), (0, tX.D)(dX, RX, fX);
          let hX = "pbr";
          const PX = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            GX = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, tX.sb)(PX, GX, !0);
          const NX = ["Material", "Scene", "Mesh"],
            eX = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: fX.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = LX, this._eventInfo.fallbackRank = cX, this._eventInfo.defines = fX, this._eventInfo.uniforms = PX, this._eventInfo.attributes = dX, this._eventInfo.samplers = GX, this._eventInfo.uniformBuffersNames = NX, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RX, this._eventInfo.indexParameters = eX, this._callbackPluginEventGeneric(128, this._eventInfo), PR.d.AddUniformsAndSamplers(PX, GX), IX.b.AddUniforms(PX), IX.b.AddSamplers(GX), (0, cR.d)(PX), this._useVertexPulling) {
            const XX = CX?.geometry;
            XX && (this._vertexPullingMetadata = (0, dR.h)(XX), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((XX, RX) => {
              PX.push(`vp_${RX}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          sX.e && (sX.e.PrepareUniforms(PX, fX), sX.e.PrepareSamplers(GX, fX)), (0, tX.vb)({
            uniformsNames: PX,
            uniformBuffersNames: NX,
            samplers: GX,
            defines: fX,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const bX = {};
          this.customShaderNameResolve && (hX = this.customShaderNameResolve(hX, PX, NX, GX, fX, dX, bX));
          const QX = fX.toString(),
            TX = iX.createEffect(hX, {
              attributes: dX,
              uniformsNames: PX,
              uniformBuffersNames: NX,
              samplers: GX,
              defines: QX,
              fallbacks: LX,
              onCompiled: aX,
              onError: nX,
              indexParameters: eX,
              processFinalCode: bX.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: fX.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: XX._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, iX);
          return this._eventInfo.customCode = void 0, TX
        }
        _prepareDefines(RX, CX, fX) {
          let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const AX = CX.hasThinInstances,
            oX = this.Bx(),
            iX = oX.gG();
          (0, tX.Z)(oX, RX, fX, !0, this._maxSimultaneousLights, this._disableLighting), fX._needNormals = !0, (0, tX.fb)(oX, fX);
          const LX = this.needAlphaBlendingForMesh(RX) && this.Bx().useOrderIndependentTransparency;
          if ((0, tX.nb)(oX, fX, this.canRenderToMRT && !LX), (0, tX.jb)(oX, fX, LX), PR.d.PrepareDefines(iX.currentRenderPassId, RX, fX), fX.METALLICWORKFLOW = this.isMetallicWorkflow(), fX._areTexturesDirty) {
            fX._needUVs = !1;
            for (let XX = 1; XX <= 6; ++XX) fX["MAINUV" + XX] = !1;
            if (oX.texturesEnabled) {
              fX.ALBEDODIRECTUV = 0, fX.BASE_WEIGHTDIRECTUV = 0, fX.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, fX.AMBIENTDIRECTUV = 0, fX.OPACITYDIRECTUV = 0, fX.EMISSIVEDIRECTUV = 0, fX.REFLECTIVITYDIRECTUV = 0, fX.MICROSURFACEMAPDIRECTUV = 0, fX.METALLIC_REFLECTANCEDIRECTUV = 0, fX.REFLECTANCEDIRECTUV = 0, fX.BUMPDIRECTUV = 0, fX.LIGHTMAPDIRECTUV = 0, iX.getCaps().textureLOD && (fX.LODBASEDMICROSFURACE = !0), this._albedoTexture && gX.d.DiffuseTextureEnabled ? ((0, tX.bb)(this._albedoTexture, fX, "ALBEDO"), fX.GAMMAALBEDO = this._albedoTexture.gammaSpace) : fX.ALBEDO = !1, this._baseWeightTexture && gX.d.BaseWeightTextureEnabled ? (0, tX.bb)(this._baseWeightTexture, fX, "BASE_WEIGHT") : fX.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && gX.d.BaseDiffuseRoughnessTextureEnabled ? (0, tX.bb)(this._baseDiffuseRoughnessTexture, fX, "BASE_DIFFUSE_ROUGHNESS") : fX.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && gX.d.AmbientTextureEnabled ? ((0, tX.bb)(this._ambientTexture, fX, "AMBIENT"), fX.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : fX.AMBIENT = !1, this._opacityTexture && gX.d.OpacityTextureEnabled ? ((0, tX.bb)(this._opacityTexture, fX, "OPACITY"), fX.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : fX.OPACITY = !1;
              const XX = this._getReflectionTexture(),
                RX = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || iX.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, tX.Y)(oX, XX, fX, this.realTimeFiltering, this.realTimeFilteringQuality, !RX), this._lightmapTexture && gX.d.LightmapTextureEnabled ? ((0, tX.bb)(this._lightmapTexture, fX, "LIGHTMAP"), fX.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, fX.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, fX.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : fX.LIGHTMAP = !1, this._emissiveTexture && gX.d.EmissiveTextureEnabled ? ((0, tX.bb)(this._emissiveTexture, fX, "EMISSIVE"), fX.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : fX.EMISSIVE = !1, gX.d.SpecularTextureEnabled ? (this._metallicTexture ? ((0, tX.bb)(this._metallicTexture, fX, "REFLECTIVITY"), fX.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, fX.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, fX.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, fX.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, fX.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, tX.bb)(this._reflectivityTexture, fX, "REFLECTIVITY"), fX.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, fX.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, fX.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : fX.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (fX.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, tX.bb)(this._metallicReflectanceTexture, fX, "METALLIC_REFLECTANCE"), fX.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : fX.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, tX.bb)(this._reflectanceTexture, fX, "REFLECTANCE"), fX.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : fX.REFLECTANCE = !1) : (fX.METALLIC_REFLECTANCE = !1, fX.REFLECTANCE = !1), this._microSurfaceTexture ? (0, tX.bb)(this._microSurfaceTexture, fX, "MICROSURFACEMAP") : fX.MICROSURFACEMAP = !1) : (fX.REFLECTIVITY = !1, fX.MICROSURFACEMAP = !1), iX.getCaps().standardDerivatives && this._bumpTexture && gX.d.BumpTextureEnabled && !this._disableBumpMap ? ((0, tX.bb)(this._bumpTexture, fX, "BUMP"), this._useParallax && this._albedoTexture && gX.d.DiffuseTextureEnabled ? (fX.PARALLAX = !0, fX.PARALLAX_RHS = oX.useRightHandedSystem, fX.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : fX.PARALLAX = !1, fX.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (fX.BUMP = !1, fX.PARALLAX = !1, fX.PARALLAX_RHS = !1, fX.PARALLAXOCCLUSION = !1, fX.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && gX.d.ReflectionTextureEnabled ? (fX.ENVIRONMENTBRDF = !0, fX.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (fX.ENVIRONMENTBRDF = !1, fX.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? fX.ALPHAFROMALBEDO = !0 : fX.ALPHAFROMALBEDO = !1
            }
            fX.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === XX.LIGHTFALLOFF_STANDARD ? (fX.USEPHYSICALLIGHTFALLOFF = !1, fX.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === XX.LIGHTFALLOFF_GLTF ? (fX.USEPHYSICALLIGHTFALLOFF = !1, fX.USEGLTFLIGHTFALLOFF = !0) : (fX.USEPHYSICALLIGHTFALLOFF = !0, fX.USEGLTFLIGHTFALLOFF = !1), fX.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? fX.TWOSIDEDLIGHTING = !0 : fX.TWOSIDEDLIGHTING = !1, fX.MIRRORED = !!oX._mirroredCameraPosition, fX.SPECULARAA = iX.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(fX._areTexturesDirty || fX._areMiscDirty) && (fX.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, fX.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, fX.ALPHABLEND = this.needAlphaBlendingForMesh(RX), fX.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, fX.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), fX._areTexturesDirty && (fX.TEXTURE_REPETITION_MODE = iX.version > 1 || iX.isWebGPU ? this.textureRepetitionMode : 0), fX._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(fX), fX.FORCENORMALFORWARD = this._forceNormalForward, fX.RADIANCEOCCLUSION = this._useRadianceOcclusion, fX.HORIZONOCCLUSION = this._useHorizonOcclusion, fX._areMiscDirty && ((0, tX.cb)(RX, oX, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RX), fX, this._applyDecalMapAfterDetailMap, this._useVertexPulling, CX, this._isVertexOutputInvariant), fX.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !RX.isVerticesDataPresent(KX.i.NormalKind), fX.DEBUGMODE = this._debugMode), (0, tX.V)(oX, iX, this, fX, !!aX, nX, AX), this._eventInfo.defines = fX, this._eventInfo.mesh = RX, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, tX.T)(RX, fX, !0, !0, !0, this._transparencyMode !== XX.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(XX, RX, CX) {
          const fX = {
            clipPlane: !1,
            useInstances: !1,
            ...CX
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const CX = new uR(this._eventInfo.defineNames),
              aX = this._prepareEffect(XX, XX, CX, void 0, void 0, fX.useInstances, fX.clipPlane);
            this._onEffectCreatedObservable && (QR.effect = aX, QR.subMesh = null, this._onEffectCreatedObservable.notifyObservers(QR)), aX.isReady() ? RX && RX(this) : aX.onCompileObservable.add((() => {
              RX && RX(this)
            }))
          })()
        }
        buildUniformLayout() {
          const XX = this._uniformBuffer;
          XX.addUniform("vAlbedoInfos", 2), XX.addUniform("vBaseWeightInfos", 2), XX.addUniform("vBaseDiffuseRoughnessInfos", 2), XX.addUniform("vAmbientInfos", 4), XX.addUniform("vOpacityInfos", 2), XX.addUniform("vEmissiveInfos", 2), XX.addUniform("vLightmapInfos", 2), XX.addUniform("vReflectivityInfos", 3), XX.addUniform("vMicroSurfaceSamplerInfos", 2), XX.addUniform("vBumpInfos", 3), XX.addUniform("albedoMatrix", 16), XX.addUniform("baseWeightMatrix", 16), XX.addUniform("baseDiffuseRoughnessMatrix", 16), XX.addUniform("ambientMatrix", 16), XX.addUniform("opacityMatrix", 16), XX.addUniform("emissiveMatrix", 16), XX.addUniform("lightmapMatrix", 16), XX.addUniform("reflectivityMatrix", 16), XX.addUniform("microSurfaceSamplerMatrix", 16), XX.addUniform("bumpMatrix", 16), XX.addUniform("vTangentSpaceParams", 2), XX.addUniform("vAlbedoColor", 4), XX.addUniform("baseWeight", 1), XX.addUniform("baseDiffuseRoughness", 1), XX.addUniform("vLightingIntensity", 4), XX.addUniform("pointSize", 1), XX.addUniform("vReflectivityColor", 4), XX.addUniform("vEmissiveColor", 3), XX.addUniform("vAmbientColor", 3), XX.addUniform("vDebugMode", 2), XX.addUniform("vMetallicReflectanceFactors", 4), XX.addUniform("vMetallicReflectanceInfos", 2), XX.addUniform("metallicReflectanceMatrix", 16), XX.addUniform("vReflectanceInfos", 2), XX.addUniform("reflectanceMatrix", 16), XX.addUniform("cameraInfo", 4), XX.addUniform("vTextureRepetitionHexTilingParams", 4), (0, tX.pb)(XX, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(XX, RX, CX) {
          const fX = this.Bx(),
            aX = CX.materialDefines;
          if (!aX) return;
          const nX = CX.effect;
          if (!nX) return;
          this._activeEffect = nX, RX.getMeshUniformBuffer().bindToEffect(nX, "Mesh"), RX.transferToEffect(XX);
          const AX = fX.gG();
          this._uniformBuffer.bindToEffect(nX, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fX, RX, XX, this.isFrozen), PR.d.Bind(AX.currentRenderPassId, this._activeEffect, RX, XX, this);
          const oX = fX.activeCamera;
          oX ? this._uniformBuffer.updateFloat4("cameraInfo", oX.minZ, oX.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const iX = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", iX[0], iX[1], iX[2], iX[3]), this._eventInfo.subMesh = CX, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), aX.OBJECTSPACE_NORMALMAP && (XX.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const LX = this._mustRebind(fX, nX, CX, RX.visibility),
            cX = AX._features.needToAlwaysBindUniformBuffers;
          (0, tX.g)(RX, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, dR.d)(this._activeEffect, this._vertexPullingMetadata);
          let dX = null;
          const hX = this._uniformBuffer;
          if (LX) {
            if (this.bindViewProjection(nX), dX = this._getReflectionTexture(), !hX.useUbo || !this.isFrozen || !hX.isSync || CX._drawWrapper._forceRebindOnNextCall) {
              if (fX.texturesEnabled && (this._albedoTexture && gX.d.DiffuseTextureEnabled && (hX.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, tX.w)(this._albedoTexture, hX, "albedo")), this._baseWeightTexture && gX.d.BaseWeightTextureEnabled && (hX.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, tX.w)(this._baseWeightTexture, hX, "baseWeight")), this._baseDiffuseRoughnessTexture && gX.d.BaseDiffuseRoughnessTextureEnabled && (hX.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, tX.w)(this._baseDiffuseRoughnessTexture, hX, "baseDiffuseRoughness")), this._ambientTexture && gX.d.AmbientTextureEnabled && (hX.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, tX.w)(this._ambientTexture, hX, "ambient")), this._opacityTexture && gX.d.OpacityTextureEnabled && (hX.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, tX.w)(this._opacityTexture, hX, "opacity")), this._emissiveTexture && gX.d.EmissiveTextureEnabled && (hX.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, tX.w)(this._emissiveTexture, hX, "emissive")), this._lightmapTexture && gX.d.LightmapTextureEnabled && (hX.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, tX.w)(this._lightmapTexture, hX, "lightmap")), gX.d.SpecularTextureEnabled && (this._metallicTexture ? (hX.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, tX.w)(this._metallicTexture, hX, "reflectivity")) : this._reflectivityTexture && (hX.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, tX.w)(this._reflectivityTexture, hX, "reflectivity")), this._metallicReflectanceTexture && (hX.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, tX.w)(this._metallicReflectanceTexture, hX, "metallicReflectance")), this._reflectanceTexture && aX.REFLECTANCE && (hX.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, tX.w)(this._reflectanceTexture, hX, "reflectance")), this._microSurfaceTexture && (hX.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, tX.w)(this._microSurfaceTexture, hX, "microSurfaceSampler"))), this._bumpTexture && AX.getCaps().standardDerivatives && gX.d.BumpTextureEnabled && !this._disableBumpMap && (hX.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, tX.w)(this._bumpTexture, hX, "bump"), fX._mirroredCameraPosition ? hX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : hX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, tX.k)(fX, aX, hX, this._reflectionColor, dX, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && hX.updateFloat("pointSize", this.pointSize), aX.METALLICWORKFLOW) {
                wX.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, wX.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const XX = this.subSurface?._indexOfRefraction ?? 1.5,
                  RX = 1;
                wX.k.Color4[0].b = XX;
                const CX = Math.pow((XX - RX) / (XX + RX), 2);
                wX.k.Color4[0].a = CX, hX.updateDirectColor4("vReflectivityColor", wX.k.Color4[0]), hX.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else hX.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              hX.updateColor3("vEmissiveColor", gX.d.EmissiveTextureEnabled ? this._emissiveColor : wX.b.BlackReadOnly), !aX.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? hX.updateColor4("vAlbedoColor", this._albedoColor, 1) : hX.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), hX.updateFloat("baseWeight", this._baseWeight), hX.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * fX.environmentIntensity, this._lightingInfos.w = this._specularIntensity, hX.updateVector4("vLightingIntensity", this._lightingInfos), fX.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), hX.updateColor3("vAmbientColor", this._globalAmbientColor), hX.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            fX.texturesEnabled && (this._albedoTexture && gX.d.DiffuseTextureEnabled && hX.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && gX.d.BaseWeightTextureEnabled && hX.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && gX.d.BaseDiffuseRoughnessTextureEnabled && hX.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && gX.d.AmbientTextureEnabled && hX.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && gX.d.OpacityTextureEnabled && hX.setTexture("opacitySampler", this._opacityTexture), (0, tX.n)(fX, aX, hX, dX, this.realTimeFiltering), aX.ENVIRONMENTBRDF && hX.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && gX.d.EmissiveTextureEnabled && hX.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && gX.d.LightmapTextureEnabled && hX.setTexture("lightmapSampler", this._lightmapTexture), gX.d.SpecularTextureEnabled && (this._metallicTexture ? hX.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && hX.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && hX.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && aX.REFLECTANCE && hX.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && hX.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && AX.getCaps().standardDerivatives && gX.d.BumpTextureEnabled && !this._disableBumpMap && hX.setTexture("bumpSampler", this._bumpTexture)), this.Bx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(RX) && this.Bx().depthPeelingRenderer.bind(nX), this._eventInfo.subMesh = CX, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, cR.e)(this._activeEffect, this, fX), this.bindEyePosition(nX)
          } else cX && (this._needToBindSceneUbo = !0);
          !LX && this.isFrozen && !cX || !fX.lightsEnabled || this._disableLighting || (0, tX.o)(fX, RX, this._activeEffect, aX, this._maxSimultaneousLights), !LX && this.isFrozen || ((fX.fogEnabled && RX.applyFog && fX.fogMode !== mX.g.FOGMODE_NONE || dX || this.subSurface.refractionTexture || RX.receiveShadows || aX.PREPASS || aX.CLUSTLIGHT_BATCH) && this.bindView(nX), (0, tX.j)(fX, RX, this._activeEffect, !0), aX.NUM_MORPH_INFLUENCERS && (0, tX.s)(RX, this._activeEffect), aX.BAKED_VERTEX_ANIMATION_TEXTURE && RX.bakedVertexAnimationManager?.bind(nX, aX.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, tX.r)(aX, this._activeEffect, fX)), this._afterBind(RX, this._activeEffect, CX), hX.update()
        }
        getAnimatables() {
          const XX = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && XX.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && XX.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && XX.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && XX.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && XX.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && XX.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && XX.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? XX.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && XX.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && XX.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && XX.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && XX.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && XX.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && XX.push(this._microSurfaceTexture), XX
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.Bx().environmentTexture
        }
        getActiveTextures() {
          const XX = super.getActiveTextures();
          return this._albedoTexture && XX.push(this._albedoTexture), this._baseWeightTexture && XX.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && XX.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && XX.push(this._ambientTexture), this._opacityTexture && XX.push(this._opacityTexture), this._reflectionTexture && XX.push(this._reflectionTexture), this._emissiveTexture && XX.push(this._emissiveTexture), this._reflectivityTexture && XX.push(this._reflectivityTexture), this._metallicTexture && XX.push(this._metallicTexture), this._metallicReflectanceTexture && XX.push(this._metallicReflectanceTexture), this._reflectanceTexture && XX.push(this._reflectanceTexture), this._microSurfaceTexture && XX.push(this._microSurfaceTexture), this._bumpTexture && XX.push(this._bumpTexture), this._lightmapTexture && XX.push(this._lightmapTexture), XX
        }
        hasTexture(XX) {
          return !!super.hasTexture(XX) || (this._albedoTexture === XX || (this._baseWeightTexture === XX || (this._baseDiffuseRoughnessTexture === XX || (this._ambientTexture === XX || (this._opacityTexture === XX || (this._reflectionTexture === XX || (this._emissiveTexture === XX || (this._reflectivityTexture === XX || (this._metallicTexture === XX || (this._metallicReflectanceTexture === XX || (this._reflectanceTexture === XX || (this._microSurfaceTexture === XX || (this._bumpTexture === XX || this._lightmapTexture === XX)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const XX = this.Bx().enableSubSurfaceForPrePass();
          return XX && (XX.enabled = !0), !0
        }
        dispose(XX, RX) {
          this._breakShaderLoadedCheck = !0, RX && (this._environmentBRDFTexture && this.Bx().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(XX, RX)
        }
      }, RX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(aX[Symbol.metadata] ?? null) : void 0;
        fX = [(0, JX.f)("_markAllSubMeshesAsMiscDirty")], (0, ZX.j)(XX, null, fX, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "debugMode" in XX,
            get: XX => XX.debugMode,
            set: (XX, RX) => {
              XX.debugMode = RX
            }
          },
          metadata: RX
        }, AX, oX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX.PBRMATERIAL_OPAQUE = nX.e.MATERIAL_OPAQUE, XX.PBRMATERIAL_ALPHATEST = nX.e.MATERIAL_ALPHATEST, XX.PBRMATERIAL_ALPHABLEND = nX.e.MATERIAL_ALPHABLEND, XX.PBRMATERIAL_ALPHATESTANDBLEND = nX.e.MATERIAL_ALPHATESTANDBLEND, XX.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, XX.LIGHTFALLOFF_PHYSICAL = 0, XX.LIGHTFALLOFF_GLTF = 1, XX.LIGHTFALLOFF_STANDARD = 2, XX.ForceGLSL = !1, XX._ShaderLoader = new hR.b((() => [Promise.all([CX.e(636), CX.e(647)]).then((() => CX(65044))), Promise.all([CX.e(641), CX.e(637), CX.e(698), CX.e(650), CX.e(697)]).then((() => CX(65057)))]), (() => [Promise.all([CX.e(655), CX.e(657), CX.e(664)]).then((() => CX(65136))), Promise.all([CX.e(655), CX.e(658), CX.e(701), CX.e(668), CX.e(700)]).then((() => CX(65158)))])), XX
    })();
    Object.getOwnPropertyDescriptor(SR.prototype, "decalMap") || Object.defineProperty(SR.prototype, "decalMap", (0, bR.d)("PBRBaseMaterial", "decalMap")), (0, CX(54229).b)();
    var zR = CX(41994);
    var WR = CX(42064),
      ZR = CX(54215),
      JR = CX(41806),
      pR = CX(41818),
      BR = CX(41922);
    let VR = !1;
    const MR = new wX.d,
      UR = new wX.d;
    class FR extends ZR.c {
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
      set wrapU(XX) {
        if (this._textures)
          for (let RX = 0; RX < this._textures.length; RX++) this._textures[RX].wrapU = XX
      }
      set wrapV(XX) {
        if (this._textures)
          for (let RX = 0; RX < this._textures.length; RX++) this._textures[RX].wrapV = XX
      }
      constructor(XX, RX, CX, fX, aX, nX) {
        const AX = !(!aX || !aX.generateMipMaps) && aX.generateMipMaps,
          oX = !(!aX || !aX.generateDepthTexture) && aX.generateDepthTexture,
          iX = aX && aX.depthTextureFormat ? aX.depthTextureFormat : 15,
          LX = !aX || void 0 === aX.doNotChangeAspectRatio || aX.doNotChangeAspectRatio,
          cX = !(!aX || !aX.drawOnlyOnFirstAttachmentByDefault) && aX.drawOnlyOnFirstAttachmentByDefault;
        if (super(XX, RX, fX, AX, LX, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), VR || (VR = !0, pR.ThinEngine.prototype.restoreSingleAttachment = function() {
            const XX = this._gl;
            this.bindAttachments([XX.BACK])
          }, pR.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const XX = this._gl;
            this.bindAttachments([XX.COLOR_ATTACHMENT0])
          }, pR.ThinEngine.prototype.buildTextureLayout = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const CX = this._gl,
              fX = [];
            if (RX) fX.push(CX.BACK);
            else
              for (let aX = 0; aX < XX.length; aX++) XX[aX] ? fX.push(CX["COLOR_ATTACHMENT" + aX]) : fX.push(CX.NONE);
            return fX
          }, pR.ThinEngine.prototype.bindAttachments = function(XX) {
            const RX = this._gl,
              CX = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, CX)
              for (let fX = 0; fX < XX.length; fX++) XX[fX] !== RX.NONE && CX[fX] && (0, BR.j)(CX[fX].format) && (this._integerMRTAttachmentsMask |= 1 << fX);
            RX.drawBuffers(XX)
          }, pR.ThinEngine.prototype.clearAttachments = function(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const AX = this._currentRenderTarget?.textures;
            let oX = !1;
            if (CX && XX && AX)
              for (let iX = 0; iX < RX.length; iX++) {
                const XX = AX[iX];
                if (RX[iX] !== this._gl.NONE && XX && (0, BR.j)(XX.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  oX = !0;
                  break
                }
              }
            if (!oX || !XX || !AX) return this.bindAttachments(RX), void this.clear(XX, CX, fX, aX, nX);
            this.bindAttachments(RX), this._applyColorWriteState();
            for (let iX = 0; iX < RX.length; iX++) {
              const CX = AX[iX];
              if (RX[iX] !== this._gl.NONE && CX) {
                let RX = XX;
                if ((0, BR.j)(CX.format)) {
                  const fX = (0, BR.n)(CX.type);
                  RX = fX ? MR : UR;
                  const aX = fX ? 255 : 1;
                  RX.r = Math.round(XX.r * aX), RX.g = Math.round(XX.g * aX), RX.b = Math.round(XX.b * aX), RX.a = Math.round(XX.a * aX)
                }
                this._clearColorAttachment(iX, RX, CX.format, CX.type)
              }
            }
            if (fX || aX) {
              const XX = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, fX, aX, nX)
              } finally {
                this._integerMRTAttachmentsMask = XX
              }
            }
          }, pR.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, XX.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(XX), RX || this.generateMipMapsMultiFramebuffer(XX), CX && (XX._MSAAFramebuffer && this._bindUnboundFramebuffer(XX._framebuffer), CX()), this._bindUnboundFramebuffer(null)
          }, pR.ThinEngine.prototype.createMultipleRenderTarget = function(XX, RX) {
            let CX, fX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              aX = !1,
              nX = !0,
              AX = !1,
              oX = !1,
              iX = 1,
              LX = 1,
              cX = [],
              dX = [],
              hX = [],
              PX = [],
              GX = [],
              NX = [],
              eX = [],
              bX = [],
              QX = [],
              TX = !1;
            const uX = this._createHardwareRenderTargetWrapper(!0, !1, XX);
            void 0 !== RX && (aX = void 0 !== RX.generateMipMaps && RX.generateMipMaps, nX = void 0 === RX.generateDepthBuffer || RX.generateDepthBuffer, AX = void 0 !== RX.generateStencilBuffer && RX.generateStencilBuffer, oX = void 0 !== RX.generateDepthTexture && RX.generateDepthTexture, iX = RX.ioX ?? 1, LX = RX.samples ?? LX, cX = RX.types || cX, dX = RX.samplingModes || dX, hX = RX.useSRGBBuffers || hX, PX = RX.formats || PX, GX = RX.targetTypes || GX, NX = RX.faceIndex || NX, eX = RX.layerIndex || eX, bX = RX.layerCounts || bX, QX = RX.labels || QX, TX = RX.dontCreateTextures ?? !1, this.zN > 1 && (13 === RX.depthTextureFormat || 17 === RX.depthTextureFormat || 16 === RX.depthTextureFormat || 14 === RX.depthTextureFormat || 18 === RX.depthTextureFormat) && (CX = RX.depthTextureFormat)), void 0 === CX && (CX = AX ? 13 : 14);
            const jX = this._gl,
              SX = this._currentFramebuffer,
              zX = jX.createFramebuffer();
            this._bindUnboundFramebuffer(zX);
            const WX = XX.width ?? XX,
              ZX = XX.height ?? XX,
              JX = [],
              BX = [],
              VX = this.zN > 1 && (13 === CX || 17 === CX || 18 === CX);
            uX.label = RX?.label ?? "MultiRenderTargetWrapper", uX._framebuffer = zX, uX._generateDepthBuffer = oX || nX, uX._generateStencilBuffer = oX ? VX : AX, uX._depthStencilBuffer = this._setupFramebufferDepthAttachments(uX._generateStencilBuffer, uX._generateDepthBuffer, WX, ZX, 1, CX), uX._attachments = BX;
            for (let MX = 0; MX < iX; MX++) {
              let XX = dX[MX] || 3,
                RX = cX[MX] || 0,
                CX = hX[MX] || !1;
              const fX = PX[MX] || 5,
                nX = GX[MX] || 3553,
                AX = bX[MX] ?? 1;
              (1 !== RX || this._caps.textureFloatLinearFiltering) && (2 !== RX || this._caps.textureHalfFloatLinearFiltering) || (XX = 1);
              const oX = this._getSamplingParameters(XX, aX);
              1 !== RX || this._caps.textureFloat || (RX = 0, pX.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), CX = CX && this._caps.supportSRGBBuffers && (this.zN > 1 || this.isWebGPU);
              const iX = this.zN > 1,
                LX = jX[iX ? "COLOR_ATTACHMENT" + MX : "COLOR_ATTACHMENT" + MX + "_WEBGL"];
              if (BX.push(LX), -1 === nX || TX) continue;
              const NX = new JR.b(this, 6);
              JX[MX] = NX, jX.activeTexture(jX["TEXTURE" + MX]), jX.bindTexture(nX, NX._hardwareTexture.underlyingResource), jX.texParameteri(nX, jX.TEXTURE_MAG_FILTER, oX.mag), jX.texParameteri(nX, jX.TEXTURE_MIN_FILTER, oX.min), jX.texParameteri(nX, jX.TEXTURE_WRAP_S, jX.CLAMP_TO_EDGE), jX.texParameteri(nX, jX.TEXTURE_WRAP_T, jX.CLAMP_TO_EDGE);
              const eX = this._getRGBABufferInternalSizedFormat(RX, fX, CX),
                SX = this._getInternalFormat(fX),
                zX = this._getWebGLTextureType(RX);
              if (!iX || 35866 !== nX && 32879 !== nX)
                if (34067 === nX) {
                  for (let XX = 0; XX < 6; XX++) jX.texImage2D(jX.TEXTURE_CUBE_MAP_POSITIVE_X + XX, 0, eX, WX, ZX, 0, SX, zX, null);
                  NX.isCube = !0
                } else jX.texImage2D(jX.TEXTURE_2D, 0, eX, WX, ZX, 0, SX, zX, null);
              else 35866 === nX ? NX.is2DArray = !0 : NX.is3D = !0, NX.baseDepth = NX.depth = AX, jX.texImage3D(nX, 0, eX, WX, ZX, AX, 0, SX, zX, null);
              aX && jX.generateMipmap(nX), this._bindTextureDirectly(nX, null), NX.baseWidth = WX, NX.baseHeight = ZX, NX.width = WX, NX.height = ZX, NX.isReady = !0, NX.samples = 1, NX.generateMipMaps = aX, NX.samplingMode = XX, NX.type = RX, NX._useSRGBBuffer = CX, NX.format = fX, NX.label = QX[MX] ?? uX.label + "-Texture" + MX, this._internalTexturesCache.push(NX)
            }
            if (oX && this._caps.depthTextureExtension && !TX) {
              const XX = new JR.b(this, 14);
              let RX = 5,
                fX = jX.DEPTH_COMPONENT16,
                nX = jX.DEPTH_COMPONENT,
                AX = jX.UNSIGNED_SHORT,
                oX = jX.DEPTH_ATTACHMENT;
              this.zN < 2 ? fX = jX.DEPTH_COMPONENT : 14 === CX ? (RX = 1, AX = jX.FLOAT, fX = jX.DEPTH_COMPONENT32F) : 18 === CX ? (RX = 0, AX = jX.FLOAT_32_UNSIGNED_INT_24_8_REV, fX = jX.DEPTH32F_STENCIL8, nX = jX.DEPTH_STENCIL, oX = jX.DEPTH_STENCIL_ATTACHMENT) : 16 === CX ? (RX = 0, AX = jX.UNSIGNED_INT, fX = jX.DEPTH_COMPONENT24, oX = jX.DEPTH_ATTACHMENT) : 13 !== CX && 17 !== CX || (RX = 12, AX = jX.UNSIGNED_INT_24_8, fX = jX.DEPTH24_STENCIL8, nX = jX.DEPTH_STENCIL, oX = jX.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(jX.TEXTURE_2D, XX, !0), jX.texParameteri(jX.TEXTURE_2D, jX.TEXTURE_MAG_FILTER, jX.NEAREST), jX.texParameteri(jX.TEXTURE_2D, jX.TEXTURE_MIN_FILTER, jX.NEAREST), jX.texParameteri(jX.TEXTURE_2D, jX.TEXTURE_WRAP_S, jX.CLAMP_TO_EDGE), jX.texParameteri(jX.TEXTURE_2D, jX.TEXTURE_WRAP_T, jX.CLAMP_TO_EDGE), jX.texImage2D(jX.TEXTURE_2D, 0, fX, WX, ZX, 0, nX, AX, null), jX.framebufferTexture2D(jX.FRAMEBUFFER, oX, jX.TEXTURE_2D, XX._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(jX.TEXTURE_2D, null), uX._depthStencilTexture = XX, uX._depthStencilTextureWithStencil = VX, XX.baseWidth = WX, XX.baseHeight = ZX, XX.width = WX, XX.height = ZX, XX.isReady = !0, XX.samples = 1, XX.generateMipMaps = aX, XX.samplingMode = 1, XX.format = CX, XX.type = RX, XX.label = uX.label + "-DepthStencil", JX[iX] = XX, this._internalTexturesCache.push(XX)
            }
            if (uX.setTextures(JX), fX && jX.drawBuffers(BX), this._bindUnboundFramebuffer(SX), uX.setLayerAndFaceIndices(eX, NX), this.resetTextureCache(), TX) {
              if (LX > 1) {
                const XX = jX.createFramebuffer();
                if (!XX) throw new Error("Unable to create multi sampled framebuffer");
                uX._samples = LX, uX._MSAAFramebuffer = XX, iX > 0 && fX && (this._bindUnboundFramebuffer(XX), jX.drawBuffers(BX), this._bindUnboundFramebuffer(SX))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(uX, LX, fX);
            return uX
          }, pR.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(XX, RX) {
            let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.zN < 2 || !XX) return 1;
            if (XX.samples === RX) return RX;
            const fX = this._gl;
            RX = Math.min(RX, this.getCaps().maxMSAASamples), XX._depthStencilBuffer && (fX.deleteRenderbuffer(XX._depthStencilBuffer), XX._depthStencilBuffer = null), XX._MSAAFramebuffer && (fX.deleteFramebuffer(XX._MSAAFramebuffer), XX._MSAAFramebuffer = null);
            const aX = XX._attachments.length;
            for (let AX = 0; AX < aX; AX++) {
              const RX = XX.textures[AX]._hardwareTexture;
              RX?.releaseMSAARenderBuffers()
            }
            if (RX > 1 && "function" === typeof fX.renderbufferStorageMultisample) {
              const nX = fX.createFramebuffer();
              if (!nX) throw new Error("Unable to create multi sampled framebuffer");
              XX._MSAAFramebuffer = nX, this._bindUnboundFramebuffer(nX);
              const AX = [];
              for (let CX = 0; CX < aX; CX++) {
                const aX = XX.textures[CX],
                  nX = aX._hardwareTexture,
                  oX = fX[this.zN > 1 ? "COLOR_ATTACHMENT" + CX : "COLOR_ATTACHMENT" + CX + "_WEBGL"],
                  iX = this._createRenderBuffer(aX.width, aX.height, RX, -1, this._getRGBABufferInternalSizedFormat(aX.type, aX.format, aX._useSRGBBuffer), oX);
                if (!iX) throw new Error("Unable to create multi sampled framebuffer");
                nX.addMSAARenderBuffer(iX), aX.samples = RX, AX.push(oX)
              }
              CX && fX.drawBuffers(AX)
            } else this._bindUnboundFramebuffer(XX._framebuffer);
            const nX = XX._depthStencilTexture ? XX._depthStencilTexture.format : void 0;
            return XX._depthStencilBuffer = this._setupFramebufferDepthAttachments(XX._generateStencilBuffer, XX._generateDepthBuffer, XX.width, XX.height, RX, nX), this._bindUnboundFramebuffer(null), XX._samples = RX, RX
          }, pR.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(XX) {
            const RX = XX,
              CX = this._gl;
            if (RX.isMulti)
              for (let fX = 0; fX < RX._attachments.length; fX++) {
                const XX = RX.textures[fX];
                !XX?.generateMipMaps || XX?.isCube || XX?.is3D || (this._bindTextureDirectly(CX.TEXTURE_2D, XX, !0), CX.generateMipmap(CX.TEXTURE_2D), this._bindTextureDirectly(CX.TEXTURE_2D, null))
              }
          }, pR.ThinEngine.prototype.resolveMultiFramebuffer = function(XX) {
            const RX = XX,
              CX = this._gl;
            if (!RX._MSAAFramebuffer || !RX.isMulti) return;
            let fX = RX.resolveMSAAColors ? CX.COLOR_BUFFER_BIT : 0;
            fX |= RX._generateDepthBuffer && RX.resolveMSAADepth ? CX.DEPTH_BUFFER_BIT : 0, fX |= RX._generateStencilBuffer && RX.resolveMSAAStencil ? CX.STENCIL_BUFFER_BIT : 0;
            const aX = RX._attachments,
              nX = aX.length;
            CX.bindFramebuffer(CX.READ_FRAMEBUFFER, RX._MSAAFramebuffer), CX.bindFramebuffer(CX.DRAW_FRAMEBUFFER, RX._framebuffer);
            for (let AX = 0; AX < nX; AX++) {
              const XX = RX.textures[AX];
              for (let RX = 0; RX < nX; RX++) aX[RX] = CX.NONE;
              aX[AX] = CX[this.zN > 1 ? "COLOR_ATTACHMENT" + AX : "COLOR_ATTACHMENT" + AX + "_WEBGL"], CX.readBuffer(aX[AX]), CX.drawBuffers(aX), CX.blitFramebuffer(0, 0, XX.width, XX.height, 0, 0, XX.width, XX.height, fX, CX.NEAREST)
            }
            for (let AX = 0; AX < nX; AX++) aX[AX] = CX[this.zN > 1 ? "COLOR_ATTACHMENT" + AX : "COLOR_ATTACHMENT" + AX + "_WEBGL"];
            CX.drawBuffers(aX), CX.bindFramebuffer(this._gl.FRAMEBUFFER, RX._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = nX;
        const dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [],
          bX = [],
          QX = [];
        this._initTypes(CX, dX, hX, PX, GX, NX, eX, bX, QX, aX);
        const TX = !aX || void 0 === aX.generateDepthBuffer || aX.generateDepthBuffer,
          uX = !(!aX || void 0 === aX.generateStencilBuffer) && aX.generateStencilBuffer,
          jX = aX && aX.samples ? aX.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: hX,
          generateMipMaps: AX,
          generateDepthBuffer: TX,
          generateStencilBuffer: uX,
          generateDepthTexture: oX,
          depthTextureFormat: iX,
          types: dX,
          ioX: CX,
          useSRGBBuffers: PX,
          samples: jX,
          formats: GX,
          targetTypes: NX,
          faceIndex: eX,
          layerIndex: bX,
          layerCounts: QX,
          labels: nX,
          label: XX
        }, this._count = CX, this._drawOnlyOnFirstAttachmentByDefault = cX, CX > 0 && (this._createInternalTextures(), this._createTextures(nX))
      }
      _initTypes(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        for (let cX = 0; cX < XX; cX++) LX && LX.types && void 0 !== LX.types[cX] ? RX.push(LX.types[cX]) : RX.push(LX && LX.defaultType ? LX.defaultType : 0), LX && LX.samplingModes && void 0 !== LX.samplingModes[cX] ? CX.push(LX.samplingModes[cX]) : CX.push(VX.e.BILINEAR_SAMPLINGMODE), LX && LX.useSRGBBuffers && void 0 !== LX.useSRGBBuffers[cX] ? fX.push(LX.useSRGBBuffers[cX]) : fX.push(!1), LX && LX.formats && void 0 !== LX.formats[cX] ? aX.push(LX.formats[cX]) : aX.push(5), LX && LX.targetTypes && void 0 !== LX.targetTypes[cX] ? nX.push(LX.targetTypes[cX]) : nX.push(3553), LX && LX.faceIndex && void 0 !== LX.faceIndex[cX] ? AX.push(LX.faceIndex[cX]) : AX.push(0), LX && LX.layerIndex && void 0 !== LX.layerIndex[cX] ? oX.push(LX.layerIndex[cX]) : oX.push(0), LX && LX.layerCounts && void 0 !== LX.layerCounts[cX] ? iX.push(LX.layerCounts[cX]) : iX.push(1)
      }
      _createInternaTextureIndexMapping() {
        const XX = {},
          RX = [];
        if (!this._renderTarget) return RX;
        const CX = this._renderTarget.textures;
        for (let fX = 0; fX < CX.length; fX++) {
          const aX = CX[fX];
          if (!aX) continue;
          const nX = XX[aX.uniqueId];
          void 0 !== nX ? RX[fX] = nX : XX[aX.uniqueId] = fX
        }
        return RX
      }
      _rebuild() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || XX) return;
        const fX = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), RX && (this._releaseTextures(), this._createTextures(CX));
        const aX = this._renderTarget.textures;
        for (let nX = 0; nX < aX.length; nX++) {
          const XX = this._textures[nX];
          void 0 !== fX[nX] && this._renderTarget.setTexture(aX[fX[nX]], nX), XX._texture = aX[nX], XX._texture && (XX._noMipmap = !XX._texture.useMipMaps, XX._useSRGBBuffer = XX._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let XX = 0; XX < this._textures.length; XX++) this._textures[XX]._texture = null, this._textures[XX].dispose()
      }
      _createTextures(XX) {
        const RX = this._renderTarget.textures;
        this._textures = [];
        for (let CX = 0; CX < RX.length; CX++) {
          const fX = new VX.e(null, this.Bx());
          XX?.[CX] && (fX.name = XX[CX]), fX._texture = RX[CX], fX._texture && (fX._noMipmap = !fX._texture.useMipMaps, fX._useSRGBBuffer = fX._texture._useSRGBBuffer), this._textures.push(fX)
        }
      }
      setInternalTexture(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === RX && (this._texture = XX), this.renderTarget.setTexture(XX, RX, CX), this.textures[RX] || (this.textures[RX] = new VX.e(null, this.Bx()), this.textures[RX].name = this._textureNames?.[RX] ?? this.textures[RX].name), this.textures[RX]._texture = XX, this.textures[RX]._noMipmap = !XX.useMipMaps, this.textures[RX]._useSRGBBuffer = XX._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[RX] = XX.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[RX] = XX.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[RX] = XX._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[RX])) {
          let CX;
          CX = XX.is2DArray ? 35866 : XX.isCube ? 34067 : XX.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[RX] = CX
        }
      }
      setLayerAndFaceIndex(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[XX] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[XX] = RX), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[XX] = CX), this.renderTarget.setLayerAndFaceIndex(XX, RX, CX))
      }
      setLayerAndFaceIndices(XX, RX) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = XX, this._multiRenderTargetOptions.faceIndex = RX, this.renderTarget.setLayerAndFaceIndices(XX, RX))
      }
      get samples() {
        return this._samples
      }
      set samples(XX) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(XX) : this._samples = XX
      }
      resize(XX) {
        this._processSizeParameter(XX), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(XX, RX, CX) {
        this._multiRenderTargetOptions.ioX = XX, this._count = XX;
        const fX = [],
          aX = [],
          nX = [],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [];
        this._textureNames = CX, this._initTypes(XX, fX, aX, nX, AX, oX, iX, LX, cX, RX), this._multiRenderTargetOptions.types = fX, this._multiRenderTargetOptions.samplingModes = aX, this._multiRenderTargetOptions.useSRGBBuffers = nX, this._multiRenderTargetOptions.formats = AX, this._multiRenderTargetOptions.targetTypes = oX, this._multiRenderTargetOptions.faceIndex = iX, this._multiRenderTargetOptions.layerIndex = LX, this._multiRenderTargetOptions.layerCounts = cX, this._multiRenderTargetOptions.labels = CX, this._rebuild(!1, !0, CX)
      }
      _unbindFrameBuffer(XX, RX) {
        this._renderTarget && XX.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(RX)
        }))
      }
      dispose() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), XX ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const XX = this._renderTarget?.textures;
        if (XX) {
          for (let RX = XX.length - 1; RX >= 0; RX--) this._textures[RX]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var xR = CX(42144);
    class yR {
      constructor(XX) {
        this.name = xR.b.NAME_GEOMETRYBUFFERRENDERER, this.fe = XX
      }
      register() {
        this.fe._gatherRenderTargetsStage.registerStep(xR.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(XX) {
        this.fe._geometryBufferRenderer && XX.push(this.fe._geometryBufferRenderer.getGBuffer())
      }
    }
    let kR = !1;
    var mR;
    ! function(XX) {
      XX[XX.Small = 0] = "Small", XX[XX.Medium = 1] = "Medium", XX[XX.Large = 2] = "Large", XX[XX.ExtraLarge = 3] = "ExtraLarge"
    }(mR || (mR = {}));
    const vR = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      KR = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class qR {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(XX) {
        if (XX && this._enableMeshBlendTag && !this._scene.gG().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = XX
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(XX) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = XX, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(XX, RX) {
        XX === qR.POSITION_TEXTURE_TYPE ? (this._positionIndex = RX, this._enablePosition = !0) : XX === qR.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = RX, this._enableVelocity = !0) : XX === qR.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = RX, this._enableVelocityLinear = !0) : XX === qR.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = RX, this._enableReflectivity = !0) : XX === qR.DEPTH_TEXTURE_TYPE ? (this._depthIndex = RX, this._enableDepth = !0) : XX === qR.NORMAL_TEXTURE_TYPE ? (this._normalIndex = RX, this._enableNormal = !0) : XX === qR.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = RX, this._enableScreenspaceDepth = !0) : XX === qR.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = RX, this._enableIrradiance = !0) : XX === qR.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = RX, this._enableObjectId = !0) : XX === qR.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = RX, this._enableMeshBlendTag = !0)
      }
      _setAttachments(XX) {
        this._attachmentsFromPrePass = XX
      }
      _linkInternalTexture(XX) {
        this._multiRenderTarget.setInternalTexture(XX, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(XX) {
        this._multiRenderTarget.renderList = XX
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(XX) {
        switch (XX) {
          case qR.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case qR.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case qR.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case qR.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case qR.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case qR.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case qR.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case qR.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case qR.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case qR.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(XX) {
        this._enableDepth = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(XX) {
        this._enableNormal = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(XX) {
        this._enablePosition = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(XX) {
        this._enableVelocity = XX, XX || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = XX
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(XX) {
        this._enableVelocityLinear = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(XX) {
        this._enableReflectivity = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(XX) {
        this._enableScreenspaceDepth = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(XX) {
        this._enableIrradiance = XX, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(XX) {
        if (XX && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (XX && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (XX && !this._enableObjectId && !this._linkedWithPrePass) {
          const XX = this._scene.gG(),
            RX = Math.min(XX.getCaps().maxDrawBuffers ?? 1, 8),
            CX = this._assignRenderTargetIndices()[0] + 1;
          if (XX.getCaps().drawBuffersExtension && CX > RX) throw new Error(`GeometryBufferRenderer: ${CX} color attachments were requested, but this engine supports at most ${RX}`)
        }
        this._enableObjectId = XX, XX || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(XX) {
        if (this._enableMeshBlendTag !== XX) {
          if (XX) {
            const XX = this._scene.gG();
            if (! function(XX) {
                return "NATIVE" !== XX.shaderPlatformName && (XX.isWebGPU || 2 === XX.zN)
              }(XX)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !XX.isWebGPU && !XX.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const RX = Math.min(XX.getCaps().maxDrawBuffers ?? 1, 8),
                CX = this._assignRenderTargetIndices()[0] + 1;
              if (XX.getCaps().drawBuffersExtension && CX > RX) throw new Error(`GeometryBufferRenderer: ${CX} color attachments were requested, but this engine supports at most ${RX}`)
            }
          }
          this._enableMeshBlendTag = XX, XX || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get fe() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        var aX;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new wX.d(0, 0, 0, 0), this._clearDepthColor = new wX.d(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = XX, this._ratioOrDimensions = RX, this._useUbo = XX.gG().supportsUniformBuffers, this._depthFormat = CX, this._textureTypesAndFormats = fX || {}, this._initShaderSourceAsync(), aX = qR, kR || (kR = !0, Object.defineProperty(mX.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(XX) {
            XX && XX.isSupported && (this._geometryBufferRenderer = XX)
          },
          enumerable: !0,
          configurable: !0
        }), mX.g.prototype.enableGeometryBufferRenderer = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            CX = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new aX(this, XX, RX, CX), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, mX.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, aX._SceneComponentInitialization = XX => {
          let RX = XX._getComponent(xR.b.NAME_GEOMETRYBUFFERRENDERER);
          RX || (RX = new yR(XX), XX.ifX(RX))
        }), qR._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.gG().isWebGPU && !qR.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([CX.e(656).then((() => CX(65346))), Promise.all([CX.e(655), CX.e(667)]).then((() => CX(65354)))])) : await Promise.all([CX.e(639).then((() => CX(65363))), CX.e(638).then((() => CX(65371)))]), this._shadersLoaded = !0
      }
      isReady(XX, RX) {
        if (!this._shadersLoaded) return !1;
        const CX = XX.RN();
        if (CX && CX.disableDepthWrite) return !1;
        if (function(XX) {
            return XX._isGaussianSplatting || "GaussianSplattingMesh" === (RX = XX.getClassName()) || "GaussianSplattingStream" === RX;
            var RX
          }(XX.getMesh())) return !1;
        const fX = [],
          aX = [KX.i.PositionKind],
          nX = XX.getMesh();
        nX.isVerticesDataPresent(KX.i.NormalKind) && (fX.push("#define HAS_NORMAL_ATTRIBUTE"), aX.push(KX.i.NormalKind));
        let AX = !1,
          oX = !1;
        if (CX) {
          let XX = !1;
          if (CX.needAlphaTestingForMesh(nX) && CX.getAlphaTestTexture() && (fX.push("#define ALPHATEST"), fX.push(`#define ALPHATEST_UV${CX.getAlphaTestTexture().coordinatesIndex+1}`), XX = !0), (CX.bumpTexture || CX.normalTexture || CX.geometryNormalTexture) && gX.d.BumpTextureEnabled) {
            const RX = CX.bumpTexture || CX.normalTexture || CX.geometryNormalTexture;
            fX.push("#define BUMP"), fX.push(`#define BUMP_UV${RX.coordinatesIndex+1}`), XX = !0
          }
          if (this._enableReflectivity) {
            let RX = !1;
            if ("PBRMetallicRoughnessMaterial" === CX.getClassName()) CX.metallicRoughnessTexture && (fX.push("#define ORMTEXTURE"), fX.push(`#define REFLECTIVITY_UV${CX.metallicRoughnessTexture.coordinatesIndex+1}`), fX.push("#define METALLICWORKFLOW"), XX = !0, RX = !0), null != CX.metallic && (fX.push("#define METALLIC"), fX.push("#define METALLICWORKFLOW"), RX = !0), null != CX.roughness && (fX.push("#define ROUGHNESS"), fX.push("#define METALLICWORKFLOW"), RX = !0), RX && (CX.baseTexture && (fX.push("#define ALBEDOTEXTURE"), fX.push(`#define ALBEDO_UV${CX.baseTexture.coordinatesIndex+1}`), CX.baseTexture.gammaSpace && fX.push("#define GAMMAALBEDO"), XX = !0), CX.baseColor && fX.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === CX.getClassName()) CX.specularGlossinessTexture ? (fX.push("#define SPECULARGLOSSINESSTEXTURE"), fX.push(`#define REFLECTIVITY_UV${CX.specularGlossinessTexture.coordinatesIndex+1}`), XX = !0, CX.specularGlossinessTexture.gammaSpace && fX.push("#define GAMMAREFLECTIVITYTEXTURE")) : CX.specularColor && fX.push("#define REFLECTIVITYCOLOR"), null != CX.glossiness && fX.push("#define GLOSSINESS");
            else if ("PBRMaterial" === CX.getClassName()) CX.metallicTexture && (fX.push("#define ORMTEXTURE"), fX.push(`#define REFLECTIVITY_UV${CX.metallicTexture.coordinatesIndex+1}`), fX.push("#define METALLICWORKFLOW"), XX = !0, RX = !0), null != CX.metallic && (fX.push("#define METALLIC"), fX.push("#define METALLICWORKFLOW"), RX = !0), null != CX.roughness && (fX.push("#define ROUGHNESS"), fX.push("#define METALLICWORKFLOW"), RX = !0), RX ? (CX.albedoTexture && (fX.push("#define ALBEDOTEXTURE"), fX.push(`#define ALBEDO_UV${CX.albedoTexture.coordinatesIndex+1}`), CX.albedoTexture.gammaSpace && fX.push("#define GAMMAALBEDO"), XX = !0), CX.albedoColor && fX.push("#define ALBEDOCOLOR")) : (CX.reflectivityTexture ? (fX.push("#define SPECULARGLOSSINESSTEXTURE"), fX.push(`#define REFLECTIVITY_UV${CX.reflectivityTexture.coordinatesIndex+1}`), CX.reflectivityTexture.gammaSpace && fX.push("#define GAMMAREFLECTIVITYTEXTURE"), XX = !0) : CX.reflectivityColor && fX.push("#define REFLECTIVITYCOLOR"), null != CX.microSurface && fX.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === CX.getClassName()) CX.specularTexture && (fX.push("#define REFLECTIVITYTEXTURE"), fX.push(`#define REFLECTIVITY_UV${CX.specularTexture.coordinatesIndex+1}`), CX.specularTexture.gammaSpace && fX.push("#define GAMMAREFLECTIVITYTEXTURE"), XX = !0), CX.specularColor && fX.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === CX.getClassName()) {
              const RX = CX;
              fX.push("#define METALLIC"), fX.push("#define ROUGHNESS"), RX._useRoughnessFromMetallicTextureGreen && RX.baseMetalnessTexture ? (fX.push("#define ORMTEXTURE"), fX.push(`#define REFLECTIVITY_UV${RX.baseMetalnessTexture.coordinatesIndex+1}`), XX = !0) : RX.baseMetalnessTexture ? (fX.push("#define METALLIC_TEXTURE"), fX.push(`#define METALLIC_UV${RX.baseMetalnessTexture.coordinatesIndex+1}`), XX = !0) : RX.specularRoughnessTexture && (fX.push("#define ROUGHNESS_TEXTURE"), fX.push(`#define ROUGHNESS_UV${RX.specularRoughnessTexture.coordinatesIndex+1}`), XX = !0), RX.baseColorTexture && (fX.push("#define ALBEDOTEXTURE"), fX.push(`#define ALBEDO_UV${RX.baseColorTexture.coordinatesIndex+1}`), RX.baseColorTexture.gammaSpace && fX.push("#define GAMMAALBEDO"), XX = !0), RX.baseColor && fX.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (fX.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === CX.getClassName())) {
            const RX = CX;
            RX.subsurfaceWeight > 0 && RX.subsurfaceWeightTexture && (fX.push("#define SUBSURFACE_WEIGHT"), fX.push(`#define SUBSURFACEWEIGHT_UV${RX.subsurfaceWeightTexture.coordinatesIndex+1}`), XX = !0), RX.transmissionWeight > 0 && RX.transmissionWeightTexture && (fX.push("#define TRANSMISSION_WEIGHT"), fX.push(`#define TRANSMISSIONWEIGHT_UV${RX.transmissionWeightTexture.coordinatesIndex+1}`), XX = !0)
          }
          XX && (fX.push("#define NEED_UV"), nX.isVerticesDataPresent(KX.i.UVKind) && (aX.push(KX.i.UVKind), fX.push("#define UV1"), AX = !0), nX.isVerticesDataPresent(KX.i.UV2Kind) && (aX.push(KX.i.UV2Kind), fX.push("#define UV2"), oX = !0))
        }
        if (this._enableDepth && (fX.push("#define DEPTH"), fX.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (fX.push("#define NORMAL"), fX.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (fX.push("#define POSITION"), fX.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (fX.push("#define VELOCITY"), fX.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(nX) && fX.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (fX.push("#define VELOCITY_LINEAR"), fX.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(nX) && fX.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (fX.push("#define REFLECTIVITY"), fX.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (fX.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), fX.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          fX.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), fX.push("#define IRRADIANCE");
          const XX = this._scene;
          if (XX.environmentTexture) {
            const RX = {};
            let aX = !1,
              nX = 0;
            "OpenPBRMaterial" !== CX.getClassName() && "StandardMaterial" !== CX.getClassName() && "PBRMetallicRoughnessMaterial" !== CX.getClassName() && "PBRSpecularGlossinessMaterial" !== CX.getClassName() && "PBRMaterial" !== CX.getClassName() || (aX = !!CX.realtimeFiltering, nX = CX.realtimeFilteringQuality || 0), (0, tX.Y)(XX, XX.environmentTexture, RX, aX, nX, !0);
            for (const XX in RX) RX[XX] && fX.push("#define " + XX);
            RX.USEIRRADIANCEMAP || fX.push("#define SPHERICAL_HARMONICS");
            const AX = XX.postProcessRenderPipelineManager.supportedPipelines.find((XX => "IBLShadowsRenderPipeline" === XX.getClassName()));
            if (AX) {
              const XX = AX;
              XX._getAccumulatedTexture() && (fX.push("#define IBL_SHADOW_TEXTURE"), XX.coloredShadows && fX.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (fX.push("#define OBJECT_ID"), fX.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (fX.push("#define MESH_BLEND_TAG"), fX.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && fX.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && fX.push("#define ENCODE_NORMAL"), nX.useBones && nX.computeBonesUsingShaders && nX.skeleton ? (aX.push(KX.i.MatricesIndicesKind), aX.push(KX.i.MatricesWeightsKind), nX.numBoneInfluencers > 4 && (aX.push(KX.i.MatricesIndicesExtraKind), aX.push(KX.i.MatricesWeightsExtraKind)), fX.push("#define NUM_BONE_INFLUENCERS " + nX.numBoneInfluencers), fX.push("#define BONETEXTURE " + nX.skeleton.isUsingTextureForMatrices), fX.push("#define BonesPerMesh " + (nX.skeleton.bones.length + 1))) : (fX.push("#define NUM_BONE_INFLUENCERS 0"), fX.push("#define BONETEXTURE false"), fX.push("#define BonesPerMesh 0"));
        const iX = nX.morphTargetManager ? (0, tX.R)(nX.morphTargetManager, fX, aX, nX, !0, !0, !1, AX, oX, !1) : 0;
        RX && (fX.push("#define INSTANCES"), (0, tX.wb)(aX, this._enableVelocity || this._enableVelocityLinear), XX.getRenderingMesh().hasThinInstances && fX.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? fX.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : fX.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, cR.h)(CX, this._scene, fX);
        const LX = this._scene.gG(),
          cX = XX._getDrawWrapper(void 0, !0),
          dX = cX.defines,
          hX = fX.join("\n");
        return dX !== hX && cX.setEffect(LX.createEffect("geometry", {
          attributes: aX,
          uniformsNames: KR,
          samplers: vR,
          defines: hX,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: iX
          },
          shaderLanguage: this.shaderLanguage
        }, LX), hX), cX.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(XX) {
        if (this._enableObjectId && 1 !== XX) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== XX) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = XX
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.gG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.fe.gG()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.fe.gG().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const XX = [],
          RX = [];
        let CX = 0;
        return this._enableDepth && (this._depthIndex = CX, CX++, XX.push("gBuffer_Depth"), RX.push(this._textureTypesAndFormats[qR.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = CX, CX++, XX.push("gBuffer_Normal"), RX.push(this._textureTypesAndFormats[qR.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = CX, CX++, XX.push("gBuffer_Position"), RX.push(this._textureTypesAndFormats[qR.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = CX, CX++, XX.push("gBuffer_Velocity"), RX.push(this._textureTypesAndFormats[qR.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = CX, CX++, XX.push("gBuffer_VelocityLinear"), RX.push(this._textureTypesAndFormats[qR.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = CX, CX++, XX.push("gBuffer_Reflectivity"), RX.push(this._textureTypesAndFormats[qR.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = CX, CX++, XX.push("gBuffer_ScreenspaceDepth"), RX.push(this._textureTypesAndFormats[qR.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = CX, CX++, XX.push("gBuffer_Irradiance"), RX.push(this._textureTypesAndFormats[qR.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = CX, CX++, XX.push("gBuffer_ObjectId"), RX.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = CX, CX++, XX.push("gBuffer_MeshBlendTag"), RX.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [CX, XX, RX]
      }
      _createRenderTargets() {
        const XX = this._scene.gG(),
          [RX, CX, fX] = this._assignRenderTargetIndices(),
          aX = Math.min(XX.getCaps().maxDrawBuffers ?? 1, 8);
        if (XX.getCaps().drawBuffersExtension && RX > aX) throw new Error(`GeometryBufferRenderer: ${RX} color attachments were requested, but this engine supports at most ${aX}`);
        let AX = 0;
        XX._caps.textureFloat && XX._caps.textureFloatLinearFiltering ? AX = 1 : XX._caps.textureHalfFloat && XX._caps.textureHalfFloatLinearFiltering && (AX = 2);
        const oX = this._getRenderTargetDimensions(),
          iX = [],
          LX = [],
          cX = [];
        for (const nX of fX) nX ? (iX.push(nX.textureType), LX.push(nX.textureFormat), cX.push(nX.samplingMode ?? 2)) : (iX.push(AX), LX.push(5), cX.push(2));
        if (this._normalsAreUnsigned = 11 === iX[qR.NORMAL_TEXTURE_TYPE] || 13 === iX[qR.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new FR("gBuffer", oX, RX, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: iX,
            formats: LX,
            samplingModes: cX,
            depthTextureFormat: this._depthFormat
          }, CX.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = VX.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = VX.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const dX = [!0],
          hX = [!1],
          PX = [!0];
        for (let nX = 1; nX < RX; ++nX) dX.push(!0), PX.push(!1), hX.push(!0);
        const GX = XX.buildTextureLayout(dX),
          NX = XX.buildTextureLayout(hX),
          eX = XX.buildTextureLayout(PX);
        this._multiRenderTarget.onClearObservable.add((XX => {
          const RX = this.useSpecificClearForDepthTexture ? NX : GX;
          XX.clearAttachments(this._clearColor, RX, !0, !0, !0), this.useSpecificClearForDepthTexture && XX.clearAttachments(this._clearDepthColor, eX, !0, !1, !1), XX.bindAttachments(GX)
        })), this._resizeObserver = XX.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const bX = XX => {
          const RX = XX.getRenderingMesh(),
            CX = XX.getEffectiveMesh(),
            fX = this._scene,
            aX = fX.gG(),
            AX = XX.RN();
          if (!AX) return;
          if (CX._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[CX.uniqueId] && (this._previousTransformationMatrices[CX.uniqueId] = {
              Od: vX.b.Identity(),
              viewProjection: fX.getTransformMatrix()
            }, RX.skeleton)) {
            const XX = RX.skeleton.getTransformMatrices(RX);
            this._previousBonesTransformationMatrices[RX.uniqueId] = this._copyBonesTransformationMatrices(XX, new Float32Array(XX.length))
          }
          const oX = RX._getInstancesRenderList(XX._id, !!XX.getReplacementMesh());
          if (oX.mustReturn) return;
          const iX = aX.getCaps().instancedArrays && (null !== oX.visibleInstances[XX._id] || RX.hasThinInstances),
            LX = CX.getWorldMatrix();
          if (this.isReady(XX, iX)) {
            const cX = XX._getDrawWrapper();
            if (!cX) return;
            const dX = cX.effect;
            let hX;
            aX.enableEffect(cX), iX || RX._bind(XX, dX, AX.fillMode), this._useUbo ? ((0, tX.v)(dX, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (dX.setMatrix("viewProjection", fX.getTransformMatrix()), dX.setMatrix("view", fX.getViewMatrix()), this._scene.bindEyePosition(dX, "vEyePosition"));
            if (RX._instanceDataStorage.isFrozen || !AX.backFaceCulling && null === AX.sideOrientation) hX = RX._effectiveSideOrientation;
            else {
              const XX = CX._getWorldMatrixDeterminant();
              hX = AX._getEffectiveOrientation(RX), XX < 0 && (hX = hX === nX.e.ClockWiseSideOrientation ? nX.e.CounterClockWiseSideOrientation : nX.e.ClockWiseSideOrientation)
            }
            if (AX._preBind(cX, hX), AX.needAlphaTestingForMesh(CX)) {
              const XX = AX.getAlphaTestTexture();
              XX && (dX.setTexture("diffuseSampler", XX), dX.setMatrix("diffuseMatrix", XX.getTextureMatrix()), dX.setFloat("alphaCutOff", AX.alphaCutOff ?? .4))
            }
            if ((AX.bumpTexture || AX.normalTexture || AX.geometryNormalTexture) && fX.gG().getCaps().standardDerivatives && gX.d.BumpTextureEnabled) {
              const XX = AX.bumpTexture || AX.normalTexture || AX.geometryNormalTexture;
              dX.setFloat3("vBumpInfos", XX.coordinatesIndex, 1 / XX.level, AX.parallaxScaleBias), dX.setMatrix("bumpMatrix", XX.getTextureMatrix()), dX.setTexture("bumpSampler", XX), dX.setFloat2("vTangentSpaceParams", AX.invertNormalMapX ? -1 : 1, AX.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === AX.getClassName()) null !== AX.metallicRoughnessTexture && (dX.setTexture("reflectivitySampler", AX.metallicRoughnessTexture), dX.setMatrix("reflectivityMatrix", AX.metallicRoughnessTexture.getTextureMatrix())), null !== AX.metallic && dX.setFloat("metallic", AX.metallic), null !== AX.roughness && dX.setFloat("glossiness", 1 - AX.roughness), null !== AX.baseTexture && (dX.setTexture("albedoSampler", AX.baseTexture), dX.setMatrix("albedoMatrix", AX.baseTexture.getTextureMatrix())), null !== AX.baseColor && dX.setColor3("albedoColor", AX.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === AX.getClassName()) null !== AX.specularGlossinessTexture ? (dX.setTexture("reflectivitySampler", AX.specularGlossinessTexture), dX.setMatrix("reflectivityMatrix", AX.specularGlossinessTexture.getTextureMatrix())) : null !== AX.specularColor && dX.setColor3("reflectivityColor", AX.specularColor), null !== AX.glossiness && dX.setFloat("glossiness", AX.glossiness);
            else if ("PBRMaterial" === AX.getClassName()) null !== AX.metallicTexture && (dX.setTexture("reflectivitySampler", AX.metallicTexture), dX.setMatrix("reflectivityMatrix", AX.metallicTexture.getTextureMatrix())), null !== AX.metallic && dX.setFloat("metallic", AX.metallic), null !== AX.roughness && dX.setFloat("glossiness", 1 - AX.roughness), null !== AX.roughness || null !== AX.metallic || null !== AX.metallicTexture ? (null !== AX.albedoTexture && (dX.setTexture("albedoSampler", AX.albedoTexture), dX.setMatrix("albedoMatrix", AX.albedoTexture.getTextureMatrix())), null !== AX.albedoColor && dX.setColor3("albedoColor", AX.albedoColor)) : (null !== AX.reflectivityTexture ? (dX.setTexture("reflectivitySampler", AX.reflectivityTexture), dX.setMatrix("reflectivityMatrix", AX.reflectivityTexture.getTextureMatrix())) : null !== AX.reflectivityColor && dX.setColor3("reflectivityColor", AX.reflectivityColor), null !== AX.microSurface && dX.setFloat("glossiness", AX.microSurface));
            else if ("StandardMaterial" === AX.getClassName()) null !== AX.specularTexture && (dX.setTexture("reflectivitySampler", AX.specularTexture), dX.setMatrix("reflectivityMatrix", AX.specularTexture.getTextureMatrix())), null !== AX.specularColor && dX.setColor3("reflectivityColor", AX.specularColor);
            else if ("OpenPBRMaterial" === AX.getClassName()) {
              const XX = AX;
              XX._useRoughnessFromMetallicTextureGreen && XX.baseMetalnessTexture ? (dX.setTexture("reflectivitySampler", XX.baseMetalnessTexture), dX.setMatrix("reflectivityMatrix", XX.baseMetalnessTexture.getTextureMatrix())) : XX.baseMetalnessTexture ? (dX.setTexture("metallicSampler", XX.baseMetalnessTexture), dX.setMatrix("metallicMatrix", XX.baseMetalnessTexture.getTextureMatrix())) : XX.specularRoughnessTexture && (dX.setTexture("roughnessSampler", XX.specularRoughnessTexture), dX.setMatrix("roughnessMatrix", XX.specularRoughnessTexture.getTextureMatrix())), dX.setFloat("metallic", XX.baseMetalness), dX.setFloat("glossiness", 1 - XX.specularRoughness), null !== XX.baseColorTexture && (dX.setTexture("albedoSampler", XX.baseColorTexture), dX.setMatrix("albedoMatrix", XX.baseColorTexture.getTextureMatrix())), null !== XX.baseColor && dX.setColor3("albedoColor", XX.baseColor)
            }
            if (this._enableIrradiance && fX.environmentTexture) {
              const XX = fX.environmentTexture,
                RX = fX.postProcessRenderPipelineManager.supportedPipelines.find((XX => "IBLShadowsRenderPipeline" === XX.getClassName()));
              if (RX) {
                const XX = RX._getAccumulatedTexture();
                XX && (dX.setTexture("iblShadowSampler", XX), dX.setFloat2("shadowTextureSize", XX.getSize().width, XX.getSize().height))
              }
              if (dX.setMatrix("reflectionMatrix", XX.getReflectionTextureMatrix()), dX.setFloat2("vReflectionInfos", XX.level * fX.iblIntensity, 0), dX.setTexture("reflectionSampler", XX), XX.irradianceTexture && (dX.setTexture("irradianceSampler", XX.irradianceTexture), XX.irradianceTexture._dominantDirection && dX.setVector3("vReflectionDominantDirection", XX.irradianceTexture._dominantDirection)), XX.sphericalPolynomial) {
                const RX = XX.sphericalPolynomial;
                if (RX.preScaledHarmonics) {
                  const XX = RX.preScaledHarmonics;
                  dX.setVector3("vSphericalL00", XX.l00), dX.setVector3("vSphericalL1_1", XX.l1_1), dX.setVector3("vSphericalL10", XX.l10), dX.setVector3("vSphericalL11", XX.l11), dX.setVector3("vSphericalL2_2", XX.l2_2), dX.setVector3("vSphericalL2_1", XX.l2_1), dX.setVector3("vSphericalL20", XX.l20), dX.setVector3("vSphericalL21", XX.l21), dX.setVector3("vSphericalL22", XX.l22)
                } else dX.setFloat3("vSphericalX", RX.x.x, RX.x.y, RX.x.z), dX.setFloat3("vSphericalY", RX.y.x, RX.y.y, RX.y.z), dX.setFloat3("vSphericalZ", RX.z.x, RX.z.y, RX.z.z), dX.setFloat3("vSphericalXX_ZZ", RX.xx.x - RX.zz.x, RX.xx.y - RX.zz.y, RX.xx.z - RX.zz.z), dX.setFloat3("vSphericalYY_ZZ", RX.yy.x - RX.zz.x, RX.yy.y - RX.zz.y, RX.yy.z - RX.zz.z), dX.setFloat3("vSphericalZZ", RX.zz.x, RX.zz.y, RX.zz.z), dX.setFloat3("vSphericalXY", RX.xy.x, RX.xy.y, RX.xy.z), dX.setFloat3("vSphericalYZ", RX.yz.x, RX.yz.y, RX.yz.z), dX.setFloat3("vSphericalZX", RX.zx.x, RX.zx.y, RX.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === AX.getClassName()) {
                const XX = AX;
                dX.setFloat("vSubsurfaceWeight", XX.subsurfaceWeight), XX.subsurfaceWeightTexture && (dX.setTexture("subsurfaceWeightSampler", XX.subsurfaceWeightTexture), dX.setMatrix("subsurfaceWeightMatrix", XX.subsurfaceWeightTexture.getTextureMatrix())), dX.setFloat("vTransmissionWeight", XX.transmissionWeight), XX.transmissionWeightTexture && (dX.setTexture("transmissionWeightSampler", XX.transmissionWeightTexture), dX.setMatrix("transmissionWeightMatrix", XX.transmissionWeightTexture.getTextureMatrix())), dX.setFloat("vTransmissionScatterAnisotropy", XX.transmissionScatterAnisotropy), dX.setFloat("vSubsurfaceScatterAnisotropy", XX.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, cR.e)(dX, AX, this._scene), RX.useBones && RX.computeBonesUsingShaders && RX.skeleton) {
              const XX = RX.skeleton;
              if (XX.isUsingTextureForMatrices && dX.getUniformIndex("boneTextureInfo") > -1) {
                const CX = XX.getTransformMatrixTexture(RX);
                dX.setTexture("boneSampler", CX), dX.setFloat2("boneTextureInfo", XX._textureWidth, XX._textureHeight)
              } else dX.setMatrices("mBones", RX.skeleton.getTransformMatrices(RX));
              (this._enableVelocity || this._enableVelocityLinear) && dX.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[RX.uniqueId])
            }
            if ((0, tX.s)(RX, dX), RX.morphTargetManager && RX.morphTargetManager.isUsingTextureForTargets && RX.morphTargetManager._bind(dX), (this._enableVelocity || this._enableVelocityLinear) && (dX.setMatrix("previousWorld", this._previousTransformationMatrices[CX.uniqueId].Od), dX.setMatrix("previousViewProjection", this._previousTransformationMatrices[CX.uniqueId].viewProjection)), this._enableObjectId) {
              let XX = RX.uniqueId;
              if (this.objectIdProvider) XX = (0, PR.i)(RX, this.objectIdProvider);
              else if (XX > 16777215) throw new Error(`Invalid geometry object ID ${XX} for mesh "${RX.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              dX.setFloat("objectId", XX)
            }
            if (this._enableMeshBlendTag) {
              const XX = this.meshBlendTagProvider ? (0, PR.f)(RX, this.meshBlendTagProvider) : RX.meshBlendingTag;
              dX.setInt("meshBlendTag", XX)
            }
            iX && RX.hasThinInstances && dX.setMatrix("world", LX), RX._processRendering(CX, XX, dX, AX.fillMode, oX, iX, ((XX, RX) => {
              XX || dX.setMatrix("world", RX)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[CX.uniqueId].Od = LX.clone(), this._previousTransformationMatrices[CX.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), RX.skeleton && this._copyBonesTransformationMatrices(RX.skeleton.getTransformMatrices(RX), this._previousBonesTransformationMatrices[CX.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (RX, CX, fX) => {
          if ((fX || 0 === CX) && RX.yJ)
            for (let aX = 0; aX < RX.yJ.length; ++aX) {
              const CX = RX.yJ[aX],
                fX = CX.RN(),
                nX = CX.getRenderingMesh();
              if (!fX) continue;
              const AX = nX._getInstancesRenderList(CX._id, !!CX.getReplacementMesh()),
                oX = XX.getCaps().instancedArrays && (null !== AX.visibleInstances[CX._id] || nX.hasThinInstances);
              if (!this.isReady(CX, oX)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (RX, CX, fX, aX) => {
          let nX;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.gG().bindAttachments(this._attachmentsFromPrePass)
          }
          if (aX.length) {
            for (XX.setColorWrite(!1), nX = 0; nX < aX.length; nX++) bX(aX.data[nX]);
            XX.setColorWrite(!0)
          }
          for (nX = 0; nX < RX.length; nX++) bX(RX.data[nX]);
          for (XX.setDepthWrite(!1), nX = 0; nX < CX.length; nX++) bX(CX.data[nX]);
          if (this.renderTransparentMeshes)
            for (nX = 0; nX < fX.length; nX++) bX(fX.data[nX]);
          XX.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const XX = this._scene.gG();
        return {
          width: Math.max(1, Math.floor(XX.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(XX.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(XX, RX) {
        for (let CX = 0; CX < XX.length; CX++) RX[CX] = XX[CX];
        return RX
      }
    }
    qR.ForceGLSL = !1, qR.DEPTH_TEXTURE_TYPE = 0, qR.NORMAL_TEXTURE_TYPE = 1, qR.POSITION_TEXTURE_TYPE = 2, qR.VELOCITY_TEXTURE_TYPE = 3, qR.REFLECTIVITY_TEXTURE_TYPE = 4, qR.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, qR.VELOCITY_LINEAR_TEXTURE_TYPE = 6, qR.IRRADIANCE_TEXTURE_TYPE = 7, qR.OBJECT_ID_TEXTURE_TYPE = 8, qR.MESH_BLEND_TAG_TEXTURE_TYPE = 9, qR._SceneComponentInitialization = XX => {
      throw (0, bR.j)("GeometryBufferRendererSceneComponent")
    };
    var lR = CX(38593);
    const YR = {
      effect: null,
      subMesh: null
    };

    function DR(XX) {
      if ("number" === typeof XX) return 1;
      if (XX instanceof vX.n) return 2;
      if (XX instanceof vX.r || XX instanceof wX.b) return 3;
      if (XX instanceof vX.t || XX instanceof wX.d) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class IR {
      populateVectorFromLinkedProperties(XX) {
        const RX = DR(XX);
        for (const CX in this.linkedProperties) {
          const XX = this.linkedProperties[CX],
            fX = XX.numComponents;
          if (RX < fX || XX.targetUniformComponentOffset > RX - fX) return void(1 == fX ? pX.e.Error(`Float property ${XX.name} has an offset that is too large.`) : pX.e.Error(`Vector${fX} property ${XX.name} won't fit in Vector${RX} or has an offset that is too large.`));
          "number" === typeof XX.value ? IR._tmpArray[XX.targetUniformComponentOffset] = XX.value : XX.value.toArray(IR._tmpArray, XX.targetUniformComponentOffset)
        }
        XX.Qd(IR._tmpArray)
      }
      constructor(XX, RX) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = XX, this.numComponents = RX
      }
    }
    IR._tmpArray = [0, 0, 0, 0];
    class wR {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = XX, this.targetUniformName = CX, this.defaultValue = RX, this.value = RX, this.targetUniformComponentNum = fX, this.targetUniformComponentOffset = aX, this.requiredDefine = nX
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : DR(this.defaultValue)
      }
    }
    class HR {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(XX, RX, CX) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = XX, this.samplerPrefix = RX, this.textureDefine = CX
      }
    }
    class sR extends((0, NR.b)((0, GR.c)(qX.c))) {}
    class OR extends(function(XX) {
      return class extends XX {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(sR)) {}
    class gR extends((0, HX.e)(OR)) {
      constructor(XX) {
        super(XX), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class ER extends((0, eR.c)(OX.d)) {}
    let tR = (() => {
        var XX, RX, fX, aX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, MX, UX, FX, xX, mX, qX, lX, YX, DX, HX, OX, rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, GR, NR, eR, bR, QR, TR, uR, jR, SR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, lR, DR, sR, OR, tR, rR, XC, RC, CC, fC, aC, nC, AC, oC, iC, LC, cC, dC, hC, PC, GC, NC, eC, bC, QC, TC, uC, jC, SC, zC, WC, ZC, JC, pC, BC;
        let VC, MC, UC, FC, xC, yC, kC, mC, vC, KC, qC, lC, YC, DC, IC, wC, HC, sC, OC, gC, EC, tC, rC, Xf, Rf, Cf, ff, af, nf, Af, of, Lf, df, hf, Pf, Gf, Nf, ef, bf, Qf, Tf, uf, jf, Sf, zf, Wf, Zf, Jf, pf, Bf, Vf, Mf, Uf, Ff, xf, yf, kf, mf, vf, Kf, qf, lf, Yf, Df, If, wf, Hf, sf, Of, gf, Ef, tf, rf, Xa, Ra, Ca, fa, aa, na, Aa, oa, ia, La, ca, da, ha, Pa, Ga, Na, ea, ba, Qa, Ta, ua, ja, Sa, za, Wa, Za, Ja, pa, Ba, Va, Ma, Ua, Fa = ER,
          xa = [],
          ya = [],
          ka = [],
          ma = [],
          va = [],
          Ka = [],
          qa = [],
          la = [],
          Ya = [],
          Da = [],
          Ia = [],
          wa = [],
          Ha = [],
          sa = [],
          Oa = [],
          ga = [],
          Ea = [],
          ta = [],
          ra = [],
          Xn = [],
          Rn = [],
          Cn = [],
          fn = [],
          an = [],
          nn = [],
          An = [],
          Ln = [],
          cn = [],
          dn = [],
          hn = [],
          Pn = [],
          Gn = [],
          Nn = [],
          en = [],
          bn = [],
          Qn = [],
          Tn = [],
          un = [],
          jn = [],
          Sn = [],
          zn = [],
          Wn = [],
          Zn = [],
          Jn = [],
          pn = [],
          Bn = [],
          Vn = [],
          Mn = [],
          Un = [],
          Fn = [],
          xn = [],
          yn = [],
          kn = [],
          mn = [],
          vn = [],
          Kn = [],
          qn = [],
          Yn = [],
          Dn = [],
          In = [],
          wn = [],
          Hn = [],
          sn = [],
          On = [],
          gn = [],
          En = [],
          tn = [],
          rn = [],
          XA = [],
          RA = [],
          CA = [],
          fA = [],
          aA = [],
          nA = [],
          AA = [],
          oA = [],
          iA = [],
          LA = [],
          cA = [],
          dA = [],
          hA = [],
          PA = [],
          GA = [],
          NA = [],
          eA = [],
          bA = [],
          QA = [],
          TA = [],
          uA = [],
          jA = [],
          SA = [],
          zA = [],
          WA = [],
          ZA = [],
          JA = [],
          pA = [],
          BA = [],
          VA = [],
          MA = [],
          UA = [],
          FA = [],
          xA = [],
          yA = [],
          kA = [],
          mA = [],
          vA = [],
          KA = [],
          qA = [],
          lA = [],
          YA = [],
          DA = [],
          IA = [],
          wA = [],
          HA = [],
          sA = [],
          OA = [],
          gA = [],
          EA = [],
          tA = [],
          rA = [],
          Xo = [],
          Ro = [],
          Co = [],
          fo = [],
          ao = [],
          no = [],
          Ao = [],
          oo = [],
          io = [],
          Lo = [],
          co = [],
          ho = [],
          Po = [],
          Go = [],
          No = [],
          eo = [],
          bo = [],
          Qo = [],
          To = [],
          uo = [],
          jo = [],
          So = [],
          zo = [],
          Wo = [],
          Zo = [],
          Jo = [],
          po = [],
          Bo = [],
          Vo = [],
          Mo = [],
          Uo = [],
          Fo = [],
          xo = [],
          yo = [],
          ko = [],
          mo = [],
          vo = [],
          Ko = [],
          qo = [],
          Yo = [],
          Do = [],
          Io = [],
          wo = [],
          Ho = [],
          so = [],
          Oo = [],
          go = [],
          Eo = [],
          to = [],
          ro = [],
          Xi = [],
          Ri = [],
          Ci = [],
          fi = [],
          ai = [],
          ni = [],
          Ai = [],
          oi = [],
          ii = [],
          Li = [],
          ci = [],
          di = [],
          Pi = [],
          Gi = [],
          Ni = [],
          ei = [],
          bi = [],
          Qi = [],
          Ti = [],
          ui = [],
          ji = [],
          Si = [],
          zi = [],
          Wi = [],
          Zi = [],
          Ji = [],
          Bi = [],
          Vi = [],
          Mi = [],
          Ui = [],
          Fi = [],
          xi = [],
          yi = [],
          ki = [],
          mi = [];
        return XX = class extends Fa {
          get baseWeight() {
            return (0, ZX.b)(this, RX, "f")
          }
          set baseWeight(XX) {
            (0, ZX.f)(this, RX, XX, "f")
          }
          get baseWeightTexture() {
            return (0, ZX.b)(this, fX, "f")
          }
          set baseWeightTexture(XX) {
            (0, ZX.f)(this, fX, XX, "f")
          }
          get baseColor() {
            return (0, ZX.b)(this, aX, "f")
          }
          set baseColor(XX) {
            (0, ZX.f)(this, aX, XX, "f")
          }
          get baseColorTexture() {
            return (0, ZX.b)(this, AX, "f")
          }
          set baseColorTexture(XX) {
            (0, ZX.f)(this, AX, XX, "f")
          }
          get baseDiffuseRoughness() {
            return (0, ZX.b)(this, oX, "f")
          }
          set baseDiffuseRoughness(XX) {
            (0, ZX.f)(this, oX, XX, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, ZX.b)(this, iX, "f")
          }
          set baseDiffuseRoughnessTexture(XX) {
            (0, ZX.f)(this, iX, XX, "f")
          }
          get baseMetalness() {
            return (0, ZX.b)(this, LX, "f")
          }
          set baseMetalness(XX) {
            (0, ZX.f)(this, LX, XX, "f")
          }
          get baseMetalnessTexture() {
            return (0, ZX.b)(this, cX, "f")
          }
          set baseMetalnessTexture(XX) {
            (0, ZX.f)(this, cX, XX, "f")
          }
          get specularWeight() {
            return (0, ZX.b)(this, dX, "f")
          }
          set specularWeight(XX) {
            (0, ZX.f)(this, dX, XX, "f")
          }
          get specularWeightTexture() {
            return (0, ZX.b)(this, hX, "f")
          }
          set specularWeightTexture(XX) {
            (0, ZX.f)(this, hX, XX, "f")
          }
          get specularColor() {
            return (0, ZX.b)(this, PX, "f")
          }
          set specularColor(XX) {
            (0, ZX.f)(this, PX, XX, "f")
          }
          get specularColorTexture() {
            return (0, ZX.b)(this, GX, "f")
          }
          set specularColorTexture(XX) {
            (0, ZX.f)(this, GX, XX, "f")
          }
          get specularRoughness() {
            return (0, ZX.b)(this, NX, "f")
          }
          set specularRoughness(XX) {
            (0, ZX.f)(this, NX, XX, "f")
          }
          get specularRoughnessTexture() {
            return (0, ZX.b)(this, eX, "f")
          }
          set specularRoughnessTexture(XX) {
            (0, ZX.f)(this, eX, XX, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, ZX.b)(this, bX, "f")
          }
          set specularRoughnessAnisotropy(XX) {
            (0, ZX.f)(this, bX, XX, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, ZX.b)(this, QX, "f")
          }
          set specularRoughnessAnisotropyTexture(XX) {
            (0, ZX.f)(this, QX, XX, "f")
          }
          get specularIor() {
            return (0, ZX.b)(this, TX, "f")
          }
          set specularIor(XX) {
            (0, ZX.f)(this, TX, XX, "f")
          }
          get transmissionWeight() {
            return (0, ZX.b)(this, uX, "f")
          }
          set transmissionWeight(XX) {
            (0, ZX.f)(this, uX, XX, "f")
          }
          get transmissionWeightTexture() {
            return (0, ZX.b)(this, jX, "f")
          }
          set transmissionWeightTexture(XX) {
            (0, ZX.f)(this, jX, XX, "f")
          }
          get transmissionColor() {
            return (0, ZX.b)(this, SX, "f")
          }
          set transmissionColor(XX) {
            (0, ZX.f)(this, SX, XX, "f")
          }
          get transmissionColorTexture() {
            return (0, ZX.b)(this, zX, "f")
          }
          set transmissionColorTexture(XX) {
            (0, ZX.f)(this, zX, XX, "f")
          }
          get transmissionDepth() {
            return (0, ZX.b)(this, WX, "f")
          }
          set transmissionDepth(XX) {
            (0, ZX.f)(this, WX, XX, "f")
          }
          get transmissionDepthTexture() {
            return (0, ZX.b)(this, MX, "f")
          }
          set transmissionDepthTexture(XX) {
            (0, ZX.f)(this, MX, XX, "f")
          }
          get transmissionScatter() {
            return (0, ZX.b)(this, UX, "f")
          }
          set transmissionScatter(XX) {
            (0, ZX.f)(this, UX, XX, "f")
          }
          get transmissionScatterTexture() {
            return (0, ZX.b)(this, FX, "f")
          }
          set transmissionScatterTexture(XX) {
            (0, ZX.f)(this, FX, XX, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, ZX.b)(this, xX, "f")
          }
          set transmissionScatterAnisotropy(XX) {
            (0, ZX.f)(this, xX, XX, "f")
          }
          get transmissionDispersionScale() {
            return (0, ZX.b)(this, mX, "f")
          }
          set transmissionDispersionScale(XX) {
            (0, ZX.f)(this, mX, XX, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, ZX.b)(this, qX, "f")
          }
          set transmissionDispersionScaleTexture(XX) {
            (0, ZX.f)(this, qX, XX, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, ZX.b)(this, lX, "f")
          }
          set transmissionDispersionAbbeNumber(XX) {
            (0, ZX.f)(this, lX, XX, "f")
          }
          get subsurfaceWeight() {
            return (0, ZX.b)(this, YX, "f")
          }
          set subsurfaceWeight(XX) {
            (0, ZX.f)(this, YX, XX, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, ZX.b)(this, DX, "f")
          }
          set subsurfaceWeightTexture(XX) {
            (0, ZX.f)(this, DX, XX, "f")
          }
          get subsurfaceColor() {
            return (0, ZX.b)(this, HX, "f")
          }
          set subsurfaceColor(XX) {
            (0, ZX.f)(this, HX, XX, "f")
          }
          get subsurfaceColorTexture() {
            return (0, ZX.b)(this, OX, "f")
          }
          set subsurfaceColorTexture(XX) {
            (0, ZX.f)(this, OX, XX, "f")
          }
          get subsurfaceRadius() {
            return (0, ZX.b)(this, rX, "f")
          }
          set subsurfaceRadius(XX) {
            (0, ZX.f)(this, rX, XX, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, ZX.b)(this, XR, "f")
          }
          set subsurfaceRadiusScale(XX) {
            (0, ZX.f)(this, XR, XX, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, ZX.b)(this, RR, "f")
          }
          set subsurfaceRadiusScaleTexture(XX) {
            (0, ZX.f)(this, RR, XX, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, ZX.b)(this, CR, "f")
          }
          set subsurfaceScatterAnisotropy(XX) {
            (0, ZX.f)(this, CR, XX, "f")
          }
          get coatWeight() {
            return (0, ZX.b)(this, fR, "f")
          }
          set coatWeight(XX) {
            (0, ZX.f)(this, fR, XX, "f")
          }
          get coatWeightTexture() {
            return (0, ZX.b)(this, aR, "f")
          }
          set coatWeightTexture(XX) {
            (0, ZX.f)(this, aR, XX, "f")
          }
          get coatColor() {
            return (0, ZX.b)(this, nR, "f")
          }
          set coatColor(XX) {
            (0, ZX.f)(this, nR, XX, "f")
          }
          get coatColorTexture() {
            return (0, ZX.b)(this, AR, "f")
          }
          set coatColorTexture(XX) {
            (0, ZX.f)(this, AR, XX, "f")
          }
          get coatRoughness() {
            return (0, ZX.b)(this, oR, "f")
          }
          set coatRoughness(XX) {
            (0, ZX.f)(this, oR, XX, "f")
          }
          get coatRoughnessTexture() {
            return (0, ZX.b)(this, iR, "f")
          }
          set coatRoughnessTexture(XX) {
            (0, ZX.f)(this, iR, XX, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, ZX.b)(this, LR, "f")
          }
          set coatRoughnessAnisotropy(XX) {
            (0, ZX.f)(this, LR, XX, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, ZX.b)(this, GR, "f")
          }
          set coatRoughnessAnisotropyTexture(XX) {
            (0, ZX.f)(this, GR, XX, "f")
          }
          get coatIor() {
            return (0, ZX.b)(this, NR, "f")
          }
          set coatIor(XX) {
            (0, ZX.f)(this, NR, XX, "f")
          }
          get coatDarkening() {
            return (0, ZX.b)(this, eR, "f")
          }
          set coatDarkening(XX) {
            (0, ZX.f)(this, eR, XX, "f")
          }
          get coatDarkeningTexture() {
            return (0, ZX.b)(this, bR, "f")
          }
          set coatDarkeningTexture(XX) {
            (0, ZX.f)(this, bR, XX, "f")
          }
          get fuzzWeight() {
            return (0, ZX.b)(this, QR, "f")
          }
          set fuzzWeight(XX) {
            (0, ZX.f)(this, QR, XX, "f")
          }
          get fuzzWeightTexture() {
            return (0, ZX.b)(this, TR, "f")
          }
          set fuzzWeightTexture(XX) {
            (0, ZX.f)(this, TR, XX, "f")
          }
          get fuzzColor() {
            return (0, ZX.b)(this, uR, "f")
          }
          set fuzzColor(XX) {
            (0, ZX.f)(this, uR, XX, "f")
          }
          get fuzzColorTexture() {
            return (0, ZX.b)(this, jR, "f")
          }
          set fuzzColorTexture(XX) {
            (0, ZX.f)(this, jR, XX, "f")
          }
          get fuzzRoughness() {
            return (0, ZX.b)(this, SR, "f")
          }
          set fuzzRoughness(XX) {
            (0, ZX.f)(this, SR, XX, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, ZX.b)(this, ZR, "f")
          }
          set fuzzRoughnessTexture(XX) {
            (0, ZX.f)(this, ZR, XX, "f")
          }
          get geometryThinWalled() {
            return (0, ZX.b)(this, JR, "f")
          }
          set geometryThinWalled(XX) {
            (0, ZX.f)(this, JR, XX, "f")
          }
          get geometryNormalTexture() {
            return (0, ZX.b)(this, pR, "f")
          }
          set geometryNormalTexture(XX) {
            (0, ZX.f)(this, pR, XX, "f")
          }
          get geometryTangent() {
            return (0, ZX.b)(this, BR, "f")
          }
          set geometryTangent(XX) {
            (0, ZX.f)(this, BR, XX, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(XX) {
            this.geometryTangent = new vX.n(Math.cos(XX), Math.sin(XX))
          }
          get geometryTangentTexture() {
            return (0, ZX.b)(this, VR, "f")
          }
          set geometryTangentTexture(XX) {
            (0, ZX.f)(this, VR, XX, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, ZX.b)(this, MR, "f")
          }
          set geometryCoatNormalTexture(XX) {
            (0, ZX.f)(this, MR, XX, "f")
          }
          get geometryCoatTangent() {
            return (0, ZX.b)(this, UR, "f")
          }
          set geometryCoatTangent(XX) {
            (0, ZX.f)(this, UR, XX, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(XX) {
            this.geometryCoatTangent = new vX.n(Math.cos(XX), Math.sin(XX))
          }
          get geometryCoatTangentTexture() {
            return (0, ZX.b)(this, FR, "f")
          }
          set geometryCoatTangentTexture(XX) {
            (0, ZX.f)(this, FR, XX, "f")
          }
          get geometryOpacity() {
            return (0, ZX.b)(this, xR, "f")
          }
          set geometryOpacity(XX) {
            (0, ZX.f)(this, xR, XX, "f")
          }
          get geometryOpacityTexture() {
            return (0, ZX.b)(this, yR, "f")
          }
          set geometryOpacityTexture(XX) {
            (0, ZX.f)(this, yR, XX, "f")
          }
          get geometryThickness() {
            return (0, ZX.b)(this, kR, "f")
          }
          set geometryThickness(XX) {
            (0, ZX.f)(this, kR, XX, "f")
          }
          get geometryThicknessTexture() {
            return (0, ZX.b)(this, mR, "f")
          }
          set geometryThicknessTexture(XX) {
            (0, ZX.f)(this, mR, XX, "f")
          }
          get emissionLuminance() {
            return (0, ZX.b)(this, vR, "f")
          }
          set emissionLuminance(XX) {
            (0, ZX.f)(this, vR, XX, "f")
          }
          get emissionColor() {
            return (0, ZX.b)(this, KR, "f")
          }
          set emissionColor(XX) {
            (0, ZX.f)(this, KR, XX, "f")
          }
          get emissionColorTexture() {
            return (0, ZX.b)(this, lR, "f")
          }
          set emissionColorTexture(XX) {
            (0, ZX.f)(this, lR, XX, "f")
          }
          get thinFilmWeight() {
            return (0, ZX.b)(this, DR, "f")
          }
          set thinFilmWeight(XX) {
            (0, ZX.f)(this, DR, XX, "f")
          }
          get thinFilmWeightTexture() {
            return (0, ZX.b)(this, sR, "f")
          }
          set thinFilmWeightTexture(XX) {
            (0, ZX.f)(this, sR, XX, "f")
          }
          get thinFilmThickness() {
            return (0, ZX.b)(this, OR, "f")
          }
          set thinFilmThickness(XX) {
            (0, ZX.f)(this, OR, XX, "f")
          }
          get thinFilmThicknessMin() {
            return (0, ZX.b)(this, tR, "f")
          }
          set thinFilmThicknessMin(XX) {
            (0, ZX.f)(this, tR, XX, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, ZX.b)(this, rR, "f")
          }
          set thinFilmThicknessTexture(XX) {
            (0, ZX.f)(this, rR, XX, "f")
          }
          get thinFilmIor() {
            return (0, ZX.b)(this, XC, "f")
          }
          set thinFilmIor(XX) {
            (0, ZX.f)(this, XC, XX, "f")
          }
          get ambientOcclusionTexture() {
            return (0, ZX.b)(this, RC, "f")
          }
          set ambientOcclusionTexture(XX) {
            (0, ZX.f)(this, RC, XX, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(XX) {
            this._sssQuality !== XX && (this._sssQuality = XX, this.XCX(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(XX) {
            this._sssIrradianceTexture !== XX && (this._sssIrradianceTexture = XX, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(XX) {
            this._sssDepthTexture !== XX && (this._sssDepthTexture = XX, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, ZX.b)(this, CC, "f")
          }
          set directIntensity(XX) {
            (0, ZX.f)(this, CC, XX, "f")
          }
          get environmentIntensity() {
            return (0, ZX.b)(this, fC, "f")
          }
          set environmentIntensity(XX) {
            (0, ZX.f)(this, fC, XX, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, ZX.b)(this, aC, "f")
          }
          set useSpecularWeightFromTextureAlpha(XX) {
            (0, ZX.f)(this, aC, XX, "f")
          }
          get forceAlphaTest() {
            return (0, ZX.b)(this, nC, "f")
          }
          set forceAlphaTest(XX) {
            (0, ZX.f)(this, nC, XX, "f")
          }
          get alphaCutOff() {
            return (0, ZX.b)(this, AC, "f")
          }
          set alphaCutOff(XX) {
            (0, ZX.f)(this, AC, XX, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, ZX.b)(this, oC, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(XX) {
            (0, ZX.f)(this, oC, XX, "f")
          }
          get useAmbientInGrayScale() {
            return (0, ZX.b)(this, iC, "f")
          }
          set useAmbientInGrayScale(XX) {
            (0, ZX.f)(this, iC, XX, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(wX.b.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === nX.e.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(XX) {
            XX !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = XX ? nX.e.LIGHTFALLOFF_PHYSICAL : nX.e.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === nX.e.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(XX) {
            XX !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = XX ? nX.e.LIGHTFALLOFF_GLTF : nX.e.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, ZX.b)(this, LC, "f")
          }
          set useObjectSpaceNormalMap(XX) {
            (0, ZX.f)(this, LC, XX, "f")
          }
          get useParallax() {
            return (0, ZX.b)(this, cC, "f")
          }
          set useParallax(XX) {
            (0, ZX.f)(this, cC, XX, "f")
          }
          get useParallaxOcclusion() {
            return (0, ZX.b)(this, dC, "f")
          }
          set useParallaxOcclusion(XX) {
            (0, ZX.f)(this, dC, XX, "f")
          }
          get parallaxScaleBias() {
            return (0, ZX.b)(this, hC, "f")
          }
          set parallaxScaleBias(XX) {
            (0, ZX.f)(this, hC, XX, "f")
          }
          get disableLighting() {
            return (0, ZX.b)(this, PC, "f")
          }
          set disableLighting(XX) {
            (0, ZX.f)(this, PC, XX, "f")
          }
          get forceIrradianceInFragment() {
            return (0, ZX.b)(this, GC, "f")
          }
          set forceIrradianceInFragment(XX) {
            (0, ZX.f)(this, GC, XX, "f")
          }
          get maxSimultaneousLights() {
            return (0, ZX.b)(this, NC, "f")
          }
          set maxSimultaneousLights(XX) {
            (0, ZX.f)(this, NC, XX, "f")
          }
          get invertNormalMapX() {
            return (0, ZX.b)(this, eC, "f")
          }
          set invertNormalMapX(XX) {
            (0, ZX.f)(this, eC, XX, "f")
          }
          get invertNormalMapY() {
            return (0, ZX.b)(this, bC, "f")
          }
          set invertNormalMapY(XX) {
            (0, ZX.f)(this, bC, XX, "f")
          }
          get twoSidedLighting() {
            return (0, ZX.b)(this, QC, "f")
          }
          set twoSidedLighting(XX) {
            (0, ZX.f)(this, QC, XX, "f")
          }
          get useAlphaFresnel() {
            return (0, ZX.b)(this, TC, "f")
          }
          set useAlphaFresnel(XX) {
            (0, ZX.f)(this, TC, XX, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, ZX.b)(this, uC, "f")
          }
          set useLinearAlphaFresnel(XX) {
            (0, ZX.f)(this, uC, XX, "f")
          }
          get environmentBRDFTexture() {
            return (0, ZX.b)(this, jC, "f")
          }
          set environmentBRDFTexture(XX) {
            (0, ZX.f)(this, jC, XX, "f")
          }
          get forceNormalForward() {
            return (0, ZX.b)(this, SC, "f")
          }
          set forceNormalForward(XX) {
            (0, ZX.f)(this, SC, XX, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, ZX.b)(this, zC, "f")
          }
          set enableSpecularAntiAliasing(XX) {
            (0, ZX.f)(this, zC, XX, "f")
          }
          get useHorizonOcclusion() {
            return (0, ZX.b)(this, WC, "f")
          }
          set useHorizonOcclusion(XX) {
            (0, ZX.f)(this, WC, XX, "f")
          }
          get useRadianceOcclusion() {
            return (0, ZX.b)(this, ZC, "f")
          }
          set useRadianceOcclusion(XX) {
            (0, ZX.f)(this, ZC, XX, "f")
          }
          get unlit() {
            return (0, ZX.b)(this, JC, "f")
          }
          set unlit(XX) {
            (0, ZX.f)(this, JC, XX, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, ZX.b)(this, pC, "f")
          }
          set applyDecalMapAfterDetailMap(XX) {
            (0, ZX.f)(this, pC, XX, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(XX) {
            this._backgroundRefractionTexture = XX, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(XX) {
            this._refractionHighQualityBlur !== XX && (this._refractionHighQualityBlur = XX, this.XCX(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(XX) {
            this._realTimeFiltering = XX, this.XCX(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(XX) {
            this._realTimeFilteringQuality = XX, this.XCX(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(XX) {
            this._fuzzSampleNumber = XX, this.XCX(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, ZX.b)(this, BC, "f")
          }
          set debugMode(XX) {
            (0, ZX.f)(this, BC, XX, "f")
          }
          constructor(CX, JX) {
            super(CX, JX, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || XX.ForceGLSL), RX.set(this, ((0, ZX.k)(this, xa), (0, ZX.k)(this, ya, void 0))), this._baseWeight = ((0, ZX.k)(this, ka), new wR("base_weight", 1, "vBaseWeight", 1)), fX.set(this, (0, ZX.k)(this, ma, void 0)), this._baseWeightTexture = ((0, ZX.k)(this, va), new HR("base_weight", "baseWeight", "BASE_WEIGHT")), aX.set(this, (0, ZX.k)(this, Ka, void 0)), this._baseColor = ((0, ZX.k)(this, qa), new wR("base_color", wX.b.White(), "vBaseColor", 4)), AX.set(this, (0, ZX.k)(this, la, void 0)), this._baseColorTexture = ((0, ZX.k)(this, Ya), new HR("base_color", "baseColor", "BASE_COLOR")), oX.set(this, (0, ZX.k)(this, Da, void 0)), this._baseDiffuseRoughness = ((0, ZX.k)(this, Ia), new wR("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), iX.set(this, (0, ZX.k)(this, wa, void 0)), this._baseDiffuseRoughnessTexture = ((0, ZX.k)(this, Ha), new HR("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), LX.set(this, (0, ZX.k)(this, sa, void 0)), this._baseMetalness = ((0, ZX.k)(this, Oa), new wR("base_metalness", 0, "vReflectanceInfo", 4, 0)), cX.set(this, (0, ZX.k)(this, ga, void 0)), this._baseMetalnessTexture = ((0, ZX.k)(this, Ea), new HR("base_metalness", "baseMetalness", "BASE_METALNESS")), dX.set(this, (0, ZX.k)(this, ta, void 0)), this._specularWeight = ((0, ZX.k)(this, ra), new wR("specular_weight", 1, "vReflectanceInfo", 4, 3)), hX.set(this, (0, ZX.k)(this, Xn, void 0)), this._specularWeightTexture = ((0, ZX.k)(this, Rn), new HR("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), PX.set(this, (0, ZX.k)(this, Cn, void 0)), this._specularColor = ((0, ZX.k)(this, fn), new wR("specular_color", wX.b.White(), "vSpecularColor", 4)), GX.set(this, (0, ZX.k)(this, an, void 0)), this._specularColorTexture = ((0, ZX.k)(this, nn), new HR("specular_color", "specularColor", "SPECULAR_COLOR")), NX.set(this, (0, ZX.k)(this, An, void 0)), this._specularRoughness = ((0, ZX.k)(this, Ln), new wR("specular_roughness", .3, "vReflectanceInfo", 4, 1)), eX.set(this, (0, ZX.k)(this, cn, void 0)), this._specularRoughnessTexture = ((0, ZX.k)(this, dn), new HR("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), bX.set(this, (0, ZX.k)(this, hn, void 0)), this._specularRoughnessAnisotropy = ((0, ZX.k)(this, Pn), new wR("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), QX.set(this, (0, ZX.k)(this, Gn, void 0)), this._specularRoughnessAnisotropyTexture = ((0, ZX.k)(this, Nn), new HR("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), TX.set(this, (0, ZX.k)(this, en, void 0)), this._specularIor = ((0, ZX.k)(this, bn), new wR("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), uX.set(this, (0, ZX.k)(this, Qn, void 0)), this._transmissionWeight = ((0, ZX.k)(this, Tn), new wR("transmission_weight", 0, "vTransmissionWeight", 1)), jX.set(this, (0, ZX.k)(this, un, void 0)), this._transmissionWeightTexture = ((0, ZX.k)(this, jn), new HR("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), SX.set(this, (0, ZX.k)(this, Sn, void 0)), this._transmissionColor = ((0, ZX.k)(this, zn), new wR("transmission_color", wX.b.White(), "vTransmissionColor", 3, 0)), zX.set(this, (0, ZX.k)(this, Wn, void 0)), this._transmissionColorTexture = ((0, ZX.k)(this, Zn), new HR("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), WX.set(this, (0, ZX.k)(this, Jn, void 0)), this._transmissionDepth = ((0, ZX.k)(this, pn), new wR("transmission_depth", 0, "vTransmissionDepth", 1, 0)), MX.set(this, (0, ZX.k)(this, Bn, void 0)), this._transmissionDepthTexture = ((0, ZX.k)(this, Vn), new HR("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), UX.set(this, (0, ZX.k)(this, Mn, void 0)), this._transmissionScatter = ((0, ZX.k)(this, Un), new wR("transmission_scatter", wX.b.Black(), "vTransmissionScatter", 3, 0)), FX.set(this, (0, ZX.k)(this, Fn, void 0)), this._transmissionScatterTexture = ((0, ZX.k)(this, xn), new HR("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), xX.set(this, (0, ZX.k)(this, yn, void 0)), this._transmissionScatterAnisotropy = ((0, ZX.k)(this, kn), new wR("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), mX.set(this, (0, ZX.k)(this, mn, void 0)), this._transmissionDispersionScale = ((0, ZX.k)(this, vn), new wR("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), qX.set(this, (0, ZX.k)(this, Kn, void 0)), this._transmissionDispersionScaleTexture = ((0, ZX.k)(this, qn), new HR("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), lX.set(this, (0, ZX.k)(this, Yn, void 0)), this._transmissionDispersionAbbeNumber = ((0, ZX.k)(this, Dn), new wR("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), YX.set(this, (0, ZX.k)(this, In, void 0)), this._subsurfaceWeight = ((0, ZX.k)(this, wn), new wR("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), DX.set(this, (0, ZX.k)(this, Hn, void 0)), this._subsurfaceWeightTexture = ((0, ZX.k)(this, sn), new HR("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), HX.set(this, (0, ZX.k)(this, On, void 0)), this._subsurfaceColor = ((0, ZX.k)(this, gn), new wR("subsurface_color", new wX.b(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), OX.set(this, (0, ZX.k)(this, En, void 0)), this._subsurfaceColorTexture = ((0, ZX.k)(this, tn), new HR("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), rX.set(this, (0, ZX.k)(this, rn, void 0)), this._subsurfaceRadius = ((0, ZX.k)(this, XA), new wR("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), XR.set(this, (0, ZX.k)(this, RA, void 0)), this._subsurfaceRadiusScale = ((0, ZX.k)(this, CA), new wR("subsurface_radius_scale", new wX.b(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), RR.set(this, (0, ZX.k)(this, fA, void 0)), this._subsurfaceRadiusScaleTexture = ((0, ZX.k)(this, aA), new HR("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), CR.set(this, (0, ZX.k)(this, nA, void 0)), this._subsurfaceScatterAnisotropy = ((0, ZX.k)(this, AA), new wR("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), fR.set(this, (0, ZX.k)(this, oA, void 0)), this._coatWeight = ((0, ZX.k)(this, iA), new wR("coat_weight", 0, "vCoatWeight", 1, 0)), aR.set(this, (0, ZX.k)(this, LA, void 0)), this._coatWeightTexture = ((0, ZX.k)(this, cA), new HR("coat_weight", "coatWeight", "COAT_WEIGHT")), nR.set(this, (0, ZX.k)(this, dA, void 0)), this._coatColor = ((0, ZX.k)(this, hA), new wR("coat_color", wX.b.White(), "vCoatColor", 3, 0)), AR.set(this, (0, ZX.k)(this, PA, void 0)), this._coatColorTexture = ((0, ZX.k)(this, GA), new HR("coat_color", "coatColor", "COAT_COLOR")), oR.set(this, (0, ZX.k)(this, NA, void 0)), this._coatRoughness = ((0, ZX.k)(this, eA), new wR("coat_roughness", 0, "vCoatRoughness", 1, 0)), iR.set(this, (0, ZX.k)(this, bA, void 0)), this._coatRoughnessTexture = ((0, ZX.k)(this, QA), new HR("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), LR.set(this, (0, ZX.k)(this, TA, void 0)), this._coatRoughnessAnisotropy = ((0, ZX.k)(this, uA), new wR("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), GR.set(this, (0, ZX.k)(this, jA, void 0)), this._coatRoughnessAnisotropyTexture = ((0, ZX.k)(this, SA), new HR("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), NR.set(this, (0, ZX.k)(this, zA, void 0)), this._coatIor = ((0, ZX.k)(this, WA), new wR("coat_ior", 1.5, "vCoatIor", 1, 0)), eR.set(this, (0, ZX.k)(this, ZA, void 0)), this._coatDarkening = ((0, ZX.k)(this, JA), new wR("coat_darkening", 1, "vCoatDarkening", 1, 0)), bR.set(this, (0, ZX.k)(this, pA, void 0)), this._coatDarkeningTexture = ((0, ZX.k)(this, BA), new HR("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, QR.set(this, (0, ZX.k)(this, VA, void 0)), this._fuzzWeight = ((0, ZX.k)(this, MA), new wR("fuzz_weight", 0, "vFuzzWeight", 1, 0)), TR.set(this, (0, ZX.k)(this, UA, void 0)), this._fuzzWeightTexture = ((0, ZX.k)(this, FA), new HR("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), uR.set(this, (0, ZX.k)(this, xA, void 0)), this._fuzzColor = ((0, ZX.k)(this, yA), new wR("fuzz_color", wX.b.White(), "vFuzzColor", 3, 0)), jR.set(this, (0, ZX.k)(this, kA, void 0)), this._fuzzColorTexture = ((0, ZX.k)(this, mA), new HR("fuzz_color", "fuzzColor", "FUZZ_COLOR")), SR.set(this, (0, ZX.k)(this, vA, void 0)), this._fuzzRoughness = ((0, ZX.k)(this, KA), new wR("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), ZR.set(this, (0, ZX.k)(this, qA, void 0)), this._fuzzRoughnessTexture = ((0, ZX.k)(this, lA), new HR("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), JR.set(this, (0, ZX.k)(this, YA, void 0)), this._geometryThinWalled = ((0, ZX.k)(this, DA), new wR("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), pR.set(this, (0, ZX.k)(this, IA, void 0)), this._geometryNormalTexture = ((0, ZX.k)(this, wA), new HR("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), BR.set(this, (0, ZX.k)(this, HA, void 0)), this._geometryTangent = ((0, ZX.k)(this, sA), new wR("geometry_tangent", new vX.n(1, 0), "vSpecularAnisotropy", 3, 0)), VR.set(this, (0, ZX.k)(this, OA, void 0)), this._geometryTangentTexture = ((0, ZX.k)(this, gA), new HR("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), MR.set(this, (0, ZX.k)(this, EA, void 0)), this._geometryCoatNormalTexture = ((0, ZX.k)(this, tA), new HR("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), UR.set(this, (0, ZX.k)(this, rA, void 0)), this._geometryCoatTangent = ((0, ZX.k)(this, Xo), new wR("geometry_coat_tangent", new vX.n(1, 0), "vGeometryCoatTangent", 2, 0)), FR.set(this, (0, ZX.k)(this, Ro, void 0)), this._geometryCoatTangentTexture = ((0, ZX.k)(this, Co), new HR("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), xR.set(this, (0, ZX.k)(this, fo, void 0)), this._geometryOpacity = ((0, ZX.k)(this, ao), new wR("geometry_opacity", 1, "vBaseColor", 4, 3)), yR.set(this, (0, ZX.k)(this, no, void 0)), this._geometryOpacityTexture = ((0, ZX.k)(this, Ao), new HR("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), kR.set(this, (0, ZX.k)(this, oo, void 0)), this._geometryThickness = ((0, ZX.k)(this, io), new wR("geometry_thickness", 0, "vGeometryThickness", 1, 0)), mR.set(this, (0, ZX.k)(this, Lo, void 0)), this._geometryThicknessTexture = ((0, ZX.k)(this, co), new HR("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), vR.set(this, (0, ZX.k)(this, ho, void 0)), this._emissionLuminance = ((0, ZX.k)(this, Po), new wR("emission_luminance", 1, "vLightingIntensity", 4, 1)), KR.set(this, (0, ZX.k)(this, Go, void 0)), this._emissionColor = ((0, ZX.k)(this, No), new wR("emission_color", wX.b.Black(), "vEmissionColor", 3)), lR.set(this, (0, ZX.k)(this, eo, void 0)), this._emissionColorTexture = ((0, ZX.k)(this, bo), new HR("emission_color", "emissionColor", "EMISSION_COLOR")), DR.set(this, (0, ZX.k)(this, Qo, void 0)), this._thinFilmWeight = ((0, ZX.k)(this, To), new wR("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), sR.set(this, (0, ZX.k)(this, uo, void 0)), this._thinFilmWeightTexture = ((0, ZX.k)(this, jo), new HR("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), OR.set(this, (0, ZX.k)(this, So, void 0)), this._thinFilmThickness = ((0, ZX.k)(this, zo), new wR("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), tR.set(this, (0, ZX.k)(this, Wo, void 0)), this._thinFilmThicknessMin = ((0, ZX.k)(this, Zo), new wR("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), rR.set(this, (0, ZX.k)(this, Jo, void 0)), this._thinFilmThicknessTexture = ((0, ZX.k)(this, po), new HR("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), XC.set(this, (0, ZX.k)(this, Bo, void 0)), this._thinFilmIor = ((0, ZX.k)(this, Vo), new wR("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), RC.set(this, (0, ZX.k)(this, Mo, void 0)), this._ambientOcclusionTexture = ((0, ZX.k)(this, Uo), new HR("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = XX.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, CC.set(this, (0, ZX.k)(this, Fo, 1)), fC.set(this, ((0, ZX.k)(this, xo), (0, ZX.k)(this, yo, 1))), aC.set(this, ((0, ZX.k)(this, ko), (0, ZX.k)(this, mo, !1))), nC.set(this, ((0, ZX.k)(this, vo), (0, ZX.k)(this, Ko, !1))), AC.set(this, ((0, ZX.k)(this, qo), (0, ZX.k)(this, Yo, .4))), oC.set(this, ((0, ZX.k)(this, Do), (0, ZX.k)(this, Io, !1))), iC.set(this, ((0, ZX.k)(this, wo), (0, ZX.k)(this, Ho, !1))), LC.set(this, ((0, ZX.k)(this, so), (0, ZX.k)(this, Oo, !1))), cC.set(this, ((0, ZX.k)(this, go), (0, ZX.k)(this, Eo, !1))), dC.set(this, ((0, ZX.k)(this, to), (0, ZX.k)(this, ro, !1))), hC.set(this, ((0, ZX.k)(this, Xi), (0, ZX.k)(this, Ri, .05))), PC.set(this, ((0, ZX.k)(this, Ci), (0, ZX.k)(this, fi, !1))), GC.set(this, ((0, ZX.k)(this, ai), (0, ZX.k)(this, ni, !1))), NC.set(this, ((0, ZX.k)(this, Ai), (0, ZX.k)(this, oi, 4))), eC.set(this, ((0, ZX.k)(this, ii), (0, ZX.k)(this, Li, !1))), bC.set(this, ((0, ZX.k)(this, ci), (0, ZX.k)(this, di, !1))), QC.set(this, ((0, ZX.k)(this, Pi), (0, ZX.k)(this, Gi, !1))), TC.set(this, ((0, ZX.k)(this, Ni), (0, ZX.k)(this, ei, !1))), uC.set(this, ((0, ZX.k)(this, bi), (0, ZX.k)(this, Qi, !1))), jC.set(this, ((0, ZX.k)(this, Ti), (0, ZX.k)(this, ui, null))), SC.set(this, ((0, ZX.k)(this, ji), (0, ZX.k)(this, Si, !1))), zC.set(this, ((0, ZX.k)(this, zi), (0, ZX.k)(this, Wi, !1))), WC.set(this, ((0, ZX.k)(this, Zi), (0, ZX.k)(this, Ji, !0))), ZC.set(this, ((0, ZX.k)(this, Bi), (0, ZX.k)(this, Vi, !0))), JC.set(this, ((0, ZX.k)(this, Mi), (0, ZX.k)(this, Ui, !1))), pC.set(this, ((0, ZX.k)(this, Fi), (0, ZX.k)(this, xi, !1))), this._lightingInfos = ((0, ZX.k)(this, yi), new vX.t(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = nX.e.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new BX.h(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, BC.set(this, (0, ZX.k)(this, ki, 0)), this.debugLimit = ((0, ZX.k)(this, mi), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = nX.e.MATERIAL_OPAQUE, this.Bx() && !this.Bx()?.gG().isWebGPU && this.Bx().gG().zN < 2 && pX.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), XX._noiseTextures[this.Bx().uniqueId] || (XX._noiseTextures[this.Bx().uniqueId] = new VX.e(WR.h.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.Bx(), !1, !0, 1), this.Bx().vx.addOnce((() => {
              XX._noiseTextures[this.Bx().uniqueId]?.dispose(), delete XX._noiseTextures[this.Bx().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), gX.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), gX.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = kX(this.Bx()), this._environmentFuzzBRDFTexture = yX(this.Bx()), this.prePassConfiguration = new IX.b, this._propertyList = {};
            for (const XX of Object.getOwnPropertyNames(this)) {
              const RX = this[XX];
              RX instanceof wR && (this._propertyList[XX] = RX)
            }
            Object.keys(this._propertyList).forEach((XX => {
              const RX = this._propertyList[XX];
              let CX = this._uniformsList[RX.targetUniformName];
              CX ? CX.numComponents !== RX.targetUniformComponentNum ? pX.e.Error(`Uniform ${RX.targetUniformName} already exists of size ${CX.numComponents}, but trying to set it to ${RX.targetUniformComponentNum}.`) : CX.requiredDefine !== RX.requiredDefine && (CX.requiredDefine = void 0) : (CX = new IR(RX.targetUniformName, RX.targetUniformComponentNum), CX.requiredDefine = RX.requiredDefine, this._uniformsList[RX.targetUniformName] = CX), "" === CX.firstLinkedKey && (CX.firstLinkedKey = RX.name), CX.linkedProperties[RX.name] = RX
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const XX of Object.getOwnPropertyNames(this)) {
              const RX = this[XX];
              RX instanceof HR && (this._samplersList[XX] = RX)
            }
            for (const XX in this._samplersList) {
              const RX = this._samplersList[XX].textureDefine;
              this._samplerDefines[RX] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[RX + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[RX + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(gX.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(gX.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(XX) {
            this._transparencyMode !== XX && (this._transparencyMode = XX, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== nX.e.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(XX) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(XX)
          }
          clone(RX) {
            let CX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aX = zR.d.Clone((() => new XX(RX, this.Bx())), this, {
              cloneTexturesOnlyOnce: CX
            });
            return aX.id = RX, aX.name = RX, this.stencil.copyTo(aX.stencil), this._clonePlugins(aX, fX), aX
          }
          serialize() {
            const XX = super.serialize();
            return XX.customType = "BABYLON.OpenPBRMaterial", XX
          }
          static Parse(RX, CX, fX) {
            const aX = zR.d.Parse((() => new XX(RX.name, CX)), RX, CX, fX);
            return RX.stencil && aX.stencil.parse(RX.stencil, CX, fX), nX.e._ParsePlugins(RX, aX, CX, fX), aX
          }
          forceCompilation(XX, RX, CX) {
            const fX = {
              clipPlane: !1,
              useInstances: !1,
              ...CX
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const CX = new gR({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                aX = this._prepareEffect(XX, XX, CX, void 0, void 0, fX.useInstances, fX.clipPlane);
              this._onEffectCreatedObservable && (YR.effect = aX, YR.subMesh = null, this._onEffectCreatedObservable.notifyObservers(YR)), aX.isReady() ? RX && RX(this) : aX.onCompileObservable.add((() => {
                RX && RX(this)
              }))
            })()
          }
          isReadyForSubMesh(RX, CX, fX) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aX = CX._drawWrapper;
            if (aX.effect && this.isFrozen && aX._wasPreviouslyReady && aX._wasPreviouslyUsingInstances === fX) return !0;
            CX.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), CX.materialDefines = new gR({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const nX = CX.materialDefines;
            if (this._isReadyForSubMesh(CX)) return !0;
            const AX = this.Bx(),
              oX = AX.gG();
            if (nX._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, AX.texturesEnabled)) {
              for (const XX in this._samplersList) {
                const RX = this._samplersList[XX];
                if (RX.value && !RX.value.isReadyOrNotBlocking()) return !1
              }
              const RX = this._getRadianceTexture();
              if (RX && gX.d.ReflectionTextureEnabled) {
                if (!RX.isReadyOrNotBlocking()) return !1;
                if (RX.irradianceTexture) {
                  if (!RX.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!RX.sphericalPolynomial && RX.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && gX.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && gX.d.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && gX.d.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (XX._noiseTextures[AX.uniqueId] && !XX._noiseTextures[AX.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = nX, this._eventInfo.subMesh = CX, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (nX._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (nX.AREALIGHTUSED)
              for (let XX = 0; XX < RX.lightSources.length; XX++)
                if (!RX.lightSources[XX]._isReady()) return !1;
            if (oX.getCaps().standardDerivatives || RX.isVerticesDataPresent(KX.i.NormalKind) || (RX.createNormals(!0), pX.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + RX.name)), !(0, tX.c)(AX, RX, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const iX = CX.effect,
              LX = nX._areLightsDisposed,
              cX = this._prepareEffect(RX, CX.getRenderingMesh(), nX, this.onCompiled, this.onError, fX, null);
            let dX = !1;
            if (cX)
              if (this._onEffectCreatedObservable && (YR.effect = cX, YR.subMesh = CX, this._onEffectCreatedObservable.notifyObservers(YR)), this.allowShaderHotSwapping && iX && !cX.isReady()) {
                if (nX.markAsUnprocessed(), dX = this.isFrozen, LX) return nX._areLightsDisposed = !0, !1
              } else AX.resetCachedMaterial(), CX.setEffect(cX, nX, this._materialContext);
            return !(!CX.effect || !CX.effect.isReady()) && (nX._renderId = AX.getRenderId(), aX._wasPreviouslyReady = !dX, aX._wasPreviouslyUsingInstances = !!fX, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const XX = this._uniformBuffer;
            XX.addUniform("vTangentSpaceParams", 2), XX.addUniform("vLightingIntensity", 4), XX.addUniform("pointSize", 1), XX.addUniform("vDebugMode", 2), XX.addUniform("renderTargetSize", 2), XX.addUniform("cameraInfo", 4), XX.addUniform("vTextureRepetitionHexTilingParams", 4), XX.addUniform("backgroundRefractionMatrix", 16), XX.addUniform("vBackgroundRefractionInfos", 3), (0, tX.pb)(XX, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((RX => {
              XX.addUniform(RX.name, RX.numComponents)
            })), Object.values(this._samplersList).forEach((RX => {
              XX.addUniform(RX.samplerInfoName, 2), XX.addUniform(RX.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(XX, RX, CX, fX) {
            if (0 === this.geometryThickness) XX.updateFloat("vGeometryThickness", 0);
            else {
              fX.getRenderingMesh().getWorldMatrix().decompose(vX.m.tG[0]);
              const RX = Math.max(Math.abs(vX.m.tG[0].x), Math.abs(vX.m.tG[0].y), Math.abs(vX.m.tG[0].z));
              XX.updateFloat("vGeometryThickness", this.geometryThickness * RX)
            }
          }
          bindForSubMesh(RX, CX, fX) {
            const aX = this.Bx(),
              nX = fX.materialDefines;
            if (!nX) return;
            const AX = fX.effect;
            if (!AX) return;
            this._activeEffect = AX, CX.getMeshUniformBuffer().bindToEffect(AX, "Mesh"), CX.transferToEffect(RX);
            const oX = aX.gG();
            this._uniformBuffer.bindToEffect(AX, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aX, CX, RX, this.isFrozen), PR.d.Bind(oX.currentRenderPassId, this._activeEffect, CX, RX, this);
            const iX = aX.activeCamera;
            iX ? this._uniformBuffer.updateFloat4("cameraInfo", iX.minZ, iX.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const LX = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", LX[0], LX[1], LX[2], LX[3]), this._eventInfo.subMesh = fX, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), nX.OBJECTSPACE_NORMALMAP && (RX.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const cX = this._mustRebind(aX, AX, fX, CX.visibility),
              dX = oX._features.needToAlwaysBindUniformBuffers;
            (0, tX.g)(CX, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, dR.d)(this._activeEffect, this._vertexPullingMetadata);
            const hX = this._uniformBuffer;
            if (cX) {
              this.bindViewProjection(AX);
              const RX = this._getRadianceTexture();
              if (!hX.useUbo || !this.isFrozen || !hX.isSync || fX._drawWrapper._forceRebindOnNextCall) {
                if (aX.texturesEnabled) {
                  for (const XX in this._samplersList) {
                    const RX = this._samplersList[XX];
                    RX.value && (hX.updateFloat2(RX.samplerInfoName, RX.value.coordinatesIndex, RX.value.level), (0, tX.w)(RX.value, hX, RX.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (aX._mirroredCameraPosition ? hX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : hX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, tX.k)(aX, nX, hX, wX.b.White(), RX, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && hX.updateFloat("pointSize", this.pointSize);
                const XX = this._uniformsArray;
                for (let RX = 0, CX = XX.length; RX < CX; RX++) {
                  const CX = XX[RX];
                  (void 0 === CX.requiredDefine || nX[CX.requiredDefine]) && (4 === CX.numComponents ? (CX.populateVectorFromLinkedProperties(vX.m.Vector4[0]), hX.updateVector4(CX.name, vX.m.Vector4[0])) : 3 === CX.numComponents ? (CX.populateVectorFromLinkedProperties(vX.m.tG[0]), hX.updateVector3(CX.name, vX.m.tG[0])) : 2 === CX.numComponents ? (CX.populateVectorFromLinkedProperties(vX.m.Vector2[0]), hX.updateFloat2(CX.name, vX.m.Vector2[0].x, vX.m.Vector2[0].y)) : 1 === CX.numComponents && hX.updateFloat(CX.name, CX.linkedProperties[CX.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * aX.environmentIntensity, this._lightingInfos.w = 1, hX.updateVector4("vLightingIntensity", this._lightingInfos), hX.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (aX.texturesEnabled) {
                for (const XX in this._samplersList) {
                  const RX = this._samplersList[XX];
                  RX.value && hX.setTexture(RX.samplerName, RX.value)
                }
                if ((0, tX.n)(aX, nX, hX, RX, this.realTimeFiltering), nX.ENVIRONMENTBRDF && hX.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), nX.FUZZENVIRONMENTBRDF && hX.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), nX.REFRACTED_BACKGROUND && (hX.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), hX.I9("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), vX.m.tG[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), hX.updateVector3("vBackgroundRefractionInfos", vX.m.tG[1])), (nX.ANISOTROPIC || nX.FUZZ || nX.REFRACTED_BACKGROUND || nX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && hX.setTexture("blueNoiseSampler", XX._noiseTextures[this.Bx().uniqueId]), nX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const XX = this.sssIrradianceTexture.getSize().width,
                    RX = this.sssIrradianceTexture.getSize().height;
                  hX.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), hX.setTexture("sceneDepthSampler", this.sssDepthTexture), hX.updateFloat2("renderTargetSize", XX, RX)
                }
              }
              this.Bx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(CX) && this.Bx().depthPeelingRenderer.bind(AX), this._eventInfo.subMesh = fX, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, cR.e)(this._activeEffect, this, aX), this.bindEyePosition(AX)
            } else dX && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, aX, aX.gG(), fX), !cX && this.isFrozen && !dX || !aX.lightsEnabled || this._disableLighting || (0, tX.o)(aX, CX, this._activeEffect, nX, this._maxSimultaneousLights), !cX && this.isFrozen || (this.bindView(AX), (0, tX.j)(aX, CX, this._activeEffect, !0), nX.NUM_MORPH_INFLUENCERS && (0, tX.s)(CX, this._activeEffect), nX.BAKED_VERTEX_ANIMATION_TEXTURE && CX.bakedVertexAnimationManager?.bind(AX, nX.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, tX.r)(nX, this._activeEffect, aX)), this._afterBind(CX, this._activeEffect, fX), hX.update()
          }
          getAnimatables() {
            const XX = super.getAnimatables();
            for (const RX in this._samplersList) {
              const CX = this._samplersList[RX];
              CX.value && CX.value.animations && CX.value.animations.length > 0 && XX.push(CX.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && XX.push(this._radianceTexture), XX
          }
          getActiveTextures() {
            const XX = super.getActiveTextures();
            for (const RX in this._samplersList) {
              const CX = this._samplersList[RX];
              CX.value && XX.push(CX.value)
            }
            return this._radianceTexture && XX.push(this._radianceTexture), XX
          }
          hasTexture(XX) {
            if (super.hasTexture(XX)) return !0;
            for (const RX in this._samplersList) {
              if (this._samplersList[RX].value === XX) return !0
            }
            return this._radianceTexture === XX
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(XX, RX) {
            if (this._breakShaderLoadedCheck = !0, RX) {
              this._environmentBRDFTexture && this.Bx().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.Bx().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const XX in this._samplersList) {
                const RX = this._samplersList[XX];
                RX.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(XX, RX)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.Bx().environmentTexture
          }
          _prepareEffect(RX, CX, fX) {
            let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(RX, CX, fX, AX, oX), !fX.isDirty) return null;
            fX.markAsProcessed();
            const iX = this.Bx().gG(),
              LX = new EX.c;
            let cX = 0;
            fX.USESPHERICALINVERTEX && LX.addFallback(cX++, "USESPHERICALINVERTEX"), fX.FOG && LX.addFallback(cX, "FOG"), fX.SPECULARAA && LX.addFallback(cX, "SPECULARAA"), fX.POINTSIZE && LX.addFallback(cX, "POINTSIZE"), fX.LOGARITHMICDEPTH && LX.addFallback(cX, "LOGARITHMICDEPTH"), fX.PARALLAX && LX.addFallback(cX, "PARALLAX"), fX.PARALLAX_RHS && LX.addFallback(cX, "PARALLAX_RHS"), fX.PARALLAXOCCLUSION && LX.addFallback(cX++, "PARALLAXOCCLUSION"), fX.ENVIRONMENTBRDF && LX.addFallback(cX++, "ENVIRONMENTBRDF"), fX.TANGENT && LX.addFallback(cX++, "TANGENT"), cX = (0, tX.z)(fX, LX, this._maxSimultaneousLights, cX), fX.SPECULARTERM && LX.addFallback(cX++, "SPECULARTERM"), fX.USESPHERICALFROMREFLECTIONMAP && LX.addFallback(cX++, "USESPHERICALFROMREFLECTIONMAP"), fX.USEIRRADIANCEMAP && LX.addFallback(cX++, "USEIRRADIANCEMAP"), fX.NORMAL && LX.addFallback(cX++, "NORMAL"), fX.VERTEXCOLOR && LX.addFallback(cX++, "VERTEXCOLOR"), fX.MORPHTARGETS && LX.addFallback(cX++, "MORPHTARGETS"), fX.MULTIVIEW && LX.addFallback(0, "MULTIVIEW");
            const dX = [KX.i.PositionKind];
            fX.NORMAL && dX.push(KX.i.NormalKind), fX.TANGENT && dX.push(KX.i.TangentKind);
            for (let XX = 1; XX <= 6; ++XX) fX["UV" + XX] && dX.push(`uv${1===XX?"":XX}`);
            fX.VERTEXCOLOR && dX.push(KX.i.ColorKind), (0, tX.H)(dX, RX, fX, LX), (0, tX.L)(dX, fX), (0, tX.O)(dX, RX, fX), (0, tX.D)(dX, RX, fX);
            let hX = "openpbr";
            const PX = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const XX in this._uniformsList) PX.push(XX);
            const GX = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            fX.FUZZENVIRONMENTBRDF && GX.push("environmentFuzzBrdfSampler"), fX.REFRACTED_BACKGROUND && GX.push("backgroundRefractionSampler"), (fX.ANISOTROPIC || fX.FUZZ || fX.REFRACTED_BACKGROUND || fX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && GX.push("blueNoiseSampler"), fX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (GX.push("sceneIrradianceSampler"), GX.push("sceneDepthSampler"));
            for (const XX in this._samplersList) {
              const RX = this._samplersList[XX];
              GX.push(RX.samplerName), PX.push(RX.samplerInfoName), PX.push(RX.samplerMatrixName)
            }(0, tX.sb)(PX, GX, !0);
            const NX = ["Material", "Scene", "Mesh"],
              eX = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: fX.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = LX, this._eventInfo.fallbackRank = cX, this._eventInfo.defines = fX, this._eventInfo.uniforms = PX, this._eventInfo.attributes = dX, this._eventInfo.samplers = GX, this._eventInfo.uniformBuffersNames = NX, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RX, this._eventInfo.indexParameters = eX, this._callbackPluginEventGeneric(128, this._eventInfo), PR.d.AddUniformsAndSamplers(PX, GX), IX.b.AddUniforms(PX), IX.b.AddSamplers(GX), (0, cR.d)(PX), this._useVertexPulling) {
              const XX = CX?.geometry;
              XX && (this._vertexPullingMetadata = (0, dR.h)(XX), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((XX, RX) => {
                PX.push(`vp_${RX}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            sX.e && (sX.e.PrepareUniforms(PX, fX), sX.e.PrepareSamplers(GX, fX)), (0, tX.vb)({
              uniformsNames: PX,
              uniformBuffersNames: NX,
              samplers: GX,
              defines: fX,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const bX = {};
            this.customShaderNameResolve && (hX = this.customShaderNameResolve(hX, PX, NX, GX, fX, dX, bX));
            const QX = fX.toString(),
              TX = iX.createEffect(hX, {
                attributes: dX,
                uniformsNames: PX,
                uniformBuffersNames: NX,
                samplers: GX,
                defines: QX,
                fallbacks: LX,
                onCompiled: aX,
                onError: nX,
                indexParameters: eX,
                processFinalCode: bX.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: fX.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: XX._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, iX);
            return this._eventInfo.customCode = void 0, TX
          }
          _prepareDefines(RX, CX, fX) {
            let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              AX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const oX = CX.hasThinInstances,
              iX = this.Bx(),
              LX = iX.gG();
            (0, tX.Z)(iX, RX, fX, !0, this._maxSimultaneousLights, this._disableLighting), fX._needNormals = !0, (0, tX.fb)(iX, fX);
            const cX = this.needAlphaBlendingForMesh(RX) && this.Bx().useOrderIndependentTransparency;
            if ((0, tX.nb)(iX, fX, this.canRenderToMRT && !cX), (0, tX.jb)(iX, fX, cX), PR.d.PrepareDefines(LX.currentRenderPassId, RX, fX), fX._areTexturesDirty) {
              fX._needUVs = !1;
              for (let XX = 1; XX <= 6; ++XX) fX["MAINUV" + XX] = !1;
              if (iX.texturesEnabled) {
                for (const CX in this._samplersList) {
                  const XX = this._samplersList[CX];
                  XX.value ? ((0, tX.bb)(XX.value, fX, XX.textureDefine), fX[XX.textureDefine + "_GAMMA"] = XX.value.gammaSpace) : fX[XX.textureDefine] = !1
                }
                const XX = this._getRadianceTexture(),
                  RX = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || LX.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, tX.Y)(iX, XX, fX, this.realTimeFiltering, this.realTimeFilteringQuality, !RX), this._baseMetalnessTexture && (fX.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), fX.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, fX.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, fX.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, fX.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, fX.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, fX.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, fX.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, fX.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, fX.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, fX.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, fX.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && gX.d.DiffuseTextureEnabled ? (fX.PARALLAX = !0, fX.PARALLAX_RHS = iX.useRightHandedSystem, fX.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : fX.PARALLAX = !1, fX.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (fX.PARALLAX = !1, fX.PARALLAX_RHS = !1, fX.PARALLAXOCCLUSION = !1, fX.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && gX.d.ReflectionTextureEnabled ? (fX.ENVIRONMENTBRDF = !0, fX.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (fX.ENVIRONMENTBRDF = !1, fX.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? fX.FUZZENVIRONMENTBRDF = !0 : fX.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  fX.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && gX.d.RefractionTextureEnabled, fX.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, fX.REFRACTED_LIGHTS = !0;
                  const XX = this._getRadianceTexture();
                  XX ? (fX.REFRACTED_ENVIRONMENT = gX.d.RefractionTextureEnabled, fX.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.Bx().useRightHandedSystem ? !XX.invertZ : XX.invertZ, fX.REFRACTED_ENVIRONMENT_LOCAL_CUBE = XX.isCube && XX.boundingBoxSize) : fX.REFRACTED_ENVIRONMENT = !1
                } else fX.REFRACTED_BACKGROUND = !1, fX.REFRACTED_LIGHTS = !1, fX.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? fX.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : fX.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === nX.e.LIGHTFALLOFF_STANDARD ? (fX.USEPHYSICALLIGHTFALLOFF = !1, fX.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === nX.e.LIGHTFALLOFF_GLTF ? (fX.USEPHYSICALLIGHTFALLOFF = !1, fX.USEGLTFLIGHTFALLOFF = !0) : (fX.USEPHYSICALLIGHTFALLOFF = !0, fX.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? fX.TWOSIDEDLIGHTING = !0 : fX.TWOSIDEDLIGHTING = !1, fX.MIRRORED = !!iX._mirroredCameraPosition, fX.SPECULARAA = LX.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(fX._areTexturesDirty || fX._areMiscDirty) && (fX.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, fX.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, fX.ALPHABLEND = this.needAlphaBlendingForMesh(RX)), fX._areTexturesDirty && (fX.TEXTURE_REPETITION_MODE = LX.version > 1 || LX.isWebGPU ? this.textureRepetitionMode : 0), fX._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(fX), fX.FORCENORMALFORWARD = this._forceNormalForward, fX.RADIANCEOCCLUSION = this._useRadianceOcclusion, fX.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && XX._noiseTextures[iX.uniqueId] && gX.d.ReflectionTextureEnabled ? (fX.ANISOTROPIC = !0, RX.isVerticesDataPresent(KX.i.TangentKind) || (fX._needUVs = !0, fX.MAINUV1 = !0), this._useGltfStyleAnisotropy && (fX.USE_GLTF_STYLE_ANISOTROPY = !0), fX.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, fX.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (fX.ANISOTROPIC = !1, fX.USE_GLTF_STYLE_ANISOTROPY = !1, fX.ANISOTROPIC_BASE = !1, fX.ANISOTROPIC_COAT = !1), fX.THIN_FILM = this.thinFilmWeight > 0, fX.IRIDESCENCE = this.thinFilmWeight > 0, fX.DISPERSION = this.transmissionDispersionScale > 0, fX.SCATTERING = this.hasScattering;
            if (fX.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, fX.TRANSMISSION_SLAB = this.transmissionWeight > 0, fX.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, fX.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !fX.PREPASS && (fX.SUBSURFACE_SLAB || fX.TRANSMISSION_SLAB_VOLUME)) {
              let XX = !1;
              if (!this.sssIrradianceTexture && iX.geometryBufferRenderer) {
                const RX = iX.geometryBufferRenderer.getTextureIndex(qR.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = iX.geometryBufferRenderer.getGBuffer().textures[RX], XX = !0
              }
              if (!this.sssDepthTexture && iX.geometryBufferRenderer) {
                const RX = iX.geometryBufferRenderer.getTextureIndex(qR.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = iX.geometryBufferRenderer.getGBuffer().textures[RX], XX = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (fX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, XX && (fX.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            fX.FUZZ = this.fuzzWeight > 0 && gX.d.ReflectionTextureEnabled, fX.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, fX.FUZZ ? (RX.isVerticesDataPresent(KX.i.TangentKind) || (fX._needUVs = !0, fX.MAINUV1 = !0), this._environmentFuzzBRDFTexture = yX(this.Bx()), fX.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, fX.FUZZENVIRONMENTBRDF = !1, fX.FUZZ_IBL_SAMPLES = 0), fX._areMiscDirty && ((0, tX.cb)(RX, iX, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RX), fX, this._applyDecalMapAfterDetailMap, this._useVertexPulling, CX, this._isVertexOutputInvariant), fX.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !RX.isVerticesDataPresent(KX.i.NormalKind), fX.DEBUGMODE = this._debugMode), (0, tX.V)(iX, LX, this, fX, !!aX, AX, oX), this._eventInfo.defines = fX, this._eventInfo.mesh = RX, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, tX.T)(RX, fX, !0, !0, !0, this._transparencyMode !== nX.e.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, RX = new WeakMap, fX = new WeakMap, aX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, cX = new WeakMap, dX = new WeakMap, hX = new WeakMap, PX = new WeakMap, GX = new WeakMap, NX = new WeakMap, eX = new WeakMap, bX = new WeakMap, QX = new WeakMap, TX = new WeakMap, uX = new WeakMap, jX = new WeakMap, SX = new WeakMap, zX = new WeakMap, WX = new WeakMap, MX = new WeakMap, UX = new WeakMap, FX = new WeakMap, xX = new WeakMap, mX = new WeakMap, qX = new WeakMap, lX = new WeakMap, YX = new WeakMap, DX = new WeakMap, HX = new WeakMap, OX = new WeakMap, rX = new WeakMap, XR = new WeakMap, RR = new WeakMap, CR = new WeakMap, fR = new WeakMap, aR = new WeakMap, nR = new WeakMap, AR = new WeakMap, oR = new WeakMap, iR = new WeakMap, LR = new WeakMap, GR = new WeakMap, NR = new WeakMap, eR = new WeakMap, bR = new WeakMap, QR = new WeakMap, TR = new WeakMap, uR = new WeakMap, jR = new WeakMap, SR = new WeakMap, ZR = new WeakMap, JR = new WeakMap, pR = new WeakMap, BR = new WeakMap, VR = new WeakMap, MR = new WeakMap, UR = new WeakMap, FR = new WeakMap, xR = new WeakMap, yR = new WeakMap, kR = new WeakMap, mR = new WeakMap, vR = new WeakMap, KR = new WeakMap, lR = new WeakMap, DR = new WeakMap, sR = new WeakMap, OR = new WeakMap, tR = new WeakMap, rR = new WeakMap, XC = new WeakMap, RC = new WeakMap, CC = new WeakMap, fC = new WeakMap, aC = new WeakMap, nC = new WeakMap, AC = new WeakMap, oC = new WeakMap, iC = new WeakMap, LC = new WeakMap, cC = new WeakMap, dC = new WeakMap, hC = new WeakMap, PC = new WeakMap, GC = new WeakMap, NC = new WeakMap, eC = new WeakMap, bC = new WeakMap, QC = new WeakMap, TC = new WeakMap, uC = new WeakMap, jC = new WeakMap, SC = new WeakMap, zC = new WeakMap, WC = new WeakMap, ZC = new WeakMap, JC = new WeakMap, pC = new WeakMap, BC = new WeakMap, (() => {
          const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fa[Symbol.metadata] ?? null) : void 0;
          VC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], MC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], UC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], FC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], xC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], kC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], mC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], vC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], KC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], qC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], lC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], YC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], DC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], IC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], wC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], HC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], sC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], OC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], gC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], EC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], tC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], rC = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Xf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Rf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Cf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], ff = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], af = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], nf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Af = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], of = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Lf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], df = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], hf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Pf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Gf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Nf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], ef = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], bf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Qf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Tf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], uf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], jf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Sf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], zf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Wf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Zf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Jf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], pf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Bf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Vf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Mf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Uf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Ff = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], xf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], yf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], kf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], mf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], vf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Kf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], qf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], lf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Yf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Df = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], If = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], wf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Hf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], sf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Of = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], gf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Ef = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], tf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], rf = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Xa = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Ra = [(0, JX.e)("_markAllSubMeshesAsTexturesDirty")], Ca = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], fa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], aa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], na = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Aa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], oa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ia = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], La = [(0, JX.H)()], ca = [(0, JX.H)()], da = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ha = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Pa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Ga = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Na = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsLightsDirty")], ea = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ba = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsLightsDirty")], Qa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Ta = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ua = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ja = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Sa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], za = [(0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Wa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Za = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Ja = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], pa = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], Ba = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], Va = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], Ma = [(0, JX.f)("_markAllSubMeshesAsMiscDirty")], Ua = [(0, JX.H)()], (0, ZX.j)(XX, null, VC, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseWeight" in XX,
              get: XX => XX.baseWeight,
              set: (XX, RX) => {
                XX.baseWeight = RX
              }
            },
            metadata: RX
          }, ya, ka), (0, ZX.j)(XX, null, MC, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseWeightTexture" in XX,
              get: XX => XX.baseWeightTexture,
              set: (XX, RX) => {
                XX.baseWeightTexture = RX
              }
            },
            metadata: RX
          }, ma, va), (0, ZX.j)(XX, null, UC, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseColor" in XX,
              get: XX => XX.baseColor,
              set: (XX, RX) => {
                XX.baseColor = RX
              }
            },
            metadata: RX
          }, Ka, qa), (0, ZX.j)(XX, null, FC, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseColorTexture" in XX,
              get: XX => XX.baseColorTexture,
              set: (XX, RX) => {
                XX.baseColorTexture = RX
              }
            },
            metadata: RX
          }, la, Ya), (0, ZX.j)(XX, null, xC, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseDiffuseRoughness" in XX,
              get: XX => XX.baseDiffuseRoughness,
              set: (XX, RX) => {
                XX.baseDiffuseRoughness = RX
              }
            },
            metadata: RX
          }, Da, Ia), (0, ZX.j)(XX, null, yC, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseDiffuseRoughnessTexture" in XX,
              get: XX => XX.baseDiffuseRoughnessTexture,
              set: (XX, RX) => {
                XX.baseDiffuseRoughnessTexture = RX
              }
            },
            metadata: RX
          }, wa, Ha), (0, ZX.j)(XX, null, kC, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseMetalness" in XX,
              get: XX => XX.baseMetalness,
              set: (XX, RX) => {
                XX.baseMetalness = RX
              }
            },
            metadata: RX
          }, sa, Oa), (0, ZX.j)(XX, null, mC, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "baseMetalnessTexture" in XX,
              get: XX => XX.baseMetalnessTexture,
              set: (XX, RX) => {
                XX.baseMetalnessTexture = RX
              }
            },
            metadata: RX
          }, ga, Ea), (0, ZX.j)(XX, null, vC, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularWeight" in XX,
              get: XX => XX.specularWeight,
              set: (XX, RX) => {
                XX.specularWeight = RX
              }
            },
            metadata: RX
          }, ta, ra), (0, ZX.j)(XX, null, KC, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularWeightTexture" in XX,
              get: XX => XX.specularWeightTexture,
              set: (XX, RX) => {
                XX.specularWeightTexture = RX
              }
            },
            metadata: RX
          }, Xn, Rn), (0, ZX.j)(XX, null, qC, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularColor" in XX,
              get: XX => XX.specularColor,
              set: (XX, RX) => {
                XX.specularColor = RX
              }
            },
            metadata: RX
          }, Cn, fn), (0, ZX.j)(XX, null, lC, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularColorTexture" in XX,
              get: XX => XX.specularColorTexture,
              set: (XX, RX) => {
                XX.specularColorTexture = RX
              }
            },
            metadata: RX
          }, an, nn), (0, ZX.j)(XX, null, YC, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularRoughness" in XX,
              get: XX => XX.specularRoughness,
              set: (XX, RX) => {
                XX.specularRoughness = RX
              }
            },
            metadata: RX
          }, An, Ln), (0, ZX.j)(XX, null, DC, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularRoughnessTexture" in XX,
              get: XX => XX.specularRoughnessTexture,
              set: (XX, RX) => {
                XX.specularRoughnessTexture = RX
              }
            },
            metadata: RX
          }, cn, dn), (0, ZX.j)(XX, null, IC, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularRoughnessAnisotropy" in XX,
              get: XX => XX.specularRoughnessAnisotropy,
              set: (XX, RX) => {
                XX.specularRoughnessAnisotropy = RX
              }
            },
            metadata: RX
          }, hn, Pn), (0, ZX.j)(XX, null, wC, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularRoughnessAnisotropyTexture" in XX,
              get: XX => XX.specularRoughnessAnisotropyTexture,
              set: (XX, RX) => {
                XX.specularRoughnessAnisotropyTexture = RX
              }
            },
            metadata: RX
          }, Gn, Nn), (0, ZX.j)(XX, null, HC, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularIor" in XX,
              get: XX => XX.specularIor,
              set: (XX, RX) => {
                XX.specularIor = RX
              }
            },
            metadata: RX
          }, en, bn), (0, ZX.j)(XX, null, sC, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionWeight" in XX,
              get: XX => XX.transmissionWeight,
              set: (XX, RX) => {
                XX.transmissionWeight = RX
              }
            },
            metadata: RX
          }, Qn, Tn), (0, ZX.j)(XX, null, OC, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionWeightTexture" in XX,
              get: XX => XX.transmissionWeightTexture,
              set: (XX, RX) => {
                XX.transmissionWeightTexture = RX
              }
            },
            metadata: RX
          }, un, jn), (0, ZX.j)(XX, null, gC, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionColor" in XX,
              get: XX => XX.transmissionColor,
              set: (XX, RX) => {
                XX.transmissionColor = RX
              }
            },
            metadata: RX
          }, Sn, zn), (0, ZX.j)(XX, null, EC, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionColorTexture" in XX,
              get: XX => XX.transmissionColorTexture,
              set: (XX, RX) => {
                XX.transmissionColorTexture = RX
              }
            },
            metadata: RX
          }, Wn, Zn), (0, ZX.j)(XX, null, tC, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionDepth" in XX,
              get: XX => XX.transmissionDepth,
              set: (XX, RX) => {
                XX.transmissionDepth = RX
              }
            },
            metadata: RX
          }, Jn, pn), (0, ZX.j)(XX, null, rC, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionDepthTexture" in XX,
              get: XX => XX.transmissionDepthTexture,
              set: (XX, RX) => {
                XX.transmissionDepthTexture = RX
              }
            },
            metadata: RX
          }, Bn, Vn), (0, ZX.j)(XX, null, Xf, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionScatter" in XX,
              get: XX => XX.transmissionScatter,
              set: (XX, RX) => {
                XX.transmissionScatter = RX
              }
            },
            metadata: RX
          }, Mn, Un), (0, ZX.j)(XX, null, Rf, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionScatterTexture" in XX,
              get: XX => XX.transmissionScatterTexture,
              set: (XX, RX) => {
                XX.transmissionScatterTexture = RX
              }
            },
            metadata: RX
          }, Fn, xn), (0, ZX.j)(XX, null, Cf, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionScatterAnisotropy" in XX,
              get: XX => XX.transmissionScatterAnisotropy,
              set: (XX, RX) => {
                XX.transmissionScatterAnisotropy = RX
              }
            },
            metadata: RX
          }, yn, kn), (0, ZX.j)(XX, null, ff, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionDispersionScale" in XX,
              get: XX => XX.transmissionDispersionScale,
              set: (XX, RX) => {
                XX.transmissionDispersionScale = RX
              }
            },
            metadata: RX
          }, mn, vn), (0, ZX.j)(XX, null, af, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionDispersionScaleTexture" in XX,
              get: XX => XX.transmissionDispersionScaleTexture,
              set: (XX, RX) => {
                XX.transmissionDispersionScaleTexture = RX
              }
            },
            metadata: RX
          }, Kn, qn), (0, ZX.j)(XX, null, nf, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: XX => "transmissionDispersionAbbeNumber" in XX,
              get: XX => XX.transmissionDispersionAbbeNumber,
              set: (XX, RX) => {
                XX.transmissionDispersionAbbeNumber = RX
              }
            },
            metadata: RX
          }, Yn, Dn), (0, ZX.j)(XX, null, Af, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceWeight" in XX,
              get: XX => XX.subsurfaceWeight,
              set: (XX, RX) => {
                XX.subsurfaceWeight = RX
              }
            },
            metadata: RX
          }, In, wn), (0, ZX.j)(XX, null, of, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceWeightTexture" in XX,
              get: XX => XX.subsurfaceWeightTexture,
              set: (XX, RX) => {
                XX.subsurfaceWeightTexture = RX
              }
            },
            metadata: RX
          }, Hn, sn), (0, ZX.j)(XX, null, Lf, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceColor" in XX,
              get: XX => XX.subsurfaceColor,
              set: (XX, RX) => {
                XX.subsurfaceColor = RX
              }
            },
            metadata: RX
          }, On, gn), (0, ZX.j)(XX, null, df, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceColorTexture" in XX,
              get: XX => XX.subsurfaceColorTexture,
              set: (XX, RX) => {
                XX.subsurfaceColorTexture = RX
              }
            },
            metadata: RX
          }, En, tn), (0, ZX.j)(XX, null, hf, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceRadius" in XX,
              get: XX => XX.subsurfaceRadius,
              set: (XX, RX) => {
                XX.subsurfaceRadius = RX
              }
            },
            metadata: RX
          }, rn, XA), (0, ZX.j)(XX, null, Pf, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceRadiusScale" in XX,
              get: XX => XX.subsurfaceRadiusScale,
              set: (XX, RX) => {
                XX.subsurfaceRadiusScale = RX
              }
            },
            metadata: RX
          }, RA, CA), (0, ZX.j)(XX, null, Gf, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceRadiusScaleTexture" in XX,
              get: XX => XX.subsurfaceRadiusScaleTexture,
              set: (XX, RX) => {
                XX.subsurfaceRadiusScaleTexture = RX
              }
            },
            metadata: RX
          }, fA, aA), (0, ZX.j)(XX, null, Nf, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: XX => "subsurfaceScatterAnisotropy" in XX,
              get: XX => XX.subsurfaceScatterAnisotropy,
              set: (XX, RX) => {
                XX.subsurfaceScatterAnisotropy = RX
              }
            },
            metadata: RX
          }, nA, AA), (0, ZX.j)(XX, null, ef, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatWeight" in XX,
              get: XX => XX.coatWeight,
              set: (XX, RX) => {
                XX.coatWeight = RX
              }
            },
            metadata: RX
          }, oA, iA), (0, ZX.j)(XX, null, bf, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatWeightTexture" in XX,
              get: XX => XX.coatWeightTexture,
              set: (XX, RX) => {
                XX.coatWeightTexture = RX
              }
            },
            metadata: RX
          }, LA, cA), (0, ZX.j)(XX, null, Qf, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatColor" in XX,
              get: XX => XX.coatColor,
              set: (XX, RX) => {
                XX.coatColor = RX
              }
            },
            metadata: RX
          }, dA, hA), (0, ZX.j)(XX, null, Tf, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatColorTexture" in XX,
              get: XX => XX.coatColorTexture,
              set: (XX, RX) => {
                XX.coatColorTexture = RX
              }
            },
            metadata: RX
          }, PA, GA), (0, ZX.j)(XX, null, uf, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatRoughness" in XX,
              get: XX => XX.coatRoughness,
              set: (XX, RX) => {
                XX.coatRoughness = RX
              }
            },
            metadata: RX
          }, NA, eA), (0, ZX.j)(XX, null, jf, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatRoughnessTexture" in XX,
              get: XX => XX.coatRoughnessTexture,
              set: (XX, RX) => {
                XX.coatRoughnessTexture = RX
              }
            },
            metadata: RX
          }, bA, QA), (0, ZX.j)(XX, null, Sf, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatRoughnessAnisotropy" in XX,
              get: XX => XX.coatRoughnessAnisotropy,
              set: (XX, RX) => {
                XX.coatRoughnessAnisotropy = RX
              }
            },
            metadata: RX
          }, TA, uA), (0, ZX.j)(XX, null, zf, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatRoughnessAnisotropyTexture" in XX,
              get: XX => XX.coatRoughnessAnisotropyTexture,
              set: (XX, RX) => {
                XX.coatRoughnessAnisotropyTexture = RX
              }
            },
            metadata: RX
          }, jA, SA), (0, ZX.j)(XX, null, Wf, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatIor" in XX,
              get: XX => XX.coatIor,
              set: (XX, RX) => {
                XX.coatIor = RX
              }
            },
            metadata: RX
          }, zA, WA), (0, ZX.j)(XX, null, Zf, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatDarkening" in XX,
              get: XX => XX.coatDarkening,
              set: (XX, RX) => {
                XX.coatDarkening = RX
              }
            },
            metadata: RX
          }, ZA, JA), (0, ZX.j)(XX, null, Jf, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "coatDarkeningTexture" in XX,
              get: XX => XX.coatDarkeningTexture,
              set: (XX, RX) => {
                XX.coatDarkeningTexture = RX
              }
            },
            metadata: RX
          }, pA, BA), (0, ZX.j)(XX, null, pf, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzWeight" in XX,
              get: XX => XX.fuzzWeight,
              set: (XX, RX) => {
                XX.fuzzWeight = RX
              }
            },
            metadata: RX
          }, VA, MA), (0, ZX.j)(XX, null, Bf, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzWeightTexture" in XX,
              get: XX => XX.fuzzWeightTexture,
              set: (XX, RX) => {
                XX.fuzzWeightTexture = RX
              }
            },
            metadata: RX
          }, UA, FA), (0, ZX.j)(XX, null, Vf, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzColor" in XX,
              get: XX => XX.fuzzColor,
              set: (XX, RX) => {
                XX.fuzzColor = RX
              }
            },
            metadata: RX
          }, xA, yA), (0, ZX.j)(XX, null, Mf, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzColorTexture" in XX,
              get: XX => XX.fuzzColorTexture,
              set: (XX, RX) => {
                XX.fuzzColorTexture = RX
              }
            },
            metadata: RX
          }, kA, mA), (0, ZX.j)(XX, null, Uf, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzRoughness" in XX,
              get: XX => XX.fuzzRoughness,
              set: (XX, RX) => {
                XX.fuzzRoughness = RX
              }
            },
            metadata: RX
          }, vA, KA), (0, ZX.j)(XX, null, Ff, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "fuzzRoughnessTexture" in XX,
              get: XX => XX.fuzzRoughnessTexture,
              set: (XX, RX) => {
                XX.fuzzRoughnessTexture = RX
              }
            },
            metadata: RX
          }, qA, lA), (0, ZX.j)(XX, null, xf, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryThinWalled" in XX,
              get: XX => XX.geometryThinWalled,
              set: (XX, RX) => {
                XX.geometryThinWalled = RX
              }
            },
            metadata: RX
          }, YA, DA), (0, ZX.j)(XX, null, yf, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryNormalTexture" in XX,
              get: XX => XX.geometryNormalTexture,
              set: (XX, RX) => {
                XX.geometryNormalTexture = RX
              }
            },
            metadata: RX
          }, IA, wA), (0, ZX.j)(XX, null, kf, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryTangent" in XX,
              get: XX => XX.geometryTangent,
              set: (XX, RX) => {
                XX.geometryTangent = RX
              }
            },
            metadata: RX
          }, HA, sA), (0, ZX.j)(XX, null, mf, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryTangentTexture" in XX,
              get: XX => XX.geometryTangentTexture,
              set: (XX, RX) => {
                XX.geometryTangentTexture = RX
              }
            },
            metadata: RX
          }, OA, gA), (0, ZX.j)(XX, null, vf, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryCoatNormalTexture" in XX,
              get: XX => XX.geometryCoatNormalTexture,
              set: (XX, RX) => {
                XX.geometryCoatNormalTexture = RX
              }
            },
            metadata: RX
          }, EA, tA), (0, ZX.j)(XX, null, Kf, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryCoatTangent" in XX,
              get: XX => XX.geometryCoatTangent,
              set: (XX, RX) => {
                XX.geometryCoatTangent = RX
              }
            },
            metadata: RX
          }, rA, Xo), (0, ZX.j)(XX, null, qf, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryCoatTangentTexture" in XX,
              get: XX => XX.geometryCoatTangentTexture,
              set: (XX, RX) => {
                XX.geometryCoatTangentTexture = RX
              }
            },
            metadata: RX
          }, Ro, Co), (0, ZX.j)(XX, null, lf, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryOpacity" in XX,
              get: XX => XX.geometryOpacity,
              set: (XX, RX) => {
                XX.geometryOpacity = RX
              }
            },
            metadata: RX
          }, fo, ao), (0, ZX.j)(XX, null, Yf, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryOpacityTexture" in XX,
              get: XX => XX.geometryOpacityTexture,
              set: (XX, RX) => {
                XX.geometryOpacityTexture = RX
              }
            },
            metadata: RX
          }, no, Ao), (0, ZX.j)(XX, null, Df, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryThickness" in XX,
              get: XX => XX.geometryThickness,
              set: (XX, RX) => {
                XX.geometryThickness = RX
              }
            },
            metadata: RX
          }, oo, io), (0, ZX.j)(XX, null, If, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "geometryThicknessTexture" in XX,
              get: XX => XX.geometryThicknessTexture,
              set: (XX, RX) => {
                XX.geometryThicknessTexture = RX
              }
            },
            metadata: RX
          }, Lo, co), (0, ZX.j)(XX, null, wf, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissionLuminance" in XX,
              get: XX => XX.emissionLuminance,
              set: (XX, RX) => {
                XX.emissionLuminance = RX
              }
            },
            metadata: RX
          }, ho, Po), (0, ZX.j)(XX, null, Hf, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissionColor" in XX,
              get: XX => XX.emissionColor,
              set: (XX, RX) => {
                XX.emissionColor = RX
              }
            },
            metadata: RX
          }, Go, No), (0, ZX.j)(XX, null, sf, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissionColorTexture" in XX,
              get: XX => XX.emissionColorTexture,
              set: (XX, RX) => {
                XX.emissionColorTexture = RX
              }
            },
            metadata: RX
          }, eo, bo), (0, ZX.j)(XX, null, Of, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmWeight" in XX,
              get: XX => XX.thinFilmWeight,
              set: (XX, RX) => {
                XX.thinFilmWeight = RX
              }
            },
            metadata: RX
          }, Qo, To), (0, ZX.j)(XX, null, gf, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmWeightTexture" in XX,
              get: XX => XX.thinFilmWeightTexture,
              set: (XX, RX) => {
                XX.thinFilmWeightTexture = RX
              }
            },
            metadata: RX
          }, uo, jo), (0, ZX.j)(XX, null, Ef, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmThickness" in XX,
              get: XX => XX.thinFilmThickness,
              set: (XX, RX) => {
                XX.thinFilmThickness = RX
              }
            },
            metadata: RX
          }, So, zo), (0, ZX.j)(XX, null, tf, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmThicknessMin" in XX,
              get: XX => XX.thinFilmThicknessMin,
              set: (XX, RX) => {
                XX.thinFilmThicknessMin = RX
              }
            },
            metadata: RX
          }, Wo, Zo), (0, ZX.j)(XX, null, rf, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmThicknessTexture" in XX,
              get: XX => XX.thinFilmThicknessTexture,
              set: (XX, RX) => {
                XX.thinFilmThicknessTexture = RX
              }
            },
            metadata: RX
          }, Jo, po), (0, ZX.j)(XX, null, Xa, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: XX => "thinFilmIor" in XX,
              get: XX => XX.thinFilmIor,
              set: (XX, RX) => {
                XX.thinFilmIor = RX
              }
            },
            metadata: RX
          }, Bo, Vo), (0, ZX.j)(XX, null, Ra, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "ambientOcclusionTexture" in XX,
              get: XX => XX.ambientOcclusionTexture,
              set: (XX, RX) => {
                XX.ambientOcclusionTexture = RX
              }
            },
            metadata: RX
          }, Mo, Uo), (0, ZX.j)(XX, null, Ca, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: XX => "directIntensity" in XX,
              get: XX => XX.directIntensity,
              set: (XX, RX) => {
                XX.directIntensity = RX
              }
            },
            metadata: RX
          }, Fo, xo), (0, ZX.j)(XX, null, fa, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: XX => "environmentIntensity" in XX,
              get: XX => XX.environmentIntensity,
              set: (XX, RX) => {
                XX.environmentIntensity = RX
              }
            },
            metadata: RX
          }, yo, ko), (0, ZX.j)(XX, null, aa, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "useSpecularWeightFromTextureAlpha" in XX,
              get: XX => XX.useSpecularWeightFromTextureAlpha,
              set: (XX, RX) => {
                XX.useSpecularWeightFromTextureAlpha = RX
              }
            },
            metadata: RX
          }, mo, vo), (0, ZX.j)(XX, null, na, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: XX => "forceAlphaTest" in XX,
              get: XX => XX.forceAlphaTest,
              set: (XX, RX) => {
                XX.forceAlphaTest = RX
              }
            },
            metadata: RX
          }, Ko, qo), (0, ZX.j)(XX, null, Aa, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: XX => "alphaCutOff" in XX,
              get: XX => XX.alphaCutOff,
              set: (XX, RX) => {
                XX.alphaCutOff = RX
              }
            },
            metadata: RX
          }, Yo, Do), (0, ZX.j)(XX, null, oa, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: XX => "useAmbientOcclusionFromMetallicTextureRed" in XX,
              get: XX => XX.useAmbientOcclusionFromMetallicTextureRed,
              set: (XX, RX) => {
                XX.useAmbientOcclusionFromMetallicTextureRed = RX
              }
            },
            metadata: RX
          }, Io, wo), (0, ZX.j)(XX, null, ia, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "useAmbientInGrayScale" in XX,
              get: XX => XX.useAmbientInGrayScale,
              set: (XX, RX) => {
                XX.useAmbientInGrayScale = RX
              }
            },
            metadata: RX
          }, Ho, so), (0, ZX.j)(XX, null, La, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: XX => "usePhysicalLightFalloff" in XX,
              get: XX => XX.usePhysicalLightFalloff
            },
            metadata: RX
          }, null, xa), (0, ZX.j)(XX, null, ca, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: XX => "useGLTFLightFalloff" in XX,
              get: XX => XX.useGLTFLightFalloff
            },
            metadata: RX
          }, null, xa), (0, ZX.j)(XX, null, da, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "useObjectSpaceNormalMap" in XX,
              get: XX => XX.useObjectSpaceNormalMap,
              set: (XX, RX) => {
                XX.useObjectSpaceNormalMap = RX
              }
            },
            metadata: RX
          }, Oo, go), (0, ZX.j)(XX, null, ha, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: XX => "useParallax" in XX,
              get: XX => XX.useParallax,
              set: (XX, RX) => {
                XX.useParallax = RX
              }
            },
            metadata: RX
          }, Eo, to), (0, ZX.j)(XX, null, Pa, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: XX => "useParallaxOcclusion" in XX,
              get: XX => XX.useParallaxOcclusion,
              set: (XX, RX) => {
                XX.useParallaxOcclusion = RX
              }
            },
            metadata: RX
          }, ro, Xi), (0, ZX.j)(XX, null, Ga, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: XX => "parallaxScaleBias" in XX,
              get: XX => XX.parallaxScaleBias,
              set: (XX, RX) => {
                XX.parallaxScaleBias = RX
              }
            },
            metadata: RX
          }, Ri, Ci), (0, ZX.j)(XX, null, Na, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "disableLighting" in XX,
              get: XX => XX.disableLighting,
              set: (XX, RX) => {
                XX.disableLighting = RX
              }
            },
            metadata: RX
          }, fi, ai), (0, ZX.j)(XX, null, ea, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: XX => "forceIrradianceInFragment" in XX,
              get: XX => XX.forceIrradianceInFragment,
              set: (XX, RX) => {
                XX.forceIrradianceInFragment = RX
              }
            },
            metadata: RX
          }, ni, Ai), (0, ZX.j)(XX, null, ba, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: XX => "maxSimultaneousLights" in XX,
              get: XX => XX.maxSimultaneousLights,
              set: (XX, RX) => {
                XX.maxSimultaneousLights = RX
              }
            },
            metadata: RX
          }, oi, ii), (0, ZX.j)(XX, null, Qa, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: XX => "invertNormalMapX" in XX,
              get: XX => XX.invertNormalMapX,
              set: (XX, RX) => {
                XX.invertNormalMapX = RX
              }
            },
            metadata: RX
          }, Li, ci), (0, ZX.j)(XX, null, Ta, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: XX => "invertNormalMapY" in XX,
              get: XX => XX.invertNormalMapY,
              set: (XX, RX) => {
                XX.invertNormalMapY = RX
              }
            },
            metadata: RX
          }, di, Pi), (0, ZX.j)(XX, null, ua, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "twoSidedLighting" in XX,
              get: XX => XX.twoSidedLighting,
              set: (XX, RX) => {
                XX.twoSidedLighting = RX
              }
            },
            metadata: RX
          }, Gi, Ni), (0, ZX.j)(XX, null, ja, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: XX => "useAlphaFresnel" in XX,
              get: XX => XX.useAlphaFresnel,
              set: (XX, RX) => {
                XX.useAlphaFresnel = RX
              }
            },
            metadata: RX
          }, ei, bi), (0, ZX.j)(XX, null, Sa, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: XX => "useLinearAlphaFresnel" in XX,
              get: XX => XX.useLinearAlphaFresnel,
              set: (XX, RX) => {
                XX.useLinearAlphaFresnel = RX
              }
            },
            metadata: RX
          }, Qi, Ti), (0, ZX.j)(XX, null, za, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "environmentBRDFTexture" in XX,
              get: XX => XX.environmentBRDFTexture,
              set: (XX, RX) => {
                XX.environmentBRDFTexture = RX
              }
            },
            metadata: RX
          }, ui, ji), (0, ZX.j)(XX, null, Wa, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: XX => "forceNormalForward" in XX,
              get: XX => XX.forceNormalForward,
              set: (XX, RX) => {
                XX.forceNormalForward = RX
              }
            },
            metadata: RX
          }, Si, zi), (0, ZX.j)(XX, null, Za, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: XX => "enableSpecularAntiAliasing" in XX,
              get: XX => XX.enableSpecularAntiAliasing,
              set: (XX, RX) => {
                XX.enableSpecularAntiAliasing = RX
              }
            },
            metadata: RX
          }, Wi, Zi), (0, ZX.j)(XX, null, Ja, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: XX => "useHorizonOcclusion" in XX,
              get: XX => XX.useHorizonOcclusion,
              set: (XX, RX) => {
                XX.useHorizonOcclusion = RX
              }
            },
            metadata: RX
          }, Ji, Bi), (0, ZX.j)(XX, null, pa, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: XX => "useRadianceOcclusion" in XX,
              get: XX => XX.useRadianceOcclusion,
              set: (XX, RX) => {
                XX.useRadianceOcclusion = RX
              }
            },
            metadata: RX
          }, Vi, Mi), (0, ZX.j)(XX, null, Ba, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: XX => "unlit" in XX,
              get: XX => XX.unlit,
              set: (XX, RX) => {
                XX.unlit = RX
              }
            },
            metadata: RX
          }, Ui, Fi), (0, ZX.j)(XX, null, Va, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "applyDecalMapAfterDetailMap" in XX,
              get: XX => XX.applyDecalMapAfterDetailMap,
              set: (XX, RX) => {
                XX.applyDecalMapAfterDetailMap = RX
              }
            },
            metadata: RX
          }, xi, yi), (0, ZX.j)(XX, null, Ma, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "debugMode" in XX,
              get: XX => XX.debugMode,
              set: (XX, RX) => {
                XX.debugMode = RX
              }
            },
            metadata: RX
          }, ki, mi), (0, ZX.j)(XX, null, Ua, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "transparencyMode" in XX,
              get: XX => XX.transparencyMode
            },
            metadata: RX
          }, null, xa), RX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RX
          })
        })(), XX.SSS_QUALITY_LOW = 0, XX.SSS_QUALITY_MEDIUM = 1, XX.SSS_QUALITY_HIGH = 2, XX._noiseTextures = {}, XX.ForceGLSL = !1, XX._ShaderLoader = new hR.b((() => [Promise.all([CX.e(636), CX.e(699)]).then((() => CX(65240))), Promise.all([CX.e(641), CX.e(637), CX.e(698), CX.e(703)]).then((() => CX(65252)))]), (() => [Promise.all([CX.e(655), CX.e(657), CX.e(702)]).then((() => CX(65291))), Promise.all([CX.e(655), CX.e(658), CX.e(701), CX.e(704)]).then((() => CX(65304)))])), XX
      })(),
      rR = !1;
    rR || (rR = !0, (0, sX.f)(), (0, lR.f)("BABYLON.OpenPBRMaterial", tR));
    var XC = CX(38580);
    class RC {
      constructor(XX) {
        this.name = xR.b.NAME_PROCEDURALTEXTURE, this.fe = XX
      }
      register() {
        this.fe._beforeClearStage.registerStep(xR.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.fe.proceduralTexturesEnabled) {
          WR.h.StartPerformanceCounter("Procedural textures", this.fe.proceduralTextures.length > 0);
          for (let XX = 0; XX < this.fe.proceduralTextures.length; XX++) {
            const RX = this.fe.proceduralTextures[XX];
            RX._shouldRender() && RX.render()
          }
          WR.h.EndPerformanceCounter("Procedural textures", this.fe.proceduralTextures.length > 0)
        }
      }
    }
    var CC = CX(42292);
    let fC = (() => {
      var XX;
      let RX, fX, aX, AX, oX, iX = VX.e,
        LX = [],
        cX = [],
        dX = [],
        hX = [],
        PX = [],
        GX = [],
        eX = [],
        bX = [],
        QX = [];
      return XX = class extends iX {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(XX, RX, CX, fX) {
          let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, fX, !nX), this.isEnabled = ((0, ZX.k)(this, LX), (0, ZX.k)(this, cX, !0)), this.autoClear = ((0, ZX.k)(this, dX), (0, ZX.k)(this, hX, !0)), this.onGenerated = (0, ZX.k)(this, PX), this.onGeneratedObservable = new XC.d, this.onBeforeGenerationObservable = new XC.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, ZX.k)(this, GX, void 0), this._drawWrapper = (0, ZX.k)(this, eX), this._textures = {}, this._size = (0, ZX.k)(this, bX, void 0), this._textureType = (0, ZX.k)(this, QX), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === aX || aX instanceof VX.e ? (this._options = {}, this._fallbackTexture = aX) : (this._options = aX, this._fallbackTexture = aX.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let iX = (fX = this.Bx() || NX.b.LastCreatedScene)._getComponent(xR.b.NAME_PROCEDURALTEXTURE);
          iX || (iX = new RC(fX), fX.ifX(iX)), this._options.skipSceneRegistration || fX.proceduralTextures.push(this), this._fullEngine = fX.gG(), this.name = XX, this.isRenderTarget = !0, this._size = RX, this._textureType = oX, this._generateMipMaps = nX, this._drawWrapper = new CC.c(this._fullEngine), this.setFragment(CX);
          const TX = this._createRtWrapper(AX, RX, nX, oX);
          this._texture = TX.texture;
          const uX = [];
          uX.push(1, 1), uX.push(-1, 1), uX.push(-1, -1), uX.push(1, -1), this._vertexBuffers[KX.i.PositionKind] = new KX.i(this._fullEngine, uX, KX.i.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(XX, RX, CX, fX) {
          return XX ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(RX, {
            generateMipMaps: CX,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: fX,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(RX, {
            generateMipMaps: CX,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: fX,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(XX) {
          this._drawWrapper.effect = XX
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((XX => {
            this._contentData = this.readPixels(0, 0, XX), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const XX = this._fullEngine,
            RX = [];
          RX.push(0), RX.push(1), RX.push(2), RX.push(0), RX.push(2), RX.push(3), this._indexBuffer = XX.createIndexBuffer(RX)
        }
        _rebuild() {
          const XX = this._vertexBuffers[KX.i.PositionKind];
          XX && XX._rebuild(), this._createIndexBuffer(), this.refreshRate === ZR.c.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ZR.c.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(XX) {
          if (this.isReady()) return void XX(this);
          const RX = this.getEffect();
          RX && RX.executeWhenCompiled((() => {
            XX(this)
          }))
        }
        isReady() {
          const XX = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const RX = this._getDefines();
          if (this._drawWrapper.effect && RX === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const fX = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== RX && (this._cachedDefines = RX, this._drawWrapper.effect = XX.createEffect(fX, [KX.i.PositionKind], this._uniforms, this._samplers, RX, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([CX.e(707).then((() => CX(65389))), this._options.extraInitializationsAsync()]) : await Promise.all([CX.e(708).then((() => CX(65395))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await CX.e(707).then((() => CX(65389))) : await CX.e(708).then((() => CX(65395)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(XX) {
          this._fragment = XX
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(XX) {
          this._refreshRate = XX, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(XX, RX) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const CX = this._texture.isCube;
          this._rtWrapper.dispose();
          const fX = this._createRtWrapper(CX, XX, RX, this._textureType);
          this._texture = fX.texture, this._size = XX, this._generateMipMaps = RX
        }
        _checkUniform(XX) {
          -1 === this._uniforms.indexOf(XX) && this._uniforms.push(XX)
        }
        setTexture(XX, RX) {
          return -1 === this._samplers.indexOf(XX) && this._samplers.push(XX), this._textures[XX] = RX, this
        }
        setFloat(XX, RX) {
          return this._checkUniform(XX), this._floats[XX] = RX, this
        }
        setInt(XX, RX) {
          return this._checkUniform(XX), this._ints[XX] = RX, this
        }
        setFloats(XX, RX) {
          return this._checkUniform(XX), this._floatsArrays[XX] = RX, this
        }
        setColor3(XX, RX) {
          return this._checkUniform(XX), this._colors3[XX] = RX, this
        }
        setColor4(XX, RX) {
          return this._checkUniform(XX), this._colors4[XX] = RX, this
        }
        setVector2(XX, RX) {
          return this._checkUniform(XX), this._vectors2[XX] = RX, this
        }
        setVector3(XX, RX) {
          return this._checkUniform(XX), this._vectors3[XX] = RX, this
        }
        setVector4(XX, RX) {
          return this._checkUniform(XX), this._vectors4[XX] = RX, this
        }
        setMatrix(XX, RX) {
          return this._checkUniform(XX), this._matrices[XX] = RX, this
        }
        render(XX) {
          const RX = this.Bx();
          if (!RX) return;
          const CX = this._fullEngine;
          if (CX.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), CX.setState(!1), !this.nodeMaterialSource) {
            for (const XX in this._textures) this._drawWrapper.effect.setTexture(XX, this._textures[XX]);
            for (const XX in this._ints) this._drawWrapper.effect.setInt(XX, this._ints[XX]);
            for (const XX in this._floats) this._drawWrapper.effect.setFloat(XX, this._floats[XX]);
            for (const XX in this._floatsArrays) this._drawWrapper.effect.setArray(XX, this._floatsArrays[XX]);
            for (const XX in this._colors3) this._drawWrapper.effect.setColor3(XX, this._colors3[XX]);
            for (const XX in this._colors4) {
              const RX = this._colors4[XX];
              this._drawWrapper.effect.setFloat4(XX, RX.r, RX.g, RX.b, RX.a)
            }
            for (const XX in this._vectors2) this._drawWrapper.effect.setVector2(XX, this._vectors2[XX]);
            for (const XX in this._vectors3) this._drawWrapper.effect.setVector3(XX, this._vectors3[XX]);
            for (const XX in this._vectors4) this._drawWrapper.effect.setVector4(XX, this._vectors4[XX]);
            for (const XX in this._matrices) this._drawWrapper.effect.setMatrix(XX, this._matrices[XX])
          }
          if (!this._texture || !this._rtWrapper) return;
          CX._enableGPUDebugMarkers && CX._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const fX = CX.currentViewport;
          if (this.isCube)
            for (let aX = 0; aX < 6; aX++) CX.bindFramebuffer(this._rtWrapper, aX, void 0, void 0, !0), CX.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", aX), this.autoClear && CX.clear(RX.clearColor, !0, !1, !1), CX.drawElementsType(nX.e.TriangleFillMode, 0, 6), CX.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let XX = 1;
            this._rtWrapper.is3D ? XX = this._rtWrapper.depth : this._rtWrapper.is2DArray && (XX = this._rtWrapper.layers);
            for (let fX = 0; fX < XX; fX++) {
              if (CX.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, fX), CX.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== XX ? fX / (XX - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", fX);
                for (const XX in this._textures) this._drawWrapper.effect.setTexture(XX, this._textures[XX])
              }
              this.autoClear && CX.clear(RX.clearColor, !0, !1, !1), CX.drawElementsType(nX.e.TriangleFillMode, 0, 6), CX.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          fX && CX.setViewport(fX), this.isCube && CX.generateMipMapsForCubemap(this._texture, !0), CX._enableGPUDebugMarkers && CX._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const RX = this.getSize(),
            CX = new XX(this.name, RX.width, this._fragment, this.Bx(), this._fallbackTexture, this._generateMipMaps);
          return CX.hasAlpha = this.hasAlpha, CX.level = this.level, CX.coordinatesMode = this.coordinatesMode, CX
        }
        dispose() {
          const XX = this.Bx();
          if (!XX) return;
          const RX = XX.proceduralTextures.indexOf(this);
          RX >= 0 && XX.proceduralTextures.splice(RX, 1);
          const CX = this._vertexBuffers[KX.i.PositionKind];
          CX && (CX.dispose(), this._vertexBuffers[KX.i.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const CX = "function" === typeof Symbol && Symbol.metadata ? Object.create(iX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, JX.H)()], fX = [(0, JX.H)()], aX = [(0, JX.H)()], AX = [(0, JX.H)()], oX = [(0, JX.H)()], (0, ZX.j)(XX, null, oX, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: XX => "refreshRate" in XX,
            get: XX => XX.refreshRate
          },
          metadata: CX
        }, null, LX), (0, ZX.j)(null, null, RX, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: CX
        }, cX, dX), (0, ZX.j)(null, null, fX, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: XX => "autoClear" in XX,
            get: XX => XX.autoClear,
            set: (XX, RX) => {
              XX.autoClear = RX
            }
          },
          metadata: CX
        }, hX, PX), (0, ZX.j)(null, null, aX, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: XX => "_generateMipMaps" in XX,
            get: XX => XX._generateMipMaps,
            set: (XX, RX) => {
              XX._generateMipMaps = RX
            }
          },
          metadata: CX
        }, GX, eX), (0, ZX.j)(null, null, AX, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: XX => "_size" in XX,
            get: XX => XX._size,
            set: (XX, RX) => {
              XX._size = RX
            }
          },
          metadata: CX
        }, bX, QX), CX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: CX
        })
      })(), XX
    })();

    function aC(XX) {
      return "texture" in XX
    }

    function nC(XX) {
      return "value" in XX
    }
    async function AC(XX, RX, fX) {
      const aX = [RX.red, RX.green, RX.blue, RX.alpha],
        nX = [],
        AX = [];
      for (let CX = 0; CX < 4; CX++) {
        const XX = aX[CX];
        if (XX)
          if (aC(XX)) {
            if (XX.sourceChannel < 0 || XX.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let RX = nX.indexOf(XX.texture); - 1 === RX && (RX = nX.length, nX.push(XX.texture)), AX[CX] = RX
          } else {
            if (!nC(XX)) throw new Error("Invalid channel input configuration");
            if (XX.value < 0 || XX.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            AX[CX] = -1
          }
        else AX[CX] = -1
      }
      let oX = RX.outputSize;
      if (!oX && nX.length > 0) {
        let XX = 0;
        for (const RX of nX) {
          const CX = RX.getSize(),
            fX = Math.max(CX.width, CX.height);
          fX > XX && (XX = fX, oX = CX.width === CX.height ? XX : CX)
        }
      }
      oX = oX || 512;
      const iX = [],
        LX = new Set;
      for (let CX = 0; CX < 4; CX++) {
        const XX = aX[CX],
          RX = ["RED", "GREEN", "BLUE", "ALPHA"][CX];
        if (XX && aC(XX)) {
          iX.push(`${RX}_FROM_TEXTURE`);
          const XX = AX[CX];
          LX.add(XX)
        }
      }
      LX.forEach((XX => {
        iX.push(`USE_TEXTURE${XX}`)
      }));
      const cX = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: fX.gG().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            fX.gG().isWebGPU ? await Promise.all([CX.e(705).then((() => CX(65374)))]) : await Promise.all([CX.e(706).then((() => CX(65382)))])
          },
          skipSceneRegistration: !0
        },
        dX = new fC(XX, oX, "textureMerger", fX, cX);
      dX.refreshRate = -1, dX.defines = iX.length > 0 ? "#define " + iX.join("\n#define ") + "\n" : "";
      for (let CX = 0; CX < nX.length; CX++) hX = nX[CX], (PX = dX).uOffset = hX.uOffset, PX.vOffset = hX.vOffset, PX.uScale = hX.uScale, PX.vScale = hX.vScale, PX.uAng = hX.uAng, PX.vAng = hX.vAng, PX.wAng = hX.wAng, PX.uRotationCenter = hX.uRotationCenter, PX.vRotationCenter = hX.vRotationCenter, dX.setTexture(`inputTexture${CX}`, nX[CX]);
      var hX, PX;
      for (let CX = 0; CX < 4; CX++) {
        const XX = aX[CX],
          RX = ["red", "green", "blue", "alpha"][CX];
        if (XX && aC(XX)) {
          const fX = AX[CX];
          dX.setInt(`${RX}TextureIndex`, fX), dX.setInt(`${RX}SourceChannel`, XX.sourceChannel)
        } else {
          let fX;
          fX = XX && nC(XX) ? XX.value : 3 === CX ? 1 : 0, dX.setFloat(`${RX}ConstantValue`, fX)
        }
      }
      return await new Promise(((XX, RX) => {
        dX.executeWhenReady((() => {
          try {
            dX.render(), XX(dX)
          } catch (CX) {
            RX(CX instanceof Error ? CX : new Error(String(CX)))
          }
        }))
      }))
    }

    function oC(XX, RX) {
      return {
        texture: XX,
        sourceChannel: RX
      }
    }

    function iC(XX) {
      return {
        value: XX
      }
    }

    function LC(XX, RX, CX, fX) {
      return {
        red: XX,
        green: RX,
        blue: CX,
        alpha: fX
      }
    }
    var cC = CX(41797),
      dC = CX(41907),
      hC = CX(38570),
      PC = CX(41953),
      GC = CX(41894);
    class NC {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class eC extends cC.b {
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
        return !!this._options?.enableMultiview || this.zN > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new NC;
        super(null), void 0 === XX.deterministicLockstep && (XX.deterministicLockstep = !1), void 0 !== XX.timeStep && (this._timeStep = XX.timeStep), void 0 === XX.lockstepMaxSteps && (XX.lockstepMaxSteps = 4), this._options = XX, hC.b.SetMatrixPrecision(!!XX.useHighPrecisionMatrix), this._caps = {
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
        }, XX.enableMultiview && (this._caps.multiview = {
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
        }, XX.renderingCanvas && (this._renderingCanvas = XX.renderingCanvas), pX.e.Log(`Babylon.js v${cC.b.Version} - Null engine`);
        const RX = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (RX.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (RX.Blob = function() {})
      }
      createVertexBuffer(XX) {
        const RX = new dC.b;
        return RX.references = 1, RX
      }
      createIndexBuffer(XX) {
        const RX = new dC.b;
        return RX.references = 1, RX
      }
      clear(XX, RX, CX) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(XX, RX, CX) {
        this._cachedViewport = XX
      }
      createUniformBuffer(XX) {
        const RX = new dC.b;
        return RX.references = 1, RX.dh = XX instanceof Array ? XX.length * Float32Array.BYTES_PER_ELEMENT : XX.byteLength, RX
      }
      createDynamicUniformBuffer(XX) {
        return this.createUniformBuffer(XX)
      }
      updateUniformBuffer(XX, RX, CX, fX) {}
      bindUniformBufferBase(XX, RX, CX) {}
      bindUniformBlock(XX, RX, CX) {}
      createShaderProgram(XX, RX, CX, fX, aX) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(XX, RX) {
        return []
      }
      getAttributes(XX, RX) {
        return []
      }
      bindSamplers(XX) {
        this._currentEffect = null
      }
      enableEffect(XX) {
        XX = null !== XX && (0, GC.d)(XX) ? XX.effect : XX, this._currentEffect = XX, XX && (XX.onBind && XX.onBind(XX), XX._onBindObservable && XX._onBindObservable.notifyObservers(XX))
      }
      setStateCullFaceType(XX, RX) {}
      setState(XX) {}
      setIntArray(XX, RX) {
        return !0
      }
      setIntArray2(XX, RX) {
        return !0
      }
      setIntArray3(XX, RX) {
        return !0
      }
      setIntArray4(XX, RX) {
        return !0
      }
      setFloatArray(XX, RX) {
        return !0
      }
      setFloatArray2(XX, RX) {
        return !0
      }
      setFloatArray3(XX, RX) {
        return !0
      }
      setFloatArray4(XX, RX) {
        return !0
      }
      setArray(XX, RX) {
        return !0
      }
      setArray2(XX, RX) {
        return !0
      }
      setArray3(XX, RX) {
        return !0
      }
      setArray4(XX, RX) {
        return !0
      }
      setMatrices(XX, RX) {
        return !0
      }
      setMatrix3x3(XX, RX) {
        return !0
      }
      setMatrix2x2(XX, RX) {
        return !0
      }
      setFloat(XX, RX) {
        return !0
      }
      setFloat2(XX, RX, CX) {
        return !0
      }
      setFloat3(XX, RX, CX, fX) {
        return !0
      }
      setBool(XX, RX) {
        return !0
      }
      setFloat4(XX, RX, CX, fX, aX) {
        return !0
      }
      setAlphaMode(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[CX] !== XX && (this.alphaState.setAlphaBlend(0 !== XX, 0), RX || this.setDepthWrite(0 === XX), this._alphaMode[CX] = XX)
      }
      bindBuffers(XX, RX, CX) {}
      wipeCaches(XX) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, XX && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(XX, RX, CX, fX) {}
      drawElementsType(XX, RX, CX, fX) {}
      drawArraysType(XX, RX, CX, fX) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(XX) {}
      createTexture(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          AX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          oX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const iX = new JR.b(this, 1),
          LX = String(XX);
        return iX.url = LX, iX.generateMipMaps = !RX, iX.samplingMode = aX, iX.invertY = CX, iX.baseWidth = this._options.textureSize, iX.baseHeight = this._options.textureSize, iX.width = this._options.textureSize, iX.height = this._options.textureSize, oX && (iX.format = oX), AX && (iX._buffer = AX), iX.isReady = !0, nX && setTimeout((() => {
          nX(iX)
        })), this._internalTexturesCache.push(iX), iX
      }
      _createHardwareRenderTargetWrapper(XX, RX, CX) {
        const fX = new PC.c(XX, RX, CX, this);
        return this._renderTargetWrapperCache.push(fX), fX
      }
      createRenderTargetTexture(XX, RX) {
        const CX = this._createHardwareRenderTargetWrapper(!1, !1, XX),
          fX = {};
        void 0 !== RX && "object" === typeof RX ? (fX.generateMipMaps = RX.generateMipMaps, fX.generateDepthBuffer = void 0 === RX.generateDepthBuffer || RX.generateDepthBuffer, fX.generateStencilBuffer = fX.generateDepthBuffer && RX.generateStencilBuffer, fX.type = void 0 === RX.type ? 0 : RX.type, fX.samplingMode = void 0 === RX.samplingMode ? 3 : RX.samplingMode) : (fX.generateMipMaps = RX, fX.generateDepthBuffer = !0, fX.generateStencilBuffer = !1, fX.type = 0, fX.samplingMode = 3);
        const aX = new JR.b(this, 5);
        CX.setTexture(aX);
        const nX = XX.width || XX,
          AX = XX.height || XX;
        return CX._generateDepthBuffer = fX.generateDepthBuffer, CX._generateStencilBuffer = !!fX.generateStencilBuffer, aX.baseWidth = nX, aX.baseHeight = AX, aX.width = nX, aX.height = AX, aX.isReady = !0, aX.samples = 1, aX.generateMipMaps = !!fX.generateMipMaps, aX.samplingMode = fX.samplingMode, aX.type = fX.type, this._internalTexturesCache.push(aX), CX
      }
      createMultiviewRenderTargetTexture(XX, RX) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const CX = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: XX,
            height: RX
          }),
          fX = new JR.b(this, 5, !0);
        return fX.baseWidth = XX, fX.baseHeight = RX, fX.width = XX, fX.height = RX, fX.isMultiview = !0, fX.isReady = !0, fX.format = 5, fX.samples = 1, CX.setTextures(fX), CX
      }
      bindMultiviewFramebuffer(XX) {
        this.bindFramebuffer(XX, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(XX, RX) {
        const CX = this._createHardwareRenderTargetWrapper(!1, !0, XX),
          fX = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...RX
          };
        fX.generateStencilBuffer = fX.generateDepthBuffer && fX.generateStencilBuffer, (1 !== fX.type || this._caps.textureFloatLinearFiltering) && (2 !== fX.type || this._caps.textureHalfFloatLinearFiltering) || (fX.samplingMode = 1), CX._generateDepthBuffer = fX.generateDepthBuffer, CX._generateStencilBuffer = !!fX.generateStencilBuffer;
        const aX = new JR.b(this, 5);
        return aX.baseWidth = XX, aX.baseHeight = XX, aX.width = XX, aX.height = XX, aX.isReady = !0, aX.isCube = !0, aX.samples = 1, aX.generateMipMaps = !!fX.generateMipMaps, aX.samplingMode = fX.samplingMode, aX.type = fX.type, this._internalTexturesCache.push(aX), CX
      }
      updateTextureSamplingMode(XX, RX) {
        RX.samplingMode = XX
      }
      createRawTexture(XX, RX, CX, fX, aX, nX, AX) {
        let oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          LX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const cX = new JR.b(this, 3);
        return cX.baseWidth = RX, cX.baseHeight = CX, cX.width = RX, cX.height = CX, cX.format = fX, cX.generateMipMaps = aX, cX.samplingMode = AX, cX.invertY = nX, cX._compression = oX, cX.type = iX, cX._useSRGBBuffer = LX, this._doNotHandleContextLost || (cX._bufferView = XX), cX
      }
      updateRawTexture(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        XX && (XX._bufferView = RX, XX.format = CX, XX.invertY = fX, XX._compression = aX, XX.type = nX, XX._useSRGBBuffer = AX)
      }
      bindFramebuffer(XX, RX, CX, fX, aX) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = XX, this._currentFramebuffer = null, this._cachedViewport && !aX && this.setViewport(this._cachedViewport, CX, fX)
      }
      unBindFramebuffer(XX) {
        let RX = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, RX && RX(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(XX) {
        const RX = new dC.b;
        return RX.references = 1, RX.dh = 1, RX
      }
      updateDynamicTexture(XX, RX, CX) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(XX) {}
      updateDynamicIndexBuffer(XX, RX) {}
      updateDynamicVertexBuffer(XX, RX, CX, fX) {}
      _bindTextureDirectly(XX, RX) {
        return this._boundTexturesCache[this._activeChannel] !== RX && (this._boundTexturesCache[this._activeChannel] = RX, !0)
      }
      _bindTexture(XX, RX) {
        XX < 0 || this._bindTextureDirectly(0, RX)
      }
      _deleteBuffer(XX) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(XX) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(XX, RX, CX, fX, aX) {}
      _uploadDataToTextureDirectly(XX, RX) {}
      _uploadArrayBufferViewToTexture(XX, RX) {}
      _uploadImageToTexture(XX, RX) {}
    }
    CX(42008), CX(42050), CX(42002);
    async function bC(XX) {
      const RX = XX.getInternalTexture();
      if (!RX || 1 !== RX.source) return null;
      if (RX.invertY) {
        const RX = XX.Bx()?.gG();
        if (!(RX instanceof eC)) return null
      }
      const CX = RX._buffer;
      let fX, nX = XX.mimeType;
      try {
        CX ? ArrayBuffer.isView(CX) ? fX = CX.buffer.slice(CX.byteOffset, CX.byteOffset + CX.byteLength) : CX instanceof ArrayBuffer ? fX = CX : CX instanceof Blob ? (fX = await CX.arrayBuffer(), nX = CX.type || nX) : "string" === typeof CX ? (fX = await aX.Tools.LoadFileAsync(CX), nX = (0, iX.e)(CX) || nX) : "undefined" !== typeof HTMLImageElement && CX instanceof HTMLImageElement && (fX = await aX.Tools.LoadFileAsync(CX.src), nX = (0, iX.e)(CX.src) || nX) : (fX = await aX.Tools.LoadFileAsync(RX.url), nX = (0, iX.e)(RX.url) || nX)
      } catch {
        return null
      }
      if (fX && !nX && RX.url) {
        const XX = RX.url.match(/^data:([^;,]+)/);
        nX = XX ? XX[1] : (0, iX.e)(RX.url)
      }
      return fX && nX ? {
        data: fX,
        mimeType: nX
      } : null
    }
    const QC = 1e-6,
      TC = new eX.Color3(.04, .04, .04),
      uC = 1024,
      jC = eX.Color3.White(),
      SC = eX.Color3.BlackReadOnly;

    function zC(XX) {
      switch (XX) {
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

    function WC(XX, RX, CX) {
      if (RX < TC.r) return 0;
      const fX = TC.r,
        aX = XX * CX / (1 - TC.r) + RX - 2 * TC.r,
        nX = aX * aX - 4 * fX * (TC.r - RX);
      return TX.Clamp((-aX + Math.sqrt(nX)) / (2 * fX), 0, 1)
    }

    function ZC(XX) {
      const RX = XX.diffuseColor.toLinearSpace(XX.Bx().gG().useExactSrgbConversions).scale(.5),
        CX = XX.alpha,
        fX = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vX.n(0, 1),
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vX.n(0, .1),
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vX.n(0, .1),
            aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vX.n(1300, .1);
          return function(XX, RX, CX, fX, aX) {
            return (1 - XX) * (1 - XX) * (1 - XX) * RX + 3 * (1 - XX) * (1 - XX) * XX * CX + 3 * (1 - XX) * XX * XX * fX + XX * XX * XX * aX
          }(Math.pow(XX / aX.x, .333333), RX.y, CX.y, fX.y, aX.y)
        }(TX.Clamp(XX.specularPower, 0, uC));
      return {
        baseColorFactor: [RX.r, RX.g, RX.b, CX],
        metallicFactor: 0,
        roughnessFactor: fX
      }
    }

    function JC(XX, RX) {
      RX.needAlphaBlending() ? XX.alphaMode = "BLEND" : RX.needAlphaTesting() && (XX.alphaMode = "MASK", XX.alphaCutoff = RX.alphaCutOff)
    }

    function pC(XX, RX, CX) {
      const fX = new Uint8Array(XX * RX * 4);
      for (let aX = 0; aX < fX.length; aX += 4) fX[aX] = fX[aX + 1] = fX[aX + 2] = fX[aX + 3] = 255;
      return SX.e.CreateRGBATexture(fX, XX, RX, CX)
    }

    function BC(XX) {
      if (XX instanceof Uint8Array) {
        const RX = XX.length,
          CX = new Float32Array(XX.length);
        for (let fX = 0; fX < RX; ++fX) CX[fX] = XX[fX] / 255;
        return CX
      }
      if (XX instanceof Float32Array) return XX;
      throw new Error("Unsupported pixel format!")
    }
    class VC {
      constructor(XX) {
        this._exporter = XX, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(XX) {
        return XX ? this._textureMap.get(XX.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(XX, RX) {
        const CX = ZC(XX),
          fX = {
            name: XX.name
          };
        if (null == XX.backFaceCulling || XX.backFaceCulling || (XX.twoSidedLighting || aX.Tools.Warn(XX.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), fX.doubleSided = !0), RX) {
          const RX = [],
            aX = XX.diffuseTexture;
          aX && RX.push(this.exportTextureAsync(aX).then((XX => {
            XX && (CX.baseColorTexture = XX)
          })));
          const nX = XX.bumpTexture;
          nX && RX.push(this.exportTextureAsync(nX).then((XX => {
            XX && (fX.normalTexture = XX, 1 !== nX.level && (fX.normalTexture.scale = nX.level))
          })));
          const AX = XX.emissiveTexture;
          AX && (fX.emissiveFactor = [1, 1, 1], RX.push(this.exportTextureAsync(AX).then((XX => {
            XX && (fX.emissiveTexture = XX)
          }))));
          const oX = XX.ambientTexture;
          oX && RX.push(this.exportTextureAsync(oX).then((XX => {
            if (XX) {
              const RX = {
                index: XX.index
              };
              fX.occlusionTexture = RX
            }
          }))), RX.length > 0 && (this._exporter._materialNeedsUVsSet.add(XX), await Promise.all(RX))
        }(XX.alpha < 1 || XX.opacityTexture) && (XX.alphaMode === zX.d.ALPHA_COMBINE ? fX.alphaMode = "BLEND" : aX.Tools.Warn(XX.name + ": glTF 2.0 does not support alpha mode: " + XX.alphaMode.toString())), XX.emissiveColor && !XX.emissiveColor.equalsWithEpsilon(SC, QC) && (fX.emissiveFactor = XX.emissiveColor.CaX()), fX.pbrMetallicRoughness = CX, JC(fX, XX), await this._finishMaterialAsync(fX, XX);
        const nX = this._exporter._materials;
        return nX.push(fX), nX.length - 1
      }
      async _finishMaterialAsync(XX, RX) {
        const CX = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", XX, RX),
          fX = [];
        for (const aX of CX) fX.push(this.exportTextureAsync(aX));
        await Promise.all(fX), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", XX, RX)
      }
      _resizeTexturesToSameDimensions(XX, RX, CX) {
        const fX = XX ? XX.getSize() : {
            width: 0,
            height: 0
          },
          aX = RX ? RX.getSize() : {
            width: 0,
            height: 0
          };
        let nX, AX;
        return fX.width < aX.width ? (nX = XX && XX instanceof jX.d ? uX.h.CreateResizedCopy(XX, aX.width, aX.height, !0) : pC(aX.width, aX.height, CX), AX = RX) : fX.width > aX.width ? (AX = RX && RX instanceof jX.d ? uX.h.CreateResizedCopy(RX, fX.width, fX.height, !0) : pC(fX.width, fX.height, CX), nX = XX) : (nX = XX, AX = RX), {
          texture1: nX,
          texture2: AX
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(XX, RX, CX) {
        const fX = new Array;
        if (!XX && !RX) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const aX = XX ? XX.Bx() : RX ? RX.Bx() : null;
        if (aX) {
          const nX = this._resizeTexturesToSameDimensions(XX, RX, aX),
            AX = nX.texture1?.getSize();
          let oX, iX;
          const LX = AX.width,
            cX = AX.height,
            dX = await nX.texture1.readPixels(),
            hX = await nX.texture2.readPixels();
          if (!dX) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (oX = BC(dX), !hX) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          iX = BC(hX);
          const PX = iX.byteLength,
            GX = new Uint8Array(PX),
            NX = new Uint8Array(PX),
            bX = 4,
            QX = new eX.Color3(0, 0, 0);
          let TX = 0,
            uX = 0;
          for (let XX = 0; XX < cX; ++XX)
            for (let RX = 0; RX < LX; ++RX) {
              const fX = (LX * XX + RX) * bX,
                AX = {
                  diffuseColor: new eX.Color3(oX[fX], oX[fX + 1], oX[fX + 2]).toLinearSpace(aX.gG().useExactSrgbConversions).multiply(CX.diffuseColor),
                  specularColor: new eX.Color3(iX[fX], iX[fX + 1], iX[fX + 2]).toLinearSpace(aX.gG().useExactSrgbConversions).multiply(CX.specularColor),
                  glossiness: iX[fX + 3] * CX.glossiness
                },
                cX = this._convertSpecularGlossinessToMetallicRoughness(AX);
              QX.r = Math.max(QX.r, cX.baseColor.r), QX.g = Math.max(QX.g, cX.baseColor.g), QX.b = Math.max(QX.b, cX.baseColor.b), TX = Math.max(TX, cX.metallic), uX = Math.max(uX, cX.roughness), NX[fX] = 255 * cX.baseColor.r, NX[fX + 1] = 255 * cX.baseColor.g, NX[fX + 2] = 255 * cX.baseColor.b, NX[fX + 3] = nX.texture1.hasAlpha ? 255 * oX[fX + 3] : 255, GX[fX] = 0, GX[fX + 1] = 255 * cX.roughness, GX[fX + 2] = 255 * cX.metallic, GX[fX + 3] = 255
            }
          const jX = {
            baseColor: QX,
            metallic: TX,
            roughness: uX
          };
          let SX = !1,
            zX = !1;
          for (let XX = 0; XX < cX; ++XX)
            for (let RX = 0; RX < LX; ++RX) {
              const CX = (LX * XX + RX) * bX;
              NX[CX] /= jX.baseColor.r > QC ? jX.baseColor.r : 1, NX[CX + 1] /= jX.baseColor.g > QC ? jX.baseColor.g : 1, NX[CX + 2] /= jX.baseColor.b > QC ? jX.baseColor.b : 1;
              const fX = eX.Color3.FromInts(NX[CX], NX[CX + 1], NX[CX + 2]).toGammaSpace(aX.gG().useExactSrgbConversions);
              NX[CX] = 255 * fX.r, NX[CX + 1] = 255 * fX.g, NX[CX + 2] = 255 * fX.b, fX.equalsWithEpsilon(jC, QC) || (zX = !0), GX[CX + 1] /= jX.roughness > QC ? jX.roughness : 1, GX[CX + 2] /= jX.metallic > QC ? jX.metallic : 1;
              eX.Color3.FromInts(255, GX[CX + 1], GX[CX + 2]).equalsWithEpsilon(jC, QC) || (SX = !0)
            }
          return SX && fX.push((0, WX.EncodeImageAsync)(GX, LX, cX).then((XX => {
            jX.metallicRoughnessTextureData = XX
          }))), zX && fX.push((0, WX.EncodeImageAsync)(NX, LX, cX).then((XX => {
            jX.baseColorTextureData = XX
          }))), await Promise.all(fX).then((() => jX))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(XX) {
        const RX = this._getPerceivedBrightness(XX.diffuseColor),
          CX = this._getPerceivedBrightness(XX.specularColor),
          fX = 1 - this._getMaxComponent(XX.specularColor),
          aX = WC(RX, CX, fX),
          nX = XX.diffuseColor.scale(fX / (1 - TC.r) / Math.max(1 - aX, QC)),
          AX = XX.specularColor.subtract(TC.scale(1 - aX)).scale(1 / Math.max(aX, QC));
        let oX = eX.Color3.Lerp(nX, AX, aX * aX);
        oX = oX.clampToRef(0, 1, oX);
        return {
          baseColor: oX,
          metallic: aX,
          roughness: 1 - XX.glossiness
        }
      }
      _getPerceivedBrightness(XX) {
        return Math.sqrt(.299 * XX.r * XX.r + .587 * XX.g * XX.g + .114 * XX.b * XX.b)
      }
      _getMaxComponent(XX) {
        return Math.max(XX.r, Math.max(XX.g, XX.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = [],
          cX = {
            baseColor: XX,
            metallic: RX,
            roughness: CX
          };
        if (iX)
          if (AX instanceof tR) {
            if (AX.geometryOpacityTexture) {
              const XX = fX && fX.getInternalTexture() ? fX.getInternalTexture().uniqueId : 0,
                RX = AX.geometryOpacityTexture && AX.geometryOpacityTexture.getInternalTexture() ? AX.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                CX = Number(`${XX}${RX}`),
                aX = this._textureMap.get(CX);
              aX ? oX.baseColorTexture = aX : LX.push(AC("baseColorOpacityTexture", LC(fX ? oC(fX, 0) : iC(1), fX ? oC(fX, 1) : iC(1), fX ? oC(fX, 2) : iC(1), oC(AX.geometryOpacityTexture, 0)), AX.Bx()).then((async XX => {
                const RX = await this.exportTextureAsync(XX, CX);
                RX && (oX.baseColorTexture = RX)
              })))
            } else fX && LX.push(this.exportTextureAsync(fX).then((XX => {
              XX && (oX.baseColorTexture = XX)
            })));
            if (AX._useMetallicFromMetallicTextureBlue && aX) LX.push(this.exportTextureAsync(aX).then((XX => {
              XX && (oX.metallicRoughnessTexture = XX)
            })));
            else if (nX || aX) {
              const XX = aX && aX.getInternalTexture() ? aX.getInternalTexture().uniqueId : 0,
                RX = nX && nX.getInternalTexture() ? nX.getInternalTexture().uniqueId : 0,
                CX = Number(`${XX}${RX}`),
                fX = this._textureMap.get(CX);
              fX ? oX.metallicRoughnessTexture = fX : LX.push(AC("MetalRoughTexture", LC(AX.ambientOcclusionTexture ? oC(AX.ambientOcclusionTexture, 0) : iC(1), nX ? oC(nX, 0) : iC(1), aX ? oC(aX, 0) : iC(1)), AX.Bx()).then((async XX => {
                const RX = await this.exportTextureAsync(XX, CX);
                RX && (oX.metallicRoughnessTexture = RX)
              })))
            }
          } else fX && LX.push(this.exportTextureAsync(fX).then((XX => {
            XX && (oX.baseColorTexture = XX)
          }))), aX && LX.push(this.exportTextureAsync(aX).then((XX => {
            XX && (oX.metallicRoughnessTexture = XX)
          })));
        return LX.length > 0 && (this._exporter._materialNeedsUVsSet.add(AX), await Promise.all(LX)), cX
      }
      _getTextureSampler(XX) {
        const RX = {};
        if (!XX || !(XX instanceof jX.d)) return RX;
        const CX = this._getGLTFTextureWrapMode(XX.wrapU);
        10497 !== CX && (RX.wrapS = CX);
        const fX = this._getGLTFTextureWrapMode(XX.wrapV);
        switch (10497 !== fX && (RX.wrapT = fX), XX.samplingMode) {
          case jX.d.LINEAR_LINEAR:
            RX.magFilter = 9729, RX.minFilter = 9729;
            break;
          case jX.d.LINEAR_NEAREST:
            RX.magFilter = 9729, RX.minFilter = 9728;
            break;
          case jX.d.NEAREST_LINEAR:
            RX.magFilter = 9728, RX.minFilter = 9729;
            break;
          case jX.d.NEAREST_LINEAR_MIPLINEAR:
            RX.magFilter = 9728, RX.minFilter = 9987;
            break;
          case jX.d.NEAREST_NEAREST:
            RX.magFilter = 9728, RX.minFilter = 9728;
            break;
          case jX.d.NEAREST_LINEAR_MIPNEAREST:
            RX.magFilter = 9728, RX.minFilter = 9985;
            break;
          case jX.d.LINEAR_NEAREST_MIPNEAREST:
            RX.magFilter = 9729, RX.minFilter = 9984;
            break;
          case jX.d.LINEAR_NEAREST_MIPLINEAR:
            RX.magFilter = 9729, RX.minFilter = 9986;
            break;
          case jX.d.NEAREST_NEAREST_MIPLINEAR:
            RX.magFilter = 9728, RX.minFilter = 9986;
            break;
          case jX.d.LINEAR_LINEAR_MIPLINEAR:
            RX.magFilter = 9729, RX.minFilter = 9987;
            break;
          case jX.d.LINEAR_LINEAR_MIPNEAREST:
            RX.magFilter = 9729, RX.minFilter = 9985;
            break;
          case jX.d.NEAREST_NEAREST_MIPNEAREST:
            RX.magFilter = 9728, RX.minFilter = 9984
        }
        return RX
      }
      _getGLTFTextureWrapMode(XX) {
        switch (XX) {
          case jX.d.WRAP_ADDRESSMODE:
            return 10497;
          case jX.d.CLAMP_ADDRESSMODE:
            return 33071;
          case jX.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return aX.Tools.Error(`Unsupported Texture Wrap Mode ${XX}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(XX, RX, CX) {
        const fX = {
            diffuseColor: XX._albedoColor,
            specularColor: XX._reflectivityColor,
            glossiness: XX._microSurface
          },
          aX = XX._albedoTexture,
          nX = XX._reflectivityTexture,
          AX = XX._useMicroSurfaceFromReflectivityMapAlpha;
        if (nX && !AX) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((aX || nX) && CX) {
          this._exporter._materialNeedsUVsSet.add(XX);
          const CX = this._exportTextureSampler(aX || nX),
            AX = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(aX, nX, fX),
            oX = this._exporter._textures;
          if (AX.baseColorTextureData) {
            const XX = await this._exportImageAsync(`baseColor${oX.length}`, AX.baseColorTextureData);
            RX.baseColorTexture = this._exportTextureInfo(XX, CX, aX?.coordinatesIndex)
          }
          if (AX.metallicRoughnessTextureData) {
            const XX = await this._exportImageAsync(`metallicRoughness${oX.length}`, AX.metallicRoughnessTextureData);
            RX.metallicRoughnessTexture = this._exportTextureInfo(XX, CX, nX?.coordinatesIndex)
          }
          return AX
        }
        return this._convertSpecularGlossinessToMetallicRoughness(fX)
      }
      async exportPBRMaterialAsync(XX, RX) {
        const CX = {},
          fX = {
            name: XX.name
          },
          aX = XX.isMetallicWorkflow();
        if (aX) {
          const RX = XX._albedoColor,
            fX = XX.alpha;
          RX && (CX.baseColorFactor = [RX.r, RX.g, RX.b, fX])
        }
        const nX = aX ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(XX._albedoColor, XX._metallic, XX._roughness, XX._albedoTexture, XX._metallicTexture, XX._metallicTexture, XX, CX, RX) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(XX, CX, RX);
        await this._setMetallicRoughnessPbrMaterialAsync(nX, XX, fX, CX, RX), await this._finishMaterialAsync(fX, XX);
        const AX = this._exporter._materials;
        return AX.push(fX), AX.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(XX, RX, CX, fX, nX) {
        if (JC(CX, RX), XX.baseColor.equalsWithEpsilon(jC, QC) && TX.WithinEpsilon(RX.alpha, 1, QC) || (fX.baseColorFactor = [XX.baseColor.r, XX.baseColor.g, XX.baseColor.b, RX.alpha]), null != XX.metallic && 1 !== XX.metallic && (fX.metallicFactor = XX.metallic), null != XX.roughness && 1 !== XX.roughness && (fX.roughnessFactor = XX.roughness), null == RX.backFaceCulling || RX.backFaceCulling || (RX._twoSidedLighting || aX.Tools.Warn(RX.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), CX.doubleSided = !0), nX) {
          const XX = [],
            aX = RX instanceof SR ? RX._bumpTexture : RX.geometryNormalTexture;
          aX && XX.push(this.exportTextureAsync(aX).then((XX => {
            XX && (CX.normalTexture = XX, 1 !== aX.level && (CX.normalTexture.scale = aX.level))
          })));
          const nX = RX instanceof SR ? RX._ambientTexture : RX.ambientOcclusionTexture;
          nX && XX.push(new Promise((async XX => {
            if (RX instanceof tR && fX.metallicRoughnessTexture) {
              const RX = this._exportTextureSampler(nX),
                CX = this._exporter._textures[fX.metallicRoughnessTexture.index].source,
                aX = this._exportTextureInfo(CX, RX, nX.coordinatesIndex);
              return this._textureMap.set(nX.uniqueId, aX), this._exporter._extensionsPostExportTextures("exporter", aX, nX), XX(aX)
            }
            return XX(await this.exportTextureAsync(nX))
          })).then((async XX => {
            if (XX) {
              const fX = {
                index: XX.index,
                texCoord: XX.texCoord,
                extensions: XX.extensions
              };
              CX.occlusionTexture = fX, fX.strength = RX instanceof SR ? RX._ambientTextureStrength : RX.ambientOcclusionTexture.level
            }
          })));
          const AX = RX instanceof SR ? RX._emissiveTexture : RX.emissionColorTexture;
          AX && XX.push(this.exportTextureAsync(AX).then((XX => {
            XX && (CX.emissiveTexture = XX)
          }))), XX.length > 0 && (this._exporter._materialNeedsUVsSet.add(RX), await Promise.all(XX))
        }
        const AX = RX instanceof SR ? RX._emissiveColor : RX.emissionColor;
        AX.equalsWithEpsilon(SC, QC) || (CX.emissiveFactor = AX.CaX()), CX.pbrMetallicRoughness = fX
      }
      async exportOpenPBRMaterialAsync(XX, RX) {
        const CX = {},
          fX = {
            name: XX.name
          },
          aX = XX.baseColor,
          nX = XX.geometryOpacity;
        aX && (CX.baseColorFactor = [aX.r, aX.g, aX.b, nX]);
        const AX = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(XX.baseColor, XX.baseMetalness, XX.specularRoughness, XX.baseColorTexture, XX.baseMetalnessTexture, XX.specularRoughnessTexture, XX, CX, RX);
        await this._setMetallicRoughnessPbrMaterialAsync(AX, XX, fX, CX, RX), await this._finishMaterialAsync(fX, XX);
        const oX = this._exporter._materials;
        return oX.push(fX), oX.length - 1
      }
      async exportTextureAsync(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = this._textureMap.get(RX ?? XX.uniqueId);
        if (CX) return CX;
        const fX = this._exportTextureSampler(XX),
          aX = await this._exportTextureImageAsync(XX);
        return CX = this._exportTextureInfo(aX, fX, XX.coordinatesIndex), this._textureMap.set(RX ?? XX.uniqueId, CX), this._exporter._extensionsPostExportTextures("exporter", CX, XX), CX
      }
      async _exportTextureImageAsync(XX) {
        const RX = XX.mimeType ?? "none",
          CX = this._internalTextureToImage,
          fX = XX.getInternalTexture().uniqueId;
        CX[fX] = CX[fX] || {};
        let nX = CX[fX][RX];
        return void 0 === nX && (nX = (async () => {
          const CX = await bC(XX);
          if (CX && zC(CX.mimeType) && ("none" === RX || CX.mimeType === RX)) return await this._exportImageAsync(XX.name, new Blob([CX.data], {
            type: CX.mimeType
          }));
          let fX = "image/png";
          "none" !== RX && (zC(RX) ? fX = RX : (fX = "image/png", aX.Tools.Warn(`Unsupported media type: ${RX}. Exporting texture as PNG.`)));
          const nX = XX.getSize(),
            AX = await (0, uX.g)(XX),
            oX = await (0, WX.EncodeImageAsync)(AX, nX.width, nX.height, fX);
          return await this._exportImageAsync(XX.name, oX)
        })(), CX[fX][RX] = nX), await nX
      }
      async _exportImageAsync(XX, RX) {
        const CX = this._exporter._images;
        let fX;
        if (this._exporter._shouldUseGlb) {
          fX = {
            name: XX,
            mimeType: RX.type,
            bufferView: void 0
          };
          const CX = await RX.arrayBuffer(),
            aX = this._exporter._bufferManager.createBufferView(new Uint8Array(CX));
          this._exporter._bufferManager.setBufferView(fX, aX)
        } else {
          const nX = XX.replace(/\.\/|\/|\.\\|\\/g, "_"),
            AX = function(XX) {
              switch (XX) {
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
            }(RX.type);
          let oX = nX + AX;
          CX.some((XX => XX.uri === oX)) && (oX = `${nX}_${aX.Tools.RandomId()}${AX}`), fX = {
            name: XX,
            uri: oX
          }, this._exporter._imageData[oX] = RX
        }
        return CX.push(fX), CX.length - 1
      }
      _exportTextureInfo(XX, RX, CX) {
        const fX = this._exporter._textures;
        let aX = fX.findIndex((CX => CX.sampler == RX && CX.source === XX)); - 1 === aX && (aX = fX.length, fX.push({
          source: XX,
          sampler: RX
        }));
        const nX = {
          index: aX
        };
        return CX && (nX.texCoord = CX), nX
      }
      _exportTextureSampler(XX) {
        const RX = this._getTextureSampler(XX),
          CX = this._exporter._samplers,
          fX = CX.findIndex((XX => XX.minFilter === RX.minFilter && XX.magFilter === RX.magFilter && XX.wrapS === RX.wrapS && XX.wrapT === RX.wrapT));
        return -1 !== fX ? fX : (CX.push(RX), CX.length - 1)
      }
    }
    var MC = CX(42042),
      UC = CX(42176);
    (0, UC.b)();
    var FC = CX(38552);
    const xC = fX.Matrix.Compose(new fX.tG(-1, 1, 1), fX.Quaternion.Identity(), fX.tG.Zero());

    function yC(XX, RX) {
      if (!(XX instanceof dX.b)) return !1;
      if (RX) {
        if (!XX.getWorldMatrix().equalsWithEpsilon(fX.Matrix.IdentityReadOnly, FC.b)) return !1
      } else {
        if (!XX.getWorldMatrix().multiplyToRef(xC, fX.TmpVectors.Matrix[0]).equalsWithEpsilon(fX.Matrix.IdentityReadOnly, FC.b)) return !1
      }
      return !(XX instanceof hX.b && XX.geometry)
    }
    const kC = fX.tG.ZeroReadOnly,
      mC = fX.Quaternion.Identity(),
      vC = fX.tG.OneReadOnly,
      KC = new fX.tG(-1, 1, 1);

    function qC(XX, RX) {
      const {
        byteOffset: CX,
        byteStride: fX,
        type: aX,
        normalized: nX
      } = XX, AX = XX.getSize(), oX = RX.reduce(((XX, RX) => RX.getTotalVertices() > XX ? RX.getTotalVertices() : XX), -Number.MAX_VALUE);
      return {
        byteOffset: CX,
        byteStride: fX,
        componentCount: AX,
        type: aX,
        count: oX * AX,
        normalized: nX,
        totalVertices: oX,
        kind: XX.getKind()
      }
    }

    function lC(XX) {
      switch (XX) {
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

    function YC(XX) {
      switch (XX) {
        case cX.d.PositionKind:
        case cX.d.NormalKind:
        case cX.d.TangentKind:
        case cX.d.ColorKind:
        case cX.d.MatricesIndicesKind:
        case cX.d.MatricesIndicesExtraKind:
        case cX.d.MatricesWeightsKind:
        case cX.d.MatricesWeightsExtraKind:
        case cX.d.UVKind:
        case cX.d.UV2Kind:
        case cX.d.UV3Kind:
        case cX.d.UV4Kind:
        case cX.d.UV5Kind:
        case cX.d.UV6Kind:
          return !0
      }
      return !1
    }

    function DC(XX) {
      const RX = Math.sqrt(XX.x * XX.x + XX.y * XX.y + XX.z * XX.z);
      RX > 0 && (XX.x /= RX, XX.y /= RX, XX.z /= RX)
    }

    function IC(XX) {
      return XX.x *= -1, XX
    }

    function wC(XX) {
      if (XX.x * XX.x + XX.y * XX.y > .5) {
        const RX = Math.abs(XX.x),
          CX = Math.abs(XX.y);
        if (RX > CX) {
          const CX = Math.sign(XX.x);
          XX.x = RX, XX.y *= -CX, XX.z *= -CX, XX.w *= CX
        } else {
          const RX = Math.sign(XX.y);
          XX.x *= -RX, XX.y = CX, XX.z *= RX, XX.w *= -RX
        }
      } else {
        const RX = Math.abs(XX.z),
          CX = Math.abs(XX.w);
        if (RX > CX) {
          const CX = Math.sign(XX.z);
          XX.x *= -CX, XX.y *= CX, XX.z = RX, XX.w *= -CX
        } else {
          const RX = Math.sign(XX.w);
          XX.x *= RX, XX.y *= -RX, XX.z *= -RX, XX.w = CX
        }
      }
      return XX
    }

    function HC(XX) {
      XX.LXX(-XX.z, XX.w, XX.x, -XX.y)
    }

    function sC(XX, RX) {
      const CX = fX.tG.FromArrayToRef(RX.translation || [0, 0, 0], 0, fX.TmpVectors.tG[0]),
        aX = fX.Quaternion.FromArrayToRef(RX.rotation || [0, 0, 0, 1], 0, fX.TmpVectors.Quaternion[0]),
        nX = fX.Matrix.ComposeToRef(vC, aX, CX, fX.TmpVectors.Matrix[0]),
        AX = fX.tG.FromArrayToRef(XX.translation || [0, 0, 0], 0, fX.TmpVectors.tG[2]),
        oX = fX.Quaternion.FromArrayToRef(XX.rotation || [0, 0, 0, 1], 0, fX.TmpVectors.Quaternion[1]),
        iX = fX.Matrix.ComposeToRef(vC, oX, AX, fX.TmpVectors.Matrix[1]);
      nX.multiplyToRef(iX, iX), iX.decompose(void 0, aX, CX), CX.equalsWithEpsilon(kC, FC.b) ? delete RX.translation : RX.translation = CX.CaX(), aX.equalsWithEpsilon(mC, FC.b) ? delete RX.rotation : RX.rotation = aX.CaX(), RX.scale && delete RX.scale
    }

    function OC(XX, RX) {
      if (!(RX instanceof dX.b)) return !1;
      if (!(1 === RX.getChildren().length && 0 === XX.getChildren().length && XX.parent === RX)) return !1;
      const CX = XX.Bx(),
        fX = XX instanceof UC.e && !CX.useRightHandedSystem ? KC : vC;
      return !!RX.qd.equalsWithEpsilon(fX, FC.b) || (pX.e.Warn(`Cannot collapse node ${XX.name} into parent node ${RX.name} with modified scaling.`), !1)
    }

    function gC(XX) {
      if (XX instanceof Array) {
        const RX = new Float32Array(XX);
        return new Uint8Array(RX.buffer, RX.byteOffset, RX.byteLength)
      }
      return ArrayBuffer.isView(XX) ? new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength) : new Uint8Array(XX)
    }

    function EC(XX, RX) {
      for (const [CX, fX] of Object.entries(XX)) {
        const aX = RX[CX];
        (Array.isArray(fX) && Array.isArray(aX) && tC(fX, aX) || fX === aX) && delete XX[CX]
      }
      return XX
    }

    function tC(XX, RX) {
      return XX.length === RX.length && XX.every(((XX, CX) => XX === RX[CX]))
    }
    const rC = new Map([
      [Int8Array, (XX, RX, CX) => XX.setInt8(RX, CX)],
      [Uint8Array, (XX, RX, CX) => XX.setUint8(RX, CX)],
      [Uint8ClampedArray, (XX, RX, CX) => XX.setUint8(RX, CX)],
      [Int16Array, (XX, RX, CX) => XX.setInt16(RX, CX, !0)],
      [Uint16Array, (XX, RX, CX) => XX.setUint16(RX, CX, !0)],
      [Int32Array, (XX, RX, CX) => XX.setInt32(RX, CX, !0)],
      [Uint32Array, (XX, RX, CX) => XX.setUint32(RX, CX, !0)],
      [Float32Array, (XX, RX, CX) => XX.setFloat32(RX, CX, !0)],
      [Float64Array, (XX, RX, CX) => XX.setFloat64(RX, CX, !0)]
    ]);
    class Xf {
      writeTypedArray(XX) {
        this._checkGrowBuffer(XX.byteLength);
        const RX = rC.get(XX.constructor);
        for (let CX = 0; CX < XX.length; CX++) RX(this._dataView, this._byteOffset, XX[CX]), this._byteOffset += XX.BYTES_PER_ELEMENT
      }
      constructor(XX) {
        this._data = new Uint8Array(XX), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(XX) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, XX), this._byteOffset++
      }
      writeInt8(XX) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, XX), this._byteOffset++
      }
      writeInt16(XX) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, XX, !0), this._byteOffset += 2
      }
      writeUInt16(XX) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, XX, !0), this._byteOffset += 2
      }
      writeInt32(XX) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, XX, !0), this._byteOffset += 4
      }
      writeUInt32(XX) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, XX, !0), this._byteOffset += 4
      }
      writeFloat32(XX) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, XX, !0), this._byteOffset += 4
      }
      writeFloat64(XX) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, XX, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(XX) {
        const RX = this.byteOffset + XX;
        if (RX > this._data.byteLength) {
          const XX = new Uint8Array(2 * RX);
          XX.set(this._data), this._data = XX, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Rf(XX) {
      return XX % 4 === 0 ? 4 : XX % 2 === 0 ? 2 : 1
    }
    class Cf {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(XX) {
        let RX = 0;
        this._bufferViewToData.forEach((XX => {
          RX += XX.byteLength
        }));
        const CX = new Xf(RX),
          fX = Array.from(this._bufferViewToData.keys()).sort(((XX, RX) => Rf(RX.byteLength) - Rf(XX.byteLength)));
        for (const aX of fX) {
          aX.byteOffset = CX.byteOffset, XX.push(aX);
          const RX = XX.length - 1,
            fX = this.getPropertiesWithBufferView(aX);
          for (const XX of fX) XX.bufferView = RX;
          CX.writeTypedArray(this._bufferViewToData.get(aX)), this._bufferViewToData.delete(aX)
        }
        return CX.getOutputData()
      }
      createBufferView(XX, RX) {
        const CX = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: XX.byteLength,
          byteStride: RX
        };
        return this._bufferViewToData.set(CX, XX), CX
      }
      createAccessor(XX, RX, CX, fX, aX, nX, AX) {
        this._verifyBufferView(XX);
        const oX = {
          bufferView: void 0,
          componentType: CX,
          count: fX,
          type: RX,
          min: nX?.min,
          max: nX?.max,
          normalized: AX,
          byteOffset: aX
        };
        return this.setBufferView(oX, XX), this._accessorToBufferView.set(oX, XX), oX
      }
      setBufferView(XX, RX) {
        this._verifyBufferView(RX);
        this.getPropertiesWithBufferView(RX).push(XX)
      }
      removeBufferView(XX) {
        const RX = this.getPropertiesWithBufferView(XX);
        for (const CX of RX) void 0 !== CX.bufferView && delete CX.bufferView;
        this._bufferViewToData.delete(XX), this._bufferViewToProperties.delete(XX), this._accessorToBufferView.forEach(((RX, CX) => {
          RX === XX && (void 0 !== CX.byteOffset && delete CX.byteOffset, this._accessorToBufferView.delete(CX))
        }))
      }
      getBufferView(XX) {
        const RX = this._accessorToBufferView.get(XX);
        return this._verifyBufferView(RX), RX
      }
      getPropertiesWithBufferView(XX) {
        return this._verifyBufferView(XX), this._bufferViewToProperties.set(XX, this._bufferViewToProperties.get(XX) ?? []), this._bufferViewToProperties.get(XX)
      }
      getData(XX) {
        return this._verifyBufferView(XX), this._bufferViewToData.get(XX)
      }
      _verifyBufferView(XX) {
        if (void 0 === XX || !this._bufferViewToData.has(XX)) throw new Error(`BufferView ${XX} not found in BufferManager.`)
      }
    }
    var ff = CX(42181);
    (0, ff.e)();
    var af = CX(42424);
    (0, af.d)();
    var nf = CX(42231),
      Af = CX(43110);
    (0, Af.f)();
    let of = (() => {
      var XX;
      let RX, CX, fX = [],
        aX = [],
        nX = [],
        AX = [];
      return XX = class {
        get influence() {
          return this._influence
        }
        set influence(XX) {
          if (this._influence === XX) return;
          const RX = this._influence;
          this._influence = XX, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === RX || 0 === XX)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(XX) {
          this._animationPropertiesOverride = XX
        }
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = XX, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new XC.d, this._onDataLayoutChanged = new XC.d, this.id = (0, ZX.k)(this, fX, void 0), this.morphTargetManager = ((0, ZX.k)(this, aX), (0, ZX.k)(this, nX, null)), this._animationPropertiesOverride = ((0, ZX.k)(this, AX), null), this.id = XX, this.morphTargetManager = oX, this._scene = CX || NX.b.LastCreatedScene, this.influence = RX, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        LoX(XX) {
          const RX = this.hasPositions;
          this._positions = XX, RX !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(XX) {
          const RX = this.hasNormals;
          this._normals = XX, RX !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(XX) {
          const RX = this.hasTangents;
          this._tangents = XX, RX !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(XX) {
          const RX = this.hasUVs;
          this._uvs = XX, RX !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(XX) {
          const RX = this.hasUV2s;
          this._uv2s = XX, RX !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(XX) {
          const RX = this.hasColors;
          this._colors = XX, RX !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const RX = zR.d.Clone((() => new XX(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return RX._positions = this._positions, RX._normals = this._normals, RX._tangents = this._tangents, RX._uvs = this._uvs, RX._uv2s = this._uv2s, RX._colors = this._colors, RX
        }
        serialize() {
          const XX = {};
          return XX.name = this.name, XX.influence = this.influence, null != this.id && (XX.id = this.id), XX.uniqueId = this.uniqueId, XX.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (XX.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (XX.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (XX.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (XX.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (XX.colors = Array.prototype.slice.call(this.getColors())), zR.d.AppendSerializedAnimations(this, XX), XX
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(RX, CX) {
          let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const aX = new XX(RX.name, RX.influence, CX, fX);
          if (aX.LoX(RX.positions), null != RX.id && (aX.id = RX.id), RX.normals && aX.setNormals(RX.normals), RX.tangents && aX.setTangents(RX.tangents), RX.uvs && aX.setUVs(RX.uvs), RX.uv2s && aX.setUV2s(RX.uv2s), RX.colors && aX.setColors(RX.colors), RX.animations) {
            for (let XX = 0; XX < RX.animations.length; XX++) {
              const CX = RX.animations[XX],
                fX = (0, lR.e)("BABYLON.Animation");
              fX && aX.animations.push(fX.Parse(CX))
            }
            RX.autoAnimate && CX && CX.beginAnimation(aX, RX.autoAnimateFrom, RX.autoAnimateTo, RX.autoAnimateLoop, RX.autoAnimateSpeed || 1)
          }
          return aX
        }
        static FromMesh(RX, CX, fX) {
          CX || (CX = RX.name);
          const aX = new XX(CX, fX, RX.Bx(), RX.morphTargetManager);
          return aX.LoX(RX.getVerticesData(KX.i.PositionKind)), RX.isVerticesDataPresent(KX.i.NormalKind) && aX.setNormals(RX.getVerticesData(KX.i.NormalKind)), RX.isVerticesDataPresent(KX.i.TangentKind) && aX.setTangents(RX.getVerticesData(KX.i.TangentKind)), RX.isVerticesDataPresent(KX.i.UVKind) && aX.setUVs(RX.getVerticesData(KX.i.UVKind)), RX.isVerticesDataPresent(KX.i.UV2Kind) && aX.setUV2s(RX.getVerticesData(KX.i.UV2Kind)), RX.isVerticesDataPresent(KX.i.ColorKind) && aX.setColors(RX.getVerticesData(KX.i.ColorKind)), aX
        }
      }, (() => {
        const oX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, JX.H)()], CX = [(0, JX.H)()], (0, ZX.j)(null, null, RX, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: XX => "id" in XX,
            get: XX => XX.id,
            set: (XX, RX) => {
              XX.id = RX
            }
          },
          metadata: oX
        }, fX, aX), (0, ZX.j)(null, null, CX, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: XX => "morphTargetManager" in XX,
            get: XX => XX.morphTargetManager,
            set: (XX, RX) => {
              XX.morphTargetManager = RX
            }
          },
          metadata: oX
        }, nX, AX), oX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oX
        })
      })(), XX
    })();
    var Lf, df = CX(43186),
      hf = CX(42222);
    ! function(XX) {
      XX[XX.INTANGENT = 0] = "INTANGENT", XX[XX.OUTTANGENT = 1] = "OUTTANGENT"
    }(Lf || (Lf = {}));
    class Pf {
      static _IsTransformable(XX) {
        return XX && (XX instanceof dX.b || XX instanceof ff.c || XX instanceof hf.b)
      }
      static _CreateNodeAnimation(XX, RX, CX, fX, nX) {
        if (this._IsTransformable(XX)) {
          const AX = [],
            oX = [],
            iX = RX.getKeys(),
            LX = Pf._CalculateMinMaxKeyFrames(iX),
            cX = Pf._DeduceInterpolation(iX, CX, fX),
            dX = cX.interpolationType,
            hX = cX.shouldBakeAnimation;
          if (hX ? Pf._CreateBakedAnimation(XX, RX, CX, LX.min, LX.max, RX.framePerSecond, nX, AX, oX, LX, fX) : "LINEAR" === dX || "STEP" === dX ? Pf._CreateLinearOrStepAnimation(XX, RX, CX, AX, oX, fX) : "CUBICSPLINE" === dX ? Pf._CreateCubicSplineAnimation(XX, RX, CX, AX, oX, fX) : Pf._CreateBakedAnimation(XX, RX, CX, LX.min, LX.max, RX.framePerSecond, nX, AX, oX, LX, fX), AX.length && oX.length) {
            return {
              inputs: AX,
              outputs: oX,
              samplerInterpolation: dX,
              inputsMin: hX ? LX.min : aX.Tools.FloatRound(LX.min / RX.framePerSecond),
              inputsMax: hX ? LX.max : aX.Tools.FloatRound(LX.max / RX.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(XX) {
        let RX = null,
          CX = "VEC3",
          fX = !1;
        const nX = XX.targetProperty.split(".");
        switch (nX[0]) {
          case "qd":
            RX = "scale";
            break;
          case "position":
            RX = "translation";
            break;
          case "rotation":
            CX = "VEC4", RX = "rotation";
            break;
          case "rotationQuaternion":
            CX = "VEC4", fX = !0, RX = "rotation";
            break;
          case "influence":
            CX = "SCALAR", RX = "weights";
            break;
          default:
            aX.Tools.Error(`Unsupported animatable property ${nX[0]}`)
        }
        return RX ? {
          animationChannelTargetPath: RX,
          dataAccessorType: CX,
          useQuaternion: fX
        } : (aX.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        let dX;
        if (Pf._IsTransformable(XX) && XX.animations)
          for (const hX of XX.animations) {
            if (cX && !cX(hX)) continue;
            const aX = Pf._DeduceAnimationInfo(hX);
            aX && (dX = {
              name: hX.name,
              samplers: [],
              channels: []
            }, Pf._AddAnimation(`${hX.name}`, hX.hasRunningRuntimeAnimations ? RX : dX, XX, hX, aX.dataAccessorType, aX.animationChannelTargetPath, fX, nX, AX, oX, aX.useQuaternion, iX, LX), dX.samplers.length && dX.channels.length && CX.push(dX))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        let dX;
        if (XX instanceof df.d) {
          const aX = XX.morphTargetManager;
          if (aX)
            for (let hX = 0; hX < aX.numTargets; ++hX) {
              const PX = aX.getTarget(hX);
              for (const GX of PX.animations) {
                if (cX && !cX(GX)) continue;
                const PX = new Af.b(`${GX.name}`, "influence", GX.framePerSecond, GX.dataType, GX.TC, GX.enableBlending),
                  NX = [],
                  eX = GX.getKeys();
                for (let XX = 0; XX < eX.length; ++XX) {
                  const RX = eX[XX];
                  for (let XX = 0; XX < aX.numTargets; ++XX) XX == hX ? NX.push(RX) : NX.push({
                    frame: RX.frame,
                    value: 0
                  })
                }
                PX.setKeys(NX, !0);
                const bX = Pf._DeduceAnimationInfo(PX);
                bX && (dX = {
                  name: PX.name,
                  samplers: [],
                  channels: []
                }, Pf._AddAnimation(GX.name, GX.hasRunningRuntimeAnimations ? RX : dX, XX, PX, bX.dataAccessorType, bX.animationChannelTargetPath, fX, nX, AX, oX, bX.useQuaternion, iX, LX, aX.numTargets), dX.samplers.length && dX.channels.length && CX.push(dX))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        let cX;
        if (XX.animationGroups) {
          const dX = XX.animationGroups;
          for (const hX of dX) {
            const dX = new Map,
              PX = new Map,
              GX = new Set,
              NX = hX.to - hX.from;
            cX = {
              name: hX.name,
              channels: [],
              samplers: []
            };
            for (let RX = 0; RX < hX.targetedAnimations.length; ++RX) {
              const LX = hX.targetedAnimations[RX],
                NX = LX.target,
                eX = LX.animation;
              if (iX && !iX(eX)) continue;
              const bX = oX.has(NX);
              if (this._IsTransformable(NX) || 1 === NX.length && this._IsTransformable(NX[0])) {
                const XX = Pf._DeduceAnimationInfo(LX.animation);
                if (XX) {
                  const RX = this._IsTransformable(NX) ? NX : this._IsTransformable(NX[0]) ? NX[0] : null;
                  RX && Pf._AddAnimation(`${eX.name}`, cX, RX, eX, XX.dataAccessorType, XX.animationChannelTargetPath, CX, fX, aX, nX, XX.useQuaternion, AX, bX)
                }
              } else if (NX instanceof of || 1 === NX.length && NX[0] instanceof of ) {
                if (Pf._DeduceAnimationInfo(LX.animation)) {
                  const RX = NX instanceof of ? NX : NX[0];
                  if (RX) {
                    const CX = XX.morphTargetManagers.find((XX => {
                      for (let CX = 0; CX < XX.numTargets; ++CX)
                        if (XX.getTarget(CX) === RX) return !0;
                      return !1
                    }));
                    if (CX) {
                      const fX = XX.meshes.find((XX => XX.morphTargetManager === CX));
                      fX && (dX.has(fX) || dX.set(fX, new Map), dX.get(fX)?.set(RX, eX), GX.add(fX), PX.set(fX, eX))
                    }
                  }
                }
              }
            }
            GX.forEach((XX => {
              const RX = XX.morphTargetManager;
              let oX = null;
              const iX = [],
                LX = PX.get(XX).getKeys(),
                GX = LX.length;
              for (let CX = 0; CX < GX; ++CX)
                for (let fX = 0; fX < RX.numTargets; ++fX) {
                  const aX = RX.getTarget(fX),
                    nX = dX.get(XX);
                  if (nX) {
                    const RX = nX.get(aX);
                    RX ? (oX || (oX = new Af.b(`${hX.name}_${XX.name}_MorphWeightAnimation`, "influence", RX.framePerSecond, Af.b.ANIMATIONTYPE_FLOAT, RX.TC, RX.enableBlending)), iX.push(RX.getKeys()[CX])) : iX.push({
                      frame: hX.from + NX / GX * CX,
                      value: aX.influence,
                      inTangent: LX[0].inTangent ? 0 : void 0,
                      outTangent: LX[0].outTangent ? 0 : void 0
                    })
                  }
                }
              oX.setKeys(iX, !0);
              const eX = Pf._DeduceAnimationInfo(oX);
              eX && Pf._AddAnimation(`${hX.name}_${XX.name}_MorphWeightAnimation`, cX, XX, oX, eX.dataAccessorType, eX.animationChannelTargetPath, CX, fX, aX, nX, eX.useQuaternion, AX, !1, RX?.numTargets)
            })), cX.channels.length && cX.samplers.length && (LX?.set(hX, RX.length), RX.push(cX))
          }
        }
      }
      static _AddAnimation(XX, RX, CX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX) {
        const NX = Pf._CreateNodeAnimation(CX, aX, AX, dX, hX);
        let eX, bX, QX, TX, uX, jX;
        if (NX) {
          if (GX) {
            let XX, RX = 0;
            const CX = [];
            for (; NX.inputs.length > 0;) XX = NX.inputs.shift(), RX % GX == 0 && CX.push(XX), RX++;
            NX.inputs = CX
          }
          const XX = oX.get(CX),
            aX = new Float32Array(NX.inputs);
          eX = iX.createBufferView(aX), bX = iX.createAccessor(eX, "SCALAR", 5126, NX.inputs.length, void 0, {
            min: [NX.inputsMin],
            max: [NX.inputsMax]
          }), cX.push(bX), QX = cX.length - 1;
          const LX = new fX.Quaternion,
            dX = new fX.tG,
            hX = new fX.tG,
            SX = CX instanceof ff.c,
            zX = lC(nX),
            WX = new Float32Array(NX.outputs.length * zX);
          NX.outputs.forEach((function(XX, RX) {
            let CX = XX;
            switch (AX) {
              case "translation":
                PX && (fX.tG.FromArrayToRef(XX, 0, hX), IC(hX), hX.toArray(CX));
                break;
              case "rotation":
                4 === XX.length ? fX.Quaternion.FromArrayToRef(XX, 0, LX) : (CX = new Array(4), fX.tG.FromArrayToRef(XX, 0, dX), fX.Quaternion.FromEulerVectorToRef(dX, LX)), PX && (wC(LX), SX && HC(LX)), LX.toArray(CX)
            }
            WX.set(CX, RX * zX)
          })), eX = iX.createBufferView(WX), bX = iX.createAccessor(eX, nX, 5126, NX.outputs.length), cX.push(bX), TX = cX.length - 1, uX = {
            interpolation: NX.samplerInterpolation,
            input: QX,
            output: TX
          }, RX.samplers.push(uX), jX = {
            sampler: RX.samplers.length - 1,
            target: {
              node: XX,
              path: AX
            }
          }, RX.channels.push(jX)
        }
      }
      static _CreateBakedAnimation(XX, RX, CX, nX, AX, oX, iX, LX, cX, dX, hX) {
        let PX;
        const GX = fX.Quaternion.Identity();
        let NX, eX, bX, QX, TX, uX = null,
          jX = null;
        dX.min = aX.Tools.FloatRound(nX / oX);
        const SX = RX.getKeys();
        for (let fX = 0, zX = SX.length; fX < zX; ++fX) {
          if (eX = SX[fX], fX + 1 < zX)
            if (bX = SX[fX + 1], eX.value.equals && eX.value.equals(bX.value) || eX.value === bX.value) {
              if (0 !== fX) continue;
              TX = eX.frame
            } else TX = bX.frame;
          else {
            if (QX = SX[fX - 1], eX.value.equals && eX.value.equals(QX.value) || eX.value === QX.value) continue;
            TX = AX
          }
          if (TX)
            for (let fX = eX.frame; fX <= TX; fX += iX) {
              if (NX = aX.Tools.FloatRound(fX / oX), NX === uX) continue;
              uX = NX, jX = NX;
              const nX = {
                key: 0,
                repeatCount: 0,
                TC: RX.TC
              };
              PX = RX._interpolate(fX, nX), Pf._SetInterpolatedValue(XX, PX, NX, RX, CX, GX, LX, cX, hX)
            }
        }
        jX && (dX.max = jX)
      }
      static _ConvertFactorToVector3OrQuaternion(XX, RX, CX, nX, AX) {
        const oX = Pf._GetBasePositionRotationOrScale(RX, nX, AX),
          iX = CX.targetProperty.split("."),
          LX = iX ? iX[1] : "",
          cX = AX ? fX.Quaternion.FromArray(oX).normalize() : fX.tG.FromArray(oX);
        switch (LX) {
          case "x":
          case "y":
          case "z":
            cX[LX] = XX;
            break;
          case "w":
            cX.w = XX;
            break;
          default:
            aX.Tools.Error(`glTFAnimation: Unsupported component name "${LX}"!`)
        }
        return cX
      }
      static _SetInterpolatedValue(XX, RX, CX, aX, nX, AX, oX, iX, LX) {
        let cX;
        oX.push(CX), "weights" !== nX ? (aX.dataType === Af.b.ANIMATIONTYPE_FLOAT && (RX = this._ConvertFactorToVector3OrQuaternion(RX, XX, aX, nX, LX)), "rotation" === nX ? (LX ? AX = RX : (cX = RX, fX.Quaternion.RotationYawPitchRollToRef(cX.y, cX.x, cX.z, AX)), iX.push(AX.CaX())) : (cX = RX, iX.push(cX.CaX()))) : iX.push([RX])
      }
      static _CreateLinearOrStepAnimation(XX, RX, CX, fX, aX, nX) {
        for (const AX of RX.getKeys()) fX.push(AX.frame / RX.framePerSecond), Pf._AddKeyframeValue(AX, RX, aX, CX, XX, nX)
      }
      static _CreateCubicSplineAnimation(XX, RX, CX, fX, aX, nX) {
        RX.getKeys().forEach((function(AX) {
          fX.push(AX.frame / RX.framePerSecond), Pf._AddSplineTangent(Lf.INTANGENT, aX, CX, "CUBICSPLINE", AX, nX), Pf._AddKeyframeValue(AX, RX, aX, CX, XX, nX), Pf._AddSplineTangent(Lf.OUTTANGENT, aX, CX, "CUBICSPLINE", AX, nX)
        }))
      }
      static _GetBasePositionRotationOrScale(XX, RX, CX) {
        let aX;
        if ("rotation" === RX)
          if (CX) {
            aX = (XX.rotationQuaternion ?? fX.Quaternion.Identity()).CaX()
          } else {
            aX = (XX.rotation ?? fX.tG.Zero()).CaX()
          }
        else if ("translation" === RX) {
          aX = (XX.position ?? fX.tG.Zero()).CaX()
        } else {
          aX = (XX.qd ?? fX.tG.One()).CaX()
        }
        return aX
      }
      static _AddKeyframeValue(XX, RX, CX, nX, AX, oX) {
        let iX;
        const LX = RX.dataType;
        if (LX === Af.b.ANIMATIONTYPE_VECTOR3) {
          let RX = XX.value.CaX();
          if ("rotation" === nX) {
            const XX = fX.tG.FromArray(RX);
            RX = fX.Quaternion.RotationYawPitchRoll(XX.y, XX.x, XX.z).CaX()
          }
          CX.push(RX)
        } else if (LX === Af.b.ANIMATIONTYPE_FLOAT) {
          if ("weights" === nX) CX.push([XX.value]);
          else if (iX = this._ConvertFactorToVector3OrQuaternion(XX.value, AX, RX, nX, oX), iX) {
            if ("rotation" === nX) {
              const XX = oX ? iX : fX.Quaternion.RotationYawPitchRoll(iX.y, iX.x, iX.z).normalize();
              CX.push(XX.CaX())
            }
            CX.push(iX.CaX())
          }
        } else LX === Af.b.ANIMATIONTYPE_QUATERNION ? CX.push(XX.value.normalize().CaX()) : aX.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(XX, RX, CX) {
        let fX, aX, nX = !1;
        if ("rotation" === RX && !CX) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let AX = 0, oX = XX.length; AX < oX; ++AX)
          if (aX = XX[AX], aX.inTangent || aX.outTangent)
            if (fX) {
              if ("CUBICSPLINE" !== fX) {
                fX = "LINEAR", nX = !0;
                break
              }
            } else fX = "CUBICSPLINE";
        else if (fX) {
          if ("CUBICSPLINE" === fX || aX.interpolation && 1 === aX.interpolation && "STEP" !== fX) {
            fX = "LINEAR", nX = !0;
            break
          }
        } else fX = aX.interpolation && 1 === aX.interpolation ? "STEP" : "LINEAR";
        return fX || (fX = "LINEAR"), {
          interpolationType: fX,
          shouldBakeAnimation: nX
        }
      }
      static _AddSplineTangent(XX, RX, CX, aX, nX, AX) {
        let oX;
        const iX = XX === Lf.INTANGENT ? nX.inTangent : nX.outTangent;
        if ("CUBICSPLINE" === aX) {
          if ("rotation" === CX)
            if (iX)
              if (AX) oX = iX.CaX();
              else {
                const XX = iX;
                oX = fX.Quaternion.RotationYawPitchRoll(XX.y, XX.x, XX.z).CaX()
              }
          else oX = [0, 0, 0, 0];
          else oX = "weights" === CX ? iX ? [iX] : [0] : iX ? iX.CaX() : [0, 0, 0];
          RX.push(oX)
        }
      }
      static _CalculateMinMaxKeyFrames(XX) {
        let RX = 1 / 0,
          CX = -1 / 0;
        return XX.forEach((function(XX) {
          RX = Math.min(RX, XX.frame), CX = Math.max(CX, XX.frame)
        })), {
          min: RX,
          max: CX
        }
      }
    }

    function Gf(XX, RX, CX, nX, AX, oX) {
      const iX = {
          attributes: {},
          influence: XX.influence,
          name: XX.name
        },
        LX = RX.geometry;
      if (!LX) return aX.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), iX;
      const dX = oX ? -1 : 1,
        hX = fX.tG.Zero();
      let PX, GX;
      if (XX.hasPositions) {
        const nX = XX.getPositions(),
          oX = LX.getVerticesData(cX.d.PositionKind);
        if (oX) {
          const XX = new Float32Array(oX.length),
            RX = [1 / 0, 1 / 0, 1 / 0],
            aX = [-1 / 0, -1 / 0, -1 / 0];
          GX = oX.length / 3, PX = 0;
          for (let CX = PX; CX < GX; ++CX) {
            const AX = fX.tG.FromArray(oX, 3 * CX);
            fX.tG.FromArray(nX, 3 * CX).subtractToRef(AX, hX), hX.x *= dX, RX[0] = Math.min(RX[0], hX.x), aX[0] = Math.max(aX[0], hX.x), RX[1] = Math.min(RX[1], hX.y), aX[1] = Math.max(aX[1], hX.y), RX[2] = Math.min(RX[2], hX.z), aX[2] = Math.max(aX[2], hX.z), XX[3 * CX] = hX.x, XX[3 * CX + 1] = hX.y, XX[3 * CX + 2] = hX.z
          }
          const LX = CX.createBufferView(XX, 12),
            cX = CX.createAccessor(LX, "VEC3", 5126, nX.length / 3, 0, {
              min: RX,
              max: aX
            });
          AX.push(cX), iX.attributes.POSITION = AX.length - 1
        } else aX.Tools.Warn(`Morph target positions for mesh ${RX.name} were not exported. Mesh does not have position vertex data`)
      }
      if (XX.hasNormals) {
        const nX = XX.getNormals(),
          oX = LX.getVerticesData(cX.d.NormalKind);
        if (oX) {
          const XX = new Float32Array(oX.length);
          GX = oX.length / 3, PX = 0;
          for (let CX = PX; CX < GX; ++CX) {
            const RX = fX.tG.FromArray(oX, 3 * CX).normalize();
            fX.tG.FromArray(nX, 3 * CX).normalize().subtractToRef(RX, hX), XX[3 * CX] = hX.x * dX, XX[3 * CX + 1] = hX.y, XX[3 * CX + 2] = hX.z
          }
          const RX = CX.createBufferView(XX, 12),
            aX = CX.createAccessor(RX, "VEC3", 5126, nX.length / 3, 0);
          AX.push(aX), iX.attributes.NORMAL = AX.length - 1
        } else aX.Tools.Warn(`Morph target normals for mesh ${RX.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (XX.hasTangents) {
        const nX = XX.getTangents(),
          oX = LX.getVerticesData(cX.d.TangentKind);
        if (oX) {
          GX = oX.length / 4;
          const XX = new Float32Array(3 * GX);
          PX = 0;
          for (let CX = PX; CX < GX; ++CX) {
            const RX = fX.tG.FromArray(oX, 4 * CX);
            DC(RX);
            const aX = fX.tG.FromArray(nX, 3 * CX);
            DC(aX), aX.subtractToRef(RX, hX), XX[3 * CX] = hX.x * dX, XX[3 * CX + 1] = hX.y, XX[3 * CX + 2] = hX.z
          }
          const RX = CX.createBufferView(XX, 12),
            aX = CX.createAccessor(RX, "VEC3", 5126, GX, 0);
          AX.push(aX), iX.attributes.TANGENT = AX.length - 1
        } else aX.Tools.Warn(`Morph target tangents for mesh ${RX.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (XX.hasColors) {
        const nX = XX.getColors(),
          oX = LX.getVerticesData(cX.d.ColorKind),
          dX = LX.getVertexBuffer(cX.d.ColorKind);
        if (oX && dX) {
          const XX = dX.getSize();
          GX = oX.length / XX;
          const RX = new Float32Array(GX * XX);
          PX = 0;
          for (let CX = PX; CX < GX; ++CX)
            if (3 === XX) {
              const aX = fX.tG.FromArray(oX, CX * XX);
              fX.tG.FromArray(nX, CX * XX).subtractToRef(aX, hX), RX[3 * CX] = hX.x, RX[3 * CX + 1] = hX.y, RX[3 * CX + 2] = hX.z
            } else if (4 === XX) {
            const aX = new fX.Vector4,
              AX = fX.Vector4.FromArray(oX, CX * XX);
            fX.Vector4.FromArray(nX, CX * XX).subtractToRef(AX, aX), RX[4 * CX] = aX.x, RX[4 * CX + 1] = aX.y, RX[4 * CX + 2] = aX.z, RX[4 * CX + 3] = aX.w
          } else aX.Tools.Warn(`Unsupported number of components for color attribute: ${XX}`);
          const LX = CX.createBufferView(RX, 4 * XX),
            cX = CX.createAccessor(LX, 3 === XX ? "VEC3" : "VEC4", 5126, GX, 0);
          AX.push(cX), iX.attributes.COLOR_0 = AX.length - 1
        } else aX.Tools.Warn(`Morph target colors for mesh ${RX.name} were not exported. Mesh does not have colors vertex data`)
      }
      return iX
    }
    var Nf = CX(53956);
    class ef {}
    ef.DEFAULT_COLOR = wX.b.White(), ef.DEFAULT_WIDTH_ATTENUATED = 1, ef.DEFAULT_WIDTH = .1;
    var bf = CX(43105);
    class Qf {
      constructor(XX) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = XX
      }
      moveTo(XX, RX) {
        this._currentPath = new bf.f(XX, RX), this._tempPaths.push(this._currentPath)
      }
      lineTo(XX, RX) {
        this._currentPath.addLineTo(XX, RX)
      }
      quadraticCurveTo(XX, RX, CX, fX) {
        this._currentPath.addQuadraticCurveTo(XX, RX, CX, fX, this._resolution)
      }
      bezierCurveTo(XX, RX, CX, fX, aX, nX) {
        this._currentPath.addBezierCurveTo(XX, RX, CX, fX, aX, nX, this._resolution)
      }
      extractHoles() {
        for (const XX of this._tempPaths) XX.area() > 0 ? this._holes.push(XX) : this._paths.push(XX);
        if (!this._paths.length && this._holes.length) {
          const XX = this._holes;
          this._holes = this._paths, this._paths = XX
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

    function Tf(XX, RX, CX, fX, aX, nX) {
      const AX = nX.glyphs[XX] || nX.glyphs["?"];
      if (!AX) return null;
      const oX = new Qf(aX);
      if (AX.o) {
        const XX = AX.o.split(" ");
        for (let aX = 0, nX = XX.length; aX < nX;) {
          switch (XX[aX++]) {
            case "m": {
              const nX = parseInt(XX[aX++]) * RX + CX,
                AX = parseInt(XX[aX++]) * RX + fX;
              oX.moveTo(nX, AX);
              break
            }
            case "l": {
              const nX = parseInt(XX[aX++]) * RX + CX,
                AX = parseInt(XX[aX++]) * RX + fX;
              oX.lineTo(nX, AX);
              break
            }
            case "q": {
              const nX = parseInt(XX[aX++]) * RX + CX,
                AX = parseInt(XX[aX++]) * RX + fX,
                iX = parseInt(XX[aX++]) * RX + CX,
                LX = parseInt(XX[aX++]) * RX + fX;
              oX.quadraticCurveTo(iX, LX, nX, AX);
              break
            }
            case "b": {
              const nX = parseInt(XX[aX++]) * RX + CX,
                AX = parseInt(XX[aX++]) * RX + fX,
                iX = parseInt(XX[aX++]) * RX + CX,
                LX = parseInt(XX[aX++]) * RX + fX,
                cX = parseInt(XX[aX++]) * RX + CX,
                dX = parseInt(XX[aX++]) * RX + fX;
              oX.bezierCurveTo(iX, LX, cX, dX, nX, AX);
              break
            }
          }
        }
      }
      return oX.extractHoles(), {
        offsetX: AX.ha * RX,
        shapePath: oX
      }
    }

    function uf(XX, RX, CX, fX) {
      const aX = Array.from(XX),
        nX = RX / fX.resolution,
        AX = (fX.boundingBox.yMax - fX.boundingBox.yMin + fX.underlineThickness) * nX,
        oX = [];
      let iX = 0,
        LX = 0;
      for (let cX = 0; cX < aX.length; cX++) {
        const XX = aX[cX];
        if ("\n" === XX) iX = 0, LX -= AX;
        else {
          const RX = Tf(XX, nX, iX, LX, CX, fX);
          RX && (iX += RX.offsetX, oX.push(RX.shapePath))
        }
      }
      return oX
    }
    class jf {
      static ConvertPoints(XX, RX) {
        if (XX.length && Array.isArray(XX) && "number" === typeof XX[0]) return [XX];
        if (XX.length && Array.isArray(XX[0]) && "number" === typeof XX[0][0]) return XX;
        if (XX.length && !Array.isArray(XX[0]) && XX[0] instanceof vX.r) {
          const RX = [];
          for (let CX = 0; CX < XX.length; CX++) {
            const fX = XX[CX];
            RX.push(fX.x, fX.y, fX.z)
          }
          return [RX]
        }
        if (XX.length > 0 && Array.isArray(XX[0]) && XX[0].length > 0 && XX[0][0] instanceof vX.r) {
          const RX = [],
            CX = XX;
          for (const XX of CX) RX.push(XX.flatMap((XX => [XX.x, XX.y, XX.z])));
          return RX
        }
        if (XX instanceof Float32Array) {
          if (RX?.floatArrayStride) {
            const CX = [],
              fX = 3 * RX.floatArrayStride;
            for (let RX = 0; RX < XX.length; RX += fX) {
              const aX = new Array(fX);
              for (let CX = 0; CX < fX; CX++) aX[CX] = XX[RX + CX];
              CX.push(aX)
            }
            return CX
          }
          return [Array.from(XX)]
        }
        if (XX.length && XX[0] instanceof Float32Array) {
          const RX = [];
          for (const CX of XX) RX.push(Array.from(CX));
          return RX
        }
        return []
      }
      static OmitZeroLengthPredicate(XX, RX, CX) {
        const fX = [];
        return RX.subtract(XX).lengthSquared() > 0 && fX.push([XX, RX]), CX.subtract(RX).lengthSquared() > 0 && fX.push([RX, CX]), XX.subtract(CX).lengthSquared() > 0 && fX.push([CX, XX]), 0 === fX.length ? null : fX
      }
      static OmitDuplicatesPredicate(XX, RX, CX, fX) {
        const aX = [];
        return jf._SearchInPoints(XX, RX, fX) || aX.push([XX, RX]), jf._SearchInPoints(RX, CX, fX) || aX.push([RX, CX]), jf._SearchInPoints(CX, XX, fX) || aX.push([CX, XX]), 0 === aX.length ? null : aX
      }
      static _SearchInPoints(XX, RX, CX) {
        for (const fX of CX)
          for (let CX = 0; CX < fX.length; CX++)
            if (fX[CX]?.equals(XX) && (fX[CX + 1]?.equals(RX) || fX[CX - 1]?.equals(RX))) return !0;
        return !1
      }
      static MeshesToLines(XX, RX) {
        const CX = [];
        for (let fX = 0; fX < XX.length; fX++) {
          const aX = XX[fX],
            nX = aX.getVerticesData(KX.i.PositionKind),
            AX = aX.laX();
          if (nX && AX)
            for (let XX = 0, oX = 0; XX < AX.length; XX++) {
              const iX = 3 * AX[oX++],
                LX = 3 * AX[oX++],
                cX = 3 * AX[oX++],
                dX = new vX.r(nX[iX], nX[iX + 1], nX[iX + 2]),
                hX = new vX.r(nX[LX], nX[LX + 1], nX[LX + 2]),
                PX = new vX.r(nX[cX], nX[cX + 1], nX[cX + 2]);
              if (RX) {
                const oX = RX(dX, hX, PX, CX, XX, iX, aX, fX, nX, AX);
                if (oX)
                  for (const XX of oX) CX.push(XX)
              } else CX.push([dX, hX], [hX, PX], [PX, dX])
            }
        }
        return CX
      }
      static ToVector3Array(XX) {
        if (Array.isArray(XX[0])) {
          const RX = [],
            CX = XX;
          for (const XX of CX) {
            const CX = [];
            for (let RX = 0; RX < XX.length; RX += 3) CX.push(new vX.r(XX[RX], XX[RX + 1], XX[RX + 2]));
            RX.push(CX)
          }
          return RX
        }
        const RX = XX,
          CX = [];
        for (let fX = 0; fX < RX.length; fX += 3) CX.push(new vX.r(RX[fX], RX[fX + 1], RX[fX + 2]));
        return CX
      }
      static ToNumberArray(XX) {
        return XX.flatMap((XX => [XX.x, XX.y, XX.z]))
      }
      static GetPointsCountInfo(XX) {
        const RX = new Array(XX.length);
        let CX = 0;
        for (let fX = XX.length; fX--;) RX[fX] = XX[fX].length / 3, CX += RX[fX];
        return {
          total: CX,
          counts: RX
        }
      }
      static GetLineLength(XX) {
        if (0 === XX.length) return 0;
        let RX;
        RX = "number" === typeof XX[0] ? jf.ToVector3Array(XX) : XX;
        const CX = vX.m.tG[0];
        let fX = 0;
        for (let aX = 0; aX < RX.length - 1; aX++) {
          const XX = RX[aX];
          fX += RX[aX + 1].subtractToRef(XX, CX).length()
        }
        return fX
      }
      static GetLineLengthArray(XX, RX) {
        const CX = RX ? new Float32Array(RX, 0, XX.length / 3) : new Float32Array(XX.length / 3);
        let fX = 0;
        for (let aX = 0, nX = XX.length / 3 - 1; aX < nX; aX++) {
          let RX = XX[3 * aX + 0],
            nX = XX[3 * aX + 1],
            AX = XX[3 * aX + 2];
          RX -= XX[3 * aX + 3], nX -= XX[3 * aX + 4], AX -= XX[3 * aX + 5];
          fX += Math.sqrt(RX * RX + nX * nX + AX * AX), CX[aX + 1] = fX
        }
        return CX
      }
      static SegmentizeSegmentByCount(XX, RX, CX) {
        const fX = [],
          aX = RX.subtract(XX),
          nX = vX.m.tG[0];
        nX.v_(CX);
        const AX = vX.m.tG[1];
        aX.divideToRef(nX, AX);
        let oX = XX.clone();
        fX.push(oX);
        for (let iX = 0; iX < CX; iX++) oX = oX.clone(), fX.push(oX.addInPlace(AX));
        return fX
      }
      static SegmentizeLineBySegmentLength(XX, RX) {
        const CX = XX[0] instanceof vX.r ? jf.GetLineSegments(XX) : "number" === typeof XX[0] ? jf.GetLineSegments(jf.ToVector3Array(XX)) : XX,
          fX = [];
        for (const aX of CX)
          if (aX.length > RX) {
            const XX = jf.SegmentizeSegmentByCount(aX.point1, aX.point2, Math.ceil(aX.length / RX));
            for (const RX of XX) fX.push(RX)
          } else fX.push(aX.point1), fX.push(aX.point2);
        return fX
      }
      static SegmentizeLineBySegmentCount(XX, RX) {
        const CX = "number" === typeof XX[0] ? jf.ToVector3Array(XX) : XX,
          fX = jf.GetLineLength(CX) / RX;
        return jf.SegmentizeLineBySegmentLength(CX, fX)
      }
      static GetLineSegments(XX) {
        const RX = [];
        for (let CX = 0; CX < XX.length - 1; CX++) {
          const fX = XX[CX],
            aX = XX[CX + 1],
            nX = aX.subtract(fX).length();
          RX.push({
            point1: fX,
            point2: aX,
            length: nX
          })
        }
        return RX
      }
      static GetMinMaxSegmentLength(XX) {
        const RX = jf.GetLineSegments(XX).sort((XX => XX.length));
        return {
          min: RX[0].length,
          max: RX[RX.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aX = RX * CX;
        let nX = 0,
          AX = 0;
        const oX = XX.length;
        for (let LX = 0; LX < oX; LX++) {
          if (aX <= nX + XX[LX].length) {
            AX = LX;
            break
          }
          nX += XX[LX].length
        }
        const iX = (aX - nX) / XX[AX].length;
        return XX[AX].point2.subtractToRef(XX[AX].point1, vX.m.tG[0]), vX.m.tG[0].scaleToRef(iX, vX.m.tG[1]), fX || vX.m.tG[1].addInPlace(XX[AX].point1), vX.m.tG[1].clone()
      }
      static GetCircleLinePoints(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / RX;
        const nX = [];
        for (let AX = 0; AX <= RX; AX++) nX.push(new vX.r(Math.cos(AX * aX) * XX, Math.sin(AX * aX) * fX, CX));
        return nX
      }
      static GetBezierLinePoints(XX, RX, CX, fX) {
        return bf.d.CreateQuadraticBezier(XX, RX, CX, fX).getPoints().flatMap((XX => [XX.x, XX.y, XX.z]))
      }
      static GetArrowCap(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [XX.clone(), XX.add(RX.multiplyByFloats(CX, CX, CX))],
          widths: [fX, aX, nX, AX]
        }
      }
      static GetPointsFromText(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const AX = [],
          oX = uf(XX, RX, CX, fX);
        for (const iX of oX) {
          for (const XX of iX.paths) {
            const RX = [],
              CX = XX.getPoints();
            for (const XX of CX) RX.push(XX.x, XX.y, aX);
            AX.push(RX)
          }
          if (nX)
            for (const XX of iX.holes) {
              const RX = [],
                CX = XX.getPoints();
              for (const XX of CX) RX.push(XX.x, XX.y, aX);
              AX.push(RX)
            }
        }
        return AX
      }
      static Color3toRGBAUint8(XX) {
        const RX = new Uint8Array(4 * XX.length);
        for (let CX = 0, fX = 0; CX < XX.length; CX++) RX[fX++] = 255 * XX[CX].r, RX[fX++] = 255 * XX[CX].g, RX[fX++] = 255 * XX[CX].b, RX[fX++] = 255;
        return RX
      }
      static CreateColorsTexture(XX, RX, CX, fX) {
        const aX = fX.gG().getCaps().maxTextureSize ?? 1,
          nX = RX.length > aX ? aX : RX.length,
          AX = Math.ceil(RX.length / aX);
        AX > 1 && (RX = [...RX, ...Array(nX * AX - RX.length).fill(RX[0])]);
        const oX = jf.Color3toRGBAUint8(RX),
          iX = new SX.e(oX, nX, AX, cC.b.TEXTUREFORMAT_RGBA, fX, !1, !0, CX);
        return iX.name = XX, iX
      }
      static PrepareEmptyColorsTexture(XX) {
        if (!ef.EmptyColorsTexture) {
          const RX = new Uint8Array(4);
          ef.EmptyColorsTexture = new SX.e(RX, 1, 1, cC.b.TEXTUREFORMAT_RGBA, XX, !1, !1, SX.e.NEAREST_NEAREST), ef.EmptyColorsTexture.name = "grlEmptyColorsTexture", ef.EmptyColorsTexture.vx.addOnce((() => {
            ef.EmptyColorsTexture = null
          }))
        }
        return ef.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        ef.EmptyColorsTexture?.dispose(), ef.EmptyColorsTexture = null
      }
      static BooleanToNumber(XX) {
        return XX ? 1 : 0
      }
    }
    class Sf extends qX.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class zf extends lX.d {
      isCompatible(XX) {
        return !0
      }
      constructor(XX, RX, CX) {
        CX = CX || {
          color: ef.DEFAULT_COLOR
        };
        const fX = new Sf;
        fX.GREASED_LINE_HAS_COLOR = !!CX.color && !CX.useColors, fX.GREASED_LINE_SIZE_ATTENUATION = CX.sizeAttenuation ?? !1, fX.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === CX.colorDistributionType, fX.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (RX ?? XX.Bx()).useRightHandedSystem, fX.GREASED_LINE_CAMERA_FACING = CX.cameraFacing ?? !0, super(XX, zf.GREASED_LINE_MATERIAL_NAME, 200, fX, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = CX?.forceGLSL || zf.ForceGLSL, this._scene = RX ?? XX.Bx(), this._engine = this._scene.gG(), this._cameraFacing = CX.cameraFacing ?? !0, this.visibility = CX.visibility ?? 1, this.useDash = CX.useDash ?? !1, this.dashRatio = CX.dashRatio ?? .5, this.dashOffset = CX.dashOffset ?? 0, this.width = CX.width ? CX.width : CX.sizeAttenuation ? ef.DEFAULT_WIDTH_ATTENUATED : ef.DEFAULT_WIDTH, this._sizeAttenuation = CX.sizeAttenuation ?? !1, this.colorMode = CX.colorMode ?? 0, this._color = CX.color ?? null, this.useColors = CX.useColors ?? !1, this._colorsDistributionType = CX.colorDistributionType ?? 0, this.colorsSampling = CX.colorsSampling ?? SX.e.NEAREST_NEAREST, this._colors = CX.colors ?? null, this.dashCount = CX.dashCount ?? 1, this.resolution = CX.resolution ?? new vX.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), CX.colorsTexture ? this.colorsTexture = CX.colorsTexture : this._colors ? this.colorsTexture = jf.CreateColorsTexture(`${XX.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? ef.DEFAULT_COLOR, jf.PrepareEmptyColorsTexture(this._scene)), this._engine.vx.add((() => {
          jf.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(XX) {
        XX.push("grl_offsets"), XX.push("grl_widths"), XX.push("grl_colorPointers"), XX.push("grl_counters"), this._cameraFacing ? (XX.push("grl_previousAndSide"), XX.push("grl_nextAndCounters")) : XX.push("grl_slopes")
      }
      getSamplers(XX) {
        XX.push("grl_colors")
      }
      getActiveTextures(XX) {
        this.colorsTexture && XX.push(this.colorsTexture)
      }
      getUniforms() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const RX = [{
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
        return this._cameraFacing && RX.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === XX && RX.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: RX,
          vertex: this._cameraFacing && this._isGLSL(XX) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(XX) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(XX) {
        if (this._cameraFacing) {
          XX.I9("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || XX.I9("viewProjection", this._scene.getTransformMatrix());
          const RX = vX.m.Vector4[0];
          RX.x = this._aspect, RX.y = this._resolution.x, RX.z = this._resolution.y, RX.w = this.width, XX.updateVector4("grl_aspect_resolution_lineWidth", RX)
        }
        const RX = vX.m.Vector4[0];
        RX.x = jf.BooleanToNumber(this.useDash), RX.y = this._dashArray, RX.z = this.dashOffset, RX.w = this.dashRatio, XX.updateVector4("grl_dashOptions", RX);
        const CX = vX.m.Vector4[1];
        CX.x = this.colorMode, CX.y = this.visibility, CX.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, CX.w = jf.BooleanToNumber(this.useColors), XX.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", CX), this._color && XX.updateColor3("grl_singleColor", this._color);
        const fX = this.colorsTexture ?? ef.EmptyColorsTexture;
        XX.setTexture("grl_colors", fX), XX.updateFloat2("grl_textureSize", fX?.getSize().width ?? 1, fX?.getSize().height ?? 1)
      }
      prepareDefines(XX, RX, CX) {
        XX.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, XX.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, XX.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, XX.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = RX.useRightHandedSystem, XX.GREASED_LINE_CAMERA_FACING = this._cameraFacing, XX.GREASED_LINE_USE_OFFSETS = !!CX.offsets
      }
      getClassName() {
        return zf.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(RX) ? function(XX, RX) {
          if ("vertex" === XX) {
            const XX = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return RX && (XX["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), XX
          }
          return "fragment" === XX ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(XX, this._cameraFacing) : function(XX, RX) {
          if ("vertex" === XX) {
            const XX = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return RX && (XX["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), XX
          }
          return "fragment" === XX ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(XX, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(XX) {
        this.setColors(XX)
      }
      setColors(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this._colors?.length ?? 0;
        if (this._colors = XX, null !== XX && 0 !== XX.length) {
          if (!RX || CX)
            if (this.colorsTexture && fX === XX.length && !CX) {
              const RX = jf.Color3toRGBAUint8(XX);
              this.colorsTexture.update(RX)
            } else this.colorsTexture?.dispose(), this.colorsTexture = jf.CreateColorsTexture(`${this._material.name}-colors-texture`, XX, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(XX) {
        this._dashCount = XX, this._dashArray = 1 / XX
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(XX) {
        this._sizeAttenuation = XX, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(XX) {
        this.setColor(XX)
      }
      setColor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== XX || null !== this._color && null === XX ? (this._color = XX, RX || this.markAllDefinesAsDirty()) : this._color = XX
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(XX) {
        this._colorsDistributionType = XX, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(XX) {
        this._aspect = XX.x / XX.y, this._resolution = XX
      }
      serialize() {
        const XX = super.serialize(),
          RX = {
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
        return this._colors && (RX.colors = this._colors), this._color && (RX.color = this._color), XX.greasedLineMaterialOptions = RX, XX
      }
      parse(XX, RX, CX) {
        super.parse(XX, RX, CX);
        const fX = XX.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), fX.color && this.setColor(fX.color, !0), fX.colorDistributionType && (this.colorsDistributionType = fX.colorDistributionType), fX.colors && (this.colors = fX.colors), fX.colorsSampling && (this.colorsSampling = fX.colorsSampling), fX.colorMode && (this.colorMode = fX.colorMode), fX.useColors && (this.useColors = fX.useColors), fX.visibility && (this.visibility = fX.visibility), fX.useDash && (this.useDash = fX.useDash), fX.dashCount && (this.dashCount = fX.dashCount), fX.dashRatio && (this.dashRatio = fX.dashRatio), fX.dashOffset && (this.dashOffset = fX.dashOffset), fX.width && (this.width = fX.width), fX.sizeAttenuation && (this.sizeAttenuation = fX.sizeAttenuation), fX.resolution && (this.resolution = fX.resolution), this.colors ? this.colorsTexture = jf.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, RX) : jf.PrepareEmptyColorsTexture(RX), this.markAllDefinesAsDirty()
      }
      copyTo(XX) {
        const RX = XX;
        RX.colorsTexture?.dispose(), this._colors && (RX.colorsTexture = jf.CreateColorsTexture(`${RX._material.name}-colors-texture`, this._colors, RX.colorsSampling, this._scene)), RX.setColor(this.color, !0), RX.colorsDistributionType = this.colorsDistributionType, RX.colorsSampling = this.colorsSampling, RX.colorMode = this.colorMode, RX.useColors = this.useColors, RX.visibility = this.visibility, RX.useDash = this.useDash, RX.dashCount = this.dashCount, RX.dashRatio = this.dashRatio, RX.dashOffset = this.dashOffset, RX.width = this.width, RX.sizeAttenuation = this.sizeAttenuation, RX.resolution = this.resolution, RX.markAllDefinesAsDirty()
      }
      _isGLSL(XX) {
        return 0 === XX || this._forceGLSL
      }
    }
    zf.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", zf.ForceGLSL = !1;
    var Wf = CX(42381),
      Zf = CX(42393),
      Jf = CX(40274),
      pf = CX(42445),
      Bf = CX(41815);
    class Vf extends pf.r {
      constructor(XX, RX, fX) {
        const aX = RX.gG(),
          nX = aX.isWebGPU && !(fX.forceGLSL || Vf.ForceGLSL),
          AX = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        RX.useRightHandedSystem && AX.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const oX = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        fX.cameraFacing ? (AX.push("GREASED_LINE_CAMERA_FACING"), oX.push("grl_previousAndSide", "grl_nextAndCounters")) : (oX.push("grl_slopes"), oX.push("grl_counters"));
        const iX = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (nX || iX.push("world", "viewProjection", "view", "projection"), super(XX, RX, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: nX ? ["Scene", "Mesh"] : void 0,
            attributes: oX,
            uniforms: iX,
            samplers: nX ? [] : ["grlColors"],
            defines: AX,
            extraInitializationsAsync: async () => {
              nX ? await Promise.all([CX.e(653).then((() => CX(65399))), CX.e(709).then((() => CX(65408)))]) : await Promise.all([CX.e(646).then((() => CX(65413))), CX.e(710).then((() => CX(65415)))])
            },
            shaderLanguage: nX ? 1 : 0
          }), this._color = wX.b.White(), this._colorsDistributionType = 0, this._colorsTexture = null, fX = fX || {
            color: ef.DEFAULT_COLOR
          }, this.visibility = fX.visibility ?? 1, this.useDash = fX.useDash ?? !1, this.dashRatio = fX.dashRatio ?? .5, this.dashOffset = fX.dashOffset ?? 0, this.dashCount = fX.dashCount ?? 1, this.width = fX.width ? fX.width : fX.sizeAttenuation && fX.cameraFacing ? ef.DEFAULT_WIDTH_ATTENUATED : ef.DEFAULT_WIDTH, this.sizeAttenuation = fX.sizeAttenuation ?? !1, this.color = fX.color ?? wX.b.White(), this.useColors = fX.useColors ?? !1, this.colorsDistributionType = fX.colorDistributionType ?? 0, this.colorsSampling = fX.colorsSampling ?? SX.e.NEAREST_NEAREST, this.colorMode = fX.colorMode ?? 0, this._colors = fX.colors ?? null, this._cameraFacing = fX.cameraFacing ?? !0, this.resolution = fX.resolution ?? new vX.n(aX.getRenderWidth(), aX.getRenderHeight()), fX.colorsTexture ? this.colorsTexture = fX.colorsTexture : this._colors ? this.colorsTexture = jf.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, RX) : (this._color = this._color ?? ef.DEFAULT_COLOR, this.colorsTexture = jf.PrepareEmptyColorsTexture(RX)), nX) {
          const XX = new Bf.c;
          XX.setParameters(), XX.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", XX)
        }
        aX.vx.add((() => {
          jf.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== ef.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new vX.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(XX) {
        this.setColors(XX)
      }
      setColors(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this._colors?.length ?? 0;
        if (this._colors = XX, null !== XX && 0 !== XX.length) {
          if (!RX || CX)
            if (this._colorsTexture && fX === XX.length && !CX) {
              const RX = jf.Color3toRGBAUint8(XX);
              this._colorsTexture.update(RX)
            } else this._colorsTexture && this._colorsTexture !== ef.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = jf.CreateColorsTexture(`${this.name}-colors-texture`, XX, this.colorsSampling, this.Bx())
        } else {
          this._colorsTexture && this._colorsTexture !== ef.EmptyColorsTexture && this._colorsTexture.dispose();
          const XX = this.Bx();
          XX && (this.colorsTexture = jf.PrepareEmptyColorsTexture(XX))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(XX) {
        this._colorsTexture = XX, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(XX) {
        this._width = XX, this.setFloat("grlWidth", XX)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(XX) {
        this._useColors = XX, this.setFloat("grlUseColors", jf.BooleanToNumber(XX))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(XX) {
        this._colorsSampling = XX
      }
      get visibility() {
        return this._visibility
      }
      set visibility(XX) {
        this._visibility = XX, this.setFloat("grlVisibility", XX)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(XX) {
        this._useDash = XX, this.setFloat("grlUseDash", jf.BooleanToNumber(XX))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(XX) {
        this._dashOffset = XX, this.setFloat("grlDashOffset", XX)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(XX) {
        this._dashRatio = XX, this.setFloat("grlDashRatio", XX)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(XX) {
        this._dashCount = XX, this._dashArray = 1 / XX, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(XX) {
        this._sizeAttenuation = XX, this.setFloat("grlSizeAttenuation", jf.BooleanToNumber(XX))
      }
      get color() {
        return this._color
      }
      set color(XX) {
        this.setColor(XX)
      }
      setColor(XX) {
        XX = XX ?? ef.DEFAULT_COLOR, this._color = XX, this.setColor3("grlColor", XX)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(XX) {
        this._colorsDistributionType = XX, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(XX) {
        this._colorMode = XX, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(XX) {
        this._resolution = XX, this.setVector2("grlResolution", XX), this.setFloat("grlAspect", XX.x / XX.y)
      }
      serialize() {
        const XX = super.serialize(),
          RX = {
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
        return this._colors && (RX.colors = this._colors), XX.greasedLineMaterialOptions = RX, XX
      }
      parse(XX, RX, CX) {
        const fX = XX.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), fX.color && (this.color = fX.color), fX.colorDistributionType && (this.colorsDistributionType = fX.colorDistributionType), fX.colorsSampling && (this.colorsSampling = fX.colorsSampling), fX.colorMode && (this.colorMode = fX.colorMode), fX.useColors && (this.useColors = fX.useColors), fX.visibility && (this.visibility = fX.visibility), fX.useDash && (this.useDash = fX.useDash), fX.dashCount && (this.dashCount = fX.dashCount), fX.dashRatio && (this.dashRatio = fX.dashRatio), fX.dashOffset && (this.dashOffset = fX.dashOffset), fX.width && (this.width = fX.width), fX.sizeAttenuation && (this.sizeAttenuation = fX.sizeAttenuation), fX.resolution && (this.resolution = fX.resolution), fX.colors ? this.colorsTexture = jf.CreateColorsTexture(`${this.name}-colors-texture`, fX.colors, this.colorsSampling, this.Bx()) : this.colorsTexture = jf.PrepareEmptyColorsTexture(RX), this._cameraFacing = fX.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Mf, Uf, Ff;
    Vf.ForceGLSL = !1,
      function(XX) {
        XX[XX.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", XX[XX.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Mf || (Mf = {})),
      function(XX) {
        XX[XX.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", XX[XX.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", XX[XX.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Uf || (Uf = {})),
      function(XX) {
        XX[XX.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", XX[XX.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", XX[XX.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", XX[XX.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", XX[XX.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Ff || (Ff = {}));
    class xf extends Wf.e {
      constructor(XX, RX, CX) {
        super(XX, RX, null, null, !1, !1), this.name = XX, this._options = CX, this._lazy = !1, this._updatable = !1, this._engine = RX.gG(), this._lazy = CX.lazy ?? !1, this._updatable = CX.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = CX.colorPointers ?? [], this._widths = CX.widths ?? new Array(CX.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(XX) {
        let RX = 0;
        for (const fX of this._points) RX += fX.length;
        const CX = RX / 3 * 2 - this._widths.length;
        for (let fX = 0; fX < CX; fX++) this._widths.push(XX)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.XN && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(XX, RX) {
        for (const CX of XX) this._points.push(CX);
        this._lazy || this.setPoints(this._points, RX)
      }
      dispose(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(XX, RX)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(XX) {
        this._uvs = XX instanceof Float32Array ? XX : new Float32Array(XX), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(XX) {
        this.material instanceof Vf && this.material.setDefine("GREASED_LINE_USE_OFFSETS", XX?.length > 0), this._offsets = XX, this._offsetsBuffer ? this._offsetsBuffer.update(XX) : this._createOffsetsBuffer(XX)
      }
      get widths() {
        return this._widths
      }
      set widths(XX) {
        this._widths = XX, this._lazy || this._widthsBuffer && this._widthsBuffer.update(XX)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(XX) {
        this._colorPointers = XX, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(XX)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof Vf) return this.material;
        const XX = this.material?.pluginManager?.getPlugin(zf.GREASED_LINE_MATERIAL_NAME);
        return XX || void 0
      }
      get points() {
        const XX = [];
        return Jf.e.DeepCopy(this._points, XX), XX
      }
      setPoints(XX, RX) {
        this._points = jf.ConvertPoints(XX, RX?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), RX?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, RX)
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
      serialize(XX) {
        super.serialize(XX), XX.type = this.getClassName(), XX.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new Zf.b;
        return RX.positions = this._vertexPositions, RX.indices = this._indices, RX.uvs = this._uvs, XX && (RX.normals = [], Zf.b.ComputeNormals(this._vertexPositions, this._indices, RX.normals)), RX.applyToMesh(this, this._options.updatable), RX
      }
      _createOffsetsBuffer(XX) {
        const RX = this._scene.gG(),
          CX = new KX.c(RX, XX, this._updatable, 3);
        this.setVerticesBuffer(CX.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = CX
      }
    }
    class yf {
      constructor(XX, RX) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = XX, this.wasAddedByNoopNode = RX
      }
      getIndicesAccessor(XX, RX, CX, fX, aX) {
        return this._indicesAccessorMap.get(XX)?.get(RX)?.get(CX)?.get(fX)?.get(aX)
      }
      setIndicesAccessor(XX, RX, CX, fX, aX, nX) {
        let AX = this._indicesAccessorMap.get(XX);
        AX || (AX = new Map, this._indicesAccessorMap.set(XX, AX));
        let oX = AX.get(RX);
        oX || (oX = new Map, AX.set(RX, oX));
        let iX = oX.get(CX);
        iX || (iX = new Map, oX.set(CX, iX));
        let LX = iX.get(fX);
        LX || (LX = new Map, iX.set(fX, LX)), LX.set(aX, nX)
      }
      pushExportedNode(XX) {
        this._exportedNodes.has(XX) || this._exportedNodes.add(XX)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(XX) {
        return this._vertexBufferViewMap.get(XX)
      }
      setVertexBufferView(XX, RX) {
        this._vertexBufferViewMap.set(XX, RX)
      }
      setRemappedBufferView(XX, RX, CX) {
        this._remappedBufferView.set(XX, new Map), this._remappedBufferView.get(XX).set(RX, CX)
      }
      getRemappedBufferView(XX, RX) {
        return this._remappedBufferView.get(XX)?.get(RX)
      }
      getVertexAccessor(XX, RX, CX) {
        return this._vertexAccessorMap.get(XX)?.get(RX)?.get(CX)
      }
      setVertexAccessor(XX, RX, CX, fX) {
        let aX = this._vertexAccessorMap.get(XX);
        aX || (aX = new Map, this._vertexAccessorMap.set(XX, aX));
        let nX = aX.get(RX);
        nX || (nX = new Map, aX.set(RX, nX)), nX.set(CX, fX)
      }
      hasVertexColorAlpha(XX) {
        return this._vertexMapColorAlpha.get(XX) || !1
      }
      setHasVertexColorAlpha(XX, RX) {
        return this._vertexMapColorAlpha.set(XX, RX)
      }
      getMesh(XX) {
        return this._meshMap.get(XX)
      }
      setMesh(XX, RX) {
        this._meshMap.set(XX, RX)
      }
      bindMorphDataToMesh(XX, RX) {
        const CX = this._meshMorphTargetMap.get(XX) || [];
        this._meshMorphTargetMap.set(XX, CX), -1 === CX.indexOf(RX) && CX.push(RX)
      }
      getMorphTargetsFromMesh(XX) {
        return this._meshMorphTargetMap.get(XX)
      }
    }
    class kf {
      _ApplyExtension(XX, RX, CX, fX) {
        if (CX >= RX.length) return Promise.resolve(XX);
        const aX = fX(RX[CX], XX);
        return aX ? aX.then((async XX => XX ? await this._ApplyExtension(XX, RX, CX + 1, fX) : null)) : this._ApplyExtension(XX, RX, CX + 1, fX)
      }
      _ApplyExtensions(XX, RX) {
        const CX = [];
        for (const fX of kf._ExtensionNames) CX.push(this._extensions[fX]);
        return this._ApplyExtension(XX, CX, 0, RX)
      }
      _extensionsPostExportNodeAsync(XX, RX, CX, fX, aX) {
        return this._ApplyExtensions(RX, ((RX, nX) => RX.postExportNodeAsync && RX.postExportNodeAsync(XX, nX, CX, fX, aX, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(XX, RX, CX) {
        return this._ApplyExtensions(RX, ((RX, fX) => RX.postExportMaterialAsync && RX.postExportMaterialAsync(XX, fX, CX)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        return await Promise.all(kf._ExtensionNames.map((async aX => {
          const nX = this._extensions[aX];
          if (nX.postExportMaterialAdditionalTexturesAsync) {
            const aX = await nX.postExportMaterialAdditionalTexturesAsync(XX, RX, CX);
            fX.push(...aX)
          }
        }))), fX
      }
      _extensionsPostExportTextures(XX, RX, CX) {
        for (const fX of kf._ExtensionNames) {
          const aX = this._extensions[fX];
          aX.postExportTexture && aX.postExportTexture(XX, RX, CX)
        }
      }
      _extensionsPostExportMeshPrimitive(XX) {
        for (const RX of kf._ExtensionNames) {
          const CX = this._extensions[RX];
          CX.postExportMeshPrimitive && CX.postExportMeshPrimitive(XX, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const XX of kf._ExtensionNames) {
          const RX = this._extensions[XX];
          RX.preGenerateBinaryAsync && await RX.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(XX) {
        for (const RX of kf._ExtensionNames) {
          const CX = this._extensions[RX];
          CX.enabled && XX(CX)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((XX => {
          var RX, CX, fX;
          XX.wasUsed && ((RX = this._glTF).extensionsUsed || (RX.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(XX.name) && this._glTF.extensionsUsed.push(XX.name), XX.required && ((CX = this._glTF).extensionsRequired || (CX.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(XX.name) && this._glTF.extensionsRequired.push(XX.name)), (fX = this._glTF).extensions || (fX.extensions = {}), XX.onExporting && XX.onExporting())
        }))
      }
      _loadExtensions() {
        for (const XX of kf._ExtensionNames) {
          const RX = kf._ExtensionFactories[XX](this);
          this._extensions[XX] = RX
        }
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NX.b.LastCreatedScene,
          RX = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${GX.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new VC(this), this._extensions = {}, this._bufferManager = new Cf, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !XX) throw new Error("No scene available to export");
        this._babylonScene = XX, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: XX => XX?.rU?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...RX
        }, this._loadExtensions()
      }
      dispose() {
        for (const XX in this._extensions) {
          this._extensions[XX].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        kf.UnregisterExtension(XX) && aX.Tools.Warn(`Extension with the name ${XX} already exists`), kf._ExtensionFactories[XX] = RX;
        const fX = CX ?? 0;
        kf._ExtensionOrders[XX] = fX;
        let nX = kf._ExtensionNames.length;
        for (let aX = 0; aX < kf._ExtensionNames.length; aX++) {
          const XX = kf._ExtensionNames[aX];
          if (fX < kf._ExtensionOrders[XX]) {
            nX = aX;
            break
          }
        }
        kf._ExtensionNames.splice(nX, 0, XX)
      }
      static UnregisterExtension(XX) {
        if (!kf._ExtensionFactories[XX]) return !1;
        delete kf._ExtensionFactories[XX], delete kf._ExtensionOrders[XX];
        const RX = kf._ExtensionNames.indexOf(XX);
        return -1 !== RX && kf._ExtensionNames.splice(RX, 1), !0
      }
      _generateJSON(XX, RX, CX) {
        const fX = {
          byteLength: XX
        };
        return fX.byteLength && (this._glTF.buffers = [fX]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.fe = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (fX.uri = RX + ".bin"), CX ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(XX) {
        const RX = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const CX = this._generateJSON(RX.byteLength, XX, !0),
          fX = new Blob([RX], {
            type: "application/octet-stream"
          }),
          aX = XX + ".gltf",
          nX = XX + ".bin",
          AX = new LX;
        if (AX.files[aX] = CX, AX.files[nX] = fX, this._imageData)
          for (const oX in this._imageData) AX.files[oX] = this._imageData[oX];
        return AX
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(XX) {
        const RX = XX % 4;
        return 0 === RX ? RX : 4 - RX
      }
      async generateGLBAsync(XX) {
        this._shouldUseGlb = !0;
        const RX = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const CX = this._generateJSON(RX.byteLength),
          fX = XX + ".glb";
        let aX, nX = CX.length;
        if ("undefined" !== typeof TextEncoder) {
          aX = (new TextEncoder).encode(CX), nX = aX.length
        }
        const AX = this._getPadding(nX),
          oX = this._getPadding(RX.byteLength),
          iX = 28 + nX + AX + RX.byteLength + oX,
          cX = new Xf(iX);
        if (cX.writeUInt32(1179937895), cX.writeUInt32(2), cX.writeUInt32(iX), cX.writeUInt32(nX + AX), cX.writeUInt32(1313821514), aX) cX.writeTypedArray(aX);
        else {
          const XX = "_".charCodeAt(0);
          for (let RX = 0; RX < nX; ++RX) {
            const fX = CX.charCodeAt(RX);
            fX != CX.codePointAt(RX) ? cX.writeUInt8(XX) : cX.writeUInt8(fX)
          }
        }
        for (let LX = 0; LX < AX; ++LX) cX.writeUInt8(32);
        cX.writeUInt32(RX.byteLength + oX), cX.writeUInt32(5130562), cX.writeTypedArray(RX);
        for (let LX = 0; LX < oX; ++LX) cX.writeUInt8(0);
        const dX = new LX;
        return dX.files[fX] = new Blob([cX.getOutputData()], {
          type: "application/octet-stream"
        }), dX
      }
      _setNodeTransformation(XX, RX, CX) {
        if (RX.getPivotPoint().equalsWithEpsilon(kC, FC.b) || aX.Tools.Warn("Pivot points are not supported in the glTF serializer"), !RX.position.equalsWithEpsilon(kC, FC.b)) {
          const aX = fX.TmpVectors.tG[0].YV(RX.position);
          CX && IC(aX), XX.translation = aX.CaX()
        }
        RX.qd.equalsWithEpsilon(vC, FC.b) || (XX.scale = RX.qd.CaX());
        const nX = RX.rotationQuaternion?.clone() || fX.Quaternion.FromEulerAngles(RX.rotation.x, RX.rotation.y, RX.rotation.z);
        nX.equalsWithEpsilon(mC, FC.b) || (CX && wC(nX), XX.rotation = nX.normalize().CaX())
      }
      _setCameraTransformation(XX, RX, CX) {
        const aX = fX.TmpVectors.tG[0],
          nX = fX.TmpVectors.Quaternion[0],
          AX = RX.getWorldMatrix();
        if (RX.parent) {
          const XX = RX.parent.getWorldMatrix().invertToRef(fX.TmpVectors.Matrix[0]);
          AX.multiplyToRef(XX, fX.TmpVectors.Matrix[1]).decompose(void 0, nX, aX)
        } else AX.decompose(void 0, nX, aX);
        aX.equalsWithEpsilon(kC, FC.b) || (CX && IC(aX), XX.translation = aX.CaX()), CX && wC(nX), this._babylonScene.useRightHandedSystem || HC(nX), nX.equalsWithEpsilon(mC, FC.b) || (XX.rotation = nX.CaX())
      }
      _listAvailableCameras() {
        for (const XX of this._babylonScene.cameras) {
          const RX = {
            type: XX.mode === ff.c.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (XX.name && (RX.name = XX.name), "perspective" === RX.type) RX.perspective = {
            aspectRatio: XX.gG().getAspectRatio(XX),
            yfov: XX.fovMode === ff.c.FOVMODE_VERTICAL_FIXED ? XX.fov : XX.fov * XX.gG().getAspectRatio(XX),
            znear: XX.minZ,
            zfar: XX.maxZ
          };
          else if ("orthographic" === RX.type) {
            const CX = XX.orthoLeft && XX.orthoRight ? .5 * (XX.orthoRight - XX.orthoLeft) : .5 * XX.gG().getRenderWidth(),
              fX = XX.orthoBottom && XX.orthoTop ? .5 * (XX.orthoTop - XX.orthoBottom) : .5 * XX.gG().getRenderHeight();
            RX.orthographic = {
              xmag: CX,
              ymag: fX,
              znear: XX.minZ,
              zfar: XX.maxZ
            }
          }
          this._camerasMap.set(XX, RX)
        }
      }
      _exportAndAssignCameras() {
        const XX = Array.from(this._camerasMap.values());
        for (const RX of XX) {
          const XX = this._nodesCameraMap.get(RX);
          if (void 0 !== XX) {
            this._cameras.push(RX);
            for (const RX of XX) RX.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const XX of this._babylonScene.skeletons) {
          if (XX.bones.length <= 0) continue;
          const RX = {
            joints: []
          };
          this._skinMap.set(XX, RX)
        }
      }
      _exportAndAssignSkeletons(XX) {
        for (const CX of this._babylonScene.skeletons) {
          if (CX.bones.length <= 0) continue;
          const nX = this._skinMap.get(CX);
          if (void 0 == nX) continue;
          const AX = {};
          let oX = -1;
          for (let XX = 0; XX < CX.bones.length; ++XX) {
            const RX = CX.bones[XX],
              fX = RX.getIndex() ?? XX; - 1 !== fX && (AX[fX] = RX, fX > oX && (oX = fX))
          }
          const iX = [];
          for (let CX = 0; CX <= oX; ++CX) {
            const oX = AX[CX],
              LX = oX.getTransformNode(),
              cX = LX ? this._nodeMap.get(LX) : void 0;
            if (void 0 === cX) {
              aX.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            nX.joints.push(cX);
            const dX = oX.getAbsoluteInverseBindMatrix().clone();
            XX.has(LX) && (RX = dX, xC.invertToRef(fX.TmpVectors.Matrix[0]).multiplyToRef(RX, RX).multiplyToRef(xC, RX)), iX.push(dX)
          }
          const LX = this._nodesSkinMap.get(nX);
          if (nX.joints.length > 0 && void 0 !== LX) {
            const XX = new Float32Array(16 * iX.length);
            iX.forEach(((RX, CX) => {
              XX.set(RX.m, 16 * CX)
            }));
            const RX = this._bufferManager.createBufferView(XX);
            this._accessors.push(this._bufferManager.createAccessor(RX, "MAT4", 5126, iX.length)), nX.inverseBindMatrices = this._accessors.length - 1, this._skins.push(nX);
            const CX = this._skins.length - 1;
            for (const fX of LX) fX.skin = CX
          }
        }
        var RX
      }
      async _exportSceneAsync() {
        const XX = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const RX = this._options.metadataSelector(this._babylonScene.metadata);
          RX && (XX.extras = RX)
        }
        const RX = new Array,
          CX = new Array,
          fX = new Array,
          aX = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let nX;
        if (aX && !this._options.includeCoordinateSystemConversionNodes)
          for (const LX of this._babylonScene.animationGroups)
            for (const XX of LX.targetedAnimations) {
              const RX = XX.target;
              RX instanceof dX.b && !RX.parent && (nX ?? (nX = new Set)).add(RX)
            }
        for (const LX of this._babylonScene.rootNodes) {
          const XX = LX.animations,
            AX = !!XX && XX.length > 0 || nX?.has(LX);
          aX && !this._options.includeCoordinateSystemConversionNodes && yC(LX, this._babylonScene.useRightHandedSystem) && !AX ? fX.push(...LX.getChildren()) : this._babylonScene.useRightHandedSystem ? RX.push(LX) : CX.push(LX)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const AX = new yf(!0, !1);
        XX.nodes.push(...await this._exportNodesAsync(CX, AX));
        const oX = new yf(!1, !1);
        XX.nodes.push(...await this._exportNodesAsync(RX, oX));
        const iX = new yf(!1, !0);
        XX.nodes.push(...await this._exportNodesAsync(fX, iX)), XX.nodes.length && this._scenes.push(XX), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(AX.getNodesSet()), this._babylonScene.animationGroups.length && Pf._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, AX.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(XX) {
        return this._nodeMap.get(XX)
      }
      _getAnimationIndex(XX) {
        return this._animationGroupMap.get(XX)
      }
      _getCameraIndex(XX) {
        const RX = this._camerasMap.get(XX);
        if (!RX) return;
        const CX = this._cameras.indexOf(RX);
        return CX >= 0 ? CX : void 0
      }
      _getMaterialIndex(XX) {
        return this._materialMap.get(XX)
      }
      _getRootIndex(XX, RX) {
        switch (XX) {
          case "nodes":
            return this._getNodeIndex(RX);
          case "animations":
            return this._getAnimationIndex(RX);
          case "cameras":
            return this._getCameraIndex(RX);
          case "materials":
            return this._getMaterialIndex(RX);
          case "meshes": {
            const XX = this._getNodeIndex(RX);
            return void 0 === XX ? void 0 : this._nodes[XX]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(RX)?.index;
          case "images": {
            const XX = this._materialExporter.getTextureInfo(RX)?.index;
            if (void 0 === XX) return;
            const CX = this._textures[XX];
            for (const RX of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const XX = CX?.extensions?.[RX]?.source;
              if ("number" === typeof XX) return XX
            }
            return CX?.source
          }
          case "samplers": {
            const XX = this._materialExporter.getTextureInfo(RX)?.index;
            return void 0 === XX ? void 0 : this._textures[XX]?.sampler
          }
          case "skins": {
            const XX = this._skinMap.get(RX),
              CX = XX ? this._skins.indexOf(XX) : -1;
            return CX >= 0 ? CX : void 0
          }
          case "scenes":
            return RX === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(XX, RX, CX) {
        const fX = this._nodes[XX];
        if (!fX) throw new Error(`Cannot write ${RX}: glTF node ${XX} does not exist.`);
        fX.extensions || (fX.extensions = {}), fX.extensions[RX] = CX
      }
      _shouldExportNode(XX) {
        let RX = this._shouldExportNodeMap.get(XX);
        return void 0 === RX && (RX = this._options.shouldExportNode(XX), this._shouldExportNodeMap.set(XX, RX)), RX
      }
      async _exportNodesAsync(XX, RX) {
        const CX = new Array;
        this._exportBuffers(XX, RX);
        for (const fX of XX) await this._exportNodeAsync(fX, CX, RX);
        return CX
      }
      _collectBuffers(XX, RX, CX, fX, aX) {
        if (this._shouldExportNode(XX) && XX instanceof hX.b && XX.geometry) {
          const nX = XX.geometry.getVertexBuffers();
          if (nX)
            for (const fX in nX) {
              if (!YC(fX)) continue;
              const AX = nX[fX];
              aX.setHasVertexColorAlpha(AX, XX.hasVertexAlpha);
              const oX = AX._buffer,
                iX = RX.get(oX) || [];
              RX.set(oX, iX), -1 === iX.indexOf(AX) && iX.push(AX);
              const LX = CX.get(AX) || [];
              CX.set(AX, LX), -1 === LX.indexOf(XX) && LX.push(XX)
            }
          const AX = XX.morphTargetManager;
          if (AX)
            for (let RX = 0; RX < AX.numTargets; RX++) {
              const CX = AX.getTarget(RX),
                aX = fX.get(CX) || [];
              fX.set(CX, aX), -1 === aX.indexOf(XX) && aX.push(XX)
            }
        }
        for (const nX of XX.getChildren()) this._collectBuffers(nX, RX, CX, fX, aX)
      }
      _exportBuffers(XX, RX) {
        const CX = new Map,
          fX = new Map,
          aX = new Map;
        for (const oX of XX) this._collectBuffers(oX, CX, fX, aX, RX);
        const nX = Array.from(CX.keys());
        for (const oX of nX) {
          const XX = oX.getData();
          if (!XX) throw new Error("Buffer data is not available");
          const aX = CX.get(oX);
          if (!aX) continue;
          const nX = aX[0].byteStride;
          if (aX.some((XX => XX.byteStride !== nX))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const AX = gC(XX).slice();
          for (const RX of aX) {
            const XX = fX.get(RX),
              {
                byteOffset: CX,
                byteStride: aX,
                componentCount: nX,
                type: oX,
                count: iX,
                normalized: LX,
                kind: dX
              } = qC(RX, XX);
            switch (dX) {
              case cX.d.NormalKind:
              case cX.d.TangentKind:
                (0, MC.h)(AX, CX, aX, nX, oX, iX, LX, (XX => {
                  const RX = Math.sqrt(XX[0] * XX[0] + XX[1] * XX[1] + XX[2] * XX[2]);
                  if (RX > 0) {
                    const CX = 1 / RX;
                    XX[0] *= CX, XX[1] *= CX, XX[2] *= CX
                  }
                }));
                break;
              case cX.d.ColorKind: {
                const RX = XX.filter((XX => XX.material instanceof nf.StandardMaterial || null == XX.material)).length;
                if (0 == RX) break;
                if (RX != XX.length) {
                  pX.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                oX == cX.d.UNSIGNED_BYTE && pX.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const fX = new eX.Color3,
                  dX = new eX.d,
                  hX = this._babylonScene.gG().useExactSrgbConversions;
                (0, MC.h)(AX, CX, aX, nX, oX, iX, LX, (XX => {
                  3 === XX.length ? (fX.Qd(XX, 0), fX.toLinearSpaceToRef(fX, hX), fX.toArray(XX, 0)) : (dX.Qd(XX, 0), dX.toLinearSpaceToRef(dX, hX), dX.toArray(XX, 0))
                }))
              }
            }
          }
          if (RX.convertToRightHanded) {
            for (const XX of aX) {
              const RX = fX.get(XX),
                {
                  byteOffset: CX,
                  byteStride: aX,
                  componentCount: nX,
                  type: oX,
                  count: iX,
                  normalized: LX,
                  kind: dX
                } = qC(XX, RX);
              switch (dX) {
                case cX.d.PositionKind:
                case cX.d.NormalKind:
                case cX.d.TangentKind:
                  (0, MC.h)(AX, CX, aX, nX, oX, iX, LX, (XX => {
                    XX[0] = -XX[0]
                  }))
              }
            }
            RX.convertedToRightHandedBuffers.set(oX, AX)
          }
          const iX = this._bufferManager.createBufferView(AX, nX);
          RX.setVertexBufferView(oX, iX);
          const LX = new Map;
          for (const RX of aX) {
            const XX = fX.get(RX),
              {
                kind: CX,
                totalVertices: aX
              } = qC(RX, XX);
            switch (CX) {
              case cX.d.MatricesIndicesKind:
              case cX.d.MatricesIndicesExtraKind:
                if (RX.type == cX.d.FLOAT) {
                  const XX = RX.getFloatData(aX);
                  null !== XX && LX.set(RX, XX)
                }
            }
          }
          0 !== LX.size && pX.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const dX = Array.from(LX.keys());
          for (const CX of dX) {
            const XX = LX.get(CX);
            if (!XX) continue;
            const fX = XX.some((XX => XX >= 256)),
              aX = new(fX ? Uint16Array : Uint8Array)(XX.length);
            for (let RX = 0; RX < XX.length; RX++) aX[RX] = XX[RX];
            const nX = this._bufferManager.createBufferView(aX, 4 * (fX ? 2 : 1));
            RX.setRemappedBufferView(oX, CX, nX)
          }
        }
        const AX = Array.from(aX.keys());
        for (const oX of AX) {
          const XX = aX.get(oX);
          if (!XX) continue;
          const CX = Gf(oX, XX[0], this._bufferManager, this._bufferViews, this._accessors, RX.convertToRightHanded);
          for (const fX of XX) RX.bindMorphDataToMesh(fX, CX)
        }
      }
      async _exportNodeAsync(XX, RX, CX) {
        let fX = this._nodeMap.get(XX);
        if (void 0 !== fX) return void(RX.includes(fX) || RX.push(fX));
        const aX = await this._createNodeAsync(XX, CX);
        if (aX) {
          fX = this._nodes.length, this._nodes.push(aX), this._nodeMap.set(XX, fX), CX.pushExportedNode(XX), RX.push(fX);
          const nX = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            AX = [];
          this._babylonScene.animationGroups.length || (Pf._CreateMorphTargetAnimationFromMorphTargetAnimations(XX, nX, AX, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, CX.convertToRightHanded, this._options.shouldExportAnimation), XX.animations.length && Pf._CreateNodeAnimationFromNodeAnimations(XX, nX, AX, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, CX.convertToRightHanded, this._options.shouldExportAnimation)), nX.channels.length && nX.samplers.length && this._animations.push(nX), AX.forEach((XX => {
            XX.channels.length && XX.samplers.length && this._animations.push(XX)
          }))
        }
        const nX = aX ? [] : RX;
        for (const AX of XX.getChildren()) await this._exportNodeAsync(AX, nX, CX);
        aX && nX.length && (aX.children = nX)
      }
      async _createNodeAsync(XX, RX) {
        if (!this._shouldExportNode(XX)) return null;
        const CX = {};
        if (XX.name && (CX.name = XX.name), XX.metadata) {
          const RX = this._options.metadataSelector(XX.metadata);
          RX && (CX.extras = RX)
        }
        if (XX instanceof dX.b && (this._setNodeTransformation(CX, XX, RX.convertToRightHanded), XX instanceof hX.b)) {
          const fX = XX instanceof PX.b ? XX.saX : XX;
          if (fX.yJ && fX.yJ.length > 0 && (CX.mesh = await this._exportMeshAsync(fX, RX)), XX.skeleton) {
            const RX = this._skinMap.get(XX.skeleton);
            void 0 !== RX && (void 0 === this._nodesSkinMap.get(RX) && this._nodesSkinMap.set(RX, []), this._nodesSkinMap.get(RX)?.push(CX))
          }
        }
        if (XX instanceof UC.e) {
          const fX = this._camerasMap.get(XX);
          if (fX) {
            void 0 === this._nodesCameraMap.get(fX) && this._nodesCameraMap.set(fX, []), this._setCameraTransformation(CX, XX, RX.convertToRightHanded);
            const aX = XX.parent;
            if (null !== aX && OC(XX, aX)) {
              const XX = this._nodeMap.get(aX);
              if (void 0 !== XX) {
                const RX = this._nodes[XX];
                return sC(CX, RX), this._nodesCameraMap.get(fX)?.push(RX), null
              }
            }
            this._nodesCameraMap.get(fX)?.push(CX)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", CX, XX, this._nodeMap, RX.convertToRightHanded) ? CX : (pX.e.Warn(`Not exporting node ${XX.name}`), null)
      }
      _exportIndices(XX, RX, CX, fX, aX, AX, oX, iX, LX) {
        let cX = null;
        LX.mode = function(XX) {
          switch (XX) {
            case nX.e.TriangleFillMode:
              return 4;
            case nX.e.TriangleStripDrawMode:
              return 5;
            case nX.e.TriangleFanDrawMode:
              return 6;
            case nX.e.PointListDrawMode:
            case nX.e.PointFillMode:
              return 0;
            case nX.e.LineLoopDrawMode:
              return 2;
            case nX.e.LineListDrawMode:
              return 1;
            case nX.e.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${XX}`)
        }(AX);
        const dX = oX !== nX.e.CounterClockWiseSideOrientation && function(XX) {
          switch (XX) {
            case nX.e.TriangleFillMode:
            case nX.e.TriangleStripDrawMode:
            case nX.e.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(AX);
        if (dX) {
          if (AX === nX.e.TriangleStripDrawMode || AX === nX.e.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const oX = RX ? new Uint32Array(fX) : new Uint16Array(fX);
          if (XX)
            for (let RX = 0; RX + 2 < fX; RX += 3) oX[RX] = XX[CX + RX] + aX, oX[RX + 1] = XX[CX + RX + 2] + aX, oX[RX + 2] = XX[CX + RX + 1] + aX;
          else
            for (let XX = 0; XX + 2 < fX; XX += 3) oX[XX] = XX, oX[XX + 1] = XX + 2, oX[XX + 2] = XX + 1;
          cX = oX
        } else if (XX && 0 !== aX) {
          const nX = RX ? new Uint32Array(fX) : new Uint16Array(fX);
          for (let RX = 0; RX < fX; RX++) nX[RX] = XX[CX + RX] + aX;
          cX = nX
        } else XX && (cX = function(XX, RX, CX, fX) {
          let aX = XX;
          return 0 === RX && CX === XX.length || (aX = Array.isArray(XX) ? XX.slice(RX, RX + CX) : XX.subarray(RX, RX + CX)), aX instanceof Int32Array ? new Uint32Array(aX.buffer, aX.byteOffset, aX.length) : Array.isArray(aX) ? fX ? new Uint32Array(aX) : new Uint16Array(aX) : aX
        }(XX, CX, fX, RX));
        if (cX) {
          let nX = iX.getIndicesAccessor(XX, CX, fX, aX, dX);
          if (void 0 === nX) {
            const AX = this._bufferManager.createBufferView(cX),
              oX = RX ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(AX, "SCALAR", oX, fX, 0)), nX = this._accessors.length - 1, iX.setIndicesAccessor(XX, CX, fX, aX, dX, nX)
          }
          LX.indices = nX
        }
      }
      _exportVertexBuffer(XX, RX, CX, fX, aX, nX) {
        const AX = XX.getKind();
        if (!YC(AX)) return;
        if (AX.startsWith("uv") && !this._options.exportUnusedUVs && (!RX || !this._materialNeedsUVsSet.has(RX))) return;
        let oX = aX.getVertexAccessor(XX, CX, fX);
        if (void 0 === oX) {
          const RX = aX.convertedToRightHandedBuffers.get(XX._buffer) || XX._buffer.getData(),
            nX = AX === cX.d.PositionKind ? function(XX, RX, CX, fX) {
              const {
                byteOffset: aX,
                byteStride: nX,
                type: AX,
                normalized: oX
              } = RX, iX = RX.getSize(), LX = new Array(iX).fill(1 / 0), cX = new Array(iX).fill(-1 / 0);
              return (0, MC.h)(XX, aX + CX * nX, nX, iX, AX, fX * iX, oX, (XX => {
                for (let RX = 0; RX < iX; RX++) LX[RX] = Math.min(LX[RX], XX[RX]), cX[RX] = Math.max(cX[RX], XX[RX])
              })), {
                min: LX,
                max: cX
              }
            }(RX, XX, CX, fX) : void 0,
            iX = (AX === cX.d.MatricesIndicesKind || AX === cX.d.MatricesIndicesExtraKind) && XX.type === cX.d.FLOAT,
            LX = iX ? cX.d.UNSIGNED_BYTE : XX.type,
            dX = iX ? void 0 : XX.normalized,
            hX = iX ? aX.getRemappedBufferView(XX._buffer, XX) : aX.getVertexBufferView(XX._buffer),
            PX = XX.byteOffset + CX * XX.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(hX, function(XX, RX) {
            if (XX == cX.d.ColorKind) return RX ? "VEC4" : "VEC3";
            switch (XX) {
              case cX.d.PositionKind:
              case cX.d.NormalKind:
                return "VEC3";
              case cX.d.TangentKind:
              case cX.d.MatricesIndicesKind:
              case cX.d.MatricesIndicesExtraKind:
              case cX.d.MatricesWeightsKind:
              case cX.d.MatricesWeightsExtraKind:
                return "VEC4";
              case cX.d.UVKind:
              case cX.d.UV2Kind:
              case cX.d.UV3Kind:
              case cX.d.UV4Kind:
              case cX.d.UV5Kind:
              case cX.d.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${XX}`)
          }(AX, aX.hasVertexColorAlpha(XX)), LX, fX, PX, nX, dX)), oX = this._accessors.length - 1, aX.setVertexAccessor(XX, CX, fX, oX)
        }
        nX.attributes[function(XX) {
          switch (XX) {
            case cX.d.PositionKind:
              return "POSITION";
            case cX.d.NormalKind:
              return "NORMAL";
            case cX.d.TangentKind:
              return "TANGENT";
            case cX.d.ColorKind:
              return "COLOR_0";
            case cX.d.UVKind:
              return "TEXCOORD_0";
            case cX.d.UV2Kind:
              return "TEXCOORD_1";
            case cX.d.UV3Kind:
              return "TEXCOORD_2";
            case cX.d.UV4Kind:
              return "TEXCOORD_3";
            case cX.d.UV5Kind:
              return "TEXCOORD_4";
            case cX.d.UV6Kind:
              return "TEXCOORD_5";
            case cX.d.MatricesIndicesKind:
              return "JOINTS_0";
            case cX.d.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case cX.d.MatricesWeightsKind:
              return "WEIGHTS_0";
            case cX.d.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${XX}`)
        }(AX)] = oX
      }
      async _exportMaterialAsync(XX, RX, CX, fX) {
        let aX = this._materialMap.get(XX);
        if (void 0 === aX) {
          const fX = RX && Object.keys(RX).some((XX => XX.startsWith("uv")));
          if ((XX = XX instanceof af.c ? XX.nXX[CX.materialIndex] : XX) instanceof SR) aX = await this._materialExporter.exportPBRMaterialAsync(XX, fX);
          else if (XX instanceof nf.StandardMaterial) aX = await this._materialExporter.exportStandardMaterialAsync(XX, fX);
          else {
            if (!(XX instanceof tR)) return void pX.e.Warn(`Unsupported material '${XX.name}' with type ${XX.getClassName()}`);
            aX = await this._materialExporter.exportOpenPBRMaterialAsync(XX, fX)
          }
          this._materialMap.set(XX, aX)
        }
        fX.material = aX
      }
      async _exportMeshAsync(XX, RX) {
        let CX = RX.getMesh(XX);
        if (void 0 !== CX) return CX;
        const fX = {
          primitives: []
        };
        CX = this._meshes.length, this._meshes.push(fX), RX.setMesh(XX, CX);
        const aX = XX.isUnIndexed ? null : XX.laX(),
          AX = XX.geometry?.getVertexBuffers(),
          oX = RX.getMorphTargetsFromMesh(XX),
          iX = XX instanceof Nf.d,
          LX = XX instanceof xf,
          cX = XX.yJ;
        if (AX && cX && cX.length > 0)
          for (const dX of cX) {
            const CX = {
                attributes: {}
              },
              cX = dX.RN() || this._babylonScene.defaultMaterial;
            if (LX) {
              const RX = {
                  name: cX.name
                },
                fX = XX,
                aX = eX.Color3.White(),
                nX = fX.material?.alpha ?? 1,
                AX = fX.greasedLineMaterial?.color ?? aX;
              (!AX.equalsWithEpsilon(aX, FC.b) || nX < 1) && (RX.pbrMetallicRoughness = {
                baseColorFactor: [...AX.CaX(), nX]
              }), this._materials.push(RX), CX.material = this._materials.length - 1
            } else if (iX) {
              const RX = {
                  name: cX.name
                },
                fX = XX;
              (!fX.color.equalsWithEpsilon(eX.Color3.White(), FC.b) || fX.alpha < 1) && (RX.pbrMetallicRoughness = {
                baseColorFactor: [...fX.color.CaX(), fX.alpha]
              }), this._materials.push(RX), CX.material = this._materials.length - 1
            } else await this._exportMaterialAsync(cX, AX, dX, CX);
            const hX = iX || LX ? nX.e.LineListDrawMode : XX.overrideRenderingFillMode ?? cX.fillMode;
            let PX = cX._getEffectiveOrientation(XX);
            RX.wasAddedByNoopNode && !XX.Bx().useRightHandedSystem && (PX = PX === nX.e.ClockWiseSideOrientation ? nX.e.CounterClockWiseSideOrientation : nX.e.ClockWiseSideOrientation), this._exportIndices(aX, aX ? (0, MC.b)(aX, dX.indexCount, dX.indexStart, dX.verticesStart) : dX.verticesCount > 65535, aX ? dX.indexStart : dX.verticesStart, aX ? dX.indexCount : dX.verticesCount, -dX.verticesStart, hX, PX, RX, CX);
            for (const XX of Object.values(AX)) this._exportVertexBuffer(XX, cX, dX.verticesStart, dX.verticesCount, RX, CX);
            if (oX) {
              CX.targets = [];
              for (const XX of oX) CX.targets.push(XX.attributes)
            }
            fX.primitives.push(CX), this._extensionsPostExportMeshPrimitive(CX)
          }
        if (oX) {
          fX.weights = [], fX.extras || (fX.extras = {}), fX.extras.targetNames = [];
          for (const XX of oX) fX.weights.push(XX.influence), fX.extras.targetNames.push(XX.name)
        }
        return CX
      }
    }
    kf._ExtensionNames = new Array, kf._ExtensionFactories = {}, kf._ExtensionOrders = {};
    class mf {
      static async GLTFAsync(XX, RX, CX) {
        CX && CX.exportWithoutWaitingForScene || await XX.whenReadyAsync();
        const fX = new kf(XX, CX),
          aX = await fX.generateGLTFAsync(RX.replace(/\.[^/.]+$/, ""));
        return fX.dispose(), aX
      }
      static async GLBAsync(XX, RX, CX) {
        CX && CX.exportWithoutWaitingForScene || await XX.whenReadyAsync();
        const fX = new kf(XX, CX),
          aX = await fX.generateGLBAsync(RX.replace(/\.[^/.]+$/, ""));
        return fX.dispose(), aX
      }
    }
    const vf = "EXT_mesh_gpu_instancing";

    function Kf(XX, RX) {
      const CX = new Float32Array(3 * RX);
      for (let fX = 0; fX < RX; fX++) CX[3 * fX + 0] = XX[4 * fX + 0], CX[3 * fX + 1] = XX[4 * fX + 1], CX[3 * fX + 2] = XX[4 * fX + 2];
      return CX
    }
    class qf {
      constructor(XX) {
        this.name = vf, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(XX, RX, CX, fX, aX, nX) {
        return await new Promise((XX => {
          if (RX && CX instanceof Wf.e && CX.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const XX = vX.r.Zero(),
              fX = vX.f.Identity(),
              AX = vX.r.One(),
              oX = CX.thinInstanceGetWorldMatrices(),
              iX = vX.m.tG[2],
              LX = vX.m.Quaternion[1],
              cX = vX.m.tG[3];
            let dX = !1,
              hX = !1,
              PX = !1;
            const GX = new Float32Array(3 * CX.Z8),
              NX = new Float32Array(4 * CX.Z8),
              eX = new Float32Array(3 * CX.Z8);
            let bX = 0;
            for (const RX of oX) RX.decompose(cX, LX, iX), aX && (IC(iX), wC(LX)), GX.set(iX.CaX(), 3 * bX), NX.set(LX.normalize().CaX(), 4 * bX), eX.set(cX.CaX(), 3 * bX), dX = dX || !iX.equalsWithEpsilon(XX), hX = hX || !LX.equalsWithEpsilon(fX), PX = PX || !cX.equalsWithEpsilon(AX), bX++;
            const QX = {
              attributes: {}
            };
            dX && (QX.attributes.TRANSLATION = this._buildAccessor(GX, "VEC3", CX.Z8, nX)), hX && (QX.attributes.ROTATION = this._buildAccessor(NX, "VEC4", CX.Z8, nX)), PX && (QX.attributes.SCALE = this._buildAccessor(eX, "VEC3", CX.Z8, nX));
            let TX = CX._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (TX) {
              const XX = CX.Z8,
                RX = "VEC3";
              CX.hasVertexAlpha && TX.length === 4 * XX ? (this._instanceColorWarned || (pX.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), TX = Kf(TX, XX)) : TX.length === 4 * XX && (TX = Kf(TX, XX)), TX.length === 3 * XX && (QX.attributes._COLOR_0 = this._buildAccessor(TX, RX, XX, nX))
            }
            RX.extensions = RX.extensions || {}, RX.extensions[vf] = QX
          }
          XX(RX)
        }))
      }
      _buildAccessor(XX, RX, CX, fX) {
        const aX = fX.createBufferView(XX),
          nX = fX.createAccessor(aX, RX, 5126, CX);
        return this._exporter._accessors.push(nX), this._exporter._accessors.length - 1
      }
    }
    let lf = !1;

    function Yf() {
      lf || (lf = !0, kf.RegisterExtension(vf, (XX => new qf(XX))))
    }
    CX(42455);
    Yf();
    var Df = CX(54251);

    function If(XX, RX, CX, fX) {
      const aX = XX;
      let nX = null,
        AX = null,
        oX = null,
        iX = null;
      const LX = {},
        cX = RX.find((XX => "POSITION" === XX.dracoName));
      if (!cX) throw new Error("Draco: Missing position attribute for encoding.");
      if (!CX) {
        const XX = cX.data.length / cX.size;
        CX = new(XX > 65535 ? Uint32Array : Uint16Array)(XX);
        for (let RX = 0; RX < XX; RX++) CX[RX] = RX
      }
      try {
        nX = new aX.Encoder, AX = new aX.MeshBuilder, oX = new aX.Mesh, AX.AddFacesToMesh(oX, CX.length / 3, CX);
        const XX = new Map([
          [Float32Array, (XX, RX, CX, fX, aX, nX) => XX.AddFloatAttribute(RX, CX, fX, aX, nX)],
          [Uint32Array, (XX, RX, CX, fX, aX, nX) => XX.AddUInt32Attribute(RX, CX, fX, aX, nX)],
          [Uint16Array, (XX, RX, CX, fX, aX, nX) => XX.AddUInt16Attribute(RX, CX, fX, aX, nX)],
          [Uint8Array, (XX, RX, CX, fX, aX, nX) => XX.AddUInt8Attribute(RX, CX, fX, aX, nX)],
          [Int32Array, (XX, RX, CX, fX, aX, nX) => XX.AddInt32Attribute(RX, CX, fX, aX, nX)],
          [Int16Array, (XX, RX, CX, fX, aX, nX) => XX.AddInt16Attribute(RX, CX, fX, aX, nX)],
          [Int8Array, (XX, RX, CX, fX, aX, nX) => XX.AddInt8Attribute(RX, CX, fX, aX, nX)]
        ]);
        for (const CX of RX) {
          CX.data instanceof Uint8ClampedArray && (CX.data = new Uint8Array(CX.data));
          const RX = XX.get(CX.data.constructor),
            iX = CX.data.length / CX.size;
          LX[CX.kind] = RX(AX, oX, aX[CX.dracoName], iX, CX.size, CX.data), fX.quantizationBits && fX.quantizationBits[CX.dracoName] && nX.SetAttributeQuantization(aX[CX.dracoName], fX.quantizationBits[CX.dracoName])
        }
        fX.method && nX.SetEncodingMethod(aX[fX.method]), void 0 !== fX.encodeSpeed && void 0 !== fX.decodeSpeed && nX.SetSpeedOptions(fX.encodeSpeed, fX.decodeSpeed), iX = new aX.DracoInt8Array;
        const cX = nX.EncodeMeshToDracoBuffer(oX, iX);
        if (cX <= 0) throw new Error("Draco: Failed to encode.");
        const dX = new Int8Array(cX);
        for (let RX = 0; RX < cX; RX++) dX[RX] = iX.GetValue(RX);
        return {
          data: dX,
          attributeIds: LX
        }
      } finally {
        oX && aX.destroy(oX), AX && aX.destroy(AX), nX && aX.destroy(nX), iX && aX.destroy(iX)
      }
    }

    function wf() {
      let XX;
      onmessage = RX => {
        const CX = RX.data;
        switch (CX.id) {
          case "init": {
            CX.url && importScripts(CX.url);
            const RX = CX.wasmBinary ? {
              wasmBinary: CX.wasmBinary
            } : {};
            XX = DracoEncoderModule(RX), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!XX) throw new Error("Draco: Encoder module is not available.");
            XX.then((XX => {
              const RX = If(XX, CX.attributes, CX.indices, CX.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: RX
              }, RX ? [RX.data.buffer] : void 0)
            })).catch((XX => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: XX.message
              })
            }))
        }
      }
    }
    class Hf {
      constructor(XX) {
        if (XX.workerPool) return void(this._workerPoolPromise = Promise.resolve(XX.workerPool));
        const RX = XX.wasmBinary,
          CX = XX.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          fX = CX && "function" === typeof Worker && "function" === typeof URL,
          aX = fX || !XX.jsModule,
          nX = XX.wasmUrl && XX.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: aX ? WR.h.GetBabylonScriptURL(XX.wasmUrl, !0) : "",
            wasmBinaryPromise: RX ? Promise.resolve(RX) : WR.h.LoadFileAsync(WR.h.GetBabylonScriptURL(XX.wasmBinaryUrl, !0))
          } : {
            url: aX ? WR.h.GetBabylonScriptURL(XX.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        fX ? this._workerPoolPromise = nX.wasmBinaryPromise.then((XX => {
          const RX = this._getWorkerContent(),
            fX = URL.createObjectURL(new Blob([RX], {
              type: "application/javascript"
            }));
          return new Df.c(CX, (() => async function(XX, RX, CX) {
            return await new Promise(((fX, aX) => {
              const nX = RX => {
                  XX.removeEventListener("error", nX), XX.removeEventListener("message", AX), aX(RX)
                },
                AX = RX => {
                  "initDone" === RX.data.id && (XX.removeEventListener("error", nX), XX.removeEventListener("message", AX), fX(XX))
                };
              if (XX.addEventListener("error", nX), XX.addEventListener("message", AX), RX) {
                const fX = RX.slice(0);
                XX.postMessage({
                  id: "init",
                  url: CX,
                  wasmBinary: fX
                }, [fX])
              } else XX.postMessage({
                id: "init",
                url: CX
              })
            }))
          }(new Worker(fX), XX, nX.url)))
        })) : this._modulePromise = nX.wasmBinaryPromise.then((async RX => {
          if (!this._isModuleAvailable() && !XX.jsModule) {
            if (!nX.url) throw new Error("Draco codec module is not available");
            await WR.h.LoadBabylonScriptAsync(nX.url)
          }
          return await this._createModuleAsync(RX, XX.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((XX => {
          XX.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function sf() {
      const XX = XX => !!XX && "object" === typeof XX;
      for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
      return CX.reduce(((RX, CX) => {
        const fX = Object.keys(CX);
        for (const aX of fX) {
          const fX = RX[aX],
            nX = CX[aX];
          Array.isArray(fX) && Array.isArray(nX) ? RX[aX] = fX.concat(nX) : XX(fX) && XX(nX) ? RX[aX] = sf(fX, nX) : RX[aX] = nX
        }
        return RX
      }), {})
    }

    function Of(XX) {
      return XX === KX.i.PositionKind ? "POSITION" : XX === KX.i.NormalKind ? "NORMAL" : XX === KX.i.ColorKind ? "COLOR" : XX.startsWith(KX.i.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const gf = {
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
    class Ef extends Hf {
      static get DefaultAvailable() {
        return !!((XX = Ef.DefaultConfiguration).wasmUrl && (XX.wasmBinary || XX.wasmBinaryUrl) && "object" === typeof WebAssembly || XX.fallbackUrl);
        var XX
      }
      static get Default() {
        return Ef._Default ?? (Ef._Default = new Ef), Ef._Default
      }
      static ResetDefault(XX) {
        Ef._Default && (XX || Ef._Default.dispose(), Ef._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(XX, RX) {
        return {
          module: await (RX || DracoEncoderModule)({
            wasmBinary: XX
          })
        }
      }
      _getWorkerContent() {
        return `${If}(${wf})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ef.DefaultConfiguration)
      }
      async _encodeAsync(XX, RX, CX) {
        const fX = CX ? sf(gf, CX) : gf;
        if (this._workerPoolPromise) {
          const CX = await this._workerPoolPromise;
          return await new Promise(((aX, nX) => {
            CX.push(((CX, AX) => {
              const oX = XX => {
                  CX.removeEventListener("error", oX), CX.removeEventListener("message", iX), nX(XX), AX()
                },
                iX = XX => {
                  "encodeMeshSuccess" === XX.data.id ? (CX.removeEventListener("error", oX), CX.removeEventListener("message", iX), aX(XX.data.encodedMeshData), AX()) : "encodeMeshError" === XX.data.id && (CX.removeEventListener("error", oX), CX.removeEventListener("message", iX), nX(new Error(XX.data.errorMessage)), AX())
                };
              CX.addEventListener("error", oX), CX.addEventListener("message", iX);
              const LX = [];
              for (const RX of XX) LX.push(RX.data.buffer);
              RX && LX.push(RX.buffer), CX.postMessage({
                id: "encodeMesh",
                attributes: XX,
                indices: RX,
                options: fX
              }, LX)
            }))
          }))
        }
        if (this._modulePromise) {
          return If((await this._modulePromise).module, XX, RX, fX)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(XX, RX) {
        if (0 == XX.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        XX instanceof Wf.e && XX.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === RX?.method && (pX.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), RX.method = "MESH_SEQUENTIAL_ENCODING");
        const CX = function(XX) {
            let RX = XX.laX(void 0, !0);
            return !RX || RX instanceof Uint32Array || RX instanceof Uint16Array || (RX = ((0, MC.b)(RX, RX.length) ? Uint32Array : Uint16Array).from(RX)), RX
          }(XX),
          fX = function(XX, RX) {
            const CX = [];
            for (const fX of XX.getVerticesDataKinds()) {
              if (RX?.includes(fX)) {
                if (fX === KX.i.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const aX = XX.getVertexBuffer(fX),
                nX = aX.getSize(),
                AX = (0, MC.s)(aX.getData(), nX, aX.type, aX.byteOffset, aX.byteStride, XX.getTotalVertices(), !0);
              CX.push({
                kind: fX,
                dracoName: Of(fX),
                size: nX,
                data: AX
              })
            }
            return CX
          }(XX, RX?.excludedAttributes);
        return await this._encodeAsync(fX, CX, RX)
      }
    }
    Ef.DefaultConfiguration = {
      wasmUrl: `${WR.h._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${WR.h._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${WR.h._DefaultCdnUrl}/draco_encoder.js`
    }, Ef._Default = null;
    const tf = "KHR_draco_mesh_compression";
    class rf {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(XX) {
        this.name = tf, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === XX.options.meshCompressionMethod && Ef.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(XX, RX, CX) {
        if (!this.enabled) return;
        if (4 !== XX.mode && 5 !== XX.mode) return void pX.e.Warn("Cannot compress primitive with mode " + XX.mode + ".");
        const fX = [],
          aX = [];
        let nX = null;
        if (void 0 !== XX.indices) {
          const AX = CX[XX.indices],
            oX = RX.getBufferView(AX);
          nX = RX.getData(oX).slice(), fX.push(oX), aX.push(AX)
        }
        const AX = [];
        for (const [cX, dX] of Object.entries(XX.attributes)) {
          const XX = CX[dX],
            nX = RX.getBufferView(XX),
            iX = lC(XX.type),
            LX = (0, MC.s)(RX.getData(nX), iX, XX.componentType, XX.byteOffset || 0, nX.byteStride || (0, MC.q)(XX.componentType) * iX, XX.count, !0);
          AX.push({
            kind: cX,
            dracoName: (oX = cX, "POSITION" === oX ? "POSITION" : "NORMAL" === oX ? "NORMAL" : oX.startsWith("COLOR") ? "COLOR" : oX.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: lC(XX.type),
            data: LX
          }), fX.push(nX), aX.push(XX)
        }
        var oX;
        const iX = {
            method: XX.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          LX = Ef.Default._encodeAsync(AX, nX, iX).then((CX => {
            const nX = {
                bufferView: -1,
                attributes: CX.attributeIds
              },
              AX = RX.createBufferView(CX.data);
            RX.setBufferView(nX, AX);
            for (const XX of fX) this._bufferViewsUsed.add(XX);
            for (const XX of aX) this._accessorsUsed.add(XX);
            XX.extensions || (XX.extensions = {}), XX.extensions[tf] = nX
          })).catch((XX => {
            pX.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + XX.message)
          }));
        this._encodePromises.push(LX), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(XX) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((RX => {
          XX.getPropertiesWithBufferView(RX).every((XX => this._accessorsUsed.has(XX))) && XX.removeBufferView(RX)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let Xa = !1;

    function Ra() {
      Xa || (Xa = !0, kf.RegisterExtension(tf, (XX => new rf(XX))))
    }
    Ra();
    var Ca = CX(53947);
    const fa = "KHR_lights_punctual",
      aa = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      na = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Aa = vX.r.Backward();
    class oa {
      constructor(XX) {
        this.name = fa, this.enabled = !0, this.required = !1, this._exporter = XX
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[fa] = this._lights
      }
      async postExportNodeAsync(XX, RX, CX, fX, aX) {
        return await new Promise((nX => {
          if (!(CX instanceof hf.b)) return void nX(RX);
          const AX = CX.getTypeID() == hf.b.LIGHTTYPEID_POINTLIGHT ? "point" : CX.getTypeID() == hf.b.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : CX.getTypeID() == hf.b.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!AX || !(CX instanceof Ca.c)) return pX.e.Warn(`${XX}: Light ${CX.name} is not supported in ${fa}`), void nX(RX);
          if (CX.falloffType !== hf.b.FALLOFF_GLTF && pX.e.Warn(`${XX}: Light falloff for ${CX.name} does not match the ${fa} specification!`), !CX.position.coX(0, 0, 0)) {
            const XX = vX.m.tG[0].YV(CX.position);
            aX && IC(XX), RX.translation = XX.CaX()
          }
          if ("point" !== AX) {
            const XX = CX.direction.normalizeToRef(vX.m.tG[0]);
            aX && IC(XX);
            const fX = vX.f.FromUnitVectorsToRef(Aa, XX, vX.m.Quaternion[0]);
            vX.f.IsIdentity(fX) || (RX.rotation = fX.CaX())
          }
          const oX = {
            type: AX,
            name: CX.name,
            color: CX.diffuse.CaX(),
            intensity: CX.intensity,
            range: CX.range
          };
          if (EC(oX, aa), "spot" === AX) {
            const XX = CX;
            oX.spot = {
              innerConeAngle: XX.innerAngle / 2,
              outerConeAngle: XX.angle / 2
            }, EC(oX.spot, na)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(oX);
          const iX = {
              light: this._lights.lights.length - 1
            },
            LX = CX.parent;
          if (LX && OC(CX, LX)) {
            const XX = fX.get(LX);
            if (XX) {
              const CX = this._exporter._nodes[XX];
              return sC(RX, CX), CX.extensions || (CX.extensions = {}), CX.extensions[fa] = iX, void nX(null)
            }
          }
          RX.extensions || (RX.extensions = {}), RX.extensions[fa] = iX, nX(RX)
        }))
      }
    }
    let ia = !1;

    function La() {
      ia || (ia = !0, kf.RegisterExtension(fa, (XX => new oa(XX))))
    }
    La();
    const ca = "KHR_interactivity";
    class da {
      constructor(XX) {
        this._exporter = XX, this.name = ca, this.enabled = !!XX.options.khrInteractivity, this.required = XX.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var XX, RX, CX;
        const fX = this._exporter.options.khrInteractivity;
        if (!fX) return;
        const aX = fX.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: XX => this._exporter._getNodeIndex(XX),
          getAnimationIndex: XX => this._exporter._getAnimationIndex(XX),
          getCameraIndex: XX => this._exporter._getCameraIndex(XX),
          getMaterialIndex: XX => this._exporter._getMaterialIndex(XX),
          getRootIndex: (XX, RX) => this._exporter._getRootIndex(XX, RX),
          setNodeExtension: (XX, RX, CX) => this._exporter._setNodeExtension(XX, RX, CX)
        });
        this._exporter._glTF.extensions[ca] = aX;
        for (const nX of fX.additionalExtensionsUsed)(XX = this._exporter._glTF).extensionsUsed || (XX.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(nX) && this._exporter._glTF.extensionsUsed.push(nX);
        for (const nX of fX.additionalExtensionsRequired)(RX = this._exporter._glTF).extensionsUsed || (RX.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(nX) && this._exporter._glTF.extensionsUsed.push(nX), (CX = this._exporter._glTF).extensionsRequired || (CX.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(nX) && this._exporter._glTF.extensionsRequired.push(nX)
      }
    }
    let ha = !1;

    function Pa() {
      ha || (ha = !0, kf.RegisterExtension(ca, (XX => new da(XX)), 200))
    }
    Pa();
    const Ga = "EXT_lights_area",
      Na = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      ea = {
        aspect: 1
      },
      ba = vX.r.Backward();
    class Qa {
      constructor(XX) {
        this.name = Ga, this.enabled = !0, this.required = !1, this._exporter = XX
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Ga] = this._lights
      }
      async postExportNodeAsync(XX, RX, CX, fX, aX) {
        return await new Promise((nX => {
          if (!(CX instanceof hf.b)) return void nX(RX);
          const AX = CX.getTypeID() == hf.b.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!AX) return pX.e.Warn(`${XX}: Light ${CX.name} is not supported in ${Ga}`), void nX(RX);
          const oX = CX;
          if (oX.falloffType !== hf.b.FALLOFF_GLTF && pX.e.Warn(`${XX}: Light falloff for ${CX.name} does not match the ${Ga} specification!`), !oX.position.coX(0, 0, 0)) {
            const XX = vX.m.tG[0].YV(oX.position);
            aX && IC(XX), RX.translation = XX.CaX()
          }
          const iX = vX.r.Forward();
          aX && IC(iX);
          const LX = vX.f.FromUnitVectorsToRef(ba, iX, vX.m.Quaternion[0]);
          vX.f.IsIdentity(LX) || (RX.rotation = LX.CaX());
          const cX = {
            type: AX,
            name: oX.name,
            color: oX.diffuse.CaX(),
            intensity: oX.intensity,
            size: oX.height,
            rect: {
              aspect: oX.width / oX.height
            }
          };
          EC(cX, Na), cX.rect && EC(cX.rect, ea), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(cX);
          const dX = {
              light: this._lights.lights.length - 1
            },
            hX = CX.parent;
          if (hX && OC(oX, hX)) {
            const XX = fX.get(hX);
            if (XX) {
              const CX = this._exporter._nodes[XX];
              return sC(RX, CX), CX.extensions || (CX.extensions = {}), CX.extensions[Ga] = dX, void nX(null)
            }
          }
          RX.extensions || (RX.extensions = {}), RX.extensions[Ga] = dX, nX(RX)
        }))
      }
    }
    let Ta = !1;

    function ua() {
      Ta || (Ta = !0, kf.RegisterExtension(Ga, (XX => new Qa(XX))))
    }
    ua();
    const ja = "KHR_materials_anisotropy";
    class Sa {
      constructor(XX) {
        this.name = ja, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof SR) {
          if (CX.anisotropy.isEnabled && !CX.anisotropy.legacy) return CX.anisotropy.texture && fX.push(CX.anisotropy.texture), fX
        } else if (CX instanceof tR && CX.specularRoughnessAnisotropy > 0) {
          const XX = function(XX) {
            const RX = XX.specularRoughnessAnisotropyTexture,
              CX = XX.geometryTangentTexture;
            return `${RX&&RX.getInternalTexture()?RX.getInternalTexture().uniqueId:"NoStrength"}_${CX&&CX.getInternalTexture()?CX.getInternalTexture().uniqueId:"NoTangent"}`
          }(CX);
          if (this._anisoTexturesMap[XX]) fX.push(this._anisoTexturesMap[XX]);
          else {
            const RX = await async function(XX) {
              const RX = XX.Bx(),
                CX = XX.specularRoughnessAnisotropyTexture,
                fX = XX.geometryTangentTexture;
              return CX || fX ? await AC("AnisotropyTexture", LC(fX ? oC(fX, 0) : iC(1), fX ? oC(fX, 1) : iC(0), CX ? oC(CX, 0) : iC(1)), RX) : null
            }(CX);
            RX && (fX.push(RX), this._anisoTexturesMap[XX] = RX)
          }
          return fX
        }
        return []
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          var fX;
          if (CX instanceof SR) {
            if (!CX.anisotropy.isEnabled || CX.anisotropy.legacy) return void XX(RX);
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const fX = this._exporter._materialExporter.getTextureInfo(CX.anisotropy.texture),
              aX = {
                anisotropyStrength: CX.anisotropy.intensity,
                anisotropyRotation: CX.anisotropy.angle,
                anisotropyTexture: fX ?? void 0
              };
            null !== aX.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[ja] = aX
          } else if (CX instanceof tR && CX.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            let aX = CX.specularRoughnessTexture;
            CX._useRoughnessFromMetallicTextureGreen && (aX = CX.baseMetalnessTexture);
            const nX = this._anisoTexturesMap[CX.id];
            if (!aX && !nX) {
              let fX = CX.specularRoughness,
                aX = CX.specularRoughnessAnisotropy;
              if (!CX._useGltfStyleAnisotropy) {
                const XX = function(XX, RX) {
                  const CX = XX * XX,
                    fX = CX * Math.sqrt(2 / (1 + (1 - RX) * (1 - RX))),
                    aX = (1 - RX) * fX;
                  return {
                    newBaseRoughness: Math.sqrt(aX),
                    newAnisotropyStrength: Math.min(Math.sqrt((fX - CX) / Math.max(1 - CX, 1e-4)), 1)
                  }
                }(CX.specularRoughness, CX.specularRoughnessAnisotropy);
                fX = XX.newBaseRoughness, aX = XX.newAnisotropyStrength
              }
              RX.pbrMetallicRoughness && (RX.pbrMetallicRoughness.roughnessFactor = fX);
              const nX = {
                anisotropyStrength: aX,
                anisotropyRotation: CX.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return RX.extensions[ja] = nX, XX(RX)
            }
            const AX = nX ? this._exporter._materialExporter.getTextureInfo(nX) : null,
              oX = {
                anisotropyStrength: CX.specularRoughnessAnisotropy,
                anisotropyRotation: CX.geometryTangentAngle,
                anisotropyTexture: AX || void 0,
                extensions: {}
              };
            CX._useGltfStyleAnisotropy || (RX.extensions.KHR_materials_openpbr = {}, (fX = this._exporter._glTF).extensionsUsed || (fX.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[ja] = oX
          }
          XX(RX)
        }))
      }
    }
    let za = !1;

    function Wa() {
      za || (za = !0, kf.RegisterExtension(ja, (XX => new Sa(XX))))
    }
    Wa();
    const Za = "KHR_materials_clearcoat";

    function Ja(XX, RX) {
      const CX = new VX.e(RX.name, RX.Bx());
      return CX._texture = XX, CX.coordinatesIndex = RX.coordinatesIndex, RX instanceof VX.e && (CX.uOffset = RX.uOffset, CX.vOffset = RX.vOffset, CX.uScale = RX.uScale, CX.vScale = RX.vScale, CX.wAng = RX.wAng), CX.wrapU = RX.wrapU, CX.wrapV = RX.wrapV, CX
    }
    class pa {
      constructor(XX) {
        this.name = Za, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = XX
      }
      dispose() {
        for (const XX of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[XX].dispose()
        }
        this._mergedTexturesMap = {};
        for (const XX of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[XX].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof SR) {
          if (CX.clearCoat.isEnabled) return CX.clearCoat.texture && fX.push(CX.clearCoat.texture), !CX.clearCoat.useRoughnessFromMainTexture && CX.clearCoat.textureRoughness && fX.push(CX.clearCoat.textureRoughness), CX.clearCoat.bumpTexture && fX.push(CX.clearCoat.bumpTexture), fX
        } else if (CX instanceof tR && CX.coatWeight > 0) {
          let XX = !1;
          if (CX.coatWeightTexture ? CX.coatRoughnessTexture ? CX._useCoatRoughnessFromGreenChannel && CX.coatWeightTexture.getInternalTexture() === CX.coatRoughnessTexture.getInternalTexture() ? (fX.push(CX.coatWeightTexture), fX.push(CX.coatRoughnessTexture)) : XX = !0 : fX.push(CX.coatWeightTexture) : CX.coatRoughnessTexture && (CX._useCoatRoughnessFromGreenChannel ? fX.push(CX.coatRoughnessTexture) : XX = !0), XX) {
            const XX = function(XX) {
              const RX = XX.coatWeightTexture,
                CX = RX && RX.getInternalTexture() ? RX.getInternalTexture().uniqueId : "NoCoat",
                fX = XX.coatRoughnessTexture;
              return `${CX}_${fX&&fX.getInternalTexture()?fX.getInternalTexture().uniqueId:"NoRoughness"}`
            }(CX);
            if (!this._cachedInternalTexturesMap[XX]) {
              const RX = await async function(XX) {
                const RX = XX.Bx(),
                  CX = XX.coatWeightTexture,
                  fX = XX.coatRoughnessTexture;
                return CX || fX ? (await AC("CoatTexture", LC(CX ? oC(CX, 0) : iC(1), fX ? oC(fX, XX._useCoatRoughnessFromGreenChannel ? 1 : 0) : iC(1)), RX)).getInternalTexture() : null
              }(CX);
              RX && (this._cachedInternalTexturesMap[XX] = RX)
            }
            this._cachedInternalTexturesMap[XX] && (CX.coatWeightTexture && (this._mergedTexturesMap[CX.coatWeightTexture.uniqueId] = Ja(this._cachedInternalTexturesMap[XX], CX.coatWeightTexture), fX.push(this._mergedTexturesMap[CX.coatWeightTexture.uniqueId])), CX.coatRoughnessTexture && (this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId] = Ja(this._cachedInternalTexturesMap[XX], CX.coatRoughnessTexture), fX.push(this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId])))
          }
          return CX.geometryCoatNormalTexture && fX.push(CX.geometryCoatNormalTexture), fX
        }
        return []
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof SR) {
            if (!CX.clearCoat.isEnabled) return void XX(RX);
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const fX = this._exporter._materialExporter.getTextureInfo(CX.clearCoat.texture);
            let aX;
            aX = CX.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(CX.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(CX.clearCoat.textureRoughness), CX.clearCoat.isTintEnabled && WR.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${CX.name}`), CX.clearCoat.remapF0OnInterfaceChange && WR.h.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${CX.name}`);
            const nX = this._exporter._materialExporter.getTextureInfo(CX.clearCoat.bumpTexture),
              AX = {
                clearcoatFactor: CX.clearCoat.intensity,
                clearcoatTexture: fX ?? void 0,
                clearcoatRoughnessFactor: CX.clearCoat.roughness,
                clearcoatRoughnessTexture: aX ?? void 0,
                clearcoatNormalTexture: nX ?? void 0
              };
            null === AX.clearcoatTexture && null === AX.clearcoatRoughnessTexture && null === AX.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Za] = AX
          } else if (CX instanceof tR) {
            if (0 == CX.coatWeight) return void XX(RX);
            let fX, aX, nX, AX;
            this._wasUsed = !0, RX.extensions = RX.extensions || {}, CX.coatWeightTexture && (fX = this._mergedTexturesMap[CX.coatWeightTexture.uniqueId], aX = this._exporter._materialExporter.getTextureInfo(fX)), CX.coatRoughnessTexture && (nX = this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId], AX = this._exporter._materialExporter.getTextureInfo(nX)), CX.coatColorTexture && WR.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${CX.name}`);
            const oX = this._exporter._materialExporter.getTextureInfo(CX.geometryCoatNormalTexture),
              iX = {
                clearcoatFactor: CX.coatWeight,
                clearcoatTexture: aX ?? void 0,
                clearcoatRoughnessFactor: CX.coatRoughness,
                clearcoatRoughnessTexture: AX ?? void 0,
                clearcoatNormalTexture: oX ?? void 0
              };
            null === iX.clearcoatTexture && null === iX.clearcoatRoughnessTexture && null === iX.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Za] = iX
          }
          XX(RX)
        }))
      }
    }
    let Ba = !1;

    function Va() {
      Ba || (Ba = !0, kf.RegisterExtension(Za, (XX => new pa(XX))))
    }
    Va();
    const Ma = "KHR_materials_coat";

    function Ua(XX) {
      const RX = XX.coatRoughnessAnisotropyTexture,
        CX = XX.geometryCoatTangentTexture;
      return `${RX&&RX.getInternalTexture()?RX.getInternalTexture().uniqueId:"NoStrength"}_${CX&&CX.getInternalTexture()?CX.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Fa(XX, RX) {
      const CX = new VX.e(RX.name, RX.Bx());
      return CX._texture = XX, CX.coordinatesIndex = RX.coordinatesIndex, RX instanceof VX.e && (CX.uOffset = RX.uOffset, CX.vOffset = RX.vOffset, CX.uScale = RX.uScale, CX.vScale = RX.vScale, CX.wAng = RX.wAng), CX.wrapU = RX.wrapU, CX.wrapV = RX.wrapV, CX
    }
    class xa {
      constructor(XX) {
        this.name = Ma, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = XX
      }
      dispose() {
        for (const XX of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[XX].dispose()
        }
        this._mergedTexturesMap = {};
        for (const XX of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[XX].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof SR) {
          if (CX.clearCoat.isEnabled) return CX.clearCoat.texture && fX.push(CX.clearCoat.texture), !CX.clearCoat.useRoughnessFromMainTexture && CX.clearCoat.textureRoughness && fX.push(CX.clearCoat.textureRoughness), CX.clearCoat.bumpTexture && fX.push(CX.clearCoat.bumpTexture), CX.clearCoat.tintTexture && fX.push(CX.clearCoat.tintTexture), fX
        } else if (CX instanceof tR && CX.coatWeight > 0) {
          let XX = !1;
          if (CX.coatWeightTexture ? CX.coatRoughnessTexture ? CX._useCoatRoughnessFromGreenChannel && CX.coatWeightTexture.getInternalTexture() === CX.coatRoughnessTexture.getInternalTexture() ? (fX.push(CX.coatWeightTexture), fX.push(CX.coatRoughnessTexture)) : XX = !0 : fX.push(CX.coatWeightTexture) : CX.coatRoughnessTexture && (CX._useCoatRoughnessFromGreenChannel ? fX.push(CX.coatRoughnessTexture) : XX = !0), XX) {
            const XX = function(XX) {
              const RX = XX.coatWeightTexture,
                CX = RX && RX.getInternalTexture() ? RX.getInternalTexture().uniqueId : "NoCoat",
                fX = XX.coatRoughnessTexture;
              return `${CX}_${fX&&fX.getInternalTexture()?fX.getInternalTexture().uniqueId:"NoRoughness"}`
            }(CX);
            if (!this._cachedInternalTexturesMap[XX]) {
              const RX = await async function(XX) {
                const RX = XX.Bx(),
                  CX = XX.coatWeightTexture,
                  fX = XX.coatRoughnessTexture;
                return CX || fX ? (await AC("CoatTexture", LC(CX ? oC(CX, 0) : iC(1), fX ? oC(fX, XX._useCoatRoughnessFromGreenChannel ? 1 : 0) : iC(1)), RX)).getInternalTexture() : null
              }(CX);
              RX && (this._cachedInternalTexturesMap[XX] = RX)
            }
            this._cachedInternalTexturesMap[XX] && (CX.coatWeightTexture && (this._mergedTexturesMap[CX.coatWeightTexture.uniqueId] = Fa(this._cachedInternalTexturesMap[XX], CX.coatWeightTexture), fX.push(this._mergedTexturesMap[CX.coatWeightTexture.uniqueId])), CX.coatRoughnessTexture && (this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId] = Fa(this._cachedInternalTexturesMap[XX], CX.coatRoughnessTexture), fX.push(this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId])))
          }
          if (CX.geometryCoatNormalTexture && fX.push(CX.geometryCoatNormalTexture), CX.coatColorTexture && fX.push(CX.coatColorTexture), CX.coatRoughnessAnisotropy > 0) {
            const XX = Ua(CX);
            if (this._mergedTexturesMap[XX]) fX.push(this._mergedTexturesMap[XX]);
            else {
              const RX = await async function(XX) {
                const RX = XX.Bx(),
                  CX = XX.coatRoughnessAnisotropyTexture,
                  fX = XX.geometryCoatTangentTexture;
                return CX || fX ? await AC("AnisotropyTexture", LC(fX ? oC(fX, 0) : iC(1), fX ? oC(fX, 1) : iC(0), CX ? oC(CX, 0) : iC(1)), RX) : null
              }(CX);
              RX && (fX.push(RX), this._mergedTexturesMap[XX] = RX)
            }
            return fX
          }
          return fX
        }
        return []
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          var fX;
          if (CX instanceof SR) {
            if (!CX.clearCoat.isEnabled) return void XX(RX);
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const fX = this._exporter._materialExporter.getTextureInfo(CX.clearCoat.texture);
            let aX, nX;
            aX = CX.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(CX.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(CX.clearCoat.textureRoughness), CX.clearCoat.isTintEnabled && (nX = this._exporter._materialExporter.getTextureInfo(CX.clearCoat.tintTexture));
            const AX = this._exporter._materialExporter.getTextureInfo(CX.clearCoat.bumpTexture),
              oX = CX.clearCoat.indexOfRefraction,
              iX = {
                coatFactor: CX.clearCoat.intensity,
                coatTexture: fX ?? void 0,
                coatRoughnessFactor: CX.clearCoat.roughness,
                coatRoughnessTexture: aX ?? void 0,
                coatNormalTexture: AX ?? void 0,
                coatColorFactor: CX.clearCoat.tintColor.CaX(),
                coatColorTexture: nX ?? void 0,
                coatIor: 1.5 !== oX ? oX : void 0
              };
            null === iX.coatTexture && null === iX.coatRoughnessTexture && null === iX.coatRoughnessTexture && null === iX.coatColorTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Ma] = iX
          } else if (CX instanceof tR) {
            if (0 == CX.coatWeight) return void XX(RX);
            let aX, nX, AX, oX;
            this._wasUsed = !0, RX.extensions = RX.extensions || {}, CX.coatWeightTexture && (aX = this._mergedTexturesMap[CX.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[CX.coatWeightTexture.uniqueId] : CX.coatWeightTexture, nX = this._exporter._materialExporter.getTextureInfo(aX)), CX.coatRoughnessTexture && (AX = this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[CX.coatRoughnessTexture.uniqueId] : CX.coatRoughnessTexture, oX = this._exporter._materialExporter.getTextureInfo(AX));
            const iX = this._exporter._materialExporter.getTextureInfo(CX.geometryCoatNormalTexture),
              LX = this._exporter._materialExporter.getTextureInfo(CX.coatColorTexture),
              cX = CX.coatIor,
              dX = CX.coatDarkening,
              hX = CX.coatRoughnessTexture,
              PX = Ua(CX),
              GX = this._mergedTexturesMap[PX];
            let NX, eX = 0,
              bX = 0;
            if (CX.coatRoughnessAnisotropy > 0) {
              if (hX || GX) {
                const XX = GX ? this._exporter._materialExporter.getTextureInfo(GX) : null;
                eX = CX.coatRoughnessAnisotropy, bX = CX.geometryCoatTangentAngle, NX = XX || void 0
              } else {
                let XX = CX.coatRoughness,
                  fX = CX.coatRoughnessAnisotropy;
                if (!CX._useGltfStyleAnisotropy) {
                  const RX = function(XX, RX) {
                    const CX = XX * XX,
                      fX = CX * Math.sqrt(2 / (1 + (1 - RX) * (1 - RX))),
                      aX = (1 - RX) * fX;
                    return {
                      newBaseRoughness: Math.sqrt(aX),
                      newAnisotropyStrength: Math.min(Math.sqrt((fX - CX) / Math.max(1 - CX, 1e-4)), 1)
                    }
                  }(CX.coatRoughness, CX.coatRoughnessAnisotropy);
                  XX = RX.newBaseRoughness, fX = RX.newAnisotropyStrength
                }
                RX.pbrMetallicRoughness && (RX.pbrMetallicRoughness.roughnessFactor = XX), eX = fX, bX = CX.geometryCoatTangentAngle + .5 * Math.PI, NX = void 0
              }
              CX._useGltfStyleAnisotropy || (RX.extensions.KHR_materials_openpbr = {}, (fX = this._exporter._glTF).extensionsUsed || (fX.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const QX = {
              coatFactor: CX.coatWeight,
              coatTexture: nX ?? void 0,
              coatRoughnessFactor: CX.coatRoughness,
              coatRoughnessTexture: oX ?? void 0,
              coatNormalTexture: iX ?? void 0,
              coatColorFactor: CX.coatColor.CaX(),
              coatColorTexture: LX ?? void 0,
              coatIor: 1.5 !== cX ? cX : void 0,
              coatDarkeningFactor: 1 !== dX ? dX : void 0,
              coatAnisotropyRotation: bX,
              coatAnisotropyStrength: eX,
              coatAnisotropyTexture: NX
            };
            null === QX.coatTexture && null === QX.coatRoughnessTexture && null === QX.coatRoughnessTexture && null === QX.coatAnisotropyTexture && null === QX.coatColorTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Ma] = QX
          }
          XX(RX)
        }))
      }
    }
    let ya = !1;

    function ka() {
      ya || (ya = !0, kf.RegisterExtension(Ma, (XX => new xa(XX))))
    }
    ka();
    let ma = (() => {
      var XX, RX, CX, fX, aX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, pX, BX, VX, MX, UX, FX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, HX, sX, OX, gX, EX, tX, rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR, TR;
      let uR, jR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR, rR, XC, RC, CC, fC, aC, nC, AC, oC, iC, LC, cC, dC, hC, PC, GC, NC, eC, bC, QC, TC, uC, jC, SC, zC, WC, ZC, JC, pC, BC, VC, MC, UC, FC, xC, yC, kC, mC, vC, KC = SR,
        qC = [],
        lC = [],
        YC = [],
        DC = [],
        IC = [],
        wC = [],
        HC = [],
        sC = [],
        OC = [],
        gC = [],
        EC = [],
        tC = [],
        rC = [],
        Xf = [],
        Rf = [],
        Cf = [],
        ff = [],
        af = [],
        nf = [],
        Af = [],
        of = [],
        Lf = [],
        df = [],
        hf = [],
        Pf = [],
        Gf = [],
        Nf = [],
        ef = [],
        bf = [],
        Qf = [],
        Tf = [],
        uf = [],
        jf = [],
        Sf = [],
        zf = [],
        Wf = [],
        Zf = [],
        Jf = [],
        pf = [],
        Bf = [],
        Vf = [],
        Mf = [],
        Uf = [],
        Ff = [],
        xf = [],
        yf = [],
        kf = [],
        mf = [],
        vf = [],
        Kf = [],
        qf = [],
        lf = [],
        Yf = [],
        Df = [],
        If = [],
        wf = [],
        Hf = [],
        sf = [],
        Of = [],
        gf = [],
        Ef = [],
        tf = [],
        rf = [],
        Xa = [],
        Ra = [],
        Ca = [],
        fa = [],
        aa = [],
        na = [],
        Aa = [],
        oa = [],
        ia = [],
        La = [],
        ca = [],
        da = [],
        ha = [],
        Pa = [],
        Ga = [],
        Na = [],
        ea = [],
        ba = [],
        Qa = [],
        Ta = [],
        ua = [],
        ja = [],
        Sa = [],
        za = [],
        Wa = [],
        Za = [],
        Ja = [],
        pa = [],
        Ba = [],
        Va = [],
        Ma = [],
        Ua = [],
        Fa = [],
        xa = [],
        ya = [],
        ka = [],
        ma = [],
        va = [],
        Ka = [],
        qa = [],
        la = [],
        Ya = [],
        Da = [],
        Ia = [],
        wa = [],
        Ha = [],
        sa = [],
        Oa = [],
        ga = [],
        Ea = [],
        ta = [],
        ra = [],
        Xn = [],
        Rn = [],
        Cn = [],
        fn = [],
        an = [],
        nn = [],
        An = [],
        Ln = [],
        cn = [],
        dn = [],
        hn = [],
        Pn = [],
        Gn = [],
        Nn = [],
        en = [],
        bn = [],
        Qn = [],
        Tn = [];
      return XX = class extends KC {
        get directIntensity() {
          return (0, ZX.b)(this, RX, "f")
        }
        set directIntensity(XX) {
          (0, ZX.f)(this, RX, XX, "f")
        }
        get emissiveIntensity() {
          return (0, ZX.b)(this, CX, "f")
        }
        set emissiveIntensity(XX) {
          (0, ZX.f)(this, CX, XX, "f")
        }
        get environmentIntensity() {
          return (0, ZX.b)(this, fX, "f")
        }
        set environmentIntensity(XX) {
          (0, ZX.f)(this, fX, XX, "f")
        }
        get specularIntensity() {
          return (0, ZX.b)(this, aX, "f")
        }
        set specularIntensity(XX) {
          (0, ZX.f)(this, aX, XX, "f")
        }
        get disableBumpMap() {
          return (0, ZX.b)(this, AX, "f")
        }
        set disableBumpMap(XX) {
          (0, ZX.f)(this, AX, XX, "f")
        }
        get albedoTexture() {
          return (0, ZX.b)(this, oX, "f")
        }
        set albedoTexture(XX) {
          (0, ZX.f)(this, oX, XX, "f")
        }
        get baseWeightTexture() {
          return (0, ZX.b)(this, iX, "f")
        }
        set baseWeightTexture(XX) {
          (0, ZX.f)(this, iX, XX, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, ZX.b)(this, LX, "f")
        }
        set baseDiffuseRoughnessTexture(XX) {
          (0, ZX.f)(this, LX, XX, "f")
        }
        get ambientTexture() {
          return (0, ZX.b)(this, cX, "f")
        }
        set ambientTexture(XX) {
          (0, ZX.f)(this, cX, XX, "f")
        }
        get ambientTextureStrength() {
          return (0, ZX.b)(this, dX, "f")
        }
        set ambientTextureStrength(XX) {
          (0, ZX.f)(this, dX, XX, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, ZX.b)(this, hX, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(XX) {
          (0, ZX.f)(this, hX, XX, "f")
        }
        get opacityTexture() {
          return (0, ZX.b)(this, PX, "f")
        }
        set opacityTexture(XX) {
          (0, ZX.f)(this, PX, XX, "f")
        }
        get reflectionTexture() {
          return (0, ZX.b)(this, GX, "f")
        }
        set reflectionTexture(XX) {
          (0, ZX.f)(this, GX, XX, "f")
        }
        get emissiveTexture() {
          return (0, ZX.b)(this, NX, "f")
        }
        set emissiveTexture(XX) {
          (0, ZX.f)(this, NX, XX, "f")
        }
        get reflectivityTexture() {
          return (0, ZX.b)(this, eX, "f")
        }
        set reflectivityTexture(XX) {
          (0, ZX.f)(this, eX, XX, "f")
        }
        get metallicTexture() {
          return (0, ZX.b)(this, bX, "f")
        }
        set metallicTexture(XX) {
          (0, ZX.f)(this, bX, XX, "f")
        }
        get metallic() {
          return (0, ZX.b)(this, QX, "f")
        }
        set metallic(XX) {
          (0, ZX.f)(this, QX, XX, "f")
        }
        get roughness() {
          return (0, ZX.b)(this, TX, "f")
        }
        set roughness(XX) {
          (0, ZX.f)(this, TX, XX, "f")
        }
        get metallicF0Factor() {
          return (0, ZX.b)(this, uX, "f")
        }
        set metallicF0Factor(XX) {
          (0, ZX.f)(this, uX, XX, "f")
        }
        get metallicReflectanceColor() {
          return (0, ZX.b)(this, jX, "f")
        }
        set metallicReflectanceColor(XX) {
          (0, ZX.f)(this, jX, XX, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, ZX.b)(this, SX, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(XX) {
          (0, ZX.f)(this, SX, XX, "f")
        }
        get metallicReflectanceTexture() {
          return (0, ZX.b)(this, zX, "f")
        }
        set metallicReflectanceTexture(XX) {
          (0, ZX.f)(this, zX, XX, "f")
        }
        get reflectanceTexture() {
          return (0, ZX.b)(this, WX, "f")
        }
        set reflectanceTexture(XX) {
          (0, ZX.f)(this, WX, XX, "f")
        }
        get microSurfaceTexture() {
          return (0, ZX.b)(this, pX, "f")
        }
        set microSurfaceTexture(XX) {
          (0, ZX.f)(this, pX, XX, "f")
        }
        get bumpTexture() {
          return (0, ZX.b)(this, BX, "f")
        }
        set bumpTexture(XX) {
          (0, ZX.f)(this, BX, XX, "f")
        }
        get lightmapTexture() {
          return (0, ZX.b)(this, VX, "f")
        }
        set lightmapTexture(XX) {
          (0, ZX.f)(this, VX, XX, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(XX) {
          this.subSurface.refractionTexture = XX, XX ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, ZX.b)(this, MX, "f")
        }
        set ambientColor(XX) {
          (0, ZX.f)(this, MX, XX, "f")
        }
        get albedoColor() {
          return (0, ZX.b)(this, UX, "f")
        }
        set albedoColor(XX) {
          (0, ZX.f)(this, UX, XX, "f")
        }
        get baseWeight() {
          return (0, ZX.b)(this, FX, "f")
        }
        set baseWeight(XX) {
          (0, ZX.f)(this, FX, XX, "f")
        }
        get baseDiffuseRoughness() {
          return (0, ZX.b)(this, yX, "f")
        }
        set baseDiffuseRoughness(XX) {
          (0, ZX.f)(this, yX, XX, "f")
        }
        get reflectivityColor() {
          return (0, ZX.b)(this, kX, "f")
        }
        set reflectivityColor(XX) {
          (0, ZX.f)(this, kX, XX, "f")
        }
        get reflectionColor() {
          return (0, ZX.b)(this, mX, "f")
        }
        set reflectionColor(XX) {
          (0, ZX.f)(this, mX, XX, "f")
        }
        get emissiveColor() {
          return (0, ZX.b)(this, vX, "f")
        }
        set emissiveColor(XX) {
          (0, ZX.f)(this, vX, XX, "f")
        }
        get microSurface() {
          return (0, ZX.b)(this, KX, "f")
        }
        set microSurface(XX) {
          (0, ZX.f)(this, KX, XX, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(XX) {
          this.subSurface.indexOfRefraction = XX
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(XX) {
          this.subSurface.invertRefractionY = XX
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(XX) {
          this.subSurface.linkRefractionWithTransparency = XX, XX && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, ZX.b)(this, qX, "f")
        }
        set useLightmapAsShadowmap(XX) {
          (0, ZX.f)(this, qX, XX, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, ZX.b)(this, lX, "f")
        }
        set useAlphaFromAlbedoTexture(XX) {
          (0, ZX.f)(this, lX, XX, "f")
        }
        get forceAlphaTest() {
          return (0, ZX.b)(this, YX, "f")
        }
        set forceAlphaTest(XX) {
          (0, ZX.f)(this, YX, XX, "f")
        }
        get alphaCutOff() {
          return (0, ZX.b)(this, DX, "f")
        }
        set alphaCutOff(XX) {
          (0, ZX.f)(this, DX, XX, "f")
        }
        get useSpecularOverAlpha() {
          return (0, ZX.b)(this, IX, "f")
        }
        set useSpecularOverAlpha(XX) {
          (0, ZX.f)(this, IX, XX, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, ZX.b)(this, HX, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(XX) {
          (0, ZX.f)(this, HX, XX, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, ZX.b)(this, sX, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(XX) {
          (0, ZX.f)(this, sX, XX, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, ZX.b)(this, OX, "f")
        }
        set useRoughnessFromMetallicTextureGreen(XX) {
          (0, ZX.f)(this, OX, XX, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, ZX.b)(this, gX, "f")
        }
        set useMetallnessFromMetallicTextureBlue(XX) {
          (0, ZX.f)(this, gX, XX, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, ZX.b)(this, EX, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(XX) {
          (0, ZX.f)(this, EX, XX, "f")
        }
        get useAmbientInGrayScale() {
          return (0, ZX.b)(this, tX, "f")
        }
        set useAmbientInGrayScale(XX) {
          (0, ZX.f)(this, tX, XX, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, ZX.b)(this, rX, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(XX) {
          (0, ZX.f)(this, rX, XX, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === SR.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(XX) {
          XX !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = XX ? SR.LIGHTFALLOFF_PHYSICAL : SR.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === SR.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(XX) {
          XX !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = XX ? SR.LIGHTFALLOFF_GLTF : SR.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, ZX.b)(this, XR, "f")
        }
        set useRadianceOverAlpha(XX) {
          (0, ZX.f)(this, XR, XX, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, ZX.b)(this, RR, "f")
        }
        set useObjectSpaceNormalMap(XX) {
          (0, ZX.f)(this, RR, XX, "f")
        }
        get useParallax() {
          return (0, ZX.b)(this, CR, "f")
        }
        set useParallax(XX) {
          (0, ZX.f)(this, CR, XX, "f")
        }
        get useParallaxOcclusion() {
          return (0, ZX.b)(this, fR, "f")
        }
        set useParallaxOcclusion(XX) {
          (0, ZX.f)(this, fR, XX, "f")
        }
        get parallaxScaleBias() {
          return (0, ZX.b)(this, aR, "f")
        }
        set parallaxScaleBias(XX) {
          (0, ZX.f)(this, aR, XX, "f")
        }
        get disableLighting() {
          return (0, ZX.b)(this, nR, "f")
        }
        set disableLighting(XX) {
          (0, ZX.f)(this, nR, XX, "f")
        }
        get forceIrradianceInFragment() {
          return (0, ZX.b)(this, AR, "f")
        }
        set forceIrradianceInFragment(XX) {
          (0, ZX.f)(this, AR, XX, "f")
        }
        get maxSimultaneousLights() {
          return (0, ZX.b)(this, oR, "f")
        }
        set maxSimultaneousLights(XX) {
          (0, ZX.f)(this, oR, XX, "f")
        }
        get invertNormalMapX() {
          return (0, ZX.b)(this, iR, "f")
        }
        set invertNormalMapX(XX) {
          (0, ZX.f)(this, iR, XX, "f")
        }
        get invertNormalMapY() {
          return (0, ZX.b)(this, LR, "f")
        }
        set invertNormalMapY(XX) {
          (0, ZX.f)(this, LR, XX, "f")
        }
        get twoSidedLighting() {
          return (0, ZX.b)(this, cR, "f")
        }
        set twoSidedLighting(XX) {
          (0, ZX.f)(this, cR, XX, "f")
        }
        get useAlphaFresnel() {
          return (0, ZX.b)(this, dR, "f")
        }
        set useAlphaFresnel(XX) {
          (0, ZX.f)(this, dR, XX, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, ZX.b)(this, hR, "f")
        }
        set useLinearAlphaFresnel(XX) {
          (0, ZX.f)(this, hR, XX, "f")
        }
        get environmentBRDFTexture() {
          return (0, ZX.b)(this, PR, "f")
        }
        set environmentBRDFTexture(XX) {
          (0, ZX.f)(this, PR, XX, "f")
        }
        get forceNormalForward() {
          return (0, ZX.b)(this, GR, "f")
        }
        set forceNormalForward(XX) {
          (0, ZX.f)(this, GR, XX, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, ZX.b)(this, NR, "f")
        }
        set enableSpecularAntiAliasing(XX) {
          (0, ZX.f)(this, NR, XX, "f")
        }
        get useHorizonOcclusion() {
          return (0, ZX.b)(this, eR, "f")
        }
        set useHorizonOcclusion(XX) {
          (0, ZX.f)(this, eR, XX, "f")
        }
        get useRadianceOcclusion() {
          return (0, ZX.b)(this, bR, "f")
        }
        set useRadianceOcclusion(XX) {
          (0, ZX.f)(this, bR, XX, "f")
        }
        get unlit() {
          return (0, ZX.b)(this, QR, "f")
        }
        set unlit(XX) {
          (0, ZX.f)(this, QR, XX, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, ZX.b)(this, TR, "f")
        }
        set applyDecalMapAfterDetailMap(XX) {
          (0, ZX.f)(this, TR, XX, "f")
        }
        constructor(nX, JX) {
          super(nX, JX, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), RX.set(this, ((0, ZX.k)(this, qC), (0, ZX.k)(this, lC, 1))), CX.set(this, ((0, ZX.k)(this, YC), (0, ZX.k)(this, DC, 1))), fX.set(this, ((0, ZX.k)(this, IC), (0, ZX.k)(this, wC, 1))), aX.set(this, ((0, ZX.k)(this, HC), (0, ZX.k)(this, sC, 1))), AX.set(this, ((0, ZX.k)(this, OC), (0, ZX.k)(this, gC, !1))), oX.set(this, ((0, ZX.k)(this, EC), (0, ZX.k)(this, tC, void 0))), iX.set(this, ((0, ZX.k)(this, rC), (0, ZX.k)(this, Xf, void 0))), LX.set(this, ((0, ZX.k)(this, Rf), (0, ZX.k)(this, Cf, void 0))), cX.set(this, ((0, ZX.k)(this, ff), (0, ZX.k)(this, af, void 0))), dX.set(this, ((0, ZX.k)(this, nf), (0, ZX.k)(this, Af, 1))), hX.set(this, ((0, ZX.k)(this, of), (0, ZX.k)(this, Lf, XX.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), PX.set(this, ((0, ZX.k)(this, df), (0, ZX.k)(this, hf, void 0))), GX.set(this, ((0, ZX.k)(this, Pf), (0, ZX.k)(this, Gf, void 0))), NX.set(this, ((0, ZX.k)(this, Nf), (0, ZX.k)(this, ef, void 0))), eX.set(this, ((0, ZX.k)(this, bf), (0, ZX.k)(this, Qf, void 0))), bX.set(this, ((0, ZX.k)(this, Tf), (0, ZX.k)(this, uf, void 0))), QX.set(this, ((0, ZX.k)(this, jf), (0, ZX.k)(this, Sf, void 0))), TX.set(this, ((0, ZX.k)(this, zf), (0, ZX.k)(this, Wf, void 0))), uX.set(this, ((0, ZX.k)(this, Zf), (0, ZX.k)(this, Jf, 1))), jX.set(this, ((0, ZX.k)(this, pf), (0, ZX.k)(this, Bf, wX.b.White()))), SX.set(this, ((0, ZX.k)(this, Vf), (0, ZX.k)(this, Mf, !1))), zX.set(this, ((0, ZX.k)(this, Uf), (0, ZX.k)(this, Ff, void 0))), WX.set(this, ((0, ZX.k)(this, xf), (0, ZX.k)(this, yf, void 0))), pX.set(this, ((0, ZX.k)(this, kf), (0, ZX.k)(this, mf, void 0))), BX.set(this, ((0, ZX.k)(this, vf), (0, ZX.k)(this, Kf, void 0))), VX.set(this, ((0, ZX.k)(this, qf), (0, ZX.k)(this, lf, void 0))), MX.set(this, ((0, ZX.k)(this, Yf), (0, ZX.k)(this, Df, new wX.b(0, 0, 0)))), UX.set(this, ((0, ZX.k)(this, If), (0, ZX.k)(this, wf, new wX.b(1, 1, 1)))), FX.set(this, ((0, ZX.k)(this, Hf), (0, ZX.k)(this, sf, 1))), yX.set(this, ((0, ZX.k)(this, Of), (0, ZX.k)(this, gf, void 0))), kX.set(this, ((0, ZX.k)(this, Ef), (0, ZX.k)(this, tf, new wX.b(1, 1, 1)))), mX.set(this, ((0, ZX.k)(this, rf), (0, ZX.k)(this, Xa, new wX.b(1, 1, 1)))), vX.set(this, ((0, ZX.k)(this, Ra), (0, ZX.k)(this, Ca, new wX.b(0, 0, 0)))), KX.set(this, ((0, ZX.k)(this, fa), (0, ZX.k)(this, aa, 1))), qX.set(this, ((0, ZX.k)(this, na), (0, ZX.k)(this, Aa, !1))), lX.set(this, ((0, ZX.k)(this, oa), (0, ZX.k)(this, ia, !1))), YX.set(this, ((0, ZX.k)(this, La), (0, ZX.k)(this, ca, !1))), DX.set(this, ((0, ZX.k)(this, da), (0, ZX.k)(this, ha, .4))), IX.set(this, ((0, ZX.k)(this, Pa), (0, ZX.k)(this, Ga, !0))), HX.set(this, ((0, ZX.k)(this, Na), (0, ZX.k)(this, ea, !1))), sX.set(this, ((0, ZX.k)(this, ba), (0, ZX.k)(this, Qa, !0))), OX.set(this, ((0, ZX.k)(this, Ta), (0, ZX.k)(this, ua, !1))), gX.set(this, ((0, ZX.k)(this, ja), (0, ZX.k)(this, Sa, !1))), EX.set(this, ((0, ZX.k)(this, za), (0, ZX.k)(this, Wa, !1))), tX.set(this, ((0, ZX.k)(this, Za), (0, ZX.k)(this, Ja, !1))), rX.set(this, ((0, ZX.k)(this, pa), (0, ZX.k)(this, Ba, !1))), XR.set(this, ((0, ZX.k)(this, Va), (0, ZX.k)(this, Ma, !0))), RR.set(this, ((0, ZX.k)(this, Ua), (0, ZX.k)(this, Fa, !1))), CR.set(this, ((0, ZX.k)(this, xa), (0, ZX.k)(this, ya, !1))), fR.set(this, ((0, ZX.k)(this, ka), (0, ZX.k)(this, ma, !1))), aR.set(this, ((0, ZX.k)(this, va), (0, ZX.k)(this, Ka, .05))), nR.set(this, ((0, ZX.k)(this, qa), (0, ZX.k)(this, la, !1))), AR.set(this, ((0, ZX.k)(this, Ya), (0, ZX.k)(this, Da, !1))), oR.set(this, ((0, ZX.k)(this, Ia), (0, ZX.k)(this, wa, 4))), iR.set(this, ((0, ZX.k)(this, Ha), (0, ZX.k)(this, sa, !1))), LR.set(this, ((0, ZX.k)(this, Oa), (0, ZX.k)(this, ga, !1))), cR.set(this, ((0, ZX.k)(this, Ea), (0, ZX.k)(this, ta, !1))), dR.set(this, ((0, ZX.k)(this, ra), (0, ZX.k)(this, Xn, !1))), hR.set(this, ((0, ZX.k)(this, Rn), (0, ZX.k)(this, Cn, !1))), PR.set(this, ((0, ZX.k)(this, fn), (0, ZX.k)(this, an, null))), GR.set(this, ((0, ZX.k)(this, nn), (0, ZX.k)(this, An, !1))), NR.set(this, ((0, ZX.k)(this, Ln), (0, ZX.k)(this, cn, !1))), eR.set(this, ((0, ZX.k)(this, dn), (0, ZX.k)(this, hn, !0))), bR.set(this, ((0, ZX.k)(this, Pn), (0, ZX.k)(this, Gn, !0))), QR.set(this, ((0, ZX.k)(this, Nn), (0, ZX.k)(this, en, !1))), TR.set(this, ((0, ZX.k)(this, bn), (0, ZX.k)(this, Qn, !1))), (0, ZX.k)(this, Tn), this._environmentBRDFTexture = xX(this.Bx())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(RX) {
          let CX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aX = zR.d.Clone((() => new XX(RX, this.Bx())), this, {
            cloneTexturesOnlyOnce: CX
          });
          return aX.id = RX, aX.name = RX, this.stencil.copyTo(aX.stencil), this._clonePlugins(aX, fX), aX
        }
        serialize() {
          const XX = super.serialize();
          return XX.customType = "BABYLON.PBRMaterial", XX
        }
        static Parse(RX, CX, fX) {
          const aX = zR.d.Parse((() => new XX(RX.name, CX)), RX, CX, fX);
          return RX.stencil && aX.stencil.parse(RX.stencil, CX, fX), nX.e._ParsePlugins(RX, aX, CX, fX), RX.clearCoat && aX.clearCoat.parse(RX.clearCoat, CX, fX), RX.anisotropy && aX.anisotropy.parse(RX.anisotropy, CX, fX), RX.brdf && aX.brdf.parse(RX.brdf, CX, fX), RX.sheen && aX.sheen.parse(RX.sheen, CX, fX), RX.subSurface && aX.subSurface.parse(RX.subSurface, CX, fX), RX.iridescence && aX.iridescence.parse(RX.iridescence, CX, fX), aX
        }
      }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, cX = new WeakMap, dX = new WeakMap, hX = new WeakMap, PX = new WeakMap, GX = new WeakMap, NX = new WeakMap, eX = new WeakMap, bX = new WeakMap, QX = new WeakMap, TX = new WeakMap, uX = new WeakMap, jX = new WeakMap, SX = new WeakMap, zX = new WeakMap, WX = new WeakMap, pX = new WeakMap, BX = new WeakMap, VX = new WeakMap, MX = new WeakMap, UX = new WeakMap, FX = new WeakMap, yX = new WeakMap, kX = new WeakMap, mX = new WeakMap, vX = new WeakMap, KX = new WeakMap, qX = new WeakMap, lX = new WeakMap, YX = new WeakMap, DX = new WeakMap, IX = new WeakMap, HX = new WeakMap, sX = new WeakMap, OX = new WeakMap, gX = new WeakMap, EX = new WeakMap, tX = new WeakMap, rX = new WeakMap, XR = new WeakMap, RR = new WeakMap, CR = new WeakMap, fR = new WeakMap, aR = new WeakMap, nR = new WeakMap, AR = new WeakMap, oR = new WeakMap, iR = new WeakMap, LR = new WeakMap, cR = new WeakMap, dR = new WeakMap, hR = new WeakMap, PR = new WeakMap, GR = new WeakMap, NR = new WeakMap, eR = new WeakMap, bR = new WeakMap, QR = new WeakMap, TR = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(KC[Symbol.metadata] ?? null) : void 0;
        uR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], jR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], WR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ZR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], JR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], pR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], BR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], VR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], MR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], UR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], FR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], xR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], yR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], kR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], mR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], vR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], KR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], qR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], lR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], YR = [(0, JX.j)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], DR = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], IR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], wR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], HR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], sR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], OR = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty", null)], gR = [(0, JX.j)("ambient"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ER = [(0, JX.j)("albedo"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], tR = [(0, JX.H)("baseWeight"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], rR = [(0, JX.H)("baseDiffuseRoughness"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], XC = [(0, JX.j)("reflectivity"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], RC = [(0, JX.j)("reflection"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], CC = [(0, JX.j)("emissive"), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], fC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], aC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], nC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], AC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], oC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], iC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], LC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], cC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], dC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], hC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], PC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], GC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], NC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], eC = [(0, JX.H)()], bC = [(0, JX.H)()], QC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], TC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], uC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], jC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], SC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], zC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsLightsDirty")], WC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], ZC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsLightsDirty")], JC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], pC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], BC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], VC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], MC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], UC = [(0, JX.f)("_markAllSubMeshesAsTexturesDirty")], FC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], xC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], kC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], mC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], vC = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], (0, ZX.j)(XX, null, uR, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "directIntensity" in XX,
            get: XX => XX.directIntensity,
            set: (XX, RX) => {
              XX.directIntensity = RX
            }
          },
          metadata: RX
        }, lC, YC), (0, ZX.j)(XX, null, jR, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "emissiveIntensity" in XX,
            get: XX => XX.emissiveIntensity,
            set: (XX, RX) => {
              XX.emissiveIntensity = RX
            }
          },
          metadata: RX
        }, DC, IC), (0, ZX.j)(XX, null, WR, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "environmentIntensity" in XX,
            get: XX => XX.environmentIntensity,
            set: (XX, RX) => {
              XX.environmentIntensity = RX
            }
          },
          metadata: RX
        }, wC, HC), (0, ZX.j)(XX, null, ZR, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "specularIntensity" in XX,
            get: XX => XX.specularIntensity,
            set: (XX, RX) => {
              XX.specularIntensity = RX
            }
          },
          metadata: RX
        }, sC, OC), (0, ZX.j)(XX, null, JR, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: XX => "disableBumpMap" in XX,
            get: XX => XX.disableBumpMap,
            set: (XX, RX) => {
              XX.disableBumpMap = RX
            }
          },
          metadata: RX
        }, gC, EC), (0, ZX.j)(XX, null, pR, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "albedoTexture" in XX,
            get: XX => XX.albedoTexture,
            set: (XX, RX) => {
              XX.albedoTexture = RX
            }
          },
          metadata: RX
        }, tC, rC), (0, ZX.j)(XX, null, BR, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "baseWeightTexture" in XX,
            get: XX => XX.baseWeightTexture,
            set: (XX, RX) => {
              XX.baseWeightTexture = RX
            }
          },
          metadata: RX
        }, Xf, Rf), (0, ZX.j)(XX, null, VR, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "baseDiffuseRoughnessTexture" in XX,
            get: XX => XX.baseDiffuseRoughnessTexture,
            set: (XX, RX) => {
              XX.baseDiffuseRoughnessTexture = RX
            }
          },
          metadata: RX
        }, Cf, ff), (0, ZX.j)(XX, null, MR, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "ambientTexture" in XX,
            get: XX => XX.ambientTexture,
            set: (XX, RX) => {
              XX.ambientTexture = RX
            }
          },
          metadata: RX
        }, af, nf), (0, ZX.j)(XX, null, UR, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: XX => "ambientTextureStrength" in XX,
            get: XX => XX.ambientTextureStrength,
            set: (XX, RX) => {
              XX.ambientTextureStrength = RX
            }
          },
          metadata: RX
        }, Af, of), (0, ZX.j)(XX, null, FR, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: XX => "ambientTextureImpactOnAnalyticalLights" in XX,
            get: XX => XX.ambientTextureImpactOnAnalyticalLights,
            set: (XX, RX) => {
              XX.ambientTextureImpactOnAnalyticalLights = RX
            }
          },
          metadata: RX
        }, Lf, df), (0, ZX.j)(XX, null, xR, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "opacityTexture" in XX,
            get: XX => XX.opacityTexture,
            set: (XX, RX) => {
              XX.opacityTexture = RX
            }
          },
          metadata: RX
        }, hf, Pf), (0, ZX.j)(XX, null, yR, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "reflectionTexture" in XX,
            get: XX => XX.reflectionTexture,
            set: (XX, RX) => {
              XX.reflectionTexture = RX
            }
          },
          metadata: RX
        }, Gf, Nf), (0, ZX.j)(XX, null, kR, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "emissiveTexture" in XX,
            get: XX => XX.emissiveTexture,
            set: (XX, RX) => {
              XX.emissiveTexture = RX
            }
          },
          metadata: RX
        }, ef, bf), (0, ZX.j)(XX, null, mR, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "reflectivityTexture" in XX,
            get: XX => XX.reflectivityTexture,
            set: (XX, RX) => {
              XX.reflectivityTexture = RX
            }
          },
          metadata: RX
        }, Qf, Tf), (0, ZX.j)(XX, null, vR, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "metallicTexture" in XX,
            get: XX => XX.metallicTexture,
            set: (XX, RX) => {
              XX.metallicTexture = RX
            }
          },
          metadata: RX
        }, uf, jf), (0, ZX.j)(XX, null, KR, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: XX => "metallic" in XX,
            get: XX => XX.metallic,
            set: (XX, RX) => {
              XX.metallic = RX
            }
          },
          metadata: RX
        }, Sf, zf), (0, ZX.j)(XX, null, qR, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "roughness" in XX,
            get: XX => XX.roughness,
            set: (XX, RX) => {
              XX.roughness = RX
            }
          },
          metadata: RX
        }, Wf, Zf), (0, ZX.j)(XX, null, lR, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: XX => "metallicF0Factor" in XX,
            get: XX => XX.metallicF0Factor,
            set: (XX, RX) => {
              XX.metallicF0Factor = RX
            }
          },
          metadata: RX
        }, Jf, pf), (0, ZX.j)(XX, null, YR, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "metallicReflectanceColor" in XX,
            get: XX => XX.metallicReflectanceColor,
            set: (XX, RX) => {
              XX.metallicReflectanceColor = RX
            }
          },
          metadata: RX
        }, Bf, Vf), (0, ZX.j)(XX, null, DR, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "useOnlyMetallicFromMetallicReflectanceTexture" in XX,
            get: XX => XX.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (XX, RX) => {
              XX.useOnlyMetallicFromMetallicReflectanceTexture = RX
            }
          },
          metadata: RX
        }, Mf, Uf), (0, ZX.j)(XX, null, IR, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "metallicReflectanceTexture" in XX,
            get: XX => XX.metallicReflectanceTexture,
            set: (XX, RX) => {
              XX.metallicReflectanceTexture = RX
            }
          },
          metadata: RX
        }, Ff, xf), (0, ZX.j)(XX, null, wR, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "reflectanceTexture" in XX,
            get: XX => XX.reflectanceTexture,
            set: (XX, RX) => {
              XX.reflectanceTexture = RX
            }
          },
          metadata: RX
        }, yf, kf), (0, ZX.j)(XX, null, HR, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "microSurfaceTexture" in XX,
            get: XX => XX.microSurfaceTexture,
            set: (XX, RX) => {
              XX.microSurfaceTexture = RX
            }
          },
          metadata: RX
        }, mf, vf), (0, ZX.j)(XX, null, sR, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "bumpTexture" in XX,
            get: XX => XX.bumpTexture,
            set: (XX, RX) => {
              XX.bumpTexture = RX
            }
          },
          metadata: RX
        }, Kf, qf), (0, ZX.j)(XX, null, OR, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "lightmapTexture" in XX,
            get: XX => XX.lightmapTexture,
            set: (XX, RX) => {
              XX.lightmapTexture = RX
            }
          },
          metadata: RX
        }, lf, Yf), (0, ZX.j)(XX, null, gR, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "ambientColor" in XX,
            get: XX => XX.ambientColor,
            set: (XX, RX) => {
              XX.ambientColor = RX
            }
          },
          metadata: RX
        }, Df, If), (0, ZX.j)(XX, null, ER, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "albedoColor" in XX,
            get: XX => XX.albedoColor,
            set: (XX, RX) => {
              XX.albedoColor = RX
            }
          },
          metadata: RX
        }, wf, Hf), (0, ZX.j)(XX, null, tR, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: XX => "baseWeight" in XX,
            get: XX => XX.baseWeight,
            set: (XX, RX) => {
              XX.baseWeight = RX
            }
          },
          metadata: RX
        }, sf, Of), (0, ZX.j)(XX, null, rR, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: XX => "baseDiffuseRoughness" in XX,
            get: XX => XX.baseDiffuseRoughness,
            set: (XX, RX) => {
              XX.baseDiffuseRoughness = RX
            }
          },
          metadata: RX
        }, gf, Ef), (0, ZX.j)(XX, null, XC, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "reflectivityColor" in XX,
            get: XX => XX.reflectivityColor,
            set: (XX, RX) => {
              XX.reflectivityColor = RX
            }
          },
          metadata: RX
        }, tf, rf), (0, ZX.j)(XX, null, RC, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "reflectionColor" in XX,
            get: XX => XX.reflectionColor,
            set: (XX, RX) => {
              XX.reflectionColor = RX
            }
          },
          metadata: RX
        }, Xa, Ra), (0, ZX.j)(XX, null, CC, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: XX => "emissiveColor" in XX,
            get: XX => XX.emissiveColor,
            set: (XX, RX) => {
              XX.emissiveColor = RX
            }
          },
          metadata: RX
        }, Ca, fa), (0, ZX.j)(XX, null, fC, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: XX => "microSurface" in XX,
            get: XX => XX.microSurface,
            set: (XX, RX) => {
              XX.microSurface = RX
            }
          },
          metadata: RX
        }, aa, na), (0, ZX.j)(XX, null, aC, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: XX => "useLightmapAsShadowmap" in XX,
            get: XX => XX.useLightmapAsShadowmap,
            set: (XX, RX) => {
              XX.useLightmapAsShadowmap = RX
            }
          },
          metadata: RX
        }, Aa, oa), (0, ZX.j)(XX, null, nC, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAlphaFromAlbedoTexture" in XX,
            get: XX => XX.useAlphaFromAlbedoTexture,
            set: (XX, RX) => {
              XX.useAlphaFromAlbedoTexture = RX
            }
          },
          metadata: RX
        }, ia, La), (0, ZX.j)(XX, null, AC, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: XX => "forceAlphaTest" in XX,
            get: XX => XX.forceAlphaTest,
            set: (XX, RX) => {
              XX.forceAlphaTest = RX
            }
          },
          metadata: RX
        }, ca, da), (0, ZX.j)(XX, null, oC, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: XX => "alphaCutOff" in XX,
            get: XX => XX.alphaCutOff,
            set: (XX, RX) => {
              XX.alphaCutOff = RX
            }
          },
          metadata: RX
        }, ha, Pa), (0, ZX.j)(XX, null, iC, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "useSpecularOverAlpha" in XX,
            get: XX => XX.useSpecularOverAlpha,
            set: (XX, RX) => {
              XX.useSpecularOverAlpha = RX
            }
          },
          metadata: RX
        }, Ga, Na), (0, ZX.j)(XX, null, LC, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "useMicroSurfaceFromReflectivityMapAlpha" in XX,
            get: XX => XX.useMicroSurfaceFromReflectivityMapAlpha,
            set: (XX, RX) => {
              XX.useMicroSurfaceFromReflectivityMapAlpha = RX
            }
          },
          metadata: RX
        }, ea, ba), (0, ZX.j)(XX, null, cC, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRoughnessFromMetallicTextureAlpha" in XX,
            get: XX => XX.useRoughnessFromMetallicTextureAlpha,
            set: (XX, RX) => {
              XX.useRoughnessFromMetallicTextureAlpha = RX
            }
          },
          metadata: RX
        }, Qa, Ta), (0, ZX.j)(XX, null, dC, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRoughnessFromMetallicTextureGreen" in XX,
            get: XX => XX.useRoughnessFromMetallicTextureGreen,
            set: (XX, RX) => {
              XX.useRoughnessFromMetallicTextureGreen = RX
            }
          },
          metadata: RX
        }, ua, ja), (0, ZX.j)(XX, null, hC, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: XX => "useMetallnessFromMetallicTextureBlue" in XX,
            get: XX => XX.useMetallnessFromMetallicTextureBlue,
            set: (XX, RX) => {
              XX.useMetallnessFromMetallicTextureBlue = RX
            }
          },
          metadata: RX
        }, Sa, za), (0, ZX.j)(XX, null, PC, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAmbientOcclusionFromMetallicTextureRed" in XX,
            get: XX => XX.useAmbientOcclusionFromMetallicTextureRed,
            set: (XX, RX) => {
              XX.useAmbientOcclusionFromMetallicTextureRed = RX
            }
          },
          metadata: RX
        }, Wa, Za), (0, ZX.j)(XX, null, GC, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAmbientInGrayScale" in XX,
            get: XX => XX.useAmbientInGrayScale,
            set: (XX, RX) => {
              XX.useAmbientInGrayScale = RX
            }
          },
          metadata: RX
        }, Ja, pa), (0, ZX.j)(XX, null, NC, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAutoMicroSurfaceFromReflectivityMap" in XX,
            get: XX => XX.useAutoMicroSurfaceFromReflectivityMap,
            set: (XX, RX) => {
              XX.useAutoMicroSurfaceFromReflectivityMap = RX
            }
          },
          metadata: RX
        }, Ba, Va), (0, ZX.j)(XX, null, eC, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: XX => "usePhysicalLightFalloff" in XX,
            get: XX => XX.usePhysicalLightFalloff
          },
          metadata: RX
        }, null, qC), (0, ZX.j)(XX, null, bC, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: XX => "useGLTFLightFalloff" in XX,
            get: XX => XX.useGLTFLightFalloff
          },
          metadata: RX
        }, null, qC), (0, ZX.j)(XX, null, QC, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRadianceOverAlpha" in XX,
            get: XX => XX.useRadianceOverAlpha,
            set: (XX, RX) => {
              XX.useRadianceOverAlpha = RX
            }
          },
          metadata: RX
        }, Ma, Ua), (0, ZX.j)(XX, null, TC, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: XX => "useObjectSpaceNormalMap" in XX,
            get: XX => XX.useObjectSpaceNormalMap,
            set: (XX, RX) => {
              XX.useObjectSpaceNormalMap = RX
            }
          },
          metadata: RX
        }, Fa, xa), (0, ZX.j)(XX, null, uC, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: XX => "useParallax" in XX,
            get: XX => XX.useParallax,
            set: (XX, RX) => {
              XX.useParallax = RX
            }
          },
          metadata: RX
        }, ya, ka), (0, ZX.j)(XX, null, jC, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: XX => "useParallaxOcclusion" in XX,
            get: XX => XX.useParallaxOcclusion,
            set: (XX, RX) => {
              XX.useParallaxOcclusion = RX
            }
          },
          metadata: RX
        }, ma, va), (0, ZX.j)(XX, null, SC, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: XX => "parallaxScaleBias" in XX,
            get: XX => XX.parallaxScaleBias,
            set: (XX, RX) => {
              XX.parallaxScaleBias = RX
            }
          },
          metadata: RX
        }, Ka, qa), (0, ZX.j)(XX, null, zC, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: XX => "disableLighting" in XX,
            get: XX => XX.disableLighting,
            set: (XX, RX) => {
              XX.disableLighting = RX
            }
          },
          metadata: RX
        }, la, Ya), (0, ZX.j)(XX, null, WC, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: XX => "forceIrradianceInFragment" in XX,
            get: XX => XX.forceIrradianceInFragment,
            set: (XX, RX) => {
              XX.forceIrradianceInFragment = RX
            }
          },
          metadata: RX
        }, Da, Ia), (0, ZX.j)(XX, null, ZC, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: XX => "maxSimultaneousLights" in XX,
            get: XX => XX.maxSimultaneousLights,
            set: (XX, RX) => {
              XX.maxSimultaneousLights = RX
            }
          },
          metadata: RX
        }, wa, Ha), (0, ZX.j)(XX, null, JC, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: XX => "invertNormalMapX" in XX,
            get: XX => XX.invertNormalMapX,
            set: (XX, RX) => {
              XX.invertNormalMapX = RX
            }
          },
          metadata: RX
        }, sa, Oa), (0, ZX.j)(XX, null, pC, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: XX => "invertNormalMapY" in XX,
            get: XX => XX.invertNormalMapY,
            set: (XX, RX) => {
              XX.invertNormalMapY = RX
            }
          },
          metadata: RX
        }, ga, Ea), (0, ZX.j)(XX, null, BC, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: XX => "twoSidedLighting" in XX,
            get: XX => XX.twoSidedLighting,
            set: (XX, RX) => {
              XX.twoSidedLighting = RX
            }
          },
          metadata: RX
        }, ta, ra), (0, ZX.j)(XX, null, VC, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAlphaFresnel" in XX,
            get: XX => XX.useAlphaFresnel,
            set: (XX, RX) => {
              XX.useAlphaFresnel = RX
            }
          },
          metadata: RX
        }, Xn, Rn), (0, ZX.j)(XX, null, MC, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: XX => "useLinearAlphaFresnel" in XX,
            get: XX => XX.useLinearAlphaFresnel,
            set: (XX, RX) => {
              XX.useLinearAlphaFresnel = RX
            }
          },
          metadata: RX
        }, Cn, fn), (0, ZX.j)(XX, null, UC, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "environmentBRDFTexture" in XX,
            get: XX => XX.environmentBRDFTexture,
            set: (XX, RX) => {
              XX.environmentBRDFTexture = RX
            }
          },
          metadata: RX
        }, an, nn), (0, ZX.j)(XX, null, FC, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: XX => "forceNormalForward" in XX,
            get: XX => XX.forceNormalForward,
            set: (XX, RX) => {
              XX.forceNormalForward = RX
            }
          },
          metadata: RX
        }, An, Ln), (0, ZX.j)(XX, null, xC, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: XX => "enableSpecularAntiAliasing" in XX,
            get: XX => XX.enableSpecularAntiAliasing,
            set: (XX, RX) => {
              XX.enableSpecularAntiAliasing = RX
            }
          },
          metadata: RX
        }, cn, dn), (0, ZX.j)(XX, null, yC, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: XX => "useHorizonOcclusion" in XX,
            get: XX => XX.useHorizonOcclusion,
            set: (XX, RX) => {
              XX.useHorizonOcclusion = RX
            }
          },
          metadata: RX
        }, hn, Pn), (0, ZX.j)(XX, null, kC, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: XX => "useRadianceOcclusion" in XX,
            get: XX => XX.useRadianceOcclusion,
            set: (XX, RX) => {
              XX.useRadianceOcclusion = RX
            }
          },
          metadata: RX
        }, Gn, Nn), (0, ZX.j)(XX, null, mC, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: XX => "unlit" in XX,
            get: XX => XX.unlit,
            set: (XX, RX) => {
              XX.unlit = RX
            }
          },
          metadata: RX
        }, en, bn), (0, ZX.j)(XX, null, vC, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: XX => "applyDecalMapAfterDetailMap" in XX,
            get: XX => XX.applyDecalMapAfterDetailMap,
            set: (XX, RX) => {
              XX.applyDecalMapAfterDetailMap = RX
            }
          },
          metadata: RX
        }, Qn, Tn), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX.PBRMATERIAL_OPAQUE = SR.PBRMATERIAL_OPAQUE, XX.PBRMATERIAL_ALPHATEST = SR.PBRMATERIAL_ALPHATEST, XX.PBRMATERIAL_ALPHABLEND = SR.PBRMATERIAL_ALPHABLEND, XX.PBRMATERIAL_ALPHATESTANDBLEND = SR.PBRMATERIAL_ALPHATESTANDBLEND, XX.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = SR.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, XX
    })();
    const va = "KHR_materials_diffuse_transmission";

    function Ka(XX, RX) {
      const CX = RX.subSurface;
      let fX = null;
      return CX.translucencyIntensityTexture ? fX = CX.translucencyIntensityTexture : CX.thicknessTexture && CX.useMaskFromThicknessTexture && (fX = CX.thicknessTexture), fX && !CX.useGltfStyleTextures ? (pX.e.Warn(`${XX}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${RX.name}`, 1), null) : fX
    }
    class qa {
      constructor(XX) {
        this.name = va, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof ma && this._isExtensionEnabled(CX)) {
          const RX = Ka(XX, CX);
          return RX && fX.push(RX), CX.subSurface.translucencyColorTexture && fX.push(CX.subSurface.translucencyColorTexture), fX
        }
        return fX
      }
      _isExtensionEnabled(XX) {
        if (XX.unlit) return !1;
        const RX = XX.subSurface;
        return !!RX.isTranslucencyEnabled && (!XX.unlit && !RX.useAlbedoToTintTranslucency && RX.useGltfStyleTextures && 1 === RX.volumeIndexOfRefraction && 0 === RX.minimumThickness && 0 === RX.maximumThickness)
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((fX => {
          if (CX instanceof ma && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            const fX = CX.subSurface,
              aX = Ka(XX, CX),
              nX = 0 == fX.translucencyIntensity ? void 0 : fX.translucencyIntensity,
              AX = this._exporter._materialExporter.getTextureInfo(aX) ?? void 0,
              oX = !fX.translucencyColor || fX.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : fX.translucencyColor.CaX(),
              iX = this._exporter._materialExporter.getTextureInfo(fX.translucencyColorTexture) ?? void 0,
              LX = {
                diffuseTransmissionFactor: nX,
                diffuseTransmissionTexture: AX,
                diffuseTransmissionColorFactor: oX,
                diffuseTransmissionColorTexture: iX
              };
            (AX || iX) && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions = RX.extensions || {}, RX.extensions[va] = LX
          }
          fX(RX)
        }))
      }
    }
    let la = !1;

    function Ya() {
      la || (la = !0, kf.RegisterExtension(va, (XX => new qa(XX))))
    }
    Ya();
    const Da = "KHR_materials_dispersion";
    class Ia {
      constructor() {
        this.name = Da, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(XX) {
        if (XX.unlit) return !1;
        const RX = XX.subSurface;
        return !(!RX.isRefractionEnabled && !RX.isDispersionEnabled)
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof ma && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            const XX = {
              dispersion: CX.subSurface.dispersion
            };
            RX.extensions = RX.extensions || {}, RX.extensions[Da] = XX
          }
          XX(RX)
        }))
      }
    }
    let wa = !1;

    function Ha() {
      wa || (wa = !0, kf.RegisterExtension(Da, (() => new Ia)))
    }
    Ha();
    const sa = "KHR_materials_emissive_strength";
    class Oa {
      constructor() {
        this.name = sa, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(XX, RX, CX) {
        return await new Promise((XX => {
          if (!(CX instanceof ma)) return XX(RX);
          const fX = CX.emissiveColor.scale(CX.emissiveIntensity),
            aX = Math.max(...fX.CaX());
          if (aX > 1) {
            RX.emissiveFactor = fX.scale(1 / aX).CaX(), this._wasUsed = !0;
            const XX = {
              emissiveStrength: aX
            };
            RX.extensions || (RX.extensions = {}), RX.extensions[sa] = XX
          } else RX.emissiveFactor = fX.CaX();
          return XX(RX)
        }))
      }
    }
    let ga = !1;

    function Ea() {
      ga || (ga = !0, kf.RegisterExtension(sa, (() => new Oa)))
    }
    Ea();
    const ta = "KHR_materials_ior";
    class ra {
      constructor() {
        this.name = ta, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(XX) {
        return !XX.unlit && (XX instanceof tR ? 1.5 != XX.specularIor : XX instanceof ma && (void 0 != XX.indexOfRefraction && 1.5 != XX.indexOfRefraction))
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof ma && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            const XX = {
              ior: CX.indexOfRefraction
            };
            RX.extensions = RX.extensions || {}, RX.extensions[ta] = XX
          } else if (CX instanceof tR && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            const XX = {
              ior: CX.specularIor
            };
            RX.extensions = RX.extensions || {}, RX.extensions[ta] = XX
          }
          XX(RX)
        }))
      }
    }
    let Xn = !1;

    function Rn() {
      Xn || (Xn = !0, kf.RegisterExtension(ta, (() => new ra)))
    }
    Rn();
    const Cn = "KHR_materials_iridescence";
    class fn {
      constructor(XX) {
        this.name = Cn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof SR) {
          if (CX.iridescence.isEnabled) return CX.iridescence.texture && fX.push(CX.iridescence.texture), CX.iridescence.thicknessTexture && CX.iridescence.thicknessTexture !== CX.iridescence.texture && fX.push(CX.iridescence.thicknessTexture), fX
        } else if (CX instanceof tR && CX.thinFilmWeight > 0) return CX.thinFilmWeightTexture && fX.push(CX.thinFilmWeightTexture), CX.thinFilmThicknessTexture && CX.thinFilmThicknessTexture !== CX.thinFilmWeightTexture && fX.push(CX.thinFilmThicknessTexture), fX;
        return []
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof SR) {
            if (!CX.iridescence.isEnabled) return void XX(RX);
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const fX = this._exporter._materialExporter.getTextureInfo(CX.iridescence.texture),
              aX = this._exporter._materialExporter.getTextureInfo(CX.iridescence.thicknessTexture),
              nX = {
                iridescenceFactor: CX.iridescence.intensity,
                iridescenceIor: CX.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: CX.iridescence.minimumThickness,
                iridescenceThicknessMaximum: CX.iridescence.maximumThickness,
                iridescenceTexture: fX ?? void 0,
                iridescenceThicknessTexture: aX ?? void 0
              };
            null === nX.iridescenceTexture && null === nX.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Cn] = nX
          } else if (CX instanceof tR) {
            if (CX.thinFilmWeight <= 0) return void XX(RX);
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const fX = this._exporter._materialExporter.getTextureInfo(CX.thinFilmWeightTexture),
              aX = this._exporter._materialExporter.getTextureInfo(CX.thinFilmThicknessTexture),
              nX = {
                iridescenceFactor: CX.thinFilmWeight,
                iridescenceIor: CX.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * CX.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * CX.thinFilmThickness,
                iridescenceTexture: fX ?? void 0,
                iridescenceThicknessTexture: aX ?? void 0
              };
            null === nX.iridescenceTexture && null === nX.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Cn] = nX
          }
          XX(RX)
        }))
      }
    }
    let an = !1;

    function nn() {
      an || (an = !0, kf.RegisterExtension(Cn, (XX => new fn(XX))))
    }
    nn();
    const An = "KHR_materials_sheen";
    class Ln {
      constructor(XX) {
        this.name = An, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        return CX instanceof ma && CX.sheen.isEnabled && CX.sheen.texture ? [CX.sheen.texture] : []
      }
      async postExportMaterialAsync(XX, RX, CX) {
        return await new Promise((XX => {
          if (CX instanceof ma) {
            if (!CX.sheen.isEnabled) return void XX(RX);
            this._wasUsed = !0, null == RX.extensions && (RX.extensions = {});
            const fX = {
              sheenColorFactor: CX.sheen.color.CaX(),
              sheenRoughnessFactor: CX.sheen.roughness ?? 0
            };
            null === fX.sheenColorTexture && null === fX.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(CX), CX.sheen.texture && (fX.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(CX.sheen.texture) ?? void 0), CX.sheen.textureRoughness && !CX.sheen.useRoughnessFromMainTexture ? fX.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(CX.sheen.textureRoughness) ?? void 0 : CX.sheen.texture && CX.sheen.useRoughnessFromMainTexture && (fX.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(CX.sheen.texture) ?? void 0), RX.extensions[An] = fX
          }
          XX(RX)
        }))
      }
    }
    let cn = !1;

    function dn() {
      cn || (cn = !0, kf.RegisterExtension(An, (XX => new Ln(XX))))
    }
    dn();
    const hn = "KHR_materials_fuzz";

    function Pn(XX, RX) {
      const CX = new VX.e(RX.name, RX.Bx());
      return CX._texture = XX, CX.coordinatesIndex = RX.coordinatesIndex, RX instanceof VX.e && (CX.uOffset = RX.uOffset, CX.vOffset = RX.vOffset, CX.uScale = RX.uScale, CX.vScale = RX.vScale, CX.wAng = RX.wAng), CX.wrapU = RX.wrapU, CX.wrapV = RX.wrapV, CX
    }
    class Gn {
      constructor(XX) {
        this.name = hn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = XX
      }
      dispose() {
        for (const XX of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[XX].dispose()
        }
        this._mergedTexturesMap = {};
        for (const XX of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[XX].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        if (CX instanceof tR) {
          const XX = [];
          if (CX.fuzzWeight > 0) {
            CX.fuzzWeightTexture && XX.push(CX.fuzzWeightTexture);
            let RX = !1;
            if (CX.fuzzRoughnessTexture && (CX._useFuzzRoughnessFromTextureAlpha ? XX.push(CX.fuzzRoughnessTexture) : RX = !0), CX.fuzzColorTexture && !RX && XX.push(CX.fuzzColorTexture), RX) {
              const RX = function(XX) {
                const RX = XX.fuzzColorTexture,
                  CX = RX && RX.getInternalTexture() ? RX.getInternalTexture().uniqueId : "NoFuzzColor",
                  fX = XX.fuzzRoughnessTexture;
                return `FuzzColor_${CX}_FuzzRoughness_${fX&&fX.getInternalTexture()?fX.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(CX);
              if (!this._cachedInternalTexturesMap[RX]) {
                const XX = await async function(XX) {
                  const RX = XX.Bx(),
                    CX = XX.fuzzColorTexture,
                    fX = XX.fuzzRoughnessTexture;
                  return CX || fX ? (await AC("FuzzTexture", LC(CX ? oC(CX, 0) : iC(1), CX ? oC(CX, 1) : iC(1), CX ? oC(CX, 2) : iC(1), fX ? oC(fX, XX._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : iC(1)), RX)).getInternalTexture() : null
                }(CX);
                XX && (this._cachedInternalTexturesMap[RX] = XX)
              }
              this._cachedInternalTexturesMap[RX] && (CX.fuzzColorTexture && (this._mergedTexturesMap[CX.fuzzColorTexture.uniqueId] = Pn(this._cachedInternalTexturesMap[RX], CX.fuzzColorTexture), XX.push(this._mergedTexturesMap[CX.fuzzColorTexture.uniqueId])), CX.fuzzRoughnessTexture && (this._mergedTexturesMap[CX.fuzzRoughnessTexture.uniqueId] = Pn(this._cachedInternalTexturesMap[RX], CX.fuzzRoughnessTexture), XX.push(this._mergedTexturesMap[CX.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return XX
        }
        return []
      }
      async postExportMaterialAsync(XX, RX, CX) {
        return await new Promise((XX => {
          if (CX instanceof tR) {
            if (0 == CX.fuzzWeight) return void XX(RX);
            this._wasUsed = !0, null == RX.extensions && (RX.extensions = {});
            const fX = {
              fuzzFactor: CX.fuzzWeight,
              fuzzColorFactor: CX.fuzzColor.CaX(),
              fuzzRoughnessFactor: CX.fuzzRoughness
            };
            let aX, nX;
            CX.fuzzWeightTexture && (fX.fuzzTexture = this._exporter._materialExporter.getTextureInfo(CX.fuzzWeightTexture) ?? void 0), CX.fuzzColorTexture && (aX = this._mergedTexturesMap[CX.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[CX.fuzzColorTexture.uniqueId] : CX.fuzzColorTexture, fX.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(aX) ?? void 0), CX.fuzzRoughnessTexture && (nX = this._mergedTexturesMap[CX.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[CX.fuzzRoughnessTexture.uniqueId] : CX.fuzzRoughnessTexture, fX.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(nX) ?? void 0), null === fX.fuzzColorTexture && null === fX.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[hn] = fX
          }
          XX(RX)
        }))
      }
    }
    let Nn = !1;

    function en() {
      Nn || (Nn = !0, kf.RegisterExtension(hn, (XX => new Gn(XX))))
    }
    en();
    const bn = "KHR_materials_specular";
    class Qn {
      constructor(XX) {
        this.name = bn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        return CX instanceof ma && this._isExtensionEnabled(CX) ? (CX.metallicReflectanceTexture && fX.push(CX.metallicReflectanceTexture), CX.reflectanceTexture && fX.push(CX.reflectanceTexture), fX) : fX
      }
      _isExtensionEnabled(XX) {
        return !XX.unlit && (void 0 != XX.metallicF0Factor && 1 != XX.metallicF0Factor || void 0 != XX.metallicReflectanceColor && !XX.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(XX))
      }
      _hasTexturesExtension(XX) {
        return null != XX.metallicReflectanceTexture || null != XX.reflectanceTexture
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          var fX;
          if (CX instanceof ma && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0, RX.extensions = RX.extensions || {};
            const XX = this._exporter._materialExporter.getTextureInfo(CX.metallicReflectanceTexture) ?? void 0,
              fX = this._exporter._materialExporter.getTextureInfo(CX.reflectanceTexture) ?? void 0,
              aX = {
                specularFactor: 1 == CX.metallicF0Factor ? void 0 : CX.metallicF0Factor,
                specularTexture: XX,
                specularColorFactor: CX.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : CX.metallicReflectanceColor.CaX(),
                specularColorTexture: fX
              };
            this._hasTexturesExtension(CX) && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[bn] = aX
          } else if (CX instanceof tR) {
            RX.extensions = RX.extensions || {};
            const aX = this._exporter._materialExporter.getTextureInfo(CX.specularWeightTexture) ?? void 0,
              nX = this._exporter._materialExporter.getTextureInfo(CX.specularColorTexture) ?? void 0,
              AX = 1 == CX.specularWeight ? void 0 : CX.specularWeight,
              oX = CX.specularColor.equalsFloats(1, 1, 1) ? void 0 : CX.specularColor.CaX();
            if (!nX && !aX && void 0 === AX && void 0 === oX) return XX(RX);
            this._wasUsed = !0;
            const iX = {
                specularEdgeColorEnabled: !0
              },
              LX = {
                specularFactor: AX,
                specularTexture: aX,
                specularColorFactor: oX,
                specularColorTexture: nX,
                extensions: {}
              };
            LX.extensions.EXT_materials_specular_edge_color = iX, (fX = this._exporter._glTF).extensionsUsed || (fX.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (aX || nX) && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[bn] = LX
          }
          XX(RX)
        }))
      }
    }
    let Tn = !1;

    function un() {
      Tn || (Tn = !0, kf.RegisterExtension(bn, (XX => new Qn(XX))))
    }
    un();
    const jn = "KHR_materials_transmission";
    class Sn {
      constructor(XX) {
        this.name = jn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof ma) {
          if (this._isExtensionEnabled(CX)) return CX.subSurface.refractionIntensityTexture && CX.subSurface.useGltfStyleTextures && fX.push(CX.subSurface.refractionIntensityTexture), fX
        } else CX instanceof tR && (CX.transmissionWeight > 0 && CX.transmissionWeightTexture && (fX.push(CX.transmissionWeightTexture), CX.transmissionColorTexture && fX.push(CX.transmissionColorTexture)), CX.subsurfaceWeight > 0 && CX.subsurfaceWeightTexture && fX.push(CX.subsurfaceWeightTexture));
        return fX
      }
      _isExtensionEnabled(XX) {
        if (XX instanceof tR && !XX.unlit) return XX.transmissionWeight > 0 || XX.subsurfaceWeight > 0;
        if (XX instanceof ma && !XX.unlit) {
          const RX = XX.subSurface;
          return RX.isRefractionEnabled && void 0 != RX.refractionIntensity && 0 != RX.refractionIntensity || null != RX.refractionIntensityTexture && RX.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(XX, RX, CX) {
        if (!this._isExtensionEnabled(CX)) return RX;
        if (CX instanceof ma) {
          this._wasUsed = !0;
          const fX = CX.subSurface,
            aX = {
              transmissionFactor: 0 === fX.refractionIntensity ? void 0 : fX.refractionIntensity
            };
          if (fX.refractionIntensityTexture)
            if (fX.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(CX);
              const XX = this._exporter._materialExporter.getTextureInfo(fX.refractionIntensityTexture);
              XX && (aX.transmissionTexture = XX)
            } else pX.e.Warn(`${XX}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          RX.extensions || (RX.extensions = {}), RX.extensions[jn] = aX
        } else if (CX instanceof tR) {
          this._wasUsed = !0;
          const XX = {
            transmissionFactor: (1 - CX.transmissionWeight) * CX.subsurfaceWeight + CX.transmissionWeight
          };
          if (CX.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(CX);
            const RX = this._exporter._materialExporter.getTextureInfo(CX.transmissionWeightTexture);
            RX && (XX.transmissionTexture = RX)
          } else if (CX.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(CX);
            const RX = this._exporter._materialExporter.getTextureInfo(CX.subsurfaceWeightTexture);
            RX && (XX.transmissionTexture = RX)
          }
          if (0 == CX.transmissionDepth && (!CX.transmissionColor.equals(wX.b.White()) || CX.transmissionColorTexture) && RX.pbrMetallicRoughness && (RX.pbrMetallicRoughness.baseColorFactor || (RX.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), RX.pbrMetallicRoughness.baseColorFactor[0] *= CX.transmissionColor.r, RX.pbrMetallicRoughness.baseColorFactor[1] *= CX.transmissionColor.g, RX.pbrMetallicRoughness.baseColorFactor[2] *= CX.transmissionColor.b, CX.transmissionColorTexture && !RX.pbrMetallicRoughness.baseColorTexture)) {
            const XX = this._exporter._materialExporter.getTextureInfo(CX.transmissionColorTexture);
            XX && (RX.pbrMetallicRoughness.baseColorTexture = XX, this._exporter._materialNeedsUVsSet.add(CX))
          }
          RX.extensions || (RX.extensions = {}), RX.extensions[jn] = XX
        }
        return RX
      }
    }
    let zn = !1;

    function Wn() {
      zn || (zn = !0, kf.RegisterExtension(jn, (XX => new Sn(XX))))
    }
    Wn();
    var Zn = CX(42239);
    const Jn = "KHR_materials_unlit";
    class pn {
      constructor() {
        this.name = Jn, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          let fX = !1;
          CX instanceof ma ? fX = CX.unlit : CX instanceof Zn.f && (fX = CX.disableLighting), fX && (this._wasUsed = !0, null == RX.extensions && (RX.extensions = {}), RX.extensions[Jn] = {}), XX(RX)
        }))
      }
    }
    let Bn = !1;

    function Vn() {
      Bn || (Bn = !0, kf.RegisterExtension(Jn, (() => new pn)))
    }
    Vn();
    const Mn = "KHR_materials_volume";
    class Un {
      constructor(XX) {
        this.name = Mn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof ma) {
          if (this._isExtensionEnabled(CX)) return CX.subSurface.thicknessTexture && fX.push(CX.subSurface.thicknessTexture), fX
        } else CX instanceof tR && (CX.transmissionWeight > 0 || CX.subsurfaceWeight > 0) && CX.geometryThicknessTexture && fX.push(CX.geometryThicknessTexture);
        return fX
      }
      _isExtensionEnabled(XX) {
        if (XX.unlit) return !1;
        const RX = XX.subSurface;
        return !(!RX.isRefractionEnabled && !RX.isTranslucencyEnabled) && (void 0 != RX.maximumThickness && 0 != RX.maximumThickness || void 0 != RX.tintColorAtDistance && RX.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != RX.tintColor && RX.tintColor != wX.b.White() || this._hasTexturesExtension(XX))
      }
      _hasTexturesExtension(XX) {
        return null != XX.subSurface.thicknessTexture
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof ma && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            const XX = CX.subSurface,
              fX = {
                thicknessFactor: 0 == XX.maximumThickness ? void 0 : XX.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(XX.thicknessTexture) ?? void 0,
                attenuationDistance: XX.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : XX.tintColorAtDistance,
                attenuationColor: XX.tintColor.equalsFloats(1, 1, 1) ? void 0 : XX.tintColor.CaX()
              };
            this._hasTexturesExtension(CX) && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions = RX.extensions || {}, RX.extensions[Mn] = fX
          } else if (CX instanceof tR) {
            const XX = CX.transmissionWeight > 0 && !CX.geometryThinWalled,
              fX = CX.subsurfaceWeight > 0 && !CX.geometryThinWalled;
            if (XX || fX) {
              this._wasUsed = !0;
              const aX = CX.geometryThickness,
                nX = this._exporter._materialExporter.getTextureInfo(CX.geometryThicknessTexture) ?? void 0;
              let AX;
              nX && this._exporter._materialNeedsUVsSet.add(CX);
              const oX = wX.b.White().CaX();
              if (XX && CX.transmissionDepth > 0) {
                const XX = 1 / CX.transmissionDepth;
                let RX = new vX.r(-Math.log(CX.transmissionColor.r) * XX, -Math.log(CX.transmissionColor.g) * XX, -Math.log(CX.transmissionColor.b) * XX);
                const fX = new vX.r(CX.transmissionScatter.r * XX, CX.transmissionScatter.g * XX, CX.transmissionScatter.b * XX),
                  aX = RX.subtract(fX),
                  nX = Math.min(aX.x, aX.y, aX.z);
                nX < 0 && (aX.x = aX.x - nX, aX.y = aX.y - nX, aX.z = aX.z - nX), RX = aX.add(fX);
                AX = 1 / Math.max(RX.x, RX.y, RX.z), oX[0] = Math.exp(-RX.x * AX), oX[1] = Math.exp(-RX.y * AX), oX[2] = Math.exp(-RX.z * AX)
              } else AX = Number.MAX_VALUE, oX[0] = 1, oX[1] = 1, oX[2] = 1;
              let iX = 1;
              const LX = wX.b.White().CaX();
              if (fX) {
                const XX = CX.subsurfaceRadius,
                  RX = CX.subsurfaceRadiusScale,
                  fX = new vX.r(RX.r, RX.g, RX.b).multiplyByFloats(XX, XX, XX),
                  aX = new vX.r(1 / Math.max(fX.x, 1e-6), 1 / Math.max(fX.y, 1e-6), 1 / Math.max(fX.z, 1e-6));
                iX = 1 / Math.max(aX.x, aX.y, aX.z), LX[0] = Math.exp(-aX.x * iX), LX[1] = Math.exp(-aX.y * iX), LX[2] = Math.exp(-aX.z * iX)
              }
              const cX = (1 - CX.transmissionWeight) * CX.subsurfaceWeight,
                dX = cX + CX.transmissionWeight,
                hX = 1 / Math.max(dX, 1e-6),
                PX = CX.transmissionWeight * hX,
                GX = cX * hX,
                NX = oX.map(((XX, RX) => XX * PX + LX[RX] * GX)),
                eX = {
                  thicknessFactor: aX,
                  thicknessTexture: nX,
                  attenuationDistance: AX * PX + iX * GX,
                  attenuationColor: NX
                };
              RX.extensions = RX.extensions || {}, RX.extensions[Mn] = eX
            }
          }
          XX(RX)
        }))
      }
    }
    let Fn = !1;

    function xn() {
      Fn || (Fn = !0, kf.RegisterExtension(Mn, (XX => new Un(XX))))
    }
    xn();
    const yn = "KHR_materials_volume_scatter";
    class kn {
      constructor(XX) {
        this.name = yn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        return CX instanceof tR && (CX.transmissionWeight > 0 && CX.transmissionScatterTexture && fX.push(CX.transmissionScatterTexture), CX.subsurfaceWeight > 0 && CX.subsurfaceColorTexture && fX.push(CX.subsurfaceColorTexture)), fX
      }
      _isExtensionEnabled(XX) {
        if (XX.unlit) return !1;
        const RX = XX.transmissionWeight > 0 && !XX.geometryThinWalled && XX.transmissionDepth > 0 && !XX.transmissionScatter.equals(wX.b.Black()),
          CX = XX.subsurfaceWeight > 0 && !XX.geometryThinWalled;
        return !(!RX && !CX)
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          if (CX instanceof tR && this._isExtensionEnabled(CX)) {
            this._wasUsed = !0;
            let XX = vX.r.Zero(),
              fX = 0;
            if (CX.transmissionWeight > 0) {
              XX = function(XX) {
                const RX = new vX.r(Math.sqrt(1 - XX.x), Math.sqrt(1 - XX.y), Math.sqrt(1 - XX.z)),
                  CX = new vX.r(1, 1, 1),
                  fX = CX.subtract(RX),
                  aX = CX.subtract(new vX.r(.139, .139, .139).multiplyInPlace(RX)),
                  nX = CX.add(new vX.r(1.17, 1.17, 1.17).multiplyInPlace(RX));
                return fX.multiplyInPlace(aX).divideInPlace(nX)
              }(new vX.r(CX.transmissionScatter.r, CX.transmissionScatter.g, CX.transmissionScatter.b)), fX = CX.transmissionScatterAnisotropy
            }
            const aX = vX.r.Zero();
            let nX = 0;
            CX.subsurfaceWeight > 0 && (aX.set(CX.subsurfaceColor.r, CX.subsurfaceColor.g, CX.subsurfaceColor.b), nX = CX.subsurfaceScatterAnisotropy);
            const AX = (1 - CX.transmissionWeight) * CX.subsurfaceWeight,
              oX = AX + CX.transmissionWeight,
              iX = 1 / Math.max(oX, 1e-6),
              LX = CX.transmissionWeight * iX,
              cX = AX * iX,
              dX = {
                multiscatterColorFactor: XX.multiplyByFloats(LX, LX, LX).addInPlace(aX.multiplyByFloats(cX, cX, cX)).CaX(),
                scatterAnisotropy: fX * LX + nX * cX
              };
            if (CX.subsurfaceWeight > 0 && CX.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(CX);
              const XX = this._exporter._materialExporter.getTextureInfo(CX.subsurfaceColorTexture);
              XX && (dX.multiscatterColorTexture = XX)
            } else if (CX.transmissionWeight > 0 && CX.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(CX);
              const XX = this._exporter._materialExporter.getTextureInfo(CX.transmissionScatterTexture);
              XX && (dX.multiscatterColorTexture = XX)
            }
            RX.extensions = RX.extensions || {}, RX.extensions[yn] = dX
          }
          XX(RX)
        }))
      }
    }
    let mn = !1;

    function vn() {
      mn || (mn = !0, kf.RegisterExtension(yn, (XX => new kn(XX)), 101))
    }
    vn();
    const Kn = "KHR_materials_diffuse_roughness";
    class qn {
      constructor(XX) {
        this.name = Kn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(XX, RX, CX) {
        const fX = [];
        if (CX instanceof SR) {
          if (CX._baseDiffuseRoughness) return CX._baseDiffuseRoughnessTexture && fX.push(CX._baseDiffuseRoughnessTexture), fX
        } else if (CX instanceof tR && CX.baseDiffuseRoughness) return CX.baseDiffuseRoughnessTexture && fX.push(CX.baseDiffuseRoughnessTexture), fX;
        return []
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          let fX = null,
            aX = null;
          if (CX instanceof SR ? (fX = CX._baseDiffuseRoughness, aX = CX._baseDiffuseRoughnessTexture) : CX instanceof tR && (fX = CX.baseDiffuseRoughness, aX = CX.baseDiffuseRoughnessTexture), !fX) return void XX(RX);
          this._wasUsed = !0, RX.extensions = RX.extensions || {};
          const nX = {
            diffuseRoughnessFactor: fX,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(aX) ?? void 0
          };
          null !== nX.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(CX), RX.extensions[Kn] = nX, XX(RX)
        }))
      }
    }
    let Yn = !1;

    function Dn() {
      Yn || (Yn = !0, kf.RegisterExtension(Kn, (XX => new qn(XX))))
    }
    Dn();
    const In = "KHR_materials_openpbr";
    class wn {
      constructor() {
        this.name = In, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(XX, RX, CX) {
        return new Promise((XX => {
          CX instanceof tR && (this._wasUsed = !0, RX.extensions = RX.extensions || {}, RX.extensions[In] = {}), XX(RX)
        }))
      }
    }
    let Hn = !1;

    function sn() {
      Hn || (Hn = !0, kf.RegisterExtension(In, (() => new wn)))
    }
    sn();
    const On = "KHR_texture_transform";
    class gn {
      constructor() {
        this.name = On, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(XX, RX, CX) {
        if (CX.Bx() || WR.h.Warn(`${XX}: "scene" is not defined for Babylon texture ${CX.name}!`), (0 !== CX.uAng || 0 !== CX.vAng) && (WR.h.Warn(`${XX}: Texture ${CX.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== CX.uRotationCenter || 0 !== CX.vRotationCenter)) return;
        const fX = {};
        let aX = !1;
        if (0 === CX.uOffset && 0 === CX.vOffset || (fX.offset = [CX.uOffset, CX.vOffset], aX = !0), 1 === CX.uScale && 1 === CX.vScale || (fX.scale = [CX.uScale, CX.vScale], aX = !0), 0 !== CX.wAng) {
          if (0 !== CX.uRotationCenter || 0 !== CX.vRotationCenter) {
            if (CX.homogeneousRotationInUVTransform && CX.uScale !== CX.vScale) return void WR.h.Warn(`${XX}: Texture ${CX.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${On}.`);
            WR.h.Warn(`${XX}: Texture ${CX.name} with non-origin rotation center will be exported using an adjusted offset with ${On}.`), fX.offset = function(XX) {
              const {
                uOffset: RX,
                vOffset: CX,
                uRotationCenter: fX,
                vRotationCenter: aX,
                uScale: nX,
                vScale: AX,
                wAng: oX
              } = XX, iX = Math.cos(oX), LX = Math.sin(oX), cX = fX * nX, dX = aX * AX;
              return [RX + (cX * (1 - iX) + dX * LX), CX + (dX * (1 - iX) - cX * LX)]
            }(CX)
          }
          fX.rotation = -CX.wAng, aX = !0
        }
        0 !== CX.coordinatesIndex && (fX.texCoord = CX.coordinatesIndex, aX = !0), aX && (this._wasUsed = !0, RX.extensions || (RX.extensions = {}), RX.extensions[On] = fX)
      }
    }
    let En = !1;

    function tn() {
      En || (En = !0, kf.RegisterExtension(On, (() => new gn)))
    }
    tn();
    var rn = CX(42016);
    const XA = "KHR_texture_basisu";
    class RA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(XX) {
        this.name = XA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      postExportTexture(XX, RX) {
        const CX = this._exporter._textures[RX.index],
          fX = CX.source;
        if (void 0 === fX) return;
        const aX = this._exporter._images[fX];
        "image/ktx2" === (aX.mimeType || (0, rn.j)(aX.uri)) && (CX.source = void 0, CX.extensions || (CX.extensions = {}), CX.extensions[XA] = {
          source: fX
        }, this._wasUsed = !0)
      }
    }
    let CA = !1;

    function fA() {
      CA || (CA = !0, kf.RegisterExtension(XA, (XX => new RA(XX))))
    }
    fA();
    const aA = "EXT_texture_webp";
    class nA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(XX) {
        this.name = aA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      postExportTexture(XX, RX) {
        const CX = this._exporter._textures[RX.index],
          fX = CX.source;
        if (void 0 === fX) return;
        const aX = this._exporter._images[fX];
        "image/webp" === (aX.mimeType || (0, rn.j)(aX.uri)) && (CX.source = void 0, CX.extensions || (CX.extensions = {}), CX.extensions[aA] = {
          source: fX
        }, this._wasUsed = !0)
      }
    }
    let AA = !1;

    function oA() {
      AA || (AA = !0, kf.RegisterExtension(aA, (XX => new nA(XX))))
    }
    oA();
    const iA = "EXT_texture_avif";
    class LA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(XX) {
        this.name = iA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = XX
      }
      dispose() {}
      postExportTexture(XX, RX) {
        const CX = this._exporter._textures[RX.index],
          fX = CX.source;
        if (void 0 === fX) return;
        const aX = this._exporter._images[fX];
        "image/avif" === (aX.mimeType || (0, rn.j)(aX.uri)) && (CX.source = void 0, CX.extensions || (CX.extensions = {}), CX.extensions[iA] = {
          source: fX
        }, this._wasUsed = !0)
      }
    }
    let cA = !1;

    function dA() {
      cA || (cA = !0, kf.RegisterExtension(iA, (XX => new LA(XX))))
    }
    dA();
    class hA {
      static CreateSTL(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const LX = function(XX, RX, CX) {
            const aX = [3 * XX[CX], 3 * XX[CX + 1], 3 * XX[CX + 2]],
              nX = [new fX.tG(RX[aX[0]], RX[aX[0] + 2], RX[aX[0] + 1]), new fX.tG(RX[aX[1]], RX[aX[1] + 2], RX[aX[1] + 1]), new fX.tG(RX[aX[2]], RX[aX[2] + 2], RX[aX[2] + 1])],
              AX = nX[0].subtract(nX[1]),
              oX = nX[2].subtract(nX[1]);
            return {
              v: nX,
              n: fX.tG.Cross(oX, AX).normalize()
            }
          },
          dX = function(XX, RX, CX, fX) {
            return RX = hX(XX, RX, CX.x, fX), RX = hX(XX, RX, CX.y, fX), hX(XX, RX, CX.z, fX)
          },
          hX = function(XX, RX, CX, fX) {
            return XX.setFloat32(RX, CX, fX), RX + 4
          },
          GX = function(XX) {
            if (oX) {
              let RX = XX;
              XX instanceof PX.b && (RX = XX.saX);
              const CX = RX.getVerticesData(cX.d.PositionKind, !0, !0);
              if (!CX) return [];
              const aX = fX.tG.Zero();
              let nX;
              for (nX = 0; nX < CX.length; nX += 3) fX.tG.TransformCoordinatesFromFloatsToRef(CX[nX], CX[nX + 1], CX[nX + 2], XX.computeWorldMatrix(!0), aX).toArray(CX, nX);
              return CX
            }
            return XX.getVerticesData(cX.d.PositionKind) || []
          };
        oX && (AX = !0);
        let NX = "",
          eX = 0,
          bX = 0;
        if (aX) {
          for (let CX = 0; CX < XX.length; CX++) {
            const RX = XX[CX].laX();
            eX += RX ? RX.length / 3 : 0
          }
          const RX = new ArrayBuffer(84 + 50 * eX);
          NX = new DataView(RX), bX += 80, NX.setUint32(bX, eX, nX), bX += 4
        } else iX || (NX = "solid stlmesh\r\n");
        for (let fX = 0; fX < XX.length; fX++) {
          const RX = XX[fX];
          !aX && iX && (NX += "solid " + RX.name + "\r\n"), !AX && RX instanceof df.d && RX.bakeCurrentTransformIntoVertices();
          const CX = GX(RX),
            oX = RX.laX() || [];
          for (let XX = 0; XX < oX.length; XX += 3) {
            const RX = LX(oX, CX, XX);
            aX ? (bX = dX(NX, bX, RX.n, nX), bX = dX(NX, bX, RX.v[0], nX), bX = dX(NX, bX, RX.v[1], nX), bX = dX(NX, bX, RX.v[2], nX), bX += 2) : (NX += "\tfacet normal " + RX.n.x + " " + RX.n.y + " " + RX.n.z + "\r\n", NX += "\t\touter loop\r\n", NX += "\t\t\tvertex " + RX.v[0].x + " " + RX.v[0].y + " " + RX.v[0].z + "\r\n", NX += "\t\t\tvertex " + RX.v[1].x + " " + RX.v[1].y + " " + RX.v[1].z + "\r\n", NX += "\t\t\tvertex " + RX.v[2].x + " " + RX.v[2].y + " " + RX.v[2].z + "\r\n", NX += "\t\tendloop\r\n", NX += "\tendfacet\r\n")
          }!aX && iX && (NX += "endsolid " + name + "\r\n")
        }
        if (aX || iX || (NX += "endsolid stlmesh"), RX) {
          const XX = document.createElement("a"),
            RX = new Blob([NX], {
              type: "application/octet-stream"
            });
          XX.href = window.URL.createObjectURL(RX), XX.download = CX + ".stl", XX.click()
        }
        return NX
      }
    }

    function PA(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aX = [];
      for (let nX = 0; nX < XX.length / CX; nX++) {
        const AX = XX[nX * CX] * (fX ? -1 : 1),
          oX = XX[nX * CX + 1],
          iX = XX[nX * CX + 2];
        aX.push(`(${AX.toPrecision(RX.precision)}, ${oX.toPrecision(RX.precision)}, ${iX.toPrecision(RX.precision)})`)
      }
      return aX.join(", ")
    }

    function GA(XX, RX) {
      const CX = [];
      for (let fX = 0; fX < XX.length / 2; fX++) {
        const aX = XX[2 * fX],
          nX = XX[2 * fX + 1];
        CX.push(`(${aX.toPrecision(RX.precision)}, ${(1-nX).toPrecision(RX.precision)})`)
      }
      return CX.join(", ")
    }

    function NA(XX, RX, CX, fX) {
      const aX = XX.getVerticesData(cX.d.PositionKind),
        nX = XX.getVerticesData(cX.d.NormalKind);
      if (aX && nX) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${CX}"\n\t\tint[] faceVertexCounts = [${function(XX){const RX=XX.laX()?.length?XX.getTotalIndices():XX.getTotalVertices();return Array(RX/3).fill(3).join(", ")}(XX)}]\n\t\tint[] faceVertexIndices = [${function(XX){const RX=XX.laX(),CX=RX?.length??XX.getTotalVertices(),fX=[];if(null!==RX)for(let aX=0;aX<CX;aX++)fX.push(RX[aX]);else for(let aX=0;aX<CX;aX++)fX.push(aX);return fX.join(", ")}(XX)}]\n\t\tnormal3f[] normals = [${PA(nX,RX,void 0,fX)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${PA(aX,RX,void 0,fX)}]\n        ${function(XX,RX){let CX="";for(let aX=0;aX<4;aX++){const fX=aX>0?aX:"",nX=XX.getVerticesData(cX.d.UVKind+(fX?fX+1:""));nX&&(CX+=`\n\t\ttexCoord2f[] primvars:st${fX} = [${GA(nX,RX)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const fX=XX.getVerticesData(cX.d.ColorKind);return fX&&(CX+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        PA(fX, RX, fX.length / XX.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),CX}(XX,RX)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function eA(XX, RX, CX, fX) {
      return `\n        def "Geometry"\n        {\n        ${NA(XX,RX,CX,fX)}\n        }\n        `
    }

    function bA(XX) {
      let RX = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return RX += XX, fflate.strToU8(RX)
    }

    function QA(XX) {
      const RX = XX.m;
      return `( ${TA(RX,0)}, ${TA(RX,4)}, ${TA(RX,8)}, ${TA(RX,12)} )`
    }

    function TA(XX, RX) {
      return `(${XX[RX+0]}, ${XX[RX+1]}, ${XX[RX+2]}, ${XX[RX+3]})`
    }

    function uA(XX, RX) {
      const CX = "Object_" + XX.uniqueId,
        fX = QA(RX);
      return `def Xform "${CX}" (\n\tprepend references = @./geometries/Geometry_${XX.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${fX}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${XX.material.uniqueId}>\n}\n\n`
    }

    function jA(XX) {
      switch (XX) {
        case zX.d.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case zX.d.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case zX.d.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function SA(XX) {
      return `(${XX.x}, ${XX.y})`
    }

    function zA(XX) {
      return `(${XX.r}, ${XX.g}, ${XX.b})`
    }

    function WA(XX) {
      return "image/jpeg" === XX || "image/png" === XX
    }

    function ZA(XX, RX, CX, aX, nX, AX) {
      const oX = XX.getInternalTexture().uniqueId + "_" + XX.invertY,
        LX = XX.mimeType || (0, iX.e)(XX.getInternalTexture()?.url ?? ""),
        cX = WA(LX) ? LX : "image/png",
        dX = "image/jpeg" === cX ? "jpg" : "png";
      nX[oX] = {
        texture: XX,
        mimeType: cX,
        ext: dX
      };
      const hX = XX.coordinatesIndex > 0 ? "st" + XX.coordinatesIndex : "st",
        PX = new fX.Vector2(XX.uScale, XX.vScale),
        GX = new fX.Vector2(XX.uOffset, XX.vOffset),
        NX = XX.wAng,
        eX = Math.sin(NX),
        bX = Math.cos(NX);
      return GX.y = 1 - GX.y - PX.y, GX.x += eX * PX.x, GX.y += (1 - bX) * PX.y, `\n    def Shader "PrimvarReader_${CX}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${hX}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${CX}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${RX.uniqueId}/PrimvarReader_${CX}.outputs:result>\n        float inputs:rotation = ${(NX*(180/Math.PI)).toFixed(AX.precision)}\n        float2 inputs:scale = ${SA(PX)}\n        float2 inputs:translation = ${SA(GX)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${XX.uniqueId}_${CX}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${oX}.${dX}@\n        float2 inputs:st.connect = </Root/Materials/Material_${RX.uniqueId}/Transform2d_${CX}.outputs:result>\n        ${aX?"float4 inputs:scale = "+function(XX){return`(${XX.r}, ${XX.g}, ${XX.b}, 1.0)`}(aX):""}\n        token inputs:sourceColorSpace = "${XX.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${jA(XX.wrapU)}"\n        token inputs:wrapT = "${jA(XX.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${RX.needAlphaBlending()||RX.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function JA(XX, RX, CX) {
      const fX = "\t\t\t",
        aX = [],
        nX = [],
        {
          diffuseMap: AX,
          diffuse: oX,
          alphaCutOff: iX,
          emissiveMap: LX,
          emissive: cX,
          normalMap: dX,
          roughnessMap: hX,
          roughnessChannel: PX,
          roughness: GX,
          metalnessMap: NX,
          metalnessChannel: bX,
          metalness: QX,
          aoMap: TX,
          aoMapChannel: uX,
          aoMapIntensity: jX,
          alphaMap: SX,
          ior: zX,
          clearCoatEnabled: WX,
          clearCoat: ZX,
          clearCoatMap: JX,
          clearCoatRoughness: pX,
          clearCoatRoughnessMap: BX
        } = function(XX) {
          const RX = {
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
          return XX instanceof nf.StandardMaterial ? {
            ...RX,
            diffuseMap: XX.diffuseTexture,
            diffuse: XX.diffuseColor,
            alphaCutOff: XX.alphaCutOff,
            emissiveMap: XX.emissiveTexture,
            emissive: XX.emissiveColor,
            roughness: 1,
            alphaMap: XX.opacityTexture
          } : XX instanceof SR ? {
            ...RX,
            diffuseMap: XX._albedoTexture,
            diffuse: XX._albedoColor,
            alphaCutOff: XX._alphaCutOff,
            emissiveMap: XX._emissiveTexture,
            emissive: XX._emissiveColor,
            normalMap: XX._bumpTexture,
            roughnessMap: XX._metallicTexture,
            roughnessChannel: XX._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: XX._roughness ?? 1,
            metalnessMap: XX._metallicTexture,
            metalnessChannel: XX._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: XX._metallic ?? 0,
            aoMap: XX._ambientTexture,
            aoMapChannel: XX._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: XX._ambientTextureStrength,
            alphaMap: XX._opacityTexture,
            ior: XX.subSurface.indexOfRefraction,
            clearCoatEnabled: XX.clearCoat.isEnabled,
            clearCoat: XX.clearCoat.intensity,
            clearCoatMap: XX.clearCoat.texture,
            clearCoatRoughness: XX.clearCoat.roughness,
            clearCoatRoughnessMap: XX.clearCoat.useRoughnessFromMainTexture ? XX.clearCoat.texture : XX.clearCoat.textureRoughness
          } : RX
        }(XX);
      return null !== AX ? (aX.push(`${fX}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${AX.uniqueId}_diffuse.outputs:rgb>`), XX.needAlphaBlending() ? aX.push(`${fX}float inputs:opacity.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${AX.uniqueId}_diffuse.outputs:a>`) : XX.needAlphaTesting() && (aX.push(`${fX}float inputs:opacity.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${AX.uniqueId}_diffuse.outputs:a>`), aX.push(`${fX}float inputs:opacityThreshold = ${iX}`)), nX.push(ZA(AX, XX, "diffuse", oX, RX, CX))) : aX.push(`${fX}color3f inputs:diffuseColor = ${zA(oX||eX.Color3.White())}`), null !== LX ? (aX.push(`${fX}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${LX.uniqueId}_emissive.outputs:rgb>`), nX.push(ZA(LX, XX, "emissive", cX, RX, CX))) : cX && cX.toLuminance() > 0 && aX.push(`${fX}color3f inputs:emissiveColor = ${zA(cX)}`), null !== dX && (aX.push(`${fX}normal3f inputs:normal.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${dX.uniqueId}_normal.outputs:rgb>`), nX.push(ZA(dX, XX, "normal", null, RX, CX))), null !== TX && (aX.push(`${fX}float inputs:occlusion.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${TX.uniqueId}_occlusion.outputs:${uX}>`), nX.push(ZA(TX, XX, "occlusion", new eX.Color3(jX, jX, jX), RX, CX))), null !== hX ? (aX.push(`${fX}float inputs:roughness.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${hX.uniqueId}_roughness.outputs:${PX}>`), nX.push(ZA(hX, XX, "roughness", new eX.Color3(GX, GX, GX), RX, CX))) : aX.push(`${fX}float inputs:roughness = ${GX}`), null !== NX ? (aX.push(`${fX}float inputs:metallic.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${NX.uniqueId}_metallic.outputs:${bX}>`), nX.push(ZA(NX, XX, "metallic", new eX.Color3(QX, QX, QX), RX, CX))) : aX.push(`${fX}float inputs:metallic = ${QX}`), null !== SX ? (aX.push(`${fX}float inputs:opacity.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${SX.uniqueId}_opacity.outputs:r>`), aX.push(`${fX}float inputs:opacityThreshold = 0.0001`), nX.push(ZA(SX, XX, "opacity", null, RX, CX))) : aX.push(`${fX}float inputs:opacity = ${XX.alpha}`), WX && (null !== JX ? (aX.push(`${fX}float inputs:clearcoat.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${JX.uniqueId}_clearcoat.outputs:r>`), nX.push(ZA(JX, XX, "clearcoat", new eX.Color3(ZX, ZX, ZX), RX, CX))) : aX.push(`${fX}float inputs:clearcoat = ${ZX}`), null !== BX ? (aX.push(`${fX}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${XX.uniqueId}/Texture_${BX.uniqueId}_clearcoatRoughness.outputs:g>`), nX.push(ZA(BX, XX, "clearcoatRoughness", new eX.Color3(pX, pX, pX), RX, CX))) : aX.push(`${fX}float inputs:clearcoatRoughness = ${pX}`)), aX.push(`${fX}float inputs:ior = ${zX}`), `\n\tdef Material "Material_${XX.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${aX.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${XX.uniqueId}/PreviewSurface.outputs:surface>\n\n${nX.join("\n")}\n\n\t}\n`
    }

    function pA(XX) {
      XX.computeWorldMatrix(!0);
      const RX = XX.getWorldMatrix().clone(),
        CX = XX.Bx().useRightHandedSystem;
      let fX = XX.material?._getEffectiveOrientation(XX) ?? XX.sideOrientation,
        AX = !CX,
        oX = XX.parent;
      for (; oX;) {
        if (yC(oX, CX) && null === oX.parent) {
          CX || (RX.multiplyToRef(oX.getWorldMatrix().invert(), RX), fX = fX === nX.e.ClockWiseSideOrientation ? nX.e.CounterClockWiseSideOrientation : nX.e.ClockWiseSideOrientation), AX = !1;
          break
        }
        oX = oX.parent
      }
      return RX.determinant() < 0 && aX.Tools.Warn(`Mesh ${XX.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: RX,
        windingOrder: fX === nX.e.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: AX
      }
    }
    async function BA(XX, RX, CX) {
      const nX = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...RX
      };
      "undefined" === typeof fflate && await aX.Tools.LoadScriptAsync(nX.fflateUrl);
      const AX = {};
      AX[nX.modelFileName] = null;
      let oX = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      oX += function(XX) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===XX.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${XX.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${XX.planeAnchoringAlignment}"`:""}\n            `
      }(nX);
      const iX = {};
      for (const fX of XX.meshes) {
        if (0 === fX.getTotalVertices()) continue;
        const XX = fX,
          RX = XX.geometry,
          LX = XX.material;
        if (!LX || !RX || CX && !CX(XX)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(LX.getClassName())) {
          const CX = "geometries/Geometry_" + RX.uniqueId + ".usda",
            {
              matrix: fX,
              windingOrder: aX,
              convertToRightHanded: cX
            } = pA(XX);
          if (!(CX in AX)) {
            const XX = eA(RX, nX, aX, cX);
            AX[CX] = bA(XX)
          }
          LX.uniqueId in iX || (iX[LX.uniqueId] = LX), oX += uA(XX, fX)
        } else aX.Tools.Warn("USDZExportAsync does not support this material type: " + LX.getClassName())
      }
      XX.activeCamera && nX.exportCamera && (oX += function(XX, RX) {
        const CX = "Camera_" + XX.uniqueId,
          aX = QA(fX.Matrix.RotationY(Math.PI).multiply(XX.getWorldMatrix()));
        if (XX.mode === zX.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${CX}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aX}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${XX.minZ.toPrecision(RX.precision)}, ${XX.maxZ.toPrecision(RX.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(XX.orthoLeft||1)+Math.abs(XX.orthoRight||1))).toPrecision(RX.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(XX.orthoTop||1)+Math.abs(XX.orthoBottom||1))).toPrecision(RX.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const fX = XX.gG().getAspectRatio(XX),
            nX = RX.cameraSensorWidth || 35;
          return `def Camera "${CX}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aX}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${XX.minZ.toPrecision(RX.precision)}, ${XX.maxZ.toPrecision(RX.precision)})\n\t\t\tfloat focalLength = ${(nX/(2*Math.tan(.5*XX.fov))).toPrecision(RX.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(nX*fX).toPrecision(RX.precision)}\n\t\t\tfloat verticalAperture = ${(nX/fX).toPrecision(RX.precision)}            \n\t\t}\n\t\n\t`
        }
      }(XX.activeCamera, nX)), oX += "\n            }\n        }";
      const LX = {};
      oX += function(XX, RX, CX) {
        const fX = [];
        for (const aX in XX) {
          const nX = XX[aX];
          fX.push(JA(nX, RX, CX))
        }
        return `\n    def "Materials"\n{\n${fX.join("")}\n}\n\n`
      }(iX, LX, nX), oX += "\n    }", AX[nX.modelFileName] = fflate.strToU8(oX);
      for (const fX in LX) {
        const {
          texture: XX,
          ext: RX,
          mimeType: CX
        } = LX[fX], aX = await bC(XX);
        if (aX && WA(aX.mimeType) && aX.mimeType === CX) AX[`textures/Texture_${fX}.${RX}`] = new Uint8Array(aX.data);
        else {
          const aX = XX.getSize(),
            nX = await (0, uX.g)(XX),
            oX = await WX.DumpTools.DumpDataAsync(aX.width, aX.height, nX, CX, void 0, !1, !0);
          AX[`textures/Texture_${fX}.${RX}`] = new Uint8Array(oX).slice()
        }
      }
      let cX = 0;
      for (const fX in AX) {
        const XX = AX[fX];
        if (!XX) continue;
        cX += 34 + fX.length;
        const RX = 63 & cX;
        if (4 !== RX) {
          const CX = new Uint8Array(64 - RX);
          AX[fX] = [XX, {
            extra: {
              12345: CX
            }
          }]
        }
        cX = XX.length
      }
      return fflate.zipSync(AX, {
        level: 0
      })
    }
    var VA = CX(43117);
    class MA {
      static Export(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (!XX || 0 === XX.bones.length) throw new Error("Invalid or empty skeleton provided");
        let fX = RX;
        RX && 0 !== RX.length || (fX = XX.animations.map((XX => XX.name)));
        let aX = null;
        for (const LX of fX) {
          const RX = XX.getAnimationRange(LX);
          RX && (aX = aX ? new VA.d("animation-range", Math.min(aX.from, RX.from), Math.max(aX.to, RX.to)) : RX)
        }
        if (!aX && (XX.animations.length > 0 && (aX = XX.getAnimationRange(XX.animations[0].name)), !aX)) throw new Error("No animation range found in skeleton");
        const nX = CX || 1 / (XX.animations[0]?.framePerSecond || 30),
          AX = this._BuildBoneHierarchy(XX, fX);
        let oX = 0;
        for (const LX of AX) LX.positionKeys.length > 0 && (oX = Math.max(oX, LX.positionKeys.length)), LX.rotationKeys.length > 0 && (oX = Math.max(oX, LX.rotationKeys.length));
        0 === oX && (oX = Math.floor((aX.to - aX.from) / nX) + 1);
        let iX = "";
        return iX += "HIERARCHY\n", iX += this._ExportHierarchy(AX, 0), iX += "MOTION\n", iX += `Frames: ${oX}\n`, iX += `Frame Time: ${nX.toFixed(6)}\n`, iX += this._ExportMotionData(AX, oX, 0, fX), iX
      }
      static _BuildBoneHierarchy(XX, RX) {
        const CX = new Map,
          fX = [];
        for (const aX of XX.bones) {
          const XX = {
            bone: aX,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          CX.set(aX, XX)
        }
        for (const aX of XX.bones) {
          const XX = CX.get(aX);
          if (aX.animations.length > 0)
            for (const CX of aX.animations) RX.includes(CX.name) && ("position" === CX.targetProperty ? (XX.hasPositionChannels = !0, XX.positionKeys.push(...CX.getKeys())) : "rotationQuaternion" === CX.targetProperty && (XX.hasRotationChannels = !0, XX.rotationKeys.push(...CX.getKeys())));
          if (aX.getParent()) {
            const RX = CX.get(aX.getParent());
            RX && RX.children.push(XX)
          } else fX.push(XX)
        }
        return fX
      }
      static _ExportHierarchy(XX, RX) {
        let CX = "";
        const fX = "    ".repeat(RX);
        for (const aX of XX) {
          const XX = aX.bone;
          if (this._IsEndSite(aX)) {
            CX += `${fX}End Site\n`, CX += `${fX}{\n`;
            const RX = this._GetBoneOffset(XX);
            CX += `${fX}    OFFSET ${RX.x.toFixed(6)} ${RX.y.toFixed(6)} ${RX.z.toFixed(6)}\n`, CX += `${fX}}\n`
          } else {
            CX += `${0===RX?"ROOT":`${fX}JOINT`} ${XX.name}\n`, CX += `${fX}{\n`;
            const nX = this._GetBoneOffset(XX);
            CX += `${fX}    OFFSET ${nX.x.toFixed(6)} ${nX.y.toFixed(6)} ${nX.z.toFixed(6)}\n`;
            const AX = [];
            aX.hasPositionChannels && AX.push("Xposition", "Yposition", "Zposition"), aX.hasRotationChannels && AX.push("Zrotation", "Xrotation", "Yrotation"), AX.length > 0 && (CX += `${fX}    CHANNELS ${AX.length} ${AX.join(" ")}\n`), aX.children.length > 0 && (CX += this._ExportHierarchy(aX.children, RX + 1)), CX += `${fX}}\n`
          }
        }
        return CX
      }
      static _IsEndSite(XX) {
        return 0 === XX.children.length
      }
      static _GetBoneOffset(XX) {
        try {
          if (!XX.getParent()) return XX.getRestMatrix().getTranslation();
          return XX.getLocalMatrix().getTranslation()
        } catch (RX) {
          return fX.tG.Zero()
        }
      }
      static _ExportMotionData(XX, RX, CX, fX) {
        let aX = "";
        for (let nX = 0; nX < RX; nX++) {
          const RX = [];
          this._CollectFrameValues(XX, nX + CX, RX, fX), aX += RX.map((XX => XX.toFixed(6))).join(" ") + "\n"
        }
        return aX
      }
      static _CollectFrameValues(XX, RX, CX, fX) {
        for (const aX of XX)
          if (!this._IsEndSite(aX)) {
            if (aX.hasPositionChannels) {
              const XX = this._GetPositionAtFrameIndex(aX.positionKeys, RX);
              CX.push(XX.x, XX.y, XX.z)
            }
            if (aX.hasRotationChannels) {
              const XX = this._GetRotationAtFrameIndex(aX.rotationKeys, RX),
                fX = this._QuaternionToEuler(XX);
              CX.push(fX.z, fX.x, fX.y)
            }
            aX.children.length > 0 && this._CollectFrameValues(aX.children, RX, CX, fX)
          }
      }
      static _GetPositionAtFrameIndex(XX, RX) {
        if (0 === XX.length) return fX.tG.Zero();
        return XX[Math.max(0, Math.min(RX, XX.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(XX, RX) {
        if (0 === XX.length) return fX.Quaternion.Identity();
        return XX[Math.max(0, Math.min(RX, XX.length - 1))].value.clone()
      }
      static _QuaternionToEuler(XX) {
        const RX = new fX.Matrix;
        XX.toRotationMatrix(RX);
        const CX = RX.m;
        let nX, AX, oX;
        const iX = Math.sqrt(CX[0] * CX[0] + CX[1] * CX[1]);
        return iX > FC.b ? (nX = Math.atan2(CX[6], CX[10]), AX = Math.atan2(-CX[2], iX), oX = Math.atan2(CX[1], CX[0])) : (nX = Math.atan2(-CX[9], CX[5]), AX = Math.atan2(-CX[2], iX), oX = 0), new fX.tG(aX.Tools.ToDegrees(nX), aX.Tools.ToDegrees(AX), aX.Tools.ToDegrees(oX))
      }
    }

    function UA(XX) {
      return "string" === typeof XX?.name
    }
    const FA = Symbol("__xml:meta$__"),
      xA = Symbol("__xml:name$__");

    function yA(XX, RX) {
      Object.prototype.hasOwnProperty.call(XX.metadata, FA) || (XX.metadata[FA] = []), XX.metadata[FA].push(RX)
    }

    function kA(XX) {
      return (RX, CX) => {
        RX[xA] = XX
      }
    }

    function mA() {
      return (XX, RX) => yA(RX, {
        kind: "none",
        prop: String(RX.name),
        ignore: !0
      })
    }

    function vA(XX) {
      return (RX, CX) => yA(CX, {
        kind: "attr",
        prop: String(CX.name),
        ...XX
      })
    }

    function KA(XX) {
      return (RX, CX) => yA(CX, {
        kind: "elem",
        prop: String(CX.name),
        ...XX
      })
    }

    function qA(XX) {
      const RX = "function" === typeof XX ? XX : XX?.constructor,
        CX = RX?.[Symbol.metadata];
      if (!CX) return [];
      const fX = [];
      let aX = CX;
      for (; aX;) Object.prototype.hasOwnProperty.call(aX, FA) && fX.push(...aX[FA]), aX = Object.getPrototypeOf(aX);
      return fX
    }

    function lA(XX) {
      const RX = XX?.constructor?.[xA];
      return RX || void 0
    }

    function YA(XX) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(XX)
    }

    function DA(XX) {
      if (UA(XX)) return XX;
      const RX = (XX ?? "").trim();
      if (!RX) return {
        name: ""
      };
      const CX = RX.indexOf(":");
      if (-1 === CX) return {
        name: RX
      };
      if (-1 !== RX.indexOf(":", CX + 1)) return {
        name: RX
      };
      const fX = RX.slice(0, CX),
        aX = RX.slice(CX + 1);
      return YA(fX) && YA(aX) ? {
        ns: fX,
        name: aX
      } : {
        name: RX
      }
    }

    function IA(XX, RX) {
      return RX ? `${RX}:${XX}` : XX
    }
    const wA = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      HA = Object.freeze({
        number: wA
      });

    function sA(XX) {
      const RX = XX?.eps ?? wA.eps;
      return {
        eps: RX,
        maxDecimalsCap: XX?.maxDecimalsCap ?? wA.maxDecimalsCap,
        trimTrailingZeros: XX?.trimTrailingZeros ?? wA.trimTrailingZeros,
        fixedDecimals: XX?.fixedDecimals,
        allowScientific: XX?.allowScientific ?? wA.allowScientific,
        snapNearZero: XX?.snapNearZero ?? wA.snapNearZero,
        zeroThreshold: XX?.zeroThreshold ?? RX,
        perAttributeEps: XX?.perAttributeEps
      }
    }

    function OA(XX) {
      return {
        number: sA(XX?.number)
      }
    }
    class gA {
      constructor(XX) {
        if (this.o = XX, this._o = XX.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(XX) {
        if (!Number.isFinite(XX)) throw new Error(`Cannot format non-finite number: ${XX}`);
        const RX = this._o,
          CX = this._clampInt(RX.maxDecimalsCap ?? 15, 0, 20),
          fX = RX.trimTrailingZeros ?? !0,
          aX = RX.snapNearZero ?? !0,
          nX = RX.zeroThreshold ?? RX.eps,
          AX = 1 / RX.eps;
        let oX, iX = Math.round(XX * AX) / AX;
        if (Object.is(iX, -0) && (iX = 0), aX && Math.abs(iX) <= nX && (iX = 0), oX = void 0 !== RX.fixedDecimals ? this._clampInt(RX.fixedDecimals, 0, CX) : this._clampInt(Math.ceil(-Math.log10(RX.eps)), 0, CX), RX.allowScientific, 0 === oX) return String(Math.trunc(iX));
        let LX = iX.toFixed(oX);
        if (fX && void 0 === RX.fixedDecimals && (LX = LX.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(LX)) throw new Error(`Scientific notation not allowed in XML output: ${LX}`);
        return LX
      }
      _clampInt(XX, RX, CX) {
        return Number.isFinite(XX) ? (XX = Math.trunc(XX), Math.max(RX, Math.min(CX, XX))) : RX
      }
    }

    function EA(XX) {
      return XX instanceof Date
    }

    function tA(XX) {
      return "string" === typeof XX
    }

    function rA(XX) {
      return "string" === typeof XX || "number" === typeof XX || "boolean" === typeof XX || "bigint" === typeof XX || EA(XX)
    }

    function Xo(XX) {
      return "number" === typeof XX || "boolean" === typeof XX || "bigint" === typeof XX || EA(XX)
    }
    class Ro {
      constructor(XX, RX) {
        this._ns = new Map, this._prefixCount = 0, this._builder = XX, this._format = OA(RX), this._nFmt = new gA(this._format)
      }
      withNamespace() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        for (const fX of RX) this._assignNamespace(fX);
        return this
      }
      serialize(XX, RX) {
        if (!(RX = RX ?? lA(XX))) throw new Error("can not find name for given object");
        const CX = DA(RX);
        CX.ns && this._assignNamespace(CX.ns, "xmlns"), this._gatherNamespaces(XX, new WeakSet);
        const fX = this._builder.ele(null, CX.name);
        for (const [aX, nX] of Array.from(this._ns.entries())) fX.att("xmlns", nX, aX);
        this._writeObjectContent(fX, XX, (new WeakSet).add(XX)), this._builder.end()
      }
      _writeObject(XX, RX, CX) {
        if (CX.has(RX)) return;
        if (CX.add(RX), Array.isArray(RX)) {
          for (const fX of RX) Xo(fX) || (tA(fX) ? this._builder.text(fX) : this._writeObject(XX, fX, CX));
          return
        }
        const fX = lA(RX);
        if (!fX) return;
        const aX = DA(fX),
          nX = this._getPrefix(aX),
          AX = IA(aX.name, nX);
        XX.ele(null, AX), this._writeObjectContent(XX, RX, CX), this._builder.end()
      }
      _getPrefix(XX) {
        if (XX.ns) {
          const RX = this._ns.get(XX.ns.toLowerCase());
          if ("xmlns" !== RX) return RX
        }
      }
      _writeObjectContent(XX, RX, CX) {
        const fX = qA(RX) ?? [],
          aX = new Map;
        for (const AX of fX) {
          const XX = aX.get(AX.prop) ?? [];
          XX.push(AX), aX.set(AX.prop, XX)
        }
        const nX = Object.keys(RX).sort(((XX, RX) => {
          const CX = (aX.get(XX) ?? []).some((XX => "attr" === XX.kind));
          return CX === (aX.get(RX) ?? []).some((XX => "attr" === XX.kind)) ? 0 : CX ? -1 : 1
        }));
        for (const AX of nX) {
          const fX = RX[AX];
          if (null === fX || void 0 === fX) continue;
          const nX = aX.get(AX);
          if (nX) {
            if (nX.some((XX => !0 === XX.ignore || "none" === XX.kind))) continue;
            for (const RX of nX) {
              const CX = RX.name ?? RX.prop.toLowerCase();
              if (CX) switch (RX.kind) {
                case "attr": {
                  let aX = null;
                  if ("number" === typeof fX && this._nFmt && (aX = this._nFmt.toString(fX)), RX.formatter) {
                    aX = new RX.formatter(this._format).toString(fX)
                  }
                  if (aX = aX ?? fX.toString(), aX) {
                    const RX = DA(CX),
                      fX = this._getPrefix(RX),
                      nX = IA(RX.name, fX);
                    XX.att(null, nX, aX)
                  }
                  break
                }
              }
            }
          } else Xo(fX) || (tA(fX) ? this._builder.text(fX) : this._writeObject(XX, fX, CX))
        }
      }
      _gatherNamespaces(XX, RX) {
        if (RX.has(XX)) return;
        if (RX.add(XX), Array.isArray(XX)) {
          for (const CX of XX) rA(CX) || this._gatherNamespaces(CX, RX);
          return
        }
        const CX = lA(XX);
        CX && this._assignNamespace(CX);
        const fX = qA(XX) ?? [],
          aX = new Map;
        for (const AX of fX) {
          const XX = aX.get(AX.prop) ?? [];
          XX.push(AX), aX.set(AX.prop, XX)
        }
        const nX = [];
        for (const AX of Object.keys(XX)) {
          const RX = XX[AX];
          if (null === RX || void 0 === RX) continue;
          const CX = aX.get(AX);
          if (CX) {
            if (CX.some((XX => !0 === XX.ignore || "none" === XX.kind))) continue;
            for (const XX of CX) XX.name && this._assignNamespace(XX.name)
          }
          nX.push(RX)
        }
        for (const AX of nX) rA(AX) || this._gatherNamespaces(AX, RX)
      }
      _assignNamespace(XX, RX) {
        const CX = DA(XX);
        if (CX?.ns) {
          const XX = CX.ns.toLowerCase();
          this._ns.get(XX) || this._ns.set(XX, RX ?? this._buildNsPrefix(XX))
        } else if ("xmlns" === RX) {
          const XX = CX.name.toLowerCase();
          this._ns.get(XX) || this._ns.set(XX, RX ?? this._buildNsPrefix(XX))
        }
      }
      _buildNsPrefix(XX) {
        let RX, CX = !1;
        do {
          RX = "ns" + this._prefixCount++;
          for (const XX of Array.from(this._ns.values()))
            if (XX === RX) {
              CX = !0;
              break
            }
        } while (CX);
        return RX
      }
    }
    class Co {}
    var fo;
    Co.OpenTag = "<", Co.CloseTag = ">", Co.Slash = "/", Co.Question = "?", Co.Quote = '"', Co.Equal = "=", Co.Space = " ", Co.Semicolon = ":", Co.Dec = "<?xml", Co.Xml = "xml", Co.Xmlns = "xmlns", Co.Xsi = "xsi", Co.VersionKeyword = "version", Co.EncodingKeyword = "encoding", Co.StandaloneKeyword = "standalone",
      function(XX) {
        XX[XX.Declaration = 0] = "Declaration", XX[XX.Tag = 1] = "Tag", XX[XX.Attribute = 2] = "Attribute", XX[XX.Text = 3] = "Text"
      }(fo || (fo = {}));
    class ao {
      constructor(XX) {
        this._ctxStack = [], this._d = 0, this._w = XX
      }
      dec(XX, RX, CX) {
        return this._w.write(Co.Dec), this._writeAttStr(Co.VersionKeyword, XX), RX && this._writeAttStr(Co.EncodingKeyword, RX), void 0 !== CX && this._writeAttStr(Co.StandaloneKeyword, CX ? "yes" : "no"), this._w.write(Co.Question, Co.CloseTag), this
      }
      att(XX, RX, CX) {
        const fX = this._peekContext();
        if (!fX) throw new Error("att() without open element");
        if (fX.closed) throw new Error(`att() after start tag closed for <${fX.name}>`);
        if (this._isXmlnsDecl(XX, RX)) {
          if (RX === Co.Xmlns) fX.defaultNs = CX, this._registerNamespace(fX, "", CX), this._writeAttStr(Co.Xmlns, CX);
          else if (XX) this._registerNamespace(fX, RX, CX), this._writeAttStr(`${XX}:${RX}`, CX);
          else {
            const XX = RX.slice(6);
            this._registerNamespace(fX, XX, CX), this._writeAttStr(RX, CX)
          }
          return fX.lastToken = fo.Attribute, this
        }
        let aX = RX;
        if (XX) {
          aX = `${this._ensurePrefixDeclared(fX,XX)}:${RX}`
        }
        return fX.lastToken = fo.Attribute, this._writeAttStr(aX, CX), this
      }
      ele(XX, RX) {
        const CX = this._peekContext();
        CX && this._closeOpenTagIfNeeded(CX);
        let fX = RX;
        if (XX) {
          fX = `${this._lookupPrefix(XX)??XX}:${RX}`
        }
        return this._pushContext(fX, ++this._d), this._w.write(Co.OpenTag, fX), this
      }
      text(XX) {
        const RX = this._peekContext();
        if (!RX) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(RX), RX.lastToken = fo.Text, this._w.write(this._escText(XX)), this
      }
      end() {
        const XX = this._popContext();
        return XX && (this._d--, XX.closed ? this._w.write(Co.OpenTag, Co.Slash, XX.name, Co.CloseTag) : this._w.write(Co.Slash, Co.CloseTag)), this
      }
      _pushContext(XX, RX) {
        const CX = new ao.Context(XX, RX);
        return this._ctxStack.push(CX), CX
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
      _writeAttStr(XX, RX) {
        this._w.write(Co.Space, XX, Co.Equal, Co.Quote, this._escAttr(RX), Co.Quote)
      }
      _lookupPrefix(XX) {
        let RX = this._ctxStack.length - 1;
        if (RX >= 0)
          do {
            const CX = this._ctxStack[RX--],
              fX = CX.ns2prefix?.get(XX);
            if (fX) return fX
          } while (RX >= 0)
      }
      _escText(XX) {
        return XX.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(XX) {
        return this._escText(XX).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(XX, RX) {
        if (XX) return XX === Co.Xmlns;
        const CX = RX.length,
          fX = Co.Xmlns.length;
        return CX >= fX && (RX.startsWith(Co.Xmlns) && (RX.length == fX || RX[fX] == Co.Semicolon))
      }
      _registerNamespace(XX, RX, CX) {
        if (RX === Co.Xml || RX === Co.Xmlns) throw new Error(`reserved prefix '${RX}'`);
        const fX = XX.prefix2ns.get(RX);
        if (fX && fX !== CX) throw new Error(`prefix '${RX}' already bound to a different namespace`);
        XX.ns2prefix.get(CX) || XX.ns2prefix.set(CX, RX), XX.prefix2ns.set(RX, CX)
      }
      _allocPrefix(XX) {
        let RX = 1;
        for (;;) {
          const CX = "ns" + RX++;
          if (!XX.prefix2ns.has(CX)) return CX
        }
      }
      _ensurePrefixDeclared(XX, RX) {
        const CX = this._lookupPrefix(RX);
        if (CX) return CX;
        if (XX.closed) throw new Error(`can not declare namespace after start tag closed for <${XX.name}>`);
        const fX = this._allocPrefix(XX);
        return this._writeAttStr(`${Co.Xmlns}:${fX}`, RX), this._registerNamespace(XX, fX, RX), fX
      }
      _closeOpenTagIfNeeded(XX) {
        XX.closed || (this._w.write(Co.CloseTag), XX.closed = !0)
      }
    }
    ao.Context = class {
      constructor(XX, RX) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = XX, this.depth = RX
      }
    };
    class no {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        if (0 === RX.length) return this;
        const fX = RX.join("");
        return this._chunks.push(fX), this.count += fX.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Ao {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = XX, this._opts = RX, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        if (0 === RX.length) return this;
        const fX = RX.join("");
        if (0 === fX.length) return this;
        this._pending += fX, this._pendingChars += fX.length;
        const aX = this._opts.flushChars ?? 65536;
        return this._pendingChars >= aX && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const XX = this._encoder.encode(this._pending);
        return this._sink.push(XX), this.count += XX.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const oo = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      io = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var Lo, co;
    ! function(XX) {
      XX.micron = "micron", XX.millimeter = "millimeter", XX.centimeter = "centimeter", XX.inch = "inch", XX.foot = "foot", XX.meter = "meter"
    }(Lo || (Lo = {})),
    function(XX) {
      XX.model = "model", XX.solidsupport = "solidsupport", XX.support = "support", XX.surface = "surface", XX.other = "other"
    }(co || (co = {}));
    const ho = "http://schemas.openxmlformats.org/package/2006/content-types",
      Po = "http://schemas.openxmlformats.org/package/2006/relationships";
    var Go;
    ! function(XX) {
      XX.Relationships = "application/vnd.openxmlformats-package.relationships+xml", XX.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", XX.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", XX.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", XX.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", XX.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", XX.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", XX.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", XX.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", XX.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", XX.Png = "image/png", XX.Jpeg = "image/jpeg", XX.Tiff = "image/tiff", XX.Xml = "application/xml"
    }(Go || (Go = {}));
    const No = "_rels/",
      eo = "3D/",
      bo = "3dmodel.model",
      Qo = ".rels",
      To = "[Content_Types].xml";
    class uo {
      static IsKnown(XX) {
        return uo.Known.has(XX)
      }
      static IsThreeDimModel(XX) {
        return XX === uo.ThreeDimModel
      }
    }
    uo.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", uo.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", uo.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", uo.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", uo.Known = new Set([uo.ThreeDimModel, uo.Thumbnail, uo.PrintTicket, uo.MustPreserve]);
    let jo = (() => {
        let XX, RX, CX = [kA({
            ns: ho,
            name: "Types"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfContentTypes"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      So = (() => {
        let XX, RX, CX, fX, aX = [kA({
            ns: ho,
            name: "Default"
          })],
          nX = [],
          AX = [],
          oX = [],
          iX = [],
          LX = [];
        RX = class {
          constructor(XX, RX) {
            this.ext = (0, ZX.k)(this, AX, void 0), this.ct = ((0, ZX.k)(this, oX), (0, ZX.k)(this, iX, void 0)), (0, ZX.k)(this, LX), this.ext = XX, this.ct = RX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfContentType"), (() => {
          const cX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: {
              ns: ho,
              name: "Extension"
            }
          })], fX = [vA({
            name: {
              ns: ho,
              name: "ContentType"
            }
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: XX => "ext" in XX,
              get: XX => XX.ext,
              set: (XX, RX) => {
                XX.ext = RX
              }
            },
            metadata: cX
          }, AX, oX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: XX => "ct" in XX,
              get: XX => XX.ct,
              set: (XX, RX) => {
                XX.ct = RX
              }
            },
            metadata: cX
          }, iX, LX), (0, ZX.j)(null, XX = {
            value: RX
          }, aX, {
            kind: "class",
            name: RX.name,
            metadata: cX
          }, null, nX), RX = XX.value, cX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cX
          }), (0, ZX.k)(RX, nX)
        })(), RX
      })(),
      zo = (() => {
        let XX, RX, CX = [kA({
            ns: Po,
            name: "Relationships"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfRelationships"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      Wo = (() => {
        let XX, RX, CX, fX, aX, nX = [kA({
            ns: Po,
            name: "Relationship"
          })],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        RX = class {
          constructor(XX, RX, CX) {
            this.id = (0, ZX.k)(this, oX, void 0), this.type = ((0, ZX.k)(this, iX), (0, ZX.k)(this, LX, void 0)), this.target = ((0, ZX.k)(this, cX), (0, ZX.k)(this, dX, void 0)), (0, ZX.k)(this, hX), this.id = XX, this.type = RX, this.target = CX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfRelationship"), (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "Id"
          })], fX = [vA({
            name: "Type"
          })], aX = [vA({
            name: "Target"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: XX => "id" in XX,
              get: XX => XX.id,
              set: (XX, RX) => {
                XX.id = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: XX => "type" in XX,
              get: XX => XX.type,
              set: (XX, RX) => {
                XX.type = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: XX => "target" in XX,
              get: XX => XX.target,
              set: (XX, RX) => {
                XX.target = RX
              }
            },
            metadata: PX
          }, dX, hX), (0, ZX.j)(null, XX = {
            value: RX
          }, nX, {
            kind: "class",
            name: RX.name,
            metadata: PX
          }, null, AX), RX = XX.value, PX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          }), (0, ZX.k)(RX, AX)
        })(), RX
      })();
    class Zo {
      constructor(XX, RX, CX) {
        this.contentTypes = XX, this.relationships = RX, this.model = CX
      }
    }
    class Jo {
      static Zero() {
        return new Jo([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(XX) {
        this.values = XX
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class po {
      constructor(XX) {
        this.o = XX, this._f = new gA(XX)
      }
      toString(XX) {
        return XX.values.map((XX => this._f.toString(XX))).join(" ")
      }
    }
    let Bo = (() => {
        let XX, RX, CX, fX, aX, nX = [kA({
            ns: oo,
            name: "model"
          })],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        RX = class {
          constructor() {
            this.unit = (0, ZX.k)(this, oX, Lo.millimeter), this.requiredextensions = ((0, ZX.k)(this, iX), (0, ZX.k)(this, LX, void 0)), this.recommendedextensions = ((0, ZX.k)(this, cX), (0, ZX.k)(this, dX, void 0)), this.metadata = (0, ZX.k)(this, hX)
          }
        };
        return (0, ZX.o)(RX, "ThreeMfModel"), (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "unit"
          })], fX = [vA({
            name: "requiredextensions"
          })], aX = [vA({
            name: "recommendedextensions"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: XX => "unit" in XX,
              get: XX => XX.unit,
              set: (XX, RX) => {
                XX.unit = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: XX => "requiredextensions" in XX,
              get: XX => XX.requiredextensions,
              set: (XX, RX) => {
                XX.requiredextensions = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: XX => "recommendedextensions" in XX,
              get: XX => XX.recommendedextensions,
              set: (XX, RX) => {
                XX.recommendedextensions = RX
              }
            },
            metadata: PX
          }, dX, hX), (0, ZX.j)(null, XX = {
            value: RX
          }, nX, {
            kind: "class",
            name: RX.name,
            metadata: PX
          }, null, AX), RX = XX.value, PX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          })
        })(), RX.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, ZX.k)(RX, AX), RX
      })(),
      Vo = (() => {
        let XX, RX, CX, fX, aX, nX = [kA({
            ns: oo,
            name: "meta"
          })],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        RX = class {
          constructor(XX, RX, CX, fX) {
            this.name = (0, ZX.k)(this, oX, void 0), this.preserve = ((0, ZX.k)(this, iX), (0, ZX.k)(this, LX, void 0)), this.type = ((0, ZX.k)(this, cX), (0, ZX.k)(this, dX, void 0)), this.value = (0, ZX.k)(this, hX), this.name = XX, this.value = RX, this.preserve = CX, this.type = fX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfMeta"), (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "name"
          })], fX = [vA({
            name: "preserve"
          })], aX = [vA({
            name: "type"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: XX => "name" in XX,
              get: XX => XX.name,
              set: (XX, RX) => {
                XX.name = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: XX => "preserve" in XX,
              get: XX => XX.preserve,
              set: (XX, RX) => {
                XX.preserve = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: XX => "type" in XX,
              get: XX => XX.type,
              set: (XX, RX) => {
                XX.type = RX
              }
            },
            metadata: PX
          }, dX, hX), (0, ZX.j)(null, XX = {
            value: RX
          }, nX, {
            kind: "class",
            name: RX.name,
            metadata: PX
          }, null, AX), RX = XX.value, PX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          }), (0, ZX.k)(RX, AX)
        })(), RX
      })(),
      Mo = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "metadatagroup"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfMetadataGroup"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      Uo = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "resources"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.object = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfResources"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      Fo = (() => {
        let XX, RX, CX, fX, aX, nX, AX, oX, iX, LX = [kA({
            ns: oo,
            name: "object"
          })],
          cX = [],
          dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [],
          bX = [],
          QX = [],
          TX = [],
          uX = [],
          jX = [],
          SX = [],
          zX = [],
          WX = [];
        RX = class {
          constructor(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : co.model;
            this.id = (0, ZX.k)(this, dX, void 0), this.type = ((0, ZX.k)(this, hX), (0, ZX.k)(this, PX, void 0)), this.thumbnail = ((0, ZX.k)(this, GX), (0, ZX.k)(this, NX, void 0)), this.partnumber = ((0, ZX.k)(this, eX), (0, ZX.k)(this, bX, void 0)), this.name = ((0, ZX.k)(this, QX), (0, ZX.k)(this, TX, void 0)), this.pid = ((0, ZX.k)(this, uX), (0, ZX.k)(this, jX, void 0)), this.pindex = ((0, ZX.k)(this, SX), (0, ZX.k)(this, zX, void 0)), this.metadatagroup = (0, ZX.k)(this, WX), this.id = XX, this.type = RX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfObject"), (() => {
          const JX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "id"
          })], fX = [vA({
            name: "type"
          })], aX = [vA({
            name: "thumbnail"
          })], nX = [vA({
            name: "partnumber"
          })], AX = [vA({
            name: "name"
          })], oX = [vA({
            name: "pid"
          })], iX = [vA({
            name: "pindex"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: XX => "id" in XX,
              get: XX => XX.id,
              set: (XX, RX) => {
                XX.id = RX
              }
            },
            metadata: JX
          }, dX, hX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: XX => "type" in XX,
              get: XX => XX.type,
              set: (XX, RX) => {
                XX.type = RX
              }
            },
            metadata: JX
          }, PX, GX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: XX => "thumbnail" in XX,
              get: XX => XX.thumbnail,
              set: (XX, RX) => {
                XX.thumbnail = RX
              }
            },
            metadata: JX
          }, NX, eX), (0, ZX.j)(null, null, nX, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: XX => "partnumber" in XX,
              get: XX => XX.partnumber,
              set: (XX, RX) => {
                XX.partnumber = RX
              }
            },
            metadata: JX
          }, bX, QX), (0, ZX.j)(null, null, AX, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: XX => "name" in XX,
              get: XX => XX.name,
              set: (XX, RX) => {
                XX.name = RX
              }
            },
            metadata: JX
          }, TX, uX), (0, ZX.j)(null, null, oX, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: XX => "pid" in XX,
              get: XX => XX.pid,
              set: (XX, RX) => {
                XX.pid = RX
              }
            },
            metadata: JX
          }, jX, SX), (0, ZX.j)(null, null, iX, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: XX => "pindex" in XX,
              get: XX => XX.pindex,
              set: (XX, RX) => {
                XX.pindex = RX
              }
            },
            metadata: JX
          }, zX, WX), (0, ZX.j)(null, XX = {
            value: RX
          }, LX, {
            kind: "class",
            name: RX.name,
            metadata: JX
          }, null, cX), RX = XX.value, JX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: JX
          }), (0, ZX.k)(RX, cX)
        })(), RX
      })(),
      xo = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "mesh"
          })],
          fX = [];
        RX = class {
          constructor(XX, RX) {
            this.vertices = XX ?? new yo, this.triangles = RX ?? new mo
          }
        };
        return (0, ZX.o)(RX, "ThreeMfMesh"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      yo = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "vertices"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfVertices"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      ko = (() => {
        let XX, RX, CX, fX, aX, nX = [kA({
            ns: oo,
            name: "vertex"
          })],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        RX = class {
          constructor() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, ZX.k)(this, oX, void 0), this.y = ((0, ZX.k)(this, iX), (0, ZX.k)(this, LX, void 0)), this.z = ((0, ZX.k)(this, cX), (0, ZX.k)(this, dX, void 0)), (0, ZX.k)(this, hX), this.x = XX, this.y = RX, this.z = CX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfVertex"), (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "x"
          })], fX = [vA({
            name: "y"
          })], aX = [vA({
            name: "z"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: XX => "x" in XX,
              get: XX => XX.x,
              set: (XX, RX) => {
                XX.x = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: XX => "y" in XX,
              get: XX => XX.y,
              set: (XX, RX) => {
                XX.y = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: XX => "z" in XX,
              get: XX => XX.z,
              set: (XX, RX) => {
                XX.z = RX
              }
            },
            metadata: PX
          }, dX, hX), (0, ZX.j)(null, XX = {
            value: RX
          }, nX, {
            kind: "class",
            name: RX.name,
            metadata: PX
          }, null, AX), RX = XX.value, PX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          }), (0, ZX.k)(RX, AX)
        })(), RX
      })(),
      mo = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "triangles"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfTriangles"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      vo = (() => {
        let XX, RX, CX, fX, aX, nX, AX, oX, iX, LX = [kA({
            ns: oo,
            name: "triangle"
          })],
          cX = [],
          dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [],
          bX = [],
          QX = [],
          TX = [],
          uX = [],
          jX = [],
          SX = [],
          zX = [],
          WX = [];
        RX = class {
          constructor(XX, RX, CX) {
            this.v1 = (0, ZX.k)(this, dX, void 0), this.v2 = ((0, ZX.k)(this, hX), (0, ZX.k)(this, PX, void 0)), this.v3 = ((0, ZX.k)(this, GX), (0, ZX.k)(this, NX, void 0)), this.p1 = ((0, ZX.k)(this, eX), (0, ZX.k)(this, bX, void 0)), this.p2 = ((0, ZX.k)(this, QX), (0, ZX.k)(this, TX, void 0)), this.p3 = ((0, ZX.k)(this, uX), (0, ZX.k)(this, jX, void 0)), this.pid = ((0, ZX.k)(this, SX), (0, ZX.k)(this, zX, void 0)), (0, ZX.k)(this, WX), this.v1 = XX, this.v2 = RX, this.v3 = CX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfTriangle"), (() => {
          const JX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "v1"
          })], fX = [vA({
            name: "v2"
          })], aX = [vA({
            name: "v3"
          })], nX = [vA({
            name: "p1"
          })], AX = [vA({
            name: "p2"
          })], oX = [vA({
            name: "p3"
          })], iX = [vA({
            name: "pid"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: XX => "v1" in XX,
              get: XX => XX.v1,
              set: (XX, RX) => {
                XX.v1 = RX
              }
            },
            metadata: JX
          }, dX, hX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: XX => "v2" in XX,
              get: XX => XX.v2,
              set: (XX, RX) => {
                XX.v2 = RX
              }
            },
            metadata: JX
          }, PX, GX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: XX => "v3" in XX,
              get: XX => XX.v3,
              set: (XX, RX) => {
                XX.v3 = RX
              }
            },
            metadata: JX
          }, NX, eX), (0, ZX.j)(null, null, nX, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: XX => "p1" in XX,
              get: XX => XX.p1,
              set: (XX, RX) => {
                XX.p1 = RX
              }
            },
            metadata: JX
          }, bX, QX), (0, ZX.j)(null, null, AX, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: XX => "p2" in XX,
              get: XX => XX.p2,
              set: (XX, RX) => {
                XX.p2 = RX
              }
            },
            metadata: JX
          }, TX, uX), (0, ZX.j)(null, null, oX, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: XX => "p3" in XX,
              get: XX => XX.p3,
              set: (XX, RX) => {
                XX.p3 = RX
              }
            },
            metadata: JX
          }, jX, SX), (0, ZX.j)(null, null, iX, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: XX => "pid" in XX,
              get: XX => XX.pid,
              set: (XX, RX) => {
                XX.pid = RX
              }
            },
            metadata: JX
          }, zX, WX), (0, ZX.j)(null, XX = {
            value: RX
          }, LX, {
            kind: "class",
            name: RX.name,
            metadata: JX
          }, null, cX), RX = XX.value, JX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: JX
          }), (0, ZX.k)(RX, cX)
        })(), RX
      })(),
      Ko = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "components"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.component = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfComponents"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      qo = (() => {
        let XX, RX, CX, fX, aX = [kA({
            ns: oo,
            name: "component"
          })],
          nX = [],
          AX = [],
          oX = [],
          iX = [],
          LX = [];
        RX = class {
          constructor(XX, RX) {
            this.objectid = (0, ZX.k)(this, AX, void 0), this.transform = ((0, ZX.k)(this, oX), (0, ZX.k)(this, iX, void 0)), (0, ZX.k)(this, LX), this.objectid = XX, this.transform = RX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfComponent"), (() => {
          const cX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "objectid"
          })], fX = [vA({
            name: "transform",
            formatter: po
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: XX => "objectid" in XX,
              get: XX => XX.objectid,
              set: (XX, RX) => {
                XX.objectid = RX
              }
            },
            metadata: cX
          }, AX, oX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: XX => "transform" in XX,
              get: XX => XX.transform,
              set: (XX, RX) => {
                XX.transform = RX
              }
            },
            metadata: cX
          }, iX, LX), (0, ZX.j)(null, XX = {
            value: RX
          }, aX, {
            kind: "class",
            name: RX.name,
            metadata: cX
          }, null, nX), RX = XX.value, cX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cX
          }), (0, ZX.k)(RX, nX)
        })(), RX
      })(),
      Yo = (() => {
        let XX, RX, CX, fX = [kA({
            ns: oo,
            name: "basematerials"
          })],
          aX = [],
          nX = [],
          AX = [];
        RX = class {
          constructor(XX) {
            this.id = (0, ZX.k)(this, nX, void 0), this.base = ((0, ZX.k)(this, AX), []), this.id = XX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfBaseMaterials"), (() => {
          const oX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "id"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: XX => "id" in XX,
              get: XX => XX.id,
              set: (XX, RX) => {
                XX.id = RX
              }
            },
            metadata: oX
          }, nX, AX), (0, ZX.j)(null, XX = {
            value: RX
          }, fX, {
            kind: "class",
            name: RX.name,
            metadata: oX
          }, null, aX), RX = XX.value, oX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oX
          }), (0, ZX.k)(RX, aX)
        })(), RX
      })(),
      Do = (() => {
        let XX, RX, CX, fX, aX = [kA({
            ns: oo,
            name: "base"
          })],
          nX = [],
          AX = [],
          oX = [],
          iX = [],
          LX = [];
        RX = class {
          constructor(XX, RX) {
            this.name = (0, ZX.k)(this, AX, void 0), this.displaycolor = ((0, ZX.k)(this, oX), (0, ZX.k)(this, iX, void 0)), (0, ZX.k)(this, LX), this.name = XX, this.displaycolor = RX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfBase"), (() => {
          const cX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "name"
          })], fX = [vA({
            name: "displaycolor"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: XX => "name" in XX,
              get: XX => XX.name,
              set: (XX, RX) => {
                XX.name = RX
              }
            },
            metadata: cX
          }, AX, oX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: XX => "displaycolor" in XX,
              get: XX => XX.displaycolor,
              set: (XX, RX) => {
                XX.displaycolor = RX
              }
            },
            metadata: cX
          }, iX, LX), (0, ZX.j)(null, XX = {
            value: RX
          }, aX, {
            kind: "class",
            name: RX.name,
            metadata: cX
          }, null, nX), RX = XX.value, cX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cX
          }), (0, ZX.k)(RX, nX)
        })(), RX
      })(),
      Io = (() => {
        let XX, RX, CX = [kA({
            ns: oo,
            name: "build"
          })],
          fX = [];
        RX = class {
          constructor() {
            this.item = []
          }
        };
        return (0, ZX.o)(RX, "ThreeMfBuild"), (() => {
          const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZX.j)(null, XX = {
            value: RX
          }, CX, {
            kind: "class",
            name: RX.name,
            metadata: aX
          }, null, fX), RX = XX.value, aX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aX
          }), (0, ZX.k)(RX, fX)
        })(), RX
      })(),
      wo = (() => {
        let XX, RX, CX, fX, aX, nX = [kA({
            ns: oo,
            name: "item"
          })],
          AX = [],
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        RX = class {
          constructor(XX, RX, CX) {
            this.objectid = (0, ZX.k)(this, oX, void 0), this.transform = ((0, ZX.k)(this, iX), (0, ZX.k)(this, LX, void 0)), this.partnumber = ((0, ZX.k)(this, cX), (0, ZX.k)(this, dX, void 0)), this.metadatagroup = (0, ZX.k)(this, hX), this.objectid = XX, this.transform = RX, this.partnumber = CX
          }
        };
        return (0, ZX.o)(RX, "ThreeMfItem"), (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          CX = [vA({
            name: "objectid"
          })], fX = [vA({
            name: "transform",
            formatter: po
          })], aX = [vA({
            name: "partnumber"
          })], (0, ZX.j)(null, null, CX, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: XX => "objectid" in XX,
              get: XX => XX.objectid,
              set: (XX, RX) => {
                XX.objectid = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, ZX.j)(null, null, fX, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: XX => "transform" in XX,
              get: XX => XX.transform,
              set: (XX, RX) => {
                XX.transform = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, ZX.j)(null, null, aX, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: XX => "partnumber" in XX,
              get: XX => XX.partnumber,
              set: (XX, RX) => {
                XX.partnumber = RX
              }
            },
            metadata: PX
          }, dX, hX), (0, ZX.j)(null, XX = {
            value: RX
          }, nX, {
            kind: "class",
            name: RX.name,
            metadata: PX
          }, null, AX), RX = XX.value, PX && Object.defineProperty(RX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          }), (0, ZX.k)(RX, AX)
        })(), RX
      })();
    class Ho {
      constructor(XX, RX) {
        this._object = new Fo(XX, RX)
      }
      withName(XX) {
        return this._object.name = XX, this
      }
      withThumbnail(XX) {
        return this._object.thumbnail = XX, this
      }
      withProperty(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = XX, this._object.id = RX, this
      }
      build() {
        return this._object
      }
      reset(XX, RX) {
        this._object = new Fo(XX, RX)
      }
    }
    class so extends Ho {
      constructor(XX) {
        super(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : co.model), this._object.content = new Ko
      }
      withComponent(XX, RX) {
        return this._object.content.component.push(new qo(XX, RX)), this
      }
    }
    class Oo extends Ho {
      constructor(XX) {
        super(XX, co.model)
      }
      withPostProcessHandlers(XX, RX) {
        return this._vh = XX, this._th = RX, this
      }
      withData(XX) {
        return this._object.content = this._buildMesh(XX), this
      }
      withMaterial(XX, RX) {
        return this._object.pid = XX, this._object.pindex = RX, this
      }
      _buildMesh(XX) {
        const RX = this._buildVertices(XX.positions),
          CX = this._buildTriangle(XX.indices);
        return new xo(RX, CX)
      }
      _buildVertices(XX) {
        const RX = new yo;
        if (XX)
          for (let CX = 0; CX < XX.length;) {
            const fX = XX[CX++],
              aX = XX[CX++],
              nX = XX[CX++];
            let AX = new ko(fX, aX, nX);
            this._vh && (AX = this._vh(AX)), RX.vertex.push(AX)
          }
        return RX
      }
      _buildTriangle(XX) {
        const RX = new mo;
        if (XX)
          for (let CX = 0; CX < XX.length;) {
            const fX = XX[CX++],
              aX = XX[CX++],
              nX = XX[CX++];
            let AX = new vo(fX, aX, nX);
            this._th && (AX = this._th(AX)), RX.triangle.push(AX)
          }
        return RX
      }
    }
    class go {
      constructor(XX) {
        this._m = new Yo(XX)
      }
      withColor(XX, RX) {
        this._m.base = this._m.base ?? [];
        let CX = this._m.base.find((RX => RX.name.toLowerCase() === XX.toLowerCase()));
        return CX ? (CX.displaycolor = this._rgbaToHex(RX), this) : (CX = new Do(XX, this._rgbaToHex(RX)), this._m.base.push(CX), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(XX) {
        const RX = XX => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(XX, 1 / 2.2)))),
          CX = RX(XX.r).toString(16).padStart(2, "0").toUpperCase(),
          fX = RX(XX.g).toString(16).padStart(2, "0").toUpperCase(),
          aX = RX(XX.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof XX.a) {
          return `#${CX}${fX}${aX}${Math.round(Math.min(255,Math.max(0,255*XX.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${CX}${fX}${aX}`
      }
    }
    class Eo {
      constructor() {
        this._model = new Bo, this._objects = new Map
      }
      withMetaData(XX, RX, CX, fX) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Vo(XX, RX, CX, fX)), this
      }
      withMaterial(XX) {
        return XX instanceof go && (XX = XX.build()), XX && (this._model.resources = this._model.resources ?? new Uo, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(XX)), this
      }
      withMesh(XX) {
        return XX instanceof Oo && (XX = XX.build()), this._model.resources = this._model.resources ?? new Uo, this._model.resources.object.push(XX), this
      }
      withComponents(XX) {
        return XX instanceof so && (XX = XX.build()), this._model.resources = this._model.resources ?? new Uo, this._model.resources.object.push(XX), this
      }
      withBuild(XX, RX, CX) {
        return this._model.build = this._model.build ?? new Io, this._model.build.item?.push(new wo(XX, RX, CX)), this
      }
      withUnit(XX) {
        return this._model.unit = XX, this
      }
      reset() {
        return this._model = new Bo, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    Eo.KnownMetaSet = new Set(Bo.KnownMeta.map((XX => XX.toLowerCase())));
    class to {
      withContentType(XX) {
        this._cts || (this._cts = new jo);
        const RX = this._cts.items;
        return RX.some((RX => RX.ext === XX.ext && RX.ct === XX.ct)) || RX.push(XX), this
      }
      withRelationship(XX) {
        this._rs || (this._rs = new zo);
        const RX = this._rs.items;
        return RX.some((RX => RX.id === XX.id)) || RX.push(XX), this.withContentType(new So("rels", Go.Relationships)), this
      }
      withModel(XX) {
        return XX instanceof Eo && (XX = XX.build()), this._m = XX, this.withContentType(new So("model", Go.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const XX = `${eo}${bo}`;
        if (!this._rs) {
          const RX = `/${XX}`;
          this.withRelationship(new Wo("rel0", uo.ThreeDimModel, RX))
        }
        return new Zo(this._cts, this._rs, this._m)
      }
    }
    class ro {
      constructor(XX) {
        this._o = XX
      }
      get options() {
        return this._o
      }
      async serializeAsync(XX) {
        const RX = await this.ensureZipLibReadyAsync();
        if (!RX) return;
        const CX = RX.Zip,
          fX = RX.ZipDeflate;
        if (!CX || !fX) throw new Error("fflate Zip / ZipDeflate not available");
        const aX = function(XX, RX, CX) {
          const aX = new fX(RX, {
            level: 6
          });
          XX.add(aX);
          const nX = function(XX) {
              return {
                push: (RX, CX) => XX.push(RX, CX)
              }
            }(aX),
            AX = new Ao(nX),
            oX = new ao(AX).dec("1.0", "UTF-8");
          new Ro(oX).serialize(CX), AX.finish()
        };
        for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
        const iX = this.toDocument(...AX);
        if (!iX) return;
        const LX = new CX(XX);
        aX(LX, To, iX.contentTypes), aX(LX, `${No}${Qo}`, iX.relationships), aX(LX, `${eo}${bo}`, iX.model), LX.end()
      }
      toDocument() {
        const XX = (new Eo).withUnit(this._o?.unit ?? Lo.millimeter);
        if (this.options.metadata)
          for (const aX in this.options.metadata) XX.withMetaData(aX, this.options.metadata[aX]);
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return (new to).withModel(this.toModel(XX, ...CX)).build()
      }
    }
    class Xi {
      static async SerializeToMemoryAsync(XX) {
        const RX = new Array;
        let CX = 0;
        for (var fX = arguments.length, aX = new Array(fX > 1 ? fX - 1 : 0), nX = 1; nX < fX; nX++) aX[nX - 1] = arguments[nX];
        if (await XX.serializeAsync((function(XX, fX, aX) {
            RX.push(fX), CX += fX.length
          }), ...aX), !CX) return;
        const AX = new Uint8Array(CX);
        let oX = 0;
        for (const iX of RX) AX.set(iX, oX), oX += iX.length;
        return AX
      }
    }
    class Ri {}
    Ri.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Ci {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = XX, this._to = RX, this._step = CX, this._i = XX
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const XX = this._i;
        return this._i += this._step, XX
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class fi extends ro {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...fi.DefaultOptions,
          ...XX
        })
      }
      toModel(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        CX = CX.filter((XX => XX instanceof df.d || XX instanceof PX.b));
        const aX = new Ci,
          nX = XX,
          AX = new Map,
          oX = this.options.exportInstances ? [] : null;
        for (let iX = 0; iX < CX.length; iX++) {
          const XX = CX[iX];
          if (XX instanceof PX.b) {
            oX?.push(XX);
            continue
          }
          const RX = XX.name || `mesh${iX}`,
            fX = XX.getWorldMatrix(),
            LX = this._handleBabylonTo3mfMatrixTransformToRef(fX, Jo.Zero()),
            cX = XX.yJ;
          if (void 0 === cX) continue;
          const dX = 1 == cX.length;
          for (let CX = 0; CX < cX.length; CX++) {
            const fX = cX[CX],
              oX = this._extractSubMesh(XX, fX);
            if (oX) {
              const XX = dX ? `${RX}` : `${RX}_${CX}`,
                iX = new Oo(aX.next()).withData(oX).withName(XX).build();
              nX.withMesh(iX), nX.withBuild(iX.id, LX), AX.set(fX, iX)
            }
          }
        }
        if (oX && oX.length) {
          const XX = this._groupBy(oX, (XX => XX.saX));
          for (const [RX, CX] of Array.from(XX.entries()))
            if (CX && CX.length)
              for (let XX = 0; XX < CX.length; XX++) {
                const fX = CX[XX].getWorldMatrix(),
                  aX = RX.yJ;
                for (let XX = 0; XX < aX.length; XX++) {
                  const RX = aX[XX],
                    CX = AX.get(RX);
                  CX && nX.withBuild(CX.id, this._handleBabylonTo3mfMatrixTransformToRef(fX, Jo.Zero()))
                }
              }
        }
        return nX.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const XX = globalThis;
          return XX.fflate || await aX.Tools.LoadScriptAsync(Ri.FFLATEUrl), XX.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(XX, RX) {
        const CX = XX.laX();
        if (!CX) return;
        const fX = XX.getVerticesData(fi._PositionKind);
        if (!fX) return;
        if (0 == RX.indexStart && RX.indexCount == CX.length) return {
          positions: fX,
          indices: CX
        };
        const aX = RX.indexStart,
          nX = new Map,
          AX = [],
          oX = new Uint32Array(RX.indexCount);
        for (let iX = 0; iX < RX.indexCount; iX++) {
          const XX = CX[aX + iX];
          let RX = nX.get(XX);
          if (void 0 === RX) {
            RX = nX.size, nX.set(XX, RX);
            const CX = 3 * XX;
            AX.push(fX[CX], fX[CX + 1], fX[CX + 2])
          }
          oX[iX] = RX
        }
        return {
          positions: new Float32Array(AX),
          indices: oX
        }
      }
      _groupBy(XX, RX) {
        const CX = new Map;
        for (const fX of XX) {
          const XX = RX(fX),
            aX = CX.get(XX);
          aX ? aX.push(fX) : CX.set(XX, [fX])
        }
        return CX
      }
      _handleBabylonTo3mfMatrixTransformToRef(XX, RX) {
        const CX = XX.multiplyToRef(fi._R_BJS_TO_3MF, vX.b.Zero()).m;
        return RX.values = [CX[0], CX[1], CX[2], CX[4], CX[5], CX[6], CX[8], CX[9], CX[10], CX[12], CX[13], CX[14]], RX
      }
    }
    fi.DefaultOptions = {
      unit: Lo.meter,
      exportInstances: !1
    }, fi._PositionKind = "position", fi._R_BJS_TO_3MF = vX.b.RotationX(Math.PI / 2).multiply(vX.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);