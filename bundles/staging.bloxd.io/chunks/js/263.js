export const id = 263;
export const ids = [263, 268];
export const modules = {
  54433: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(54367),
      sJ = cJ(41946);
    let nJ = !1;

    function WJ() {
      nJ || (nJ = !0, sJ.c.prototype._sphericalPolynomialTargetSize = 0, sJ.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sJ.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = eJ.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((JJ => {
              this._texture._sphericalPolynomial = JJ, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(JJ) {
          this._texture && (this._texture._sphericalPolynomial = JJ)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  38699: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      Color3: () => eJ.b,
      b: () => eJ.f
    });
    var eJ = cJ(38702);
    (0, eJ.g)()
  },
  39259: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(39268);
    class sJ {
      static GetPlanes(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
        return sJ.GetPlanesToRef(JJ, ZJ), ZJ
      }
      static GetNearPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[2], ZJ.normal.y = cJ[7] + cJ[6], ZJ.normal.z = cJ[11] + cJ[10], ZJ.d = cJ[15] + cJ[14], ZJ.normalize()
      }
      static GetFarPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[2], ZJ.normal.y = cJ[7] - cJ[6], ZJ.normal.z = cJ[11] - cJ[10], ZJ.d = cJ[15] - cJ[14], ZJ.normalize()
      }
      static GetLeftPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[0], ZJ.normal.y = cJ[7] + cJ[4], ZJ.normal.z = cJ[11] + cJ[8], ZJ.d = cJ[15] + cJ[12], ZJ.normalize()
      }
      static GetRightPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[0], ZJ.normal.y = cJ[7] - cJ[4], ZJ.normal.z = cJ[11] - cJ[8], ZJ.d = cJ[15] - cJ[12], ZJ.normalize()
      }
      static GetTopPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[1], ZJ.normal.y = cJ[7] - cJ[5], ZJ.normal.z = cJ[11] - cJ[9], ZJ.d = cJ[15] - cJ[13], ZJ.normalize()
      }
      static GetBottomPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[1], ZJ.normal.y = cJ[7] + cJ[5], ZJ.normal.z = cJ[11] + cJ[9], ZJ.d = cJ[15] + cJ[13], ZJ.normalize()
      }
      static GetPlanesToRef(JJ, ZJ) {
        sJ.GetNearPlaneToRef(JJ, ZJ[0]), sJ.GetFarPlaneToRef(JJ, ZJ[1]), sJ.GetLeftPlaneToRef(JJ, ZJ[2]), sJ.GetRightPlaneToRef(JJ, ZJ[3]), sJ.GetTopPlaneToRef(JJ, ZJ[4]), sJ.GetBottomPlaneToRef(JJ, ZJ[5])
      }
      static IsPointInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; cJ++)
          if (ZJ[cJ].dotCoordinate(JJ) < 0) return !1;
        return !0
      }
    }
  },
  39268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
      }
      gsJ() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sJ(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let JJ = this.normal.getHashCode();
        return JJ = 397 * JJ ^ this.d, JJ
      }
      normalize() {
        const JJ = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ZJ = 0;
        return 0 !== JJ && (ZJ = 1 / JJ), this.normal.x *= ZJ, this.normal.y *= ZJ, this.normal.z *= ZJ, this.d *= ZJ, this
      }
      transform(JJ) {
        const ZJ = sJ._TmpMatrix;
        JJ.invertToRef(ZJ);
        const cJ = ZJ.m,
          eJ = this.normal.x,
          nJ = this.normal.y,
          WJ = this.normal.z,
          PJ = this.d,
          xJ = eJ * cJ[0] + nJ * cJ[1] + WJ * cJ[2] + PJ * cJ[3],
          FJ = eJ * cJ[4] + nJ * cJ[5] + WJ * cJ[6] + PJ * cJ[7],
          iJ = eJ * cJ[8] + nJ * cJ[9] + WJ * cJ[10] + PJ * cJ[11],
          hJ = eJ * cJ[12] + nJ * cJ[13] + WJ * cJ[14] + PJ * cJ[15];
        return new sJ(xJ, FJ, iJ, hJ)
      }
      dotCoordinate(JJ) {
        return this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z + this.d
      }
      copyFromPoints(JJ, ZJ, cJ) {
        const eJ = ZJ.x - JJ.x,
          sJ = ZJ.y - JJ.y,
          nJ = ZJ.z - JJ.z,
          WJ = cJ.x - JJ.x,
          PJ = cJ.y - JJ.y,
          xJ = cJ.z - JJ.z,
          FJ = sJ * xJ - nJ * PJ,
          iJ = nJ * WJ - eJ * xJ,
          hJ = eJ * PJ - sJ * WJ,
          SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
        let RJ;
        return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
      }
      isFrontFacingTo(JJ, ZJ) {
        return eJ.o.Dot(this.normal, JJ) <= ZJ
      }
      signedDistanceTo(JJ) {
        return eJ.o.Dot(JJ, this.normal) + this.d
      }
      static FromArray(JJ) {
        return new sJ(JJ[0], JJ[1], JJ[2], JJ[3])
      }
      static FromPoints(JJ, ZJ, cJ) {
        const eJ = new sJ(0, 0, 0, 0);
        return eJ.copyFromPoints(JJ, ZJ, cJ), eJ
      }
      static FromPositionAndNormal(JJ, ZJ) {
        const cJ = new sJ(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(JJ, ZJ, cJ)
      }
      static FromPositionAndNormalToRef(JJ, ZJ, cJ) {
        return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
      }
      static SignedDistanceToPlaneFromPositionAndNormal(JJ, ZJ, cJ) {
        const sJ = -(ZJ.x * JJ.x + ZJ.y * JJ.y + ZJ.z * JJ.z);
        return eJ.o.Dot(cJ, ZJ) + sJ
      }
    }
    sJ._TmpMatrix = eJ.e.Identity()
  },
  38576: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Matrix: () => eJ.e,
      Quaternion: () => eJ.f,
      RegisterMathVector: () => eJ.j,
      TmpVectors: () => eJ.k,
      Vector2: () => eJ.n,
      Jt: () => eJ.o,
      Vector4: () => eJ.r
    });
    var eJ = cJ(38579);
    (0, eJ.j)()
  },
  39584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.x = JJ, this.y = ZJ, this.width = cJ, this.height = eJ
      }
      toGlobal(JJ, ZJ) {
        return new eJ(this.x * JJ, this.y * ZJ, this.width * JJ, this.height * ZJ)
      }
      toGlobalToRef(JJ, ZJ, cJ) {
        return cJ.x = this.x * JJ, cJ.y = this.y * ZJ, cJ.width = this.width * JJ, cJ.height = this.height * ZJ, this
      }
      clone() {
        return new eJ(this.x, this.y, this.width, this.height)
      }
    }
  },
  54367: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(41937),
      WJ = cJ(38584),
      PJ = cJ(38702);
    class xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.name = JJ, this.worldAxisForNormal = ZJ, this.worldAxisForFileX = cJ, this.worldAxisForFileY = eJ
      }
    }
    class FJ {
      static _NearestPow2Floor(JJ) {
        return JJ <= 1 ? 1 : 1 << Math.floor(Math.log2(JJ))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(JJ) {
        if (!JJ.isCube) return null;
        JJ.rM()?.TC().flushFramebuffer();
        const ZJ = JJ.getSize().width,
          cJ = JJ._sphericalPolynomialTargetSize,
          eJ = cJ > 0 ? this._NearestPow2Floor(cJ) : 0,
          sJ = !JJ.noMipmap && !0 === JJ._texture?.generateMipMaps,
          nJ = eJ > 0 && eJ < ZJ && sJ,
          WJ = nJ ? Math.max(0, Math.round(Math.log2(ZJ / eJ))) : 0,
          PJ = nJ ? Math.max(1, Math.floor(ZJ / Math.pow(2, WJ))) : ZJ,
          xJ = JJ.readPixels(0, WJ, void 0, !1),
          FJ = JJ.readPixels(1, WJ, void 0, !1);
        let iJ, hJ;
        JJ.isRenderTarget ? (iJ = JJ.readPixels(3, WJ, void 0, !1), hJ = JJ.readPixels(2, WJ, void 0, !1)) : (iJ = JJ.readPixels(2, WJ, void 0, !1), hJ = JJ.readPixels(3, WJ, void 0, !1));
        const SJ = JJ.readPixels(4, WJ, void 0, !1),
          RJ = JJ.readPixels(5, WJ, void 0, !1),
          CJ = JJ.gammaSpace,
          tJ = eJ > 0 && eJ < ZJ && !nJ;
        return new Promise((JJ => {
          Promise.all([FJ, xJ, iJ, hJ, SJ, RJ]).then((cJ => {
            let [sJ, nJ, WJ, xJ, FJ, iJ] = cJ, hJ = PJ;
            if (tJ) {
              const JJ = 4;
              sJ = this._DownsampleFace(sJ, ZJ, eJ, JJ), nJ = this._DownsampleFace(nJ, ZJ, eJ, JJ), WJ = this._DownsampleFace(WJ, ZJ, eJ, JJ), xJ = this._DownsampleFace(xJ, ZJ, eJ, JJ), FJ = this._DownsampleFace(FJ, ZJ, eJ, JJ), iJ = this._DownsampleFace(iJ, ZJ, eJ, JJ), hJ = eJ
            }
            const SJ = {
              size: hJ,
              right: nJ,
              left: sJ,
              up: WJ,
              down: xJ,
              front: FJ,
              back: iJ,
              format: 5,
              type: sJ instanceof Float32Array ? 1 : 0,
              gammaSpace: CJ
            };
            JJ(this.ConvertCubeMapToSphericalPolynomial(SJ))
          }))
        }))
      }
      static _AreaElement(JJ, ZJ) {
        return Math.atan2(JJ * ZJ, Math.sqrt(JJ * JJ + ZJ * ZJ + 1))
      }
      static _DownsampleFace(JJ, ZJ, cJ, eJ) {
        const sJ = JJ instanceof Float32Array ? JJ : Float32Array.from(JJ),
          nJ = cJ * cJ * eJ,
          WJ = new Float32Array(nJ),
          PJ = ZJ / cJ,
          xJ = 1 / (PJ * PJ);
        for (let iJ = 0; iJ < cJ; iJ++) {
          const JJ = Math.floor(iJ * PJ),
            nJ = Math.floor((iJ + 1) * PJ);
          for (let FJ = 0; FJ < cJ; FJ++) {
            const hJ = Math.floor(FJ * PJ),
              SJ = Math.floor((FJ + 1) * PJ),
              RJ = (iJ * cJ + FJ) * eJ;
            for (let cJ = 0; cJ < eJ; cJ++) {
              let PJ = 0;
              for (let WJ = JJ; WJ < nJ; WJ++)
                for (let JJ = hJ; JJ < SJ; JJ++) PJ += sJ[(WJ * ZJ + JJ) * eJ + cJ];
              WJ[RJ + cJ] = PJ * xJ
            }
          }
        }
        if (JJ instanceof Float32Array) return WJ;
        const FJ = new(0, JJ.constructor)(nJ);
        for (let iJ = 0; iJ < nJ; iJ++) FJ[iJ] = WJ[iJ] + .5 | 0;
        return FJ
      }
      static ConvertCubeMapToSphericalPolynomial(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = ZJ > 0 ? this._NearestPow2Floor(ZJ) : 0;
        if (cJ > 0 && JJ.size > cJ) {
          const ZJ = 5 === JJ.format ? 4 : 3,
            eJ = ["right", "left", "up", "down", "front", "back"],
            sJ = {};
          for (const nJ of eJ) sJ[nJ] = this._DownsampleFace(JJ[nJ], JJ.size, cJ, ZJ);
          JJ = {
            ...JJ,
            ...sJ,
            size: cJ
          }
        }
        const eJ = new nJ.b;
        let xJ = 0;
        const FJ = 2 / JJ.size,
          iJ = FJ,
          hJ = .5 * FJ,
          SJ = hJ - 1;
        for (let nJ = 0; nJ < 6; nJ++) {
          const ZJ = this._FileFaces[nJ],
            cJ = JJ[ZJ.name];
          let RJ = SJ;
          const CJ = 5 === JJ.format ? 4 : 3;
          for (let nJ = 0; nJ < JJ.size; nJ++) {
            let tJ = SJ;
            for (let iJ = 0; iJ < JJ.size; iJ++) {
              const SJ = ZJ.worldAxisForFileX.scale(tJ).add(ZJ.worldAxisForFileY.scale(RJ)).add(ZJ.worldAxisForNormal);
              SJ.normalize();
              const gJ = this._AreaElement(tJ - hJ, RJ - hJ) - this._AreaElement(tJ - hJ, RJ + hJ) - this._AreaElement(tJ + hJ, RJ - hJ) + this._AreaElement(tJ + hJ, RJ + hJ);
              let pJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 0],
                qJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 1],
                jJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 2];
              isNaN(pJ) && (pJ = 0), isNaN(qJ) && (qJ = 0), isNaN(jJ) && (jJ = 0), 0 === JJ.type && (pJ /= 255, qJ /= 255, jJ /= 255), JJ.gammaSpace && (pJ = Math.pow((0, sJ.Clamp)(pJ), WJ.f), qJ = Math.pow((0, sJ.Clamp)(qJ), WJ.f), jJ = Math.pow((0, sJ.Clamp)(jJ), WJ.f));
              const IJ = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const JJ = Math.max(pJ, qJ, jJ);
                if (JJ > IJ) {
                  const ZJ = IJ / JJ;
                  pJ *= ZJ, qJ *= ZJ, jJ *= ZJ
                }
              } else pJ = (0, sJ.Clamp)(pJ, 0, IJ), qJ = (0, sJ.Clamp)(qJ, 0, IJ), jJ = (0, sJ.Clamp)(jJ, 0, IJ);
              const wJ = new PJ.b(pJ, qJ, jJ);
              eJ.addLight(SJ, wJ, gJ), xJ += gJ, tJ += FJ
            }
            RJ += iJ
          }
        }
        const RJ = 6 * (4 * Math.PI) / 6 / xJ;
        return eJ.scaleInPlace(RJ), eJ.convertIncidentRadianceToIrradiance(), eJ.convertIrradianceToLambertianRadiance(), nJ.f.FromHarmonics(eJ)
      }
    }
    FJ._FileFaces = [new xJ("right", new eJ.o(1, 0, 0), new eJ.o(0, 0, -1), new eJ.o(0, -1, 0)), new xJ("left", new eJ.o(-1, 0, 0), new eJ.o(0, 0, 1), new eJ.o(0, -1, 0)), new xJ("up", new eJ.o(0, 1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, 1)), new xJ("down", new eJ.o(0, -1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, -1)), new xJ("front", new eJ.o(0, 0, 1), new eJ.o(1, 0, 0), new eJ.o(0, -1, 0)), new xJ("back", new eJ.o(0, 0, -1), new eJ.o(-1, 0, 0), new eJ.o(0, -1, 0))], FJ.MAX_HDRI_VALUE = 4096, FJ.PRESERVE_CLAMPED_COLORS = !1
  },
  54218: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.g,
      h: () => eJ.r
    });
    var eJ = cJ(41988);
    (0, eJ.v)()
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  54400: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(54390),
      sJ = cJ(54407);
    class nJ {
      static ExpandRGBDTexture(JJ) {
        const ZJ = JJ._texture;
        if (!ZJ || !JJ.isRGBD) return;
        const sJ = ZJ.TC(),
          nJ = sJ.getCaps(),
          WJ = ZJ.isReady;
        let PJ = !1;
        nJ.textureHalfFloatRender && nJ.textureHalfFloatLinearFiltering ? (PJ = !0, ZJ.type = 2) : nJ.textureFloatRender && nJ.textureFloatLinearFiltering && (PJ = !0, ZJ.type = 1), PJ && (ZJ.isReady = !1, ZJ._isRGBD = !1, ZJ.invertY = !1);
        const xJ = async () => {
          const nJ = sJ.isWebGPU,
            WJ = nJ ? 1 : 0;
          ZJ.isReady = !1, nJ ? await cJ.e(661).then((() => cJ(65005))) : await cJ.e(643).then((() => cJ(65012)));
          const PJ = new eJ.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sJ, !1, void 0, ZJ.type, void 0, null, !1, void 0, WJ);
          PJ.externalTextureSamplerBinding = !0;
          const xJ = sJ.createRenderTargetTexture(ZJ.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: ZJ.samplingMode,
            type: ZJ.type,
            format: 5
          });
          PJ.onEffectCreatedObservable.addOnce((cJ => {
            cJ.executeWhenCompiled((() => {
              PJ.onApply = JJ => {
                JJ._bindTexture("textureSampler", ZJ), JJ.setFloat2("scale", 1, 1)
              }, JJ.rM()?.postProcessManager.directRender([PJ], xJ, !0), sJ.restoreDefaultFramebuffer(), sJ._releaseTexture(ZJ), PJ && PJ.dispose(), xJ._swapAndDie(ZJ), ZJ.isReady = !0
            }))
          }))
        };
        PJ && (WJ ? xJ() : JJ.onLoadObservable.addOnce(xJ))
      }
      static async EncodeTextureToRGBD(JJ, ZJ) {
        let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return ZJ.TC().isWebGPU ? await cJ.e(662).then((() => cJ(65023))) : await cJ.e(644).then((() => cJ(65020))), await (0, sJ.c)("rgbdEncode", JJ, ZJ, eJ, 1, 5)
      }
    }
  },
  64874: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AsyncLoop: () => eJ.d,
      RegisterTools: () => eJ.e,
      Tools: () => eJ.h,
      className: () => eJ.j
    });
    var eJ = cJ(42042);
    (0, eJ.e)()
  },
  54453: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    class eJ {
      constructor(JJ) {
        this._pendingActions = new Array, this._workerInfos = JJ.map((JJ => ({
          workerPromise: Promise.resolve(JJ),
          idle: !0
        })))
      }
      dispose() {
        for (const JJ of this._workerInfos) JJ.workerPromise.then((JJ => {
          JJ.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(JJ) {
        this._executeOnIdleWorker(JJ) || this._pendingActions.push(JJ)
      }
      _executeOnIdleWorker(JJ) {
        for (const ZJ of this._workerInfos)
          if (ZJ.idle) return this._execute(ZJ, JJ), !0;
        return !1
      }
      _execute(JJ, ZJ) {
        JJ.idle = !1, JJ.workerPromise.then((cJ => {
          ZJ(cJ, (() => {
            const ZJ = this._pendingActions.shift();
            ZJ ? this._execute(JJ, ZJ) : JJ.idle = !0
          }))
        }))
      }
    }
    class sJ extends eJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.DefaultOptions;
        super([]), this._maxWorkers = JJ, this._createWorkerAsync = ZJ, this._options = cJ
      }
      push(JJ) {
        if (!this._executeOnIdleWorker(JJ))
          if (this._workerInfos.length < this._maxWorkers) {
            const ZJ = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ZJ), this._execute(ZJ, JJ)
          } else this._pendingActions.push(JJ)
      }
      _execute(JJ, ZJ) {
        JJ.timeoutId && (clearTimeout(JJ.timeoutId), delete JJ.timeoutId), super._execute(JJ, ((cJ, eJ) => {
          ZJ(cJ, (() => {
            eJ(), JJ.idle && (JJ.timeoutId = setTimeout((() => {
              JJ.workerPromise.then((JJ => {
                JJ.terminate()
              }));
              const ZJ = this._workerInfos.indexOf(JJ); - 1 !== ZJ && this._workerInfos.splice(ZJ, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sJ.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  64907: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AbstractThreeMfSerializer: () => UP,
      BVHExporter: () => QW,
      ContentTypeFileName: () => qP,
      DefaultXmlSerializerFormatOptions: () => rW,
      DefaultXmlSerializerNumberOptions: () => BW,
      EXT_lights_area: () => ps,
      EXT_mesh_gpu_instancing: () => ue,
      EXT_texture_avif: () => FW,
      EXT_texture_webp: () => nW,
      GLTF2Export: () => de,
      GLTFData: () => FJ,
      GetXmlFieldMeta: () => KW,
      GetXmlName: () => lW,
      IsQualifiedName: () => VW,
      KHR_draco_mesh_compression: () => Ue,
      KHR_interactivity: () => is,
      KHR_lights_punctual: () => Ws,
      KHR_materials_anisotropy: () => Ls,
      KHR_materials_clearcoat: () => as,
      KHR_materials_coat: () => ks,
      KHR_materials_diffuse_roughness: () => On,
      KHR_materials_diffuse_transmission: () => Ks,
      KHR_materials_dispersion: () => Ds,
      KHR_materials_emissive_strength: () => fs,
      KHR_materials_fuzz: () => Rn,
      KHR_materials_ior: () => os,
      KHR_materials_iridescence: () => en,
      KHR_materials_openpbr: () => Dn,
      KHR_materials_sheen: () => Pn,
      KHR_materials_specular: () => pn,
      KHR_materials_transmission: () => wn,
      KHR_materials_unlit: () => Hn,
      KHR_materials_volume: () => Qn,
      KHR_materials_volume_scatter: () => dn,
      KHR_texture_basisu: () => ZW,
      KHR_texture_transform: () => fn,
      Known3mfRelationshipTypes: () => jP,
      KnownI3mfContentType: () => RP,
      Matrix3d: () => EP,
      MatrixFormatter: () => HP,
      ModelFileName: () => gP,
      NumberFormatter: () => XW,
      OBJExport: () => WJ,
      Object3dDirName: () => tP,
      OpenXmlContentTypesNamespace: () => hP,
      OpenXmlRelationshipsNamespace: () => SP,
      RegisterEXT_lights_area: () => Is,
      RegisterEXT_mesh_gpu_instancing: () => Ke,
      RegisterEXT_texture_avif: () => hW,
      RegisterEXT_texture_webp: () => PW,
      RegisterKHR_draco_mesh_compression: () => oe,
      RegisterKHR_interactivity: () => Ss,
      RegisterKHR_lights_punctual: () => xs,
      RegisterKHR_materials_anisotropy: () => bs,
      RegisterKHR_materials_clearcoat: () => zs,
      RegisterKHR_materials_coat: () => Ms,
      RegisterKHR_materials_diffuse_roughness: () => Nn,
      RegisterKHR_materials_diffuse_transmission: () => Ns,
      RegisterKHR_materials_dispersion: () => rs,
      RegisterKHR_materials_emissive_strength: () => Us,
      RegisterKHR_materials_fuzz: () => tn,
      RegisterKHR_materials_ior: () => Zn,
      RegisterKHR_materials_iridescence: () => nn,
      RegisterKHR_materials_openpbr: () => rn,
      RegisterKHR_materials_sheen: () => Fn,
      RegisterKHR_materials_specular: () => jn,
      RegisterKHR_materials_transmission: () => An,
      RegisterKHR_materials_unlit: () => vn,
      RegisterKHR_materials_volume: () => Gn,
      RegisterKHR_materials_volume_scatter: () => Yn,
      RegisterKHR_texture_basisu: () => eW,
      RegisterKHR_texture_transform: () => Un,
      RelationshipDirName: () => CP,
      RelationshipFileName: () => pP,
      ResolveFormatOptions: () => fW,
      ResolveNumberOptions: () => mW,
      STLExport: () => SW,
      ST_ObjectType: () => iP,
      ST_Unit: () => FP,
      StringXmlWriter: () => nP,
      ThreeDimModelNamespace: () => PP,
      ThreeMf: () => TP,
      ThreeMfBase: () => lP,
      ThreeMfBaseMaterials: () => KP,
      ThreeMfBuild: () => NP,
      ThreeMfComponent: () => OP,
      ThreeMfComponents: () => uP,
      ThreeMfComponentsBuilder: () => BP,
      ThreeMfContentType: () => wP,
      ThreeMfContentTypes: () => IP,
      ThreeMfDocument: () => bP,
      ThreeMfDocumentBuilder: () => XP,
      ThreeMfItem: () => yP,
      ThreeMfMaterialBuilder: () => mP,
      ThreeMfMesh: () => GP,
      ThreeMfMeshBuilder: () => rP,
      ThreeMfMeta: () => vP,
      ThreeMfMetadataGroup: () => zP,
      ThreeMfModel: () => aP,
      ThreeMfModelBuilder: () => fP,
      ThreeMfObject: () => VP,
      ThreeMfObjectBuilder: () => DP,
      ThreeMfRelationship: () => AP,
      ThreeMfRelationships: () => LP,
      ThreeMfResources: () => QP,
      ThreeMfSerializer: () => Zx,
      ThreeMfSerializerGlobalConfiguration: () => oP,
      ThreeMfTriangle: () => YP,
      ThreeMfTriangles: () => MP,
      ThreeMfVertex: () => dP,
      ThreeMfVertices: () => kP,
      ToQualifiedString: () => DW,
      TokenType: () => eP,
      TriangleSetsNamespace: () => xP,
      USDZExportAsync: () => vW,
      Utf8XmlWriterToBytes: () => WP,
      XmlAttr: () => uW,
      XmlBuilder: () => sP,
      XmlElem: () => OW,
      XmlIgnore: () => YW,
      XmlName: () => MW,
      XmlNameToParts: () => yW,
      XmlSerializer: () => ZP,
      _ConvertToGLTFPBRMetallicRoughness: () => Ec,
      _SolveMetallic: () => bc,
      __IGLTFExporterExtension: () => PJ
    });
    var eJ = cJ(38576),
      sJ = cJ(64874),
      nJ = cJ(42243);
    class WJ {
      static OBJ(JJ, ZJ, cJ, WJ) {
        const PJ = [];
        let xJ = 1,
          FJ = 1;
        ZJ && (cJ || (cJ = "mat"), PJ.push("mtllib " + cJ + ".mtl"));
        for (let iJ = 0; iJ < JJ.length; iJ++) {
          const cJ = JJ[iJ],
            hJ = cJ.name || `mesh${iJ}}`;
          PJ.push(`o ${hJ}`);
          let SJ = null;
          if (WJ) {
            const JJ = cJ.computeWorldMatrix(!0);
            SJ = new eJ.Matrix, JJ.invertToRef(SJ), cJ.bakeTransformIntoVertices(JJ)
          }
          if (ZJ) {
            const JJ = cJ.material;
            JJ && PJ.push("usemtl " + JJ.id)
          }
          const RJ = cJ.geometry;
          if (!RJ) {
            sJ.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const CJ = RJ.getVerticesData("position"),
            tJ = RJ.getVerticesData("normal"),
            gJ = RJ.getVerticesData("uv"),
            pJ = RJ.cnJ();
          let qJ = 0,
            jJ = 0;
          if (!CJ || !pJ) {
            sJ.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const IJ = JJ[0].rM().useRightHandedSystem ? 1 : -1;
          for (let JJ = 0; JJ < CJ.length; JJ += 3) PJ.push("v " + CJ[JJ] * IJ + " " + CJ[JJ + 1] + " " + CJ[JJ + 2]), qJ++;
          if (null != tJ)
            for (let JJ = 0; JJ < tJ.length; JJ += 3) PJ.push("vn " + tJ[JJ] * IJ + " " + tJ[JJ + 1] + " " + tJ[JJ + 2]);
          if (null != gJ)
            for (let JJ = 0; JJ < gJ.length; JJ += 2) PJ.push("vt " + gJ[JJ] + " " + gJ[JJ + 1]), jJ++;
          const wJ = ["", "", ""],
            LJ = (cJ.material || cJ.rM().defaultMaterial)._getEffectiveOrientation(cJ),
            [AJ, bJ] = LJ === nJ.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let JJ = 0; JJ < pJ.length; JJ += 3) {
            const ZJ = [String(pJ[JJ] + xJ), String(pJ[JJ + AJ] + xJ), String(pJ[JJ + bJ] + xJ)],
              cJ = [String(pJ[JJ] + FJ), String(pJ[JJ + AJ] + FJ), String(pJ[JJ + bJ] + FJ)],
              eJ = ZJ,
              sJ = null != gJ ? cJ : wJ,
              nJ = null != tJ ? ZJ : wJ;
            PJ.push("f " + eJ[0] + "/" + sJ[0] + "/" + nJ[0] + " " + eJ[1] + "/" + sJ[1] + "/" + nJ[1] + " " + eJ[2] + "/" + sJ[2] + "/" + nJ[2])
          }
          WJ && SJ && cJ.bakeTransformIntoVertices(SJ), xJ += qJ, FJ += jJ
        }
        return PJ.join("\n")
      }
      static MTL(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const cJ = [],
          eJ = JJ.material;
        cJ.push("newmtl " + ZJ), cJ.push("  Ns " + eJ.specularPower.toFixed(4)), cJ.push("  Ni 1.5000"), cJ.push("  d " + eJ.alpha.toFixed(4)), cJ.push("  Tr 0.0000"), cJ.push("  Tf 1.0000 1.0000 1.0000"), cJ.push("  illum 2"), cJ.push("  Ka " + eJ.ambientColor.r.toFixed(4) + " " + eJ.ambientColor.g.toFixed(4) + " " + eJ.ambientColor.b.toFixed(4)), cJ.push("  Kd " + eJ.diffuseColor.r.toFixed(4) + " " + eJ.diffuseColor.g.toFixed(4) + " " + eJ.diffuseColor.b.toFixed(4)), cJ.push("  Ks " + eJ.specularColor.r.toFixed(4) + " " + eJ.specularColor.g.toFixed(4) + " " + eJ.specularColor.b.toFixed(4)), cJ.push("  Ke " + eJ.emissiveColor.r.toFixed(4) + " " + eJ.emissiveColor.g.toFixed(4) + " " + eJ.emissiveColor.b.toFixed(4));
        eJ.ambientTexture && cJ.push("  map_Ka " + eJ.ambientTexture.name), eJ.diffuseTexture && cJ.push("  map_Kd " + eJ.diffuseTexture.name), eJ.specularTexture && cJ.push("  map_Ks " + eJ.specularTexture.name), eJ.bumpTexture && cJ.push("  map_bump -imfchan z " + eJ.bumpTexture.name), eJ.opacityTexture && cJ.push("  map_d " + eJ.opacityTexture.name);
        return cJ.join("\n")
      }
    }
    var PJ = 0,
      xJ = cJ(54218);
    class FJ {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const JJ in this.files) {
          const ZJ = this.files[JJ],
            cJ = new Blob([ZJ], {
              type: (0, xJ.d)(JJ)
            });
          sJ.Tools.Download(cJ, JJ)
        }
      }
    }
    var iJ = cJ(43141),
      hJ = cJ(43073),
      SJ = cJ(54212),
      RJ = cJ(43084),
      CJ = cJ(41786),
      tJ = cJ(38604),
      gJ = cJ(38699),
      pJ = cJ(38615);
    const qJ = pJ.HighestCommonFactor,
      jJ = {
        ...pJ,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: qJ
      };
    var IJ = cJ(54407),
      wJ = cJ(43109),
      LJ = cJ(54168),
      AJ = cJ(54177),
      bJ = cJ(54424);
    (0, bJ.RegisterDumpTools)();
    var EJ = cJ(41949),
      HJ = cJ(41952),
      aJ = cJ(40256),
      vJ = cJ(42058),
      zJ = cJ(42449),
      QJ = cJ(54400);
    let VJ = 0;
    const GJ = (JJ, ZJ, cJ, eJ) => {
        if (!JJ[cJ]) {
          const sJ = JJ.useDelayedTextureLoading;
          JJ.useDelayedTextureLoading = !1;
          const nJ = JJ._blockEntityCollection;
          JJ._blockEntityCollection = !1;
          const WJ = zJ.f.CreateFromBase64String(ZJ, eJ + VJ++, JJ, !0, !1, zJ.f.BILINEAR_SAMPLINGMODE);
          JJ._blockEntityCollection = nJ;
          const PJ = JJ.TC().getLoadedTexturesCache(),
            xJ = PJ.indexOf(WJ.getInternalTexture()); - 1 !== xJ && PJ.splice(xJ, 1), WJ.isRGBD = !0, WJ.wrapU = zJ.f.CLAMP_ADDRESSMODE, WJ.wrapV = zJ.f.CLAMP_ADDRESSMODE, JJ[cJ] = WJ, JJ.useDelayedTextureLoading = sJ, QJ.c.ExpandRGBDTexture(WJ);
          const FJ = JJ.TC().UC.add((() => {
            WJ.isRGBD = !0;
            const ZJ = JJ.onBeforeRenderObservable.add((() => {
              WJ.isReady() && (JJ.onBeforeRenderObservable.remove(ZJ), QJ.c.ExpandRGBDTexture(WJ))
            }))
          }));
          JJ.XM.add((() => {
            JJ.TC().UC.remove(FJ)
          }))
        }
        return JJ[cJ]
      },
      kJ = JJ => GJ(JJ, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      dJ = JJ => GJ(JJ, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      MJ = JJ => GJ(JJ, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var YJ = cJ(42035),
      uJ = cJ(38579),
      OJ = cJ(42085),
      KJ = cJ(42237),
      lJ = cJ(42328);
    class NJ extends KJ.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let yJ = (() => {
      var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
      let iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ = lJ.d,
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [];
      return JJ = class extends jJ {
        get useEnergyConservation() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set useEnergyConservation(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set useSmithVisibilityHeightCorrelated(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get useSphericalHarmonics() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set useSphericalHarmonics(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, EJ.c)(this, sJ, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(JJ) {
          (0, EJ.e)(this, sJ, JJ, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, EJ.c)(this, nJ, "f")
        }
        set mixIblRadianceWithIrradiance(JJ) {
          (0, EJ.e)(this, nJ, JJ, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, EJ.c)(this, WJ, "f")
        }
        set useLegacySpecularEnergyConservation(JJ) {
          (0, EJ.e)(this, WJ, JJ, "f")
        }
        get baseDiffuseModel() {
          return (0, EJ.c)(this, PJ, "f")
        }
        set baseDiffuseModel(JJ) {
          (0, EJ.e)(this, PJ, JJ, "f")
        }
        get dielectricSpecularModel() {
          return (0, EJ.c)(this, xJ, "f")
        }
        set dielectricSpecularModel(JJ) {
          (0, EJ.e)(this, xJ, JJ, "f")
        }
        get conductorSpecularModel() {
          return (0, EJ.c)(this, FJ, "f")
        }
        set conductorSpecularModel(JJ) {
          (0, EJ.e)(this, FJ, JJ, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(iJ) {
          let hJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(iJ, "PBRBRDF", 90, new NJ, hJ), this._useEnergyConservation = JJ.DEFAULT_USE_ENERGY_CONSERVATION, ZJ.set(this, (0, EJ.i)(this, IJ, JJ.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, EJ.i)(this, wJ), JJ.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), cJ.set(this, (0, EJ.i)(this, LJ, JJ.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, EJ.i)(this, AJ), JJ.DEFAULT_USE_SPHERICAL_HARMONICS), eJ.set(this, (0, EJ.i)(this, bJ, JJ.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, EJ.i)(this, aJ), JJ.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), sJ.set(this, (0, EJ.i)(this, vJ, JJ.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, EJ.i)(this, zJ), JJ.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), nJ.set(this, (0, EJ.i)(this, QJ, JJ.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, EJ.i)(this, VJ), JJ.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), WJ.set(this, (0, EJ.i)(this, GJ, JJ.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, EJ.i)(this, kJ), JJ.DEFAULT_DIFFUSE_MODEL), PJ.set(this, (0, EJ.i)(this, dJ, JJ.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, EJ.i)(this, MJ), JJ.DEFAULT_DIELECTRIC_SPECULAR_MODEL), xJ.set(this, (0, EJ.i)(this, YJ, JJ.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, EJ.i)(this, uJ), JJ.DEFAULT_CONDUCTOR_SPECULAR_MODEL), FJ.set(this, (0, EJ.i)(this, OJ, JJ.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, EJ.i)(this, KJ), this._internalMarkAllSubMeshesAsMiscDirty = iJ._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(JJ) {
          JJ.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, JJ.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, JJ.SPHERICAL_HARMONICS = this._useSphericalHarmonics, JJ.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, JJ.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, JJ.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, JJ.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, JJ.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, JJ.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, nJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, xJ = new WeakMap, FJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(jJ[Symbol.metadata] ?? null) : void 0;
        iJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], hJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], SJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], RJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], CJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], tJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], gJ = [(0, HJ.I)("baseDiffuseModel"), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], pJ = [(0, HJ.I)("dielectricSpecularModel"), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], qJ = [(0, HJ.I)("conductorSpecularModel"), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], (0, EJ.h)(JJ, null, iJ, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useEnergyConservation" in JJ,
            get: JJ => JJ.useEnergyConservation,
            set: (JJ, ZJ) => {
              JJ.useEnergyConservation = ZJ
            }
          },
          metadata: ZJ
        }, IJ, wJ), (0, EJ.h)(JJ, null, hJ, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useSmithVisibilityHeightCorrelated" in JJ,
            get: JJ => JJ.useSmithVisibilityHeightCorrelated,
            set: (JJ, ZJ) => {
              JJ.useSmithVisibilityHeightCorrelated = ZJ
            }
          },
          metadata: ZJ
        }, LJ, AJ), (0, EJ.h)(JJ, null, SJ, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useSphericalHarmonics" in JJ,
            get: JJ => JJ.useSphericalHarmonics,
            set: (JJ, ZJ) => {
              JJ.useSphericalHarmonics = ZJ
            }
          },
          metadata: ZJ
        }, bJ, aJ), (0, EJ.h)(JJ, null, RJ, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useSpecularGlossinessInputEnergyConservation" in JJ,
            get: JJ => JJ.useSpecularGlossinessInputEnergyConservation,
            set: (JJ, ZJ) => {
              JJ.useSpecularGlossinessInputEnergyConservation = ZJ
            }
          },
          metadata: ZJ
        }, vJ, zJ), (0, EJ.h)(JJ, null, CJ, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "mixIblRadianceWithIrradiance" in JJ,
            get: JJ => JJ.mixIblRadianceWithIrradiance,
            set: (JJ, ZJ) => {
              JJ.mixIblRadianceWithIrradiance = ZJ
            }
          },
          metadata: ZJ
        }, QJ, VJ), (0, EJ.h)(JJ, null, tJ, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useLegacySpecularEnergyConservation" in JJ,
            get: JJ => JJ.useLegacySpecularEnergyConservation,
            set: (JJ, ZJ) => {
              JJ.useLegacySpecularEnergyConservation = ZJ
            }
          },
          metadata: ZJ
        }, GJ, kJ), (0, EJ.h)(JJ, null, gJ, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "baseDiffuseModel" in JJ,
            get: JJ => JJ.baseDiffuseModel,
            set: (JJ, ZJ) => {
              JJ.baseDiffuseModel = ZJ
            }
          },
          metadata: ZJ
        }, dJ, MJ), (0, EJ.h)(JJ, null, pJ, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "dielectricSpecularModel" in JJ,
            get: JJ => JJ.dielectricSpecularModel,
            set: (JJ, ZJ) => {
              JJ.dielectricSpecularModel = ZJ
            }
          },
          metadata: ZJ
        }, YJ, uJ), (0, EJ.h)(JJ, null, qJ, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "conductorSpecularModel" in JJ,
            get: JJ => JJ.conductorSpecularModel,
            set: (JJ, ZJ) => {
              JJ.conductorSpecularModel = ZJ
            }
          },
          metadata: ZJ
        }, OJ, KJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ.DEFAULT_USE_ENERGY_CONSERVATION = !0, JJ.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, JJ.DEFAULT_USE_SPHERICAL_HARMONICS = !0, JJ.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, JJ.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, JJ.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, JJ.DEFAULT_DIFFUSE_MODEL = 0, JJ.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, JJ.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, JJ
    })();
    var DJ = cJ(42232),
      BJ = cJ(38702),
      rJ = cJ(42234),
      mJ = cJ(42062),
      fJ = cJ(42308),
      XJ = cJ(42302),
      UJ = cJ(42314),
      TJ = cJ(42295);
    class oJ extends KJ.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let JZ = (() => {
      var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
      let iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ = lJ.d,
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        NJ = [],
        yJ = [],
        DJ = [],
        rJ = [],
        mJ = [],
        fJ = [],
        UJ = [],
        JZ = [],
        ZZ = [],
        cZ = [],
        eZ = [],
        sZ = [],
        nZ = [],
        WZ = [],
        PZ = [];
      return JJ = class extends bJ {
        get isEnabled() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set isEnabled(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get indexOfRefraction() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set indexOfRefraction(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get texture() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set texture(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, EJ.c)(this, sJ, "f")
        }
        set useRoughnessFromMainTexture(JJ) {
          (0, EJ.e)(this, sJ, JJ, "f")
        }
        get textureRoughness() {
          return (0, EJ.c)(this, nJ, "f")
        }
        set textureRoughness(JJ) {
          (0, EJ.e)(this, nJ, JJ, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, EJ.c)(this, WJ, "f")
        }
        set remapF0OnInterfaceChange(JJ) {
          (0, EJ.e)(this, WJ, JJ, "f")
        }
        get bumpTexture() {
          return (0, EJ.c)(this, PJ, "f")
        }
        set bumpTexture(JJ) {
          (0, EJ.e)(this, PJ, JJ, "f")
        }
        get isTintEnabled() {
          return (0, EJ.c)(this, xJ, "f")
        }
        set isTintEnabled(JJ) {
          (0, EJ.e)(this, xJ, JJ, "f")
        }
        get tintTexture() {
          return (0, EJ.c)(this, FJ, "f")
        }
        set tintTexture(JJ) {
          (0, EJ.e)(this, FJ, JJ, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(iJ) {
          let hJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(iJ, "PBRClearCoat", 100, new oJ, hJ), this._isEnabled = !1, ZJ.set(this, (0, EJ.i)(this, aJ, !1)), this.intensity = ((0, EJ.i)(this, vJ), (0, EJ.i)(this, zJ, 1)), this.roughness = ((0, EJ.i)(this, QJ), (0, EJ.i)(this, VJ, 0)), this._indexOfRefraction = ((0, EJ.i)(this, GJ), JJ._DefaultIndexOfRefraction), cJ.set(this, (0, EJ.i)(this, kJ, JJ._DefaultIndexOfRefraction)), this._texture = ((0, EJ.i)(this, dJ), null), eJ.set(this, (0, EJ.i)(this, MJ, null)), this._useRoughnessFromMainTexture = ((0, EJ.i)(this, YJ), !0), sJ.set(this, (0, EJ.i)(this, uJ, !0)), this._textureRoughness = ((0, EJ.i)(this, OJ), null), nJ.set(this, (0, EJ.i)(this, KJ, null)), this._remapF0OnInterfaceChange = ((0, EJ.i)(this, NJ), !0), WJ.set(this, (0, EJ.i)(this, yJ, !0)), this._bumpTexture = ((0, EJ.i)(this, DJ), null), PJ.set(this, (0, EJ.i)(this, rJ, null)), this._isTintEnabled = ((0, EJ.i)(this, mJ), !1), xJ.set(this, (0, EJ.i)(this, fJ, !1)), this.tintColor = ((0, EJ.i)(this, UJ), (0, EJ.i)(this, JZ, BJ.b.White())), this.tintColorAtDistance = ((0, EJ.i)(this, ZZ), (0, EJ.i)(this, cZ, 1)), this.tintThickness = ((0, EJ.i)(this, eZ), (0, EJ.i)(this, sZ, 1)), this._tintTexture = ((0, EJ.i)(this, nZ), null), FJ.set(this, (0, EJ.i)(this, WZ, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, EJ.i)(this, PZ), this._internalMarkAllSubMeshesAsTexturesDirty = iJ._dirtyCallbacks[1]
        }
        isReadyForSubMesh(JJ, ZJ, cJ) {
          if (!this._isEnabled) return !0;
          const eJ = this._material._disableBumpMap;
          if (JJ._areTexturesDirty && ZJ.texturesEnabled) {
            if (this._texture && XJ.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && XJ.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (cJ.getCaps().standardDerivatives && this._bumpTexture && XJ.e.ClearCoatBumpTextureEnabled && !eJ && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && XJ.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ZJ, cJ) {
          this._isEnabled ? (ZJ.CLEARCOAT = !0, ZJ.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ZJ.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, ZJ._areTexturesDirty && cJ.texturesEnabled && (this._texture && XJ.e.ClearCoatTextureEnabled ? (0, TJ.T)(this._texture, ZJ, "CLEARCOAT_TEXTURE") : ZJ.CLEARCOAT_TEXTURE = !1, this._textureRoughness && XJ.e.ClearCoatTextureEnabled ? (0, TJ.T)(this._textureRoughness, ZJ, "CLEARCOAT_TEXTURE_ROUGHNESS") : ZJ.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && XJ.e.ClearCoatBumpTextureEnabled ? (0, TJ.T)(this._bumpTexture, ZJ, "CLEARCOAT_BUMP") : ZJ.CLEARCOAT_BUMP = !1, ZJ.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === JJ._DefaultIndexOfRefraction, this._isTintEnabled ? (ZJ.CLEARCOAT_TINT = !0, this._tintTexture && XJ.e.ClearCoatTintTextureEnabled ? ((0, TJ.T)(this._tintTexture, ZJ, "CLEARCOAT_TINT_TEXTURE"), ZJ.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : ZJ.CLEARCOAT_TINT_TEXTURE = !1) : (ZJ.CLEARCOAT_TINT = !1, ZJ.CLEARCOAT_TINT_TEXTURE = !1))) : (ZJ.CLEARCOAT = !1, ZJ.CLEARCOAT_TEXTURE = !1, ZJ.CLEARCOAT_TEXTURE_ROUGHNESS = !1, ZJ.CLEARCOAT_BUMP = !1, ZJ.CLEARCOAT_TINT = !1, ZJ.CLEARCOAT_TINT_TEXTURE = !1, ZJ.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ZJ.CLEARCOAT_DEFAULTIOR = !1, ZJ.CLEARCOAT_TEXTUREDIRECTUV = 0, ZJ.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, ZJ.CLEARCOAT_BUMPDIRECTUV = 0, ZJ.CLEARCOAT_REMAP_F0 = !1, ZJ.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, ZJ.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(JJ, ZJ, cJ, eJ) {
          if (!this._isEnabled) return;
          const sJ = eJ.materialDefines,
            nJ = this._material.isFrozen,
            WJ = this._material._disableBumpMap,
            PJ = this._material._invertNormalMapX,
            xJ = this._material._invertNormalMapY;
          if (!JJ.useUbo || !nJ || !JJ.isSync) {
            (this._texture || this._textureRoughness) && XJ.e.ClearCoatTextureEnabled && (JJ.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, TJ.v)(this._texture, JJ, "clearCoat"), this._textureRoughness && !sJ.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, TJ.v)(this._textureRoughness, JJ, "clearCoatRoughness")), this._bumpTexture && cJ.getCaps().standardDerivatives && XJ.e.ClearCoatTextureEnabled && !WJ && (JJ.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, TJ.v)(this._bumpTexture, JJ, "clearCoatBump"), ZJ._mirroredCameraPosition ? JJ.updateFloat2("vClearCoatTangentSpaceParams", PJ ? 1 : -1, xJ ? 1 : -1) : JJ.updateFloat2("vClearCoatTangentSpaceParams", PJ ? -1 : 1, xJ ? -1 : 1)), this._tintTexture && XJ.e.ClearCoatTintTextureEnabled && (JJ.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, TJ.v)(this._tintTexture, JJ, "clearCoatTint")), JJ.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const eJ = 1 - this._indexOfRefraction,
              nJ = 1 + this._indexOfRefraction,
              FJ = Math.pow(-eJ / nJ, 2),
              iJ = 1 / this._indexOfRefraction;
            JJ.updateFloat4("vClearCoatRefractionParams", FJ, iJ, eJ, nJ), this._isTintEnabled && (JJ.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), JJ.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          ZJ.texturesEnabled && (this._texture && XJ.e.ClearCoatTextureEnabled && JJ.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !sJ.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && XJ.e.ClearCoatTextureEnabled && JJ.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && cJ.getCaps().standardDerivatives && XJ.e.ClearCoatBumpTextureEnabled && !WJ && JJ.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && XJ.e.ClearCoatTintTextureEnabled && JJ.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(JJ) {
          return this._texture === JJ || (this._textureRoughness === JJ || (this._bumpTexture === JJ || this._tintTexture === JJ))
        }
        getActiveTextures(JJ) {
          this._texture && JJ.push(this._texture), this._textureRoughness && JJ.push(this._textureRoughness), this._bumpTexture && JJ.push(this._bumpTexture), this._tintTexture && JJ.push(this._tintTexture)
        }
        getAnimatables(JJ) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && JJ.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && JJ.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && JJ.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && JJ.push(this._tintTexture)
        }
        dispose(JJ) {
          JJ && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(JJ, ZJ, cJ) {
          return JJ.CLEARCOAT_BUMP && ZJ.addFallback(cJ++, "CLEARCOAT_BUMP"), JJ.CLEARCOAT_TINT && ZJ.addFallback(cJ++, "CLEARCOAT_TINT"), JJ.CLEARCOAT && ZJ.addFallback(cJ++, "CLEARCOAT"), cJ
        }
        getSamplers(JJ) {
          JJ.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, nJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, xJ = new WeakMap, FJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(bJ[Symbol.metadata] ?? null) : void 0;
        iJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], hJ = [(0, HJ.I)()], SJ = [(0, HJ.I)()], RJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], CJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], tJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], gJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], pJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], qJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], jJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], IJ = [(0, HJ.l)()], wJ = [(0, HJ.I)()], LJ = [(0, HJ.I)()], AJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], (0, EJ.h)(JJ, null, iJ, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: ZJ
        }, aJ, vJ), (0, EJ.h)(JJ, null, RJ, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "indexOfRefraction" in JJ,
            get: JJ => JJ.indexOfRefraction,
            set: (JJ, ZJ) => {
              JJ.indexOfRefraction = ZJ
            }
          },
          metadata: ZJ
        }, kJ, dJ), (0, EJ.h)(JJ, null, CJ, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "texture" in JJ,
            get: JJ => JJ.texture,
            set: (JJ, ZJ) => {
              JJ.texture = ZJ
            }
          },
          metadata: ZJ
        }, MJ, YJ), (0, EJ.h)(JJ, null, tJ, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRoughnessFromMainTexture" in JJ,
            get: JJ => JJ.useRoughnessFromMainTexture,
            set: (JJ, ZJ) => {
              JJ.useRoughnessFromMainTexture = ZJ
            }
          },
          metadata: ZJ
        }, uJ, OJ), (0, EJ.h)(JJ, null, gJ, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "textureRoughness" in JJ,
            get: JJ => JJ.textureRoughness,
            set: (JJ, ZJ) => {
              JJ.textureRoughness = ZJ
            }
          },
          metadata: ZJ
        }, KJ, NJ), (0, EJ.h)(JJ, null, pJ, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: JJ => "remapF0OnInterfaceChange" in JJ,
            get: JJ => JJ.remapF0OnInterfaceChange,
            set: (JJ, ZJ) => {
              JJ.remapF0OnInterfaceChange = ZJ
            }
          },
          metadata: ZJ
        }, yJ, DJ), (0, EJ.h)(JJ, null, qJ, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "bumpTexture" in JJ,
            get: JJ => JJ.bumpTexture,
            set: (JJ, ZJ) => {
              JJ.bumpTexture = ZJ
            }
          },
          metadata: ZJ
        }, rJ, mJ), (0, EJ.h)(JJ, null, jJ, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isTintEnabled" in JJ,
            get: JJ => JJ.isTintEnabled,
            set: (JJ, ZJ) => {
              JJ.isTintEnabled = ZJ
            }
          },
          metadata: ZJ
        }, fJ, UJ), (0, EJ.h)(JJ, null, AJ, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintTexture" in JJ,
            get: JJ => JJ.tintTexture,
            set: (JJ, ZJ) => {
              JJ.tintTexture = ZJ
            }
          },
          metadata: ZJ
        }, WZ, PZ), (0, EJ.h)(null, null, hJ, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensity" in JJ,
            get: JJ => JJ.intensity,
            set: (JJ, ZJ) => {
              JJ.intensity = ZJ
            }
          },
          metadata: ZJ
        }, zJ, QJ), (0, EJ.h)(null, null, SJ, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "roughness" in JJ,
            get: JJ => JJ.roughness,
            set: (JJ, ZJ) => {
              JJ.roughness = ZJ
            }
          },
          metadata: ZJ
        }, VJ, GJ), (0, EJ.h)(null, null, IJ, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintColor" in JJ,
            get: JJ => JJ.tintColor,
            set: (JJ, ZJ) => {
              JJ.tintColor = ZJ
            }
          },
          metadata: ZJ
        }, JZ, ZZ), (0, EJ.h)(null, null, wJ, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintColorAtDistance" in JJ,
            get: JJ => JJ.tintColorAtDistance,
            set: (JJ, ZJ) => {
              JJ.tintColorAtDistance = ZJ
            }
          },
          metadata: ZJ
        }, cZ, eZ), (0, EJ.h)(null, null, LJ, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintThickness" in JJ,
            get: JJ => JJ.tintThickness,
            set: (JJ, ZJ) => {
              JJ.tintThickness = ZJ
            }
          },
          metadata: ZJ
        }, sZ, nZ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ._DefaultIndexOfRefraction = 1.5, JJ
    })();
    class ZZ extends KJ.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let cZ = (() => {
      var JJ, ZJ, cJ, eJ;
      let sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ = lJ.d,
        SJ = [],
        RJ = [],
        CJ = [],
        tJ = [],
        gJ = [],
        pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        aJ = [];
      return JJ = class extends hJ {
        get isEnabled() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set isEnabled(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get texture() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set texture(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get thicknessTexture() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set thicknessTexture(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(sJ) {
          let nJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(sJ, "PBRIridescence", 110, new ZZ, nJ), this._isEnabled = !1, ZJ.set(this, (0, EJ.i)(this, SJ, !1)), this.intensity = ((0, EJ.i)(this, RJ), (0, EJ.i)(this, CJ, 1)), this.minimumThickness = ((0, EJ.i)(this, tJ), (0, EJ.i)(this, gJ, JJ._DefaultMinimumThickness)), this.maximumThickness = ((0, EJ.i)(this, pJ), (0, EJ.i)(this, qJ, JJ._DefaultMaximumThickness)), this.indexOfRefraction = ((0, EJ.i)(this, jJ), (0, EJ.i)(this, IJ, JJ._DefaultIndexOfRefraction)), this._texture = ((0, EJ.i)(this, wJ), null), cJ.set(this, (0, EJ.i)(this, LJ, null)), this._thicknessTexture = ((0, EJ.i)(this, AJ), null), eJ.set(this, (0, EJ.i)(this, bJ, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, EJ.i)(this, aJ), this._internalMarkAllSubMeshesAsTexturesDirty = sJ._dirtyCallbacks[1]
        }
        isReadyForSubMesh(JJ, ZJ) {
          if (!this._isEnabled) return !0;
          if (JJ._areTexturesDirty && ZJ.texturesEnabled) {
            if (this._texture && XJ.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && XJ.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(JJ, ZJ) {
          this._isEnabled ? (JJ.IRIDESCENCE = !0, JJ._areTexturesDirty && ZJ.texturesEnabled && (this._texture && XJ.e.IridescenceTextureEnabled ? (0, TJ.T)(this._texture, JJ, "IRIDESCENCE_TEXTURE") : JJ.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && XJ.e.IridescenceTextureEnabled ? (0, TJ.T)(this._thicknessTexture, JJ, "IRIDESCENCE_THICKNESS_TEXTURE") : JJ.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (JJ.IRIDESCENCE = !1, JJ.IRIDESCENCE_TEXTURE = !1, JJ.IRIDESCENCE_THICKNESS_TEXTURE = !1, JJ.IRIDESCENCE_TEXTUREDIRECTUV = 0, JJ.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(JJ, ZJ) {
          if (!this._isEnabled) return;
          const cJ = this._material.isFrozen;
          JJ.useUbo && cJ && JJ.isSync || ((this._texture || this._thicknessTexture) && XJ.e.IridescenceTextureEnabled && (JJ.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, TJ.v)(this._texture, JJ, "iridescence"), this._thicknessTexture && (0, TJ.v)(this._thicknessTexture, JJ, "iridescenceThickness")), JJ.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), ZJ.texturesEnabled && (this._texture && XJ.e.IridescenceTextureEnabled && JJ.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && XJ.e.IridescenceTextureEnabled && JJ.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(JJ) {
          return this._texture === JJ || this._thicknessTexture === JJ
        }
        getActiveTextures(JJ) {
          this._texture && JJ.push(this._texture), this._thicknessTexture && JJ.push(this._thicknessTexture)
        }
        getAnimatables(JJ) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && JJ.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && JJ.push(this._thicknessTexture)
        }
        dispose(JJ) {
          JJ && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(JJ, ZJ, cJ) {
          return JJ.IRIDESCENCE && ZJ.addFallback(cJ++, "IRIDESCENCE"), cJ
        }
        getSamplers(JJ) {
          JJ.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(hJ[Symbol.metadata] ?? null) : void 0;
        sJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], nJ = [(0, HJ.I)()], WJ = [(0, HJ.I)()], PJ = [(0, HJ.I)()], xJ = [(0, HJ.I)()], FJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], iJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], (0, EJ.h)(JJ, null, sJ, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: ZJ
        }, SJ, RJ), (0, EJ.h)(JJ, null, FJ, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "texture" in JJ,
            get: JJ => JJ.texture,
            set: (JJ, ZJ) => {
              JJ.texture = ZJ
            }
          },
          metadata: ZJ
        }, LJ, AJ), (0, EJ.h)(JJ, null, iJ, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "thicknessTexture" in JJ,
            get: JJ => JJ.thicknessTexture,
            set: (JJ, ZJ) => {
              JJ.thicknessTexture = ZJ
            }
          },
          metadata: ZJ
        }, bJ, aJ), (0, EJ.h)(null, null, nJ, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensity" in JJ,
            get: JJ => JJ.intensity,
            set: (JJ, ZJ) => {
              JJ.intensity = ZJ
            }
          },
          metadata: ZJ
        }, CJ, tJ), (0, EJ.h)(null, null, WJ, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "minimumThickness" in JJ,
            get: JJ => JJ.minimumThickness,
            set: (JJ, ZJ) => {
              JJ.minimumThickness = ZJ
            }
          },
          metadata: ZJ
        }, gJ, pJ), (0, EJ.h)(null, null, PJ, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "maximumThickness" in JJ,
            get: JJ => JJ.maximumThickness,
            set: (JJ, ZJ) => {
              JJ.maximumThickness = ZJ
            }
          },
          metadata: ZJ
        }, qJ, jJ), (0, EJ.h)(null, null, xJ, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "indexOfRefraction" in JJ,
            get: JJ => JJ.indexOfRefraction,
            set: (JJ, ZJ) => {
              JJ.indexOfRefraction = ZJ
            }
          },
          metadata: ZJ
        }, IJ, wJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ._DefaultMinimumThickness = 100, JJ._DefaultMaximumThickness = 400, JJ._DefaultIndexOfRefraction = 1.3, JJ
    })();
    class eZ extends KJ.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let sZ = (() => {
      var JJ, ZJ, cJ, eJ;
      let sJ, nJ, WJ, PJ, xJ, FJ = lJ.d,
        iJ = [],
        hJ = [],
        SJ = [],
        RJ = [],
        CJ = [],
        tJ = [],
        gJ = [],
        pJ = [],
        qJ = [],
        jJ = [];
      return JJ = class extends FJ {
        get isEnabled() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set isEnabled(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        set angle(JJ) {
          this.direction.x = Math.cos(JJ), this.direction.y = Math.sin(JJ)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set texture(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get legacy() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set legacy(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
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
        constructor(JJ) {
          let sJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(JJ, "PBRAnisotropic", 110, new eZ, sJ), this._isEnabled = !1, ZJ.set(this, (0, EJ.i)(this, iJ, !1)), this.intensity = ((0, EJ.i)(this, hJ), (0, EJ.i)(this, SJ, 1)), this.direction = ((0, EJ.i)(this, RJ), (0, EJ.i)(this, CJ, new uJ.n(1, 0))), this._texture = ((0, EJ.i)(this, tJ), null), cJ.set(this, (0, EJ.i)(this, gJ, null)), this._legacy = ((0, EJ.i)(this, pJ), !1), eJ.set(this, (0, EJ.i)(this, qJ, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, EJ.i)(this, jJ), this._internalMarkAllSubMeshesAsTexturesDirty = JJ._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = JJ._dirtyCallbacks[16]
        }
        isReadyForSubMesh(JJ, ZJ) {
          return !this._isEnabled || !(JJ._areTexturesDirty && ZJ.texturesEnabled && this._texture && XJ.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(JJ, ZJ, cJ) {
          this._isEnabled ? (JJ.ANISOTROPIC = this._isEnabled, this._isEnabled && !cJ.isVerticesDataPresent(OJ.j.TangentKind) && (JJ._needUVs = !0, JJ.MAINUV1 = !0), JJ._areTexturesDirty && ZJ.texturesEnabled && (this._texture && XJ.e.AnisotropicTextureEnabled ? (0, TJ.T)(this._texture, JJ, "ANISOTROPIC_TEXTURE") : JJ.ANISOTROPIC_TEXTURE = !1), JJ._areMiscDirty && (JJ.ANISOTROPIC_LEGACY = this._legacy)) : (JJ.ANISOTROPIC = !1, JJ.ANISOTROPIC_TEXTURE = !1, JJ.ANISOTROPIC_TEXTUREDIRECTUV = 0, JJ.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(JJ, ZJ) {
          if (!this._isEnabled) return;
          const cJ = this._material.isFrozen;
          JJ.useUbo && cJ && JJ.isSync || (this._texture && XJ.e.AnisotropicTextureEnabled && (JJ.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, TJ.v)(this._texture, JJ, "anisotropy")), JJ.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), ZJ.texturesEnabled && this._texture && XJ.e.AnisotropicTextureEnabled && JJ.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(JJ) {
          return this._texture === JJ
        }
        getActiveTextures(JJ) {
          this._texture && JJ.push(this._texture)
        }
        getAnimatables(JJ) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && JJ.push(this._texture)
        }
        dispose(JJ) {
          JJ && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(JJ, ZJ, cJ) {
          return JJ.ANISOTROPIC && ZJ.addFallback(cJ++, "ANISOTROPIC"), cJ
        }
        getSamplers(JJ) {
          JJ.push("anisotropySampler")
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
        parse(JJ, ZJ, cJ) {
          super.parse(JJ, ZJ, cJ), void 0 === JJ.legacy && (this.legacy = !0)
        }
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(FJ[Symbol.metadata] ?? null) : void 0;
        sJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], nJ = [(0, HJ.I)()], WJ = [(0, HJ.D)()], PJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], xJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], (0, EJ.h)(JJ, null, sJ, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: ZJ
        }, iJ, hJ), (0, EJ.h)(JJ, null, PJ, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "texture" in JJ,
            get: JJ => JJ.texture,
            set: (JJ, ZJ) => {
              JJ.texture = ZJ
            }
          },
          metadata: ZJ
        }, gJ, pJ), (0, EJ.h)(JJ, null, xJ, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: JJ => "legacy" in JJ,
            get: JJ => JJ.legacy,
            set: (JJ, ZJ) => {
              JJ.legacy = ZJ
            }
          },
          metadata: ZJ
        }, qJ, jJ), (0, EJ.h)(null, null, nJ, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensity" in JJ,
            get: JJ => JJ.intensity,
            set: (JJ, ZJ) => {
              JJ.intensity = ZJ
            }
          },
          metadata: ZJ
        }, SJ, RJ), (0, EJ.h)(null, null, WJ, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "direction" in JJ,
            get: JJ => JJ.direction,
            set: (JJ, ZJ) => {
              JJ.direction = ZJ
            }
          },
          metadata: ZJ
        }, CJ, tJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ
    })();
    class nZ extends KJ.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let WZ = (() => {
      var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
      let xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ = lJ.d,
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [];
      return JJ = class extends pJ {
        get isEnabled() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set isEnabled(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set linkSheenWithAlbedo(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get texture() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set texture(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, EJ.c)(this, sJ, "f")
        }
        set useRoughnessFromMainTexture(JJ) {
          (0, EJ.e)(this, sJ, JJ, "f")
        }
        get roughness() {
          return (0, EJ.c)(this, nJ, "f")
        }
        set roughness(JJ) {
          (0, EJ.e)(this, nJ, JJ, "f")
        }
        get textureRoughness() {
          return (0, EJ.c)(this, WJ, "f")
        }
        set textureRoughness(JJ) {
          (0, EJ.e)(this, WJ, JJ, "f")
        }
        get albedoScaling() {
          return (0, EJ.c)(this, PJ, "f")
        }
        set albedoScaling(JJ) {
          (0, EJ.e)(this, PJ, JJ, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(JJ) {
          let xJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(JJ, "Sheen", 120, new nZ, xJ), this._isEnabled = !1, ZJ.set(this, (0, EJ.i)(this, qJ, !1)), this._linkSheenWithAlbedo = ((0, EJ.i)(this, jJ), !1), cJ.set(this, (0, EJ.i)(this, IJ, !1)), this.intensity = ((0, EJ.i)(this, wJ), (0, EJ.i)(this, LJ, 1)), this.color = ((0, EJ.i)(this, AJ), (0, EJ.i)(this, bJ, BJ.b.White())), this._texture = ((0, EJ.i)(this, aJ), null), eJ.set(this, (0, EJ.i)(this, vJ, null)), this._useRoughnessFromMainTexture = ((0, EJ.i)(this, zJ), !0), sJ.set(this, (0, EJ.i)(this, QJ, !0)), this._roughness = ((0, EJ.i)(this, VJ), null), nJ.set(this, (0, EJ.i)(this, GJ, null)), this._textureRoughness = ((0, EJ.i)(this, kJ), null), WJ.set(this, (0, EJ.i)(this, dJ, null)), this._albedoScaling = ((0, EJ.i)(this, MJ), !1), PJ.set(this, (0, EJ.i)(this, YJ, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, EJ.i)(this, uJ), this._internalMarkAllSubMeshesAsTexturesDirty = JJ._dirtyCallbacks[1]
        }
        isReadyForSubMesh(JJ, ZJ) {
          if (!this._isEnabled) return !0;
          if (JJ._areTexturesDirty && ZJ.texturesEnabled) {
            if (this._texture && XJ.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && XJ.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(JJ, ZJ) {
          this._isEnabled ? (JJ.SHEEN = !0, JJ.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, JJ.SHEEN_ROUGHNESS = null !== this._roughness, JJ.SHEEN_ALBEDOSCALING = this._albedoScaling, JJ.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, JJ._areTexturesDirty && ZJ.texturesEnabled && (this._texture && XJ.e.SheenTextureEnabled ? ((0, TJ.T)(this._texture, JJ, "SHEEN_TEXTURE"), JJ.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : JJ.SHEEN_TEXTURE = !1, this._textureRoughness && XJ.e.SheenTextureEnabled ? (0, TJ.T)(this._textureRoughness, JJ, "SHEEN_TEXTURE_ROUGHNESS") : JJ.SHEEN_TEXTURE_ROUGHNESS = !1)) : (JJ.SHEEN = !1, JJ.SHEEN_TEXTURE = !1, JJ.SHEEN_TEXTURE_ROUGHNESS = !1, JJ.SHEEN_LINKWITHALBEDO = !1, JJ.SHEEN_ROUGHNESS = !1, JJ.SHEEN_ALBEDOSCALING = !1, JJ.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, JJ.SHEEN_GAMMATEXTURE = !1, JJ.SHEEN_TEXTUREDIRECTUV = 0, JJ.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(JJ, ZJ, cJ, eJ) {
          if (!this._isEnabled) return;
          const sJ = eJ.materialDefines,
            nJ = this._material.isFrozen;
          JJ.useUbo && nJ && JJ.isSync || ((this._texture || this._textureRoughness) && XJ.e.SheenTextureEnabled && (JJ.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, TJ.v)(this._texture, JJ, "sheen"), this._textureRoughness && !sJ.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, TJ.v)(this._textureRoughness, JJ, "sheenRoughness")), JJ.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && JJ.updateFloat("vSheenRoughness", this._roughness)), ZJ.texturesEnabled && (this._texture && XJ.e.SheenTextureEnabled && JJ.setTexture("sheenSampler", this._texture), this._textureRoughness && !sJ.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && XJ.e.SheenTextureEnabled && JJ.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(JJ) {
          return this._texture === JJ || this._textureRoughness === JJ
        }
        getActiveTextures(JJ) {
          this._texture && JJ.push(this._texture), this._textureRoughness && JJ.push(this._textureRoughness)
        }
        getAnimatables(JJ) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && JJ.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && JJ.push(this._textureRoughness)
        }
        dispose(JJ) {
          JJ && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(JJ, ZJ, cJ) {
          return JJ.SHEEN && ZJ.addFallback(cJ++, "SHEEN"), cJ
        }
        getSamplers(JJ) {
          JJ.push("sheenSampler", "sheenRoughnessSampler")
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
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, nJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(pJ[Symbol.metadata] ?? null) : void 0;
        xJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], FJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], iJ = [(0, HJ.I)()], hJ = [(0, HJ.l)()], SJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], RJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], CJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], tJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], gJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], (0, EJ.h)(JJ, null, xJ, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: ZJ
        }, qJ, jJ), (0, EJ.h)(JJ, null, FJ, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: JJ => "linkSheenWithAlbedo" in JJ,
            get: JJ => JJ.linkSheenWithAlbedo,
            set: (JJ, ZJ) => {
              JJ.linkSheenWithAlbedo = ZJ
            }
          },
          metadata: ZJ
        }, IJ, wJ), (0, EJ.h)(JJ, null, SJ, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "texture" in JJ,
            get: JJ => JJ.texture,
            set: (JJ, ZJ) => {
              JJ.texture = ZJ
            }
          },
          metadata: ZJ
        }, vJ, zJ), (0, EJ.h)(JJ, null, RJ, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRoughnessFromMainTexture" in JJ,
            get: JJ => JJ.useRoughnessFromMainTexture,
            set: (JJ, ZJ) => {
              JJ.useRoughnessFromMainTexture = ZJ
            }
          },
          metadata: ZJ
        }, QJ, VJ), (0, EJ.h)(JJ, null, CJ, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "roughness" in JJ,
            get: JJ => JJ.roughness,
            set: (JJ, ZJ) => {
              JJ.roughness = ZJ
            }
          },
          metadata: ZJ
        }, GJ, kJ), (0, EJ.h)(JJ, null, tJ, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "textureRoughness" in JJ,
            get: JJ => JJ.textureRoughness,
            set: (JJ, ZJ) => {
              JJ.textureRoughness = ZJ
            }
          },
          metadata: ZJ
        }, dJ, MJ), (0, EJ.h)(JJ, null, gJ, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: JJ => "albedoScaling" in JJ,
            get: JJ => JJ.albedoScaling,
            set: (JJ, ZJ) => {
              JJ.albedoScaling = ZJ
            }
          },
          metadata: ZJ
        }, YJ, uJ), (0, EJ.h)(null, null, iJ, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensity" in JJ,
            get: JJ => JJ.intensity,
            set: (JJ, ZJ) => {
              JJ.intensity = ZJ
            }
          },
          metadata: ZJ
        }, LJ, AJ), (0, EJ.h)(null, null, hJ, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: JJ => "color" in JJ,
            get: JJ => JJ.color,
            set: (JJ, ZJ) => {
              JJ.color = ZJ
            }
          },
          metadata: ZJ
        }, bJ, aJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ
    })();
    class PZ extends KJ.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let xZ = (() => {
      var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ;
      let pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, OJ, KJ, NJ, yJ, DJ, rJ, mJ, fJ, UJ, oJ, JZ, ZZ, cZ = lJ.d,
        eZ = [],
        sZ = [],
        nZ = [],
        WZ = [],
        xZ = [],
        FZ = [],
        iZ = [],
        hZ = [],
        SZ = [],
        RZ = [],
        CZ = [],
        tZ = [],
        gZ = [],
        pZ = [],
        qZ = [],
        jZ = [],
        IZ = [],
        wZ = [],
        LZ = [],
        AZ = [],
        bZ = [],
        EZ = [],
        HZ = [],
        aZ = [],
        vZ = [],
        zZ = [],
        QZ = [],
        VZ = [],
        GZ = [],
        kZ = [],
        dZ = [],
        MZ = [],
        YZ = [],
        uZ = [],
        OZ = [],
        KZ = [],
        lZ = [],
        NZ = [],
        yZ = [],
        DZ = [],
        BZ = [],
        rZ = [],
        mZ = [],
        fZ = [],
        XZ = [],
        UZ = [],
        TZ = [],
        oZ = [],
        Jc = [],
        Zc = [],
        cc = [],
        ec = [],
        sc = [],
        nc = [],
        Wc = [],
        Pc = [],
        xc = [],
        Fc = [],
        ic = [],
        hc = [];
      return JJ = class extends cZ {
        get isRefractionEnabled() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set isRefractionEnabled(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get isTranslucencyEnabled() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set isTranslucencyEnabled(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get isDispersionEnabled() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set isDispersionEnabled(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        get isScatteringEnabled() {
          return (0, EJ.c)(this, sJ, "f")
        }
        set isScatteringEnabled(JJ) {
          (0, EJ.e)(this, sJ, JJ, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(JJ) {
          this._scene.enableSubSurfaceForPrePass() && JJ && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(JJ))
        }
        get useAlbedoToTintRefraction() {
          return (0, EJ.c)(this, nJ, "f")
        }
        set useAlbedoToTintRefraction(JJ) {
          (0, EJ.e)(this, nJ, JJ, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, EJ.c)(this, WJ, "f")
        }
        set useAlbedoToTintTranslucency(JJ) {
          (0, EJ.e)(this, WJ, JJ, "f")
        }
        get thicknessTexture() {
          return (0, EJ.c)(this, PJ, "f")
        }
        set thicknessTexture(JJ) {
          (0, EJ.e)(this, PJ, JJ, "f")
        }
        get refractionTexture() {
          return (0, EJ.c)(this, xJ, "f")
        }
        set refractionTexture(JJ) {
          (0, EJ.e)(this, xJ, JJ, "f")
        }
        get indexOfRefraction() {
          return (0, EJ.c)(this, FJ, "f")
        }
        set indexOfRefraction(JJ) {
          (0, EJ.e)(this, FJ, JJ, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(JJ) {
          const ZJ = JJ >= 1 ? JJ : -1;
          this._volumeIndexOfRefraction !== ZJ && (this._volumeIndexOfRefraction = ZJ, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, EJ.c)(this, iJ, "f")
        }
        set invertRefractionY(JJ) {
          (0, EJ.e)(this, iJ, JJ, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, EJ.c)(this, hJ, "f")
        }
        set linkRefractionWithTransparency(JJ) {
          (0, EJ.e)(this, hJ, JJ, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, EJ.c)(this, SJ, "f")
        }
        set useMaskFromThicknessTexture(JJ) {
          (0, EJ.e)(this, SJ, JJ, "f")
        }
        get refractionIntensityTexture() {
          return (0, EJ.c)(this, RJ, "f")
        }
        set refractionIntensityTexture(JJ) {
          (0, EJ.e)(this, RJ, JJ, "f")
        }
        get translucencyIntensityTexture() {
          return (0, EJ.c)(this, CJ, "f")
        }
        set translucencyIntensityTexture(JJ) {
          (0, EJ.e)(this, CJ, JJ, "f")
        }
        get translucencyColorTexture() {
          return (0, EJ.c)(this, tJ, "f")
        }
        set translucencyColorTexture(JJ) {
          (0, EJ.e)(this, tJ, JJ, "f")
        }
        get useGltfStyleTextures() {
          return (0, EJ.c)(this, gJ, "f")
        }
        set useGltfStyleTextures(JJ) {
          (0, EJ.e)(this, gJ, JJ, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(JJ) {
          this.legacyTranslucency = JJ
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
        constructor(pJ) {
          let qJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(pJ, "PBRSubSurface", 130, new PZ, qJ), this._isRefractionEnabled = !1, ZJ.set(this, (0, EJ.i)(this, eZ, !1)), this._isTranslucencyEnabled = ((0, EJ.i)(this, sZ), !1), cJ.set(this, (0, EJ.i)(this, nZ, !1)), this._isDispersionEnabled = ((0, EJ.i)(this, WZ), !1), eJ.set(this, (0, EJ.i)(this, xZ, !1)), this._isScatteringEnabled = ((0, EJ.i)(this, FZ), !1), sJ.set(this, (0, EJ.i)(this, iZ, !1)), this._scatteringDiffusionProfileIndex = ((0, EJ.i)(this, hZ), (0, EJ.i)(this, SZ, 0)), this.refractionIntensity = ((0, EJ.i)(this, RZ), (0, EJ.i)(this, CZ, 1)), this.translucencyIntensity = ((0, EJ.i)(this, tZ), (0, EJ.i)(this, gZ, 1)), this._useAlbedoToTintRefraction = ((0, EJ.i)(this, pZ), !1), nJ.set(this, (0, EJ.i)(this, qZ, !1)), this._useAlbedoToTintTranslucency = ((0, EJ.i)(this, jZ), !1), WJ.set(this, (0, EJ.i)(this, IZ, !1)), this._thicknessTexture = ((0, EJ.i)(this, wZ), null), PJ.set(this, (0, EJ.i)(this, LZ, null)), this._refractionTexture = ((0, EJ.i)(this, AZ), null), xJ.set(this, (0, EJ.i)(this, bZ, null)), this._indexOfRefraction = ((0, EJ.i)(this, EZ), 1.5), FJ.set(this, (0, EJ.i)(this, HZ, 1.5)), this._volumeIndexOfRefraction = ((0, EJ.i)(this, aZ), (0, EJ.i)(this, vZ, -1)), this._invertRefractionY = ((0, EJ.i)(this, zZ), !1), iJ.set(this, (0, EJ.i)(this, QZ, !1)), this._linkRefractionWithTransparency = ((0, EJ.i)(this, VZ), !1), hJ.set(this, (0, EJ.i)(this, GZ, !1)), this.minimumThickness = ((0, EJ.i)(this, kZ), (0, EJ.i)(this, dZ, 0)), this.maximumThickness = ((0, EJ.i)(this, MZ), (0, EJ.i)(this, YZ, 1)), this.useThicknessAsDepth = ((0, EJ.i)(this, uZ), (0, EJ.i)(this, OZ, !1)), this.tintColor = ((0, EJ.i)(this, KZ), (0, EJ.i)(this, lZ, BJ.b.White())), this.tintColorAtDistance = ((0, EJ.i)(this, NZ), (0, EJ.i)(this, yZ, 1)), this.dispersion = ((0, EJ.i)(this, DZ), (0, EJ.i)(this, BZ, 0)), this.diffusionDistance = ((0, EJ.i)(this, rZ), (0, EJ.i)(this, mZ, BJ.b.White())), this._useMaskFromThicknessTexture = ((0, EJ.i)(this, fZ), !1), SJ.set(this, (0, EJ.i)(this, XZ, !1)), this._refractionIntensityTexture = ((0, EJ.i)(this, UZ), null), RJ.set(this, (0, EJ.i)(this, TZ, null)), this._translucencyIntensityTexture = ((0, EJ.i)(this, oZ), null), CJ.set(this, (0, EJ.i)(this, Jc, null)), this.translucencyColor = ((0, EJ.i)(this, Zc), (0, EJ.i)(this, cc, null)), this._translucencyColorTexture = ((0, EJ.i)(this, ec), null), tJ.set(this, (0, EJ.i)(this, sc, null)), this._useGltfStyleTextures = ((0, EJ.i)(this, nc), !0), gJ.set(this, (0, EJ.i)(this, Wc, !0)), this.applyAlbedoAfterSubSurface = ((0, EJ.i)(this, Pc), (0, EJ.i)(this, xc, JJ.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, EJ.i)(this, Fc), (0, EJ.i)(this, ic, JJ.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, EJ.i)(this, hc), this._scene = pJ.rM(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = pJ._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = pJ._dirtyCallbacks[32]
        }
        isReadyForSubMesh(JJ, ZJ) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (JJ._areTexturesDirty && ZJ.texturesEnabled) {
            if (this._thicknessTexture && XJ.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && XJ.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && XJ.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && XJ.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const JJ = this._getRefractionTexture(ZJ);
            if (JJ && XJ.e.RefractionTextureEnabled && !JJ.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(JJ, ZJ) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return JJ.SUBSURFACE = !1, JJ.SS_DISPERSION = !1, JJ.SS_TRANSLUCENCY = !1, JJ.SS_SCATTERING = !1, JJ.SS_REFRACTION = !1, JJ.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, JJ.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, JJ.SS_THICKNESSANDMASK_TEXTURE = !1, JJ.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, JJ.SS_HAS_THICKNESS = !1, JJ.SS_REFRACTIONINTENSITY_TEXTURE = !1, JJ.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, JJ.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, JJ.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, JJ.SS_REFRACTIONMAP_3D = !1, JJ.SS_REFRACTIONMAP_OPPOSITEZ = !1, JJ.SS_LODINREFRACTIONALPHA = !1, JJ.SS_GAMMAREFRACTION = !1, JJ.SS_RGBDREFRACTION = !1, JJ.SS_LINEARSPECULARREFRACTION = !1, JJ.SS_LINKREFRACTIONTOTRANSPARENCY = !1, JJ.SS_ALBEDOFORREFRACTIONTINT = !1, JJ.SS_ALBEDOFORTRANSLUCENCYTINT = !1, JJ.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, JJ.SS_USE_THICKNESS_AS_DEPTH = !1, JJ.SS_USE_GLTF_TEXTURES = !1, JJ.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, JJ.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, JJ.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(JJ.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (JJ._areTexturesDirty) {
            if (JJ.SUBSURFACE = !0, JJ.SS_DISPERSION = this._isDispersionEnabled, JJ.SS_TRANSLUCENCY = this._isTranslucencyEnabled, JJ.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, JJ.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, JJ.SS_SCATTERING = this._isScatteringEnabled, JJ.SS_THICKNESSANDMASK_TEXTURE = !1, JJ.SS_REFRACTIONINTENSITY_TEXTURE = !1, JJ.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, JJ.SS_HAS_THICKNESS = !1, JJ.SS_USE_GLTF_TEXTURES = !1, JJ.SS_REFRACTION = !1, JJ.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, JJ.SS_REFRACTIONMAP_3D = !1, JJ.SS_GAMMAREFRACTION = !1, JJ.SS_RGBDREFRACTION = !1, JJ.SS_LINEARSPECULARREFRACTION = !1, JJ.SS_REFRACTIONMAP_OPPOSITEZ = !1, JJ.SS_LODINREFRACTIONALPHA = !1, JJ.SS_LINKREFRACTIONTOTRANSPARENCY = !1, JJ.SS_ALBEDOFORREFRACTIONTINT = !1, JJ.SS_ALBEDOFORTRANSLUCENCYTINT = !1, JJ.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, JJ.SS_USE_THICKNESS_AS_DEPTH = !1, JJ.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, JJ.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, JJ._areTexturesDirty && ZJ.texturesEnabled && (this._thicknessTexture && XJ.e.ThicknessTextureEnabled && (0, TJ.T)(this._thicknessTexture, JJ, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && XJ.e.RefractionIntensityTextureEnabled && (0, TJ.T)(this._refractionIntensityTexture, JJ, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && XJ.e.TranslucencyIntensityTextureEnabled && (0, TJ.T)(this._translucencyIntensityTexture, JJ, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && XJ.e.TranslucencyColorTextureEnabled && ((0, TJ.T)(this._translucencyColorTexture, JJ, "SS_TRANSLUCENCYCOLOR_TEXTURE"), JJ.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), JJ.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, JJ.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, JJ.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, JJ.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && ZJ.texturesEnabled) {
              const cJ = this._getRefractionTexture(ZJ);
              cJ && XJ.e.RefractionTextureEnabled && (JJ.SS_REFRACTION = !0, JJ.SS_REFRACTIONMAP_3D = cJ.isCube, JJ.SS_GAMMAREFRACTION = cJ.gammaSpace, JJ.SS_RGBDREFRACTION = cJ.isRGBD, JJ.SS_LINEARSPECULARREFRACTION = cJ.linearSpecularLOD, JJ.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && cJ.isCube ? !cJ.invertZ : cJ.invertZ, JJ.SS_LODINREFRACTIONALPHA = cJ.lodLevelInAlpha, JJ.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, JJ.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, JJ.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = cJ.isCube && cJ.boundingBoxSize, JJ.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (JJ.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(JJ, ZJ, cJ, eJ) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) JJ.updateFloat2("vThicknessParam", 0, 0);
            else {
              eJ.getRenderingMesh().getWorldMatrix().decompose(uJ.k.Jt[0]);
              const ZJ = Math.max(Math.abs(uJ.k.Jt[0].x), Math.abs(uJ.k.Jt[0].y), Math.abs(uJ.k.Jt[0].z));
              JJ.updateFloat2("vThicknessParam", this.minimumThickness * ZJ, (this.maximumThickness - this.minimumThickness) * ZJ)
            }
        }
        bindForSubMesh(JJ, ZJ, cJ, eJ) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const sJ = eJ.materialDefines,
            nJ = this._material.isFrozen,
            WJ = this._material.realTimeFiltering,
            PJ = sJ.LODBASEDMICROSFURACE,
            xJ = this._getRefractionTexture(ZJ);
          if (!JJ.useUbo || !nJ || !JJ.isSync) {
            if (this._thicknessTexture && XJ.e.ThicknessTextureEnabled && (JJ.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, TJ.v)(this._thicknessTexture, JJ, "thickness")), this._refractionIntensityTexture && XJ.e.RefractionIntensityTextureEnabled && sJ.SS_REFRACTIONINTENSITY_TEXTURE && (JJ.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, TJ.v)(this._refractionIntensityTexture, JJ, "refractionIntensity")), this._translucencyColorTexture && XJ.e.TranslucencyColorTextureEnabled && sJ.SS_TRANSLUCENCYCOLOR_TEXTURE && (JJ.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, TJ.v)(this._translucencyColorTexture, JJ, "translucencyColor")), this._translucencyIntensityTexture && XJ.e.TranslucencyIntensityTextureEnabled && sJ.SS_TRANSLUCENCYINTENSITY_TEXTURE && (JJ.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, TJ.v)(this._translucencyIntensityTexture, JJ, "translucencyIntensity")), xJ && XJ.e.RefractionTextureEnabled) {
              JJ.pJJ("refractionMatrix", xJ.getRefractionTextureMatrix());
              let ZJ = 1;
              xJ.isCube || xJ.depth && (ZJ = xJ.depth);
              const cJ = xJ.getSize().width,
                eJ = this.volumeIndexOfRefraction;
              if (JJ.updateFloat4("vRefractionInfos", xJ.level, 1 / eJ, ZJ, this._invertRefractionY ? -1 : 1), JJ.updateFloat4("vRefractionMicrosurfaceInfos", cJ, xJ.lodGenerationScale, xJ.lodGenerationOffset, 1 / this.indexOfRefraction), WJ && JJ.updateFloat2("vRefractionFilteringInfo", cJ, Math.log2(cJ)), xJ.boundingBoxSize) {
                const ZJ = xJ;
                JJ.updateVector3("vRefractionPosition", ZJ.boundingBoxPosition), JJ.updateVector3("vRefractionSize", ZJ.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && JJ.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), JJ.updateColor3("vDiffusionDistance", this.diffusionDistance), JJ.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), JJ.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), JJ.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), JJ.updateFloat("dispersion", this.dispersion)
          }
          ZJ.texturesEnabled && (this._thicknessTexture && XJ.e.ThicknessTextureEnabled && JJ.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && XJ.e.RefractionIntensityTextureEnabled && sJ.SS_REFRACTIONINTENSITY_TEXTURE && JJ.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && XJ.e.TranslucencyIntensityTextureEnabled && sJ.SS_TRANSLUCENCYINTENSITY_TEXTURE && JJ.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && XJ.e.TranslucencyColorTextureEnabled && sJ.SS_TRANSLUCENCYCOLOR_TEXTURE && JJ.setTexture("translucencyColorSampler", this._translucencyColorTexture), xJ && XJ.e.RefractionTextureEnabled && (PJ ? JJ.setTexture("refractionSampler", xJ) : (JJ.setTexture("refractionSampler", xJ._lodTextureMid || xJ), JJ.setTexture("refractionSamplerLow", xJ._lodTextureLow || xJ), JJ.setTexture("refractionSamplerHigh", xJ._lodTextureHigh || xJ))))
        }
        _getRefractionTexture(JJ) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? JJ.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(JJ) {
          XJ.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && JJ.push(this._refractionTexture)
        }
        hasTexture(JJ) {
          return this._thicknessTexture === JJ || (this._refractionTexture === JJ || (this._refractionIntensityTexture === JJ || (this._translucencyIntensityTexture === JJ || this._translucencyColorTexture === JJ)))
        }
        hasRenderTargetTextures() {
          return !!(XJ.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(JJ) {
          this._thicknessTexture && JJ.push(this._thicknessTexture), this._refractionTexture && JJ.push(this._refractionTexture), this._refractionIntensityTexture && JJ.push(this._refractionIntensityTexture), this._translucencyColorTexture && JJ.push(this._translucencyColorTexture), this._translucencyIntensityTexture && JJ.push(this._translucencyIntensityTexture)
        }
        getAnimatables(JJ) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && JJ.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && JJ.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && JJ.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && JJ.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && JJ.push(this._translucencyIntensityTexture)
        }
        dispose(JJ) {
          JJ && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(JJ, ZJ, cJ) {
          return JJ.SS_SCATTERING && ZJ.addFallback(cJ++, "SS_SCATTERING"), JJ.SS_TRANSLUCENCY && ZJ.addFallback(cJ++, "SS_TRANSLUCENCY"), cJ
        }
        getSamplers(JJ) {
          JJ.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, nJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, xJ = new WeakMap, FJ = new WeakMap, iJ = new WeakMap, hJ = new WeakMap, SJ = new WeakMap, RJ = new WeakMap, CJ = new WeakMap, tJ = new WeakMap, gJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(cZ[Symbol.metadata] ?? null) : void 0;
        pJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], qJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], jJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], IJ = [(0, HJ.I)(), (0, HJ.f)("_markScenePrePassDirty")], wJ = [(0, HJ.I)()], LJ = [(0, HJ.I)()], AJ = [(0, HJ.I)()], bJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], aJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], vJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], zJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], QJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], VJ = [(0, HJ.I)()], GJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], kJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], dJ = [(0, HJ.I)()], MJ = [(0, HJ.I)()], YJ = [(0, HJ.I)()], OJ = [(0, HJ.l)()], KJ = [(0, HJ.I)()], NJ = [(0, HJ.I)()], yJ = [(0, HJ.l)()], DJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], rJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], mJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], fJ = [(0, HJ.l)()], UJ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], oJ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], JZ = [(0, HJ.I)()], ZZ = [(0, HJ.I)()], (0, EJ.h)(JJ, null, pJ, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isRefractionEnabled" in JJ,
            get: JJ => JJ.isRefractionEnabled,
            set: (JJ, ZJ) => {
              JJ.isRefractionEnabled = ZJ
            }
          },
          metadata: ZJ
        }, eZ, sZ), (0, EJ.h)(JJ, null, qJ, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isTranslucencyEnabled" in JJ,
            get: JJ => JJ.isTranslucencyEnabled,
            set: (JJ, ZJ) => {
              JJ.isTranslucencyEnabled = ZJ
            }
          },
          metadata: ZJ
        }, nZ, WZ), (0, EJ.h)(JJ, null, jJ, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isDispersionEnabled" in JJ,
            get: JJ => JJ.isDispersionEnabled,
            set: (JJ, ZJ) => {
              JJ.isDispersionEnabled = ZJ
            }
          },
          metadata: ZJ
        }, xZ, FZ), (0, EJ.h)(JJ, null, IJ, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isScatteringEnabled" in JJ,
            get: JJ => JJ.isScatteringEnabled,
            set: (JJ, ZJ) => {
              JJ.isScatteringEnabled = ZJ
            }
          },
          metadata: ZJ
        }, iZ, hZ), (0, EJ.h)(JJ, null, bJ, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAlbedoToTintRefraction" in JJ,
            get: JJ => JJ.useAlbedoToTintRefraction,
            set: (JJ, ZJ) => {
              JJ.useAlbedoToTintRefraction = ZJ
            }
          },
          metadata: ZJ
        }, qZ, jZ), (0, EJ.h)(JJ, null, aJ, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAlbedoToTintTranslucency" in JJ,
            get: JJ => JJ.useAlbedoToTintTranslucency,
            set: (JJ, ZJ) => {
              JJ.useAlbedoToTintTranslucency = ZJ
            }
          },
          metadata: ZJ
        }, IZ, wZ), (0, EJ.h)(JJ, null, vJ, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "thicknessTexture" in JJ,
            get: JJ => JJ.thicknessTexture,
            set: (JJ, ZJ) => {
              JJ.thicknessTexture = ZJ
            }
          },
          metadata: ZJ
        }, LZ, AZ), (0, EJ.h)(JJ, null, zJ, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "refractionTexture" in JJ,
            get: JJ => JJ.refractionTexture,
            set: (JJ, ZJ) => {
              JJ.refractionTexture = ZJ
            }
          },
          metadata: ZJ
        }, bZ, EZ), (0, EJ.h)(JJ, null, QJ, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "indexOfRefraction" in JJ,
            get: JJ => JJ.indexOfRefraction,
            set: (JJ, ZJ) => {
              JJ.indexOfRefraction = ZJ
            }
          },
          metadata: ZJ
        }, HZ, aZ), (0, EJ.h)(JJ, null, GJ, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: JJ => "invertRefractionY" in JJ,
            get: JJ => JJ.invertRefractionY,
            set: (JJ, ZJ) => {
              JJ.invertRefractionY = ZJ
            }
          },
          metadata: ZJ
        }, QZ, VZ), (0, EJ.h)(JJ, null, kJ, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: JJ => "linkRefractionWithTransparency" in JJ,
            get: JJ => JJ.linkRefractionWithTransparency,
            set: (JJ, ZJ) => {
              JJ.linkRefractionWithTransparency = ZJ
            }
          },
          metadata: ZJ
        }, GZ, kZ), (0, EJ.h)(JJ, null, DJ, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useMaskFromThicknessTexture" in JJ,
            get: JJ => JJ.useMaskFromThicknessTexture,
            set: (JJ, ZJ) => {
              JJ.useMaskFromThicknessTexture = ZJ
            }
          },
          metadata: ZJ
        }, XZ, UZ), (0, EJ.h)(JJ, null, rJ, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "refractionIntensityTexture" in JJ,
            get: JJ => JJ.refractionIntensityTexture,
            set: (JJ, ZJ) => {
              JJ.refractionIntensityTexture = ZJ
            }
          },
          metadata: ZJ
        }, TZ, oZ), (0, EJ.h)(JJ, null, mJ, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "translucencyIntensityTexture" in JJ,
            get: JJ => JJ.translucencyIntensityTexture,
            set: (JJ, ZJ) => {
              JJ.translucencyIntensityTexture = ZJ
            }
          },
          metadata: ZJ
        }, Jc, Zc), (0, EJ.h)(JJ, null, UJ, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "translucencyColorTexture" in JJ,
            get: JJ => JJ.translucencyColorTexture,
            set: (JJ, ZJ) => {
              JJ.translucencyColorTexture = ZJ
            }
          },
          metadata: ZJ
        }, sc, nc), (0, EJ.h)(JJ, null, oJ, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useGltfStyleTextures" in JJ,
            get: JJ => JJ.useGltfStyleTextures,
            set: (JJ, ZJ) => {
              JJ.useGltfStyleTextures = ZJ
            }
          },
          metadata: ZJ
        }, Wc, Pc), (0, EJ.h)(null, null, wJ, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_scatteringDiffusionProfileIndex" in JJ,
            get: JJ => JJ._scatteringDiffusionProfileIndex,
            set: (JJ, ZJ) => {
              JJ._scatteringDiffusionProfileIndex = ZJ
            }
          },
          metadata: ZJ
        }, SZ, RZ), (0, EJ.h)(null, null, LJ, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "refractionIntensity" in JJ,
            get: JJ => JJ.refractionIntensity,
            set: (JJ, ZJ) => {
              JJ.refractionIntensity = ZJ
            }
          },
          metadata: ZJ
        }, CZ, tZ), (0, EJ.h)(null, null, AJ, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "translucencyIntensity" in JJ,
            get: JJ => JJ.translucencyIntensity,
            set: (JJ, ZJ) => {
              JJ.translucencyIntensity = ZJ
            }
          },
          metadata: ZJ
        }, gZ, pZ), (0, EJ.h)(null, null, VJ, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_volumeIndexOfRefraction" in JJ,
            get: JJ => JJ._volumeIndexOfRefraction,
            set: (JJ, ZJ) => {
              JJ._volumeIndexOfRefraction = ZJ
            }
          },
          metadata: ZJ
        }, vZ, zZ), (0, EJ.h)(null, null, dJ, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "minimumThickness" in JJ,
            get: JJ => JJ.minimumThickness,
            set: (JJ, ZJ) => {
              JJ.minimumThickness = ZJ
            }
          },
          metadata: ZJ
        }, dZ, MZ), (0, EJ.h)(null, null, MJ, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "maximumThickness" in JJ,
            get: JJ => JJ.maximumThickness,
            set: (JJ, ZJ) => {
              JJ.maximumThickness = ZJ
            }
          },
          metadata: ZJ
        }, YZ, uZ), (0, EJ.h)(null, null, YJ, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useThicknessAsDepth" in JJ,
            get: JJ => JJ.useThicknessAsDepth,
            set: (JJ, ZJ) => {
              JJ.useThicknessAsDepth = ZJ
            }
          },
          metadata: ZJ
        }, OZ, KZ), (0, EJ.h)(null, null, OJ, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintColor" in JJ,
            get: JJ => JJ.tintColor,
            set: (JJ, ZJ) => {
              JJ.tintColor = ZJ
            }
          },
          metadata: ZJ
        }, lZ, NZ), (0, EJ.h)(null, null, KJ, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "tintColorAtDistance" in JJ,
            get: JJ => JJ.tintColorAtDistance,
            set: (JJ, ZJ) => {
              JJ.tintColorAtDistance = ZJ
            }
          },
          metadata: ZJ
        }, yZ, DZ), (0, EJ.h)(null, null, NJ, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "dispersion" in JJ,
            get: JJ => JJ.dispersion,
            set: (JJ, ZJ) => {
              JJ.dispersion = ZJ
            }
          },
          metadata: ZJ
        }, BZ, rZ), (0, EJ.h)(null, null, yJ, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "diffusionDistance" in JJ,
            get: JJ => JJ.diffusionDistance,
            set: (JJ, ZJ) => {
              JJ.diffusionDistance = ZJ
            }
          },
          metadata: ZJ
        }, mZ, fZ), (0, EJ.h)(null, null, fJ, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "translucencyColor" in JJ,
            get: JJ => JJ.translucencyColor,
            set: (JJ, ZJ) => {
              JJ.translucencyColor = ZJ
            }
          },
          metadata: ZJ
        }, cc, ec), (0, EJ.h)(null, null, JZ, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: JJ => "applyAlbedoAfterSubSurface" in JJ,
            get: JJ => JJ.applyAlbedoAfterSubSurface,
            set: (JJ, ZJ) => {
              JJ.applyAlbedoAfterSubSurface = ZJ
            }
          },
          metadata: ZJ
        }, xc, Fc), (0, EJ.h)(null, null, ZZ, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: JJ => "legacyTranslucency" in JJ,
            get: JJ => JJ.legacyTranslucency,
            set: (JJ, ZJ) => {
              JJ.legacyTranslucency = ZJ
            }
          },
          metadata: ZJ
        }, ic, hc), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, JJ.DEFAULT_LEGACY_TRANSLUCENCY = !1, JJ
    })();
    var FZ = cJ(42323),
      iZ = cJ(42298),
      hZ = cJ(42334),
      SZ = cJ(42340),
      RZ = cJ(42345),
      CZ = cJ(42347),
      tZ = cJ(42349),
      gZ = cJ(42356),
      pZ = cJ(41835);
    const qZ = {
      effect: null,
      subMesh: null
    };
    class jZ extends((0, tZ.e)((0, CZ.c)(KJ.c))) {}
    class IZ extends((0, rJ.h)(jZ)) {
      constructor(JJ) {
        super(JJ), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class wZ extends((0, gZ.d)(fJ.c)) {}
    let LZ = (() => {
      var JJ, ZJ;
      let eJ, sJ = wZ,
        WJ = [],
        PJ = [];
      return JJ = class extends sJ {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(JJ) {
          this._realTimeFiltering = JJ, this.jcJ(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(JJ) {
          this._realTimeFilteringQuality = JJ, this.jcJ(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set debugMode(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        constructor(cJ, eJ) {
          super(cJ, eJ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || JJ.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new uJ.r(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = JJ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = BJ.b.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new BJ.b(0, 0, 0), this._albedoColor = new BJ.b(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new BJ.b(1, 1, 1), this._reflectionColor = new BJ.b(1, 1, 1), this._emissiveColor = new BJ.b(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = JJ.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new vJ.e(16), this._globalAmbientColor = new BJ.b(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, ZJ.set(this, (0, EJ.i)(this, WJ, 0)), this.debugLimit = ((0, EJ.i)(this, PJ), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new yJ(this), this.clearCoat = new JZ(this), this.iridescence = new cZ(this), this.anisotropy = new sZ(this), this.sheen = new WZ(this), this.subSurface = new xZ(this), this.detailMap = new FZ.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), XJ.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = kJ(this.rM()), this.prePassConfiguration = new DJ.c
        }
        get hasRenderTargetTextures() {
          return !!(XJ.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === JJ.PBRMATERIAL_OPAQUE || this._transparencyMode === JJ.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === JJ.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== JJ.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(JJ, ZJ, cJ) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const eJ = ZJ._drawWrapper;
          if (eJ.effect && this.isFrozen && eJ._wasPreviouslyReady && eJ._wasPreviouslyUsingInstances === cJ) return !0;
          ZJ.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ZJ.materialDefines = new IZ(this._eventInfo.defineNames));
          const sJ = ZJ.materialDefines;
          if (this._isReadyForSubMesh(ZJ)) return !0;
          const nJ = this.rM(),
            WJ = nJ.TC();
          if (sJ._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, nJ.texturesEnabled)) {
            if (this._albedoTexture && XJ.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && XJ.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && XJ.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && XJ.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && XJ.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const JJ = this._getReflectionTexture();
            if (JJ && XJ.e.ReflectionTextureEnabled) {
              if (!JJ.isReadyOrNotBlocking()) return !1;
              if (JJ.irradianceTexture) {
                if (!JJ.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!JJ.sphericalPolynomial && JJ.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && XJ.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && XJ.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (XJ.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (WJ.getCaps().standardDerivatives && this._bumpTexture && XJ.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && XJ.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = sJ, this._eventInfo.subMesh = ZJ, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (sJ._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (sJ.AREALIGHTUSED || sJ.CLUSTLIGHT_BATCH)
            for (let hJ = 0; hJ < JJ.lightSources.length; hJ++)
              if (!JJ.lightSources[hJ]._isReady()) return !1;
          if (WJ.getCaps().standardDerivatives || JJ.isVerticesDataPresent(OJ.j.NormalKind) || (JJ.createNormals(!0), aJ.b.Warn("PBRMaterial: Normals have been created for the mesh: " + JJ.name)), !(0, TJ.c)(nJ, JJ, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const PJ = ZJ.effect,
            xJ = sJ._areLightsDisposed,
            FJ = this._prepareEffect(JJ, ZJ.getRenderingMesh(), sJ, this.onCompiled, this.onError, cJ, null);
          let iJ = !1;
          if (FJ)
            if (this._onEffectCreatedObservable && (qZ.effect = FJ, qZ.subMesh = ZJ, this._onEffectCreatedObservable.notifyObservers(qZ)), this.allowShaderHotSwapping && PJ && !FJ.isReady()) {
              if (sJ.markAsUnprocessed(), iJ = this.isFrozen, xJ) return sJ._areLightsDisposed = !0, !1
            } else nJ.resetCachedMaterial(), ZJ.setEffect(FJ, sJ, this._materialContext);
          return !(!ZJ.effect || !ZJ.effect.isReady()) && (sJ._renderId = nJ.getRenderId(), eJ._wasPreviouslyReady = !iJ, eJ._wasPreviouslyUsingInstances = !!cJ, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(ZJ, cJ, eJ) {
          let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(ZJ, cJ, eJ, WJ, PJ), !eJ.isDirty) return null;
          eJ.markAsProcessed();
          const xJ = this.rM().TC(),
            FJ = new UJ.e;
          let iJ = 0;
          eJ.USESPHERICALINVERTEX && FJ.addFallback(iJ++, "USESPHERICALINVERTEX"), eJ.FOG && FJ.addFallback(iJ, "FOG"), eJ.SPECULARAA && FJ.addFallback(iJ, "SPECULARAA"), eJ.POINTSIZE && FJ.addFallback(iJ, "POINTSIZE"), eJ.LOGARITHMICDEPTH && FJ.addFallback(iJ, "LOGARITHMICDEPTH"), eJ.PARALLAX && FJ.addFallback(iJ, "PARALLAX"), eJ.PARALLAX_RHS && FJ.addFallback(iJ, "PARALLAX_RHS"), eJ.PARALLAXOCCLUSION && FJ.addFallback(iJ++, "PARALLAXOCCLUSION"), eJ.ENVIRONMENTBRDF && FJ.addFallback(iJ++, "ENVIRONMENTBRDF"), eJ.TANGENT && FJ.addFallback(iJ++, "TANGENT"), eJ.BUMP && FJ.addFallback(iJ++, "BUMP"), iJ = (0, TJ.z)(eJ, FJ, this._maxSimultaneousLights, iJ), eJ.SPECULARTERM && FJ.addFallback(iJ++, "SPECULARTERM"), eJ.USESPHERICALFROMREFLECTIONMAP && FJ.addFallback(iJ++, "USESPHERICALFROMREFLECTIONMAP"), eJ.USEIRRADIANCEMAP && FJ.addFallback(iJ++, "USEIRRADIANCEMAP"), eJ.LIGHTMAP && FJ.addFallback(iJ++, "LIGHTMAP"), eJ.NORMAL && FJ.addFallback(iJ++, "NORMAL"), eJ.AMBIENT && FJ.addFallback(iJ++, "AMBIENT"), eJ.EMISSIVE && FJ.addFallback(iJ++, "EMISSIVE"), eJ.VERTEXCOLOR && FJ.addFallback(iJ++, "VERTEXCOLOR"), eJ.MORPHTARGETS && FJ.addFallback(iJ++, "MORPHTARGETS"), eJ.MULTIVIEW && FJ.addFallback(0, "MULTIVIEW");
          const hJ = [OJ.j.PositionKind];
          eJ.NORMAL && hJ.push(OJ.j.NormalKind), eJ.TANGENT && hJ.push(OJ.j.TangentKind);
          for (let JJ = 1; JJ <= 6; ++JJ) eJ["UV" + JJ] && hJ.push(`uv${1===JJ?"":JJ}`);
          eJ.VERTEXCOLOR && hJ.push(OJ.j.ColorKind), (0, TJ.B)(hJ, ZJ, eJ, FJ), (0, TJ.F)(hJ, eJ), (0, TJ.H)(hJ, ZJ, eJ), (0, TJ.A)(hJ, ZJ, eJ);
          let SJ = "pbr";
          const RJ = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            CJ = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, TJ.gb)(RJ, CJ, !0);
          const tJ = ["Material", "Scene", "Mesh"],
            gJ = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: eJ.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = FJ, this._eventInfo.fallbackRank = iJ, this._eventInfo.defines = eJ, this._eventInfo.uniforms = RJ, this._eventInfo.attributes = hJ, this._eventInfo.samplers = CJ, this._eventInfo.uniformBuffersNames = tJ, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ZJ, this._eventInfo.indexParameters = gJ, this._callbackPluginEventGeneric(128, this._eventInfo), RZ.b.AddUniformsAndSamplers(RJ, CJ), DJ.c.AddUniforms(RJ), DJ.c.AddSamplers(CJ), (0, iZ.c)(RJ), this._useVertexPulling) {
            const JJ = cJ?.geometry;
            JJ && (this._vertexPullingMetadata = (0, hZ.f)(JJ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((JJ, ZJ) => {
              RJ.push(`vp_${ZJ}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          mJ.e && (mJ.e.PrepareUniforms(RJ, eJ), mJ.e.PrepareSamplers(CJ, eJ)), (0, TJ.hb)({
            uniformsNames: RJ,
            uniformBuffersNames: tJ,
            samplers: CJ,
            defines: eJ,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const pJ = {};
          this.customShaderNameResolve && (SJ = this.customShaderNameResolve(SJ, RJ, tJ, CJ, eJ, hJ, pJ));
          const qJ = eJ.toString(),
            jJ = xJ.createEffect(SJ, {
              attributes: hJ,
              uniformsNames: RJ,
              uniformBuffersNames: tJ,
              samplers: CJ,
              defines: qJ,
              fallbacks: FJ,
              onCompiled: sJ,
              onError: nJ,
              indexParameters: gJ,
              processFinalCode: pJ.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: eJ.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: JJ._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, xJ);
          return this._eventInfo.customCode = void 0, jJ
        }
        _prepareDefines(ZJ, cJ, eJ) {
          let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const WJ = cJ.hasThinInstances,
            PJ = this.rM(),
            xJ = PJ.TC();
          (0, TJ.S)(PJ, ZJ, eJ, !0, this._maxSimultaneousLights, this._disableLighting), eJ._needNormals = !0, (0, TJ.Z)(PJ, eJ);
          const FJ = this.needAlphaBlendingForMesh(ZJ) && this.rM().useOrderIndependentTransparency;
          if ((0, TJ.ab)(PJ, eJ, this.canRenderToMRT && !FJ), (0, TJ.$)(PJ, eJ, FJ), RZ.b.PrepareDefines(xJ.currentRenderPassId, ZJ, eJ), eJ.METALLICWORKFLOW = this.isMetallicWorkflow(), eJ._areTexturesDirty) {
            eJ._needUVs = !1;
            for (let JJ = 1; JJ <= 6; ++JJ) eJ["MAINUV" + JJ] = !1;
            if (PJ.texturesEnabled) {
              eJ.ALBEDODIRECTUV = 0, eJ.BASE_WEIGHTDIRECTUV = 0, eJ.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, eJ.AMBIENTDIRECTUV = 0, eJ.OPACITYDIRECTUV = 0, eJ.EMISSIVEDIRECTUV = 0, eJ.REFLECTIVITYDIRECTUV = 0, eJ.MICROSURFACEMAPDIRECTUV = 0, eJ.METALLIC_REFLECTANCEDIRECTUV = 0, eJ.REFLECTANCEDIRECTUV = 0, eJ.BUMPDIRECTUV = 0, eJ.LIGHTMAPDIRECTUV = 0, xJ.getCaps().textureLOD && (eJ.LODBASEDMICROSFURACE = !0), this._albedoTexture && XJ.e.DiffuseTextureEnabled ? ((0, TJ.T)(this._albedoTexture, eJ, "ALBEDO"), eJ.GAMMAALBEDO = this._albedoTexture.gammaSpace) : eJ.ALBEDO = !1, this._baseWeightTexture && XJ.e.BaseWeightTextureEnabled ? (0, TJ.T)(this._baseWeightTexture, eJ, "BASE_WEIGHT") : eJ.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && XJ.e.BaseDiffuseRoughnessTextureEnabled ? (0, TJ.T)(this._baseDiffuseRoughnessTexture, eJ, "BASE_DIFFUSE_ROUGHNESS") : eJ.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && XJ.e.AmbientTextureEnabled ? ((0, TJ.T)(this._ambientTexture, eJ, "AMBIENT"), eJ.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : eJ.AMBIENT = !1, this._opacityTexture && XJ.e.OpacityTextureEnabled ? ((0, TJ.T)(this._opacityTexture, eJ, "OPACITY"), eJ.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : eJ.OPACITY = !1;
              const JJ = this._getReflectionTexture(),
                ZJ = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || xJ.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, TJ.R)(PJ, JJ, eJ, this.realTimeFiltering, this.realTimeFilteringQuality, !ZJ), this._lightmapTexture && XJ.e.LightmapTextureEnabled ? ((0, TJ.T)(this._lightmapTexture, eJ, "LIGHTMAP"), eJ.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, eJ.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, eJ.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : eJ.LIGHTMAP = !1, this._emissiveTexture && XJ.e.EmissiveTextureEnabled ? ((0, TJ.T)(this._emissiveTexture, eJ, "EMISSIVE"), eJ.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : eJ.EMISSIVE = !1, XJ.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, TJ.T)(this._metallicTexture, eJ, "REFLECTIVITY"), eJ.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, eJ.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, eJ.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, eJ.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, eJ.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, TJ.T)(this._reflectivityTexture, eJ, "REFLECTIVITY"), eJ.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, eJ.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, eJ.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : eJ.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (eJ.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, TJ.T)(this._metallicReflectanceTexture, eJ, "METALLIC_REFLECTANCE"), eJ.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : eJ.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, TJ.T)(this._reflectanceTexture, eJ, "REFLECTANCE"), eJ.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : eJ.REFLECTANCE = !1) : (eJ.METALLIC_REFLECTANCE = !1, eJ.REFLECTANCE = !1), this._microSurfaceTexture ? (0, TJ.T)(this._microSurfaceTexture, eJ, "MICROSURFACEMAP") : eJ.MICROSURFACEMAP = !1) : (eJ.REFLECTIVITY = !1, eJ.MICROSURFACEMAP = !1), xJ.getCaps().standardDerivatives && this._bumpTexture && XJ.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, TJ.T)(this._bumpTexture, eJ, "BUMP"), this._useParallax && this._albedoTexture && XJ.e.DiffuseTextureEnabled ? (eJ.PARALLAX = !0, eJ.PARALLAX_RHS = PJ.useRightHandedSystem, eJ.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : eJ.PARALLAX = !1, eJ.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (eJ.BUMP = !1, eJ.PARALLAX = !1, eJ.PARALLAX_RHS = !1, eJ.PARALLAXOCCLUSION = !1, eJ.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && XJ.e.ReflectionTextureEnabled ? (eJ.ENVIRONMENTBRDF = !0, eJ.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (eJ.ENVIRONMENTBRDF = !1, eJ.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? eJ.ALPHAFROMALBEDO = !0 : eJ.ALPHAFROMALBEDO = !1
            }
            eJ.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === JJ.LIGHTFALLOFF_STANDARD ? (eJ.USEPHYSICALLIGHTFALLOFF = !1, eJ.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === JJ.LIGHTFALLOFF_GLTF ? (eJ.USEPHYSICALLIGHTFALLOFF = !1, eJ.USEGLTFLIGHTFALLOFF = !0) : (eJ.USEPHYSICALLIGHTFALLOFF = !0, eJ.USEGLTFLIGHTFALLOFF = !1), eJ.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? eJ.TWOSIDEDLIGHTING = !0 : eJ.TWOSIDEDLIGHTING = !1, eJ.MIRRORED = !!PJ._mirroredCameraPosition, eJ.SPECULARAA = xJ.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(eJ._areTexturesDirty || eJ._areMiscDirty) && (eJ.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, eJ.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, eJ.ALPHABLEND = this.needAlphaBlendingForMesh(ZJ), eJ.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, eJ.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), eJ._areTexturesDirty && (eJ.TEXTURE_REPETITION_MODE = xJ.version > 1 || xJ.isWebGPU ? this.textureRepetitionMode : 0), eJ._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(eJ), eJ.FORCENORMALFORWARD = this._forceNormalForward, eJ.RADIANCEOCCLUSION = this._useRadianceOcclusion, eJ.HORIZONOCCLUSION = this._useHorizonOcclusion, eJ._areMiscDirty && ((0, TJ.W)(ZJ, PJ, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ZJ), eJ, this._applyDecalMapAfterDetailMap, this._useVertexPulling, cJ, this._isVertexOutputInvariant), eJ.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ZJ.isVerticesDataPresent(OJ.j.NormalKind), eJ.DEBUGMODE = this._debugMode), (0, TJ.P)(PJ, xJ, this, eJ, !!sJ, nJ, WJ), this._eventInfo.defines = eJ, this._eventInfo.mesh = ZJ, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, TJ.N)(ZJ, eJ, !0, !0, !0, this._transparencyMode !== JJ.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(JJ, ZJ, cJ) {
          const eJ = {
            clipPlane: !1,
            useInstances: !1,
            ...cJ
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const cJ = new IZ(this._eventInfo.defineNames),
              sJ = this._prepareEffect(JJ, JJ, cJ, void 0, void 0, eJ.useInstances, eJ.clipPlane);
            this._onEffectCreatedObservable && (qZ.effect = sJ, qZ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(qZ)), sJ.isReady() ? ZJ && ZJ(this) : sJ.onCompileObservable.add((() => {
              ZJ && ZJ(this)
            }))
          })()
        }
        buildUniformLayout() {
          const JJ = this._uniformBuffer;
          JJ.addUniform("vAlbedoInfos", 2), JJ.addUniform("vBaseWeightInfos", 2), JJ.addUniform("vBaseDiffuseRoughnessInfos", 2), JJ.addUniform("vAmbientInfos", 4), JJ.addUniform("vOpacityInfos", 2), JJ.addUniform("vEmissiveInfos", 2), JJ.addUniform("vLightmapInfos", 2), JJ.addUniform("vReflectivityInfos", 3), JJ.addUniform("vMicroSurfaceSamplerInfos", 2), JJ.addUniform("vBumpInfos", 3), JJ.addUniform("albedoMatrix", 16), JJ.addUniform("baseWeightMatrix", 16), JJ.addUniform("baseDiffuseRoughnessMatrix", 16), JJ.addUniform("ambientMatrix", 16), JJ.addUniform("opacityMatrix", 16), JJ.addUniform("emissiveMatrix", 16), JJ.addUniform("lightmapMatrix", 16), JJ.addUniform("reflectivityMatrix", 16), JJ.addUniform("microSurfaceSamplerMatrix", 16), JJ.addUniform("bumpMatrix", 16), JJ.addUniform("vTangentSpaceParams", 2), JJ.addUniform("vAlbedoColor", 4), JJ.addUniform("baseWeight", 1), JJ.addUniform("baseDiffuseRoughness", 1), JJ.addUniform("vLightingIntensity", 4), JJ.addUniform("pointSize", 1), JJ.addUniform("vReflectivityColor", 4), JJ.addUniform("vEmissiveColor", 3), JJ.addUniform("vAmbientColor", 3), JJ.addUniform("vDebugMode", 2), JJ.addUniform("vMetallicReflectanceFactors", 4), JJ.addUniform("vMetallicReflectanceInfos", 2), JJ.addUniform("metallicReflectanceMatrix", 16), JJ.addUniform("vReflectanceInfos", 2), JJ.addUniform("reflectanceMatrix", 16), JJ.addUniform("cameraInfo", 4), JJ.addUniform("vTextureRepetitionHexTilingParams", 4), (0, TJ.db)(JJ, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(JJ, ZJ, cJ) {
          const eJ = this.rM(),
            sJ = cJ.materialDefines;
          if (!sJ) return;
          const nJ = cJ.effect;
          if (!nJ) return;
          this._activeEffect = nJ, ZJ.getMeshUniformBuffer().bindToEffect(nJ, "Mesh"), ZJ.transferToEffect(JJ);
          const WJ = eJ.TC();
          this._uniformBuffer.bindToEffect(nJ, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, eJ, ZJ, JJ, this.isFrozen), RZ.b.Bind(WJ.currentRenderPassId, this._activeEffect, ZJ, JJ, this);
          const PJ = eJ.activeCamera;
          PJ ? this._uniformBuffer.updateFloat4("cameraInfo", PJ.minZ, PJ.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const xJ = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", xJ[0], xJ[1], xJ[2], xJ[3]), this._eventInfo.subMesh = cJ, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), sJ.OBJECTSPACE_NORMALMAP && (JJ.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const FJ = this._mustRebind(eJ, nJ, cJ, ZJ.visibility),
            iJ = WJ._features.needToAlwaysBindUniformBuffers;
          (0, TJ.f)(ZJ, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, hZ.d)(this._activeEffect, this._vertexPullingMetadata);
          let hJ = null;
          const SJ = this._uniformBuffer;
          if (FJ) {
            if (this.bindViewProjection(nJ), hJ = this._getReflectionTexture(), !SJ.useUbo || !this.isFrozen || !SJ.isSync || cJ._drawWrapper._forceRebindOnNextCall) {
              if (eJ.texturesEnabled && (this._albedoTexture && XJ.e.DiffuseTextureEnabled && (SJ.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, TJ.v)(this._albedoTexture, SJ, "albedo")), this._baseWeightTexture && XJ.e.BaseWeightTextureEnabled && (SJ.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, TJ.v)(this._baseWeightTexture, SJ, "baseWeight")), this._baseDiffuseRoughnessTexture && XJ.e.BaseDiffuseRoughnessTextureEnabled && (SJ.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, TJ.v)(this._baseDiffuseRoughnessTexture, SJ, "baseDiffuseRoughness")), this._ambientTexture && XJ.e.AmbientTextureEnabled && (SJ.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, TJ.v)(this._ambientTexture, SJ, "ambient")), this._opacityTexture && XJ.e.OpacityTextureEnabled && (SJ.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, TJ.v)(this._opacityTexture, SJ, "opacity")), this._emissiveTexture && XJ.e.EmissiveTextureEnabled && (SJ.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, TJ.v)(this._emissiveTexture, SJ, "emissive")), this._lightmapTexture && XJ.e.LightmapTextureEnabled && (SJ.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, TJ.v)(this._lightmapTexture, SJ, "lightmap")), XJ.e.SpecularTextureEnabled && (this._metallicTexture ? (SJ.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, TJ.v)(this._metallicTexture, SJ, "reflectivity")) : this._reflectivityTexture && (SJ.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, TJ.v)(this._reflectivityTexture, SJ, "reflectivity")), this._metallicReflectanceTexture && (SJ.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, TJ.v)(this._metallicReflectanceTexture, SJ, "metallicReflectance")), this._reflectanceTexture && sJ.REFLECTANCE && (SJ.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, TJ.v)(this._reflectanceTexture, SJ, "reflectance")), this._microSurfaceTexture && (SJ.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, TJ.v)(this._microSurfaceTexture, SJ, "microSurfaceSampler"))), this._bumpTexture && WJ.getCaps().standardDerivatives && XJ.e.BumpTextureEnabled && !this._disableBumpMap && (SJ.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, TJ.v)(this._bumpTexture, SJ, "bump"), eJ._mirroredCameraPosition ? SJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : SJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, TJ.l)(eJ, sJ, SJ, this._reflectionColor, hJ, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && SJ.updateFloat("pointSize", this.pointSize), sJ.METALLICWORKFLOW) {
                BJ.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, BJ.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const JJ = this.subSurface?._indexOfRefraction ?? 1.5,
                  ZJ = 1;
                BJ.k.Color4[0].b = JJ;
                const cJ = Math.pow((JJ - ZJ) / (JJ + ZJ), 2);
                BJ.k.Color4[0].a = cJ, SJ.updateDirectColor4("vReflectivityColor", BJ.k.Color4[0]), SJ.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else SJ.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              SJ.updateColor3("vEmissiveColor", XJ.e.EmissiveTextureEnabled ? this._emissiveColor : BJ.b.BlackReadOnly), !sJ.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? SJ.updateColor4("vAlbedoColor", this._albedoColor, 1) : SJ.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), SJ.updateFloat("baseWeight", this._baseWeight), SJ.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * eJ.environmentIntensity, this._lightingInfos.w = this._specularIntensity, SJ.updateVector4("vLightingIntensity", this._lightingInfos), eJ.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), SJ.updateColor3("vAmbientColor", this._globalAmbientColor), SJ.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            eJ.texturesEnabled && (this._albedoTexture && XJ.e.DiffuseTextureEnabled && SJ.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && XJ.e.BaseWeightTextureEnabled && SJ.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && XJ.e.BaseDiffuseRoughnessTextureEnabled && SJ.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && XJ.e.AmbientTextureEnabled && SJ.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && XJ.e.OpacityTextureEnabled && SJ.setTexture("opacitySampler", this._opacityTexture), (0, TJ.o)(eJ, sJ, SJ, hJ, this.realTimeFiltering), sJ.ENVIRONMENTBRDF && SJ.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && XJ.e.EmissiveTextureEnabled && SJ.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && XJ.e.LightmapTextureEnabled && SJ.setTexture("lightmapSampler", this._lightmapTexture), XJ.e.SpecularTextureEnabled && (this._metallicTexture ? SJ.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && SJ.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && SJ.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && sJ.REFLECTANCE && SJ.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && SJ.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && WJ.getCaps().standardDerivatives && XJ.e.BumpTextureEnabled && !this._disableBumpMap && SJ.setTexture("bumpSampler", this._bumpTexture)), this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ZJ) && this.rM().depthPeelingRenderer.bind(nJ), this._eventInfo.subMesh = cJ, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, iZ.g)(this._activeEffect, this, eJ), this.bindEyePosition(nJ)
          } else iJ && (this._needToBindSceneUbo = !0);
          !FJ && this.isFrozen && !iJ || !eJ.lightsEnabled || this._disableLighting || (0, TJ.p)(eJ, ZJ, this._activeEffect, sJ, this._maxSimultaneousLights), !FJ && this.isFrozen || ((eJ.fogEnabled && ZJ.applyFog && eJ.fogMode !== YJ.h.FOGMODE_NONE || hJ || this.subSurface.refractionTexture || ZJ.receiveShadows || sJ.PREPASS || sJ.CLUSTLIGHT_BATCH) && this.bindView(nJ), (0, TJ.h)(eJ, ZJ, this._activeEffect, !0), sJ.NUM_MORPH_INFLUENCERS && (0, TJ.t)(ZJ, this._activeEffect), sJ.BAKED_VERTEX_ANIMATION_TEXTURE && ZJ.bakedVertexAnimationManager?.bind(nJ, sJ.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, TJ.s)(sJ, this._activeEffect, eJ)), this._afterBind(ZJ, this._activeEffect, cJ), SJ.update()
        }
        getAnimatables() {
          const JJ = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && JJ.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && JJ.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && JJ.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && JJ.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && JJ.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && JJ.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && JJ.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? JJ.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && JJ.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && JJ.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && JJ.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && JJ.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && JJ.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && JJ.push(this._microSurfaceTexture), JJ
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.rM().environmentTexture
        }
        getActiveTextures() {
          const JJ = super.getActiveTextures();
          return this._albedoTexture && JJ.push(this._albedoTexture), this._baseWeightTexture && JJ.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && JJ.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && JJ.push(this._ambientTexture), this._opacityTexture && JJ.push(this._opacityTexture), this._reflectionTexture && JJ.push(this._reflectionTexture), this._emissiveTexture && JJ.push(this._emissiveTexture), this._reflectivityTexture && JJ.push(this._reflectivityTexture), this._metallicTexture && JJ.push(this._metallicTexture), this._metallicReflectanceTexture && JJ.push(this._metallicReflectanceTexture), this._reflectanceTexture && JJ.push(this._reflectanceTexture), this._microSurfaceTexture && JJ.push(this._microSurfaceTexture), this._bumpTexture && JJ.push(this._bumpTexture), this._lightmapTexture && JJ.push(this._lightmapTexture), JJ
        }
        hasTexture(JJ) {
          return !!super.hasTexture(JJ) || (this._albedoTexture === JJ || (this._baseWeightTexture === JJ || (this._baseDiffuseRoughnessTexture === JJ || (this._ambientTexture === JJ || (this._opacityTexture === JJ || (this._reflectionTexture === JJ || (this._emissiveTexture === JJ || (this._reflectivityTexture === JJ || (this._metallicTexture === JJ || (this._metallicReflectanceTexture === JJ || (this._reflectanceTexture === JJ || (this._microSurfaceTexture === JJ || (this._bumpTexture === JJ || this._lightmapTexture === JJ)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const JJ = this.rM().enableSubSurfaceForPrePass();
          return JJ && (JJ.enabled = !0), !0
        }
        dispose(JJ, ZJ) {
          this._breakShaderLoadedCheck = !0, ZJ && (this._environmentBRDFTexture && this.rM().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(JJ, ZJ)
        }
      }, ZJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(sJ[Symbol.metadata] ?? null) : void 0;
        eJ = [(0, HJ.f)("_markAllSubMeshesAsMiscDirty")], (0, EJ.h)(JJ, null, eJ, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "debugMode" in JJ,
            get: JJ => JJ.debugMode,
            set: (JJ, ZJ) => {
              JJ.debugMode = ZJ
            }
          },
          metadata: ZJ
        }, WJ, PJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ.PBRMATERIAL_OPAQUE = nJ.b.MATERIAL_OPAQUE, JJ.PBRMATERIAL_ALPHATEST = nJ.b.MATERIAL_ALPHATEST, JJ.PBRMATERIAL_ALPHABLEND = nJ.b.MATERIAL_ALPHABLEND, JJ.PBRMATERIAL_ALPHATESTANDBLEND = nJ.b.MATERIAL_ALPHATESTANDBLEND, JJ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, JJ.LIGHTFALLOFF_PHYSICAL = 0, JJ.LIGHTFALLOFF_GLTF = 1, JJ.LIGHTFALLOFF_STANDARD = 2, JJ.ForceGLSL = !1, JJ._ShaderLoader = new SZ.d((() => [Promise.all([cJ.e(636), cJ.e(647)]).then((() => cJ(65136))), Promise.all([cJ.e(641), cJ.e(637), cJ.e(698), cJ.e(650), cJ.e(697)]).then((() => cJ(65162)))]), (() => [Promise.all([cJ.e(655), cJ.e(657), cJ.e(664)]).then((() => cJ(65237))), Promise.all([cJ.e(655), cJ.e(658), cJ.e(701), cJ.e(668), cJ.e(700)]).then((() => cJ(65258)))])), JJ
    })();
    Object.getOwnPropertyDescriptor(LZ.prototype, "decalMap") || Object.defineProperty(LZ.prototype, "decalMap", (0, pZ.f)("PBRBaseMaterial", "decalMap")), (0, cJ(54433).b)();
    var AZ = cJ(41968);
    var bZ = cJ(42042),
      EZ = cJ(54413),
      HZ = cJ(41796),
      aZ = cJ(41804),
      vZ = cJ(41901);
    let zZ = !1;
    const QZ = new BJ.f,
      VZ = new BJ.f;
    class GZ extends EZ.d {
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
      set wrapU(JJ) {
        if (this._textures)
          for (let ZJ = 0; ZJ < this._textures.length; ZJ++) this._textures[ZJ].wrapU = JJ
      }
      set wrapV(JJ) {
        if (this._textures)
          for (let ZJ = 0; ZJ < this._textures.length; ZJ++) this._textures[ZJ].wrapV = JJ
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = !(!sJ || !sJ.generateMipMaps) && sJ.generateMipMaps,
          PJ = !(!sJ || !sJ.generateDepthTexture) && sJ.generateDepthTexture,
          xJ = sJ && sJ.depthTextureFormat ? sJ.depthTextureFormat : 15,
          FJ = !sJ || void 0 === sJ.doNotChangeAspectRatio || sJ.doNotChangeAspectRatio,
          iJ = !(!sJ || !sJ.drawOnlyOnFirstAttachmentByDefault) && sJ.drawOnlyOnFirstAttachmentByDefault;
        if (super(JJ, ZJ, eJ, WJ, FJ, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), zZ || (zZ = !0, aZ.ThinEngine.prototype.restoreSingleAttachment = function() {
            const JJ = this._gl;
            this.bindAttachments([JJ.BACK])
          }, aZ.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const JJ = this._gl;
            this.bindAttachments([JJ.COLOR_ATTACHMENT0])
          }, aZ.ThinEngine.prototype.buildTextureLayout = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const cJ = this._gl,
              eJ = [];
            if (ZJ) eJ.push(cJ.BACK);
            else
              for (let sJ = 0; sJ < JJ.length; sJ++) JJ[sJ] ? eJ.push(cJ["COLOR_ATTACHMENT" + sJ]) : eJ.push(cJ.NONE);
            return eJ
          }, aZ.ThinEngine.prototype.bindAttachments = function(JJ) {
            const ZJ = this._gl,
              cJ = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, cJ)
              for (let eJ = 0; eJ < JJ.length; eJ++) JJ[eJ] !== ZJ.NONE && cJ[eJ] && (0, vZ.h)(cJ[eJ].format) && (this._integerMRTAttachmentsMask |= 1 << eJ);
            ZJ.drawBuffers(JJ)
          }, aZ.ThinEngine.prototype.clearAttachments = function(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const WJ = this._currentRenderTarget?.textures;
            let PJ = !1;
            if (cJ && JJ && WJ)
              for (let xJ = 0; xJ < ZJ.length; xJ++) {
                const JJ = WJ[xJ];
                if (ZJ[xJ] !== this._gl.NONE && JJ && (0, vZ.h)(JJ.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  PJ = !0;
                  break
                }
              }
            if (!PJ || !JJ || !WJ) return this.bindAttachments(ZJ), void this.clear(JJ, cJ, eJ, sJ, nJ);
            this.bindAttachments(ZJ), this._applyColorWriteState();
            for (let xJ = 0; xJ < ZJ.length; xJ++) {
              const cJ = WJ[xJ];
              if (ZJ[xJ] !== this._gl.NONE && cJ) {
                let ZJ = JJ;
                if ((0, vZ.h)(cJ.format)) {
                  const eJ = (0, vZ.k)(cJ.type);
                  ZJ = eJ ? QZ : VZ;
                  const sJ = eJ ? 255 : 1;
                  ZJ.r = Math.round(JJ.r * sJ), ZJ.g = Math.round(JJ.g * sJ), ZJ.b = Math.round(JJ.b * sJ), ZJ.a = Math.round(JJ.a * sJ)
                }
                this._clearColorAttachment(xJ, ZJ, cJ.format, cJ.type)
              }
            }
            if (eJ || sJ) {
              const JJ = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, eJ, sJ, nJ)
              } finally {
                this._integerMRTAttachmentsMask = JJ
              }
            }
          }, aZ.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, JJ.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(JJ), ZJ || this.generateMipMapsMultiFramebuffer(JJ), cJ && (JJ._MSAAFramebuffer && this._bindUnboundFramebuffer(JJ._framebuffer), cJ()), this._bindUnboundFramebuffer(null)
          }, aZ.ThinEngine.prototype.createMultipleRenderTarget = function(JJ, ZJ) {
            let cJ, eJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              sJ = !1,
              nJ = !0,
              WJ = !1,
              PJ = !1,
              xJ = 1,
              FJ = 1,
              iJ = [],
              hJ = [],
              SJ = [],
              RJ = [],
              CJ = [],
              tJ = [],
              gJ = [],
              pJ = [],
              qJ = [],
              jJ = !1;
            const IJ = this._createHardwareRenderTargetWrapper(!0, !1, JJ);
            void 0 !== ZJ && (sJ = void 0 !== ZJ.generateMipMaps && ZJ.generateMipMaps, nJ = void 0 === ZJ.generateDepthBuffer || ZJ.generateDepthBuffer, WJ = void 0 !== ZJ.generateStencilBuffer && ZJ.generateStencilBuffer, PJ = void 0 !== ZJ.generateDepthTexture && ZJ.generateDepthTexture, xJ = ZJ.wPJ ?? 1, FJ = ZJ.samples ?? FJ, iJ = ZJ.types || iJ, hJ = ZJ.samplingModes || hJ, SJ = ZJ.useSRGBBuffers || SJ, RJ = ZJ.formats || RJ, CJ = ZJ.targetTypes || CJ, tJ = ZJ.faceIndex || tJ, gJ = ZJ.layerIndex || gJ, pJ = ZJ.layerCounts || pJ, qJ = ZJ.labels || qJ, jJ = ZJ.dontCreateTextures ?? !1, this.Vt > 1 && (13 === ZJ.depthTextureFormat || 17 === ZJ.depthTextureFormat || 16 === ZJ.depthTextureFormat || 14 === ZJ.depthTextureFormat || 18 === ZJ.depthTextureFormat) && (cJ = ZJ.depthTextureFormat)), void 0 === cJ && (cJ = WJ ? 13 : 14);
            const wJ = this._gl,
              LJ = this._currentFramebuffer,
              AJ = wJ.createFramebuffer();
            this._bindUnboundFramebuffer(AJ);
            const bJ = JJ.width ?? JJ,
              EJ = JJ.height ?? JJ,
              HJ = [],
              vJ = [],
              zJ = this.Vt > 1 && (13 === cJ || 17 === cJ || 18 === cJ);
            IJ.label = ZJ?.label ?? "MultiRenderTargetWrapper", IJ._framebuffer = AJ, IJ._generateDepthBuffer = PJ || nJ, IJ._generateStencilBuffer = PJ ? zJ : WJ, IJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(IJ._generateStencilBuffer, IJ._generateDepthBuffer, bJ, EJ, 1, cJ), IJ._attachments = vJ;
            for (let QJ = 0; QJ < xJ; QJ++) {
              let JJ = hJ[QJ] || 3,
                ZJ = iJ[QJ] || 0,
                cJ = SJ[QJ] || !1;
              const eJ = RJ[QJ] || 5,
                nJ = CJ[QJ] || 3553,
                WJ = pJ[QJ] ?? 1;
              (1 !== ZJ || this._caps.textureFloatLinearFiltering) && (2 !== ZJ || this._caps.textureHalfFloatLinearFiltering) || (JJ = 1);
              const PJ = this._getSamplingParameters(JJ, sJ);
              1 !== ZJ || this._caps.textureFloat || (ZJ = 0, aJ.b.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), cJ = cJ && this._caps.supportSRGBBuffers && (this.Vt > 1 || this.isWebGPU);
              const xJ = this.Vt > 1,
                FJ = wJ[xJ ? "COLOR_ATTACHMENT" + QJ : "COLOR_ATTACHMENT" + QJ + "_WEBGL"];
              if (vJ.push(FJ), -1 === nJ || jJ) continue;
              const tJ = new HZ.d(this, 6);
              HJ[QJ] = tJ, wJ.activeTexture(wJ["TEXTURE" + QJ]), wJ.bindTexture(nJ, tJ._hardwareTexture.underlyingResource), wJ.texParameteri(nJ, wJ.TEXTURE_MAG_FILTER, PJ.mag), wJ.texParameteri(nJ, wJ.TEXTURE_MIN_FILTER, PJ.min), wJ.texParameteri(nJ, wJ.TEXTURE_WRAP_S, wJ.CLAMP_TO_EDGE), wJ.texParameteri(nJ, wJ.TEXTURE_WRAP_T, wJ.CLAMP_TO_EDGE);
              const gJ = this._getRGBABufferInternalSizedFormat(ZJ, eJ, cJ),
                LJ = this._getInternalFormat(eJ),
                AJ = this._getWebGLTextureType(ZJ);
              if (!xJ || 35866 !== nJ && 32879 !== nJ)
                if (34067 === nJ) {
                  for (let JJ = 0; JJ < 6; JJ++) wJ.texImage2D(wJ.TEXTURE_CUBE_MAP_POSITIVE_X + JJ, 0, gJ, bJ, EJ, 0, LJ, AJ, null);
                  tJ.isCube = !0
                } else wJ.texImage2D(wJ.TEXTURE_2D, 0, gJ, bJ, EJ, 0, LJ, AJ, null);
              else 35866 === nJ ? tJ.is2DArray = !0 : tJ.is3D = !0, tJ.baseDepth = tJ.depth = WJ, wJ.texImage3D(nJ, 0, gJ, bJ, EJ, WJ, 0, LJ, AJ, null);
              sJ && wJ.generateMipmap(nJ), this._bindTextureDirectly(nJ, null), tJ.baseWidth = bJ, tJ.baseHeight = EJ, tJ.width = bJ, tJ.height = EJ, tJ.isReady = !0, tJ.samples = 1, tJ.generateMipMaps = sJ, tJ.samplingMode = JJ, tJ.type = ZJ, tJ._useSRGBBuffer = cJ, tJ.format = eJ, tJ.label = qJ[QJ] ?? IJ.label + "-Texture" + QJ, this._internalTexturesCache.push(tJ)
            }
            if (PJ && this._caps.depthTextureExtension && !jJ) {
              const JJ = new HZ.d(this, 14);
              let ZJ = 5,
                eJ = wJ.DEPTH_COMPONENT16,
                nJ = wJ.DEPTH_COMPONENT,
                WJ = wJ.UNSIGNED_SHORT,
                PJ = wJ.DEPTH_ATTACHMENT;
              this.Vt < 2 ? eJ = wJ.DEPTH_COMPONENT : 14 === cJ ? (ZJ = 1, WJ = wJ.FLOAT, eJ = wJ.DEPTH_COMPONENT32F) : 18 === cJ ? (ZJ = 0, WJ = wJ.FLOAT_32_UNSIGNED_INT_24_8_REV, eJ = wJ.DEPTH32F_STENCIL8, nJ = wJ.DEPTH_STENCIL, PJ = wJ.DEPTH_STENCIL_ATTACHMENT) : 16 === cJ ? (ZJ = 0, WJ = wJ.UNSIGNED_INT, eJ = wJ.DEPTH_COMPONENT24, PJ = wJ.DEPTH_ATTACHMENT) : 13 !== cJ && 17 !== cJ || (ZJ = 12, WJ = wJ.UNSIGNED_INT_24_8, eJ = wJ.DEPTH24_STENCIL8, nJ = wJ.DEPTH_STENCIL, PJ = wJ.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(wJ.TEXTURE_2D, JJ, !0), wJ.texParameteri(wJ.TEXTURE_2D, wJ.TEXTURE_MAG_FILTER, wJ.NEAREST), wJ.texParameteri(wJ.TEXTURE_2D, wJ.TEXTURE_MIN_FILTER, wJ.NEAREST), wJ.texParameteri(wJ.TEXTURE_2D, wJ.TEXTURE_WRAP_S, wJ.CLAMP_TO_EDGE), wJ.texParameteri(wJ.TEXTURE_2D, wJ.TEXTURE_WRAP_T, wJ.CLAMP_TO_EDGE), wJ.texImage2D(wJ.TEXTURE_2D, 0, eJ, bJ, EJ, 0, nJ, WJ, null), wJ.framebufferTexture2D(wJ.FRAMEBUFFER, PJ, wJ.TEXTURE_2D, JJ._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(wJ.TEXTURE_2D, null), IJ._depthStencilTexture = JJ, IJ._depthStencilTextureWithStencil = zJ, JJ.baseWidth = bJ, JJ.baseHeight = EJ, JJ.width = bJ, JJ.height = EJ, JJ.isReady = !0, JJ.samples = 1, JJ.generateMipMaps = sJ, JJ.samplingMode = 1, JJ.format = cJ, JJ.type = ZJ, JJ.label = IJ.label + "-DepthStencil", HJ[xJ] = JJ, this._internalTexturesCache.push(JJ)
            }
            if (IJ.setTextures(HJ), eJ && wJ.drawBuffers(vJ), this._bindUnboundFramebuffer(LJ), IJ.setLayerAndFaceIndices(gJ, tJ), this.resetTextureCache(), jJ) {
              if (FJ > 1) {
                const JJ = wJ.createFramebuffer();
                if (!JJ) throw new Error("Unable to create multi sampled framebuffer");
                IJ._samples = FJ, IJ._MSAAFramebuffer = JJ, xJ > 0 && eJ && (this._bindUnboundFramebuffer(JJ), wJ.drawBuffers(vJ), this._bindUnboundFramebuffer(LJ))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(IJ, FJ, eJ);
            return IJ
          }, aZ.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(JJ, ZJ) {
            let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Vt < 2 || !JJ) return 1;
            if (JJ.samples === ZJ) return ZJ;
            const eJ = this._gl;
            ZJ = Math.min(ZJ, this.getCaps().maxMSAASamples), JJ._depthStencilBuffer && (eJ.deleteRenderbuffer(JJ._depthStencilBuffer), JJ._depthStencilBuffer = null), JJ._MSAAFramebuffer && (eJ.deleteFramebuffer(JJ._MSAAFramebuffer), JJ._MSAAFramebuffer = null);
            const sJ = JJ._attachments.length;
            for (let WJ = 0; WJ < sJ; WJ++) {
              const ZJ = JJ.textures[WJ]._hardwareTexture;
              ZJ?.releaseMSAARenderBuffers()
            }
            if (ZJ > 1 && "function" === typeof eJ.renderbufferStorageMultisample) {
              const nJ = eJ.createFramebuffer();
              if (!nJ) throw new Error("Unable to create multi sampled framebuffer");
              JJ._MSAAFramebuffer = nJ, this._bindUnboundFramebuffer(nJ);
              const WJ = [];
              for (let cJ = 0; cJ < sJ; cJ++) {
                const sJ = JJ.textures[cJ],
                  nJ = sJ._hardwareTexture,
                  PJ = eJ[this.Vt > 1 ? "COLOR_ATTACHMENT" + cJ : "COLOR_ATTACHMENT" + cJ + "_WEBGL"],
                  xJ = this._createRenderBuffer(sJ.width, sJ.height, ZJ, -1, this._getRGBABufferInternalSizedFormat(sJ.type, sJ.format, sJ._useSRGBBuffer), PJ);
                if (!xJ) throw new Error("Unable to create multi sampled framebuffer");
                nJ.addMSAARenderBuffer(xJ), sJ.samples = ZJ, WJ.push(PJ)
              }
              cJ && eJ.drawBuffers(WJ)
            } else this._bindUnboundFramebuffer(JJ._framebuffer);
            const nJ = JJ._depthStencilTexture ? JJ._depthStencilTexture.format : void 0;
            return JJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(JJ._generateStencilBuffer, JJ._generateDepthBuffer, JJ.width, JJ.height, ZJ, nJ), this._bindUnboundFramebuffer(null), JJ._samples = ZJ, ZJ
          }, aZ.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(JJ) {
            const ZJ = JJ,
              cJ = this._gl;
            if (ZJ.isMulti)
              for (let eJ = 0; eJ < ZJ._attachments.length; eJ++) {
                const JJ = ZJ.textures[eJ];
                !JJ?.generateMipMaps || JJ?.isCube || JJ?.is3D || (this._bindTextureDirectly(cJ.TEXTURE_2D, JJ, !0), cJ.generateMipmap(cJ.TEXTURE_2D), this._bindTextureDirectly(cJ.TEXTURE_2D, null))
              }
          }, aZ.ThinEngine.prototype.resolveMultiFramebuffer = function(JJ) {
            const ZJ = JJ,
              cJ = this._gl;
            if (!ZJ._MSAAFramebuffer || !ZJ.isMulti) return;
            let eJ = ZJ.resolveMSAAColors ? cJ.COLOR_BUFFER_BIT : 0;
            eJ |= ZJ._generateDepthBuffer && ZJ.resolveMSAADepth ? cJ.DEPTH_BUFFER_BIT : 0, eJ |= ZJ._generateStencilBuffer && ZJ.resolveMSAAStencil ? cJ.STENCIL_BUFFER_BIT : 0;
            const sJ = ZJ._attachments,
              nJ = sJ.length;
            cJ.bindFramebuffer(cJ.READ_FRAMEBUFFER, ZJ._MSAAFramebuffer), cJ.bindFramebuffer(cJ.DRAW_FRAMEBUFFER, ZJ._framebuffer);
            for (let WJ = 0; WJ < nJ; WJ++) {
              const JJ = ZJ.textures[WJ];
              for (let ZJ = 0; ZJ < nJ; ZJ++) sJ[ZJ] = cJ.NONE;
              sJ[WJ] = cJ[this.Vt > 1 ? "COLOR_ATTACHMENT" + WJ : "COLOR_ATTACHMENT" + WJ + "_WEBGL"], cJ.readBuffer(sJ[WJ]), cJ.drawBuffers(sJ), cJ.blitFramebuffer(0, 0, JJ.width, JJ.height, 0, 0, JJ.width, JJ.height, eJ, cJ.NEAREST)
            }
            for (let WJ = 0; WJ < nJ; WJ++) sJ[WJ] = cJ[this.Vt > 1 ? "COLOR_ATTACHMENT" + WJ : "COLOR_ATTACHMENT" + WJ + "_WEBGL"];
            cJ.drawBuffers(sJ), cJ.bindFramebuffer(this._gl.FRAMEBUFFER, ZJ._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = nJ;
        const hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [];
        this._initTypes(cJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, sJ);
        const jJ = !sJ || void 0 === sJ.generateDepthBuffer || sJ.generateDepthBuffer,
          IJ = !(!sJ || void 0 === sJ.generateStencilBuffer) && sJ.generateStencilBuffer,
          wJ = sJ && sJ.samples ? sJ.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: SJ,
          generateMipMaps: WJ,
          generateDepthBuffer: jJ,
          generateStencilBuffer: IJ,
          generateDepthTexture: PJ,
          depthTextureFormat: xJ,
          types: hJ,
          wPJ: cJ,
          useSRGBBuffers: RJ,
          samples: wJ,
          formats: CJ,
          targetTypes: tJ,
          faceIndex: gJ,
          layerIndex: pJ,
          layerCounts: qJ,
          labels: nJ,
          label: JJ
        }, this._count = cJ, this._drawOnlyOnFirstAttachmentByDefault = iJ, cJ > 0 && (this._createInternalTextures(), this._createTextures(nJ))
      }
      _initTypes(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        for (let iJ = 0; iJ < JJ; iJ++) FJ && FJ.types && void 0 !== FJ.types[iJ] ? ZJ.push(FJ.types[iJ]) : ZJ.push(FJ && FJ.defaultType ? FJ.defaultType : 0), FJ && FJ.samplingModes && void 0 !== FJ.samplingModes[iJ] ? cJ.push(FJ.samplingModes[iJ]) : cJ.push(zJ.f.BILINEAR_SAMPLINGMODE), FJ && FJ.useSRGBBuffers && void 0 !== FJ.useSRGBBuffers[iJ] ? eJ.push(FJ.useSRGBBuffers[iJ]) : eJ.push(!1), FJ && FJ.formats && void 0 !== FJ.formats[iJ] ? sJ.push(FJ.formats[iJ]) : sJ.push(5), FJ && FJ.targetTypes && void 0 !== FJ.targetTypes[iJ] ? nJ.push(FJ.targetTypes[iJ]) : nJ.push(3553), FJ && FJ.faceIndex && void 0 !== FJ.faceIndex[iJ] ? WJ.push(FJ.faceIndex[iJ]) : WJ.push(0), FJ && FJ.layerIndex && void 0 !== FJ.layerIndex[iJ] ? PJ.push(FJ.layerIndex[iJ]) : PJ.push(0), FJ && FJ.layerCounts && void 0 !== FJ.layerCounts[iJ] ? xJ.push(FJ.layerCounts[iJ]) : xJ.push(1)
      }
      _createInternaTextureIndexMapping() {
        const JJ = {},
          ZJ = [];
        if (!this._renderTarget) return ZJ;
        const cJ = this._renderTarget.textures;
        for (let eJ = 0; eJ < cJ.length; eJ++) {
          const sJ = cJ[eJ];
          if (!sJ) continue;
          const nJ = JJ[sJ.uniqueId];
          void 0 !== nJ ? ZJ[eJ] = nJ : JJ[sJ.uniqueId] = eJ
        }
        return ZJ
      }
      _rebuild() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || JJ) return;
        const eJ = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), ZJ && (this._releaseTextures(), this._createTextures(cJ));
        const sJ = this._renderTarget.textures;
        for (let nJ = 0; nJ < sJ.length; nJ++) {
          const JJ = this._textures[nJ];
          void 0 !== eJ[nJ] && this._renderTarget.setTexture(sJ[eJ[nJ]], nJ), JJ._texture = sJ[nJ], JJ._texture && (JJ._noMipmap = !JJ._texture.useMipMaps, JJ._useSRGBBuffer = JJ._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let JJ = 0; JJ < this._textures.length; JJ++) this._textures[JJ]._texture = null, this._textures[JJ].dispose()
      }
      _createTextures(JJ) {
        const ZJ = this._renderTarget.textures;
        this._textures = [];
        for (let cJ = 0; cJ < ZJ.length; cJ++) {
          const eJ = new zJ.f(null, this.rM());
          JJ?.[cJ] && (eJ.name = JJ[cJ]), eJ._texture = ZJ[cJ], eJ._texture && (eJ._noMipmap = !eJ._texture.useMipMaps, eJ._useSRGBBuffer = eJ._texture._useSRGBBuffer), this._textures.push(eJ)
        }
      }
      setInternalTexture(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === ZJ && (this._texture = JJ), this.renderTarget.setTexture(JJ, ZJ, cJ), this.textures[ZJ] || (this.textures[ZJ] = new zJ.f(null, this.rM()), this.textures[ZJ].name = this._textureNames?.[ZJ] ?? this.textures[ZJ].name), this.textures[ZJ]._texture = JJ, this.textures[ZJ]._noMipmap = !JJ.useMipMaps, this.textures[ZJ]._useSRGBBuffer = JJ._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[ZJ] = JJ.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[ZJ] = JJ.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[ZJ] = JJ._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[ZJ])) {
          let cJ;
          cJ = JJ.is2DArray ? 35866 : JJ.isCube ? 34067 : JJ.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[ZJ] = cJ
        }
      }
      setLayerAndFaceIndex(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[JJ] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[JJ] = ZJ), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[JJ] = cJ), this.renderTarget.setLayerAndFaceIndex(JJ, ZJ, cJ))
      }
      setLayerAndFaceIndices(JJ, ZJ) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = JJ, this._multiRenderTargetOptions.faceIndex = ZJ, this.renderTarget.setLayerAndFaceIndices(JJ, ZJ))
      }
      get samples() {
        return this._samples
      }
      set samples(JJ) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(JJ) : this._samples = JJ
      }
      resize(JJ) {
        this._processSizeParameter(JJ), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(JJ, ZJ, cJ) {
        this._multiRenderTargetOptions.wPJ = JJ, this._count = JJ;
        const eJ = [],
          sJ = [],
          nJ = [],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [];
        this._textureNames = cJ, this._initTypes(JJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, ZJ), this._multiRenderTargetOptions.types = eJ, this._multiRenderTargetOptions.samplingModes = sJ, this._multiRenderTargetOptions.useSRGBBuffers = nJ, this._multiRenderTargetOptions.formats = WJ, this._multiRenderTargetOptions.targetTypes = PJ, this._multiRenderTargetOptions.faceIndex = xJ, this._multiRenderTargetOptions.layerIndex = FJ, this._multiRenderTargetOptions.layerCounts = iJ, this._multiRenderTargetOptions.labels = cJ, this._rebuild(!1, !0, cJ)
      }
      _unbindFrameBuffer(JJ, ZJ) {
        this._renderTarget && JJ.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ZJ)
        }))
      }
      dispose() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), JJ ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const JJ = this._renderTarget?.textures;
        if (JJ) {
          for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) this._textures[ZJ]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var kZ = cJ(42117);
    class dZ {
      constructor(JJ) {
        this.name = kZ.d.NAME_GEOMETRYBUFFERRENDERER, this.hg = JJ
      }
      register() {
        this.hg._gatherRenderTargetsStage.registerStep(kZ.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(JJ) {
        this.hg._geometryBufferRenderer && JJ.push(this.hg._geometryBufferRenderer.getGBuffer())
      }
    }
    let MZ = !1;
    var YZ;
    ! function(JJ) {
      JJ[JJ.Small = 0] = "Small", JJ[JJ.Medium = 1] = "Medium", JJ[JJ.Large = 2] = "Large", JJ[JJ.ExtraLarge = 3] = "ExtraLarge"
    }(YZ || (YZ = {}));
    const uZ = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      OZ = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class KZ {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(JJ) {
        if (JJ && this._enableMeshBlendTag && !this._scene.TC().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = JJ
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(JJ) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = JJ, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(JJ, ZJ) {
        JJ === KZ.POSITION_TEXTURE_TYPE ? (this._positionIndex = ZJ, this._enablePosition = !0) : JJ === KZ.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = ZJ, this._enableVelocity = !0) : JJ === KZ.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = ZJ, this._enableVelocityLinear = !0) : JJ === KZ.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = ZJ, this._enableReflectivity = !0) : JJ === KZ.DEPTH_TEXTURE_TYPE ? (this._depthIndex = ZJ, this._enableDepth = !0) : JJ === KZ.NORMAL_TEXTURE_TYPE ? (this._normalIndex = ZJ, this._enableNormal = !0) : JJ === KZ.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = ZJ, this._enableScreenspaceDepth = !0) : JJ === KZ.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = ZJ, this._enableIrradiance = !0) : JJ === KZ.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = ZJ, this._enableObjectId = !0) : JJ === KZ.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = ZJ, this._enableMeshBlendTag = !0)
      }
      _setAttachments(JJ) {
        this._attachmentsFromPrePass = JJ
      }
      _linkInternalTexture(JJ) {
        this._multiRenderTarget.setInternalTexture(JJ, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(JJ) {
        this._multiRenderTarget.renderList = JJ
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(JJ) {
        switch (JJ) {
          case KZ.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case KZ.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case KZ.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case KZ.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case KZ.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case KZ.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case KZ.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case KZ.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case KZ.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case KZ.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(JJ) {
        this._enableDepth = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(JJ) {
        this._enableNormal = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(JJ) {
        this._enablePosition = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(JJ) {
        this._enableVelocity = JJ, JJ || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = JJ
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(JJ) {
        this._enableVelocityLinear = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(JJ) {
        this._enableReflectivity = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(JJ) {
        this._enableScreenspaceDepth = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(JJ) {
        this._enableIrradiance = JJ, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(JJ) {
        if (JJ && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (JJ && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (JJ && !this._enableObjectId && !this._linkedWithPrePass) {
          const JJ = this._scene.TC(),
            ZJ = Math.min(JJ.getCaps().maxDrawBuffers ?? 1, 8),
            cJ = this._assignRenderTargetIndices()[0] + 1;
          if (JJ.getCaps().drawBuffersExtension && cJ > ZJ) throw new Error(`GeometryBufferRenderer: ${cJ} color attachments were requested, but this engine supports at most ${ZJ}`)
        }
        this._enableObjectId = JJ, JJ || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(JJ) {
        if (this._enableMeshBlendTag !== JJ) {
          if (JJ) {
            const JJ = this._scene.TC();
            if (! function(JJ) {
                return "NATIVE" !== JJ.shaderPlatformName && (JJ.isWebGPU || 2 === JJ.Vt)
              }(JJ)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !JJ.isWebGPU && !JJ.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const ZJ = Math.min(JJ.getCaps().maxDrawBuffers ?? 1, 8),
                cJ = this._assignRenderTargetIndices()[0] + 1;
              if (JJ.getCaps().drawBuffersExtension && cJ > ZJ) throw new Error(`GeometryBufferRenderer: ${cJ} color attachments were requested, but this engine supports at most ${ZJ}`)
            }
          }
          this._enableMeshBlendTag = JJ, JJ || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get hg() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        var sJ;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new BJ.f(0, 0, 0, 0), this._clearDepthColor = new BJ.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = JJ, this._ratioOrDimensions = ZJ, this._useUbo = JJ.TC().supportsUniformBuffers, this._depthFormat = cJ, this._textureTypesAndFormats = eJ || {}, this._initShaderSourceAsync(), sJ = KZ, MZ || (MZ = !0, Object.defineProperty(YJ.h.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(JJ) {
            JJ && JJ.isSupported && (this._geometryBufferRenderer = JJ)
          },
          enumerable: !0,
          configurable: !0
        }), YJ.h.prototype.enableGeometryBufferRenderer = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new sJ(this, JJ, ZJ, cJ), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, YJ.h.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, sJ._SceneComponentInitialization = JJ => {
          let ZJ = JJ._getComponent(kZ.d.NAME_GEOMETRYBUFFERRENDERER);
          ZJ || (ZJ = new dZ(JJ), JJ.aeJ(ZJ))
        }), KZ._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.TC().isWebGPU && !KZ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([cJ.e(656).then((() => cJ(65432))), Promise.all([cJ.e(655), cJ.e(667)]).then((() => cJ(65436)))])) : await Promise.all([cJ.e(639).then((() => cJ(65441))), cJ.e(638).then((() => cJ(65447)))]), this._shadersLoaded = !0
      }
      isReady(JJ, ZJ) {
        if (!this._shadersLoaded) return !1;
        const cJ = JJ.et();
        if (cJ && cJ.disableDepthWrite) return !1;
        if (function(JJ) {
            return JJ._isGaussianSplatting || "GaussianSplattingMesh" === (ZJ = JJ.getClassName()) || "GaussianSplattingStream" === ZJ;
            var ZJ
          }(JJ.getMesh())) return !1;
        const eJ = [],
          sJ = [OJ.j.PositionKind],
          nJ = JJ.getMesh();
        nJ.isVerticesDataPresent(OJ.j.NormalKind) && (eJ.push("#define HAS_NORMAL_ATTRIBUTE"), sJ.push(OJ.j.NormalKind));
        let WJ = !1,
          PJ = !1;
        if (cJ) {
          let JJ = !1;
          if (cJ.needAlphaTestingForMesh(nJ) && cJ.getAlphaTestTexture() && (eJ.push("#define ALPHATEST"), eJ.push(`#define ALPHATEST_UV${cJ.getAlphaTestTexture().coordinatesIndex+1}`), JJ = !0), (cJ.bumpTexture || cJ.normalTexture || cJ.geometryNormalTexture) && XJ.e.BumpTextureEnabled) {
            const ZJ = cJ.bumpTexture || cJ.normalTexture || cJ.geometryNormalTexture;
            eJ.push("#define BUMP"), eJ.push(`#define BUMP_UV${ZJ.coordinatesIndex+1}`), JJ = !0
          }
          if (this._enableReflectivity) {
            let ZJ = !1;
            if ("PBRMetallicRoughnessMaterial" === cJ.getClassName()) cJ.metallicRoughnessTexture && (eJ.push("#define ORMTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${cJ.metallicRoughnessTexture.coordinatesIndex+1}`), eJ.push("#define METALLICWORKFLOW"), JJ = !0, ZJ = !0), null != cJ.metallic && (eJ.push("#define METALLIC"), eJ.push("#define METALLICWORKFLOW"), ZJ = !0), null != cJ.roughness && (eJ.push("#define ROUGHNESS"), eJ.push("#define METALLICWORKFLOW"), ZJ = !0), ZJ && (cJ.baseTexture && (eJ.push("#define ALBEDOTEXTURE"), eJ.push(`#define ALBEDO_UV${cJ.baseTexture.coordinatesIndex+1}`), cJ.baseTexture.gammaSpace && eJ.push("#define GAMMAALBEDO"), JJ = !0), cJ.baseColor && eJ.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === cJ.getClassName()) cJ.specularGlossinessTexture ? (eJ.push("#define SPECULARGLOSSINESSTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${cJ.specularGlossinessTexture.coordinatesIndex+1}`), JJ = !0, cJ.specularGlossinessTexture.gammaSpace && eJ.push("#define GAMMAREFLECTIVITYTEXTURE")) : cJ.specularColor && eJ.push("#define REFLECTIVITYCOLOR"), null != cJ.glossiness && eJ.push("#define GLOSSINESS");
            else if ("PBRMaterial" === cJ.getClassName()) cJ.metallicTexture && (eJ.push("#define ORMTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${cJ.metallicTexture.coordinatesIndex+1}`), eJ.push("#define METALLICWORKFLOW"), JJ = !0, ZJ = !0), null != cJ.metallic && (eJ.push("#define METALLIC"), eJ.push("#define METALLICWORKFLOW"), ZJ = !0), null != cJ.roughness && (eJ.push("#define ROUGHNESS"), eJ.push("#define METALLICWORKFLOW"), ZJ = !0), ZJ ? (cJ.albedoTexture && (eJ.push("#define ALBEDOTEXTURE"), eJ.push(`#define ALBEDO_UV${cJ.albedoTexture.coordinatesIndex+1}`), cJ.albedoTexture.gammaSpace && eJ.push("#define GAMMAALBEDO"), JJ = !0), cJ.albedoColor && eJ.push("#define ALBEDOCOLOR")) : (cJ.reflectivityTexture ? (eJ.push("#define SPECULARGLOSSINESSTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${cJ.reflectivityTexture.coordinatesIndex+1}`), cJ.reflectivityTexture.gammaSpace && eJ.push("#define GAMMAREFLECTIVITYTEXTURE"), JJ = !0) : cJ.reflectivityColor && eJ.push("#define REFLECTIVITYCOLOR"), null != cJ.microSurface && eJ.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === cJ.getClassName()) cJ.specularTexture && (eJ.push("#define REFLECTIVITYTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${cJ.specularTexture.coordinatesIndex+1}`), cJ.specularTexture.gammaSpace && eJ.push("#define GAMMAREFLECTIVITYTEXTURE"), JJ = !0), cJ.specularColor && eJ.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === cJ.getClassName()) {
              const ZJ = cJ;
              eJ.push("#define METALLIC"), eJ.push("#define ROUGHNESS"), ZJ._useRoughnessFromMetallicTextureGreen && ZJ.baseMetalnessTexture ? (eJ.push("#define ORMTEXTURE"), eJ.push(`#define REFLECTIVITY_UV${ZJ.baseMetalnessTexture.coordinatesIndex+1}`), JJ = !0) : ZJ.baseMetalnessTexture ? (eJ.push("#define METALLIC_TEXTURE"), eJ.push(`#define METALLIC_UV${ZJ.baseMetalnessTexture.coordinatesIndex+1}`), JJ = !0) : ZJ.specularRoughnessTexture && (eJ.push("#define ROUGHNESS_TEXTURE"), eJ.push(`#define ROUGHNESS_UV${ZJ.specularRoughnessTexture.coordinatesIndex+1}`), JJ = !0), ZJ.baseColorTexture && (eJ.push("#define ALBEDOTEXTURE"), eJ.push(`#define ALBEDO_UV${ZJ.baseColorTexture.coordinatesIndex+1}`), ZJ.baseColorTexture.gammaSpace && eJ.push("#define GAMMAALBEDO"), JJ = !0), ZJ.baseColor && eJ.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (eJ.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === cJ.getClassName())) {
            const ZJ = cJ;
            ZJ.subsurfaceWeight > 0 && ZJ.subsurfaceWeightTexture && (eJ.push("#define SUBSURFACE_WEIGHT"), eJ.push(`#define SUBSURFACEWEIGHT_UV${ZJ.subsurfaceWeightTexture.coordinatesIndex+1}`), JJ = !0), ZJ.transmissionWeight > 0 && ZJ.transmissionWeightTexture && (eJ.push("#define TRANSMISSION_WEIGHT"), eJ.push(`#define TRANSMISSIONWEIGHT_UV${ZJ.transmissionWeightTexture.coordinatesIndex+1}`), JJ = !0)
          }
          JJ && (eJ.push("#define NEED_UV"), nJ.isVerticesDataPresent(OJ.j.UVKind) && (sJ.push(OJ.j.UVKind), eJ.push("#define UV1"), WJ = !0), nJ.isVerticesDataPresent(OJ.j.UV2Kind) && (sJ.push(OJ.j.UV2Kind), eJ.push("#define UV2"), PJ = !0))
        }
        if (this._enableDepth && (eJ.push("#define DEPTH"), eJ.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (eJ.push("#define NORMAL"), eJ.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (eJ.push("#define POSITION"), eJ.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (eJ.push("#define VELOCITY"), eJ.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(nJ) && eJ.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (eJ.push("#define VELOCITY_LINEAR"), eJ.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(nJ) && eJ.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (eJ.push("#define REFLECTIVITY"), eJ.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (eJ.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), eJ.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          eJ.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), eJ.push("#define IRRADIANCE");
          const JJ = this._scene;
          if (JJ.environmentTexture) {
            const ZJ = {};
            let sJ = !1,
              nJ = 0;
            "OpenPBRMaterial" !== cJ.getClassName() && "StandardMaterial" !== cJ.getClassName() && "PBRMetallicRoughnessMaterial" !== cJ.getClassName() && "PBRSpecularGlossinessMaterial" !== cJ.getClassName() && "PBRMaterial" !== cJ.getClassName() || (sJ = !!cJ.realtimeFiltering, nJ = cJ.realtimeFilteringQuality || 0), (0, TJ.R)(JJ, JJ.environmentTexture, ZJ, sJ, nJ, !0);
            for (const JJ in ZJ) ZJ[JJ] && eJ.push("#define " + JJ);
            ZJ.USEIRRADIANCEMAP || eJ.push("#define SPHERICAL_HARMONICS");
            const WJ = JJ.postProcessRenderPipelineManager.supportedPipelines.find((JJ => "IBLShadowsRenderPipeline" === JJ.getClassName()));
            if (WJ) {
              const JJ = WJ;
              JJ._getAccumulatedTexture() && (eJ.push("#define IBL_SHADOW_TEXTURE"), JJ.coloredShadows && eJ.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (eJ.push("#define OBJECT_ID"), eJ.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (eJ.push("#define MESH_BLEND_TAG"), eJ.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && eJ.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && eJ.push("#define ENCODE_NORMAL"), nJ.useBones && nJ.computeBonesUsingShaders && nJ.skeleton ? (sJ.push(OJ.j.MatricesIndicesKind), sJ.push(OJ.j.MatricesWeightsKind), nJ.numBoneInfluencers > 4 && (sJ.push(OJ.j.MatricesIndicesExtraKind), sJ.push(OJ.j.MatricesWeightsExtraKind)), eJ.push("#define NUM_BONE_INFLUENCERS " + nJ.numBoneInfluencers), eJ.push("#define BONETEXTURE " + nJ.skeleton.isUsingTextureForMatrices), eJ.push("#define BonesPerMesh " + (nJ.skeleton.bones.length + 1))) : (eJ.push("#define NUM_BONE_INFLUENCERS 0"), eJ.push("#define BONETEXTURE false"), eJ.push("#define BonesPerMesh 0"));
        const xJ = nJ.morphTargetManager ? (0, TJ.K)(nJ.morphTargetManager, eJ, sJ, nJ, !0, !0, !1, WJ, PJ, !1) : 0;
        ZJ && (eJ.push("#define INSTANCES"), (0, TJ.jb)(sJ, this._enableVelocity || this._enableVelocityLinear), JJ.getRenderingMesh().hasThinInstances && eJ.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? eJ.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : eJ.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, iZ.o)(cJ, this._scene, eJ);
        const FJ = this._scene.TC(),
          iJ = JJ._getDrawWrapper(void 0, !0),
          hJ = iJ.defines,
          SJ = eJ.join("\n");
        return hJ !== SJ && iJ.setEffect(FJ.createEffect("geometry", {
          attributes: sJ,
          uniformsNames: OZ,
          samplers: uZ,
          defines: SJ,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: xJ
          },
          shaderLanguage: this.shaderLanguage
        }, FJ), SJ), iJ.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(JJ) {
        if (this._enableObjectId && 1 !== JJ) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== JJ) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = JJ
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.TC().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.hg.TC()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.hg.TC().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const JJ = [],
          ZJ = [];
        let cJ = 0;
        return this._enableDepth && (this._depthIndex = cJ, cJ++, JJ.push("gBuffer_Depth"), ZJ.push(this._textureTypesAndFormats[KZ.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = cJ, cJ++, JJ.push("gBuffer_Normal"), ZJ.push(this._textureTypesAndFormats[KZ.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = cJ, cJ++, JJ.push("gBuffer_Position"), ZJ.push(this._textureTypesAndFormats[KZ.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = cJ, cJ++, JJ.push("gBuffer_Velocity"), ZJ.push(this._textureTypesAndFormats[KZ.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = cJ, cJ++, JJ.push("gBuffer_VelocityLinear"), ZJ.push(this._textureTypesAndFormats[KZ.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = cJ, cJ++, JJ.push("gBuffer_Reflectivity"), ZJ.push(this._textureTypesAndFormats[KZ.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = cJ, cJ++, JJ.push("gBuffer_ScreenspaceDepth"), ZJ.push(this._textureTypesAndFormats[KZ.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = cJ, cJ++, JJ.push("gBuffer_Irradiance"), ZJ.push(this._textureTypesAndFormats[KZ.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = cJ, cJ++, JJ.push("gBuffer_ObjectId"), ZJ.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = cJ, cJ++, JJ.push("gBuffer_MeshBlendTag"), ZJ.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [cJ, JJ, ZJ]
      }
      _createRenderTargets() {
        const JJ = this._scene.TC(),
          [ZJ, cJ, eJ] = this._assignRenderTargetIndices(),
          sJ = Math.min(JJ.getCaps().maxDrawBuffers ?? 1, 8);
        if (JJ.getCaps().drawBuffersExtension && ZJ > sJ) throw new Error(`GeometryBufferRenderer: ${ZJ} color attachments were requested, but this engine supports at most ${sJ}`);
        let WJ = 0;
        JJ._caps.textureFloat && JJ._caps.textureFloatLinearFiltering ? WJ = 1 : JJ._caps.textureHalfFloat && JJ._caps.textureHalfFloatLinearFiltering && (WJ = 2);
        const PJ = this._getRenderTargetDimensions(),
          xJ = [],
          FJ = [],
          iJ = [];
        for (const nJ of eJ) nJ ? (xJ.push(nJ.textureType), FJ.push(nJ.textureFormat), iJ.push(nJ.samplingMode ?? 2)) : (xJ.push(WJ), FJ.push(5), iJ.push(2));
        if (this._normalsAreUnsigned = 11 === xJ[KZ.NORMAL_TEXTURE_TYPE] || 13 === xJ[KZ.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new GZ("gBuffer", PJ, ZJ, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: xJ,
            formats: FJ,
            samplingModes: iJ,
            depthTextureFormat: this._depthFormat
          }, cJ.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = zJ.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = zJ.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const hJ = [!0],
          SJ = [!1],
          RJ = [!0];
        for (let nJ = 1; nJ < ZJ; ++nJ) hJ.push(!0), RJ.push(!1), SJ.push(!0);
        const CJ = JJ.buildTextureLayout(hJ),
          tJ = JJ.buildTextureLayout(SJ),
          gJ = JJ.buildTextureLayout(RJ);
        this._multiRenderTarget.onClearObservable.add((JJ => {
          const ZJ = this.useSpecificClearForDepthTexture ? tJ : CJ;
          JJ.clearAttachments(this._clearColor, ZJ, !0, !0, !0), this.useSpecificClearForDepthTexture && JJ.clearAttachments(this._clearDepthColor, gJ, !0, !1, !1), JJ.bindAttachments(CJ)
        })), this._resizeObserver = JJ.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const pJ = JJ => {
          const ZJ = JJ.getRenderingMesh(),
            cJ = JJ.getEffectiveMesh(),
            eJ = this._scene,
            sJ = eJ.TC(),
            WJ = JJ.et();
          if (!WJ) return;
          if (cJ._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[cJ.uniqueId] && (this._previousTransformationMatrices[cJ.uniqueId] = {
              Uh: uJ.e.Identity(),
              viewProjection: eJ.getTransformMatrix()
            }, ZJ.skeleton)) {
            const JJ = ZJ.skeleton.getTransformMatrices(ZJ);
            this._previousBonesTransformationMatrices[ZJ.uniqueId] = this._copyBonesTransformationMatrices(JJ, new Float32Array(JJ.length))
          }
          const PJ = ZJ._getInstancesRenderList(JJ._id, !!JJ.getReplacementMesh());
          if (PJ.mustReturn) return;
          const xJ = sJ.getCaps().instancedArrays && (null !== PJ.visibleInstances[JJ._id] || ZJ.hasThinInstances),
            FJ = cJ.getWorldMatrix();
          if (this.isReady(JJ, xJ)) {
            const iJ = JJ._getDrawWrapper();
            if (!iJ) return;
            const hJ = iJ.effect;
            let SJ;
            sJ.enableEffect(iJ), xJ || ZJ._bind(JJ, hJ, WJ.fillMode), this._useUbo ? ((0, TJ.u)(hJ, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (hJ.setMatrix("viewProjection", eJ.getTransformMatrix()), hJ.setMatrix("view", eJ.getViewMatrix()), this._scene.bindEyePosition(hJ, "vEyePosition"));
            if (ZJ._instanceDataStorage.isFrozen || !WJ.backFaceCulling && null === WJ.sideOrientation) SJ = ZJ._effectiveSideOrientation;
            else {
              const JJ = cJ._getWorldMatrixDeterminant();
              SJ = WJ._getEffectiveOrientation(ZJ), JJ < 0 && (SJ = SJ === nJ.b.ClockWiseSideOrientation ? nJ.b.CounterClockWiseSideOrientation : nJ.b.ClockWiseSideOrientation)
            }
            if (WJ._preBind(iJ, SJ), WJ.needAlphaTestingForMesh(cJ)) {
              const JJ = WJ.getAlphaTestTexture();
              JJ && (hJ.setTexture("diffuseSampler", JJ), hJ.setMatrix("diffuseMatrix", JJ.getTextureMatrix()), hJ.setFloat("alphaCutOff", WJ.alphaCutOff ?? .4))
            }
            if ((WJ.bumpTexture || WJ.normalTexture || WJ.geometryNormalTexture) && eJ.TC().getCaps().standardDerivatives && XJ.e.BumpTextureEnabled) {
              const JJ = WJ.bumpTexture || WJ.normalTexture || WJ.geometryNormalTexture;
              hJ.setFloat3("vBumpInfos", JJ.coordinatesIndex, 1 / JJ.level, WJ.parallaxScaleBias), hJ.setMatrix("bumpMatrix", JJ.getTextureMatrix()), hJ.setTexture("bumpSampler", JJ), hJ.setFloat2("vTangentSpaceParams", WJ.invertNormalMapX ? -1 : 1, WJ.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === WJ.getClassName()) null !== WJ.metallicRoughnessTexture && (hJ.setTexture("reflectivitySampler", WJ.metallicRoughnessTexture), hJ.setMatrix("reflectivityMatrix", WJ.metallicRoughnessTexture.getTextureMatrix())), null !== WJ.metallic && hJ.setFloat("metallic", WJ.metallic), null !== WJ.roughness && hJ.setFloat("glossiness", 1 - WJ.roughness), null !== WJ.baseTexture && (hJ.setTexture("albedoSampler", WJ.baseTexture), hJ.setMatrix("albedoMatrix", WJ.baseTexture.getTextureMatrix())), null !== WJ.baseColor && hJ.setColor3("albedoColor", WJ.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === WJ.getClassName()) null !== WJ.specularGlossinessTexture ? (hJ.setTexture("reflectivitySampler", WJ.specularGlossinessTexture), hJ.setMatrix("reflectivityMatrix", WJ.specularGlossinessTexture.getTextureMatrix())) : null !== WJ.specularColor && hJ.setColor3("reflectivityColor", WJ.specularColor), null !== WJ.glossiness && hJ.setFloat("glossiness", WJ.glossiness);
            else if ("PBRMaterial" === WJ.getClassName()) null !== WJ.metallicTexture && (hJ.setTexture("reflectivitySampler", WJ.metallicTexture), hJ.setMatrix("reflectivityMatrix", WJ.metallicTexture.getTextureMatrix())), null !== WJ.metallic && hJ.setFloat("metallic", WJ.metallic), null !== WJ.roughness && hJ.setFloat("glossiness", 1 - WJ.roughness), null !== WJ.roughness || null !== WJ.metallic || null !== WJ.metallicTexture ? (null !== WJ.albedoTexture && (hJ.setTexture("albedoSampler", WJ.albedoTexture), hJ.setMatrix("albedoMatrix", WJ.albedoTexture.getTextureMatrix())), null !== WJ.albedoColor && hJ.setColor3("albedoColor", WJ.albedoColor)) : (null !== WJ.reflectivityTexture ? (hJ.setTexture("reflectivitySampler", WJ.reflectivityTexture), hJ.setMatrix("reflectivityMatrix", WJ.reflectivityTexture.getTextureMatrix())) : null !== WJ.reflectivityColor && hJ.setColor3("reflectivityColor", WJ.reflectivityColor), null !== WJ.microSurface && hJ.setFloat("glossiness", WJ.microSurface));
            else if ("StandardMaterial" === WJ.getClassName()) null !== WJ.specularTexture && (hJ.setTexture("reflectivitySampler", WJ.specularTexture), hJ.setMatrix("reflectivityMatrix", WJ.specularTexture.getTextureMatrix())), null !== WJ.specularColor && hJ.setColor3("reflectivityColor", WJ.specularColor);
            else if ("OpenPBRMaterial" === WJ.getClassName()) {
              const JJ = WJ;
              JJ._useRoughnessFromMetallicTextureGreen && JJ.baseMetalnessTexture ? (hJ.setTexture("reflectivitySampler", JJ.baseMetalnessTexture), hJ.setMatrix("reflectivityMatrix", JJ.baseMetalnessTexture.getTextureMatrix())) : JJ.baseMetalnessTexture ? (hJ.setTexture("metallicSampler", JJ.baseMetalnessTexture), hJ.setMatrix("metallicMatrix", JJ.baseMetalnessTexture.getTextureMatrix())) : JJ.specularRoughnessTexture && (hJ.setTexture("roughnessSampler", JJ.specularRoughnessTexture), hJ.setMatrix("roughnessMatrix", JJ.specularRoughnessTexture.getTextureMatrix())), hJ.setFloat("metallic", JJ.baseMetalness), hJ.setFloat("glossiness", 1 - JJ.specularRoughness), null !== JJ.baseColorTexture && (hJ.setTexture("albedoSampler", JJ.baseColorTexture), hJ.setMatrix("albedoMatrix", JJ.baseColorTexture.getTextureMatrix())), null !== JJ.baseColor && hJ.setColor3("albedoColor", JJ.baseColor)
            }
            if (this._enableIrradiance && eJ.environmentTexture) {
              const JJ = eJ.environmentTexture,
                ZJ = eJ.postProcessRenderPipelineManager.supportedPipelines.find((JJ => "IBLShadowsRenderPipeline" === JJ.getClassName()));
              if (ZJ) {
                const JJ = ZJ._getAccumulatedTexture();
                JJ && (hJ.setTexture("iblShadowSampler", JJ), hJ.setFloat2("shadowTextureSize", JJ.getSize().width, JJ.getSize().height))
              }
              if (hJ.setMatrix("reflectionMatrix", JJ.getReflectionTextureMatrix()), hJ.setFloat2("vReflectionInfos", JJ.level * eJ.iblIntensity, 0), hJ.setTexture("reflectionSampler", JJ), JJ.irradianceTexture && (hJ.setTexture("irradianceSampler", JJ.irradianceTexture), JJ.irradianceTexture._dominantDirection && hJ.setVector3("vReflectionDominantDirection", JJ.irradianceTexture._dominantDirection)), JJ.sphericalPolynomial) {
                const ZJ = JJ.sphericalPolynomial;
                if (ZJ.preScaledHarmonics) {
                  const JJ = ZJ.preScaledHarmonics;
                  hJ.setVector3("vSphericalL00", JJ.l00), hJ.setVector3("vSphericalL1_1", JJ.l1_1), hJ.setVector3("vSphericalL10", JJ.l10), hJ.setVector3("vSphericalL11", JJ.l11), hJ.setVector3("vSphericalL2_2", JJ.l2_2), hJ.setVector3("vSphericalL2_1", JJ.l2_1), hJ.setVector3("vSphericalL20", JJ.l20), hJ.setVector3("vSphericalL21", JJ.l21), hJ.setVector3("vSphericalL22", JJ.l22)
                } else hJ.setFloat3("vSphericalX", ZJ.x.x, ZJ.x.y, ZJ.x.z), hJ.setFloat3("vSphericalY", ZJ.y.x, ZJ.y.y, ZJ.y.z), hJ.setFloat3("vSphericalZ", ZJ.z.x, ZJ.z.y, ZJ.z.z), hJ.setFloat3("vSphericalXX_ZZ", ZJ.xx.x - ZJ.zz.x, ZJ.xx.y - ZJ.zz.y, ZJ.xx.z - ZJ.zz.z), hJ.setFloat3("vSphericalYY_ZZ", ZJ.yy.x - ZJ.zz.x, ZJ.yy.y - ZJ.zz.y, ZJ.yy.z - ZJ.zz.z), hJ.setFloat3("vSphericalZZ", ZJ.zz.x, ZJ.zz.y, ZJ.zz.z), hJ.setFloat3("vSphericalXY", ZJ.xy.x, ZJ.xy.y, ZJ.xy.z), hJ.setFloat3("vSphericalYZ", ZJ.yz.x, ZJ.yz.y, ZJ.yz.z), hJ.setFloat3("vSphericalZX", ZJ.zx.x, ZJ.zx.y, ZJ.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === WJ.getClassName()) {
                const JJ = WJ;
                hJ.setFloat("vSubsurfaceWeight", JJ.subsurfaceWeight), JJ.subsurfaceWeightTexture && (hJ.setTexture("subsurfaceWeightSampler", JJ.subsurfaceWeightTexture), hJ.setMatrix("subsurfaceWeightMatrix", JJ.subsurfaceWeightTexture.getTextureMatrix())), hJ.setFloat("vTransmissionWeight", JJ.transmissionWeight), JJ.transmissionWeightTexture && (hJ.setTexture("transmissionWeightSampler", JJ.transmissionWeightTexture), hJ.setMatrix("transmissionWeightMatrix", JJ.transmissionWeightTexture.getTextureMatrix())), hJ.setFloat("vTransmissionScatterAnisotropy", JJ.transmissionScatterAnisotropy), hJ.setFloat("vSubsurfaceScatterAnisotropy", JJ.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, iZ.g)(hJ, WJ, this._scene), ZJ.useBones && ZJ.computeBonesUsingShaders && ZJ.skeleton) {
              const JJ = ZJ.skeleton;
              if (JJ.isUsingTextureForMatrices && hJ.getUniformIndex("boneTextureInfo") > -1) {
                const cJ = JJ.getTransformMatrixTexture(ZJ);
                hJ.setTexture("boneSampler", cJ), hJ.setFloat2("boneTextureInfo", JJ._textureWidth, JJ._textureHeight)
              } else hJ.setMatrices("mBones", ZJ.skeleton.getTransformMatrices(ZJ));
              (this._enableVelocity || this._enableVelocityLinear) && hJ.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[ZJ.uniqueId])
            }
            if ((0, TJ.t)(ZJ, hJ), ZJ.morphTargetManager && ZJ.morphTargetManager.isUsingTextureForTargets && ZJ.morphTargetManager._bind(hJ), (this._enableVelocity || this._enableVelocityLinear) && (hJ.setMatrix("previousWorld", this._previousTransformationMatrices[cJ.uniqueId].Uh), hJ.setMatrix("previousViewProjection", this._previousTransformationMatrices[cJ.uniqueId].viewProjection)), this._enableObjectId) {
              let JJ = ZJ.uniqueId;
              if (this.objectIdProvider) JJ = (0, RZ.i)(ZJ, this.objectIdProvider);
              else if (JJ > 16777215) throw new Error(`Invalid geometry object ID ${JJ} for mesh "${ZJ.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              hJ.setFloat("objectId", JJ)
            }
            if (this._enableMeshBlendTag) {
              const JJ = this.meshBlendTagProvider ? (0, RZ.e)(ZJ, this.meshBlendTagProvider) : ZJ.meshBlendingTag;
              hJ.setInt("meshBlendTag", JJ)
            }
            xJ && ZJ.hasThinInstances && hJ.setMatrix("world", FJ), ZJ._processRendering(cJ, JJ, hJ, WJ.fillMode, PJ, xJ, ((JJ, ZJ) => {
              JJ || hJ.setMatrix("world", ZJ)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[cJ.uniqueId].Uh = FJ.clone(), this._previousTransformationMatrices[cJ.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), ZJ.skeleton && this._copyBonesTransformationMatrices(ZJ.skeleton.getTransformMatrices(ZJ), this._previousBonesTransformationMatrices[cJ.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (ZJ, cJ, eJ) => {
          if ((eJ || 0 === cJ) && ZJ.TE)
            for (let sJ = 0; sJ < ZJ.TE.length; ++sJ) {
              const cJ = ZJ.TE[sJ],
                eJ = cJ.et(),
                nJ = cJ.getRenderingMesh();
              if (!eJ) continue;
              const WJ = nJ._getInstancesRenderList(cJ._id, !!cJ.getReplacementMesh()),
                PJ = JJ.getCaps().instancedArrays && (null !== WJ.visibleInstances[cJ._id] || nJ.hasThinInstances);
              if (!this.isReady(cJ, PJ)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (ZJ, cJ, eJ, sJ) => {
          let nJ;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.TC().bindAttachments(this._attachmentsFromPrePass)
          }
          if (sJ.length) {
            for (JJ.setColorWrite(!1), nJ = 0; nJ < sJ.length; nJ++) pJ(sJ.data[nJ]);
            JJ.setColorWrite(!0)
          }
          for (nJ = 0; nJ < ZJ.length; nJ++) pJ(ZJ.data[nJ]);
          for (JJ.setDepthWrite(!1), nJ = 0; nJ < cJ.length; nJ++) pJ(cJ.data[nJ]);
          if (this.renderTransparentMeshes)
            for (nJ = 0; nJ < eJ.length; nJ++) pJ(eJ.data[nJ]);
          JJ.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const JJ = this._scene.TC();
        return {
          width: Math.max(1, Math.floor(JJ.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(JJ.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(JJ, ZJ) {
        for (let cJ = 0; cJ < JJ.length; cJ++) ZJ[cJ] = JJ[cJ];
        return ZJ
      }
    }
    KZ.ForceGLSL = !1, KZ.DEPTH_TEXTURE_TYPE = 0, KZ.NORMAL_TEXTURE_TYPE = 1, KZ.POSITION_TEXTURE_TYPE = 2, KZ.VELOCITY_TEXTURE_TYPE = 3, KZ.REFLECTIVITY_TEXTURE_TYPE = 4, KZ.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, KZ.VELOCITY_LINEAR_TEXTURE_TYPE = 6, KZ.IRRADIANCE_TEXTURE_TYPE = 7, KZ.OBJECT_ID_TEXTURE_TYPE = 8, KZ.MESH_BLEND_TAG_TEXTURE_TYPE = 9, KZ._SceneComponentInitialization = JJ => {
      throw (0, pZ.h)("GeometryBufferRendererSceneComponent")
    };
    var lZ = cJ(38627);
    const NZ = {
      effect: null,
      subMesh: null
    };

    function yZ(JJ) {
      if ("number" === typeof JJ) return 1;
      if (JJ instanceof uJ.n) return 2;
      if (JJ instanceof uJ.o || JJ instanceof BJ.b) return 3;
      if (JJ instanceof uJ.r || JJ instanceof BJ.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class DZ {
      populateVectorFromLinkedProperties(JJ) {
        const ZJ = yZ(JJ);
        for (const cJ in this.linkedProperties) {
          const JJ = this.linkedProperties[cJ],
            eJ = JJ.numComponents;
          if (ZJ < eJ || JJ.targetUniformComponentOffset > ZJ - eJ) return void(1 == eJ ? aJ.b.Error(`Float property ${JJ.name} has an offset that is too large.`) : aJ.b.Error(`Vector${eJ} property ${JJ.name} won't fit in Vector${ZJ} or has an offset that is too large.`));
          "number" === typeof JJ.value ? DZ._tmpArray[JJ.targetUniformComponentOffset] = JJ.value : JJ.value.toArray(DZ._tmpArray, JJ.targetUniformComponentOffset)
        }
        JJ.jh(DZ._tmpArray)
      }
      constructor(JJ, ZJ) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = JJ, this.numComponents = ZJ
      }
    }
    DZ._tmpArray = [0, 0, 0, 0];
    class BZ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = JJ, this.targetUniformName = cJ, this.defaultValue = ZJ, this.value = ZJ, this.targetUniformComponentNum = eJ, this.targetUniformComponentOffset = sJ, this.requiredDefine = nJ
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : yZ(this.defaultValue)
      }
    }
    class rZ {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(JJ, ZJ, cJ) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = JJ, this.samplerPrefix = ZJ, this.textureDefine = cJ
      }
    }
    class mZ extends((0, tZ.e)((0, CZ.c)(KJ.c))) {}
    class fZ extends(function(JJ) {
      return class extends JJ {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(mZ)) {}
    class XZ extends((0, rJ.h)(fZ)) {
      constructor(JJ) {
        super(JJ), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class UZ extends((0, gZ.d)(fJ.c)) {}
    let TZ = (() => {
        var JJ, ZJ, eJ, sJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, QJ, VJ, GJ, kJ, YJ, KJ, lJ, NJ, yJ, rJ, fJ, oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, CZ, tZ, gZ, pZ, qZ, jZ, IZ, wZ, LZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, lZ, yZ, mZ, fZ, TZ, oZ, Jc, Zc, cc, ec, sc, nc, Wc, Pc, xc, Fc, ic, hc, Sc, Rc, Cc, tc, gc, pc, qc, jc, Ic, wc, Lc, Ac, bc, Ec, Hc, ac, vc;
        let zc, Qc, Vc, Gc, kc, dc, Mc, Yc, uc, Oc, Kc, lc, Nc, yc, Dc, Bc, rc, mc, fc, Xc, Uc, Tc, oc, Je, Ze, ce, ee, se, ne, We, Pe, xe, Fe, ie, he, Se, Re, Ce, te, ge, pe, qe, je, Ie, we, Le, Ae, be, Ee, He, ae, ve, ze, Qe, Ve, Ge, ke, de, Me, Ye, ue, Oe, Ke, le, Ne, ye, De, Be, re, me, fe, Xe, Ue, Te, oe, Zs, cs, es, ss, ns, Ws, Ps, xs, Fs, is, hs, Ss, Rs, Cs, ts, gs, ps, qs, Is, ws, Ls, As, bs, Es, Hs, as, vs, zs, Qs, Vs, Gs = UZ,
          ks = [],
          ds = [],
          Ms = [],
          Ys = [],
          us = [],
          Os = [],
          Ks = [],
          ls = [],
          Ns = [],
          ys = [],
          Ds = [],
          Bs = [],
          rs = [],
          ms = [],
          fs = [],
          Xs = [],
          Us = [],
          Ts = [],
          os = [],
          Jn = [],
          Zn = [],
          cn = [],
          en = [],
          sn = [],
          nn = [],
          Wn = [],
          Pn = [],
          xn = [],
          Fn = [],
          hn = [],
          Sn = [],
          Rn = [],
          Cn = [],
          tn = [],
          gn = [],
          pn = [],
          qn = [],
          jn = [],
          In = [],
          wn = [],
          Ln = [],
          An = [],
          bn = [],
          En = [],
          Hn = [],
          an = [],
          vn = [],
          zn = [],
          Qn = [],
          Vn = [],
          Gn = [],
          kn = [],
          dn = [],
          Mn = [],
          Yn = [],
          un = [],
          On = [],
          Kn = [],
          Nn = [],
          yn = [],
          Dn = [],
          Bn = [],
          rn = [],
          mn = [],
          fn = [],
          Xn = [],
          Un = [],
          Tn = [],
          JW = [],
          ZW = [],
          cW = [],
          eW = [],
          sW = [],
          nW = [],
          WW = [],
          PW = [],
          xW = [],
          FW = [],
          iW = [],
          hW = [],
          SW = [],
          RW = [],
          CW = [],
          tW = [],
          gW = [],
          pW = [],
          qW = [],
          jW = [],
          IW = [],
          wW = [],
          LW = [],
          AW = [],
          bW = [],
          EW = [],
          HW = [],
          aW = [],
          vW = [],
          zW = [],
          QW = [],
          VW = [],
          GW = [],
          kW = [],
          dW = [],
          MW = [],
          YW = [],
          uW = [],
          OW = [],
          KW = [],
          lW = [],
          NW = [],
          yW = [],
          DW = [],
          BW = [],
          rW = [],
          mW = [],
          fW = [],
          XW = [],
          UW = [],
          TW = [],
          oW = [],
          JP = [],
          ZP = [],
          cP = [],
          eP = [],
          sP = [],
          nP = [],
          WP = [],
          PP = [],
          xP = [],
          FP = [],
          iP = [],
          hP = [],
          SP = [],
          RP = [],
          CP = [],
          tP = [],
          gP = [],
          pP = [],
          qP = [],
          jP = [],
          IP = [],
          wP = [],
          LP = [],
          AP = [],
          bP = [],
          EP = [],
          HP = [],
          aP = [],
          vP = [],
          zP = [],
          QP = [],
          VP = [],
          GP = [],
          kP = [],
          dP = [],
          MP = [],
          YP = [],
          uP = [],
          OP = [],
          KP = [],
          lP = [],
          NP = [],
          yP = [],
          DP = [],
          BP = [],
          rP = [],
          mP = [],
          fP = [],
          XP = [],
          UP = [],
          TP = [],
          oP = [],
          Jx = [],
          Zx = [],
          cx = [],
          ex = [],
          sx = [],
          nx = [],
          Wx = [],
          Px = [],
          xx = [],
          Fx = [],
          ix = [],
          hx = [],
          Sx = [],
          Rx = [],
          Cx = [],
          tx = [],
          gx = [],
          px = [],
          qx = [],
          jx = [],
          Ix = [],
          wx = [],
          Lx = [],
          Ax = [],
          bx = [],
          Ex = [],
          Hx = [],
          ax = [],
          vx = [],
          zx = [],
          Qx = [],
          Vx = [],
          Gx = [];
        return JJ = class extends Gs {
          get baseWeight() {
            return (0, EJ.c)(this, ZJ, "f")
          }
          set baseWeight(JJ) {
            (0, EJ.e)(this, ZJ, JJ, "f")
          }
          get baseWeightTexture() {
            return (0, EJ.c)(this, eJ, "f")
          }
          set baseWeightTexture(JJ) {
            (0, EJ.e)(this, eJ, JJ, "f")
          }
          get baseColor() {
            return (0, EJ.c)(this, sJ, "f")
          }
          set baseColor(JJ) {
            (0, EJ.e)(this, sJ, JJ, "f")
          }
          get baseColorTexture() {
            return (0, EJ.c)(this, WJ, "f")
          }
          set baseColorTexture(JJ) {
            (0, EJ.e)(this, WJ, JJ, "f")
          }
          get baseDiffuseRoughness() {
            return (0, EJ.c)(this, PJ, "f")
          }
          set baseDiffuseRoughness(JJ) {
            (0, EJ.e)(this, PJ, JJ, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, EJ.c)(this, xJ, "f")
          }
          set baseDiffuseRoughnessTexture(JJ) {
            (0, EJ.e)(this, xJ, JJ, "f")
          }
          get baseMetalness() {
            return (0, EJ.c)(this, FJ, "f")
          }
          set baseMetalness(JJ) {
            (0, EJ.e)(this, FJ, JJ, "f")
          }
          get baseMetalnessTexture() {
            return (0, EJ.c)(this, iJ, "f")
          }
          set baseMetalnessTexture(JJ) {
            (0, EJ.e)(this, iJ, JJ, "f")
          }
          get specularWeight() {
            return (0, EJ.c)(this, hJ, "f")
          }
          set specularWeight(JJ) {
            (0, EJ.e)(this, hJ, JJ, "f")
          }
          get specularWeightTexture() {
            return (0, EJ.c)(this, SJ, "f")
          }
          set specularWeightTexture(JJ) {
            (0, EJ.e)(this, SJ, JJ, "f")
          }
          get specularColor() {
            return (0, EJ.c)(this, RJ, "f")
          }
          set specularColor(JJ) {
            (0, EJ.e)(this, RJ, JJ, "f")
          }
          get specularColorTexture() {
            return (0, EJ.c)(this, CJ, "f")
          }
          set specularColorTexture(JJ) {
            (0, EJ.e)(this, CJ, JJ, "f")
          }
          get specularRoughness() {
            return (0, EJ.c)(this, tJ, "f")
          }
          set specularRoughness(JJ) {
            (0, EJ.e)(this, tJ, JJ, "f")
          }
          get specularRoughnessTexture() {
            return (0, EJ.c)(this, gJ, "f")
          }
          set specularRoughnessTexture(JJ) {
            (0, EJ.e)(this, gJ, JJ, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, EJ.c)(this, pJ, "f")
          }
          set specularRoughnessAnisotropy(JJ) {
            (0, EJ.e)(this, pJ, JJ, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, EJ.c)(this, qJ, "f")
          }
          set specularRoughnessAnisotropyTexture(JJ) {
            (0, EJ.e)(this, qJ, JJ, "f")
          }
          get specularIor() {
            return (0, EJ.c)(this, jJ, "f")
          }
          set specularIor(JJ) {
            (0, EJ.e)(this, jJ, JJ, "f")
          }
          get transmissionWeight() {
            return (0, EJ.c)(this, IJ, "f")
          }
          set transmissionWeight(JJ) {
            (0, EJ.e)(this, IJ, JJ, "f")
          }
          get transmissionWeightTexture() {
            return (0, EJ.c)(this, wJ, "f")
          }
          set transmissionWeightTexture(JJ) {
            (0, EJ.e)(this, wJ, JJ, "f")
          }
          get transmissionColor() {
            return (0, EJ.c)(this, LJ, "f")
          }
          set transmissionColor(JJ) {
            (0, EJ.e)(this, LJ, JJ, "f")
          }
          get transmissionColorTexture() {
            return (0, EJ.c)(this, AJ, "f")
          }
          set transmissionColorTexture(JJ) {
            (0, EJ.e)(this, AJ, JJ, "f")
          }
          get transmissionDepth() {
            return (0, EJ.c)(this, bJ, "f")
          }
          set transmissionDepth(JJ) {
            (0, EJ.e)(this, bJ, JJ, "f")
          }
          get transmissionDepthTexture() {
            return (0, EJ.c)(this, QJ, "f")
          }
          set transmissionDepthTexture(JJ) {
            (0, EJ.e)(this, QJ, JJ, "f")
          }
          get transmissionScatter() {
            return (0, EJ.c)(this, VJ, "f")
          }
          set transmissionScatter(JJ) {
            (0, EJ.e)(this, VJ, JJ, "f")
          }
          get transmissionScatterTexture() {
            return (0, EJ.c)(this, GJ, "f")
          }
          set transmissionScatterTexture(JJ) {
            (0, EJ.e)(this, GJ, JJ, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, EJ.c)(this, kJ, "f")
          }
          set transmissionScatterAnisotropy(JJ) {
            (0, EJ.e)(this, kJ, JJ, "f")
          }
          get transmissionDispersionScale() {
            return (0, EJ.c)(this, YJ, "f")
          }
          set transmissionDispersionScale(JJ) {
            (0, EJ.e)(this, YJ, JJ, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, EJ.c)(this, KJ, "f")
          }
          set transmissionDispersionScaleTexture(JJ) {
            (0, EJ.e)(this, KJ, JJ, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, EJ.c)(this, lJ, "f")
          }
          set transmissionDispersionAbbeNumber(JJ) {
            (0, EJ.e)(this, lJ, JJ, "f")
          }
          get subsurfaceWeight() {
            return (0, EJ.c)(this, NJ, "f")
          }
          set subsurfaceWeight(JJ) {
            (0, EJ.e)(this, NJ, JJ, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, EJ.c)(this, yJ, "f")
          }
          set subsurfaceWeightTexture(JJ) {
            (0, EJ.e)(this, yJ, JJ, "f")
          }
          get subsurfaceColor() {
            return (0, EJ.c)(this, rJ, "f")
          }
          set subsurfaceColor(JJ) {
            (0, EJ.e)(this, rJ, JJ, "f")
          }
          get subsurfaceColorTexture() {
            return (0, EJ.c)(this, fJ, "f")
          }
          set subsurfaceColorTexture(JJ) {
            (0, EJ.e)(this, fJ, JJ, "f")
          }
          get subsurfaceRadius() {
            return (0, EJ.c)(this, oJ, "f")
          }
          set subsurfaceRadius(JJ) {
            (0, EJ.e)(this, oJ, JJ, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, EJ.c)(this, JZ, "f")
          }
          set subsurfaceRadiusScale(JJ) {
            (0, EJ.e)(this, JZ, JJ, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, EJ.c)(this, ZZ, "f")
          }
          set subsurfaceRadiusScaleTexture(JJ) {
            (0, EJ.e)(this, ZZ, JJ, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, EJ.c)(this, cZ, "f")
          }
          set subsurfaceScatterAnisotropy(JJ) {
            (0, EJ.e)(this, cZ, JJ, "f")
          }
          get coatWeight() {
            return (0, EJ.c)(this, eZ, "f")
          }
          set coatWeight(JJ) {
            (0, EJ.e)(this, eZ, JJ, "f")
          }
          get coatWeightTexture() {
            return (0, EJ.c)(this, sZ, "f")
          }
          set coatWeightTexture(JJ) {
            (0, EJ.e)(this, sZ, JJ, "f")
          }
          get coatColor() {
            return (0, EJ.c)(this, nZ, "f")
          }
          set coatColor(JJ) {
            (0, EJ.e)(this, nZ, JJ, "f")
          }
          get coatColorTexture() {
            return (0, EJ.c)(this, WZ, "f")
          }
          set coatColorTexture(JJ) {
            (0, EJ.e)(this, WZ, JJ, "f")
          }
          get coatRoughness() {
            return (0, EJ.c)(this, PZ, "f")
          }
          set coatRoughness(JJ) {
            (0, EJ.e)(this, PZ, JJ, "f")
          }
          get coatRoughnessTexture() {
            return (0, EJ.c)(this, xZ, "f")
          }
          set coatRoughnessTexture(JJ) {
            (0, EJ.e)(this, xZ, JJ, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, EJ.c)(this, FZ, "f")
          }
          set coatRoughnessAnisotropy(JJ) {
            (0, EJ.e)(this, FZ, JJ, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, EJ.c)(this, CZ, "f")
          }
          set coatRoughnessAnisotropyTexture(JJ) {
            (0, EJ.e)(this, CZ, JJ, "f")
          }
          get coatIor() {
            return (0, EJ.c)(this, tZ, "f")
          }
          set coatIor(JJ) {
            (0, EJ.e)(this, tZ, JJ, "f")
          }
          get coatDarkening() {
            return (0, EJ.c)(this, gZ, "f")
          }
          set coatDarkening(JJ) {
            (0, EJ.e)(this, gZ, JJ, "f")
          }
          get coatDarkeningTexture() {
            return (0, EJ.c)(this, pZ, "f")
          }
          set coatDarkeningTexture(JJ) {
            (0, EJ.e)(this, pZ, JJ, "f")
          }
          get fuzzWeight() {
            return (0, EJ.c)(this, qZ, "f")
          }
          set fuzzWeight(JJ) {
            (0, EJ.e)(this, qZ, JJ, "f")
          }
          get fuzzWeightTexture() {
            return (0, EJ.c)(this, jZ, "f")
          }
          set fuzzWeightTexture(JJ) {
            (0, EJ.e)(this, jZ, JJ, "f")
          }
          get fuzzColor() {
            return (0, EJ.c)(this, IZ, "f")
          }
          set fuzzColor(JJ) {
            (0, EJ.e)(this, IZ, JJ, "f")
          }
          get fuzzColorTexture() {
            return (0, EJ.c)(this, wZ, "f")
          }
          set fuzzColorTexture(JJ) {
            (0, EJ.e)(this, wZ, JJ, "f")
          }
          get fuzzRoughness() {
            return (0, EJ.c)(this, LZ, "f")
          }
          set fuzzRoughness(JJ) {
            (0, EJ.e)(this, LZ, JJ, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, EJ.c)(this, EZ, "f")
          }
          set fuzzRoughnessTexture(JJ) {
            (0, EJ.e)(this, EZ, JJ, "f")
          }
          get geometryThinWalled() {
            return (0, EJ.c)(this, HZ, "f")
          }
          set geometryThinWalled(JJ) {
            (0, EJ.e)(this, HZ, JJ, "f")
          }
          get geometryNormalTexture() {
            return (0, EJ.c)(this, aZ, "f")
          }
          set geometryNormalTexture(JJ) {
            (0, EJ.e)(this, aZ, JJ, "f")
          }
          get geometryTangent() {
            return (0, EJ.c)(this, vZ, "f")
          }
          set geometryTangent(JJ) {
            (0, EJ.e)(this, vZ, JJ, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(JJ) {
            this.geometryTangent = new uJ.n(Math.cos(JJ), Math.sin(JJ))
          }
          get geometryTangentTexture() {
            return (0, EJ.c)(this, zZ, "f")
          }
          set geometryTangentTexture(JJ) {
            (0, EJ.e)(this, zZ, JJ, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, EJ.c)(this, QZ, "f")
          }
          set geometryCoatNormalTexture(JJ) {
            (0, EJ.e)(this, QZ, JJ, "f")
          }
          get geometryCoatTangent() {
            return (0, EJ.c)(this, VZ, "f")
          }
          set geometryCoatTangent(JJ) {
            (0, EJ.e)(this, VZ, JJ, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(JJ) {
            this.geometryCoatTangent = new uJ.n(Math.cos(JJ), Math.sin(JJ))
          }
          get geometryCoatTangentTexture() {
            return (0, EJ.c)(this, GZ, "f")
          }
          set geometryCoatTangentTexture(JJ) {
            (0, EJ.e)(this, GZ, JJ, "f")
          }
          get geometryOpacity() {
            return (0, EJ.c)(this, kZ, "f")
          }
          set geometryOpacity(JJ) {
            (0, EJ.e)(this, kZ, JJ, "f")
          }
          get geometryOpacityTexture() {
            return (0, EJ.c)(this, dZ, "f")
          }
          set geometryOpacityTexture(JJ) {
            (0, EJ.e)(this, dZ, JJ, "f")
          }
          get geometryThickness() {
            return (0, EJ.c)(this, MZ, "f")
          }
          set geometryThickness(JJ) {
            (0, EJ.e)(this, MZ, JJ, "f")
          }
          get geometryThicknessTexture() {
            return (0, EJ.c)(this, YZ, "f")
          }
          set geometryThicknessTexture(JJ) {
            (0, EJ.e)(this, YZ, JJ, "f")
          }
          get emissionLuminance() {
            return (0, EJ.c)(this, uZ, "f")
          }
          set emissionLuminance(JJ) {
            (0, EJ.e)(this, uZ, JJ, "f")
          }
          get emissionColor() {
            return (0, EJ.c)(this, OZ, "f")
          }
          set emissionColor(JJ) {
            (0, EJ.e)(this, OZ, JJ, "f")
          }
          get emissionColorTexture() {
            return (0, EJ.c)(this, lZ, "f")
          }
          set emissionColorTexture(JJ) {
            (0, EJ.e)(this, lZ, JJ, "f")
          }
          get thinFilmWeight() {
            return (0, EJ.c)(this, yZ, "f")
          }
          set thinFilmWeight(JJ) {
            (0, EJ.e)(this, yZ, JJ, "f")
          }
          get thinFilmWeightTexture() {
            return (0, EJ.c)(this, mZ, "f")
          }
          set thinFilmWeightTexture(JJ) {
            (0, EJ.e)(this, mZ, JJ, "f")
          }
          get thinFilmThickness() {
            return (0, EJ.c)(this, fZ, "f")
          }
          set thinFilmThickness(JJ) {
            (0, EJ.e)(this, fZ, JJ, "f")
          }
          get thinFilmThicknessMin() {
            return (0, EJ.c)(this, TZ, "f")
          }
          set thinFilmThicknessMin(JJ) {
            (0, EJ.e)(this, TZ, JJ, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, EJ.c)(this, oZ, "f")
          }
          set thinFilmThicknessTexture(JJ) {
            (0, EJ.e)(this, oZ, JJ, "f")
          }
          get thinFilmIor() {
            return (0, EJ.c)(this, Jc, "f")
          }
          set thinFilmIor(JJ) {
            (0, EJ.e)(this, Jc, JJ, "f")
          }
          get ambientOcclusionTexture() {
            return (0, EJ.c)(this, Zc, "f")
          }
          set ambientOcclusionTexture(JJ) {
            (0, EJ.e)(this, Zc, JJ, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(JJ) {
            this._sssQuality !== JJ && (this._sssQuality = JJ, this.jcJ(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(JJ) {
            this._sssIrradianceTexture !== JJ && (this._sssIrradianceTexture = JJ, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(JJ) {
            this._sssDepthTexture !== JJ && (this._sssDepthTexture = JJ, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, EJ.c)(this, cc, "f")
          }
          set directIntensity(JJ) {
            (0, EJ.e)(this, cc, JJ, "f")
          }
          get environmentIntensity() {
            return (0, EJ.c)(this, ec, "f")
          }
          set environmentIntensity(JJ) {
            (0, EJ.e)(this, ec, JJ, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, EJ.c)(this, sc, "f")
          }
          set useSpecularWeightFromTextureAlpha(JJ) {
            (0, EJ.e)(this, sc, JJ, "f")
          }
          get forceAlphaTest() {
            return (0, EJ.c)(this, nc, "f")
          }
          set forceAlphaTest(JJ) {
            (0, EJ.e)(this, nc, JJ, "f")
          }
          get alphaCutOff() {
            return (0, EJ.c)(this, Wc, "f")
          }
          set alphaCutOff(JJ) {
            (0, EJ.e)(this, Wc, JJ, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, EJ.c)(this, Pc, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(JJ) {
            (0, EJ.e)(this, Pc, JJ, "f")
          }
          get useAmbientInGrayScale() {
            return (0, EJ.c)(this, xc, "f")
          }
          set useAmbientInGrayScale(JJ) {
            (0, EJ.e)(this, xc, JJ, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(BJ.b.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === nJ.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(JJ) {
            JJ !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = JJ ? nJ.b.LIGHTFALLOFF_PHYSICAL : nJ.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === nJ.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(JJ) {
            JJ !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = JJ ? nJ.b.LIGHTFALLOFF_GLTF : nJ.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, EJ.c)(this, Fc, "f")
          }
          set useObjectSpaceNormalMap(JJ) {
            (0, EJ.e)(this, Fc, JJ, "f")
          }
          get useParallax() {
            return (0, EJ.c)(this, ic, "f")
          }
          set useParallax(JJ) {
            (0, EJ.e)(this, ic, JJ, "f")
          }
          get useParallaxOcclusion() {
            return (0, EJ.c)(this, hc, "f")
          }
          set useParallaxOcclusion(JJ) {
            (0, EJ.e)(this, hc, JJ, "f")
          }
          get parallaxScaleBias() {
            return (0, EJ.c)(this, Sc, "f")
          }
          set parallaxScaleBias(JJ) {
            (0, EJ.e)(this, Sc, JJ, "f")
          }
          get disableLighting() {
            return (0, EJ.c)(this, Rc, "f")
          }
          set disableLighting(JJ) {
            (0, EJ.e)(this, Rc, JJ, "f")
          }
          get forceIrradianceInFragment() {
            return (0, EJ.c)(this, Cc, "f")
          }
          set forceIrradianceInFragment(JJ) {
            (0, EJ.e)(this, Cc, JJ, "f")
          }
          get maxSimultaneousLights() {
            return (0, EJ.c)(this, tc, "f")
          }
          set maxSimultaneousLights(JJ) {
            (0, EJ.e)(this, tc, JJ, "f")
          }
          get invertNormalMapX() {
            return (0, EJ.c)(this, gc, "f")
          }
          set invertNormalMapX(JJ) {
            (0, EJ.e)(this, gc, JJ, "f")
          }
          get invertNormalMapY() {
            return (0, EJ.c)(this, pc, "f")
          }
          set invertNormalMapY(JJ) {
            (0, EJ.e)(this, pc, JJ, "f")
          }
          get twoSidedLighting() {
            return (0, EJ.c)(this, qc, "f")
          }
          set twoSidedLighting(JJ) {
            (0, EJ.e)(this, qc, JJ, "f")
          }
          get useAlphaFresnel() {
            return (0, EJ.c)(this, jc, "f")
          }
          set useAlphaFresnel(JJ) {
            (0, EJ.e)(this, jc, JJ, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, EJ.c)(this, Ic, "f")
          }
          set useLinearAlphaFresnel(JJ) {
            (0, EJ.e)(this, Ic, JJ, "f")
          }
          get environmentBRDFTexture() {
            return (0, EJ.c)(this, wc, "f")
          }
          set environmentBRDFTexture(JJ) {
            (0, EJ.e)(this, wc, JJ, "f")
          }
          get forceNormalForward() {
            return (0, EJ.c)(this, Lc, "f")
          }
          set forceNormalForward(JJ) {
            (0, EJ.e)(this, Lc, JJ, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, EJ.c)(this, Ac, "f")
          }
          set enableSpecularAntiAliasing(JJ) {
            (0, EJ.e)(this, Ac, JJ, "f")
          }
          get useHorizonOcclusion() {
            return (0, EJ.c)(this, bc, "f")
          }
          set useHorizonOcclusion(JJ) {
            (0, EJ.e)(this, bc, JJ, "f")
          }
          get useRadianceOcclusion() {
            return (0, EJ.c)(this, Ec, "f")
          }
          set useRadianceOcclusion(JJ) {
            (0, EJ.e)(this, Ec, JJ, "f")
          }
          get unlit() {
            return (0, EJ.c)(this, Hc, "f")
          }
          set unlit(JJ) {
            (0, EJ.e)(this, Hc, JJ, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, EJ.c)(this, ac, "f")
          }
          set applyDecalMapAfterDetailMap(JJ) {
            (0, EJ.e)(this, ac, JJ, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(JJ) {
            this._backgroundRefractionTexture = JJ, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(JJ) {
            this._refractionHighQualityBlur !== JJ && (this._refractionHighQualityBlur = JJ, this.jcJ(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(JJ) {
            this._realTimeFiltering = JJ, this.jcJ(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(JJ) {
            this._realTimeFilteringQuality = JJ, this.jcJ(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(JJ) {
            this._fuzzSampleNumber = JJ, this.jcJ(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, EJ.c)(this, vc, "f")
          }
          set debugMode(JJ) {
            (0, EJ.e)(this, vc, JJ, "f")
          }
          constructor(cJ, HJ) {
            super(cJ, HJ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || JJ.ForceGLSL), ZJ.set(this, ((0, EJ.i)(this, ks), (0, EJ.i)(this, ds, void 0))), this._baseWeight = ((0, EJ.i)(this, Ms), new BZ("base_weight", 1, "vBaseWeight", 1)), eJ.set(this, (0, EJ.i)(this, Ys, void 0)), this._baseWeightTexture = ((0, EJ.i)(this, us), new rZ("base_weight", "baseWeight", "BASE_WEIGHT")), sJ.set(this, (0, EJ.i)(this, Os, void 0)), this._baseColor = ((0, EJ.i)(this, Ks), new BZ("base_color", BJ.b.White(), "vBaseColor", 4)), WJ.set(this, (0, EJ.i)(this, ls, void 0)), this._baseColorTexture = ((0, EJ.i)(this, Ns), new rZ("base_color", "baseColor", "BASE_COLOR")), PJ.set(this, (0, EJ.i)(this, ys, void 0)), this._baseDiffuseRoughness = ((0, EJ.i)(this, Ds), new BZ("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), xJ.set(this, (0, EJ.i)(this, Bs, void 0)), this._baseDiffuseRoughnessTexture = ((0, EJ.i)(this, rs), new rZ("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), FJ.set(this, (0, EJ.i)(this, ms, void 0)), this._baseMetalness = ((0, EJ.i)(this, fs), new BZ("base_metalness", 0, "vReflectanceInfo", 4, 0)), iJ.set(this, (0, EJ.i)(this, Xs, void 0)), this._baseMetalnessTexture = ((0, EJ.i)(this, Us), new rZ("base_metalness", "baseMetalness", "BASE_METALNESS")), hJ.set(this, (0, EJ.i)(this, Ts, void 0)), this._specularWeight = ((0, EJ.i)(this, os), new BZ("specular_weight", 1, "vReflectanceInfo", 4, 3)), SJ.set(this, (0, EJ.i)(this, Jn, void 0)), this._specularWeightTexture = ((0, EJ.i)(this, Zn), new rZ("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), RJ.set(this, (0, EJ.i)(this, cn, void 0)), this._specularColor = ((0, EJ.i)(this, en), new BZ("specular_color", BJ.b.White(), "vSpecularColor", 4)), CJ.set(this, (0, EJ.i)(this, sn, void 0)), this._specularColorTexture = ((0, EJ.i)(this, nn), new rZ("specular_color", "specularColor", "SPECULAR_COLOR")), tJ.set(this, (0, EJ.i)(this, Wn, void 0)), this._specularRoughness = ((0, EJ.i)(this, Pn), new BZ("specular_roughness", .3, "vReflectanceInfo", 4, 1)), gJ.set(this, (0, EJ.i)(this, xn, void 0)), this._specularRoughnessTexture = ((0, EJ.i)(this, Fn), new rZ("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), pJ.set(this, (0, EJ.i)(this, hn, void 0)), this._specularRoughnessAnisotropy = ((0, EJ.i)(this, Sn), new BZ("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), qJ.set(this, (0, EJ.i)(this, Rn, void 0)), this._specularRoughnessAnisotropyTexture = ((0, EJ.i)(this, Cn), new rZ("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), jJ.set(this, (0, EJ.i)(this, tn, void 0)), this._specularIor = ((0, EJ.i)(this, gn), new BZ("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), IJ.set(this, (0, EJ.i)(this, pn, void 0)), this._transmissionWeight = ((0, EJ.i)(this, qn), new BZ("transmission_weight", 0, "vTransmissionWeight", 1)), wJ.set(this, (0, EJ.i)(this, jn, void 0)), this._transmissionWeightTexture = ((0, EJ.i)(this, In), new rZ("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), LJ.set(this, (0, EJ.i)(this, wn, void 0)), this._transmissionColor = ((0, EJ.i)(this, Ln), new BZ("transmission_color", BJ.b.White(), "vTransmissionColor", 3, 0)), AJ.set(this, (0, EJ.i)(this, An, void 0)), this._transmissionColorTexture = ((0, EJ.i)(this, bn), new rZ("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), bJ.set(this, (0, EJ.i)(this, En, void 0)), this._transmissionDepth = ((0, EJ.i)(this, Hn), new BZ("transmission_depth", 0, "vTransmissionDepth", 1, 0)), QJ.set(this, (0, EJ.i)(this, an, void 0)), this._transmissionDepthTexture = ((0, EJ.i)(this, vn), new rZ("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), VJ.set(this, (0, EJ.i)(this, zn, void 0)), this._transmissionScatter = ((0, EJ.i)(this, Qn), new BZ("transmission_scatter", BJ.b.Black(), "vTransmissionScatter", 3, 0)), GJ.set(this, (0, EJ.i)(this, Vn, void 0)), this._transmissionScatterTexture = ((0, EJ.i)(this, Gn), new rZ("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), kJ.set(this, (0, EJ.i)(this, kn, void 0)), this._transmissionScatterAnisotropy = ((0, EJ.i)(this, dn), new BZ("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), YJ.set(this, (0, EJ.i)(this, Mn, void 0)), this._transmissionDispersionScale = ((0, EJ.i)(this, Yn), new BZ("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), KJ.set(this, (0, EJ.i)(this, un, void 0)), this._transmissionDispersionScaleTexture = ((0, EJ.i)(this, On), new rZ("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), lJ.set(this, (0, EJ.i)(this, Kn, void 0)), this._transmissionDispersionAbbeNumber = ((0, EJ.i)(this, Nn), new BZ("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), NJ.set(this, (0, EJ.i)(this, yn, void 0)), this._subsurfaceWeight = ((0, EJ.i)(this, Dn), new BZ("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), yJ.set(this, (0, EJ.i)(this, Bn, void 0)), this._subsurfaceWeightTexture = ((0, EJ.i)(this, rn), new rZ("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), rJ.set(this, (0, EJ.i)(this, mn, void 0)), this._subsurfaceColor = ((0, EJ.i)(this, fn), new BZ("subsurface_color", new BJ.b(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), fJ.set(this, (0, EJ.i)(this, Xn, void 0)), this._subsurfaceColorTexture = ((0, EJ.i)(this, Un), new rZ("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), oJ.set(this, (0, EJ.i)(this, Tn, void 0)), this._subsurfaceRadius = ((0, EJ.i)(this, JW), new BZ("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), JZ.set(this, (0, EJ.i)(this, ZW, void 0)), this._subsurfaceRadiusScale = ((0, EJ.i)(this, cW), new BZ("subsurface_radius_scale", new BJ.b(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), ZZ.set(this, (0, EJ.i)(this, eW, void 0)), this._subsurfaceRadiusScaleTexture = ((0, EJ.i)(this, sW), new rZ("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), cZ.set(this, (0, EJ.i)(this, nW, void 0)), this._subsurfaceScatterAnisotropy = ((0, EJ.i)(this, WW), new BZ("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), eZ.set(this, (0, EJ.i)(this, PW, void 0)), this._coatWeight = ((0, EJ.i)(this, xW), new BZ("coat_weight", 0, "vCoatWeight", 1, 0)), sZ.set(this, (0, EJ.i)(this, FW, void 0)), this._coatWeightTexture = ((0, EJ.i)(this, iW), new rZ("coat_weight", "coatWeight", "COAT_WEIGHT")), nZ.set(this, (0, EJ.i)(this, hW, void 0)), this._coatColor = ((0, EJ.i)(this, SW), new BZ("coat_color", BJ.b.White(), "vCoatColor", 3, 0)), WZ.set(this, (0, EJ.i)(this, RW, void 0)), this._coatColorTexture = ((0, EJ.i)(this, CW), new rZ("coat_color", "coatColor", "COAT_COLOR")), PZ.set(this, (0, EJ.i)(this, tW, void 0)), this._coatRoughness = ((0, EJ.i)(this, gW), new BZ("coat_roughness", 0, "vCoatRoughness", 1, 0)), xZ.set(this, (0, EJ.i)(this, pW, void 0)), this._coatRoughnessTexture = ((0, EJ.i)(this, qW), new rZ("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), FZ.set(this, (0, EJ.i)(this, jW, void 0)), this._coatRoughnessAnisotropy = ((0, EJ.i)(this, IW), new BZ("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), CZ.set(this, (0, EJ.i)(this, wW, void 0)), this._coatRoughnessAnisotropyTexture = ((0, EJ.i)(this, LW), new rZ("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), tZ.set(this, (0, EJ.i)(this, AW, void 0)), this._coatIor = ((0, EJ.i)(this, bW), new BZ("coat_ior", 1.5, "vCoatIor", 1, 0)), gZ.set(this, (0, EJ.i)(this, EW, void 0)), this._coatDarkening = ((0, EJ.i)(this, HW), new BZ("coat_darkening", 1, "vCoatDarkening", 1, 0)), pZ.set(this, (0, EJ.i)(this, aW, void 0)), this._coatDarkeningTexture = ((0, EJ.i)(this, vW), new rZ("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, qZ.set(this, (0, EJ.i)(this, zW, void 0)), this._fuzzWeight = ((0, EJ.i)(this, QW), new BZ("fuzz_weight", 0, "vFuzzWeight", 1, 0)), jZ.set(this, (0, EJ.i)(this, VW, void 0)), this._fuzzWeightTexture = ((0, EJ.i)(this, GW), new rZ("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), IZ.set(this, (0, EJ.i)(this, kW, void 0)), this._fuzzColor = ((0, EJ.i)(this, dW), new BZ("fuzz_color", BJ.b.White(), "vFuzzColor", 3, 0)), wZ.set(this, (0, EJ.i)(this, MW, void 0)), this._fuzzColorTexture = ((0, EJ.i)(this, YW), new rZ("fuzz_color", "fuzzColor", "FUZZ_COLOR")), LZ.set(this, (0, EJ.i)(this, uW, void 0)), this._fuzzRoughness = ((0, EJ.i)(this, OW), new BZ("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), EZ.set(this, (0, EJ.i)(this, KW, void 0)), this._fuzzRoughnessTexture = ((0, EJ.i)(this, lW), new rZ("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), HZ.set(this, (0, EJ.i)(this, NW, void 0)), this._geometryThinWalled = ((0, EJ.i)(this, yW), new BZ("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), aZ.set(this, (0, EJ.i)(this, DW, void 0)), this._geometryNormalTexture = ((0, EJ.i)(this, BW), new rZ("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), vZ.set(this, (0, EJ.i)(this, rW, void 0)), this._geometryTangent = ((0, EJ.i)(this, mW), new BZ("geometry_tangent", new uJ.n(1, 0), "vSpecularAnisotropy", 3, 0)), zZ.set(this, (0, EJ.i)(this, fW, void 0)), this._geometryTangentTexture = ((0, EJ.i)(this, XW), new rZ("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), QZ.set(this, (0, EJ.i)(this, UW, void 0)), this._geometryCoatNormalTexture = ((0, EJ.i)(this, TW), new rZ("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), VZ.set(this, (0, EJ.i)(this, oW, void 0)), this._geometryCoatTangent = ((0, EJ.i)(this, JP), new BZ("geometry_coat_tangent", new uJ.n(1, 0), "vGeometryCoatTangent", 2, 0)), GZ.set(this, (0, EJ.i)(this, ZP, void 0)), this._geometryCoatTangentTexture = ((0, EJ.i)(this, cP), new rZ("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), kZ.set(this, (0, EJ.i)(this, eP, void 0)), this._geometryOpacity = ((0, EJ.i)(this, sP), new BZ("geometry_opacity", 1, "vBaseColor", 4, 3)), dZ.set(this, (0, EJ.i)(this, nP, void 0)), this._geometryOpacityTexture = ((0, EJ.i)(this, WP), new rZ("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), MZ.set(this, (0, EJ.i)(this, PP, void 0)), this._geometryThickness = ((0, EJ.i)(this, xP), new BZ("geometry_thickness", 0, "vGeometryThickness", 1, 0)), YZ.set(this, (0, EJ.i)(this, FP, void 0)), this._geometryThicknessTexture = ((0, EJ.i)(this, iP), new rZ("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), uZ.set(this, (0, EJ.i)(this, hP, void 0)), this._emissionLuminance = ((0, EJ.i)(this, SP), new BZ("emission_luminance", 1, "vLightingIntensity", 4, 1)), OZ.set(this, (0, EJ.i)(this, RP, void 0)), this._emissionColor = ((0, EJ.i)(this, CP), new BZ("emission_color", BJ.b.Black(), "vEmissionColor", 3)), lZ.set(this, (0, EJ.i)(this, tP, void 0)), this._emissionColorTexture = ((0, EJ.i)(this, gP), new rZ("emission_color", "emissionColor", "EMISSION_COLOR")), yZ.set(this, (0, EJ.i)(this, pP, void 0)), this._thinFilmWeight = ((0, EJ.i)(this, qP), new BZ("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), mZ.set(this, (0, EJ.i)(this, jP, void 0)), this._thinFilmWeightTexture = ((0, EJ.i)(this, IP), new rZ("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), fZ.set(this, (0, EJ.i)(this, wP, void 0)), this._thinFilmThickness = ((0, EJ.i)(this, LP), new BZ("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), TZ.set(this, (0, EJ.i)(this, AP, void 0)), this._thinFilmThicknessMin = ((0, EJ.i)(this, bP), new BZ("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), oZ.set(this, (0, EJ.i)(this, EP, void 0)), this._thinFilmThicknessTexture = ((0, EJ.i)(this, HP), new rZ("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), Jc.set(this, (0, EJ.i)(this, aP, void 0)), this._thinFilmIor = ((0, EJ.i)(this, vP), new BZ("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Zc.set(this, (0, EJ.i)(this, zP, void 0)), this._ambientOcclusionTexture = ((0, EJ.i)(this, QP), new rZ("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = JJ.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, cc.set(this, (0, EJ.i)(this, VP, 1)), ec.set(this, ((0, EJ.i)(this, GP), (0, EJ.i)(this, kP, 1))), sc.set(this, ((0, EJ.i)(this, dP), (0, EJ.i)(this, MP, !1))), nc.set(this, ((0, EJ.i)(this, YP), (0, EJ.i)(this, uP, !1))), Wc.set(this, ((0, EJ.i)(this, OP), (0, EJ.i)(this, KP, .4))), Pc.set(this, ((0, EJ.i)(this, lP), (0, EJ.i)(this, NP, !1))), xc.set(this, ((0, EJ.i)(this, yP), (0, EJ.i)(this, DP, !1))), Fc.set(this, ((0, EJ.i)(this, BP), (0, EJ.i)(this, rP, !1))), ic.set(this, ((0, EJ.i)(this, mP), (0, EJ.i)(this, fP, !1))), hc.set(this, ((0, EJ.i)(this, XP), (0, EJ.i)(this, UP, !1))), Sc.set(this, ((0, EJ.i)(this, TP), (0, EJ.i)(this, oP, .05))), Rc.set(this, ((0, EJ.i)(this, Jx), (0, EJ.i)(this, Zx, !1))), Cc.set(this, ((0, EJ.i)(this, cx), (0, EJ.i)(this, ex, !1))), tc.set(this, ((0, EJ.i)(this, sx), (0, EJ.i)(this, nx, 4))), gc.set(this, ((0, EJ.i)(this, Wx), (0, EJ.i)(this, Px, !1))), pc.set(this, ((0, EJ.i)(this, xx), (0, EJ.i)(this, Fx, !1))), qc.set(this, ((0, EJ.i)(this, ix), (0, EJ.i)(this, hx, !1))), jc.set(this, ((0, EJ.i)(this, Sx), (0, EJ.i)(this, Rx, !1))), Ic.set(this, ((0, EJ.i)(this, Cx), (0, EJ.i)(this, tx, !1))), wc.set(this, ((0, EJ.i)(this, gx), (0, EJ.i)(this, px, null))), Lc.set(this, ((0, EJ.i)(this, qx), (0, EJ.i)(this, jx, !1))), Ac.set(this, ((0, EJ.i)(this, Ix), (0, EJ.i)(this, wx, !1))), bc.set(this, ((0, EJ.i)(this, Lx), (0, EJ.i)(this, Ax, !0))), Ec.set(this, ((0, EJ.i)(this, bx), (0, EJ.i)(this, Ex, !0))), Hc.set(this, ((0, EJ.i)(this, Hx), (0, EJ.i)(this, ax, !1))), ac.set(this, ((0, EJ.i)(this, vx), (0, EJ.i)(this, zx, !1))), this._lightingInfos = ((0, EJ.i)(this, Qx), new uJ.r(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = nJ.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new vJ.e(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, vc.set(this, (0, EJ.i)(this, Vx, 0)), this.debugLimit = ((0, EJ.i)(this, Gx), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = nJ.b.MATERIAL_OPAQUE, this.rM() && !this.rM()?.TC().isWebGPU && this.rM().TC().Vt < 2 && aJ.b.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), JJ._noiseTextures[this.rM().uniqueId] || (JJ._noiseTextures[this.rM().uniqueId] = new zJ.f(bZ.h.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.rM(), !1, !0, 1), this.rM().XM.addOnce((() => {
              JJ._noiseTextures[this.rM().uniqueId]?.dispose(), delete JJ._noiseTextures[this.rM().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), XJ.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), XJ.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = MJ(this.rM()), this._environmentFuzzBRDFTexture = dJ(this.rM()), this.prePassConfiguration = new DJ.c, this._propertyList = {};
            for (const JJ of Object.getOwnPropertyNames(this)) {
              const ZJ = this[JJ];
              ZJ instanceof BZ && (this._propertyList[JJ] = ZJ)
            }
            Object.keys(this._propertyList).forEach((JJ => {
              const ZJ = this._propertyList[JJ];
              let cJ = this._uniformsList[ZJ.targetUniformName];
              cJ ? cJ.numComponents !== ZJ.targetUniformComponentNum ? aJ.b.Error(`Uniform ${ZJ.targetUniformName} already exists of size ${cJ.numComponents}, but trying to set it to ${ZJ.targetUniformComponentNum}.`) : cJ.requiredDefine !== ZJ.requiredDefine && (cJ.requiredDefine = void 0) : (cJ = new DZ(ZJ.targetUniformName, ZJ.targetUniformComponentNum), cJ.requiredDefine = ZJ.requiredDefine, this._uniformsList[ZJ.targetUniformName] = cJ), "" === cJ.firstLinkedKey && (cJ.firstLinkedKey = ZJ.name), cJ.linkedProperties[ZJ.name] = ZJ
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const JJ of Object.getOwnPropertyNames(this)) {
              const ZJ = this[JJ];
              ZJ instanceof rZ && (this._samplersList[JJ] = ZJ)
            }
            for (const JJ in this._samplersList) {
              const ZJ = this._samplersList[JJ].textureDefine;
              this._samplerDefines[ZJ] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[ZJ + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[ZJ + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(XJ.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(XJ.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(JJ) {
            this._transparencyMode !== JJ && (this._transparencyMode = JJ, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== nJ.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(JJ) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(JJ)
          }
          clone(ZJ) {
            let cJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sJ = AZ.e.Clone((() => new JJ(ZJ, this.rM())), this, {
              cloneTexturesOnlyOnce: cJ
            });
            return sJ.id = ZJ, sJ.name = ZJ, this.stencil.copyTo(sJ.stencil), this._clonePlugins(sJ, eJ), sJ
          }
          serialize() {
            const JJ = super.serialize();
            return JJ.customType = "BABYLON.OpenPBRMaterial", JJ
          }
          static Parse(ZJ, cJ, eJ) {
            const sJ = AZ.e.Parse((() => new JJ(ZJ.name, cJ)), ZJ, cJ, eJ);
            return ZJ.stencil && sJ.stencil.parse(ZJ.stencil, cJ, eJ), nJ.b._ParsePlugins(ZJ, sJ, cJ, eJ), sJ
          }
          forceCompilation(JJ, ZJ, cJ) {
            const eJ = {
              clipPlane: !1,
              useInstances: !1,
              ...cJ
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const cJ = new XZ({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                sJ = this._prepareEffect(JJ, JJ, cJ, void 0, void 0, eJ.useInstances, eJ.clipPlane);
              this._onEffectCreatedObservable && (NZ.effect = sJ, NZ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(NZ)), sJ.isReady() ? ZJ && ZJ(this) : sJ.onCompileObservable.add((() => {
                ZJ && ZJ(this)
              }))
            })()
          }
          isReadyForSubMesh(ZJ, cJ, eJ) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sJ = cJ._drawWrapper;
            if (sJ.effect && this.isFrozen && sJ._wasPreviouslyReady && sJ._wasPreviouslyUsingInstances === eJ) return !0;
            cJ.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), cJ.materialDefines = new XZ({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const nJ = cJ.materialDefines;
            if (this._isReadyForSubMesh(cJ)) return !0;
            const WJ = this.rM(),
              PJ = WJ.TC();
            if (nJ._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, WJ.texturesEnabled)) {
              for (const JJ in this._samplersList) {
                const ZJ = this._samplersList[JJ];
                if (ZJ.value && !ZJ.value.isReadyOrNotBlocking()) return !1
              }
              const ZJ = this._getRadianceTexture();
              if (ZJ && XJ.e.ReflectionTextureEnabled) {
                if (!ZJ.isReadyOrNotBlocking()) return !1;
                if (ZJ.irradianceTexture) {
                  if (!ZJ.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!ZJ.sphericalPolynomial && ZJ.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && XJ.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && XJ.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && XJ.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (JJ._noiseTextures[WJ.uniqueId] && !JJ._noiseTextures[WJ.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = nJ, this._eventInfo.subMesh = cJ, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (nJ._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (nJ.AREALIGHTUSED)
              for (let JJ = 0; JJ < ZJ.lightSources.length; JJ++)
                if (!ZJ.lightSources[JJ]._isReady()) return !1;
            if (PJ.getCaps().standardDerivatives || ZJ.isVerticesDataPresent(OJ.j.NormalKind) || (ZJ.createNormals(!0), aJ.b.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + ZJ.name)), !(0, TJ.c)(WJ, ZJ, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const xJ = cJ.effect,
              FJ = nJ._areLightsDisposed,
              iJ = this._prepareEffect(ZJ, cJ.getRenderingMesh(), nJ, this.onCompiled, this.onError, eJ, null);
            let hJ = !1;
            if (iJ)
              if (this._onEffectCreatedObservable && (NZ.effect = iJ, NZ.subMesh = cJ, this._onEffectCreatedObservable.notifyObservers(NZ)), this.allowShaderHotSwapping && xJ && !iJ.isReady()) {
                if (nJ.markAsUnprocessed(), hJ = this.isFrozen, FJ) return nJ._areLightsDisposed = !0, !1
              } else WJ.resetCachedMaterial(), cJ.setEffect(iJ, nJ, this._materialContext);
            return !(!cJ.effect || !cJ.effect.isReady()) && (nJ._renderId = WJ.getRenderId(), sJ._wasPreviouslyReady = !hJ, sJ._wasPreviouslyUsingInstances = !!eJ, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const JJ = this._uniformBuffer;
            JJ.addUniform("vTangentSpaceParams", 2), JJ.addUniform("vLightingIntensity", 4), JJ.addUniform("pointSize", 1), JJ.addUniform("vDebugMode", 2), JJ.addUniform("renderTargetSize", 2), JJ.addUniform("cameraInfo", 4), JJ.addUniform("vTextureRepetitionHexTilingParams", 4), JJ.addUniform("backgroundRefractionMatrix", 16), JJ.addUniform("vBackgroundRefractionInfos", 3), (0, TJ.db)(JJ, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((ZJ => {
              JJ.addUniform(ZJ.name, ZJ.numComponents)
            })), Object.values(this._samplersList).forEach((ZJ => {
              JJ.addUniform(ZJ.samplerInfoName, 2), JJ.addUniform(ZJ.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(JJ, ZJ, cJ, eJ) {
            if (0 === this.geometryThickness) JJ.updateFloat("vGeometryThickness", 0);
            else {
              eJ.getRenderingMesh().getWorldMatrix().decompose(uJ.k.Jt[0]);
              const ZJ = Math.max(Math.abs(uJ.k.Jt[0].x), Math.abs(uJ.k.Jt[0].y), Math.abs(uJ.k.Jt[0].z));
              JJ.updateFloat("vGeometryThickness", this.geometryThickness * ZJ)
            }
          }
          bindForSubMesh(ZJ, cJ, eJ) {
            const sJ = this.rM(),
              nJ = eJ.materialDefines;
            if (!nJ) return;
            const WJ = eJ.effect;
            if (!WJ) return;
            this._activeEffect = WJ, cJ.getMeshUniformBuffer().bindToEffect(WJ, "Mesh"), cJ.transferToEffect(ZJ);
            const PJ = sJ.TC();
            this._uniformBuffer.bindToEffect(WJ, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sJ, cJ, ZJ, this.isFrozen), RZ.b.Bind(PJ.currentRenderPassId, this._activeEffect, cJ, ZJ, this);
            const xJ = sJ.activeCamera;
            xJ ? this._uniformBuffer.updateFloat4("cameraInfo", xJ.minZ, xJ.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const FJ = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", FJ[0], FJ[1], FJ[2], FJ[3]), this._eventInfo.subMesh = eJ, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), nJ.OBJECTSPACE_NORMALMAP && (ZJ.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const iJ = this._mustRebind(sJ, WJ, eJ, cJ.visibility),
              hJ = PJ._features.needToAlwaysBindUniformBuffers;
            (0, TJ.f)(cJ, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, hZ.d)(this._activeEffect, this._vertexPullingMetadata);
            const SJ = this._uniformBuffer;
            if (iJ) {
              this.bindViewProjection(WJ);
              const ZJ = this._getRadianceTexture();
              if (!SJ.useUbo || !this.isFrozen || !SJ.isSync || eJ._drawWrapper._forceRebindOnNextCall) {
                if (sJ.texturesEnabled) {
                  for (const JJ in this._samplersList) {
                    const ZJ = this._samplersList[JJ];
                    ZJ.value && (SJ.updateFloat2(ZJ.samplerInfoName, ZJ.value.coordinatesIndex, ZJ.value.level), (0, TJ.v)(ZJ.value, SJ, ZJ.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (sJ._mirroredCameraPosition ? SJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : SJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, TJ.l)(sJ, nJ, SJ, BJ.b.White(), ZJ, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && SJ.updateFloat("pointSize", this.pointSize);
                const JJ = this._uniformsArray;
                for (let ZJ = 0, cJ = JJ.length; ZJ < cJ; ZJ++) {
                  const cJ = JJ[ZJ];
                  (void 0 === cJ.requiredDefine || nJ[cJ.requiredDefine]) && (4 === cJ.numComponents ? (cJ.populateVectorFromLinkedProperties(uJ.k.Vector4[0]), SJ.updateVector4(cJ.name, uJ.k.Vector4[0])) : 3 === cJ.numComponents ? (cJ.populateVectorFromLinkedProperties(uJ.k.Jt[0]), SJ.updateVector3(cJ.name, uJ.k.Jt[0])) : 2 === cJ.numComponents ? (cJ.populateVectorFromLinkedProperties(uJ.k.Vector2[0]), SJ.updateFloat2(cJ.name, uJ.k.Vector2[0].x, uJ.k.Vector2[0].y)) : 1 === cJ.numComponents && SJ.updateFloat(cJ.name, cJ.linkedProperties[cJ.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * sJ.environmentIntensity, this._lightingInfos.w = 1, SJ.updateVector4("vLightingIntensity", this._lightingInfos), SJ.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (sJ.texturesEnabled) {
                for (const JJ in this._samplersList) {
                  const ZJ = this._samplersList[JJ];
                  ZJ.value && SJ.setTexture(ZJ.samplerName, ZJ.value)
                }
                if ((0, TJ.o)(sJ, nJ, SJ, ZJ, this.realTimeFiltering), nJ.ENVIRONMENTBRDF && SJ.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), nJ.FUZZENVIRONMENTBRDF && SJ.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), nJ.REFRACTED_BACKGROUND && (SJ.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), SJ.pJJ("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), uJ.k.Jt[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), SJ.updateVector3("vBackgroundRefractionInfos", uJ.k.Jt[1])), (nJ.ANISOTROPIC || nJ.FUZZ || nJ.REFRACTED_BACKGROUND || nJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && SJ.setTexture("blueNoiseSampler", JJ._noiseTextures[this.rM().uniqueId]), nJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const JJ = this.sssIrradianceTexture.getSize().width,
                    ZJ = this.sssIrradianceTexture.getSize().height;
                  SJ.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), SJ.setTexture("sceneDepthSampler", this.sssDepthTexture), SJ.updateFloat2("renderTargetSize", JJ, ZJ)
                }
              }
              this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(cJ) && this.rM().depthPeelingRenderer.bind(WJ), this._eventInfo.subMesh = eJ, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, iZ.g)(this._activeEffect, this, sJ), this.bindEyePosition(WJ)
            } else hJ && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, sJ, sJ.TC(), eJ), !iJ && this.isFrozen && !hJ || !sJ.lightsEnabled || this._disableLighting || (0, TJ.p)(sJ, cJ, this._activeEffect, nJ, this._maxSimultaneousLights), !iJ && this.isFrozen || (this.bindView(WJ), (0, TJ.h)(sJ, cJ, this._activeEffect, !0), nJ.NUM_MORPH_INFLUENCERS && (0, TJ.t)(cJ, this._activeEffect), nJ.BAKED_VERTEX_ANIMATION_TEXTURE && cJ.bakedVertexAnimationManager?.bind(WJ, nJ.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, TJ.s)(nJ, this._activeEffect, sJ)), this._afterBind(cJ, this._activeEffect, eJ), SJ.update()
          }
          getAnimatables() {
            const JJ = super.getAnimatables();
            for (const ZJ in this._samplersList) {
              const cJ = this._samplersList[ZJ];
              cJ.value && cJ.value.animations && cJ.value.animations.length > 0 && JJ.push(cJ.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && JJ.push(this._radianceTexture), JJ
          }
          getActiveTextures() {
            const JJ = super.getActiveTextures();
            for (const ZJ in this._samplersList) {
              const cJ = this._samplersList[ZJ];
              cJ.value && JJ.push(cJ.value)
            }
            return this._radianceTexture && JJ.push(this._radianceTexture), JJ
          }
          hasTexture(JJ) {
            if (super.hasTexture(JJ)) return !0;
            for (const ZJ in this._samplersList) {
              if (this._samplersList[ZJ].value === JJ) return !0
            }
            return this._radianceTexture === JJ
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(JJ, ZJ) {
            if (this._breakShaderLoadedCheck = !0, ZJ) {
              this._environmentBRDFTexture && this.rM().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.rM().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const JJ in this._samplersList) {
                const ZJ = this._samplersList[JJ];
                ZJ.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(JJ, ZJ)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.rM().environmentTexture
          }
          _prepareEffect(ZJ, cJ, eJ) {
            let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(ZJ, cJ, eJ, WJ, PJ), !eJ.isDirty) return null;
            eJ.markAsProcessed();
            const xJ = this.rM().TC(),
              FJ = new UJ.e;
            let iJ = 0;
            eJ.USESPHERICALINVERTEX && FJ.addFallback(iJ++, "USESPHERICALINVERTEX"), eJ.FOG && FJ.addFallback(iJ, "FOG"), eJ.SPECULARAA && FJ.addFallback(iJ, "SPECULARAA"), eJ.POINTSIZE && FJ.addFallback(iJ, "POINTSIZE"), eJ.LOGARITHMICDEPTH && FJ.addFallback(iJ, "LOGARITHMICDEPTH"), eJ.PARALLAX && FJ.addFallback(iJ, "PARALLAX"), eJ.PARALLAX_RHS && FJ.addFallback(iJ, "PARALLAX_RHS"), eJ.PARALLAXOCCLUSION && FJ.addFallback(iJ++, "PARALLAXOCCLUSION"), eJ.ENVIRONMENTBRDF && FJ.addFallback(iJ++, "ENVIRONMENTBRDF"), eJ.TANGENT && FJ.addFallback(iJ++, "TANGENT"), iJ = (0, TJ.z)(eJ, FJ, this._maxSimultaneousLights, iJ), eJ.SPECULARTERM && FJ.addFallback(iJ++, "SPECULARTERM"), eJ.USESPHERICALFROMREFLECTIONMAP && FJ.addFallback(iJ++, "USESPHERICALFROMREFLECTIONMAP"), eJ.USEIRRADIANCEMAP && FJ.addFallback(iJ++, "USEIRRADIANCEMAP"), eJ.NORMAL && FJ.addFallback(iJ++, "NORMAL"), eJ.VERTEXCOLOR && FJ.addFallback(iJ++, "VERTEXCOLOR"), eJ.MORPHTARGETS && FJ.addFallback(iJ++, "MORPHTARGETS"), eJ.MULTIVIEW && FJ.addFallback(0, "MULTIVIEW");
            const hJ = [OJ.j.PositionKind];
            eJ.NORMAL && hJ.push(OJ.j.NormalKind), eJ.TANGENT && hJ.push(OJ.j.TangentKind);
            for (let JJ = 1; JJ <= 6; ++JJ) eJ["UV" + JJ] && hJ.push(`uv${1===JJ?"":JJ}`);
            eJ.VERTEXCOLOR && hJ.push(OJ.j.ColorKind), (0, TJ.B)(hJ, ZJ, eJ, FJ), (0, TJ.F)(hJ, eJ), (0, TJ.H)(hJ, ZJ, eJ), (0, TJ.A)(hJ, ZJ, eJ);
            let SJ = "openpbr";
            const RJ = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const JJ in this._uniformsList) RJ.push(JJ);
            const CJ = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            eJ.FUZZENVIRONMENTBRDF && CJ.push("environmentFuzzBrdfSampler"), eJ.REFRACTED_BACKGROUND && CJ.push("backgroundRefractionSampler"), (eJ.ANISOTROPIC || eJ.FUZZ || eJ.REFRACTED_BACKGROUND || eJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && CJ.push("blueNoiseSampler"), eJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (CJ.push("sceneIrradianceSampler"), CJ.push("sceneDepthSampler"));
            for (const JJ in this._samplersList) {
              const ZJ = this._samplersList[JJ];
              CJ.push(ZJ.samplerName), RJ.push(ZJ.samplerInfoName), RJ.push(ZJ.samplerMatrixName)
            }(0, TJ.gb)(RJ, CJ, !0);
            const tJ = ["Material", "Scene", "Mesh"],
              gJ = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: eJ.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = FJ, this._eventInfo.fallbackRank = iJ, this._eventInfo.defines = eJ, this._eventInfo.uniforms = RJ, this._eventInfo.attributes = hJ, this._eventInfo.samplers = CJ, this._eventInfo.uniformBuffersNames = tJ, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ZJ, this._eventInfo.indexParameters = gJ, this._callbackPluginEventGeneric(128, this._eventInfo), RZ.b.AddUniformsAndSamplers(RJ, CJ), DJ.c.AddUniforms(RJ), DJ.c.AddSamplers(CJ), (0, iZ.c)(RJ), this._useVertexPulling) {
              const JJ = cJ?.geometry;
              JJ && (this._vertexPullingMetadata = (0, hZ.f)(JJ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((JJ, ZJ) => {
                RJ.push(`vp_${ZJ}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            mJ.e && (mJ.e.PrepareUniforms(RJ, eJ), mJ.e.PrepareSamplers(CJ, eJ)), (0, TJ.hb)({
              uniformsNames: RJ,
              uniformBuffersNames: tJ,
              samplers: CJ,
              defines: eJ,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const pJ = {};
            this.customShaderNameResolve && (SJ = this.customShaderNameResolve(SJ, RJ, tJ, CJ, eJ, hJ, pJ));
            const qJ = eJ.toString(),
              jJ = xJ.createEffect(SJ, {
                attributes: hJ,
                uniformsNames: RJ,
                uniformBuffersNames: tJ,
                samplers: CJ,
                defines: qJ,
                fallbacks: FJ,
                onCompiled: sJ,
                onError: nJ,
                indexParameters: gJ,
                processFinalCode: pJ.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: eJ.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: JJ._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, xJ);
            return this._eventInfo.customCode = void 0, jJ
          }
          _prepareDefines(ZJ, cJ, eJ) {
            let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              WJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const PJ = cJ.hasThinInstances,
              xJ = this.rM(),
              FJ = xJ.TC();
            (0, TJ.S)(xJ, ZJ, eJ, !0, this._maxSimultaneousLights, this._disableLighting), eJ._needNormals = !0, (0, TJ.Z)(xJ, eJ);
            const iJ = this.needAlphaBlendingForMesh(ZJ) && this.rM().useOrderIndependentTransparency;
            if ((0, TJ.ab)(xJ, eJ, this.canRenderToMRT && !iJ), (0, TJ.$)(xJ, eJ, iJ), RZ.b.PrepareDefines(FJ.currentRenderPassId, ZJ, eJ), eJ._areTexturesDirty) {
              eJ._needUVs = !1;
              for (let JJ = 1; JJ <= 6; ++JJ) eJ["MAINUV" + JJ] = !1;
              if (xJ.texturesEnabled) {
                for (const cJ in this._samplersList) {
                  const JJ = this._samplersList[cJ];
                  JJ.value ? ((0, TJ.T)(JJ.value, eJ, JJ.textureDefine), eJ[JJ.textureDefine + "_GAMMA"] = JJ.value.gammaSpace) : eJ[JJ.textureDefine] = !1
                }
                const JJ = this._getRadianceTexture(),
                  ZJ = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || FJ.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, TJ.R)(xJ, JJ, eJ, this.realTimeFiltering, this.realTimeFilteringQuality, !ZJ), this._baseMetalnessTexture && (eJ.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), eJ.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, eJ.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, eJ.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, eJ.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, eJ.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, eJ.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, eJ.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, eJ.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, eJ.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, eJ.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, eJ.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && XJ.e.DiffuseTextureEnabled ? (eJ.PARALLAX = !0, eJ.PARALLAX_RHS = xJ.useRightHandedSystem, eJ.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : eJ.PARALLAX = !1, eJ.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (eJ.PARALLAX = !1, eJ.PARALLAX_RHS = !1, eJ.PARALLAXOCCLUSION = !1, eJ.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && XJ.e.ReflectionTextureEnabled ? (eJ.ENVIRONMENTBRDF = !0, eJ.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (eJ.ENVIRONMENTBRDF = !1, eJ.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? eJ.FUZZENVIRONMENTBRDF = !0 : eJ.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  eJ.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && XJ.e.RefractionTextureEnabled, eJ.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, eJ.REFRACTED_LIGHTS = !0;
                  const JJ = this._getRadianceTexture();
                  JJ ? (eJ.REFRACTED_ENVIRONMENT = XJ.e.RefractionTextureEnabled, eJ.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.rM().useRightHandedSystem ? !JJ.invertZ : JJ.invertZ, eJ.REFRACTED_ENVIRONMENT_LOCAL_CUBE = JJ.isCube && JJ.boundingBoxSize) : eJ.REFRACTED_ENVIRONMENT = !1
                } else eJ.REFRACTED_BACKGROUND = !1, eJ.REFRACTED_LIGHTS = !1, eJ.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? eJ.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : eJ.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === nJ.b.LIGHTFALLOFF_STANDARD ? (eJ.USEPHYSICALLIGHTFALLOFF = !1, eJ.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === nJ.b.LIGHTFALLOFF_GLTF ? (eJ.USEPHYSICALLIGHTFALLOFF = !1, eJ.USEGLTFLIGHTFALLOFF = !0) : (eJ.USEPHYSICALLIGHTFALLOFF = !0, eJ.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? eJ.TWOSIDEDLIGHTING = !0 : eJ.TWOSIDEDLIGHTING = !1, eJ.MIRRORED = !!xJ._mirroredCameraPosition, eJ.SPECULARAA = FJ.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(eJ._areTexturesDirty || eJ._areMiscDirty) && (eJ.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, eJ.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, eJ.ALPHABLEND = this.needAlphaBlendingForMesh(ZJ)), eJ._areTexturesDirty && (eJ.TEXTURE_REPETITION_MODE = FJ.version > 1 || FJ.isWebGPU ? this.textureRepetitionMode : 0), eJ._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(eJ), eJ.FORCENORMALFORWARD = this._forceNormalForward, eJ.RADIANCEOCCLUSION = this._useRadianceOcclusion, eJ.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && JJ._noiseTextures[xJ.uniqueId] && XJ.e.ReflectionTextureEnabled ? (eJ.ANISOTROPIC = !0, ZJ.isVerticesDataPresent(OJ.j.TangentKind) || (eJ._needUVs = !0, eJ.MAINUV1 = !0), this._useGltfStyleAnisotropy && (eJ.USE_GLTF_STYLE_ANISOTROPY = !0), eJ.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, eJ.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (eJ.ANISOTROPIC = !1, eJ.USE_GLTF_STYLE_ANISOTROPY = !1, eJ.ANISOTROPIC_BASE = !1, eJ.ANISOTROPIC_COAT = !1), eJ.THIN_FILM = this.thinFilmWeight > 0, eJ.IRIDESCENCE = this.thinFilmWeight > 0, eJ.DISPERSION = this.transmissionDispersionScale > 0, eJ.SCATTERING = this.hasScattering;
            if (eJ.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, eJ.TRANSMISSION_SLAB = this.transmissionWeight > 0, eJ.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, eJ.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !eJ.PREPASS && (eJ.SUBSURFACE_SLAB || eJ.TRANSMISSION_SLAB_VOLUME)) {
              let JJ = !1;
              if (!this.sssIrradianceTexture && xJ.geometryBufferRenderer) {
                const ZJ = xJ.geometryBufferRenderer.getTextureIndex(KZ.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = xJ.geometryBufferRenderer.getGBuffer().textures[ZJ], JJ = !0
              }
              if (!this.sssDepthTexture && xJ.geometryBufferRenderer) {
                const ZJ = xJ.geometryBufferRenderer.getTextureIndex(KZ.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = xJ.geometryBufferRenderer.getGBuffer().textures[ZJ], JJ = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (eJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, JJ && (eJ.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            eJ.FUZZ = this.fuzzWeight > 0 && XJ.e.ReflectionTextureEnabled, eJ.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, eJ.FUZZ ? (ZJ.isVerticesDataPresent(OJ.j.TangentKind) || (eJ._needUVs = !0, eJ.MAINUV1 = !0), this._environmentFuzzBRDFTexture = dJ(this.rM()), eJ.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, eJ.FUZZENVIRONMENTBRDF = !1, eJ.FUZZ_IBL_SAMPLES = 0), eJ._areMiscDirty && ((0, TJ.W)(ZJ, xJ, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ZJ), eJ, this._applyDecalMapAfterDetailMap, this._useVertexPulling, cJ, this._isVertexOutputInvariant), eJ.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ZJ.isVerticesDataPresent(OJ.j.NormalKind), eJ.DEBUGMODE = this._debugMode), (0, TJ.P)(xJ, FJ, this, eJ, !!sJ, WJ, PJ), this._eventInfo.defines = eJ, this._eventInfo.mesh = ZJ, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, TJ.N)(ZJ, eJ, !0, !0, !0, this._transparencyMode !== nJ.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, ZJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, xJ = new WeakMap, FJ = new WeakMap, iJ = new WeakMap, hJ = new WeakMap, SJ = new WeakMap, RJ = new WeakMap, CJ = new WeakMap, tJ = new WeakMap, gJ = new WeakMap, pJ = new WeakMap, qJ = new WeakMap, jJ = new WeakMap, IJ = new WeakMap, wJ = new WeakMap, LJ = new WeakMap, AJ = new WeakMap, bJ = new WeakMap, QJ = new WeakMap, VJ = new WeakMap, GJ = new WeakMap, kJ = new WeakMap, YJ = new WeakMap, KJ = new WeakMap, lJ = new WeakMap, NJ = new WeakMap, yJ = new WeakMap, rJ = new WeakMap, fJ = new WeakMap, oJ = new WeakMap, JZ = new WeakMap, ZZ = new WeakMap, cZ = new WeakMap, eZ = new WeakMap, sZ = new WeakMap, nZ = new WeakMap, WZ = new WeakMap, PZ = new WeakMap, xZ = new WeakMap, FZ = new WeakMap, CZ = new WeakMap, tZ = new WeakMap, gZ = new WeakMap, pZ = new WeakMap, qZ = new WeakMap, jZ = new WeakMap, IZ = new WeakMap, wZ = new WeakMap, LZ = new WeakMap, EZ = new WeakMap, HZ = new WeakMap, aZ = new WeakMap, vZ = new WeakMap, zZ = new WeakMap, QZ = new WeakMap, VZ = new WeakMap, GZ = new WeakMap, kZ = new WeakMap, dZ = new WeakMap, MZ = new WeakMap, YZ = new WeakMap, uZ = new WeakMap, OZ = new WeakMap, lZ = new WeakMap, yZ = new WeakMap, mZ = new WeakMap, fZ = new WeakMap, TZ = new WeakMap, oZ = new WeakMap, Jc = new WeakMap, Zc = new WeakMap, cc = new WeakMap, ec = new WeakMap, sc = new WeakMap, nc = new WeakMap, Wc = new WeakMap, Pc = new WeakMap, xc = new WeakMap, Fc = new WeakMap, ic = new WeakMap, hc = new WeakMap, Sc = new WeakMap, Rc = new WeakMap, Cc = new WeakMap, tc = new WeakMap, gc = new WeakMap, pc = new WeakMap, qc = new WeakMap, jc = new WeakMap, Ic = new WeakMap, wc = new WeakMap, Lc = new WeakMap, Ac = new WeakMap, bc = new WeakMap, Ec = new WeakMap, Hc = new WeakMap, ac = new WeakMap, vc = new WeakMap, (() => {
          const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gs[Symbol.metadata] ?? null) : void 0;
          zc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Qc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Vc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Gc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], kc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], dc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Mc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Yc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], uc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Oc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Kc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], lc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Nc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], yc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Dc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Bc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], rc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], mc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], fc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Xc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Uc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Tc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], oc = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Je = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ze = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ce = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ee = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], se = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ne = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], We = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Pe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], xe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Fe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ie = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], he = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Se = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Re = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ce = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], te = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ge = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], qe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], je = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ie = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], we = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Le = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ae = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], be = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ee = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], He = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ae = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ve = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ze = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Qe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ve = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ge = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ke = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], de = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Me = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ye = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ue = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ke = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], le = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ne = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], ye = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], De = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Be = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], re = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], me = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], fe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Xe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Ue = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Te = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], oe = [(0, HJ.b)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], es = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], ss = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], ns = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ws = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ps = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, HJ.I)()], Fs = [(0, HJ.I)()], is = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], hs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsLightsDirty")], ts = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], gs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsLightsDirty")], ps = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Is = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], As = [(0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], bs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Es = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], as = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], vs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], zs = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], Qs = [(0, HJ.f)("_markAllSubMeshesAsMiscDirty")], Vs = [(0, HJ.I)()], (0, EJ.h)(JJ, null, zc, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseWeight" in JJ,
              get: JJ => JJ.baseWeight,
              set: (JJ, ZJ) => {
                JJ.baseWeight = ZJ
              }
            },
            metadata: ZJ
          }, ds, Ms), (0, EJ.h)(JJ, null, Qc, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseWeightTexture" in JJ,
              get: JJ => JJ.baseWeightTexture,
              set: (JJ, ZJ) => {
                JJ.baseWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, Ys, us), (0, EJ.h)(JJ, null, Vc, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseColor" in JJ,
              get: JJ => JJ.baseColor,
              set: (JJ, ZJ) => {
                JJ.baseColor = ZJ
              }
            },
            metadata: ZJ
          }, Os, Ks), (0, EJ.h)(JJ, null, Gc, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseColorTexture" in JJ,
              get: JJ => JJ.baseColorTexture,
              set: (JJ, ZJ) => {
                JJ.baseColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, ls, Ns), (0, EJ.h)(JJ, null, kc, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseDiffuseRoughness" in JJ,
              get: JJ => JJ.baseDiffuseRoughness,
              set: (JJ, ZJ) => {
                JJ.baseDiffuseRoughness = ZJ
              }
            },
            metadata: ZJ
          }, ys, Ds), (0, EJ.h)(JJ, null, dc, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseDiffuseRoughnessTexture" in JJ,
              get: JJ => JJ.baseDiffuseRoughnessTexture,
              set: (JJ, ZJ) => {
                JJ.baseDiffuseRoughnessTexture = ZJ
              }
            },
            metadata: ZJ
          }, Bs, rs), (0, EJ.h)(JJ, null, Mc, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseMetalness" in JJ,
              get: JJ => JJ.baseMetalness,
              set: (JJ, ZJ) => {
                JJ.baseMetalness = ZJ
              }
            },
            metadata: ZJ
          }, ms, fs), (0, EJ.h)(JJ, null, Yc, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "baseMetalnessTexture" in JJ,
              get: JJ => JJ.baseMetalnessTexture,
              set: (JJ, ZJ) => {
                JJ.baseMetalnessTexture = ZJ
              }
            },
            metadata: ZJ
          }, Xs, Us), (0, EJ.h)(JJ, null, uc, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularWeight" in JJ,
              get: JJ => JJ.specularWeight,
              set: (JJ, ZJ) => {
                JJ.specularWeight = ZJ
              }
            },
            metadata: ZJ
          }, Ts, os), (0, EJ.h)(JJ, null, Oc, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularWeightTexture" in JJ,
              get: JJ => JJ.specularWeightTexture,
              set: (JJ, ZJ) => {
                JJ.specularWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, Jn, Zn), (0, EJ.h)(JJ, null, Kc, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularColor" in JJ,
              get: JJ => JJ.specularColor,
              set: (JJ, ZJ) => {
                JJ.specularColor = ZJ
              }
            },
            metadata: ZJ
          }, cn, en), (0, EJ.h)(JJ, null, lc, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularColorTexture" in JJ,
              get: JJ => JJ.specularColorTexture,
              set: (JJ, ZJ) => {
                JJ.specularColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, sn, nn), (0, EJ.h)(JJ, null, Nc, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularRoughness" in JJ,
              get: JJ => JJ.specularRoughness,
              set: (JJ, ZJ) => {
                JJ.specularRoughness = ZJ
              }
            },
            metadata: ZJ
          }, Wn, Pn), (0, EJ.h)(JJ, null, yc, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularRoughnessTexture" in JJ,
              get: JJ => JJ.specularRoughnessTexture,
              set: (JJ, ZJ) => {
                JJ.specularRoughnessTexture = ZJ
              }
            },
            metadata: ZJ
          }, xn, Fn), (0, EJ.h)(JJ, null, Dc, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularRoughnessAnisotropy" in JJ,
              get: JJ => JJ.specularRoughnessAnisotropy,
              set: (JJ, ZJ) => {
                JJ.specularRoughnessAnisotropy = ZJ
              }
            },
            metadata: ZJ
          }, hn, Sn), (0, EJ.h)(JJ, null, Bc, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularRoughnessAnisotropyTexture" in JJ,
              get: JJ => JJ.specularRoughnessAnisotropyTexture,
              set: (JJ, ZJ) => {
                JJ.specularRoughnessAnisotropyTexture = ZJ
              }
            },
            metadata: ZJ
          }, Rn, Cn), (0, EJ.h)(JJ, null, rc, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularIor" in JJ,
              get: JJ => JJ.specularIor,
              set: (JJ, ZJ) => {
                JJ.specularIor = ZJ
              }
            },
            metadata: ZJ
          }, tn, gn), (0, EJ.h)(JJ, null, mc, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionWeight" in JJ,
              get: JJ => JJ.transmissionWeight,
              set: (JJ, ZJ) => {
                JJ.transmissionWeight = ZJ
              }
            },
            metadata: ZJ
          }, pn, qn), (0, EJ.h)(JJ, null, fc, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionWeightTexture" in JJ,
              get: JJ => JJ.transmissionWeightTexture,
              set: (JJ, ZJ) => {
                JJ.transmissionWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, jn, In), (0, EJ.h)(JJ, null, Xc, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionColor" in JJ,
              get: JJ => JJ.transmissionColor,
              set: (JJ, ZJ) => {
                JJ.transmissionColor = ZJ
              }
            },
            metadata: ZJ
          }, wn, Ln), (0, EJ.h)(JJ, null, Uc, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionColorTexture" in JJ,
              get: JJ => JJ.transmissionColorTexture,
              set: (JJ, ZJ) => {
                JJ.transmissionColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, An, bn), (0, EJ.h)(JJ, null, Tc, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionDepth" in JJ,
              get: JJ => JJ.transmissionDepth,
              set: (JJ, ZJ) => {
                JJ.transmissionDepth = ZJ
              }
            },
            metadata: ZJ
          }, En, Hn), (0, EJ.h)(JJ, null, oc, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionDepthTexture" in JJ,
              get: JJ => JJ.transmissionDepthTexture,
              set: (JJ, ZJ) => {
                JJ.transmissionDepthTexture = ZJ
              }
            },
            metadata: ZJ
          }, an, vn), (0, EJ.h)(JJ, null, Je, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionScatter" in JJ,
              get: JJ => JJ.transmissionScatter,
              set: (JJ, ZJ) => {
                JJ.transmissionScatter = ZJ
              }
            },
            metadata: ZJ
          }, zn, Qn), (0, EJ.h)(JJ, null, Ze, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionScatterTexture" in JJ,
              get: JJ => JJ.transmissionScatterTexture,
              set: (JJ, ZJ) => {
                JJ.transmissionScatterTexture = ZJ
              }
            },
            metadata: ZJ
          }, Vn, Gn), (0, EJ.h)(JJ, null, ce, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionScatterAnisotropy" in JJ,
              get: JJ => JJ.transmissionScatterAnisotropy,
              set: (JJ, ZJ) => {
                JJ.transmissionScatterAnisotropy = ZJ
              }
            },
            metadata: ZJ
          }, kn, dn), (0, EJ.h)(JJ, null, ee, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionDispersionScale" in JJ,
              get: JJ => JJ.transmissionDispersionScale,
              set: (JJ, ZJ) => {
                JJ.transmissionDispersionScale = ZJ
              }
            },
            metadata: ZJ
          }, Mn, Yn), (0, EJ.h)(JJ, null, se, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionDispersionScaleTexture" in JJ,
              get: JJ => JJ.transmissionDispersionScaleTexture,
              set: (JJ, ZJ) => {
                JJ.transmissionDispersionScaleTexture = ZJ
              }
            },
            metadata: ZJ
          }, un, On), (0, EJ.h)(JJ, null, ne, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transmissionDispersionAbbeNumber" in JJ,
              get: JJ => JJ.transmissionDispersionAbbeNumber,
              set: (JJ, ZJ) => {
                JJ.transmissionDispersionAbbeNumber = ZJ
              }
            },
            metadata: ZJ
          }, Kn, Nn), (0, EJ.h)(JJ, null, We, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceWeight" in JJ,
              get: JJ => JJ.subsurfaceWeight,
              set: (JJ, ZJ) => {
                JJ.subsurfaceWeight = ZJ
              }
            },
            metadata: ZJ
          }, yn, Dn), (0, EJ.h)(JJ, null, Pe, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceWeightTexture" in JJ,
              get: JJ => JJ.subsurfaceWeightTexture,
              set: (JJ, ZJ) => {
                JJ.subsurfaceWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, Bn, rn), (0, EJ.h)(JJ, null, xe, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceColor" in JJ,
              get: JJ => JJ.subsurfaceColor,
              set: (JJ, ZJ) => {
                JJ.subsurfaceColor = ZJ
              }
            },
            metadata: ZJ
          }, mn, fn), (0, EJ.h)(JJ, null, Fe, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceColorTexture" in JJ,
              get: JJ => JJ.subsurfaceColorTexture,
              set: (JJ, ZJ) => {
                JJ.subsurfaceColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, Xn, Un), (0, EJ.h)(JJ, null, ie, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceRadius" in JJ,
              get: JJ => JJ.subsurfaceRadius,
              set: (JJ, ZJ) => {
                JJ.subsurfaceRadius = ZJ
              }
            },
            metadata: ZJ
          }, Tn, JW), (0, EJ.h)(JJ, null, he, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceRadiusScale" in JJ,
              get: JJ => JJ.subsurfaceRadiusScale,
              set: (JJ, ZJ) => {
                JJ.subsurfaceRadiusScale = ZJ
              }
            },
            metadata: ZJ
          }, ZW, cW), (0, EJ.h)(JJ, null, Se, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceRadiusScaleTexture" in JJ,
              get: JJ => JJ.subsurfaceRadiusScaleTexture,
              set: (JJ, ZJ) => {
                JJ.subsurfaceRadiusScaleTexture = ZJ
              }
            },
            metadata: ZJ
          }, eW, sW), (0, EJ.h)(JJ, null, Re, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: JJ => "subsurfaceScatterAnisotropy" in JJ,
              get: JJ => JJ.subsurfaceScatterAnisotropy,
              set: (JJ, ZJ) => {
                JJ.subsurfaceScatterAnisotropy = ZJ
              }
            },
            metadata: ZJ
          }, nW, WW), (0, EJ.h)(JJ, null, Ce, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatWeight" in JJ,
              get: JJ => JJ.coatWeight,
              set: (JJ, ZJ) => {
                JJ.coatWeight = ZJ
              }
            },
            metadata: ZJ
          }, PW, xW), (0, EJ.h)(JJ, null, te, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatWeightTexture" in JJ,
              get: JJ => JJ.coatWeightTexture,
              set: (JJ, ZJ) => {
                JJ.coatWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, FW, iW), (0, EJ.h)(JJ, null, ge, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatColor" in JJ,
              get: JJ => JJ.coatColor,
              set: (JJ, ZJ) => {
                JJ.coatColor = ZJ
              }
            },
            metadata: ZJ
          }, hW, SW), (0, EJ.h)(JJ, null, pe, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatColorTexture" in JJ,
              get: JJ => JJ.coatColorTexture,
              set: (JJ, ZJ) => {
                JJ.coatColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, RW, CW), (0, EJ.h)(JJ, null, qe, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatRoughness" in JJ,
              get: JJ => JJ.coatRoughness,
              set: (JJ, ZJ) => {
                JJ.coatRoughness = ZJ
              }
            },
            metadata: ZJ
          }, tW, gW), (0, EJ.h)(JJ, null, je, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatRoughnessTexture" in JJ,
              get: JJ => JJ.coatRoughnessTexture,
              set: (JJ, ZJ) => {
                JJ.coatRoughnessTexture = ZJ
              }
            },
            metadata: ZJ
          }, pW, qW), (0, EJ.h)(JJ, null, Ie, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatRoughnessAnisotropy" in JJ,
              get: JJ => JJ.coatRoughnessAnisotropy,
              set: (JJ, ZJ) => {
                JJ.coatRoughnessAnisotropy = ZJ
              }
            },
            metadata: ZJ
          }, jW, IW), (0, EJ.h)(JJ, null, we, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatRoughnessAnisotropyTexture" in JJ,
              get: JJ => JJ.coatRoughnessAnisotropyTexture,
              set: (JJ, ZJ) => {
                JJ.coatRoughnessAnisotropyTexture = ZJ
              }
            },
            metadata: ZJ
          }, wW, LW), (0, EJ.h)(JJ, null, Le, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatIor" in JJ,
              get: JJ => JJ.coatIor,
              set: (JJ, ZJ) => {
                JJ.coatIor = ZJ
              }
            },
            metadata: ZJ
          }, AW, bW), (0, EJ.h)(JJ, null, Ae, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatDarkening" in JJ,
              get: JJ => JJ.coatDarkening,
              set: (JJ, ZJ) => {
                JJ.coatDarkening = ZJ
              }
            },
            metadata: ZJ
          }, EW, HW), (0, EJ.h)(JJ, null, be, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "coatDarkeningTexture" in JJ,
              get: JJ => JJ.coatDarkeningTexture,
              set: (JJ, ZJ) => {
                JJ.coatDarkeningTexture = ZJ
              }
            },
            metadata: ZJ
          }, aW, vW), (0, EJ.h)(JJ, null, Ee, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzWeight" in JJ,
              get: JJ => JJ.fuzzWeight,
              set: (JJ, ZJ) => {
                JJ.fuzzWeight = ZJ
              }
            },
            metadata: ZJ
          }, zW, QW), (0, EJ.h)(JJ, null, He, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzWeightTexture" in JJ,
              get: JJ => JJ.fuzzWeightTexture,
              set: (JJ, ZJ) => {
                JJ.fuzzWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, VW, GW), (0, EJ.h)(JJ, null, ae, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzColor" in JJ,
              get: JJ => JJ.fuzzColor,
              set: (JJ, ZJ) => {
                JJ.fuzzColor = ZJ
              }
            },
            metadata: ZJ
          }, kW, dW), (0, EJ.h)(JJ, null, ve, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzColorTexture" in JJ,
              get: JJ => JJ.fuzzColorTexture,
              set: (JJ, ZJ) => {
                JJ.fuzzColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, MW, YW), (0, EJ.h)(JJ, null, ze, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzRoughness" in JJ,
              get: JJ => JJ.fuzzRoughness,
              set: (JJ, ZJ) => {
                JJ.fuzzRoughness = ZJ
              }
            },
            metadata: ZJ
          }, uW, OW), (0, EJ.h)(JJ, null, Qe, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "fuzzRoughnessTexture" in JJ,
              get: JJ => JJ.fuzzRoughnessTexture,
              set: (JJ, ZJ) => {
                JJ.fuzzRoughnessTexture = ZJ
              }
            },
            metadata: ZJ
          }, KW, lW), (0, EJ.h)(JJ, null, Ve, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryThinWalled" in JJ,
              get: JJ => JJ.geometryThinWalled,
              set: (JJ, ZJ) => {
                JJ.geometryThinWalled = ZJ
              }
            },
            metadata: ZJ
          }, NW, yW), (0, EJ.h)(JJ, null, Ge, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryNormalTexture" in JJ,
              get: JJ => JJ.geometryNormalTexture,
              set: (JJ, ZJ) => {
                JJ.geometryNormalTexture = ZJ
              }
            },
            metadata: ZJ
          }, DW, BW), (0, EJ.h)(JJ, null, ke, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryTangent" in JJ,
              get: JJ => JJ.geometryTangent,
              set: (JJ, ZJ) => {
                JJ.geometryTangent = ZJ
              }
            },
            metadata: ZJ
          }, rW, mW), (0, EJ.h)(JJ, null, de, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryTangentTexture" in JJ,
              get: JJ => JJ.geometryTangentTexture,
              set: (JJ, ZJ) => {
                JJ.geometryTangentTexture = ZJ
              }
            },
            metadata: ZJ
          }, fW, XW), (0, EJ.h)(JJ, null, Me, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryCoatNormalTexture" in JJ,
              get: JJ => JJ.geometryCoatNormalTexture,
              set: (JJ, ZJ) => {
                JJ.geometryCoatNormalTexture = ZJ
              }
            },
            metadata: ZJ
          }, UW, TW), (0, EJ.h)(JJ, null, Ye, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryCoatTangent" in JJ,
              get: JJ => JJ.geometryCoatTangent,
              set: (JJ, ZJ) => {
                JJ.geometryCoatTangent = ZJ
              }
            },
            metadata: ZJ
          }, oW, JP), (0, EJ.h)(JJ, null, ue, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryCoatTangentTexture" in JJ,
              get: JJ => JJ.geometryCoatTangentTexture,
              set: (JJ, ZJ) => {
                JJ.geometryCoatTangentTexture = ZJ
              }
            },
            metadata: ZJ
          }, ZP, cP), (0, EJ.h)(JJ, null, Oe, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryOpacity" in JJ,
              get: JJ => JJ.geometryOpacity,
              set: (JJ, ZJ) => {
                JJ.geometryOpacity = ZJ
              }
            },
            metadata: ZJ
          }, eP, sP), (0, EJ.h)(JJ, null, Ke, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryOpacityTexture" in JJ,
              get: JJ => JJ.geometryOpacityTexture,
              set: (JJ, ZJ) => {
                JJ.geometryOpacityTexture = ZJ
              }
            },
            metadata: ZJ
          }, nP, WP), (0, EJ.h)(JJ, null, le, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryThickness" in JJ,
              get: JJ => JJ.geometryThickness,
              set: (JJ, ZJ) => {
                JJ.geometryThickness = ZJ
              }
            },
            metadata: ZJ
          }, PP, xP), (0, EJ.h)(JJ, null, Ne, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "geometryThicknessTexture" in JJ,
              get: JJ => JJ.geometryThicknessTexture,
              set: (JJ, ZJ) => {
                JJ.geometryThicknessTexture = ZJ
              }
            },
            metadata: ZJ
          }, FP, iP), (0, EJ.h)(JJ, null, ye, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissionLuminance" in JJ,
              get: JJ => JJ.emissionLuminance,
              set: (JJ, ZJ) => {
                JJ.emissionLuminance = ZJ
              }
            },
            metadata: ZJ
          }, hP, SP), (0, EJ.h)(JJ, null, De, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissionColor" in JJ,
              get: JJ => JJ.emissionColor,
              set: (JJ, ZJ) => {
                JJ.emissionColor = ZJ
              }
            },
            metadata: ZJ
          }, RP, CP), (0, EJ.h)(JJ, null, Be, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissionColorTexture" in JJ,
              get: JJ => JJ.emissionColorTexture,
              set: (JJ, ZJ) => {
                JJ.emissionColorTexture = ZJ
              }
            },
            metadata: ZJ
          }, tP, gP), (0, EJ.h)(JJ, null, re, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmWeight" in JJ,
              get: JJ => JJ.thinFilmWeight,
              set: (JJ, ZJ) => {
                JJ.thinFilmWeight = ZJ
              }
            },
            metadata: ZJ
          }, pP, qP), (0, EJ.h)(JJ, null, me, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmWeightTexture" in JJ,
              get: JJ => JJ.thinFilmWeightTexture,
              set: (JJ, ZJ) => {
                JJ.thinFilmWeightTexture = ZJ
              }
            },
            metadata: ZJ
          }, jP, IP), (0, EJ.h)(JJ, null, fe, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmThickness" in JJ,
              get: JJ => JJ.thinFilmThickness,
              set: (JJ, ZJ) => {
                JJ.thinFilmThickness = ZJ
              }
            },
            metadata: ZJ
          }, wP, LP), (0, EJ.h)(JJ, null, Xe, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmThicknessMin" in JJ,
              get: JJ => JJ.thinFilmThicknessMin,
              set: (JJ, ZJ) => {
                JJ.thinFilmThicknessMin = ZJ
              }
            },
            metadata: ZJ
          }, AP, bP), (0, EJ.h)(JJ, null, Ue, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmThicknessTexture" in JJ,
              get: JJ => JJ.thinFilmThicknessTexture,
              set: (JJ, ZJ) => {
                JJ.thinFilmThicknessTexture = ZJ
              }
            },
            metadata: ZJ
          }, EP, HP), (0, EJ.h)(JJ, null, Te, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thinFilmIor" in JJ,
              get: JJ => JJ.thinFilmIor,
              set: (JJ, ZJ) => {
                JJ.thinFilmIor = ZJ
              }
            },
            metadata: ZJ
          }, aP, vP), (0, EJ.h)(JJ, null, oe, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ambientOcclusionTexture" in JJ,
              get: JJ => JJ.ambientOcclusionTexture,
              set: (JJ, ZJ) => {
                JJ.ambientOcclusionTexture = ZJ
              }
            },
            metadata: ZJ
          }, zP, QP), (0, EJ.h)(JJ, null, Zs, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: JJ => "directIntensity" in JJ,
              get: JJ => JJ.directIntensity,
              set: (JJ, ZJ) => {
                JJ.directIntensity = ZJ
              }
            },
            metadata: ZJ
          }, VP, GP), (0, EJ.h)(JJ, null, cs, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: JJ => "environmentIntensity" in JJ,
              get: JJ => JJ.environmentIntensity,
              set: (JJ, ZJ) => {
                JJ.environmentIntensity = ZJ
              }
            },
            metadata: ZJ
          }, kP, dP), (0, EJ.h)(JJ, null, es, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useSpecularWeightFromTextureAlpha" in JJ,
              get: JJ => JJ.useSpecularWeightFromTextureAlpha,
              set: (JJ, ZJ) => {
                JJ.useSpecularWeightFromTextureAlpha = ZJ
              }
            },
            metadata: ZJ
          }, MP, YP), (0, EJ.h)(JJ, null, ss, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: JJ => "forceAlphaTest" in JJ,
              get: JJ => JJ.forceAlphaTest,
              set: (JJ, ZJ) => {
                JJ.forceAlphaTest = ZJ
              }
            },
            metadata: ZJ
          }, uP, OP), (0, EJ.h)(JJ, null, ns, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alphaCutOff" in JJ,
              get: JJ => JJ.alphaCutOff,
              set: (JJ, ZJ) => {
                JJ.alphaCutOff = ZJ
              }
            },
            metadata: ZJ
          }, KP, lP), (0, EJ.h)(JJ, null, Ws, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useAmbientOcclusionFromMetallicTextureRed" in JJ,
              get: JJ => JJ.useAmbientOcclusionFromMetallicTextureRed,
              set: (JJ, ZJ) => {
                JJ.useAmbientOcclusionFromMetallicTextureRed = ZJ
              }
            },
            metadata: ZJ
          }, NP, yP), (0, EJ.h)(JJ, null, Ps, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useAmbientInGrayScale" in JJ,
              get: JJ => JJ.useAmbientInGrayScale,
              set: (JJ, ZJ) => {
                JJ.useAmbientInGrayScale = ZJ
              }
            },
            metadata: ZJ
          }, DP, BP), (0, EJ.h)(JJ, null, xs, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: JJ => "usePhysicalLightFalloff" in JJ,
              get: JJ => JJ.usePhysicalLightFalloff
            },
            metadata: ZJ
          }, null, ks), (0, EJ.h)(JJ, null, Fs, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useGLTFLightFalloff" in JJ,
              get: JJ => JJ.useGLTFLightFalloff
            },
            metadata: ZJ
          }, null, ks), (0, EJ.h)(JJ, null, is, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useObjectSpaceNormalMap" in JJ,
              get: JJ => JJ.useObjectSpaceNormalMap,
              set: (JJ, ZJ) => {
                JJ.useObjectSpaceNormalMap = ZJ
              }
            },
            metadata: ZJ
          }, rP, mP), (0, EJ.h)(JJ, null, hs, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useParallax" in JJ,
              get: JJ => JJ.useParallax,
              set: (JJ, ZJ) => {
                JJ.useParallax = ZJ
              }
            },
            metadata: ZJ
          }, fP, XP), (0, EJ.h)(JJ, null, Ss, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useParallaxOcclusion" in JJ,
              get: JJ => JJ.useParallaxOcclusion,
              set: (JJ, ZJ) => {
                JJ.useParallaxOcclusion = ZJ
              }
            },
            metadata: ZJ
          }, UP, TP), (0, EJ.h)(JJ, null, Rs, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: JJ => "parallaxScaleBias" in JJ,
              get: JJ => JJ.parallaxScaleBias,
              set: (JJ, ZJ) => {
                JJ.parallaxScaleBias = ZJ
              }
            },
            metadata: ZJ
          }, oP, Jx), (0, EJ.h)(JJ, null, Cs, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "disableLighting" in JJ,
              get: JJ => JJ.disableLighting,
              set: (JJ, ZJ) => {
                JJ.disableLighting = ZJ
              }
            },
            metadata: ZJ
          }, Zx, cx), (0, EJ.h)(JJ, null, ts, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: JJ => "forceIrradianceInFragment" in JJ,
              get: JJ => JJ.forceIrradianceInFragment,
              set: (JJ, ZJ) => {
                JJ.forceIrradianceInFragment = ZJ
              }
            },
            metadata: ZJ
          }, ex, sx), (0, EJ.h)(JJ, null, gs, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: JJ => "maxSimultaneousLights" in JJ,
              get: JJ => JJ.maxSimultaneousLights,
              set: (JJ, ZJ) => {
                JJ.maxSimultaneousLights = ZJ
              }
            },
            metadata: ZJ
          }, nx, Wx), (0, EJ.h)(JJ, null, ps, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "invertNormalMapX" in JJ,
              get: JJ => JJ.invertNormalMapX,
              set: (JJ, ZJ) => {
                JJ.invertNormalMapX = ZJ
              }
            },
            metadata: ZJ
          }, Px, xx), (0, EJ.h)(JJ, null, qs, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "invertNormalMapY" in JJ,
              get: JJ => JJ.invertNormalMapY,
              set: (JJ, ZJ) => {
                JJ.invertNormalMapY = ZJ
              }
            },
            metadata: ZJ
          }, Fx, ix), (0, EJ.h)(JJ, null, Is, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "twoSidedLighting" in JJ,
              get: JJ => JJ.twoSidedLighting,
              set: (JJ, ZJ) => {
                JJ.twoSidedLighting = ZJ
              }
            },
            metadata: ZJ
          }, hx, Sx), (0, EJ.h)(JJ, null, ws, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useAlphaFresnel" in JJ,
              get: JJ => JJ.useAlphaFresnel,
              set: (JJ, ZJ) => {
                JJ.useAlphaFresnel = ZJ
              }
            },
            metadata: ZJ
          }, Rx, Cx), (0, EJ.h)(JJ, null, Ls, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useLinearAlphaFresnel" in JJ,
              get: JJ => JJ.useLinearAlphaFresnel,
              set: (JJ, ZJ) => {
                JJ.useLinearAlphaFresnel = ZJ
              }
            },
            metadata: ZJ
          }, tx, gx), (0, EJ.h)(JJ, null, As, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "environmentBRDFTexture" in JJ,
              get: JJ => JJ.environmentBRDFTexture,
              set: (JJ, ZJ) => {
                JJ.environmentBRDFTexture = ZJ
              }
            },
            metadata: ZJ
          }, px, qx), (0, EJ.h)(JJ, null, bs, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: JJ => "forceNormalForward" in JJ,
              get: JJ => JJ.forceNormalForward,
              set: (JJ, ZJ) => {
                JJ.forceNormalForward = ZJ
              }
            },
            metadata: ZJ
          }, jx, Ix), (0, EJ.h)(JJ, null, Es, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: JJ => "enableSpecularAntiAliasing" in JJ,
              get: JJ => JJ.enableSpecularAntiAliasing,
              set: (JJ, ZJ) => {
                JJ.enableSpecularAntiAliasing = ZJ
              }
            },
            metadata: ZJ
          }, wx, Lx), (0, EJ.h)(JJ, null, Hs, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useHorizonOcclusion" in JJ,
              get: JJ => JJ.useHorizonOcclusion,
              set: (JJ, ZJ) => {
                JJ.useHorizonOcclusion = ZJ
              }
            },
            metadata: ZJ
          }, Ax, bx), (0, EJ.h)(JJ, null, as, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useRadianceOcclusion" in JJ,
              get: JJ => JJ.useRadianceOcclusion,
              set: (JJ, ZJ) => {
                JJ.useRadianceOcclusion = ZJ
              }
            },
            metadata: ZJ
          }, Ex, Hx), (0, EJ.h)(JJ, null, vs, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "unlit" in JJ,
              get: JJ => JJ.unlit,
              set: (JJ, ZJ) => {
                JJ.unlit = ZJ
              }
            },
            metadata: ZJ
          }, ax, vx), (0, EJ.h)(JJ, null, zs, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "applyDecalMapAfterDetailMap" in JJ,
              get: JJ => JJ.applyDecalMapAfterDetailMap,
              set: (JJ, ZJ) => {
                JJ.applyDecalMapAfterDetailMap = ZJ
              }
            },
            metadata: ZJ
          }, zx, Qx), (0, EJ.h)(JJ, null, Qs, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "debugMode" in JJ,
              get: JJ => JJ.debugMode,
              set: (JJ, ZJ) => {
                JJ.debugMode = ZJ
              }
            },
            metadata: ZJ
          }, Vx, Gx), (0, EJ.h)(JJ, null, Vs, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transparencyMode" in JJ,
              get: JJ => JJ.transparencyMode
            },
            metadata: ZJ
          }, null, ks), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ZJ
          })
        })(), JJ.SSS_QUALITY_LOW = 0, JJ.SSS_QUALITY_MEDIUM = 1, JJ.SSS_QUALITY_HIGH = 2, JJ._noiseTextures = {}, JJ.ForceGLSL = !1, JJ._ShaderLoader = new SZ.d((() => [Promise.all([cJ.e(636), cJ.e(699)]).then((() => cJ(65340))), Promise.all([cJ.e(641), cJ.e(637), cJ.e(698), cJ.e(703)]).then((() => cJ(65353)))]), (() => [Promise.all([cJ.e(655), cJ.e(657), cJ.e(702)]).then((() => cJ(65401))), Promise.all([cJ.e(655), cJ.e(658), cJ.e(701), cJ.e(704)]).then((() => cJ(65413)))])), JJ
      })(),
      oZ = !1;
    oZ || (oZ = !0, (0, mJ.g)(), (0, lZ.f)("BABYLON.OpenPBRMaterial", TZ));
    var Jc = cJ(38612);
    class Zc {
      constructor(JJ) {
        this.name = kZ.d.NAME_PROCEDURALTEXTURE, this.hg = JJ
      }
      register() {
        this.hg._beforeClearStage.registerStep(kZ.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.hg.proceduralTexturesEnabled) {
          bZ.h.StartPerformanceCounter("Procedural textures", this.hg.proceduralTextures.length > 0);
          for (let JJ = 0; JJ < this.hg.proceduralTextures.length; JJ++) {
            const ZJ = this.hg.proceduralTextures[JJ];
            ZJ._shouldRender() && ZJ.render()
          }
          bZ.h.EndPerformanceCounter("Procedural textures", this.hg.proceduralTextures.length > 0)
        }
      }
    }
    var cc = cJ(42286);
    let ec = (() => {
      var JJ;
      let ZJ, eJ, sJ, WJ, PJ, xJ = zJ.f,
        FJ = [],
        iJ = [],
        hJ = [],
        SJ = [],
        RJ = [],
        CJ = [],
        gJ = [],
        pJ = [],
        qJ = [];
      return JJ = class extends xJ {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(JJ, ZJ, cJ, eJ) {
          let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, eJ, !nJ), this.isEnabled = ((0, EJ.i)(this, FJ), (0, EJ.i)(this, iJ, !0)), this.autoClear = ((0, EJ.i)(this, hJ), (0, EJ.i)(this, SJ, !0)), this.onGenerated = (0, EJ.i)(this, RJ), this.onGeneratedObservable = new Jc.e, this.onBeforeGenerationObservable = new Jc.e, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, EJ.i)(this, CJ, void 0), this._drawWrapper = (0, EJ.i)(this, gJ), this._textures = {}, this._size = (0, EJ.i)(this, pJ, void 0), this._textureType = (0, EJ.i)(this, qJ), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === sJ || sJ instanceof zJ.f ? (this._options = {}, this._fallbackTexture = sJ) : (this._options = sJ, this._fallbackTexture = sJ.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let xJ = (eJ = this.rM() || tJ.d.LastCreatedScene)._getComponent(kZ.d.NAME_PROCEDURALTEXTURE);
          xJ || (xJ = new Zc(eJ), eJ.aeJ(xJ)), this._options.skipSceneRegistration || eJ.proceduralTextures.push(this), this._fullEngine = eJ.TC(), this.name = JJ, this.isRenderTarget = !0, this._size = ZJ, this._textureType = PJ, this._generateMipMaps = nJ, this._drawWrapper = new cc.d(this._fullEngine), this.setFragment(cJ);
          const jJ = this._createRtWrapper(WJ, ZJ, nJ, PJ);
          this._texture = jJ.texture;
          const IJ = [];
          IJ.push(1, 1), IJ.push(-1, 1), IJ.push(-1, -1), IJ.push(1, -1), this._vertexBuffers[OJ.j.PositionKind] = new OJ.j(this._fullEngine, IJ, OJ.j.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(JJ, ZJ, cJ, eJ) {
          return JJ ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(ZJ, {
            generateMipMaps: cJ,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: eJ,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(ZJ, {
            generateMipMaps: cJ,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: eJ,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(JJ) {
          this._drawWrapper.effect = JJ
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((JJ => {
            this._contentData = this.readPixels(0, 0, JJ), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const JJ = this._fullEngine,
            ZJ = [];
          ZJ.push(0), ZJ.push(1), ZJ.push(2), ZJ.push(0), ZJ.push(2), ZJ.push(3), this._indexBuffer = JJ.createIndexBuffer(ZJ)
        }
        _rebuild() {
          const JJ = this._vertexBuffers[OJ.j.PositionKind];
          JJ && JJ._rebuild(), this._createIndexBuffer(), this.refreshRate === EZ.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = EZ.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(JJ) {
          if (this.isReady()) return void JJ(this);
          const ZJ = this.getEffect();
          ZJ && ZJ.executeWhenCompiled((() => {
            JJ(this)
          }))
        }
        isReady() {
          const JJ = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const ZJ = this._getDefines();
          if (this._drawWrapper.effect && ZJ === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const eJ = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== ZJ && (this._cachedDefines = ZJ, this._drawWrapper.effect = JJ.createEffect(eJ, [OJ.j.PositionKind], this._uniforms, this._samplers, ZJ, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([cJ.e(707).then((() => cJ(65470))), this._options.extraInitializationsAsync()]) : await Promise.all([cJ.e(708).then((() => cJ(65479))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await cJ.e(707).then((() => cJ(65470))) : await cJ.e(708).then((() => cJ(65479)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(JJ) {
          this._fragment = JJ
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(JJ) {
          this._refreshRate = JJ, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(JJ, ZJ) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const cJ = this._texture.isCube;
          this._rtWrapper.dispose();
          const eJ = this._createRtWrapper(cJ, JJ, ZJ, this._textureType);
          this._texture = eJ.texture, this._size = JJ, this._generateMipMaps = ZJ
        }
        _checkUniform(JJ) {
          -1 === this._uniforms.indexOf(JJ) && this._uniforms.push(JJ)
        }
        setTexture(JJ, ZJ) {
          return -1 === this._samplers.indexOf(JJ) && this._samplers.push(JJ), this._textures[JJ] = ZJ, this
        }
        setFloat(JJ, ZJ) {
          return this._checkUniform(JJ), this._floats[JJ] = ZJ, this
        }
        setInt(JJ, ZJ) {
          return this._checkUniform(JJ), this._ints[JJ] = ZJ, this
        }
        setFloats(JJ, ZJ) {
          return this._checkUniform(JJ), this._floatsArrays[JJ] = ZJ, this
        }
        setColor3(JJ, ZJ) {
          return this._checkUniform(JJ), this._colors3[JJ] = ZJ, this
        }
        setColor4(JJ, ZJ) {
          return this._checkUniform(JJ), this._colors4[JJ] = ZJ, this
        }
        setVector2(JJ, ZJ) {
          return this._checkUniform(JJ), this._vectors2[JJ] = ZJ, this
        }
        setVector3(JJ, ZJ) {
          return this._checkUniform(JJ), this._vectors3[JJ] = ZJ, this
        }
        setVector4(JJ, ZJ) {
          return this._checkUniform(JJ), this._vectors4[JJ] = ZJ, this
        }
        setMatrix(JJ, ZJ) {
          return this._checkUniform(JJ), this._matrices[JJ] = ZJ, this
        }
        render(JJ) {
          const ZJ = this.rM();
          if (!ZJ) return;
          const cJ = this._fullEngine;
          if (cJ.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), cJ.setState(!1), !this.nodeMaterialSource) {
            for (const JJ in this._textures) this._drawWrapper.effect.setTexture(JJ, this._textures[JJ]);
            for (const JJ in this._ints) this._drawWrapper.effect.setInt(JJ, this._ints[JJ]);
            for (const JJ in this._floats) this._drawWrapper.effect.setFloat(JJ, this._floats[JJ]);
            for (const JJ in this._floatsArrays) this._drawWrapper.effect.setArray(JJ, this._floatsArrays[JJ]);
            for (const JJ in this._colors3) this._drawWrapper.effect.setColor3(JJ, this._colors3[JJ]);
            for (const JJ in this._colors4) {
              const ZJ = this._colors4[JJ];
              this._drawWrapper.effect.setFloat4(JJ, ZJ.r, ZJ.g, ZJ.b, ZJ.a)
            }
            for (const JJ in this._vectors2) this._drawWrapper.effect.setVector2(JJ, this._vectors2[JJ]);
            for (const JJ in this._vectors3) this._drawWrapper.effect.setVector3(JJ, this._vectors3[JJ]);
            for (const JJ in this._vectors4) this._drawWrapper.effect.setVector4(JJ, this._vectors4[JJ]);
            for (const JJ in this._matrices) this._drawWrapper.effect.setMatrix(JJ, this._matrices[JJ])
          }
          if (!this._texture || !this._rtWrapper) return;
          cJ._enableGPUDebugMarkers && cJ._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const eJ = cJ.currentViewport;
          if (this.isCube)
            for (let sJ = 0; sJ < 6; sJ++) cJ.bindFramebuffer(this._rtWrapper, sJ, void 0, void 0, !0), cJ.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", sJ), this.autoClear && cJ.clear(ZJ.clearColor, !0, !1, !1), cJ.drawElementsType(nJ.b.TriangleFillMode, 0, 6), cJ.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let JJ = 1;
            this._rtWrapper.is3D ? JJ = this._rtWrapper.depth : this._rtWrapper.is2DArray && (JJ = this._rtWrapper.layers);
            for (let eJ = 0; eJ < JJ; eJ++) {
              if (cJ.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, eJ), cJ.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== JJ ? eJ / (JJ - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", eJ);
                for (const JJ in this._textures) this._drawWrapper.effect.setTexture(JJ, this._textures[JJ])
              }
              this.autoClear && cJ.clear(ZJ.clearColor, !0, !1, !1), cJ.drawElementsType(nJ.b.TriangleFillMode, 0, 6), cJ.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          eJ && cJ.setViewport(eJ), this.isCube && cJ.generateMipMapsForCubemap(this._texture, !0), cJ._enableGPUDebugMarkers && cJ._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const ZJ = this.getSize(),
            cJ = new JJ(this.name, ZJ.width, this._fragment, this.rM(), this._fallbackTexture, this._generateMipMaps);
          return cJ.hasAlpha = this.hasAlpha, cJ.level = this.level, cJ.coordinatesMode = this.coordinatesMode, cJ
        }
        dispose() {
          const JJ = this.rM();
          if (!JJ) return;
          const ZJ = JJ.proceduralTextures.indexOf(this);
          ZJ >= 0 && JJ.proceduralTextures.splice(ZJ, 1);
          const cJ = this._vertexBuffers[OJ.j.PositionKind];
          cJ && (cJ.dispose(), this._vertexBuffers[OJ.j.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const cJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(xJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, HJ.I)()], eJ = [(0, HJ.I)()], sJ = [(0, HJ.I)()], WJ = [(0, HJ.I)()], PJ = [(0, HJ.I)()], (0, EJ.h)(JJ, null, PJ, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: JJ => "refreshRate" in JJ,
            get: JJ => JJ.refreshRate
          },
          metadata: cJ
        }, null, FJ), (0, EJ.h)(null, null, ZJ, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: cJ
        }, iJ, hJ), (0, EJ.h)(null, null, eJ, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: JJ => "autoClear" in JJ,
            get: JJ => JJ.autoClear,
            set: (JJ, ZJ) => {
              JJ.autoClear = ZJ
            }
          },
          metadata: cJ
        }, SJ, RJ), (0, EJ.h)(null, null, sJ, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_generateMipMaps" in JJ,
            get: JJ => JJ._generateMipMaps,
            set: (JJ, ZJ) => {
              JJ._generateMipMaps = ZJ
            }
          },
          metadata: cJ
        }, CJ, gJ), (0, EJ.h)(null, null, WJ, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_size" in JJ,
            get: JJ => JJ._size,
            set: (JJ, ZJ) => {
              JJ._size = ZJ
            }
          },
          metadata: cJ
        }, pJ, qJ), cJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cJ
        })
      })(), JJ
    })();

    function sc(JJ) {
      return "texture" in JJ
    }

    function nc(JJ) {
      return "value" in JJ
    }
    async function Wc(JJ, ZJ, eJ) {
      const sJ = [ZJ.red, ZJ.green, ZJ.blue, ZJ.alpha],
        nJ = [],
        WJ = [];
      for (let cJ = 0; cJ < 4; cJ++) {
        const JJ = sJ[cJ];
        if (JJ)
          if (sc(JJ)) {
            if (JJ.sourceChannel < 0 || JJ.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let ZJ = nJ.indexOf(JJ.texture); - 1 === ZJ && (ZJ = nJ.length, nJ.push(JJ.texture)), WJ[cJ] = ZJ
          } else {
            if (!nc(JJ)) throw new Error("Invalid channel input configuration");
            if (JJ.value < 0 || JJ.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            WJ[cJ] = -1
          }
        else WJ[cJ] = -1
      }
      let PJ = ZJ.outputSize;
      if (!PJ && nJ.length > 0) {
        let JJ = 0;
        for (const ZJ of nJ) {
          const cJ = ZJ.getSize(),
            eJ = Math.max(cJ.width, cJ.height);
          eJ > JJ && (JJ = eJ, PJ = cJ.width === cJ.height ? JJ : cJ)
        }
      }
      PJ = PJ || 512;
      const xJ = [],
        FJ = new Set;
      for (let cJ = 0; cJ < 4; cJ++) {
        const JJ = sJ[cJ],
          ZJ = ["RED", "GREEN", "BLUE", "ALPHA"][cJ];
        if (JJ && sc(JJ)) {
          xJ.push(`${ZJ}_FROM_TEXTURE`);
          const JJ = WJ[cJ];
          FJ.add(JJ)
        }
      }
      FJ.forEach((JJ => {
        xJ.push(`USE_TEXTURE${JJ}`)
      }));
      const iJ = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: eJ.TC().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            eJ.TC().isWebGPU ? await Promise.all([cJ.e(705).then((() => cJ(65456)))]) : await Promise.all([cJ.e(706).then((() => cJ(65461)))])
          },
          skipSceneRegistration: !0
        },
        hJ = new ec(JJ, PJ, "textureMerger", eJ, iJ);
      hJ.refreshRate = -1, hJ.defines = xJ.length > 0 ? "#define " + xJ.join("\n#define ") + "\n" : "";
      for (let cJ = 0; cJ < nJ.length; cJ++) SJ = nJ[cJ], (RJ = hJ).uOffset = SJ.uOffset, RJ.vOffset = SJ.vOffset, RJ.uScale = SJ.uScale, RJ.vScale = SJ.vScale, RJ.uAng = SJ.uAng, RJ.vAng = SJ.vAng, RJ.wAng = SJ.wAng, RJ.uRotationCenter = SJ.uRotationCenter, RJ.vRotationCenter = SJ.vRotationCenter, hJ.setTexture(`inputTexture${cJ}`, nJ[cJ]);
      var SJ, RJ;
      for (let cJ = 0; cJ < 4; cJ++) {
        const JJ = sJ[cJ],
          ZJ = ["red", "green", "blue", "alpha"][cJ];
        if (JJ && sc(JJ)) {
          const eJ = WJ[cJ];
          hJ.setInt(`${ZJ}TextureIndex`, eJ), hJ.setInt(`${ZJ}SourceChannel`, JJ.sourceChannel)
        } else {
          let eJ;
          eJ = JJ && nc(JJ) ? JJ.value : 3 === cJ ? 1 : 0, hJ.setFloat(`${ZJ}ConstantValue`, eJ)
        }
      }
      return await new Promise(((JJ, ZJ) => {
        hJ.executeWhenReady((() => {
          try {
            hJ.render(), JJ(hJ)
          } catch (cJ) {
            ZJ(cJ instanceof Error ? cJ : new Error(String(cJ)))
          }
        }))
      }))
    }

    function Pc(JJ, ZJ) {
      return {
        texture: JJ,
        sourceChannel: ZJ
      }
    }

    function xc(JJ) {
      return {
        value: JJ
      }
    }

    function Fc(JJ, ZJ, cJ, eJ) {
      return {
        red: JJ,
        green: ZJ,
        blue: cJ,
        alpha: eJ
      }
    }
    var ic = cJ(41788),
      hc = cJ(41886),
      Sc = cJ(38599),
      Rc = cJ(41934),
      Cc = cJ(41874);
    class tc {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class gc extends ic.e {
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
        return !!this._options?.enableMultiview || this.Vt > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new tc;
        super(null), void 0 === JJ.deterministicLockstep && (JJ.deterministicLockstep = !1), void 0 !== JJ.timeStep && (this._timeStep = JJ.timeStep), void 0 === JJ.lockstepMaxSteps && (JJ.lockstepMaxSteps = 4), this._options = JJ, Sc.d.SetMatrixPrecision(!!JJ.useHighPrecisionMatrix), this._caps = {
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
        }, JJ.enableMultiview && (this._caps.multiview = {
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
        }, JJ.renderingCanvas && (this._renderingCanvas = JJ.renderingCanvas), aJ.b.Log(`Babylon.js v${ic.e.Version} - Null engine`);
        const ZJ = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (ZJ.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (ZJ.Blob = function() {})
      }
      createVertexBuffer(JJ) {
        const ZJ = new hc.c;
        return ZJ.references = 1, ZJ
      }
      createIndexBuffer(JJ) {
        const ZJ = new hc.c;
        return ZJ.references = 1, ZJ
      }
      clear(JJ, ZJ, cJ) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(JJ, ZJ, cJ) {
        this._cachedViewport = JJ
      }
      createUniformBuffer(JJ) {
        const ZJ = new hc.c;
        return ZJ.references = 1, ZJ.tS = JJ instanceof Array ? JJ.length * Float32Array.BYTES_PER_ELEMENT : JJ.byteLength, ZJ
      }
      createDynamicUniformBuffer(JJ) {
        return this.createUniformBuffer(JJ)
      }
      updateUniformBuffer(JJ, ZJ, cJ, eJ) {}
      bindUniformBufferBase(JJ, ZJ, cJ) {}
      bindUniformBlock(JJ, ZJ, cJ) {}
      createShaderProgram(JJ, ZJ, cJ, eJ, sJ) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(JJ, ZJ) {
        return []
      }
      getAttributes(JJ, ZJ) {
        return []
      }
      bindSamplers(JJ) {
        this._currentEffect = null
      }
      enableEffect(JJ) {
        JJ = null !== JJ && (0, Cc.d)(JJ) ? JJ.effect : JJ, this._currentEffect = JJ, JJ && (JJ.onBind && JJ.onBind(JJ), JJ._onBindObservable && JJ._onBindObservable.notifyObservers(JJ))
      }
      setStateCullFaceType(JJ, ZJ) {}
      setState(JJ) {}
      setIntArray(JJ, ZJ) {
        return !0
      }
      setIntArray2(JJ, ZJ) {
        return !0
      }
      setIntArray3(JJ, ZJ) {
        return !0
      }
      setIntArray4(JJ, ZJ) {
        return !0
      }
      setFloatArray(JJ, ZJ) {
        return !0
      }
      setFloatArray2(JJ, ZJ) {
        return !0
      }
      setFloatArray3(JJ, ZJ) {
        return !0
      }
      setFloatArray4(JJ, ZJ) {
        return !0
      }
      setArray(JJ, ZJ) {
        return !0
      }
      setArray2(JJ, ZJ) {
        return !0
      }
      setArray3(JJ, ZJ) {
        return !0
      }
      setArray4(JJ, ZJ) {
        return !0
      }
      setMatrices(JJ, ZJ) {
        return !0
      }
      setMatrix3x3(JJ, ZJ) {
        return !0
      }
      setMatrix2x2(JJ, ZJ) {
        return !0
      }
      setFloat(JJ, ZJ) {
        return !0
      }
      setFloat2(JJ, ZJ, cJ) {
        return !0
      }
      setFloat3(JJ, ZJ, cJ, eJ) {
        return !0
      }
      setBool(JJ, ZJ) {
        return !0
      }
      setFloat4(JJ, ZJ, cJ, eJ, sJ) {
        return !0
      }
      setAlphaMode(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[cJ] !== JJ && (this.alphaState.setAlphaBlend(0 !== JJ, 0), ZJ || this.setDepthWrite(0 === JJ), this._alphaMode[cJ] = JJ)
      }
      bindBuffers(JJ, ZJ, cJ) {}
      wipeCaches(JJ) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, JJ && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(JJ, ZJ, cJ, eJ) {}
      drawElementsType(JJ, ZJ, cJ, eJ) {}
      drawArraysType(JJ, ZJ, cJ, eJ) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(JJ) {}
      createTexture(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          WJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          PJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const xJ = new HZ.d(this, 1),
          FJ = String(JJ);
        return xJ.url = FJ, xJ.generateMipMaps = !ZJ, xJ.samplingMode = sJ, xJ.invertY = cJ, xJ.baseWidth = this._options.textureSize, xJ.baseHeight = this._options.textureSize, xJ.width = this._options.textureSize, xJ.height = this._options.textureSize, PJ && (xJ.format = PJ), WJ && (xJ._buffer = WJ), xJ.isReady = !0, nJ && setTimeout((() => {
          nJ(xJ)
        })), this._internalTexturesCache.push(xJ), xJ
      }
      _createHardwareRenderTargetWrapper(JJ, ZJ, cJ) {
        const eJ = new Rc.c(JJ, ZJ, cJ, this);
        return this._renderTargetWrapperCache.push(eJ), eJ
      }
      createRenderTargetTexture(JJ, ZJ) {
        const cJ = this._createHardwareRenderTargetWrapper(!1, !1, JJ),
          eJ = {};
        void 0 !== ZJ && "object" === typeof ZJ ? (eJ.generateMipMaps = ZJ.generateMipMaps, eJ.generateDepthBuffer = void 0 === ZJ.generateDepthBuffer || ZJ.generateDepthBuffer, eJ.generateStencilBuffer = eJ.generateDepthBuffer && ZJ.generateStencilBuffer, eJ.type = void 0 === ZJ.type ? 0 : ZJ.type, eJ.samplingMode = void 0 === ZJ.samplingMode ? 3 : ZJ.samplingMode) : (eJ.generateMipMaps = ZJ, eJ.generateDepthBuffer = !0, eJ.generateStencilBuffer = !1, eJ.type = 0, eJ.samplingMode = 3);
        const sJ = new HZ.d(this, 5);
        cJ.setTexture(sJ);
        const nJ = JJ.width || JJ,
          WJ = JJ.height || JJ;
        return cJ._generateDepthBuffer = eJ.generateDepthBuffer, cJ._generateStencilBuffer = !!eJ.generateStencilBuffer, sJ.baseWidth = nJ, sJ.baseHeight = WJ, sJ.width = nJ, sJ.height = WJ, sJ.isReady = !0, sJ.samples = 1, sJ.generateMipMaps = !!eJ.generateMipMaps, sJ.samplingMode = eJ.samplingMode, sJ.type = eJ.type, this._internalTexturesCache.push(sJ), cJ
      }
      createMultiviewRenderTargetTexture(JJ, ZJ) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const cJ = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: JJ,
            height: ZJ
          }),
          eJ = new HZ.d(this, 5, !0);
        return eJ.baseWidth = JJ, eJ.baseHeight = ZJ, eJ.width = JJ, eJ.height = ZJ, eJ.isMultiview = !0, eJ.isReady = !0, eJ.format = 5, eJ.samples = 1, cJ.setTextures(eJ), cJ
      }
      bindMultiviewFramebuffer(JJ) {
        this.bindFramebuffer(JJ, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(JJ, ZJ) {
        const cJ = this._createHardwareRenderTargetWrapper(!1, !0, JJ),
          eJ = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...ZJ
          };
        eJ.generateStencilBuffer = eJ.generateDepthBuffer && eJ.generateStencilBuffer, (1 !== eJ.type || this._caps.textureFloatLinearFiltering) && (2 !== eJ.type || this._caps.textureHalfFloatLinearFiltering) || (eJ.samplingMode = 1), cJ._generateDepthBuffer = eJ.generateDepthBuffer, cJ._generateStencilBuffer = !!eJ.generateStencilBuffer;
        const sJ = new HZ.d(this, 5);
        return sJ.baseWidth = JJ, sJ.baseHeight = JJ, sJ.width = JJ, sJ.height = JJ, sJ.isReady = !0, sJ.isCube = !0, sJ.samples = 1, sJ.generateMipMaps = !!eJ.generateMipMaps, sJ.samplingMode = eJ.samplingMode, sJ.type = eJ.type, this._internalTexturesCache.push(sJ), cJ
      }
      updateTextureSamplingMode(JJ, ZJ) {
        ZJ.samplingMode = JJ
      }
      createRawTexture(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          FJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const iJ = new HZ.d(this, 3);
        return iJ.baseWidth = ZJ, iJ.baseHeight = cJ, iJ.width = ZJ, iJ.height = cJ, iJ.format = eJ, iJ.generateMipMaps = sJ, iJ.samplingMode = WJ, iJ.invertY = nJ, iJ._compression = PJ, iJ.type = xJ, iJ._useSRGBBuffer = FJ, this._doNotHandleContextLost || (iJ._bufferView = JJ), iJ
      }
      updateRawTexture(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        JJ && (JJ._bufferView = ZJ, JJ.format = cJ, JJ.invertY = eJ, JJ._compression = sJ, JJ.type = nJ, JJ._useSRGBBuffer = WJ)
      }
      bindFramebuffer(JJ, ZJ, cJ, eJ, sJ) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = JJ, this._currentFramebuffer = null, this._cachedViewport && !sJ && this.setViewport(this._cachedViewport, cJ, eJ)
      }
      unBindFramebuffer(JJ) {
        let ZJ = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, ZJ && ZJ(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(JJ) {
        const ZJ = new hc.c;
        return ZJ.references = 1, ZJ.tS = 1, ZJ
      }
      updateDynamicTexture(JJ, ZJ, cJ) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(JJ) {}
      updateDynamicIndexBuffer(JJ, ZJ) {}
      updateDynamicVertexBuffer(JJ, ZJ, cJ, eJ) {}
      _bindTextureDirectly(JJ, ZJ) {
        return this._boundTexturesCache[this._activeChannel] !== ZJ && (this._boundTexturesCache[this._activeChannel] = ZJ, !0)
      }
      _bindTexture(JJ, ZJ) {
        JJ < 0 || this._bindTextureDirectly(0, ZJ)
      }
      _deleteBuffer(JJ) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(JJ) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(JJ, ZJ, cJ, eJ, sJ) {}
      _uploadDataToTextureDirectly(JJ, ZJ) {}
      _uploadArrayBufferViewToTexture(JJ, ZJ) {}
      _uploadImageToTexture(JJ, ZJ) {}
    }
    cJ(41984), cJ(42022), cJ(41979);
    async function pc(JJ) {
      const ZJ = JJ.getInternalTexture();
      if (!ZJ || 1 !== ZJ.source) return null;
      if (ZJ.invertY) {
        const ZJ = JJ.rM()?.TC();
        if (!(ZJ instanceof gc)) return null
      }
      const cJ = ZJ._buffer;
      let eJ, nJ = JJ.mimeType;
      try {
        cJ ? ArrayBuffer.isView(cJ) ? eJ = cJ.buffer.slice(cJ.byteOffset, cJ.byteOffset + cJ.byteLength) : cJ instanceof ArrayBuffer ? eJ = cJ : cJ instanceof Blob ? (eJ = await cJ.arrayBuffer(), nJ = cJ.type || nJ) : "string" === typeof cJ ? (eJ = await sJ.Tools.LoadFileAsync(cJ), nJ = (0, xJ.d)(cJ) || nJ) : "undefined" !== typeof HTMLImageElement && cJ instanceof HTMLImageElement && (eJ = await sJ.Tools.LoadFileAsync(cJ.src), nJ = (0, xJ.d)(cJ.src) || nJ) : (eJ = await sJ.Tools.LoadFileAsync(ZJ.url), nJ = (0, xJ.d)(ZJ.url) || nJ)
      } catch {
        return null
      }
      if (eJ && !nJ && ZJ.url) {
        const JJ = ZJ.url.match(/^data:([^;,]+)/);
        nJ = JJ ? JJ[1] : (0, xJ.d)(ZJ.url)
      }
      return eJ && nJ ? {
        data: eJ,
        mimeType: nJ
      } : null
    }
    const qc = 1e-6,
      jc = new gJ.Color3(.04, .04, .04),
      Ic = 1024,
      wc = gJ.Color3.White(),
      Lc = gJ.Color3.BlackReadOnly;

    function Ac(JJ) {
      switch (JJ) {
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

    function bc(JJ, ZJ, cJ) {
      if (ZJ < jc.r) return 0;
      const eJ = jc.r,
        sJ = JJ * cJ / (1 - jc.r) + ZJ - 2 * jc.r,
        nJ = sJ * sJ - 4 * eJ * (jc.r - ZJ);
      return jJ.Clamp((-sJ + Math.sqrt(nJ)) / (2 * eJ), 0, 1)
    }

    function Ec(JJ) {
      const ZJ = JJ.diffuseColor.toLinearSpace(JJ.rM().TC().useExactSrgbConversions).scale(.5),
        cJ = JJ.alpha,
        eJ = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new uJ.n(0, 1),
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uJ.n(0, .1),
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uJ.n(0, .1),
            sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new uJ.n(1300, .1);
          return function(JJ, ZJ, cJ, eJ, sJ) {
            return (1 - JJ) * (1 - JJ) * (1 - JJ) * ZJ + 3 * (1 - JJ) * (1 - JJ) * JJ * cJ + 3 * (1 - JJ) * JJ * JJ * eJ + JJ * JJ * JJ * sJ
          }(Math.pow(JJ / sJ.x, .333333), ZJ.y, cJ.y, eJ.y, sJ.y)
        }(jJ.Clamp(JJ.specularPower, 0, Ic));
      return {
        baseColorFactor: [ZJ.r, ZJ.g, ZJ.b, cJ],
        metallicFactor: 0,
        roughnessFactor: eJ
      }
    }

    function Hc(JJ, ZJ) {
      ZJ.needAlphaBlending() ? JJ.alphaMode = "BLEND" : ZJ.needAlphaTesting() && (JJ.alphaMode = "MASK", JJ.alphaCutoff = ZJ.alphaCutOff)
    }

    function ac(JJ, ZJ, cJ) {
      const eJ = new Uint8Array(JJ * ZJ * 4);
      for (let sJ = 0; sJ < eJ.length; sJ += 4) eJ[sJ] = eJ[sJ + 1] = eJ[sJ + 2] = eJ[sJ + 3] = 255;
      return LJ.e.CreateRGBATexture(eJ, JJ, ZJ, cJ)
    }

    function vc(JJ) {
      if (JJ instanceof Uint8Array) {
        const ZJ = JJ.length,
          cJ = new Float32Array(JJ.length);
        for (let eJ = 0; eJ < ZJ; ++eJ) cJ[eJ] = JJ[eJ] / 255;
        return cJ
      }
      if (JJ instanceof Float32Array) return JJ;
      throw new Error("Unsupported pixel format!")
    }
    class zc {
      constructor(JJ) {
        this._exporter = JJ, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(JJ) {
        return JJ ? this._textureMap.get(JJ.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(JJ, ZJ) {
        const cJ = Ec(JJ),
          eJ = {
            name: JJ.name
          };
        if (null == JJ.backFaceCulling || JJ.backFaceCulling || (JJ.twoSidedLighting || sJ.Tools.Warn(JJ.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), eJ.doubleSided = !0), ZJ) {
          const ZJ = [],
            sJ = JJ.diffuseTexture;
          sJ && ZJ.push(this.exportTextureAsync(sJ).then((JJ => {
            JJ && (cJ.baseColorTexture = JJ)
          })));
          const nJ = JJ.bumpTexture;
          nJ && ZJ.push(this.exportTextureAsync(nJ).then((JJ => {
            JJ && (eJ.normalTexture = JJ, 1 !== nJ.level && (eJ.normalTexture.scale = nJ.level))
          })));
          const WJ = JJ.emissiveTexture;
          WJ && (eJ.emissiveFactor = [1, 1, 1], ZJ.push(this.exportTextureAsync(WJ).then((JJ => {
            JJ && (eJ.emissiveTexture = JJ)
          }))));
          const PJ = JJ.ambientTexture;
          PJ && ZJ.push(this.exportTextureAsync(PJ).then((JJ => {
            if (JJ) {
              const ZJ = {
                index: JJ.index
              };
              eJ.occlusionTexture = ZJ
            }
          }))), ZJ.length > 0 && (this._exporter._materialNeedsUVsSet.add(JJ), await Promise.all(ZJ))
        }(JJ.alpha < 1 || JJ.opacityTexture) && (JJ.alphaMode === AJ.e.ALPHA_COMBINE ? eJ.alphaMode = "BLEND" : sJ.Tools.Warn(JJ.name + ": glTF 2.0 does not support alpha mode: " + JJ.alphaMode.toString())), JJ.emissiveColor && !JJ.emissiveColor.equalsWithEpsilon(Lc, qc) && (eJ.emissiveFactor = JJ.emissiveColor.gsJ()), eJ.pbrMetallicRoughness = cJ, Hc(eJ, JJ), await this._finishMaterialAsync(eJ, JJ);
        const nJ = this._exporter._materials;
        return nJ.push(eJ), nJ.length - 1
      }
      async _finishMaterialAsync(JJ, ZJ) {
        const cJ = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", JJ, ZJ),
          eJ = [];
        for (const sJ of cJ) eJ.push(this.exportTextureAsync(sJ));
        await Promise.all(eJ), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", JJ, ZJ)
      }
      _resizeTexturesToSameDimensions(JJ, ZJ, cJ) {
        const eJ = JJ ? JJ.getSize() : {
            width: 0,
            height: 0
          },
          sJ = ZJ ? ZJ.getSize() : {
            width: 0,
            height: 0
          };
        let nJ, WJ;
        return eJ.width < sJ.width ? (nJ = JJ && JJ instanceof wJ.d ? IJ.i.CreateResizedCopy(JJ, sJ.width, sJ.height, !0) : ac(sJ.width, sJ.height, cJ), WJ = ZJ) : eJ.width > sJ.width ? (WJ = ZJ && ZJ instanceof wJ.d ? IJ.i.CreateResizedCopy(ZJ, eJ.width, eJ.height, !0) : ac(eJ.width, eJ.height, cJ), nJ = JJ) : (nJ = JJ, WJ = ZJ), {
          texture1: nJ,
          texture2: WJ
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(JJ, ZJ, cJ) {
        const eJ = new Array;
        if (!JJ && !ZJ) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const sJ = JJ ? JJ.rM() : ZJ ? ZJ.rM() : null;
        if (sJ) {
          const nJ = this._resizeTexturesToSameDimensions(JJ, ZJ, sJ),
            WJ = nJ.texture1?.getSize();
          let PJ, xJ;
          const FJ = WJ.width,
            iJ = WJ.height,
            hJ = await nJ.texture1.readPixels(),
            SJ = await nJ.texture2.readPixels();
          if (!hJ) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (PJ = vc(hJ), !SJ) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          xJ = vc(SJ);
          const RJ = xJ.byteLength,
            CJ = new Uint8Array(RJ),
            tJ = new Uint8Array(RJ),
            pJ = 4,
            qJ = new gJ.Color3(0, 0, 0);
          let jJ = 0,
            IJ = 0;
          for (let JJ = 0; JJ < iJ; ++JJ)
            for (let ZJ = 0; ZJ < FJ; ++ZJ) {
              const eJ = (FJ * JJ + ZJ) * pJ,
                WJ = {
                  diffuseColor: new gJ.Color3(PJ[eJ], PJ[eJ + 1], PJ[eJ + 2]).toLinearSpace(sJ.TC().useExactSrgbConversions).multiply(cJ.diffuseColor),
                  specularColor: new gJ.Color3(xJ[eJ], xJ[eJ + 1], xJ[eJ + 2]).toLinearSpace(sJ.TC().useExactSrgbConversions).multiply(cJ.specularColor),
                  glossiness: xJ[eJ + 3] * cJ.glossiness
                },
                iJ = this._convertSpecularGlossinessToMetallicRoughness(WJ);
              qJ.r = Math.max(qJ.r, iJ.baseColor.r), qJ.g = Math.max(qJ.g, iJ.baseColor.g), qJ.b = Math.max(qJ.b, iJ.baseColor.b), jJ = Math.max(jJ, iJ.metallic), IJ = Math.max(IJ, iJ.roughness), tJ[eJ] = 255 * iJ.baseColor.r, tJ[eJ + 1] = 255 * iJ.baseColor.g, tJ[eJ + 2] = 255 * iJ.baseColor.b, tJ[eJ + 3] = nJ.texture1.hasAlpha ? 255 * PJ[eJ + 3] : 255, CJ[eJ] = 0, CJ[eJ + 1] = 255 * iJ.roughness, CJ[eJ + 2] = 255 * iJ.metallic, CJ[eJ + 3] = 255
            }
          const wJ = {
            baseColor: qJ,
            metallic: jJ,
            roughness: IJ
          };
          let LJ = !1,
            AJ = !1;
          for (let JJ = 0; JJ < iJ; ++JJ)
            for (let ZJ = 0; ZJ < FJ; ++ZJ) {
              const cJ = (FJ * JJ + ZJ) * pJ;
              tJ[cJ] /= wJ.baseColor.r > qc ? wJ.baseColor.r : 1, tJ[cJ + 1] /= wJ.baseColor.g > qc ? wJ.baseColor.g : 1, tJ[cJ + 2] /= wJ.baseColor.b > qc ? wJ.baseColor.b : 1;
              const eJ = gJ.Color3.FromInts(tJ[cJ], tJ[cJ + 1], tJ[cJ + 2]).toGammaSpace(sJ.TC().useExactSrgbConversions);
              tJ[cJ] = 255 * eJ.r, tJ[cJ + 1] = 255 * eJ.g, tJ[cJ + 2] = 255 * eJ.b, eJ.equalsWithEpsilon(wc, qc) || (AJ = !0), CJ[cJ + 1] /= wJ.roughness > qc ? wJ.roughness : 1, CJ[cJ + 2] /= wJ.metallic > qc ? wJ.metallic : 1;
              gJ.Color3.FromInts(255, CJ[cJ + 1], CJ[cJ + 2]).equalsWithEpsilon(wc, qc) || (LJ = !0)
            }
          return LJ && eJ.push((0, bJ.EncodeImageAsync)(CJ, FJ, iJ).then((JJ => {
            wJ.metallicRoughnessTextureData = JJ
          }))), AJ && eJ.push((0, bJ.EncodeImageAsync)(tJ, FJ, iJ).then((JJ => {
            wJ.baseColorTextureData = JJ
          }))), await Promise.all(eJ).then((() => wJ))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(JJ) {
        const ZJ = this._getPerceivedBrightness(JJ.diffuseColor),
          cJ = this._getPerceivedBrightness(JJ.specularColor),
          eJ = 1 - this._getMaxComponent(JJ.specularColor),
          sJ = bc(ZJ, cJ, eJ),
          nJ = JJ.diffuseColor.scale(eJ / (1 - jc.r) / Math.max(1 - sJ, qc)),
          WJ = JJ.specularColor.subtract(jc.scale(1 - sJ)).scale(1 / Math.max(sJ, qc));
        let PJ = gJ.Color3.Lerp(nJ, WJ, sJ * sJ);
        PJ = PJ.clampToRef(0, 1, PJ);
        return {
          baseColor: PJ,
          metallic: sJ,
          roughness: 1 - JJ.glossiness
        }
      }
      _getPerceivedBrightness(JJ) {
        return Math.sqrt(.299 * JJ.r * JJ.r + .587 * JJ.g * JJ.g + .114 * JJ.b * JJ.b)
      }
      _getMaxComponent(JJ) {
        return Math.max(JJ.r, Math.max(JJ.g, JJ.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = [],
          iJ = {
            baseColor: JJ,
            metallic: ZJ,
            roughness: cJ
          };
        if (xJ)
          if (WJ instanceof TZ) {
            if (WJ.geometryOpacityTexture) {
              const JJ = eJ && eJ.getInternalTexture() ? eJ.getInternalTexture().uniqueId : 0,
                ZJ = WJ.geometryOpacityTexture && WJ.geometryOpacityTexture.getInternalTexture() ? WJ.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                cJ = Number(`${JJ}${ZJ}`),
                sJ = this._textureMap.get(cJ);
              sJ ? PJ.baseColorTexture = sJ : FJ.push(Wc("baseColorOpacityTexture", Fc(eJ ? Pc(eJ, 0) : xc(1), eJ ? Pc(eJ, 1) : xc(1), eJ ? Pc(eJ, 2) : xc(1), Pc(WJ.geometryOpacityTexture, 0)), WJ.rM()).then((async JJ => {
                const ZJ = await this.exportTextureAsync(JJ, cJ);
                ZJ && (PJ.baseColorTexture = ZJ)
              })))
            } else eJ && FJ.push(this.exportTextureAsync(eJ).then((JJ => {
              JJ && (PJ.baseColorTexture = JJ)
            })));
            if (WJ._useMetallicFromMetallicTextureBlue && sJ) FJ.push(this.exportTextureAsync(sJ).then((JJ => {
              JJ && (PJ.metallicRoughnessTexture = JJ)
            })));
            else if (nJ || sJ) {
              const JJ = sJ && sJ.getInternalTexture() ? sJ.getInternalTexture().uniqueId : 0,
                ZJ = nJ && nJ.getInternalTexture() ? nJ.getInternalTexture().uniqueId : 0,
                cJ = Number(`${JJ}${ZJ}`),
                eJ = this._textureMap.get(cJ);
              eJ ? PJ.metallicRoughnessTexture = eJ : FJ.push(Wc("MetalRoughTexture", Fc(WJ.ambientOcclusionTexture ? Pc(WJ.ambientOcclusionTexture, 0) : xc(1), nJ ? Pc(nJ, 0) : xc(1), sJ ? Pc(sJ, 0) : xc(1)), WJ.rM()).then((async JJ => {
                const ZJ = await this.exportTextureAsync(JJ, cJ);
                ZJ && (PJ.metallicRoughnessTexture = ZJ)
              })))
            }
          } else eJ && FJ.push(this.exportTextureAsync(eJ).then((JJ => {
            JJ && (PJ.baseColorTexture = JJ)
          }))), sJ && FJ.push(this.exportTextureAsync(sJ).then((JJ => {
            JJ && (PJ.metallicRoughnessTexture = JJ)
          })));
        return FJ.length > 0 && (this._exporter._materialNeedsUVsSet.add(WJ), await Promise.all(FJ)), iJ
      }
      _getTextureSampler(JJ) {
        const ZJ = {};
        if (!JJ || !(JJ instanceof wJ.d)) return ZJ;
        const cJ = this._getGLTFTextureWrapMode(JJ.wrapU);
        10497 !== cJ && (ZJ.wrapS = cJ);
        const eJ = this._getGLTFTextureWrapMode(JJ.wrapV);
        switch (10497 !== eJ && (ZJ.wrapT = eJ), JJ.samplingMode) {
          case wJ.d.LINEAR_LINEAR:
            ZJ.magFilter = 9729, ZJ.minFilter = 9729;
            break;
          case wJ.d.LINEAR_NEAREST:
            ZJ.magFilter = 9729, ZJ.minFilter = 9728;
            break;
          case wJ.d.NEAREST_LINEAR:
            ZJ.magFilter = 9728, ZJ.minFilter = 9729;
            break;
          case wJ.d.NEAREST_LINEAR_MIPLINEAR:
            ZJ.magFilter = 9728, ZJ.minFilter = 9987;
            break;
          case wJ.d.NEAREST_NEAREST:
            ZJ.magFilter = 9728, ZJ.minFilter = 9728;
            break;
          case wJ.d.NEAREST_LINEAR_MIPNEAREST:
            ZJ.magFilter = 9728, ZJ.minFilter = 9985;
            break;
          case wJ.d.LINEAR_NEAREST_MIPNEAREST:
            ZJ.magFilter = 9729, ZJ.minFilter = 9984;
            break;
          case wJ.d.LINEAR_NEAREST_MIPLINEAR:
            ZJ.magFilter = 9729, ZJ.minFilter = 9986;
            break;
          case wJ.d.NEAREST_NEAREST_MIPLINEAR:
            ZJ.magFilter = 9728, ZJ.minFilter = 9986;
            break;
          case wJ.d.LINEAR_LINEAR_MIPLINEAR:
            ZJ.magFilter = 9729, ZJ.minFilter = 9987;
            break;
          case wJ.d.LINEAR_LINEAR_MIPNEAREST:
            ZJ.magFilter = 9729, ZJ.minFilter = 9985;
            break;
          case wJ.d.NEAREST_NEAREST_MIPNEAREST:
            ZJ.magFilter = 9728, ZJ.minFilter = 9984
        }
        return ZJ
      }
      _getGLTFTextureWrapMode(JJ) {
        switch (JJ) {
          case wJ.d.WRAP_ADDRESSMODE:
            return 10497;
          case wJ.d.CLAMP_ADDRESSMODE:
            return 33071;
          case wJ.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return sJ.Tools.Error(`Unsupported Texture Wrap Mode ${JJ}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(JJ, ZJ, cJ) {
        const eJ = {
            diffuseColor: JJ._albedoColor,
            specularColor: JJ._reflectivityColor,
            glossiness: JJ._microSurface
          },
          sJ = JJ._albedoTexture,
          nJ = JJ._reflectivityTexture,
          WJ = JJ._useMicroSurfaceFromReflectivityMapAlpha;
        if (nJ && !WJ) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((sJ || nJ) && cJ) {
          this._exporter._materialNeedsUVsSet.add(JJ);
          const cJ = this._exportTextureSampler(sJ || nJ),
            WJ = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(sJ, nJ, eJ),
            PJ = this._exporter._textures;
          if (WJ.baseColorTextureData) {
            const JJ = await this._exportImageAsync(`baseColor${PJ.length}`, WJ.baseColorTextureData);
            ZJ.baseColorTexture = this._exportTextureInfo(JJ, cJ, sJ?.coordinatesIndex)
          }
          if (WJ.metallicRoughnessTextureData) {
            const JJ = await this._exportImageAsync(`metallicRoughness${PJ.length}`, WJ.metallicRoughnessTextureData);
            ZJ.metallicRoughnessTexture = this._exportTextureInfo(JJ, cJ, nJ?.coordinatesIndex)
          }
          return WJ
        }
        return this._convertSpecularGlossinessToMetallicRoughness(eJ)
      }
      async exportPBRMaterialAsync(JJ, ZJ) {
        const cJ = {},
          eJ = {
            name: JJ.name
          },
          sJ = JJ.isMetallicWorkflow();
        if (sJ) {
          const ZJ = JJ._albedoColor,
            eJ = JJ.alpha;
          ZJ && (cJ.baseColorFactor = [ZJ.r, ZJ.g, ZJ.b, eJ])
        }
        const nJ = sJ ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(JJ._albedoColor, JJ._metallic, JJ._roughness, JJ._albedoTexture, JJ._metallicTexture, JJ._metallicTexture, JJ, cJ, ZJ) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(JJ, cJ, ZJ);
        await this._setMetallicRoughnessPbrMaterialAsync(nJ, JJ, eJ, cJ, ZJ), await this._finishMaterialAsync(eJ, JJ);
        const WJ = this._exporter._materials;
        return WJ.push(eJ), WJ.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(JJ, ZJ, cJ, eJ, nJ) {
        if (Hc(cJ, ZJ), JJ.baseColor.equalsWithEpsilon(wc, qc) && jJ.WithinEpsilon(ZJ.alpha, 1, qc) || (eJ.baseColorFactor = [JJ.baseColor.r, JJ.baseColor.g, JJ.baseColor.b, ZJ.alpha]), null != JJ.metallic && 1 !== JJ.metallic && (eJ.metallicFactor = JJ.metallic), null != JJ.roughness && 1 !== JJ.roughness && (eJ.roughnessFactor = JJ.roughness), null == ZJ.backFaceCulling || ZJ.backFaceCulling || (ZJ._twoSidedLighting || sJ.Tools.Warn(ZJ.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), cJ.doubleSided = !0), nJ) {
          const JJ = [],
            sJ = ZJ instanceof LZ ? ZJ._bumpTexture : ZJ.geometryNormalTexture;
          sJ && JJ.push(this.exportTextureAsync(sJ).then((JJ => {
            JJ && (cJ.normalTexture = JJ, 1 !== sJ.level && (cJ.normalTexture.scale = sJ.level))
          })));
          const nJ = ZJ instanceof LZ ? ZJ._ambientTexture : ZJ.ambientOcclusionTexture;
          nJ && JJ.push(new Promise((async JJ => {
            if (ZJ instanceof TZ && eJ.metallicRoughnessTexture) {
              const ZJ = this._exportTextureSampler(nJ),
                cJ = this._exporter._textures[eJ.metallicRoughnessTexture.index].source,
                sJ = this._exportTextureInfo(cJ, ZJ, nJ.coordinatesIndex);
              return this._textureMap.set(nJ.uniqueId, sJ), this._exporter._extensionsPostExportTextures("exporter", sJ, nJ), JJ(sJ)
            }
            return JJ(await this.exportTextureAsync(nJ))
          })).then((async JJ => {
            if (JJ) {
              const eJ = {
                index: JJ.index,
                texCoord: JJ.texCoord,
                extensions: JJ.extensions
              };
              cJ.occlusionTexture = eJ, eJ.strength = ZJ instanceof LZ ? ZJ._ambientTextureStrength : ZJ.ambientOcclusionTexture.level
            }
          })));
          const WJ = ZJ instanceof LZ ? ZJ._emissiveTexture : ZJ.emissionColorTexture;
          WJ && JJ.push(this.exportTextureAsync(WJ).then((JJ => {
            JJ && (cJ.emissiveTexture = JJ)
          }))), JJ.length > 0 && (this._exporter._materialNeedsUVsSet.add(ZJ), await Promise.all(JJ))
        }
        const WJ = ZJ instanceof LZ ? ZJ._emissiveColor : ZJ.emissionColor;
        WJ.equalsWithEpsilon(Lc, qc) || (cJ.emissiveFactor = WJ.gsJ()), cJ.pbrMetallicRoughness = eJ
      }
      async exportOpenPBRMaterialAsync(JJ, ZJ) {
        const cJ = {},
          eJ = {
            name: JJ.name
          },
          sJ = JJ.baseColor,
          nJ = JJ.geometryOpacity;
        sJ && (cJ.baseColorFactor = [sJ.r, sJ.g, sJ.b, nJ]);
        const WJ = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(JJ.baseColor, JJ.baseMetalness, JJ.specularRoughness, JJ.baseColorTexture, JJ.baseMetalnessTexture, JJ.specularRoughnessTexture, JJ, cJ, ZJ);
        await this._setMetallicRoughnessPbrMaterialAsync(WJ, JJ, eJ, cJ, ZJ), await this._finishMaterialAsync(eJ, JJ);
        const PJ = this._exporter._materials;
        return PJ.push(eJ), PJ.length - 1
      }
      async exportTextureAsync(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = this._textureMap.get(ZJ ?? JJ.uniqueId);
        if (cJ) return cJ;
        const eJ = this._exportTextureSampler(JJ),
          sJ = await this._exportTextureImageAsync(JJ);
        return cJ = this._exportTextureInfo(sJ, eJ, JJ.coordinatesIndex), this._textureMap.set(ZJ ?? JJ.uniqueId, cJ), this._exporter._extensionsPostExportTextures("exporter", cJ, JJ), cJ
      }
      async _exportTextureImageAsync(JJ) {
        const ZJ = JJ.mimeType ?? "none",
          cJ = this._internalTextureToImage,
          eJ = JJ.getInternalTexture().uniqueId;
        cJ[eJ] = cJ[eJ] || {};
        let nJ = cJ[eJ][ZJ];
        return void 0 === nJ && (nJ = (async () => {
          const cJ = await pc(JJ);
          if (cJ && Ac(cJ.mimeType) && ("none" === ZJ || cJ.mimeType === ZJ)) return await this._exportImageAsync(JJ.name, new Blob([cJ.data], {
            type: cJ.mimeType
          }));
          let eJ = "image/png";
          "none" !== ZJ && (Ac(ZJ) ? eJ = ZJ : (eJ = "image/png", sJ.Tools.Warn(`Unsupported media type: ${ZJ}. Exporting texture as PNG.`)));
          const nJ = JJ.getSize(),
            WJ = await (0, IJ.f)(JJ),
            PJ = await (0, bJ.EncodeImageAsync)(WJ, nJ.width, nJ.height, eJ);
          return await this._exportImageAsync(JJ.name, PJ)
        })(), cJ[eJ][ZJ] = nJ), await nJ
      }
      async _exportImageAsync(JJ, ZJ) {
        const cJ = this._exporter._images;
        let eJ;
        if (this._exporter._shouldUseGlb) {
          eJ = {
            name: JJ,
            mimeType: ZJ.type,
            bufferView: void 0
          };
          const cJ = await ZJ.arrayBuffer(),
            sJ = this._exporter._bufferManager.createBufferView(new Uint8Array(cJ));
          this._exporter._bufferManager.setBufferView(eJ, sJ)
        } else {
          const nJ = JJ.replace(/\.\/|\/|\.\\|\\/g, "_"),
            WJ = function(JJ) {
              switch (JJ) {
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
            }(ZJ.type);
          let PJ = nJ + WJ;
          cJ.some((JJ => JJ.uri === PJ)) && (PJ = `${nJ}_${sJ.Tools.RandomId()}${WJ}`), eJ = {
            name: JJ,
            uri: PJ
          }, this._exporter._imageData[PJ] = ZJ
        }
        return cJ.push(eJ), cJ.length - 1
      }
      _exportTextureInfo(JJ, ZJ, cJ) {
        const eJ = this._exporter._textures;
        let sJ = eJ.findIndex((cJ => cJ.sampler == ZJ && cJ.source === JJ)); - 1 === sJ && (sJ = eJ.length, eJ.push({
          source: JJ,
          sampler: ZJ
        }));
        const nJ = {
          index: sJ
        };
        return cJ && (nJ.texCoord = cJ), nJ
      }
      _exportTextureSampler(JJ) {
        const ZJ = this._getTextureSampler(JJ),
          cJ = this._exporter._samplers,
          eJ = cJ.findIndex((JJ => JJ.minFilter === ZJ.minFilter && JJ.magFilter === ZJ.magFilter && JJ.wrapS === ZJ.wrapS && JJ.wrapT === ZJ.wrapT));
        return -1 !== eJ ? eJ : (cJ.push(ZJ), cJ.length - 1)
      }
    }
    var Qc = cJ(42014),
      Vc = cJ(42157);
    (0, Vc.b)();
    var Gc = cJ(38584);
    const kc = eJ.Matrix.Compose(new eJ.Jt(-1, 1, 1), eJ.Quaternion.Identity(), eJ.Jt.Zero());

    function dc(JJ, ZJ) {
      if (!(JJ instanceof hJ.c)) return !1;
      if (ZJ) {
        if (!JJ.getWorldMatrix().equalsWithEpsilon(eJ.Matrix.IdentityReadOnly, Gc.b)) return !1
      } else {
        if (!JJ.getWorldMatrix().multiplyToRef(kc, eJ.TmpVectors.Matrix[0]).equalsWithEpsilon(eJ.Matrix.IdentityReadOnly, Gc.b)) return !1
      }
      return !(JJ instanceof SJ.e && JJ.geometry)
    }
    const Mc = eJ.Jt.ZeroReadOnly,
      Yc = eJ.Quaternion.Identity(),
      uc = eJ.Jt.OneReadOnly,
      Oc = new eJ.Jt(-1, 1, 1);

    function Kc(JJ, ZJ) {
      const {
        byteOffset: cJ,
        byteStride: eJ,
        type: sJ,
        normalized: nJ
      } = JJ, WJ = JJ.getSize(), PJ = ZJ.reduce(((JJ, ZJ) => ZJ.getTotalVertices() > JJ ? ZJ.getTotalVertices() : JJ), -Number.MAX_VALUE);
      return {
        byteOffset: cJ,
        byteStride: eJ,
        componentCount: WJ,
        type: sJ,
        count: PJ * WJ,
        normalized: nJ,
        totalVertices: PJ,
        kind: JJ.getKind()
      }
    }

    function lc(JJ) {
      switch (JJ) {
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

    function Nc(JJ) {
      switch (JJ) {
        case iJ.c.PositionKind:
        case iJ.c.NormalKind:
        case iJ.c.TangentKind:
        case iJ.c.ColorKind:
        case iJ.c.MatricesIndicesKind:
        case iJ.c.MatricesIndicesExtraKind:
        case iJ.c.MatricesWeightsKind:
        case iJ.c.MatricesWeightsExtraKind:
        case iJ.c.UVKind:
        case iJ.c.UV2Kind:
        case iJ.c.UV3Kind:
        case iJ.c.UV4Kind:
        case iJ.c.UV5Kind:
        case iJ.c.UV6Kind:
          return !0
      }
      return !1
    }

    function yc(JJ) {
      const ZJ = Math.sqrt(JJ.x * JJ.x + JJ.y * JJ.y + JJ.z * JJ.z);
      ZJ > 0 && (JJ.x /= ZJ, JJ.y /= ZJ, JJ.z /= ZJ)
    }

    function Dc(JJ) {
      return JJ.x *= -1, JJ
    }

    function Bc(JJ) {
      if (JJ.x * JJ.x + JJ.y * JJ.y > .5) {
        const ZJ = Math.abs(JJ.x),
          cJ = Math.abs(JJ.y);
        if (ZJ > cJ) {
          const cJ = Math.sign(JJ.x);
          JJ.x = ZJ, JJ.y *= -cJ, JJ.z *= -cJ, JJ.w *= cJ
        } else {
          const ZJ = Math.sign(JJ.y);
          JJ.x *= -ZJ, JJ.y = cJ, JJ.z *= ZJ, JJ.w *= -ZJ
        }
      } else {
        const ZJ = Math.abs(JJ.z),
          cJ = Math.abs(JJ.w);
        if (ZJ > cJ) {
          const cJ = Math.sign(JJ.z);
          JJ.x *= -cJ, JJ.y *= cJ, JJ.z = ZJ, JJ.w *= -cJ
        } else {
          const ZJ = Math.sign(JJ.w);
          JJ.x *= ZJ, JJ.y *= -ZJ, JJ.z *= -ZJ, JJ.w = cJ
        }
      }
      return JJ
    }

    function rc(JJ) {
      JJ.VJJ(-JJ.z, JJ.w, JJ.x, -JJ.y)
    }

    function mc(JJ, ZJ) {
      const cJ = eJ.Jt.FromArrayToRef(ZJ.translation || [0, 0, 0], 0, eJ.TmpVectors.Jt[0]),
        sJ = eJ.Quaternion.FromArrayToRef(ZJ.rotation || [0, 0, 0, 1], 0, eJ.TmpVectors.Quaternion[0]),
        nJ = eJ.Matrix.ComposeToRef(uc, sJ, cJ, eJ.TmpVectors.Matrix[0]),
        WJ = eJ.Jt.FromArrayToRef(JJ.translation || [0, 0, 0], 0, eJ.TmpVectors.Jt[2]),
        PJ = eJ.Quaternion.FromArrayToRef(JJ.rotation || [0, 0, 0, 1], 0, eJ.TmpVectors.Quaternion[1]),
        xJ = eJ.Matrix.ComposeToRef(uc, PJ, WJ, eJ.TmpVectors.Matrix[1]);
      nJ.multiplyToRef(xJ, xJ), xJ.decompose(void 0, sJ, cJ), cJ.equalsWithEpsilon(Mc, Gc.b) ? delete ZJ.translation : ZJ.translation = cJ.gsJ(), sJ.equalsWithEpsilon(Yc, Gc.b) ? delete ZJ.rotation : ZJ.rotation = sJ.gsJ(), ZJ.scale && delete ZJ.scale
    }

    function fc(JJ, ZJ) {
      if (!(ZJ instanceof hJ.c)) return !1;
      if (!(1 === ZJ.getChildren().length && 0 === JJ.getChildren().length && JJ.parent === ZJ)) return !1;
      const cJ = JJ.rM(),
        eJ = JJ instanceof Vc.d && !cJ.useRightHandedSystem ? Oc : uc;
      return !!ZJ.Nh.equalsWithEpsilon(eJ, Gc.b) || (aJ.b.Warn(`Cannot collapse node ${JJ.name} into parent node ${ZJ.name} with modified scaling.`), !1)
    }

    function Xc(JJ) {
      if (JJ instanceof Array) {
        const ZJ = new Float32Array(JJ);
        return new Uint8Array(ZJ.buffer, ZJ.byteOffset, ZJ.byteLength)
      }
      return ArrayBuffer.isView(JJ) ? new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new Uint8Array(JJ)
    }

    function Uc(JJ, ZJ) {
      for (const [cJ, eJ] of Object.entries(JJ)) {
        const sJ = ZJ[cJ];
        (Array.isArray(eJ) && Array.isArray(sJ) && Tc(eJ, sJ) || eJ === sJ) && delete JJ[cJ]
      }
      return JJ
    }

    function Tc(JJ, ZJ) {
      return JJ.length === ZJ.length && JJ.every(((JJ, cJ) => JJ === ZJ[cJ]))
    }
    const oc = new Map([
      [Int8Array, (JJ, ZJ, cJ) => JJ.setInt8(ZJ, cJ)],
      [Uint8Array, (JJ, ZJ, cJ) => JJ.setUint8(ZJ, cJ)],
      [Uint8ClampedArray, (JJ, ZJ, cJ) => JJ.setUint8(ZJ, cJ)],
      [Int16Array, (JJ, ZJ, cJ) => JJ.setInt16(ZJ, cJ, !0)],
      [Uint16Array, (JJ, ZJ, cJ) => JJ.setUint16(ZJ, cJ, !0)],
      [Int32Array, (JJ, ZJ, cJ) => JJ.setInt32(ZJ, cJ, !0)],
      [Uint32Array, (JJ, ZJ, cJ) => JJ.setUint32(ZJ, cJ, !0)],
      [Float32Array, (JJ, ZJ, cJ) => JJ.setFloat32(ZJ, cJ, !0)],
      [Float64Array, (JJ, ZJ, cJ) => JJ.setFloat64(ZJ, cJ, !0)]
    ]);
    class Je {
      writeTypedArray(JJ) {
        this._checkGrowBuffer(JJ.byteLength);
        const ZJ = oc.get(JJ.constructor);
        for (let cJ = 0; cJ < JJ.length; cJ++) ZJ(this._dataView, this._byteOffset, JJ[cJ]), this._byteOffset += JJ.BYTES_PER_ELEMENT
      }
      constructor(JJ) {
        this._data = new Uint8Array(JJ), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(JJ) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, JJ), this._byteOffset++
      }
      writeInt8(JJ) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, JJ), this._byteOffset++
      }
      writeInt16(JJ) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, JJ, !0), this._byteOffset += 2
      }
      writeUInt16(JJ) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, JJ, !0), this._byteOffset += 2
      }
      writeInt32(JJ) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, JJ, !0), this._byteOffset += 4
      }
      writeUInt32(JJ) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, JJ, !0), this._byteOffset += 4
      }
      writeFloat32(JJ) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, JJ, !0), this._byteOffset += 4
      }
      writeFloat64(JJ) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, JJ, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(JJ) {
        const ZJ = this.byteOffset + JJ;
        if (ZJ > this._data.byteLength) {
          const JJ = new Uint8Array(2 * ZJ);
          JJ.set(this._data), this._data = JJ, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Ze(JJ) {
      return JJ % 4 === 0 ? 4 : JJ % 2 === 0 ? 2 : 1
    }
    class ce {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(JJ) {
        let ZJ = 0;
        this._bufferViewToData.forEach((JJ => {
          ZJ += JJ.byteLength
        }));
        const cJ = new Je(ZJ),
          eJ = Array.from(this._bufferViewToData.keys()).sort(((JJ, ZJ) => Ze(ZJ.byteLength) - Ze(JJ.byteLength)));
        for (const sJ of eJ) {
          sJ.byteOffset = cJ.byteOffset, JJ.push(sJ);
          const ZJ = JJ.length - 1,
            eJ = this.getPropertiesWithBufferView(sJ);
          for (const JJ of eJ) JJ.bufferView = ZJ;
          cJ.writeTypedArray(this._bufferViewToData.get(sJ)), this._bufferViewToData.delete(sJ)
        }
        return cJ.getOutputData()
      }
      createBufferView(JJ, ZJ) {
        const cJ = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: JJ.byteLength,
          byteStride: ZJ
        };
        return this._bufferViewToData.set(cJ, JJ), cJ
      }
      createAccessor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        this._verifyBufferView(JJ);
        const PJ = {
          bufferView: void 0,
          componentType: cJ,
          count: eJ,
          type: ZJ,
          min: nJ?.min,
          max: nJ?.max,
          normalized: WJ,
          byteOffset: sJ
        };
        return this.setBufferView(PJ, JJ), this._accessorToBufferView.set(PJ, JJ), PJ
      }
      setBufferView(JJ, ZJ) {
        this._verifyBufferView(ZJ);
        this.getPropertiesWithBufferView(ZJ).push(JJ)
      }
      removeBufferView(JJ) {
        const ZJ = this.getPropertiesWithBufferView(JJ);
        for (const cJ of ZJ) void 0 !== cJ.bufferView && delete cJ.bufferView;
        this._bufferViewToData.delete(JJ), this._bufferViewToProperties.delete(JJ), this._accessorToBufferView.forEach(((ZJ, cJ) => {
          ZJ === JJ && (void 0 !== cJ.byteOffset && delete cJ.byteOffset, this._accessorToBufferView.delete(cJ))
        }))
      }
      getBufferView(JJ) {
        const ZJ = this._accessorToBufferView.get(JJ);
        return this._verifyBufferView(ZJ), ZJ
      }
      getPropertiesWithBufferView(JJ) {
        return this._verifyBufferView(JJ), this._bufferViewToProperties.set(JJ, this._bufferViewToProperties.get(JJ) ?? []), this._bufferViewToProperties.get(JJ)
      }
      getData(JJ) {
        return this._verifyBufferView(JJ), this._bufferViewToData.get(JJ)
      }
      _verifyBufferView(JJ) {
        if (void 0 === JJ || !this._bufferViewToData.has(JJ)) throw new Error(`BufferView ${JJ} not found in BufferManager.`)
      }
    }
    var ee = cJ(42159);
    (0, ee.f)();
    var se = cJ(42417);
    (0, se.g)();
    var ne = cJ(42221),
      We = cJ(43060);
    (0, We.c)();
    let Pe = (() => {
      var JJ;
      let ZJ, cJ, eJ = [],
        sJ = [],
        nJ = [],
        WJ = [];
      return JJ = class {
        get influence() {
          return this._influence
        }
        set influence(JJ) {
          if (this._influence === JJ) return;
          const ZJ = this._influence;
          this._influence = JJ, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === ZJ || 0 === JJ)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(JJ) {
          this._animationPropertiesOverride = JJ
        }
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = JJ, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new Jc.e, this._onDataLayoutChanged = new Jc.e, this.id = (0, EJ.i)(this, eJ, void 0), this.morphTargetManager = ((0, EJ.i)(this, sJ), (0, EJ.i)(this, nJ, null)), this._animationPropertiesOverride = ((0, EJ.i)(this, WJ), null), this.id = JJ, this.morphTargetManager = PJ, this._scene = cJ || tJ.d.LastCreatedScene, this.influence = ZJ, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        LPJ(JJ) {
          const ZJ = this.hasPositions;
          this._positions = JJ, ZJ !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(JJ) {
          const ZJ = this.hasNormals;
          this._normals = JJ, ZJ !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(JJ) {
          const ZJ = this.hasTangents;
          this._tangents = JJ, ZJ !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(JJ) {
          const ZJ = this.hasUVs;
          this._uvs = JJ, ZJ !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(JJ) {
          const ZJ = this.hasUV2s;
          this._uv2s = JJ, ZJ !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(JJ) {
          const ZJ = this.hasColors;
          this._colors = JJ, ZJ !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const ZJ = AZ.e.Clone((() => new JJ(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return ZJ._positions = this._positions, ZJ._normals = this._normals, ZJ._tangents = this._tangents, ZJ._uvs = this._uvs, ZJ._uv2s = this._uv2s, ZJ._colors = this._colors, ZJ
        }
        serialize() {
          const JJ = {};
          return JJ.name = this.name, JJ.influence = this.influence, null != this.id && (JJ.id = this.id), JJ.uniqueId = this.uniqueId, JJ.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (JJ.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (JJ.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (JJ.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (JJ.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (JJ.colors = Array.prototype.slice.call(this.getColors())), AZ.e.AppendSerializedAnimations(this, JJ), JJ
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(ZJ, cJ) {
          let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const sJ = new JJ(ZJ.name, ZJ.influence, cJ, eJ);
          if (sJ.LPJ(ZJ.positions), null != ZJ.id && (sJ.id = ZJ.id), ZJ.normals && sJ.setNormals(ZJ.normals), ZJ.tangents && sJ.setTangents(ZJ.tangents), ZJ.uvs && sJ.setUVs(ZJ.uvs), ZJ.uv2s && sJ.setUV2s(ZJ.uv2s), ZJ.colors && sJ.setColors(ZJ.colors), ZJ.animations) {
            for (let JJ = 0; JJ < ZJ.animations.length; JJ++) {
              const cJ = ZJ.animations[JJ],
                eJ = (0, lZ.b)("BABYLON.Animation");
              eJ && sJ.animations.push(eJ.Parse(cJ))
            }
            ZJ.autoAnimate && cJ && cJ.beginAnimation(sJ, ZJ.autoAnimateFrom, ZJ.autoAnimateTo, ZJ.autoAnimateLoop, ZJ.autoAnimateSpeed || 1)
          }
          return sJ
        }
        static FromMesh(ZJ, cJ, eJ) {
          cJ || (cJ = ZJ.name);
          const sJ = new JJ(cJ, eJ, ZJ.rM(), ZJ.morphTargetManager);
          return sJ.LPJ(ZJ.getVerticesData(OJ.j.PositionKind)), ZJ.isVerticesDataPresent(OJ.j.NormalKind) && sJ.setNormals(ZJ.getVerticesData(OJ.j.NormalKind)), ZJ.isVerticesDataPresent(OJ.j.TangentKind) && sJ.setTangents(ZJ.getVerticesData(OJ.j.TangentKind)), ZJ.isVerticesDataPresent(OJ.j.UVKind) && sJ.setUVs(ZJ.getVerticesData(OJ.j.UVKind)), ZJ.isVerticesDataPresent(OJ.j.UV2Kind) && sJ.setUV2s(ZJ.getVerticesData(OJ.j.UV2Kind)), ZJ.isVerticesDataPresent(OJ.j.ColorKind) && sJ.setColors(ZJ.getVerticesData(OJ.j.ColorKind)), sJ
        }
      }, (() => {
        const PJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, HJ.I)()], cJ = [(0, HJ.I)()], (0, EJ.h)(null, null, ZJ, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: JJ => "id" in JJ,
            get: JJ => JJ.id,
            set: (JJ, ZJ) => {
              JJ.id = ZJ
            }
          },
          metadata: PJ
        }, eJ, sJ), (0, EJ.h)(null, null, cJ, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: JJ => "morphTargetManager" in JJ,
            get: JJ => JJ.morphTargetManager,
            set: (JJ, ZJ) => {
              JJ.morphTargetManager = ZJ
            }
          },
          metadata: PJ
        }, nJ, WJ), PJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PJ
        })
      })(), JJ
    })();
    var xe, Fe = cJ(43146),
      ie = cJ(42213);
    ! function(JJ) {
      JJ[JJ.INTANGENT = 0] = "INTANGENT", JJ[JJ.OUTTANGENT = 1] = "OUTTANGENT"
    }(xe || (xe = {}));
    class he {
      static _IsTransformable(JJ) {
        return JJ && (JJ instanceof hJ.c || JJ instanceof ee.b || JJ instanceof ie.c)
      }
      static _CreateNodeAnimation(JJ, ZJ, cJ, eJ, nJ) {
        if (this._IsTransformable(JJ)) {
          const WJ = [],
            PJ = [],
            xJ = ZJ.getKeys(),
            FJ = he._CalculateMinMaxKeyFrames(xJ),
            iJ = he._DeduceInterpolation(xJ, cJ, eJ),
            hJ = iJ.interpolationType,
            SJ = iJ.shouldBakeAnimation;
          if (SJ ? he._CreateBakedAnimation(JJ, ZJ, cJ, FJ.min, FJ.max, ZJ.framePerSecond, nJ, WJ, PJ, FJ, eJ) : "LINEAR" === hJ || "STEP" === hJ ? he._CreateLinearOrStepAnimation(JJ, ZJ, cJ, WJ, PJ, eJ) : "CUBICSPLINE" === hJ ? he._CreateCubicSplineAnimation(JJ, ZJ, cJ, WJ, PJ, eJ) : he._CreateBakedAnimation(JJ, ZJ, cJ, FJ.min, FJ.max, ZJ.framePerSecond, nJ, WJ, PJ, FJ, eJ), WJ.length && PJ.length) {
            return {
              inputs: WJ,
              outputs: PJ,
              samplerInterpolation: hJ,
              inputsMin: SJ ? FJ.min : sJ.Tools.FloatRound(FJ.min / ZJ.framePerSecond),
              inputsMax: SJ ? FJ.max : sJ.Tools.FloatRound(FJ.max / ZJ.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(JJ) {
        let ZJ = null,
          cJ = "VEC3",
          eJ = !1;
        const nJ = JJ.targetProperty.split(".");
        switch (nJ[0]) {
          case "Nh":
            ZJ = "scale";
            break;
          case "position":
            ZJ = "translation";
            break;
          case "rotation":
            cJ = "VEC4", ZJ = "rotation";
            break;
          case "rotationQuaternion":
            cJ = "VEC4", eJ = !0, ZJ = "rotation";
            break;
          case "influence":
            cJ = "SCALAR", ZJ = "weights";
            break;
          default:
            sJ.Tools.Error(`Unsupported animatable property ${nJ[0]}`)
        }
        return ZJ ? {
          animationChannelTargetPath: ZJ,
          dataAccessorType: cJ,
          useQuaternion: eJ
        } : (sJ.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        let hJ;
        if (he._IsTransformable(JJ) && JJ.animations)
          for (const SJ of JJ.animations) {
            if (iJ && !iJ(SJ)) continue;
            const sJ = he._DeduceAnimationInfo(SJ);
            sJ && (hJ = {
              name: SJ.name,
              samplers: [],
              channels: []
            }, he._AddAnimation(`${SJ.name}`, SJ.hasRunningRuntimeAnimations ? ZJ : hJ, JJ, SJ, sJ.dataAccessorType, sJ.animationChannelTargetPath, eJ, nJ, WJ, PJ, sJ.useQuaternion, xJ, FJ), hJ.samplers.length && hJ.channels.length && cJ.push(hJ))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        let hJ;
        if (JJ instanceof Fe.e) {
          const sJ = JJ.morphTargetManager;
          if (sJ)
            for (let SJ = 0; SJ < sJ.numTargets; ++SJ) {
              const RJ = sJ.getTarget(SJ);
              for (const CJ of RJ.animations) {
                if (iJ && !iJ(CJ)) continue;
                const RJ = new We.b(`${CJ.name}`, "influence", CJ.framePerSecond, CJ.dataType, CJ.gc, CJ.enableBlending),
                  tJ = [],
                  gJ = CJ.getKeys();
                for (let JJ = 0; JJ < gJ.length; ++JJ) {
                  const ZJ = gJ[JJ];
                  for (let JJ = 0; JJ < sJ.numTargets; ++JJ) JJ == SJ ? tJ.push(ZJ) : tJ.push({
                    frame: ZJ.frame,
                    value: 0
                  })
                }
                RJ.setKeys(tJ, !0);
                const pJ = he._DeduceAnimationInfo(RJ);
                pJ && (hJ = {
                  name: RJ.name,
                  samplers: [],
                  channels: []
                }, he._AddAnimation(CJ.name, CJ.hasRunningRuntimeAnimations ? ZJ : hJ, JJ, RJ, pJ.dataAccessorType, pJ.animationChannelTargetPath, eJ, nJ, WJ, PJ, pJ.useQuaternion, xJ, FJ, sJ.numTargets), hJ.samplers.length && hJ.channels.length && cJ.push(hJ))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        let iJ;
        if (JJ.animationGroups) {
          const hJ = JJ.animationGroups;
          for (const SJ of hJ) {
            const hJ = new Map,
              RJ = new Map,
              CJ = new Set,
              tJ = SJ.to - SJ.from;
            iJ = {
              name: SJ.name,
              channels: [],
              samplers: []
            };
            for (let ZJ = 0; ZJ < SJ.targetedAnimations.length; ++ZJ) {
              const FJ = SJ.targetedAnimations[ZJ],
                tJ = FJ.target,
                gJ = FJ.animation;
              if (xJ && !xJ(gJ)) continue;
              const pJ = PJ.has(tJ);
              if (this._IsTransformable(tJ) || 1 === tJ.length && this._IsTransformable(tJ[0])) {
                const JJ = he._DeduceAnimationInfo(FJ.animation);
                if (JJ) {
                  const ZJ = this._IsTransformable(tJ) ? tJ : this._IsTransformable(tJ[0]) ? tJ[0] : null;
                  ZJ && he._AddAnimation(`${gJ.name}`, iJ, ZJ, gJ, JJ.dataAccessorType, JJ.animationChannelTargetPath, cJ, eJ, sJ, nJ, JJ.useQuaternion, WJ, pJ)
                }
              } else if (tJ instanceof Pe || 1 === tJ.length && tJ[0] instanceof Pe) {
                if (he._DeduceAnimationInfo(FJ.animation)) {
                  const ZJ = tJ instanceof Pe ? tJ : tJ[0];
                  if (ZJ) {
                    const cJ = JJ.morphTargetManagers.find((JJ => {
                      for (let cJ = 0; cJ < JJ.numTargets; ++cJ)
                        if (JJ.getTarget(cJ) === ZJ) return !0;
                      return !1
                    }));
                    if (cJ) {
                      const eJ = JJ.meshes.find((JJ => JJ.morphTargetManager === cJ));
                      eJ && (hJ.has(eJ) || hJ.set(eJ, new Map), hJ.get(eJ)?.set(ZJ, gJ), CJ.add(eJ), RJ.set(eJ, gJ))
                    }
                  }
                }
              }
            }
            CJ.forEach((JJ => {
              const ZJ = JJ.morphTargetManager;
              let PJ = null;
              const xJ = [],
                FJ = RJ.get(JJ).getKeys(),
                CJ = FJ.length;
              for (let cJ = 0; cJ < CJ; ++cJ)
                for (let eJ = 0; eJ < ZJ.numTargets; ++eJ) {
                  const sJ = ZJ.getTarget(eJ),
                    nJ = hJ.get(JJ);
                  if (nJ) {
                    const ZJ = nJ.get(sJ);
                    ZJ ? (PJ || (PJ = new We.b(`${SJ.name}_${JJ.name}_MorphWeightAnimation`, "influence", ZJ.framePerSecond, We.b.ANIMATIONTYPE_FLOAT, ZJ.gc, ZJ.enableBlending)), xJ.push(ZJ.getKeys()[cJ])) : xJ.push({
                      frame: SJ.from + tJ / CJ * cJ,
                      value: sJ.influence,
                      inTangent: FJ[0].inTangent ? 0 : void 0,
                      outTangent: FJ[0].outTangent ? 0 : void 0
                    })
                  }
                }
              PJ.setKeys(xJ, !0);
              const gJ = he._DeduceAnimationInfo(PJ);
              gJ && he._AddAnimation(`${SJ.name}_${JJ.name}_MorphWeightAnimation`, iJ, JJ, PJ, gJ.dataAccessorType, gJ.animationChannelTargetPath, cJ, eJ, sJ, nJ, gJ.useQuaternion, WJ, !1, ZJ?.numTargets)
            })), iJ.channels.length && iJ.samplers.length && (FJ?.set(SJ, ZJ.length), ZJ.push(iJ))
          }
        }
      }
      static _AddAnimation(JJ, ZJ, cJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ) {
        const tJ = he._CreateNodeAnimation(cJ, sJ, WJ, hJ, SJ);
        let gJ, pJ, qJ, jJ, IJ, wJ;
        if (tJ) {
          if (CJ) {
            let JJ, ZJ = 0;
            const cJ = [];
            for (; tJ.inputs.length > 0;) JJ = tJ.inputs.shift(), ZJ % CJ == 0 && cJ.push(JJ), ZJ++;
            tJ.inputs = cJ
          }
          const JJ = PJ.get(cJ),
            sJ = new Float32Array(tJ.inputs);
          gJ = xJ.createBufferView(sJ), pJ = xJ.createAccessor(gJ, "SCALAR", 5126, tJ.inputs.length, void 0, {
            min: [tJ.inputsMin],
            max: [tJ.inputsMax]
          }), iJ.push(pJ), qJ = iJ.length - 1;
          const FJ = new eJ.Quaternion,
            hJ = new eJ.Jt,
            SJ = new eJ.Jt,
            LJ = cJ instanceof ee.b,
            AJ = lc(nJ),
            bJ = new Float32Array(tJ.outputs.length * AJ);
          tJ.outputs.forEach((function(JJ, ZJ) {
            let cJ = JJ;
            switch (WJ) {
              case "translation":
                RJ && (eJ.Jt.FromArrayToRef(JJ, 0, SJ), Dc(SJ), SJ.toArray(cJ));
                break;
              case "rotation":
                4 === JJ.length ? eJ.Quaternion.FromArrayToRef(JJ, 0, FJ) : (cJ = new Array(4), eJ.Jt.FromArrayToRef(JJ, 0, hJ), eJ.Quaternion.FromEulerVectorToRef(hJ, FJ)), RJ && (Bc(FJ), LJ && rc(FJ)), FJ.toArray(cJ)
            }
            bJ.set(cJ, ZJ * AJ)
          })), gJ = xJ.createBufferView(bJ), pJ = xJ.createAccessor(gJ, nJ, 5126, tJ.outputs.length), iJ.push(pJ), jJ = iJ.length - 1, IJ = {
            interpolation: tJ.samplerInterpolation,
            input: qJ,
            output: jJ
          }, ZJ.samplers.push(IJ), wJ = {
            sampler: ZJ.samplers.length - 1,
            target: {
              node: JJ,
              path: WJ
            }
          }, ZJ.channels.push(wJ)
        }
      }
      static _CreateBakedAnimation(JJ, ZJ, cJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ) {
        let RJ;
        const CJ = eJ.Quaternion.Identity();
        let tJ, gJ, pJ, qJ, jJ, IJ = null,
          wJ = null;
        hJ.min = sJ.Tools.FloatRound(nJ / PJ);
        const LJ = ZJ.getKeys();
        for (let eJ = 0, AJ = LJ.length; eJ < AJ; ++eJ) {
          if (gJ = LJ[eJ], eJ + 1 < AJ)
            if (pJ = LJ[eJ + 1], gJ.value.equals && gJ.value.equals(pJ.value) || gJ.value === pJ.value) {
              if (0 !== eJ) continue;
              jJ = gJ.frame
            } else jJ = pJ.frame;
          else {
            if (qJ = LJ[eJ - 1], gJ.value.equals && gJ.value.equals(qJ.value) || gJ.value === qJ.value) continue;
            jJ = WJ
          }
          if (jJ)
            for (let eJ = gJ.frame; eJ <= jJ; eJ += xJ) {
              if (tJ = sJ.Tools.FloatRound(eJ / PJ), tJ === IJ) continue;
              IJ = tJ, wJ = tJ;
              const nJ = {
                key: 0,
                repeatCount: 0,
                gc: ZJ.gc
              };
              RJ = ZJ._interpolate(eJ, nJ), he._SetInterpolatedValue(JJ, RJ, tJ, ZJ, cJ, CJ, FJ, iJ, SJ)
            }
        }
        wJ && (hJ.max = wJ)
      }
      static _ConvertFactorToVector3OrQuaternion(JJ, ZJ, cJ, nJ, WJ) {
        const PJ = he._GetBasePositionRotationOrScale(ZJ, nJ, WJ),
          xJ = cJ.targetProperty.split("."),
          FJ = xJ ? xJ[1] : "",
          iJ = WJ ? eJ.Quaternion.FromArray(PJ).normalize() : eJ.Jt.FromArray(PJ);
        switch (FJ) {
          case "x":
          case "y":
          case "z":
            iJ[FJ] = JJ;
            break;
          case "w":
            iJ.w = JJ;
            break;
          default:
            sJ.Tools.Error(`glTFAnimation: Unsupported component name "${FJ}"!`)
        }
        return iJ
      }
      static _SetInterpolatedValue(JJ, ZJ, cJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        let iJ;
        PJ.push(cJ), "weights" !== nJ ? (sJ.dataType === We.b.ANIMATIONTYPE_FLOAT && (ZJ = this._ConvertFactorToVector3OrQuaternion(ZJ, JJ, sJ, nJ, FJ)), "rotation" === nJ ? (FJ ? WJ = ZJ : (iJ = ZJ, eJ.Quaternion.RotationYawPitchRollToRef(iJ.y, iJ.x, iJ.z, WJ)), xJ.push(WJ.gsJ())) : (iJ = ZJ, xJ.push(iJ.gsJ()))) : xJ.push([ZJ])
      }
      static _CreateLinearOrStepAnimation(JJ, ZJ, cJ, eJ, sJ, nJ) {
        for (const WJ of ZJ.getKeys()) eJ.push(WJ.frame / ZJ.framePerSecond), he._AddKeyframeValue(WJ, ZJ, sJ, cJ, JJ, nJ)
      }
      static _CreateCubicSplineAnimation(JJ, ZJ, cJ, eJ, sJ, nJ) {
        ZJ.getKeys().forEach((function(WJ) {
          eJ.push(WJ.frame / ZJ.framePerSecond), he._AddSplineTangent(xe.INTANGENT, sJ, cJ, "CUBICSPLINE", WJ, nJ), he._AddKeyframeValue(WJ, ZJ, sJ, cJ, JJ, nJ), he._AddSplineTangent(xe.OUTTANGENT, sJ, cJ, "CUBICSPLINE", WJ, nJ)
        }))
      }
      static _GetBasePositionRotationOrScale(JJ, ZJ, cJ) {
        let sJ;
        if ("rotation" === ZJ)
          if (cJ) {
            sJ = (JJ.rotationQuaternion ?? eJ.Quaternion.Identity()).gsJ()
          } else {
            sJ = (JJ.rotation ?? eJ.Jt.Zero()).gsJ()
          }
        else if ("translation" === ZJ) {
          sJ = (JJ.position ?? eJ.Jt.Zero()).gsJ()
        } else {
          sJ = (JJ.Nh ?? eJ.Jt.One()).gsJ()
        }
        return sJ
      }
      static _AddKeyframeValue(JJ, ZJ, cJ, nJ, WJ, PJ) {
        let xJ;
        const FJ = ZJ.dataType;
        if (FJ === We.b.ANIMATIONTYPE_VECTOR3) {
          let ZJ = JJ.value.gsJ();
          if ("rotation" === nJ) {
            const JJ = eJ.Jt.FromArray(ZJ);
            ZJ = eJ.Quaternion.RotationYawPitchRoll(JJ.y, JJ.x, JJ.z).gsJ()
          }
          cJ.push(ZJ)
        } else if (FJ === We.b.ANIMATIONTYPE_FLOAT) {
          if ("weights" === nJ) cJ.push([JJ.value]);
          else if (xJ = this._ConvertFactorToVector3OrQuaternion(JJ.value, WJ, ZJ, nJ, PJ), xJ) {
            if ("rotation" === nJ) {
              const JJ = PJ ? xJ : eJ.Quaternion.RotationYawPitchRoll(xJ.y, xJ.x, xJ.z).normalize();
              cJ.push(JJ.gsJ())
            }
            cJ.push(xJ.gsJ())
          }
        } else FJ === We.b.ANIMATIONTYPE_QUATERNION ? cJ.push(JJ.value.normalize().gsJ()) : sJ.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(JJ, ZJ, cJ) {
        let eJ, sJ, nJ = !1;
        if ("rotation" === ZJ && !cJ) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let WJ = 0, PJ = JJ.length; WJ < PJ; ++WJ)
          if (sJ = JJ[WJ], sJ.inTangent || sJ.outTangent)
            if (eJ) {
              if ("CUBICSPLINE" !== eJ) {
                eJ = "LINEAR", nJ = !0;
                break
              }
            } else eJ = "CUBICSPLINE";
        else if (eJ) {
          if ("CUBICSPLINE" === eJ || sJ.interpolation && 1 === sJ.interpolation && "STEP" !== eJ) {
            eJ = "LINEAR", nJ = !0;
            break
          }
        } else eJ = sJ.interpolation && 1 === sJ.interpolation ? "STEP" : "LINEAR";
        return eJ || (eJ = "LINEAR"), {
          interpolationType: eJ,
          shouldBakeAnimation: nJ
        }
      }
      static _AddSplineTangent(JJ, ZJ, cJ, sJ, nJ, WJ) {
        let PJ;
        const xJ = JJ === xe.INTANGENT ? nJ.inTangent : nJ.outTangent;
        if ("CUBICSPLINE" === sJ) {
          if ("rotation" === cJ)
            if (xJ)
              if (WJ) PJ = xJ.gsJ();
              else {
                const JJ = xJ;
                PJ = eJ.Quaternion.RotationYawPitchRoll(JJ.y, JJ.x, JJ.z).gsJ()
              }
          else PJ = [0, 0, 0, 0];
          else PJ = "weights" === cJ ? xJ ? [xJ] : [0] : xJ ? xJ.gsJ() : [0, 0, 0];
          ZJ.push(PJ)
        }
      }
      static _CalculateMinMaxKeyFrames(JJ) {
        let ZJ = 1 / 0,
          cJ = -1 / 0;
        return JJ.forEach((function(JJ) {
          ZJ = Math.min(ZJ, JJ.frame), cJ = Math.max(cJ, JJ.frame)
        })), {
          min: ZJ,
          max: cJ
        }
      }
    }

    function Se(JJ, ZJ, cJ, nJ, WJ, PJ) {
      const xJ = {
          attributes: {},
          influence: JJ.influence,
          name: JJ.name
        },
        FJ = ZJ.geometry;
      if (!FJ) return sJ.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), xJ;
      const hJ = PJ ? -1 : 1,
        SJ = eJ.Jt.Zero();
      let RJ, CJ;
      if (JJ.hasPositions) {
        const nJ = JJ.getPositions(),
          PJ = FJ.getVerticesData(iJ.c.PositionKind);
        if (PJ) {
          const JJ = new Float32Array(PJ.length),
            ZJ = [1 / 0, 1 / 0, 1 / 0],
            sJ = [-1 / 0, -1 / 0, -1 / 0];
          CJ = PJ.length / 3, RJ = 0;
          for (let cJ = RJ; cJ < CJ; ++cJ) {
            const WJ = eJ.Jt.FromArray(PJ, 3 * cJ);
            eJ.Jt.FromArray(nJ, 3 * cJ).subtractToRef(WJ, SJ), SJ.x *= hJ, ZJ[0] = Math.min(ZJ[0], SJ.x), sJ[0] = Math.max(sJ[0], SJ.x), ZJ[1] = Math.min(ZJ[1], SJ.y), sJ[1] = Math.max(sJ[1], SJ.y), ZJ[2] = Math.min(ZJ[2], SJ.z), sJ[2] = Math.max(sJ[2], SJ.z), JJ[3 * cJ] = SJ.x, JJ[3 * cJ + 1] = SJ.y, JJ[3 * cJ + 2] = SJ.z
          }
          const FJ = cJ.createBufferView(JJ, 12),
            iJ = cJ.createAccessor(FJ, "VEC3", 5126, nJ.length / 3, 0, {
              min: ZJ,
              max: sJ
            });
          WJ.push(iJ), xJ.attributes.POSITION = WJ.length - 1
        } else sJ.Tools.Warn(`Morph target positions for mesh ${ZJ.name} were not exported. Mesh does not have position vertex data`)
      }
      if (JJ.hasNormals) {
        const nJ = JJ.getNormals(),
          PJ = FJ.getVerticesData(iJ.c.NormalKind);
        if (PJ) {
          const JJ = new Float32Array(PJ.length);
          CJ = PJ.length / 3, RJ = 0;
          for (let cJ = RJ; cJ < CJ; ++cJ) {
            const ZJ = eJ.Jt.FromArray(PJ, 3 * cJ).normalize();
            eJ.Jt.FromArray(nJ, 3 * cJ).normalize().subtractToRef(ZJ, SJ), JJ[3 * cJ] = SJ.x * hJ, JJ[3 * cJ + 1] = SJ.y, JJ[3 * cJ + 2] = SJ.z
          }
          const ZJ = cJ.createBufferView(JJ, 12),
            sJ = cJ.createAccessor(ZJ, "VEC3", 5126, nJ.length / 3, 0);
          WJ.push(sJ), xJ.attributes.NORMAL = WJ.length - 1
        } else sJ.Tools.Warn(`Morph target normals for mesh ${ZJ.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (JJ.hasTangents) {
        const nJ = JJ.getTangents(),
          PJ = FJ.getVerticesData(iJ.c.TangentKind);
        if (PJ) {
          CJ = PJ.length / 4;
          const JJ = new Float32Array(3 * CJ);
          RJ = 0;
          for (let cJ = RJ; cJ < CJ; ++cJ) {
            const ZJ = eJ.Jt.FromArray(PJ, 4 * cJ);
            yc(ZJ);
            const sJ = eJ.Jt.FromArray(nJ, 3 * cJ);
            yc(sJ), sJ.subtractToRef(ZJ, SJ), JJ[3 * cJ] = SJ.x * hJ, JJ[3 * cJ + 1] = SJ.y, JJ[3 * cJ + 2] = SJ.z
          }
          const ZJ = cJ.createBufferView(JJ, 12),
            sJ = cJ.createAccessor(ZJ, "VEC3", 5126, CJ, 0);
          WJ.push(sJ), xJ.attributes.TANGENT = WJ.length - 1
        } else sJ.Tools.Warn(`Morph target tangents for mesh ${ZJ.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (JJ.hasColors) {
        const nJ = JJ.getColors(),
          PJ = FJ.getVerticesData(iJ.c.ColorKind),
          hJ = FJ.getVertexBuffer(iJ.c.ColorKind);
        if (PJ && hJ) {
          const JJ = hJ.getSize();
          CJ = PJ.length / JJ;
          const ZJ = new Float32Array(CJ * JJ);
          RJ = 0;
          for (let cJ = RJ; cJ < CJ; ++cJ)
            if (3 === JJ) {
              const sJ = eJ.Jt.FromArray(PJ, cJ * JJ);
              eJ.Jt.FromArray(nJ, cJ * JJ).subtractToRef(sJ, SJ), ZJ[3 * cJ] = SJ.x, ZJ[3 * cJ + 1] = SJ.y, ZJ[3 * cJ + 2] = SJ.z
            } else if (4 === JJ) {
            const sJ = new eJ.Vector4,
              WJ = eJ.Vector4.FromArray(PJ, cJ * JJ);
            eJ.Vector4.FromArray(nJ, cJ * JJ).subtractToRef(WJ, sJ), ZJ[4 * cJ] = sJ.x, ZJ[4 * cJ + 1] = sJ.y, ZJ[4 * cJ + 2] = sJ.z, ZJ[4 * cJ + 3] = sJ.w
          } else sJ.Tools.Warn(`Unsupported number of components for color attribute: ${JJ}`);
          const FJ = cJ.createBufferView(ZJ, 4 * JJ),
            iJ = cJ.createAccessor(FJ, 3 === JJ ? "VEC3" : "VEC4", 5126, CJ, 0);
          WJ.push(iJ), xJ.attributes.COLOR_0 = WJ.length - 1
        } else sJ.Tools.Warn(`Morph target colors for mesh ${ZJ.name} were not exported. Mesh does not have colors vertex data`)
      }
      return xJ
    }
    var Re = cJ(54157);
    class Ce {}
    Ce.DEFAULT_COLOR = BJ.b.White(), Ce.DEFAULT_WIDTH_ATTENUATED = 1, Ce.DEFAULT_WIDTH = .1;
    var te = cJ(43058);
    class ge {
      constructor(JJ) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = JJ
      }
      moveTo(JJ, ZJ) {
        this._currentPath = new te.j(JJ, ZJ), this._tempPaths.push(this._currentPath)
      }
      lineTo(JJ, ZJ) {
        this._currentPath.addLineTo(JJ, ZJ)
      }
      quadraticCurveTo(JJ, ZJ, cJ, eJ) {
        this._currentPath.addQuadraticCurveTo(JJ, ZJ, cJ, eJ, this._resolution)
      }
      bezierCurveTo(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this._currentPath.addBezierCurveTo(JJ, ZJ, cJ, eJ, sJ, nJ, this._resolution)
      }
      extractHoles() {
        for (const JJ of this._tempPaths) JJ.area() > 0 ? this._holes.push(JJ) : this._paths.push(JJ);
        if (!this._paths.length && this._holes.length) {
          const JJ = this._holes;
          this._holes = this._paths, this._paths = JJ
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

    function pe(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = nJ.glyphs[JJ] || nJ.glyphs["?"];
      if (!WJ) return null;
      const PJ = new ge(sJ);
      if (WJ.o) {
        const JJ = WJ.o.split(" ");
        for (let sJ = 0, nJ = JJ.length; sJ < nJ;) {
          switch (JJ[sJ++]) {
            case "m": {
              const nJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                WJ = parseInt(JJ[sJ++]) * ZJ + eJ;
              PJ.moveTo(nJ, WJ);
              break
            }
            case "l": {
              const nJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                WJ = parseInt(JJ[sJ++]) * ZJ + eJ;
              PJ.lineTo(nJ, WJ);
              break
            }
            case "q": {
              const nJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                WJ = parseInt(JJ[sJ++]) * ZJ + eJ,
                xJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                FJ = parseInt(JJ[sJ++]) * ZJ + eJ;
              PJ.quadraticCurveTo(xJ, FJ, nJ, WJ);
              break
            }
            case "b": {
              const nJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                WJ = parseInt(JJ[sJ++]) * ZJ + eJ,
                xJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                FJ = parseInt(JJ[sJ++]) * ZJ + eJ,
                iJ = parseInt(JJ[sJ++]) * ZJ + cJ,
                hJ = parseInt(JJ[sJ++]) * ZJ + eJ;
              PJ.bezierCurveTo(xJ, FJ, iJ, hJ, nJ, WJ);
              break
            }
          }
        }
      }
      return PJ.extractHoles(), {
        offsetX: WJ.ha * ZJ,
        shapePath: PJ
      }
    }

    function qe(JJ, ZJ, cJ, eJ) {
      const sJ = Array.from(JJ),
        nJ = ZJ / eJ.resolution,
        WJ = (eJ.boundingBox.yMax - eJ.boundingBox.yMin + eJ.underlineThickness) * nJ,
        PJ = [];
      let xJ = 0,
        FJ = 0;
      for (let iJ = 0; iJ < sJ.length; iJ++) {
        const JJ = sJ[iJ];
        if ("\n" === JJ) xJ = 0, FJ -= WJ;
        else {
          const ZJ = pe(JJ, nJ, xJ, FJ, cJ, eJ);
          ZJ && (xJ += ZJ.offsetX, PJ.push(ZJ.shapePath))
        }
      }
      return PJ
    }
    class je {
      static ConvertPoints(JJ, ZJ) {
        if (JJ.length && Array.isArray(JJ) && "number" === typeof JJ[0]) return [JJ];
        if (JJ.length && Array.isArray(JJ[0]) && "number" === typeof JJ[0][0]) return JJ;
        if (JJ.length && !Array.isArray(JJ[0]) && JJ[0] instanceof uJ.o) {
          const ZJ = [];
          for (let cJ = 0; cJ < JJ.length; cJ++) {
            const eJ = JJ[cJ];
            ZJ.push(eJ.x, eJ.y, eJ.z)
          }
          return [ZJ]
        }
        if (JJ.length > 0 && Array.isArray(JJ[0]) && JJ[0].length > 0 && JJ[0][0] instanceof uJ.o) {
          const ZJ = [],
            cJ = JJ;
          for (const JJ of cJ) ZJ.push(JJ.flatMap((JJ => [JJ.x, JJ.y, JJ.z])));
          return ZJ
        }
        if (JJ instanceof Float32Array) {
          if (ZJ?.floatArrayStride) {
            const cJ = [],
              eJ = 3 * ZJ.floatArrayStride;
            for (let ZJ = 0; ZJ < JJ.length; ZJ += eJ) {
              const sJ = new Array(eJ);
              for (let cJ = 0; cJ < eJ; cJ++) sJ[cJ] = JJ[ZJ + cJ];
              cJ.push(sJ)
            }
            return cJ
          }
          return [Array.from(JJ)]
        }
        if (JJ.length && JJ[0] instanceof Float32Array) {
          const ZJ = [];
          for (const cJ of JJ) ZJ.push(Array.from(cJ));
          return ZJ
        }
        return []
      }
      static OmitZeroLengthPredicate(JJ, ZJ, cJ) {
        const eJ = [];
        return ZJ.subtract(JJ).lengthSquared() > 0 && eJ.push([JJ, ZJ]), cJ.subtract(ZJ).lengthSquared() > 0 && eJ.push([ZJ, cJ]), JJ.subtract(cJ).lengthSquared() > 0 && eJ.push([cJ, JJ]), 0 === eJ.length ? null : eJ
      }
      static OmitDuplicatesPredicate(JJ, ZJ, cJ, eJ) {
        const sJ = [];
        return je._SearchInPoints(JJ, ZJ, eJ) || sJ.push([JJ, ZJ]), je._SearchInPoints(ZJ, cJ, eJ) || sJ.push([ZJ, cJ]), je._SearchInPoints(cJ, JJ, eJ) || sJ.push([cJ, JJ]), 0 === sJ.length ? null : sJ
      }
      static _SearchInPoints(JJ, ZJ, cJ) {
        for (const eJ of cJ)
          for (let cJ = 0; cJ < eJ.length; cJ++)
            if (eJ[cJ]?.equals(JJ) && (eJ[cJ + 1]?.equals(ZJ) || eJ[cJ - 1]?.equals(ZJ))) return !0;
        return !1
      }
      static MeshesToLines(JJ, ZJ) {
        const cJ = [];
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          const sJ = JJ[eJ],
            nJ = sJ.getVerticesData(OJ.j.PositionKind),
            WJ = sJ.cnJ();
          if (nJ && WJ)
            for (let JJ = 0, PJ = 0; JJ < WJ.length; JJ++) {
              const xJ = 3 * WJ[PJ++],
                FJ = 3 * WJ[PJ++],
                iJ = 3 * WJ[PJ++],
                hJ = new uJ.o(nJ[xJ], nJ[xJ + 1], nJ[xJ + 2]),
                SJ = new uJ.o(nJ[FJ], nJ[FJ + 1], nJ[FJ + 2]),
                RJ = new uJ.o(nJ[iJ], nJ[iJ + 1], nJ[iJ + 2]);
              if (ZJ) {
                const PJ = ZJ(hJ, SJ, RJ, cJ, JJ, xJ, sJ, eJ, nJ, WJ);
                if (PJ)
                  for (const JJ of PJ) cJ.push(JJ)
              } else cJ.push([hJ, SJ], [SJ, RJ], [RJ, hJ])
            }
        }
        return cJ
      }
      static ToVector3Array(JJ) {
        if (Array.isArray(JJ[0])) {
          const ZJ = [],
            cJ = JJ;
          for (const JJ of cJ) {
            const cJ = [];
            for (let ZJ = 0; ZJ < JJ.length; ZJ += 3) cJ.push(new uJ.o(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2]));
            ZJ.push(cJ)
          }
          return ZJ
        }
        const ZJ = JJ,
          cJ = [];
        for (let eJ = 0; eJ < ZJ.length; eJ += 3) cJ.push(new uJ.o(ZJ[eJ], ZJ[eJ + 1], ZJ[eJ + 2]));
        return cJ
      }
      static ToNumberArray(JJ) {
        return JJ.flatMap((JJ => [JJ.x, JJ.y, JJ.z]))
      }
      static GetPointsCountInfo(JJ) {
        const ZJ = new Array(JJ.length);
        let cJ = 0;
        for (let eJ = JJ.length; eJ--;) ZJ[eJ] = JJ[eJ].length / 3, cJ += ZJ[eJ];
        return {
          total: cJ,
          counts: ZJ
        }
      }
      static GetLineLength(JJ) {
        if (0 === JJ.length) return 0;
        let ZJ;
        ZJ = "number" === typeof JJ[0] ? je.ToVector3Array(JJ) : JJ;
        const cJ = uJ.k.Jt[0];
        let eJ = 0;
        for (let sJ = 0; sJ < ZJ.length - 1; sJ++) {
          const JJ = ZJ[sJ];
          eJ += ZJ[sJ + 1].subtractToRef(JJ, cJ).length()
        }
        return eJ
      }
      static GetLineLengthArray(JJ, ZJ) {
        const cJ = ZJ ? new Float32Array(ZJ, 0, JJ.length / 3) : new Float32Array(JJ.length / 3);
        let eJ = 0;
        for (let sJ = 0, nJ = JJ.length / 3 - 1; sJ < nJ; sJ++) {
          let ZJ = JJ[3 * sJ + 0],
            nJ = JJ[3 * sJ + 1],
            WJ = JJ[3 * sJ + 2];
          ZJ -= JJ[3 * sJ + 3], nJ -= JJ[3 * sJ + 4], WJ -= JJ[3 * sJ + 5];
          eJ += Math.sqrt(ZJ * ZJ + nJ * nJ + WJ * WJ), cJ[sJ + 1] = eJ
        }
        return cJ
      }
      static SegmentizeSegmentByCount(JJ, ZJ, cJ) {
        const eJ = [],
          sJ = ZJ.subtract(JJ),
          nJ = uJ.k.Jt[0];
        nJ.eJJ(cJ);
        const WJ = uJ.k.Jt[1];
        sJ.divideToRef(nJ, WJ);
        let PJ = JJ.clone();
        eJ.push(PJ);
        for (let xJ = 0; xJ < cJ; xJ++) PJ = PJ.clone(), eJ.push(PJ.addInPlace(WJ));
        return eJ
      }
      static SegmentizeLineBySegmentLength(JJ, ZJ) {
        const cJ = JJ[0] instanceof uJ.o ? je.GetLineSegments(JJ) : "number" === typeof JJ[0] ? je.GetLineSegments(je.ToVector3Array(JJ)) : JJ,
          eJ = [];
        for (const sJ of cJ)
          if (sJ.length > ZJ) {
            const JJ = je.SegmentizeSegmentByCount(sJ.point1, sJ.point2, Math.ceil(sJ.length / ZJ));
            for (const ZJ of JJ) eJ.push(ZJ)
          } else eJ.push(sJ.point1), eJ.push(sJ.point2);
        return eJ
      }
      static SegmentizeLineBySegmentCount(JJ, ZJ) {
        const cJ = "number" === typeof JJ[0] ? je.ToVector3Array(JJ) : JJ,
          eJ = je.GetLineLength(cJ) / ZJ;
        return je.SegmentizeLineBySegmentLength(cJ, eJ)
      }
      static GetLineSegments(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < JJ.length - 1; cJ++) {
          const eJ = JJ[cJ],
            sJ = JJ[cJ + 1],
            nJ = sJ.subtract(eJ).length();
          ZJ.push({
            point1: eJ,
            point2: sJ,
            length: nJ
          })
        }
        return ZJ
      }
      static GetMinMaxSegmentLength(JJ) {
        const ZJ = je.GetLineSegments(JJ).sort((JJ => JJ.length));
        return {
          min: ZJ[0].length,
          max: ZJ[ZJ.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sJ = ZJ * cJ;
        let nJ = 0,
          WJ = 0;
        const PJ = JJ.length;
        for (let FJ = 0; FJ < PJ; FJ++) {
          if (sJ <= nJ + JJ[FJ].length) {
            WJ = FJ;
            break
          }
          nJ += JJ[FJ].length
        }
        const xJ = (sJ - nJ) / JJ[WJ].length;
        return JJ[WJ].point2.subtractToRef(JJ[WJ].point1, uJ.k.Jt[0]), uJ.k.Jt[0].scaleToRef(xJ, uJ.k.Jt[1]), eJ || uJ.k.Jt[1].addInPlace(JJ[WJ].point1), uJ.k.Jt[1].clone()
      }
      static GetCircleLinePoints(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / ZJ;
        const nJ = [];
        for (let WJ = 0; WJ <= ZJ; WJ++) nJ.push(new uJ.o(Math.cos(WJ * sJ) * JJ, Math.sin(WJ * sJ) * eJ, cJ));
        return nJ
      }
      static GetBezierLinePoints(JJ, ZJ, cJ, eJ) {
        return te.i.CreateQuadraticBezier(JJ, ZJ, cJ, eJ).getPoints().flatMap((JJ => [JJ.x, JJ.y, JJ.z]))
      }
      static GetArrowCap(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [JJ.clone(), JJ.add(ZJ.multiplyByFloats(cJ, cJ, cJ))],
          widths: [eJ, sJ, nJ, WJ]
        }
      }
      static GetPointsFromText(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const WJ = [],
          PJ = qe(JJ, ZJ, cJ, eJ);
        for (const xJ of PJ) {
          for (const JJ of xJ.paths) {
            const ZJ = [],
              cJ = JJ.getPoints();
            for (const JJ of cJ) ZJ.push(JJ.x, JJ.y, sJ);
            WJ.push(ZJ)
          }
          if (nJ)
            for (const JJ of xJ.holes) {
              const ZJ = [],
                cJ = JJ.getPoints();
              for (const JJ of cJ) ZJ.push(JJ.x, JJ.y, sJ);
              WJ.push(ZJ)
            }
        }
        return WJ
      }
      static Color3toRGBAUint8(JJ) {
        const ZJ = new Uint8Array(4 * JJ.length);
        for (let cJ = 0, eJ = 0; cJ < JJ.length; cJ++) ZJ[eJ++] = 255 * JJ[cJ].r, ZJ[eJ++] = 255 * JJ[cJ].g, ZJ[eJ++] = 255 * JJ[cJ].b, ZJ[eJ++] = 255;
        return ZJ
      }
      static CreateColorsTexture(JJ, ZJ, cJ, eJ) {
        const sJ = eJ.TC().getCaps().maxTextureSize ?? 1,
          nJ = ZJ.length > sJ ? sJ : ZJ.length,
          WJ = Math.ceil(ZJ.length / sJ);
        WJ > 1 && (ZJ = [...ZJ, ...Array(nJ * WJ - ZJ.length).fill(ZJ[0])]);
        const PJ = je.Color3toRGBAUint8(ZJ),
          xJ = new LJ.e(PJ, nJ, WJ, ic.e.TEXTUREFORMAT_RGBA, eJ, !1, !0, cJ);
        return xJ.name = JJ, xJ
      }
      static PrepareEmptyColorsTexture(JJ) {
        if (!Ce.EmptyColorsTexture) {
          const ZJ = new Uint8Array(4);
          Ce.EmptyColorsTexture = new LJ.e(ZJ, 1, 1, ic.e.TEXTUREFORMAT_RGBA, JJ, !1, !1, LJ.e.NEAREST_NEAREST), Ce.EmptyColorsTexture.name = "grlEmptyColorsTexture", Ce.EmptyColorsTexture.XM.addOnce((() => {
            Ce.EmptyColorsTexture = null
          }))
        }
        return Ce.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        Ce.EmptyColorsTexture?.dispose(), Ce.EmptyColorsTexture = null
      }
      static BooleanToNumber(JJ) {
        return JJ ? 1 : 0
      }
    }
    class Ie extends KJ.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class we extends lJ.d {
      isCompatible(JJ) {
        return !0
      }
      constructor(JJ, ZJ, cJ) {
        cJ = cJ || {
          color: Ce.DEFAULT_COLOR
        };
        const eJ = new Ie;
        eJ.GREASED_LINE_HAS_COLOR = !!cJ.color && !cJ.useColors, eJ.GREASED_LINE_SIZE_ATTENUATION = cJ.sizeAttenuation ?? !1, eJ.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === cJ.colorDistributionType, eJ.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (ZJ ?? JJ.rM()).useRightHandedSystem, eJ.GREASED_LINE_CAMERA_FACING = cJ.cameraFacing ?? !0, super(JJ, we.GREASED_LINE_MATERIAL_NAME, 200, eJ, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = cJ?.forceGLSL || we.ForceGLSL, this._scene = ZJ ?? JJ.rM(), this._engine = this._scene.TC(), this._cameraFacing = cJ.cameraFacing ?? !0, this.visibility = cJ.visibility ?? 1, this.useDash = cJ.useDash ?? !1, this.dashRatio = cJ.dashRatio ?? .5, this.dashOffset = cJ.dashOffset ?? 0, this.width = cJ.width ? cJ.width : cJ.sizeAttenuation ? Ce.DEFAULT_WIDTH_ATTENUATED : Ce.DEFAULT_WIDTH, this._sizeAttenuation = cJ.sizeAttenuation ?? !1, this.colorMode = cJ.colorMode ?? 0, this._color = cJ.color ?? null, this.useColors = cJ.useColors ?? !1, this._colorsDistributionType = cJ.colorDistributionType ?? 0, this.colorsSampling = cJ.colorsSampling ?? LJ.e.NEAREST_NEAREST, this._colors = cJ.colors ?? null, this.dashCount = cJ.dashCount ?? 1, this.resolution = cJ.resolution ?? new uJ.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), cJ.colorsTexture ? this.colorsTexture = cJ.colorsTexture : this._colors ? this.colorsTexture = je.CreateColorsTexture(`${JJ.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? Ce.DEFAULT_COLOR, je.PrepareEmptyColorsTexture(this._scene)), this._engine.XM.add((() => {
          je.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(JJ) {
        JJ.push("grl_offsets"), JJ.push("grl_widths"), JJ.push("grl_colorPointers"), JJ.push("grl_counters"), this._cameraFacing ? (JJ.push("grl_previousAndSide"), JJ.push("grl_nextAndCounters")) : JJ.push("grl_slopes")
      }
      getSamplers(JJ) {
        JJ.push("grl_colors")
      }
      getActiveTextures(JJ) {
        this.colorsTexture && JJ.push(this.colorsTexture)
      }
      getUniforms() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const ZJ = [{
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
        return this._cameraFacing && ZJ.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === JJ && ZJ.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: ZJ,
          vertex: this._cameraFacing && this._isGLSL(JJ) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(JJ) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(JJ) {
        if (this._cameraFacing) {
          JJ.pJJ("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || JJ.pJJ("viewProjection", this._scene.getTransformMatrix());
          const ZJ = uJ.k.Vector4[0];
          ZJ.x = this._aspect, ZJ.y = this._resolution.x, ZJ.z = this._resolution.y, ZJ.w = this.width, JJ.updateVector4("grl_aspect_resolution_lineWidth", ZJ)
        }
        const ZJ = uJ.k.Vector4[0];
        ZJ.x = je.BooleanToNumber(this.useDash), ZJ.y = this._dashArray, ZJ.z = this.dashOffset, ZJ.w = this.dashRatio, JJ.updateVector4("grl_dashOptions", ZJ);
        const cJ = uJ.k.Vector4[1];
        cJ.x = this.colorMode, cJ.y = this.visibility, cJ.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, cJ.w = je.BooleanToNumber(this.useColors), JJ.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", cJ), this._color && JJ.updateColor3("grl_singleColor", this._color);
        const eJ = this.colorsTexture ?? Ce.EmptyColorsTexture;
        JJ.setTexture("grl_colors", eJ), JJ.updateFloat2("grl_textureSize", eJ?.getSize().width ?? 1, eJ?.getSize().height ?? 1)
      }
      prepareDefines(JJ, ZJ, cJ) {
        JJ.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, JJ.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, JJ.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, JJ.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = ZJ.useRightHandedSystem, JJ.GREASED_LINE_CAMERA_FACING = this._cameraFacing, JJ.GREASED_LINE_USE_OFFSETS = !!cJ.offsets
      }
      getClassName() {
        return we.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(ZJ) ? function(JJ, ZJ) {
          if ("vertex" === JJ) {
            const JJ = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return ZJ && (JJ["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), JJ
          }
          return "fragment" === JJ ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(JJ, this._cameraFacing) : function(JJ, ZJ) {
          if ("vertex" === JJ) {
            const JJ = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return ZJ && (JJ["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), JJ
          }
          return "fragment" === JJ ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(JJ, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(JJ) {
        this.setColors(JJ)
      }
      setColors(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this._colors?.length ?? 0;
        if (this._colors = JJ, null !== JJ && 0 !== JJ.length) {
          if (!ZJ || cJ)
            if (this.colorsTexture && eJ === JJ.length && !cJ) {
              const ZJ = je.Color3toRGBAUint8(JJ);
              this.colorsTexture.update(ZJ)
            } else this.colorsTexture?.dispose(), this.colorsTexture = je.CreateColorsTexture(`${this._material.name}-colors-texture`, JJ, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(JJ) {
        this._dashCount = JJ, this._dashArray = 1 / JJ
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(JJ) {
        this._sizeAttenuation = JJ, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(JJ) {
        this.setColor(JJ)
      }
      setColor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== JJ || null !== this._color && null === JJ ? (this._color = JJ, ZJ || this.markAllDefinesAsDirty()) : this._color = JJ
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(JJ) {
        this._colorsDistributionType = JJ, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(JJ) {
        this._aspect = JJ.x / JJ.y, this._resolution = JJ
      }
      serialize() {
        const JJ = super.serialize(),
          ZJ = {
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
        return this._colors && (ZJ.colors = this._colors), this._color && (ZJ.color = this._color), JJ.greasedLineMaterialOptions = ZJ, JJ
      }
      parse(JJ, ZJ, cJ) {
        super.parse(JJ, ZJ, cJ);
        const eJ = JJ.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), eJ.color && this.setColor(eJ.color, !0), eJ.colorDistributionType && (this.colorsDistributionType = eJ.colorDistributionType), eJ.colors && (this.colors = eJ.colors), eJ.colorsSampling && (this.colorsSampling = eJ.colorsSampling), eJ.colorMode && (this.colorMode = eJ.colorMode), eJ.useColors && (this.useColors = eJ.useColors), eJ.visibility && (this.visibility = eJ.visibility), eJ.useDash && (this.useDash = eJ.useDash), eJ.dashCount && (this.dashCount = eJ.dashCount), eJ.dashRatio && (this.dashRatio = eJ.dashRatio), eJ.dashOffset && (this.dashOffset = eJ.dashOffset), eJ.width && (this.width = eJ.width), eJ.sizeAttenuation && (this.sizeAttenuation = eJ.sizeAttenuation), eJ.resolution && (this.resolution = eJ.resolution), this.colors ? this.colorsTexture = je.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, ZJ) : je.PrepareEmptyColorsTexture(ZJ), this.markAllDefinesAsDirty()
      }
      copyTo(JJ) {
        const ZJ = JJ;
        ZJ.colorsTexture?.dispose(), this._colors && (ZJ.colorsTexture = je.CreateColorsTexture(`${ZJ._material.name}-colors-texture`, this._colors, ZJ.colorsSampling, this._scene)), ZJ.setColor(this.color, !0), ZJ.colorsDistributionType = this.colorsDistributionType, ZJ.colorsSampling = this.colorsSampling, ZJ.colorMode = this.colorMode, ZJ.useColors = this.useColors, ZJ.visibility = this.visibility, ZJ.useDash = this.useDash, ZJ.dashCount = this.dashCount, ZJ.dashRatio = this.dashRatio, ZJ.dashOffset = this.dashOffset, ZJ.width = this.width, ZJ.sizeAttenuation = this.sizeAttenuation, ZJ.resolution = this.resolution, ZJ.markAllDefinesAsDirty()
      }
      _isGLSL(JJ) {
        return 0 === JJ || this._forceGLSL
      }
    }
    we.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", we.ForceGLSL = !1;
    var Le = cJ(42366),
      Ae = cJ(42377),
      be = cJ(40249),
      Ee = cJ(42440),
      He = cJ(41802);
    class ae extends Ee.r {
      constructor(JJ, ZJ, eJ) {
        const sJ = ZJ.TC(),
          nJ = sJ.isWebGPU && !(eJ.forceGLSL || ae.ForceGLSL),
          WJ = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        ZJ.useRightHandedSystem && WJ.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const PJ = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        eJ.cameraFacing ? (WJ.push("GREASED_LINE_CAMERA_FACING"), PJ.push("grl_previousAndSide", "grl_nextAndCounters")) : (PJ.push("grl_slopes"), PJ.push("grl_counters"));
        const xJ = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (nJ || xJ.push("world", "viewProjection", "view", "projection"), super(JJ, ZJ, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: nJ ? ["Scene", "Mesh"] : void 0,
            attributes: PJ,
            uniforms: xJ,
            samplers: nJ ? [] : ["grlColors"],
            defines: WJ,
            extraInitializationsAsync: async () => {
              nJ ? await Promise.all([cJ.e(653).then((() => cJ(65486))), cJ.e(709).then((() => cJ(65490)))]) : await Promise.all([cJ.e(646).then((() => cJ(65499))), cJ.e(710).then((() => cJ(65506)))])
            },
            shaderLanguage: nJ ? 1 : 0
          }), this._color = BJ.b.White(), this._colorsDistributionType = 0, this._colorsTexture = null, eJ = eJ || {
            color: Ce.DEFAULT_COLOR
          }, this.visibility = eJ.visibility ?? 1, this.useDash = eJ.useDash ?? !1, this.dashRatio = eJ.dashRatio ?? .5, this.dashOffset = eJ.dashOffset ?? 0, this.dashCount = eJ.dashCount ?? 1, this.width = eJ.width ? eJ.width : eJ.sizeAttenuation && eJ.cameraFacing ? Ce.DEFAULT_WIDTH_ATTENUATED : Ce.DEFAULT_WIDTH, this.sizeAttenuation = eJ.sizeAttenuation ?? !1, this.color = eJ.color ?? BJ.b.White(), this.useColors = eJ.useColors ?? !1, this.colorsDistributionType = eJ.colorDistributionType ?? 0, this.colorsSampling = eJ.colorsSampling ?? LJ.e.NEAREST_NEAREST, this.colorMode = eJ.colorMode ?? 0, this._colors = eJ.colors ?? null, this._cameraFacing = eJ.cameraFacing ?? !0, this.resolution = eJ.resolution ?? new uJ.n(sJ.getRenderWidth(), sJ.getRenderHeight()), eJ.colorsTexture ? this.colorsTexture = eJ.colorsTexture : this._colors ? this.colorsTexture = je.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, ZJ) : (this._color = this._color ?? Ce.DEFAULT_COLOR, this.colorsTexture = je.PrepareEmptyColorsTexture(ZJ)), nJ) {
          const JJ = new He.c;
          JJ.setParameters(), JJ.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", JJ)
        }
        sJ.XM.add((() => {
          je.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== Ce.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new uJ.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(JJ) {
        this.setColors(JJ)
      }
      setColors(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this._colors?.length ?? 0;
        if (this._colors = JJ, null !== JJ && 0 !== JJ.length) {
          if (!ZJ || cJ)
            if (this._colorsTexture && eJ === JJ.length && !cJ) {
              const ZJ = je.Color3toRGBAUint8(JJ);
              this._colorsTexture.update(ZJ)
            } else this._colorsTexture && this._colorsTexture !== Ce.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = je.CreateColorsTexture(`${this.name}-colors-texture`, JJ, this.colorsSampling, this.rM())
        } else {
          this._colorsTexture && this._colorsTexture !== Ce.EmptyColorsTexture && this._colorsTexture.dispose();
          const JJ = this.rM();
          JJ && (this.colorsTexture = je.PrepareEmptyColorsTexture(JJ))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(JJ) {
        this._colorsTexture = JJ, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(JJ) {
        this._width = JJ, this.setFloat("grlWidth", JJ)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(JJ) {
        this._useColors = JJ, this.setFloat("grlUseColors", je.BooleanToNumber(JJ))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(JJ) {
        this._colorsSampling = JJ
      }
      get visibility() {
        return this._visibility
      }
      set visibility(JJ) {
        this._visibility = JJ, this.setFloat("grlVisibility", JJ)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(JJ) {
        this._useDash = JJ, this.setFloat("grlUseDash", je.BooleanToNumber(JJ))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(JJ) {
        this._dashOffset = JJ, this.setFloat("grlDashOffset", JJ)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(JJ) {
        this._dashRatio = JJ, this.setFloat("grlDashRatio", JJ)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(JJ) {
        this._dashCount = JJ, this._dashArray = 1 / JJ, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(JJ) {
        this._sizeAttenuation = JJ, this.setFloat("grlSizeAttenuation", je.BooleanToNumber(JJ))
      }
      get color() {
        return this._color
      }
      set color(JJ) {
        this.setColor(JJ)
      }
      setColor(JJ) {
        JJ = JJ ?? Ce.DEFAULT_COLOR, this._color = JJ, this.setColor3("grlColor", JJ)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(JJ) {
        this._colorsDistributionType = JJ, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(JJ) {
        this._colorMode = JJ, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(JJ) {
        this._resolution = JJ, this.setVector2("grlResolution", JJ), this.setFloat("grlAspect", JJ.x / JJ.y)
      }
      serialize() {
        const JJ = super.serialize(),
          ZJ = {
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
        return this._colors && (ZJ.colors = this._colors), JJ.greasedLineMaterialOptions = ZJ, JJ
      }
      parse(JJ, ZJ, cJ) {
        const eJ = JJ.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), eJ.color && (this.color = eJ.color), eJ.colorDistributionType && (this.colorsDistributionType = eJ.colorDistributionType), eJ.colorsSampling && (this.colorsSampling = eJ.colorsSampling), eJ.colorMode && (this.colorMode = eJ.colorMode), eJ.useColors && (this.useColors = eJ.useColors), eJ.visibility && (this.visibility = eJ.visibility), eJ.useDash && (this.useDash = eJ.useDash), eJ.dashCount && (this.dashCount = eJ.dashCount), eJ.dashRatio && (this.dashRatio = eJ.dashRatio), eJ.dashOffset && (this.dashOffset = eJ.dashOffset), eJ.width && (this.width = eJ.width), eJ.sizeAttenuation && (this.sizeAttenuation = eJ.sizeAttenuation), eJ.resolution && (this.resolution = eJ.resolution), eJ.colors ? this.colorsTexture = je.CreateColorsTexture(`${this.name}-colors-texture`, eJ.colors, this.colorsSampling, this.rM()) : this.colorsTexture = je.PrepareEmptyColorsTexture(ZJ), this._cameraFacing = eJ.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var ve, ze, Qe;
    ae.ForceGLSL = !1,
      function(JJ) {
        JJ[JJ.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", JJ[JJ.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(ve || (ve = {})),
      function(JJ) {
        JJ[JJ.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", JJ[JJ.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", JJ[JJ.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(ze || (ze = {})),
      function(JJ) {
        JJ[JJ.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", JJ[JJ.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", JJ[JJ.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", JJ[JJ.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", JJ[JJ.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Qe || (Qe = {}));
    class Ve extends Le.b {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, null, null, !1, !1), this.name = JJ, this._options = cJ, this._lazy = !1, this._updatable = !1, this._engine = ZJ.TC(), this._lazy = cJ.lazy ?? !1, this._updatable = cJ.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = cJ.colorPointers ?? [], this._widths = cJ.widths ?? new Array(cJ.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(JJ) {
        let ZJ = 0;
        for (const eJ of this._points) ZJ += eJ.length;
        const cJ = ZJ / 3 * 2 - this._widths.length;
        for (let eJ = 0; eJ < cJ; eJ++) this._widths.push(JJ)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.ct && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(JJ, ZJ) {
        for (const cJ of JJ) this._points.push(cJ);
        this._lazy || this.setPoints(this._points, ZJ)
      }
      dispose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(JJ, ZJ)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(JJ) {
        this._uvs = JJ instanceof Float32Array ? JJ : new Float32Array(JJ), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(JJ) {
        this.material instanceof ae && this.material.setDefine("GREASED_LINE_USE_OFFSETS", JJ?.length > 0), this._offsets = JJ, this._offsetsBuffer ? this._offsetsBuffer.update(JJ) : this._createOffsetsBuffer(JJ)
      }
      get widths() {
        return this._widths
      }
      set widths(JJ) {
        this._widths = JJ, this._lazy || this._widthsBuffer && this._widthsBuffer.update(JJ)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(JJ) {
        this._colorPointers = JJ, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(JJ)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof ae) return this.material;
        const JJ = this.material?.pluginManager?.getPlugin(we.GREASED_LINE_MATERIAL_NAME);
        return JJ || void 0
      }
      get points() {
        const JJ = [];
        return be.b.DeepCopy(this._points, JJ), JJ
      }
      setPoints(JJ, ZJ) {
        this._points = je.ConvertPoints(JJ, ZJ?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), ZJ?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, ZJ)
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
      serialize(JJ) {
        super.serialize(JJ), JJ.type = this.getClassName(), JJ.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new Ae.b;
        return ZJ.positions = this._vertexPositions, ZJ.indices = this._indices, ZJ.uvs = this._uvs, JJ && (ZJ.normals = [], Ae.b.ComputeNormals(this._vertexPositions, this._indices, ZJ.normals)), ZJ.applyToMesh(this, this._options.updatable), ZJ
      }
      _createOffsetsBuffer(JJ) {
        const ZJ = this._scene.TC(),
          cJ = new OJ.d(ZJ, JJ, this._updatable, 3);
        this.setVerticesBuffer(cJ.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = cJ
      }
    }
    class Ge {
      constructor(JJ, ZJ) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = JJ, this.wasAddedByNoopNode = ZJ
      }
      getIndicesAccessor(JJ, ZJ, cJ, eJ, sJ) {
        return this._indicesAccessorMap.get(JJ)?.get(ZJ)?.get(cJ)?.get(eJ)?.get(sJ)
      }
      setIndicesAccessor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = this._indicesAccessorMap.get(JJ);
        WJ || (WJ = new Map, this._indicesAccessorMap.set(JJ, WJ));
        let PJ = WJ.get(ZJ);
        PJ || (PJ = new Map, WJ.set(ZJ, PJ));
        let xJ = PJ.get(cJ);
        xJ || (xJ = new Map, PJ.set(cJ, xJ));
        let FJ = xJ.get(eJ);
        FJ || (FJ = new Map, xJ.set(eJ, FJ)), FJ.set(sJ, nJ)
      }
      pushExportedNode(JJ) {
        this._exportedNodes.has(JJ) || this._exportedNodes.add(JJ)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(JJ) {
        return this._vertexBufferViewMap.get(JJ)
      }
      setVertexBufferView(JJ, ZJ) {
        this._vertexBufferViewMap.set(JJ, ZJ)
      }
      setRemappedBufferView(JJ, ZJ, cJ) {
        this._remappedBufferView.set(JJ, new Map), this._remappedBufferView.get(JJ).set(ZJ, cJ)
      }
      getRemappedBufferView(JJ, ZJ) {
        return this._remappedBufferView.get(JJ)?.get(ZJ)
      }
      getVertexAccessor(JJ, ZJ, cJ) {
        return this._vertexAccessorMap.get(JJ)?.get(ZJ)?.get(cJ)
      }
      setVertexAccessor(JJ, ZJ, cJ, eJ) {
        let sJ = this._vertexAccessorMap.get(JJ);
        sJ || (sJ = new Map, this._vertexAccessorMap.set(JJ, sJ));
        let nJ = sJ.get(ZJ);
        nJ || (nJ = new Map, sJ.set(ZJ, nJ)), nJ.set(cJ, eJ)
      }
      hasVertexColorAlpha(JJ) {
        return this._vertexMapColorAlpha.get(JJ) || !1
      }
      setHasVertexColorAlpha(JJ, ZJ) {
        return this._vertexMapColorAlpha.set(JJ, ZJ)
      }
      getMesh(JJ) {
        return this._meshMap.get(JJ)
      }
      setMesh(JJ, ZJ) {
        this._meshMap.set(JJ, ZJ)
      }
      bindMorphDataToMesh(JJ, ZJ) {
        const cJ = this._meshMorphTargetMap.get(JJ) || [];
        this._meshMorphTargetMap.set(JJ, cJ), -1 === cJ.indexOf(ZJ) && cJ.push(ZJ)
      }
      getMorphTargetsFromMesh(JJ) {
        return this._meshMorphTargetMap.get(JJ)
      }
    }
    class ke {
      _ApplyExtension(JJ, ZJ, cJ, eJ) {
        if (cJ >= ZJ.length) return Promise.resolve(JJ);
        const sJ = eJ(ZJ[cJ], JJ);
        return sJ ? sJ.then((async JJ => JJ ? await this._ApplyExtension(JJ, ZJ, cJ + 1, eJ) : null)) : this._ApplyExtension(JJ, ZJ, cJ + 1, eJ)
      }
      _ApplyExtensions(JJ, ZJ) {
        const cJ = [];
        for (const eJ of ke._ExtensionNames) cJ.push(this._extensions[eJ]);
        return this._ApplyExtension(JJ, cJ, 0, ZJ)
      }
      _extensionsPostExportNodeAsync(JJ, ZJ, cJ, eJ, sJ) {
        return this._ApplyExtensions(ZJ, ((ZJ, nJ) => ZJ.postExportNodeAsync && ZJ.postExportNodeAsync(JJ, nJ, cJ, eJ, sJ, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(JJ, ZJ, cJ) {
        return this._ApplyExtensions(ZJ, ((ZJ, eJ) => ZJ.postExportMaterialAsync && ZJ.postExportMaterialAsync(JJ, eJ, cJ)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        return await Promise.all(ke._ExtensionNames.map((async sJ => {
          const nJ = this._extensions[sJ];
          if (nJ.postExportMaterialAdditionalTexturesAsync) {
            const sJ = await nJ.postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ);
            eJ.push(...sJ)
          }
        }))), eJ
      }
      _extensionsPostExportTextures(JJ, ZJ, cJ) {
        for (const eJ of ke._ExtensionNames) {
          const sJ = this._extensions[eJ];
          sJ.postExportTexture && sJ.postExportTexture(JJ, ZJ, cJ)
        }
      }
      _extensionsPostExportMeshPrimitive(JJ) {
        for (const ZJ of ke._ExtensionNames) {
          const cJ = this._extensions[ZJ];
          cJ.postExportMeshPrimitive && cJ.postExportMeshPrimitive(JJ, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const JJ of ke._ExtensionNames) {
          const ZJ = this._extensions[JJ];
          ZJ.preGenerateBinaryAsync && await ZJ.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(JJ) {
        for (const ZJ of ke._ExtensionNames) {
          const cJ = this._extensions[ZJ];
          cJ.enabled && JJ(cJ)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((JJ => {
          var ZJ, cJ, eJ;
          JJ.wasUsed && ((ZJ = this._glTF).extensionsUsed || (ZJ.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(JJ.name) && this._glTF.extensionsUsed.push(JJ.name), JJ.required && ((cJ = this._glTF).extensionsRequired || (cJ.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(JJ.name) && this._glTF.extensionsRequired.push(JJ.name)), (eJ = this._glTF).extensions || (eJ.extensions = {}), JJ.onExporting && JJ.onExporting())
        }))
      }
      _loadExtensions() {
        for (const JJ of ke._ExtensionNames) {
          const ZJ = ke._ExtensionFactories[JJ](this);
          this._extensions[JJ] = ZJ
        }
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tJ.d.LastCreatedScene,
          ZJ = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${CJ.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new zc(this), this._extensions = {}, this._bufferManager = new ce, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !JJ) throw new Error("No scene available to export");
        this._babylonScene = JJ, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: JJ => JJ?.Zk?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...ZJ
        }, this._loadExtensions()
      }
      dispose() {
        for (const JJ in this._extensions) {
          this._extensions[JJ].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        ke.UnregisterExtension(JJ) && sJ.Tools.Warn(`Extension with the name ${JJ} already exists`), ke._ExtensionFactories[JJ] = ZJ;
        const eJ = cJ ?? 0;
        ke._ExtensionOrders[JJ] = eJ;
        let nJ = ke._ExtensionNames.length;
        for (let sJ = 0; sJ < ke._ExtensionNames.length; sJ++) {
          const JJ = ke._ExtensionNames[sJ];
          if (eJ < ke._ExtensionOrders[JJ]) {
            nJ = sJ;
            break
          }
        }
        ke._ExtensionNames.splice(nJ, 0, JJ)
      }
      static UnregisterExtension(JJ) {
        if (!ke._ExtensionFactories[JJ]) return !1;
        delete ke._ExtensionFactories[JJ], delete ke._ExtensionOrders[JJ];
        const ZJ = ke._ExtensionNames.indexOf(JJ);
        return -1 !== ZJ && ke._ExtensionNames.splice(ZJ, 1), !0
      }
      _generateJSON(JJ, ZJ, cJ) {
        const eJ = {
          byteLength: JJ
        };
        return eJ.byteLength && (this._glTF.buffers = [eJ]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.hg = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (eJ.uri = ZJ + ".bin"), cJ ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(JJ) {
        const ZJ = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const cJ = this._generateJSON(ZJ.byteLength, JJ, !0),
          eJ = new Blob([ZJ], {
            type: "application/octet-stream"
          }),
          sJ = JJ + ".gltf",
          nJ = JJ + ".bin",
          WJ = new FJ;
        if (WJ.files[sJ] = cJ, WJ.files[nJ] = eJ, this._imageData)
          for (const PJ in this._imageData) WJ.files[PJ] = this._imageData[PJ];
        return WJ
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(JJ) {
        const ZJ = JJ % 4;
        return 0 === ZJ ? ZJ : 4 - ZJ
      }
      async generateGLBAsync(JJ) {
        this._shouldUseGlb = !0;
        const ZJ = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const cJ = this._generateJSON(ZJ.byteLength),
          eJ = JJ + ".glb";
        let sJ, nJ = cJ.length;
        if ("undefined" !== typeof TextEncoder) {
          sJ = (new TextEncoder).encode(cJ), nJ = sJ.length
        }
        const WJ = this._getPadding(nJ),
          PJ = this._getPadding(ZJ.byteLength),
          xJ = 28 + nJ + WJ + ZJ.byteLength + PJ,
          iJ = new Je(xJ);
        if (iJ.writeUInt32(1179937895), iJ.writeUInt32(2), iJ.writeUInt32(xJ), iJ.writeUInt32(nJ + WJ), iJ.writeUInt32(1313821514), sJ) iJ.writeTypedArray(sJ);
        else {
          const JJ = "_".charCodeAt(0);
          for (let ZJ = 0; ZJ < nJ; ++ZJ) {
            const eJ = cJ.charCodeAt(ZJ);
            eJ != cJ.codePointAt(ZJ) ? iJ.writeUInt8(JJ) : iJ.writeUInt8(eJ)
          }
        }
        for (let FJ = 0; FJ < WJ; ++FJ) iJ.writeUInt8(32);
        iJ.writeUInt32(ZJ.byteLength + PJ), iJ.writeUInt32(5130562), iJ.writeTypedArray(ZJ);
        for (let FJ = 0; FJ < PJ; ++FJ) iJ.writeUInt8(0);
        const hJ = new FJ;
        return hJ.files[eJ] = new Blob([iJ.getOutputData()], {
          type: "application/octet-stream"
        }), hJ
      }
      _setNodeTransformation(JJ, ZJ, cJ) {
        if (ZJ.getPivotPoint().equalsWithEpsilon(Mc, Gc.b) || sJ.Tools.Warn("Pivot points are not supported in the glTF serializer"), !ZJ.position.equalsWithEpsilon(Mc, Gc.b)) {
          const sJ = eJ.TmpVectors.Jt[0].yV(ZJ.position);
          cJ && Dc(sJ), JJ.translation = sJ.gsJ()
        }
        ZJ.Nh.equalsWithEpsilon(uc, Gc.b) || (JJ.scale = ZJ.Nh.gsJ());
        const nJ = ZJ.rotationQuaternion?.clone() || eJ.Quaternion.FromEulerAngles(ZJ.rotation.x, ZJ.rotation.y, ZJ.rotation.z);
        nJ.equalsWithEpsilon(Yc, Gc.b) || (cJ && Bc(nJ), JJ.rotation = nJ.normalize().gsJ())
      }
      _setCameraTransformation(JJ, ZJ, cJ) {
        const sJ = eJ.TmpVectors.Jt[0],
          nJ = eJ.TmpVectors.Quaternion[0],
          WJ = ZJ.getWorldMatrix();
        if (ZJ.parent) {
          const JJ = ZJ.parent.getWorldMatrix().invertToRef(eJ.TmpVectors.Matrix[0]);
          WJ.multiplyToRef(JJ, eJ.TmpVectors.Matrix[1]).decompose(void 0, nJ, sJ)
        } else WJ.decompose(void 0, nJ, sJ);
        sJ.equalsWithEpsilon(Mc, Gc.b) || (cJ && Dc(sJ), JJ.translation = sJ.gsJ()), cJ && Bc(nJ), this._babylonScene.useRightHandedSystem || rc(nJ), nJ.equalsWithEpsilon(Yc, Gc.b) || (JJ.rotation = nJ.gsJ())
      }
      _listAvailableCameras() {
        for (const JJ of this._babylonScene.cameras) {
          const ZJ = {
            type: JJ.mode === ee.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (JJ.name && (ZJ.name = JJ.name), "perspective" === ZJ.type) ZJ.perspective = {
            aspectRatio: JJ.TC().getAspectRatio(JJ),
            yfov: JJ.fovMode === ee.b.FOVMODE_VERTICAL_FIXED ? JJ.fov : JJ.fov * JJ.TC().getAspectRatio(JJ),
            znear: JJ.minZ,
            zfar: JJ.maxZ
          };
          else if ("orthographic" === ZJ.type) {
            const cJ = JJ.orthoLeft && JJ.orthoRight ? .5 * (JJ.orthoRight - JJ.orthoLeft) : .5 * JJ.TC().getRenderWidth(),
              eJ = JJ.orthoBottom && JJ.orthoTop ? .5 * (JJ.orthoTop - JJ.orthoBottom) : .5 * JJ.TC().getRenderHeight();
            ZJ.orthographic = {
              xmag: cJ,
              ymag: eJ,
              znear: JJ.minZ,
              zfar: JJ.maxZ
            }
          }
          this._camerasMap.set(JJ, ZJ)
        }
      }
      _exportAndAssignCameras() {
        const JJ = Array.from(this._camerasMap.values());
        for (const ZJ of JJ) {
          const JJ = this._nodesCameraMap.get(ZJ);
          if (void 0 !== JJ) {
            this._cameras.push(ZJ);
            for (const ZJ of JJ) ZJ.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const JJ of this._babylonScene.skeletons) {
          if (JJ.bones.length <= 0) continue;
          const ZJ = {
            joints: []
          };
          this._skinMap.set(JJ, ZJ)
        }
      }
      _exportAndAssignSkeletons(JJ) {
        for (const cJ of this._babylonScene.skeletons) {
          if (cJ.bones.length <= 0) continue;
          const nJ = this._skinMap.get(cJ);
          if (void 0 == nJ) continue;
          const WJ = {};
          let PJ = -1;
          for (let JJ = 0; JJ < cJ.bones.length; ++JJ) {
            const ZJ = cJ.bones[JJ],
              eJ = ZJ.getIndex() ?? JJ; - 1 !== eJ && (WJ[eJ] = ZJ, eJ > PJ && (PJ = eJ))
          }
          const xJ = [];
          for (let cJ = 0; cJ <= PJ; ++cJ) {
            const PJ = WJ[cJ],
              FJ = PJ.getTransformNode(),
              iJ = FJ ? this._nodeMap.get(FJ) : void 0;
            if (void 0 === iJ) {
              sJ.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            nJ.joints.push(iJ);
            const hJ = PJ.getAbsoluteInverseBindMatrix().clone();
            JJ.has(FJ) && (ZJ = hJ, kc.invertToRef(eJ.TmpVectors.Matrix[0]).multiplyToRef(ZJ, ZJ).multiplyToRef(kc, ZJ)), xJ.push(hJ)
          }
          const FJ = this._nodesSkinMap.get(nJ);
          if (nJ.joints.length > 0 && void 0 !== FJ) {
            const JJ = new Float32Array(16 * xJ.length);
            xJ.forEach(((ZJ, cJ) => {
              JJ.set(ZJ.m, 16 * cJ)
            }));
            const ZJ = this._bufferManager.createBufferView(JJ);
            this._accessors.push(this._bufferManager.createAccessor(ZJ, "MAT4", 5126, xJ.length)), nJ.inverseBindMatrices = this._accessors.length - 1, this._skins.push(nJ);
            const cJ = this._skins.length - 1;
            for (const eJ of FJ) eJ.skin = cJ
          }
        }
        var ZJ
      }
      async _exportSceneAsync() {
        const JJ = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const ZJ = this._options.metadataSelector(this._babylonScene.metadata);
          ZJ && (JJ.extras = ZJ)
        }
        const ZJ = new Array,
          cJ = new Array,
          eJ = new Array,
          sJ = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let nJ;
        if (sJ && !this._options.includeCoordinateSystemConversionNodes)
          for (const FJ of this._babylonScene.animationGroups)
            for (const JJ of FJ.targetedAnimations) {
              const ZJ = JJ.target;
              ZJ instanceof hJ.c && !ZJ.parent && (nJ ?? (nJ = new Set)).add(ZJ)
            }
        for (const FJ of this._babylonScene.rootNodes) {
          const JJ = FJ.animations,
            WJ = !!JJ && JJ.length > 0 || nJ?.has(FJ);
          sJ && !this._options.includeCoordinateSystemConversionNodes && dc(FJ, this._babylonScene.useRightHandedSystem) && !WJ ? eJ.push(...FJ.getChildren()) : this._babylonScene.useRightHandedSystem ? ZJ.push(FJ) : cJ.push(FJ)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const WJ = new Ge(!0, !1);
        JJ.nodes.push(...await this._exportNodesAsync(cJ, WJ));
        const PJ = new Ge(!1, !1);
        JJ.nodes.push(...await this._exportNodesAsync(ZJ, PJ));
        const xJ = new Ge(!1, !0);
        JJ.nodes.push(...await this._exportNodesAsync(eJ, xJ)), JJ.nodes.length && this._scenes.push(JJ), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(WJ.getNodesSet()), this._babylonScene.animationGroups.length && he._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, WJ.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(JJ) {
        return this._nodeMap.get(JJ)
      }
      _getAnimationIndex(JJ) {
        return this._animationGroupMap.get(JJ)
      }
      _getCameraIndex(JJ) {
        const ZJ = this._camerasMap.get(JJ);
        if (!ZJ) return;
        const cJ = this._cameras.indexOf(ZJ);
        return cJ >= 0 ? cJ : void 0
      }
      _getMaterialIndex(JJ) {
        return this._materialMap.get(JJ)
      }
      _getRootIndex(JJ, ZJ) {
        switch (JJ) {
          case "nodes":
            return this._getNodeIndex(ZJ);
          case "animations":
            return this._getAnimationIndex(ZJ);
          case "cameras":
            return this._getCameraIndex(ZJ);
          case "materials":
            return this._getMaterialIndex(ZJ);
          case "meshes": {
            const JJ = this._getNodeIndex(ZJ);
            return void 0 === JJ ? void 0 : this._nodes[JJ]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(ZJ)?.index;
          case "images": {
            const JJ = this._materialExporter.getTextureInfo(ZJ)?.index;
            if (void 0 === JJ) return;
            const cJ = this._textures[JJ];
            for (const ZJ of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const JJ = cJ?.extensions?.[ZJ]?.source;
              if ("number" === typeof JJ) return JJ
            }
            return cJ?.source
          }
          case "samplers": {
            const JJ = this._materialExporter.getTextureInfo(ZJ)?.index;
            return void 0 === JJ ? void 0 : this._textures[JJ]?.sampler
          }
          case "skins": {
            const JJ = this._skinMap.get(ZJ),
              cJ = JJ ? this._skins.indexOf(JJ) : -1;
            return cJ >= 0 ? cJ : void 0
          }
          case "scenes":
            return ZJ === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(JJ, ZJ, cJ) {
        const eJ = this._nodes[JJ];
        if (!eJ) throw new Error(`Cannot write ${ZJ}: glTF node ${JJ} does not exist.`);
        eJ.extensions || (eJ.extensions = {}), eJ.extensions[ZJ] = cJ
      }
      _shouldExportNode(JJ) {
        let ZJ = this._shouldExportNodeMap.get(JJ);
        return void 0 === ZJ && (ZJ = this._options.shouldExportNode(JJ), this._shouldExportNodeMap.set(JJ, ZJ)), ZJ
      }
      async _exportNodesAsync(JJ, ZJ) {
        const cJ = new Array;
        this._exportBuffers(JJ, ZJ);
        for (const eJ of JJ) await this._exportNodeAsync(eJ, cJ, ZJ);
        return cJ
      }
      _collectBuffers(JJ, ZJ, cJ, eJ, sJ) {
        if (this._shouldExportNode(JJ) && JJ instanceof SJ.e && JJ.geometry) {
          const nJ = JJ.geometry.getVertexBuffers();
          if (nJ)
            for (const eJ in nJ) {
              if (!Nc(eJ)) continue;
              const WJ = nJ[eJ];
              sJ.setHasVertexColorAlpha(WJ, JJ.hasVertexAlpha);
              const PJ = WJ._buffer,
                xJ = ZJ.get(PJ) || [];
              ZJ.set(PJ, xJ), -1 === xJ.indexOf(WJ) && xJ.push(WJ);
              const FJ = cJ.get(WJ) || [];
              cJ.set(WJ, FJ), -1 === FJ.indexOf(JJ) && FJ.push(JJ)
            }
          const WJ = JJ.morphTargetManager;
          if (WJ)
            for (let ZJ = 0; ZJ < WJ.numTargets; ZJ++) {
              const cJ = WJ.getTarget(ZJ),
                sJ = eJ.get(cJ) || [];
              eJ.set(cJ, sJ), -1 === sJ.indexOf(JJ) && sJ.push(JJ)
            }
        }
        for (const nJ of JJ.getChildren()) this._collectBuffers(nJ, ZJ, cJ, eJ, sJ)
      }
      _exportBuffers(JJ, ZJ) {
        const cJ = new Map,
          eJ = new Map,
          sJ = new Map;
        for (const PJ of JJ) this._collectBuffers(PJ, cJ, eJ, sJ, ZJ);
        const nJ = Array.from(cJ.keys());
        for (const PJ of nJ) {
          const JJ = PJ.getData();
          if (!JJ) throw new Error("Buffer data is not available");
          const sJ = cJ.get(PJ);
          if (!sJ) continue;
          const nJ = sJ[0].byteStride;
          if (sJ.some((JJ => JJ.byteStride !== nJ))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const WJ = Xc(JJ).slice();
          for (const ZJ of sJ) {
            const JJ = eJ.get(ZJ),
              {
                byteOffset: cJ,
                byteStride: sJ,
                componentCount: nJ,
                type: PJ,
                count: xJ,
                normalized: FJ,
                kind: hJ
              } = Kc(ZJ, JJ);
            switch (hJ) {
              case iJ.c.NormalKind:
              case iJ.c.TangentKind:
                (0, Qc.g)(WJ, cJ, sJ, nJ, PJ, xJ, FJ, (JJ => {
                  const ZJ = Math.sqrt(JJ[0] * JJ[0] + JJ[1] * JJ[1] + JJ[2] * JJ[2]);
                  if (ZJ > 0) {
                    const cJ = 1 / ZJ;
                    JJ[0] *= cJ, JJ[1] *= cJ, JJ[2] *= cJ
                  }
                }));
                break;
              case iJ.c.ColorKind: {
                const ZJ = JJ.filter((JJ => JJ.material instanceof ne.StandardMaterial || null == JJ.material)).length;
                if (0 == ZJ) break;
                if (ZJ != JJ.length) {
                  aJ.b.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                PJ == iJ.c.UNSIGNED_BYTE && aJ.b.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const eJ = new gJ.Color3,
                  hJ = new gJ.b,
                  SJ = this._babylonScene.TC().useExactSrgbConversions;
                (0, Qc.g)(WJ, cJ, sJ, nJ, PJ, xJ, FJ, (JJ => {
                  3 === JJ.length ? (eJ.jh(JJ, 0), eJ.toLinearSpaceToRef(eJ, SJ), eJ.toArray(JJ, 0)) : (hJ.jh(JJ, 0), hJ.toLinearSpaceToRef(hJ, SJ), hJ.toArray(JJ, 0))
                }))
              }
            }
          }
          if (ZJ.convertToRightHanded) {
            for (const JJ of sJ) {
              const ZJ = eJ.get(JJ),
                {
                  byteOffset: cJ,
                  byteStride: sJ,
                  componentCount: nJ,
                  type: PJ,
                  count: xJ,
                  normalized: FJ,
                  kind: hJ
                } = Kc(JJ, ZJ);
              switch (hJ) {
                case iJ.c.PositionKind:
                case iJ.c.NormalKind:
                case iJ.c.TangentKind:
                  (0, Qc.g)(WJ, cJ, sJ, nJ, PJ, xJ, FJ, (JJ => {
                    JJ[0] = -JJ[0]
                  }))
              }
            }
            ZJ.convertedToRightHandedBuffers.set(PJ, WJ)
          }
          const xJ = this._bufferManager.createBufferView(WJ, nJ);
          ZJ.setVertexBufferView(PJ, xJ);
          const FJ = new Map;
          for (const ZJ of sJ) {
            const JJ = eJ.get(ZJ),
              {
                kind: cJ,
                totalVertices: sJ
              } = Kc(ZJ, JJ);
            switch (cJ) {
              case iJ.c.MatricesIndicesKind:
              case iJ.c.MatricesIndicesExtraKind:
                if (ZJ.type == iJ.c.FLOAT) {
                  const JJ = ZJ.getFloatData(sJ);
                  null !== JJ && FJ.set(ZJ, JJ)
                }
            }
          }
          0 !== FJ.size && aJ.b.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const hJ = Array.from(FJ.keys());
          for (const cJ of hJ) {
            const JJ = FJ.get(cJ);
            if (!JJ) continue;
            const eJ = JJ.some((JJ => JJ >= 256)),
              sJ = new(eJ ? Uint16Array : Uint8Array)(JJ.length);
            for (let ZJ = 0; ZJ < JJ.length; ZJ++) sJ[ZJ] = JJ[ZJ];
            const nJ = this._bufferManager.createBufferView(sJ, 4 * (eJ ? 2 : 1));
            ZJ.setRemappedBufferView(PJ, cJ, nJ)
          }
        }
        const WJ = Array.from(sJ.keys());
        for (const PJ of WJ) {
          const JJ = sJ.get(PJ);
          if (!JJ) continue;
          const cJ = Se(PJ, JJ[0], this._bufferManager, this._bufferViews, this._accessors, ZJ.convertToRightHanded);
          for (const eJ of JJ) ZJ.bindMorphDataToMesh(eJ, cJ)
        }
      }
      async _exportNodeAsync(JJ, ZJ, cJ) {
        let eJ = this._nodeMap.get(JJ);
        if (void 0 !== eJ) return void(ZJ.includes(eJ) || ZJ.push(eJ));
        const sJ = await this._createNodeAsync(JJ, cJ);
        if (sJ) {
          eJ = this._nodes.length, this._nodes.push(sJ), this._nodeMap.set(JJ, eJ), cJ.pushExportedNode(JJ), ZJ.push(eJ);
          const nJ = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            WJ = [];
          this._babylonScene.animationGroups.length || (he._CreateMorphTargetAnimationFromMorphTargetAnimations(JJ, nJ, WJ, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, cJ.convertToRightHanded, this._options.shouldExportAnimation), JJ.animations.length && he._CreateNodeAnimationFromNodeAnimations(JJ, nJ, WJ, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, cJ.convertToRightHanded, this._options.shouldExportAnimation)), nJ.channels.length && nJ.samplers.length && this._animations.push(nJ), WJ.forEach((JJ => {
            JJ.channels.length && JJ.samplers.length && this._animations.push(JJ)
          }))
        }
        const nJ = sJ ? [] : ZJ;
        for (const WJ of JJ.getChildren()) await this._exportNodeAsync(WJ, nJ, cJ);
        sJ && nJ.length && (sJ.children = nJ)
      }
      async _createNodeAsync(JJ, ZJ) {
        if (!this._shouldExportNode(JJ)) return null;
        const cJ = {};
        if (JJ.name && (cJ.name = JJ.name), JJ.metadata) {
          const ZJ = this._options.metadataSelector(JJ.metadata);
          ZJ && (cJ.extras = ZJ)
        }
        if (JJ instanceof hJ.c && (this._setNodeTransformation(cJ, JJ, ZJ.convertToRightHanded), JJ instanceof SJ.e)) {
          const eJ = JJ instanceof RJ.d ? JJ.xnJ : JJ;
          if (eJ.TE && eJ.TE.length > 0 && (cJ.mesh = await this._exportMeshAsync(eJ, ZJ)), JJ.skeleton) {
            const ZJ = this._skinMap.get(JJ.skeleton);
            void 0 !== ZJ && (void 0 === this._nodesSkinMap.get(ZJ) && this._nodesSkinMap.set(ZJ, []), this._nodesSkinMap.get(ZJ)?.push(cJ))
          }
        }
        if (JJ instanceof Vc.d) {
          const eJ = this._camerasMap.get(JJ);
          if (eJ) {
            void 0 === this._nodesCameraMap.get(eJ) && this._nodesCameraMap.set(eJ, []), this._setCameraTransformation(cJ, JJ, ZJ.convertToRightHanded);
            const sJ = JJ.parent;
            if (null !== sJ && fc(JJ, sJ)) {
              const JJ = this._nodeMap.get(sJ);
              if (void 0 !== JJ) {
                const ZJ = this._nodes[JJ];
                return mc(cJ, ZJ), this._nodesCameraMap.get(eJ)?.push(ZJ), null
              }
            }
            this._nodesCameraMap.get(eJ)?.push(cJ)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", cJ, JJ, this._nodeMap, ZJ.convertToRightHanded) ? cJ : (aJ.b.Warn(`Not exporting node ${JJ.name}`), null)
      }
      _exportIndices(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, xJ, FJ) {
        let iJ = null;
        FJ.mode = function(JJ) {
          switch (JJ) {
            case nJ.b.TriangleFillMode:
              return 4;
            case nJ.b.TriangleStripDrawMode:
              return 5;
            case nJ.b.TriangleFanDrawMode:
              return 6;
            case nJ.b.PointListDrawMode:
            case nJ.b.PointFillMode:
              return 0;
            case nJ.b.LineLoopDrawMode:
              return 2;
            case nJ.b.LineListDrawMode:
              return 1;
            case nJ.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${JJ}`)
        }(WJ);
        const hJ = PJ !== nJ.b.CounterClockWiseSideOrientation && function(JJ) {
          switch (JJ) {
            case nJ.b.TriangleFillMode:
            case nJ.b.TriangleStripDrawMode:
            case nJ.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(WJ);
        if (hJ) {
          if (WJ === nJ.b.TriangleStripDrawMode || WJ === nJ.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const PJ = ZJ ? new Uint32Array(eJ) : new Uint16Array(eJ);
          if (JJ)
            for (let ZJ = 0; ZJ + 2 < eJ; ZJ += 3) PJ[ZJ] = JJ[cJ + ZJ] + sJ, PJ[ZJ + 1] = JJ[cJ + ZJ + 2] + sJ, PJ[ZJ + 2] = JJ[cJ + ZJ + 1] + sJ;
          else
            for (let JJ = 0; JJ + 2 < eJ; JJ += 3) PJ[JJ] = JJ, PJ[JJ + 1] = JJ + 2, PJ[JJ + 2] = JJ + 1;
          iJ = PJ
        } else if (JJ && 0 !== sJ) {
          const nJ = ZJ ? new Uint32Array(eJ) : new Uint16Array(eJ);
          for (let ZJ = 0; ZJ < eJ; ZJ++) nJ[ZJ] = JJ[cJ + ZJ] + sJ;
          iJ = nJ
        } else JJ && (iJ = function(JJ, ZJ, cJ, eJ) {
          let sJ = JJ;
          return 0 === ZJ && cJ === JJ.length || (sJ = Array.isArray(JJ) ? JJ.slice(ZJ, ZJ + cJ) : JJ.subarray(ZJ, ZJ + cJ)), sJ instanceof Int32Array ? new Uint32Array(sJ.buffer, sJ.byteOffset, sJ.length) : Array.isArray(sJ) ? eJ ? new Uint32Array(sJ) : new Uint16Array(sJ) : sJ
        }(JJ, cJ, eJ, ZJ));
        if (iJ) {
          let nJ = xJ.getIndicesAccessor(JJ, cJ, eJ, sJ, hJ);
          if (void 0 === nJ) {
            const WJ = this._bufferManager.createBufferView(iJ),
              PJ = ZJ ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(WJ, "SCALAR", PJ, eJ, 0)), nJ = this._accessors.length - 1, xJ.setIndicesAccessor(JJ, cJ, eJ, sJ, hJ, nJ)
          }
          FJ.indices = nJ
        }
      }
      _exportVertexBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = JJ.getKind();
        if (!Nc(WJ)) return;
        if (WJ.startsWith("uv") && !this._options.exportUnusedUVs && (!ZJ || !this._materialNeedsUVsSet.has(ZJ))) return;
        let PJ = sJ.getVertexAccessor(JJ, cJ, eJ);
        if (void 0 === PJ) {
          const ZJ = sJ.convertedToRightHandedBuffers.get(JJ._buffer) || JJ._buffer.getData(),
            nJ = WJ === iJ.c.PositionKind ? function(JJ, ZJ, cJ, eJ) {
              const {
                byteOffset: sJ,
                byteStride: nJ,
                type: WJ,
                normalized: PJ
              } = ZJ, xJ = ZJ.getSize(), FJ = new Array(xJ).fill(1 / 0), iJ = new Array(xJ).fill(-1 / 0);
              return (0, Qc.g)(JJ, sJ + cJ * nJ, nJ, xJ, WJ, eJ * xJ, PJ, (JJ => {
                for (let ZJ = 0; ZJ < xJ; ZJ++) FJ[ZJ] = Math.min(FJ[ZJ], JJ[ZJ]), iJ[ZJ] = Math.max(iJ[ZJ], JJ[ZJ])
              })), {
                min: FJ,
                max: iJ
              }
            }(ZJ, JJ, cJ, eJ) : void 0,
            xJ = (WJ === iJ.c.MatricesIndicesKind || WJ === iJ.c.MatricesIndicesExtraKind) && JJ.type === iJ.c.FLOAT,
            FJ = xJ ? iJ.c.UNSIGNED_BYTE : JJ.type,
            hJ = xJ ? void 0 : JJ.normalized,
            SJ = xJ ? sJ.getRemappedBufferView(JJ._buffer, JJ) : sJ.getVertexBufferView(JJ._buffer),
            RJ = JJ.byteOffset + cJ * JJ.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(SJ, function(JJ, ZJ) {
            if (JJ == iJ.c.ColorKind) return ZJ ? "VEC4" : "VEC3";
            switch (JJ) {
              case iJ.c.PositionKind:
              case iJ.c.NormalKind:
                return "VEC3";
              case iJ.c.TangentKind:
              case iJ.c.MatricesIndicesKind:
              case iJ.c.MatricesIndicesExtraKind:
              case iJ.c.MatricesWeightsKind:
              case iJ.c.MatricesWeightsExtraKind:
                return "VEC4";
              case iJ.c.UVKind:
              case iJ.c.UV2Kind:
              case iJ.c.UV3Kind:
              case iJ.c.UV4Kind:
              case iJ.c.UV5Kind:
              case iJ.c.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${JJ}`)
          }(WJ, sJ.hasVertexColorAlpha(JJ)), FJ, eJ, RJ, nJ, hJ)), PJ = this._accessors.length - 1, sJ.setVertexAccessor(JJ, cJ, eJ, PJ)
        }
        nJ.attributes[function(JJ) {
          switch (JJ) {
            case iJ.c.PositionKind:
              return "POSITION";
            case iJ.c.NormalKind:
              return "NORMAL";
            case iJ.c.TangentKind:
              return "TANGENT";
            case iJ.c.ColorKind:
              return "COLOR_0";
            case iJ.c.UVKind:
              return "TEXCOORD_0";
            case iJ.c.UV2Kind:
              return "TEXCOORD_1";
            case iJ.c.UV3Kind:
              return "TEXCOORD_2";
            case iJ.c.UV4Kind:
              return "TEXCOORD_3";
            case iJ.c.UV5Kind:
              return "TEXCOORD_4";
            case iJ.c.UV6Kind:
              return "TEXCOORD_5";
            case iJ.c.MatricesIndicesKind:
              return "JOINTS_0";
            case iJ.c.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case iJ.c.MatricesWeightsKind:
              return "WEIGHTS_0";
            case iJ.c.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${JJ}`)
        }(WJ)] = PJ
      }
      async _exportMaterialAsync(JJ, ZJ, cJ, eJ) {
        let sJ = this._materialMap.get(JJ);
        if (void 0 === sJ) {
          const eJ = ZJ && Object.keys(ZJ).some((JJ => JJ.startsWith("uv")));
          if ((JJ = JJ instanceof se.d ? JJ.aJJ[cJ.materialIndex] : JJ) instanceof LZ) sJ = await this._materialExporter.exportPBRMaterialAsync(JJ, eJ);
          else if (JJ instanceof ne.StandardMaterial) sJ = await this._materialExporter.exportStandardMaterialAsync(JJ, eJ);
          else {
            if (!(JJ instanceof TZ)) return void aJ.b.Warn(`Unsupported material '${JJ.name}' with type ${JJ.getClassName()}`);
            sJ = await this._materialExporter.exportOpenPBRMaterialAsync(JJ, eJ)
          }
          this._materialMap.set(JJ, sJ)
        }
        eJ.material = sJ
      }
      async _exportMeshAsync(JJ, ZJ) {
        let cJ = ZJ.getMesh(JJ);
        if (void 0 !== cJ) return cJ;
        const eJ = {
          primitives: []
        };
        cJ = this._meshes.length, this._meshes.push(eJ), ZJ.setMesh(JJ, cJ);
        const sJ = JJ.isUnIndexed ? null : JJ.cnJ(),
          WJ = JJ.geometry?.getVertexBuffers(),
          PJ = ZJ.getMorphTargetsFromMesh(JJ),
          xJ = JJ instanceof Re.c,
          FJ = JJ instanceof Ve,
          iJ = JJ.TE;
        if (WJ && iJ && iJ.length > 0)
          for (const hJ of iJ) {
            const cJ = {
                attributes: {}
              },
              iJ = hJ.et() || this._babylonScene.defaultMaterial;
            if (FJ) {
              const ZJ = {
                  name: iJ.name
                },
                eJ = JJ,
                sJ = gJ.Color3.White(),
                nJ = eJ.material?.alpha ?? 1,
                WJ = eJ.greasedLineMaterial?.color ?? sJ;
              (!WJ.equalsWithEpsilon(sJ, Gc.b) || nJ < 1) && (ZJ.pbrMetallicRoughness = {
                baseColorFactor: [...WJ.gsJ(), nJ]
              }), this._materials.push(ZJ), cJ.material = this._materials.length - 1
            } else if (xJ) {
              const ZJ = {
                  name: iJ.name
                },
                eJ = JJ;
              (!eJ.color.equalsWithEpsilon(gJ.Color3.White(), Gc.b) || eJ.alpha < 1) && (ZJ.pbrMetallicRoughness = {
                baseColorFactor: [...eJ.color.gsJ(), eJ.alpha]
              }), this._materials.push(ZJ), cJ.material = this._materials.length - 1
            } else await this._exportMaterialAsync(iJ, WJ, hJ, cJ);
            const SJ = xJ || FJ ? nJ.b.LineListDrawMode : JJ.overrideRenderingFillMode ?? iJ.fillMode;
            let RJ = iJ._getEffectiveOrientation(JJ);
            ZJ.wasAddedByNoopNode && !JJ.rM().useRightHandedSystem && (RJ = RJ === nJ.b.ClockWiseSideOrientation ? nJ.b.CounterClockWiseSideOrientation : nJ.b.ClockWiseSideOrientation), this._exportIndices(sJ, sJ ? (0, Qc.c)(sJ, hJ.indexCount, hJ.indexStart, hJ.verticesStart) : hJ.verticesCount > 65535, sJ ? hJ.indexStart : hJ.verticesStart, sJ ? hJ.indexCount : hJ.verticesCount, -hJ.verticesStart, SJ, RJ, ZJ, cJ);
            for (const JJ of Object.values(WJ)) this._exportVertexBuffer(JJ, iJ, hJ.verticesStart, hJ.verticesCount, ZJ, cJ);
            if (PJ) {
              cJ.targets = [];
              for (const JJ of PJ) cJ.targets.push(JJ.attributes)
            }
            eJ.primitives.push(cJ), this._extensionsPostExportMeshPrimitive(cJ)
          }
        if (PJ) {
          eJ.weights = [], eJ.extras || (eJ.extras = {}), eJ.extras.targetNames = [];
          for (const JJ of PJ) eJ.weights.push(JJ.influence), eJ.extras.targetNames.push(JJ.name)
        }
        return cJ
      }
    }
    ke._ExtensionNames = new Array, ke._ExtensionFactories = {}, ke._ExtensionOrders = {};
    class de {
      static async GLTFAsync(JJ, ZJ, cJ) {
        cJ && cJ.exportWithoutWaitingForScene || await JJ.whenReadyAsync();
        const eJ = new ke(JJ, cJ),
          sJ = await eJ.generateGLTFAsync(ZJ.replace(/\.[^/.]+$/, ""));
        return eJ.dispose(), sJ
      }
      static async GLBAsync(JJ, ZJ, cJ) {
        cJ && cJ.exportWithoutWaitingForScene || await JJ.whenReadyAsync();
        const eJ = new ke(JJ, cJ),
          sJ = await eJ.generateGLBAsync(ZJ.replace(/\.[^/.]+$/, ""));
        return eJ.dispose(), sJ
      }
    }
    const Me = "EXT_mesh_gpu_instancing";

    function Ye(JJ, ZJ) {
      const cJ = new Float32Array(3 * ZJ);
      for (let eJ = 0; eJ < ZJ; eJ++) cJ[3 * eJ + 0] = JJ[4 * eJ + 0], cJ[3 * eJ + 1] = JJ[4 * eJ + 1], cJ[3 * eJ + 2] = JJ[4 * eJ + 2];
      return cJ
    }
    class ue {
      constructor(JJ) {
        this.name = Me, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return await new Promise((JJ => {
          if (ZJ && cJ instanceof Le.b && cJ.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const JJ = uJ.o.Zero(),
              eJ = uJ.f.Identity(),
              WJ = uJ.o.One(),
              PJ = cJ.thinInstanceGetWorldMatrices(),
              xJ = uJ.k.Jt[2],
              FJ = uJ.k.Quaternion[1],
              iJ = uJ.k.Jt[3];
            let hJ = !1,
              SJ = !1,
              RJ = !1;
            const CJ = new Float32Array(3 * cJ.iJJ),
              tJ = new Float32Array(4 * cJ.iJJ),
              gJ = new Float32Array(3 * cJ.iJJ);
            let pJ = 0;
            for (const ZJ of PJ) ZJ.decompose(iJ, FJ, xJ), sJ && (Dc(xJ), Bc(FJ)), CJ.set(xJ.gsJ(), 3 * pJ), tJ.set(FJ.normalize().gsJ(), 4 * pJ), gJ.set(iJ.gsJ(), 3 * pJ), hJ = hJ || !xJ.equalsWithEpsilon(JJ), SJ = SJ || !FJ.equalsWithEpsilon(eJ), RJ = RJ || !iJ.equalsWithEpsilon(WJ), pJ++;
            const qJ = {
              attributes: {}
            };
            hJ && (qJ.attributes.TRANSLATION = this._buildAccessor(CJ, "VEC3", cJ.iJJ, nJ)), SJ && (qJ.attributes.ROTATION = this._buildAccessor(tJ, "VEC4", cJ.iJJ, nJ)), RJ && (qJ.attributes.SCALE = this._buildAccessor(gJ, "VEC3", cJ.iJJ, nJ));
            let jJ = cJ._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (jJ) {
              const JJ = cJ.iJJ,
                ZJ = "VEC3";
              cJ.hasVertexAlpha && jJ.length === 4 * JJ ? (this._instanceColorWarned || (aJ.b.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), jJ = Ye(jJ, JJ)) : jJ.length === 4 * JJ && (jJ = Ye(jJ, JJ)), jJ.length === 3 * JJ && (qJ.attributes._COLOR_0 = this._buildAccessor(jJ, ZJ, JJ, nJ))
            }
            ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[Me] = qJ
          }
          JJ(ZJ)
        }))
      }
      _buildAccessor(JJ, ZJ, cJ, eJ) {
        const sJ = eJ.createBufferView(JJ),
          nJ = eJ.createAccessor(sJ, ZJ, 5126, cJ);
        return this._exporter._accessors.push(nJ), this._exporter._accessors.length - 1
      }
    }
    let Oe = !1;

    function Ke() {
      Oe || (Oe = !0, ke.RegisterExtension(Me, (JJ => new ue(JJ))))
    }
    cJ(42458);
    Ke();
    var le = cJ(54453);

    function Ne(JJ, ZJ, cJ, eJ) {
      const sJ = JJ;
      let nJ = null,
        WJ = null,
        PJ = null,
        xJ = null;
      const FJ = {},
        iJ = ZJ.find((JJ => "POSITION" === JJ.dracoName));
      if (!iJ) throw new Error("Draco: Missing position attribute for encoding.");
      if (!cJ) {
        const JJ = iJ.data.length / iJ.size;
        cJ = new(JJ > 65535 ? Uint32Array : Uint16Array)(JJ);
        for (let ZJ = 0; ZJ < JJ; ZJ++) cJ[ZJ] = ZJ
      }
      try {
        nJ = new sJ.Encoder, WJ = new sJ.MeshBuilder, PJ = new sJ.Mesh, WJ.AddFacesToMesh(PJ, cJ.length / 3, cJ);
        const JJ = new Map([
          [Float32Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddFloatAttribute(ZJ, cJ, eJ, sJ, nJ)],
          [Uint32Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddUInt32Attribute(ZJ, cJ, eJ, sJ, nJ)],
          [Uint16Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddUInt16Attribute(ZJ, cJ, eJ, sJ, nJ)],
          [Uint8Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddUInt8Attribute(ZJ, cJ, eJ, sJ, nJ)],
          [Int32Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddInt32Attribute(ZJ, cJ, eJ, sJ, nJ)],
          [Int16Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddInt16Attribute(ZJ, cJ, eJ, sJ, nJ)],
          [Int8Array, (JJ, ZJ, cJ, eJ, sJ, nJ) => JJ.AddInt8Attribute(ZJ, cJ, eJ, sJ, nJ)]
        ]);
        for (const cJ of ZJ) {
          cJ.data instanceof Uint8ClampedArray && (cJ.data = new Uint8Array(cJ.data));
          const ZJ = JJ.get(cJ.data.constructor),
            xJ = cJ.data.length / cJ.size;
          FJ[cJ.kind] = ZJ(WJ, PJ, sJ[cJ.dracoName], xJ, cJ.size, cJ.data), eJ.quantizationBits && eJ.quantizationBits[cJ.dracoName] && nJ.SetAttributeQuantization(sJ[cJ.dracoName], eJ.quantizationBits[cJ.dracoName])
        }
        eJ.method && nJ.SetEncodingMethod(sJ[eJ.method]), void 0 !== eJ.encodeSpeed && void 0 !== eJ.decodeSpeed && nJ.SetSpeedOptions(eJ.encodeSpeed, eJ.decodeSpeed), xJ = new sJ.DracoInt8Array;
        const iJ = nJ.EncodeMeshToDracoBuffer(PJ, xJ);
        if (iJ <= 0) throw new Error("Draco: Failed to encode.");
        const hJ = new Int8Array(iJ);
        for (let ZJ = 0; ZJ < iJ; ZJ++) hJ[ZJ] = xJ.GetValue(ZJ);
        return {
          data: hJ,
          attributeIds: FJ
        }
      } finally {
        PJ && sJ.destroy(PJ), WJ && sJ.destroy(WJ), nJ && sJ.destroy(nJ), xJ && sJ.destroy(xJ)
      }
    }

    function ye() {
      let JJ;
      onmessage = ZJ => {
        const cJ = ZJ.data;
        switch (cJ.id) {
          case "init": {
            cJ.url && importScripts(cJ.url);
            const ZJ = cJ.wasmBinary ? {
              wasmBinary: cJ.wasmBinary
            } : {};
            JJ = DracoEncoderModule(ZJ), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!JJ) throw new Error("Draco: Encoder module is not available.");
            JJ.then((JJ => {
              const ZJ = Ne(JJ, cJ.attributes, cJ.indices, cJ.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: ZJ
              }, ZJ ? [ZJ.data.buffer] : void 0)
            })).catch((JJ => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: JJ.message
              })
            }))
        }
      }
    }
    class De {
      constructor(JJ) {
        if (JJ.workerPool) return void(this._workerPoolPromise = Promise.resolve(JJ.workerPool));
        const ZJ = JJ.wasmBinary,
          cJ = JJ.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          eJ = cJ && "function" === typeof Worker && "function" === typeof URL,
          sJ = eJ || !JJ.jsModule,
          nJ = JJ.wasmUrl && JJ.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: sJ ? bZ.h.GetBabylonScriptURL(JJ.wasmUrl, !0) : "",
            wasmBinaryPromise: ZJ ? Promise.resolve(ZJ) : bZ.h.LoadFileAsync(bZ.h.GetBabylonScriptURL(JJ.wasmBinaryUrl, !0))
          } : {
            url: sJ ? bZ.h.GetBabylonScriptURL(JJ.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        eJ ? this._workerPoolPromise = nJ.wasmBinaryPromise.then((JJ => {
          const ZJ = this._getWorkerContent(),
            eJ = URL.createObjectURL(new Blob([ZJ], {
              type: "application/javascript"
            }));
          return new le.c(cJ, (() => async function(JJ, ZJ, cJ) {
            return await new Promise(((eJ, sJ) => {
              const nJ = ZJ => {
                  JJ.removeEventListener("error", nJ), JJ.removeEventListener("message", WJ), sJ(ZJ)
                },
                WJ = ZJ => {
                  "initDone" === ZJ.data.id && (JJ.removeEventListener("error", nJ), JJ.removeEventListener("message", WJ), eJ(JJ))
                };
              if (JJ.addEventListener("error", nJ), JJ.addEventListener("message", WJ), ZJ) {
                const eJ = ZJ.slice(0);
                JJ.postMessage({
                  id: "init",
                  url: cJ,
                  wasmBinary: eJ
                }, [eJ])
              } else JJ.postMessage({
                id: "init",
                url: cJ
              })
            }))
          }(new Worker(eJ), JJ, nJ.url)))
        })) : this._modulePromise = nJ.wasmBinaryPromise.then((async ZJ => {
          if (!this._isModuleAvailable() && !JJ.jsModule) {
            if (!nJ.url) throw new Error("Draco codec module is not available");
            await bZ.h.LoadBabylonScriptAsync(nJ.url)
          }
          return await this._createModuleAsync(ZJ, JJ.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((JJ => {
          JJ.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Be() {
      const JJ = JJ => !!JJ && "object" === typeof JJ;
      for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
      return cJ.reduce(((ZJ, cJ) => {
        const eJ = Object.keys(cJ);
        for (const sJ of eJ) {
          const eJ = ZJ[sJ],
            nJ = cJ[sJ];
          Array.isArray(eJ) && Array.isArray(nJ) ? ZJ[sJ] = eJ.concat(nJ) : JJ(eJ) && JJ(nJ) ? ZJ[sJ] = Be(eJ, nJ) : ZJ[sJ] = nJ
        }
        return ZJ
      }), {})
    }

    function re(JJ) {
      return JJ === OJ.j.PositionKind ? "POSITION" : JJ === OJ.j.NormalKind ? "NORMAL" : JJ === OJ.j.ColorKind ? "COLOR" : JJ.startsWith(OJ.j.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const me = {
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
    class fe extends De {
      static get DefaultAvailable() {
        return !!((JJ = fe.DefaultConfiguration).wasmUrl && (JJ.wasmBinary || JJ.wasmBinaryUrl) && "object" === typeof WebAssembly || JJ.fallbackUrl);
        var JJ
      }
      static get Default() {
        return fe._Default ?? (fe._Default = new fe), fe._Default
      }
      static ResetDefault(JJ) {
        fe._Default && (JJ || fe._Default.dispose(), fe._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(JJ, ZJ) {
        return {
          module: await (ZJ || DracoEncoderModule)({
            wasmBinary: JJ
          })
        }
      }
      _getWorkerContent() {
        return `${Ne}(${ye})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe.DefaultConfiguration)
      }
      async _encodeAsync(JJ, ZJ, cJ) {
        const eJ = cJ ? Be(me, cJ) : me;
        if (this._workerPoolPromise) {
          const cJ = await this._workerPoolPromise;
          return await new Promise(((sJ, nJ) => {
            cJ.push(((cJ, WJ) => {
              const PJ = JJ => {
                  cJ.removeEventListener("error", PJ), cJ.removeEventListener("message", xJ), nJ(JJ), WJ()
                },
                xJ = JJ => {
                  "encodeMeshSuccess" === JJ.data.id ? (cJ.removeEventListener("error", PJ), cJ.removeEventListener("message", xJ), sJ(JJ.data.encodedMeshData), WJ()) : "encodeMeshError" === JJ.data.id && (cJ.removeEventListener("error", PJ), cJ.removeEventListener("message", xJ), nJ(new Error(JJ.data.errorMessage)), WJ())
                };
              cJ.addEventListener("error", PJ), cJ.addEventListener("message", xJ);
              const FJ = [];
              for (const ZJ of JJ) FJ.push(ZJ.data.buffer);
              ZJ && FJ.push(ZJ.buffer), cJ.postMessage({
                id: "encodeMesh",
                attributes: JJ,
                indices: ZJ,
                options: eJ
              }, FJ)
            }))
          }))
        }
        if (this._modulePromise) {
          return Ne((await this._modulePromise).module, JJ, ZJ, eJ)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(JJ, ZJ) {
        if (0 == JJ.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        JJ instanceof Le.b && JJ.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === ZJ?.method && (aJ.b.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), ZJ.method = "MESH_SEQUENTIAL_ENCODING");
        const cJ = function(JJ) {
            let ZJ = JJ.cnJ(void 0, !0);
            return !ZJ || ZJ instanceof Uint32Array || ZJ instanceof Uint16Array || (ZJ = ((0, Qc.c)(ZJ, ZJ.length) ? Uint32Array : Uint16Array).from(ZJ)), ZJ
          }(JJ),
          eJ = function(JJ, ZJ) {
            const cJ = [];
            for (const eJ of JJ.getVerticesDataKinds()) {
              if (ZJ?.includes(eJ)) {
                if (eJ === OJ.j.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const sJ = JJ.getVertexBuffer(eJ),
                nJ = sJ.getSize(),
                WJ = (0, Qc.n)(sJ.getData(), nJ, sJ.type, sJ.byteOffset, sJ.byteStride, JJ.getTotalVertices(), !0);
              cJ.push({
                kind: eJ,
                dracoName: re(eJ),
                size: nJ,
                data: WJ
              })
            }
            return cJ
          }(JJ, ZJ?.excludedAttributes);
        return await this._encodeAsync(eJ, cJ, ZJ)
      }
    }
    fe.DefaultConfiguration = {
      wasmUrl: `${bZ.h._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${bZ.h._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${bZ.h._DefaultCdnUrl}/draco_encoder.js`
    }, fe._Default = null;
    const Xe = "KHR_draco_mesh_compression";
    class Ue {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(JJ) {
        this.name = Xe, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === JJ.options.meshCompressionMethod && fe.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(JJ, ZJ, cJ) {
        if (!this.enabled) return;
        if (4 !== JJ.mode && 5 !== JJ.mode) return void aJ.b.Warn("Cannot compress primitive with mode " + JJ.mode + ".");
        const eJ = [],
          sJ = [];
        let nJ = null;
        if (void 0 !== JJ.indices) {
          const WJ = cJ[JJ.indices],
            PJ = ZJ.getBufferView(WJ);
          nJ = ZJ.getData(PJ).slice(), eJ.push(PJ), sJ.push(WJ)
        }
        const WJ = [];
        for (const [iJ, hJ] of Object.entries(JJ.attributes)) {
          const JJ = cJ[hJ],
            nJ = ZJ.getBufferView(JJ),
            xJ = lc(JJ.type),
            FJ = (0, Qc.n)(ZJ.getData(nJ), xJ, JJ.componentType, JJ.byteOffset || 0, nJ.byteStride || (0, Qc.l)(JJ.componentType) * xJ, JJ.count, !0);
          WJ.push({
            kind: iJ,
            dracoName: (PJ = iJ, "POSITION" === PJ ? "POSITION" : "NORMAL" === PJ ? "NORMAL" : PJ.startsWith("COLOR") ? "COLOR" : PJ.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: lc(JJ.type),
            data: FJ
          }), eJ.push(nJ), sJ.push(JJ)
        }
        var PJ;
        const xJ = {
            method: JJ.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          FJ = fe.Default._encodeAsync(WJ, nJ, xJ).then((cJ => {
            const nJ = {
                bufferView: -1,
                attributes: cJ.attributeIds
              },
              WJ = ZJ.createBufferView(cJ.data);
            ZJ.setBufferView(nJ, WJ);
            for (const JJ of eJ) this._bufferViewsUsed.add(JJ);
            for (const JJ of sJ) this._accessorsUsed.add(JJ);
            JJ.extensions || (JJ.extensions = {}), JJ.extensions[Xe] = nJ
          })).catch((JJ => {
            aJ.b.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + JJ.message)
          }));
        this._encodePromises.push(FJ), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(JJ) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((ZJ => {
          JJ.getPropertiesWithBufferView(ZJ).every((JJ => this._accessorsUsed.has(JJ))) && JJ.removeBufferView(ZJ)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let Te = !1;

    function oe() {
      Te || (Te = !0, ke.RegisterExtension(Xe, (JJ => new Ue(JJ))))
    }
    oe();
    var Zs = cJ(54155);
    const cs = "KHR_lights_punctual",
      es = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      ss = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ns = uJ.o.Backward();
    class Ws {
      constructor(JJ) {
        this.name = cs, this.enabled = !0, this.required = !1, this._exporter = JJ
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[cs] = this._lights
      }
      async postExportNodeAsync(JJ, ZJ, cJ, eJ, sJ) {
        return await new Promise((nJ => {
          if (!(cJ instanceof ie.c)) return void nJ(ZJ);
          const WJ = cJ.getTypeID() == ie.c.LIGHTTYPEID_POINTLIGHT ? "point" : cJ.getTypeID() == ie.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : cJ.getTypeID() == ie.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!WJ || !(cJ instanceof Zs.d)) return aJ.b.Warn(`${JJ}: Light ${cJ.name} is not supported in ${cs}`), void nJ(ZJ);
          if (cJ.falloffType !== ie.c.FALLOFF_GLTF && aJ.b.Warn(`${JJ}: Light falloff for ${cJ.name} does not match the ${cs} specification!`), !cJ.position.APJ(0, 0, 0)) {
            const JJ = uJ.k.Jt[0].yV(cJ.position);
            sJ && Dc(JJ), ZJ.translation = JJ.gsJ()
          }
          if ("point" !== WJ) {
            const JJ = cJ.direction.normalizeToRef(uJ.k.Jt[0]);
            sJ && Dc(JJ);
            const eJ = uJ.f.FromUnitVectorsToRef(ns, JJ, uJ.k.Quaternion[0]);
            uJ.f.IsIdentity(eJ) || (ZJ.rotation = eJ.gsJ())
          }
          const PJ = {
            type: WJ,
            name: cJ.name,
            color: cJ.diffuse.gsJ(),
            intensity: cJ.intensity,
            range: cJ.range
          };
          if (Uc(PJ, es), "spot" === WJ) {
            const JJ = cJ;
            PJ.spot = {
              innerConeAngle: JJ.innerAngle / 2,
              outerConeAngle: JJ.angle / 2
            }, Uc(PJ.spot, ss)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(PJ);
          const xJ = {
              light: this._lights.lights.length - 1
            },
            FJ = cJ.parent;
          if (FJ && fc(cJ, FJ)) {
            const JJ = eJ.get(FJ);
            if (JJ) {
              const cJ = this._exporter._nodes[JJ];
              return mc(ZJ, cJ), cJ.extensions || (cJ.extensions = {}), cJ.extensions[cs] = xJ, void nJ(null)
            }
          }
          ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[cs] = xJ, nJ(ZJ)
        }))
      }
    }
    let Ps = !1;

    function xs() {
      Ps || (Ps = !0, ke.RegisterExtension(cs, (JJ => new Ws(JJ))))
    }
    xs();
    const Fs = "KHR_interactivity";
    class is {
      constructor(JJ) {
        this._exporter = JJ, this.name = Fs, this.enabled = !!JJ.options.khrInteractivity, this.required = JJ.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var JJ, ZJ, cJ;
        const eJ = this._exporter.options.khrInteractivity;
        if (!eJ) return;
        const sJ = eJ.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: JJ => this._exporter._getNodeIndex(JJ),
          getAnimationIndex: JJ => this._exporter._getAnimationIndex(JJ),
          getCameraIndex: JJ => this._exporter._getCameraIndex(JJ),
          getMaterialIndex: JJ => this._exporter._getMaterialIndex(JJ),
          getRootIndex: (JJ, ZJ) => this._exporter._getRootIndex(JJ, ZJ),
          setNodeExtension: (JJ, ZJ, cJ) => this._exporter._setNodeExtension(JJ, ZJ, cJ)
        });
        this._exporter._glTF.extensions[Fs] = sJ;
        for (const nJ of eJ.additionalExtensionsUsed)(JJ = this._exporter._glTF).extensionsUsed || (JJ.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(nJ) && this._exporter._glTF.extensionsUsed.push(nJ);
        for (const nJ of eJ.additionalExtensionsRequired)(ZJ = this._exporter._glTF).extensionsUsed || (ZJ.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(nJ) && this._exporter._glTF.extensionsUsed.push(nJ), (cJ = this._exporter._glTF).extensionsRequired || (cJ.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(nJ) && this._exporter._glTF.extensionsRequired.push(nJ)
      }
    }
    let hs = !1;

    function Ss() {
      hs || (hs = !0, ke.RegisterExtension(Fs, (JJ => new is(JJ)), 200))
    }
    Ss();
    const Rs = "EXT_lights_area",
      Cs = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      ts = {
        aspect: 1
      },
      gs = uJ.o.Backward();
    class ps {
      constructor(JJ) {
        this.name = Rs, this.enabled = !0, this.required = !1, this._exporter = JJ
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Rs] = this._lights
      }
      async postExportNodeAsync(JJ, ZJ, cJ, eJ, sJ) {
        return await new Promise((nJ => {
          if (!(cJ instanceof ie.c)) return void nJ(ZJ);
          const WJ = cJ.getTypeID() == ie.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!WJ) return aJ.b.Warn(`${JJ}: Light ${cJ.name} is not supported in ${Rs}`), void nJ(ZJ);
          const PJ = cJ;
          if (PJ.falloffType !== ie.c.FALLOFF_GLTF && aJ.b.Warn(`${JJ}: Light falloff for ${cJ.name} does not match the ${Rs} specification!`), !PJ.position.APJ(0, 0, 0)) {
            const JJ = uJ.k.Jt[0].yV(PJ.position);
            sJ && Dc(JJ), ZJ.translation = JJ.gsJ()
          }
          const xJ = uJ.o.Forward();
          sJ && Dc(xJ);
          const FJ = uJ.f.FromUnitVectorsToRef(gs, xJ, uJ.k.Quaternion[0]);
          uJ.f.IsIdentity(FJ) || (ZJ.rotation = FJ.gsJ());
          const iJ = {
            type: WJ,
            name: PJ.name,
            color: PJ.diffuse.gsJ(),
            intensity: PJ.intensity,
            size: PJ.height,
            rect: {
              aspect: PJ.width / PJ.height
            }
          };
          Uc(iJ, Cs), iJ.rect && Uc(iJ.rect, ts), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(iJ);
          const hJ = {
              light: this._lights.lights.length - 1
            },
            SJ = cJ.parent;
          if (SJ && fc(PJ, SJ)) {
            const JJ = eJ.get(SJ);
            if (JJ) {
              const cJ = this._exporter._nodes[JJ];
              return mc(ZJ, cJ), cJ.extensions || (cJ.extensions = {}), cJ.extensions[Rs] = hJ, void nJ(null)
            }
          }
          ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[Rs] = hJ, nJ(ZJ)
        }))
      }
    }
    let qs = !1;

    function Is() {
      qs || (qs = !0, ke.RegisterExtension(Rs, (JJ => new ps(JJ))))
    }
    Is();
    const ws = "KHR_materials_anisotropy";
    class Ls {
      constructor(JJ) {
        this.name = ws, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof LZ) {
          if (cJ.anisotropy.isEnabled && !cJ.anisotropy.legacy) return cJ.anisotropy.texture && eJ.push(cJ.anisotropy.texture), eJ
        } else if (cJ instanceof TZ && cJ.specularRoughnessAnisotropy > 0) {
          const JJ = function(JJ) {
            const ZJ = JJ.specularRoughnessAnisotropyTexture,
              cJ = JJ.geometryTangentTexture;
            return `${ZJ&&ZJ.getInternalTexture()?ZJ.getInternalTexture().uniqueId:"NoStrength"}_${cJ&&cJ.getInternalTexture()?cJ.getInternalTexture().uniqueId:"NoTangent"}`
          }(cJ);
          if (this._anisoTexturesMap[JJ]) eJ.push(this._anisoTexturesMap[JJ]);
          else {
            const ZJ = await async function(JJ) {
              const ZJ = JJ.rM(),
                cJ = JJ.specularRoughnessAnisotropyTexture,
                eJ = JJ.geometryTangentTexture;
              return cJ || eJ ? await Wc("AnisotropyTexture", Fc(eJ ? Pc(eJ, 0) : xc(1), eJ ? Pc(eJ, 1) : xc(0), cJ ? Pc(cJ, 0) : xc(1)), ZJ) : null
            }(cJ);
            ZJ && (eJ.push(ZJ), this._anisoTexturesMap[JJ] = ZJ)
          }
          return eJ
        }
        return []
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          var eJ;
          if (cJ instanceof LZ) {
            if (!cJ.anisotropy.isEnabled || cJ.anisotropy.legacy) return void JJ(ZJ);
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const eJ = this._exporter._materialExporter.getTextureInfo(cJ.anisotropy.texture),
              sJ = {
                anisotropyStrength: cJ.anisotropy.intensity,
                anisotropyRotation: cJ.anisotropy.angle,
                anisotropyTexture: eJ ?? void 0
              };
            null !== sJ.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[ws] = sJ
          } else if (cJ instanceof TZ && cJ.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            let sJ = cJ.specularRoughnessTexture;
            cJ._useRoughnessFromMetallicTextureGreen && (sJ = cJ.baseMetalnessTexture);
            const nJ = this._anisoTexturesMap[cJ.id];
            if (!sJ && !nJ) {
              let eJ = cJ.specularRoughness,
                sJ = cJ.specularRoughnessAnisotropy;
              if (!cJ._useGltfStyleAnisotropy) {
                const JJ = function(JJ, ZJ) {
                  const cJ = JJ * JJ,
                    eJ = cJ * Math.sqrt(2 / (1 + (1 - ZJ) * (1 - ZJ))),
                    sJ = (1 - ZJ) * eJ;
                  return {
                    newBaseRoughness: Math.sqrt(sJ),
                    newAnisotropyStrength: Math.min(Math.sqrt((eJ - cJ) / Math.max(1 - cJ, 1e-4)), 1)
                  }
                }(cJ.specularRoughness, cJ.specularRoughnessAnisotropy);
                eJ = JJ.newBaseRoughness, sJ = JJ.newAnisotropyStrength
              }
              ZJ.pbrMetallicRoughness && (ZJ.pbrMetallicRoughness.roughnessFactor = eJ);
              const nJ = {
                anisotropyStrength: sJ,
                anisotropyRotation: cJ.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return ZJ.extensions[ws] = nJ, JJ(ZJ)
            }
            const WJ = nJ ? this._exporter._materialExporter.getTextureInfo(nJ) : null,
              PJ = {
                anisotropyStrength: cJ.specularRoughnessAnisotropy,
                anisotropyRotation: cJ.geometryTangentAngle,
                anisotropyTexture: WJ || void 0,
                extensions: {}
              };
            cJ._useGltfStyleAnisotropy || (ZJ.extensions.KHR_materials_openpbr = {}, (eJ = this._exporter._glTF).extensionsUsed || (eJ.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[ws] = PJ
          }
          JJ(ZJ)
        }))
      }
    }
    let As = !1;

    function bs() {
      As || (As = !0, ke.RegisterExtension(ws, (JJ => new Ls(JJ))))
    }
    bs();
    const Es = "KHR_materials_clearcoat";

    function Hs(JJ, ZJ) {
      const cJ = new zJ.f(ZJ.name, ZJ.rM());
      return cJ._texture = JJ, cJ.coordinatesIndex = ZJ.coordinatesIndex, ZJ instanceof zJ.f && (cJ.uOffset = ZJ.uOffset, cJ.vOffset = ZJ.vOffset, cJ.uScale = ZJ.uScale, cJ.vScale = ZJ.vScale, cJ.wAng = ZJ.wAng), cJ.wrapU = ZJ.wrapU, cJ.wrapV = ZJ.wrapV, cJ
    }
    class as {
      constructor(JJ) {
        this.name = Es, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = JJ
      }
      dispose() {
        for (const JJ of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[JJ].dispose()
        }
        this._mergedTexturesMap = {};
        for (const JJ of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[JJ].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof LZ) {
          if (cJ.clearCoat.isEnabled) return cJ.clearCoat.texture && eJ.push(cJ.clearCoat.texture), !cJ.clearCoat.useRoughnessFromMainTexture && cJ.clearCoat.textureRoughness && eJ.push(cJ.clearCoat.textureRoughness), cJ.clearCoat.bumpTexture && eJ.push(cJ.clearCoat.bumpTexture), eJ
        } else if (cJ instanceof TZ && cJ.coatWeight > 0) {
          let JJ = !1;
          if (cJ.coatWeightTexture ? cJ.coatRoughnessTexture ? cJ._useCoatRoughnessFromGreenChannel && cJ.coatWeightTexture.getInternalTexture() === cJ.coatRoughnessTexture.getInternalTexture() ? (eJ.push(cJ.coatWeightTexture), eJ.push(cJ.coatRoughnessTexture)) : JJ = !0 : eJ.push(cJ.coatWeightTexture) : cJ.coatRoughnessTexture && (cJ._useCoatRoughnessFromGreenChannel ? eJ.push(cJ.coatRoughnessTexture) : JJ = !0), JJ) {
            const JJ = function(JJ) {
              const ZJ = JJ.coatWeightTexture,
                cJ = ZJ && ZJ.getInternalTexture() ? ZJ.getInternalTexture().uniqueId : "NoCoat",
                eJ = JJ.coatRoughnessTexture;
              return `${cJ}_${eJ&&eJ.getInternalTexture()?eJ.getInternalTexture().uniqueId:"NoRoughness"}`
            }(cJ);
            if (!this._cachedInternalTexturesMap[JJ]) {
              const ZJ = await async function(JJ) {
                const ZJ = JJ.rM(),
                  cJ = JJ.coatWeightTexture,
                  eJ = JJ.coatRoughnessTexture;
                return cJ || eJ ? (await Wc("CoatTexture", Fc(cJ ? Pc(cJ, 0) : xc(1), eJ ? Pc(eJ, JJ._useCoatRoughnessFromGreenChannel ? 1 : 0) : xc(1)), ZJ)).getInternalTexture() : null
              }(cJ);
              ZJ && (this._cachedInternalTexturesMap[JJ] = ZJ)
            }
            this._cachedInternalTexturesMap[JJ] && (cJ.coatWeightTexture && (this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId] = Hs(this._cachedInternalTexturesMap[JJ], cJ.coatWeightTexture), eJ.push(this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId])), cJ.coatRoughnessTexture && (this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId] = Hs(this._cachedInternalTexturesMap[JJ], cJ.coatRoughnessTexture), eJ.push(this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId])))
          }
          return cJ.geometryCoatNormalTexture && eJ.push(cJ.geometryCoatNormalTexture), eJ
        }
        return []
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof LZ) {
            if (!cJ.clearCoat.isEnabled) return void JJ(ZJ);
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const eJ = this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.texture);
            let sJ;
            sJ = cJ.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.textureRoughness), cJ.clearCoat.isTintEnabled && bZ.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${cJ.name}`), cJ.clearCoat.remapF0OnInterfaceChange && bZ.h.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${cJ.name}`);
            const nJ = this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.bumpTexture),
              WJ = {
                clearcoatFactor: cJ.clearCoat.intensity,
                clearcoatTexture: eJ ?? void 0,
                clearcoatRoughnessFactor: cJ.clearCoat.roughness,
                clearcoatRoughnessTexture: sJ ?? void 0,
                clearcoatNormalTexture: nJ ?? void 0
              };
            null === WJ.clearcoatTexture && null === WJ.clearcoatRoughnessTexture && null === WJ.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[Es] = WJ
          } else if (cJ instanceof TZ) {
            if (0 == cJ.coatWeight) return void JJ(ZJ);
            let eJ, sJ, nJ, WJ;
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {}, cJ.coatWeightTexture && (eJ = this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId], sJ = this._exporter._materialExporter.getTextureInfo(eJ)), cJ.coatRoughnessTexture && (nJ = this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId], WJ = this._exporter._materialExporter.getTextureInfo(nJ)), cJ.coatColorTexture && bZ.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${cJ.name}`);
            const PJ = this._exporter._materialExporter.getTextureInfo(cJ.geometryCoatNormalTexture),
              xJ = {
                clearcoatFactor: cJ.coatWeight,
                clearcoatTexture: sJ ?? void 0,
                clearcoatRoughnessFactor: cJ.coatRoughness,
                clearcoatRoughnessTexture: WJ ?? void 0,
                clearcoatNormalTexture: PJ ?? void 0
              };
            null === xJ.clearcoatTexture && null === xJ.clearcoatRoughnessTexture && null === xJ.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[Es] = xJ
          }
          JJ(ZJ)
        }))
      }
    }
    let vs = !1;

    function zs() {
      vs || (vs = !0, ke.RegisterExtension(Es, (JJ => new as(JJ))))
    }
    zs();
    const Qs = "KHR_materials_coat";

    function Vs(JJ) {
      const ZJ = JJ.coatRoughnessAnisotropyTexture,
        cJ = JJ.geometryCoatTangentTexture;
      return `${ZJ&&ZJ.getInternalTexture()?ZJ.getInternalTexture().uniqueId:"NoStrength"}_${cJ&&cJ.getInternalTexture()?cJ.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Gs(JJ, ZJ) {
      const cJ = new zJ.f(ZJ.name, ZJ.rM());
      return cJ._texture = JJ, cJ.coordinatesIndex = ZJ.coordinatesIndex, ZJ instanceof zJ.f && (cJ.uOffset = ZJ.uOffset, cJ.vOffset = ZJ.vOffset, cJ.uScale = ZJ.uScale, cJ.vScale = ZJ.vScale, cJ.wAng = ZJ.wAng), cJ.wrapU = ZJ.wrapU, cJ.wrapV = ZJ.wrapV, cJ
    }
    class ks {
      constructor(JJ) {
        this.name = Qs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = JJ
      }
      dispose() {
        for (const JJ of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[JJ].dispose()
        }
        this._mergedTexturesMap = {};
        for (const JJ of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[JJ].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof LZ) {
          if (cJ.clearCoat.isEnabled) return cJ.clearCoat.texture && eJ.push(cJ.clearCoat.texture), !cJ.clearCoat.useRoughnessFromMainTexture && cJ.clearCoat.textureRoughness && eJ.push(cJ.clearCoat.textureRoughness), cJ.clearCoat.bumpTexture && eJ.push(cJ.clearCoat.bumpTexture), cJ.clearCoat.tintTexture && eJ.push(cJ.clearCoat.tintTexture), eJ
        } else if (cJ instanceof TZ && cJ.coatWeight > 0) {
          let JJ = !1;
          if (cJ.coatWeightTexture ? cJ.coatRoughnessTexture ? cJ._useCoatRoughnessFromGreenChannel && cJ.coatWeightTexture.getInternalTexture() === cJ.coatRoughnessTexture.getInternalTexture() ? (eJ.push(cJ.coatWeightTexture), eJ.push(cJ.coatRoughnessTexture)) : JJ = !0 : eJ.push(cJ.coatWeightTexture) : cJ.coatRoughnessTexture && (cJ._useCoatRoughnessFromGreenChannel ? eJ.push(cJ.coatRoughnessTexture) : JJ = !0), JJ) {
            const JJ = function(JJ) {
              const ZJ = JJ.coatWeightTexture,
                cJ = ZJ && ZJ.getInternalTexture() ? ZJ.getInternalTexture().uniqueId : "NoCoat",
                eJ = JJ.coatRoughnessTexture;
              return `${cJ}_${eJ&&eJ.getInternalTexture()?eJ.getInternalTexture().uniqueId:"NoRoughness"}`
            }(cJ);
            if (!this._cachedInternalTexturesMap[JJ]) {
              const ZJ = await async function(JJ) {
                const ZJ = JJ.rM(),
                  cJ = JJ.coatWeightTexture,
                  eJ = JJ.coatRoughnessTexture;
                return cJ || eJ ? (await Wc("CoatTexture", Fc(cJ ? Pc(cJ, 0) : xc(1), eJ ? Pc(eJ, JJ._useCoatRoughnessFromGreenChannel ? 1 : 0) : xc(1)), ZJ)).getInternalTexture() : null
              }(cJ);
              ZJ && (this._cachedInternalTexturesMap[JJ] = ZJ)
            }
            this._cachedInternalTexturesMap[JJ] && (cJ.coatWeightTexture && (this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId] = Gs(this._cachedInternalTexturesMap[JJ], cJ.coatWeightTexture), eJ.push(this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId])), cJ.coatRoughnessTexture && (this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId] = Gs(this._cachedInternalTexturesMap[JJ], cJ.coatRoughnessTexture), eJ.push(this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId])))
          }
          if (cJ.geometryCoatNormalTexture && eJ.push(cJ.geometryCoatNormalTexture), cJ.coatColorTexture && eJ.push(cJ.coatColorTexture), cJ.coatRoughnessAnisotropy > 0) {
            const JJ = Vs(cJ);
            if (this._mergedTexturesMap[JJ]) eJ.push(this._mergedTexturesMap[JJ]);
            else {
              const ZJ = await async function(JJ) {
                const ZJ = JJ.rM(),
                  cJ = JJ.coatRoughnessAnisotropyTexture,
                  eJ = JJ.geometryCoatTangentTexture;
                return cJ || eJ ? await Wc("AnisotropyTexture", Fc(eJ ? Pc(eJ, 0) : xc(1), eJ ? Pc(eJ, 1) : xc(0), cJ ? Pc(cJ, 0) : xc(1)), ZJ) : null
              }(cJ);
              ZJ && (eJ.push(ZJ), this._mergedTexturesMap[JJ] = ZJ)
            }
            return eJ
          }
          return eJ
        }
        return []
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          var eJ;
          if (cJ instanceof LZ) {
            if (!cJ.clearCoat.isEnabled) return void JJ(ZJ);
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const eJ = this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.texture);
            let sJ, nJ;
            sJ = cJ.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.textureRoughness), cJ.clearCoat.isTintEnabled && (nJ = this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.tintTexture));
            const WJ = this._exporter._materialExporter.getTextureInfo(cJ.clearCoat.bumpTexture),
              PJ = cJ.clearCoat.indexOfRefraction,
              xJ = {
                coatFactor: cJ.clearCoat.intensity,
                coatTexture: eJ ?? void 0,
                coatRoughnessFactor: cJ.clearCoat.roughness,
                coatRoughnessTexture: sJ ?? void 0,
                coatNormalTexture: WJ ?? void 0,
                coatColorFactor: cJ.clearCoat.tintColor.gsJ(),
                coatColorTexture: nJ ?? void 0,
                coatIor: 1.5 !== PJ ? PJ : void 0
              };
            null === xJ.coatTexture && null === xJ.coatRoughnessTexture && null === xJ.coatRoughnessTexture && null === xJ.coatColorTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[Qs] = xJ
          } else if (cJ instanceof TZ) {
            if (0 == cJ.coatWeight) return void JJ(ZJ);
            let sJ, nJ, WJ, PJ;
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {}, cJ.coatWeightTexture && (sJ = this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[cJ.coatWeightTexture.uniqueId] : cJ.coatWeightTexture, nJ = this._exporter._materialExporter.getTextureInfo(sJ)), cJ.coatRoughnessTexture && (WJ = this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[cJ.coatRoughnessTexture.uniqueId] : cJ.coatRoughnessTexture, PJ = this._exporter._materialExporter.getTextureInfo(WJ));
            const xJ = this._exporter._materialExporter.getTextureInfo(cJ.geometryCoatNormalTexture),
              FJ = this._exporter._materialExporter.getTextureInfo(cJ.coatColorTexture),
              iJ = cJ.coatIor,
              hJ = cJ.coatDarkening,
              SJ = cJ.coatRoughnessTexture,
              RJ = Vs(cJ),
              CJ = this._mergedTexturesMap[RJ];
            let tJ, gJ = 0,
              pJ = 0;
            if (cJ.coatRoughnessAnisotropy > 0) {
              if (SJ || CJ) {
                const JJ = CJ ? this._exporter._materialExporter.getTextureInfo(CJ) : null;
                gJ = cJ.coatRoughnessAnisotropy, pJ = cJ.geometryCoatTangentAngle, tJ = JJ || void 0
              } else {
                let JJ = cJ.coatRoughness,
                  eJ = cJ.coatRoughnessAnisotropy;
                if (!cJ._useGltfStyleAnisotropy) {
                  const ZJ = function(JJ, ZJ) {
                    const cJ = JJ * JJ,
                      eJ = cJ * Math.sqrt(2 / (1 + (1 - ZJ) * (1 - ZJ))),
                      sJ = (1 - ZJ) * eJ;
                    return {
                      newBaseRoughness: Math.sqrt(sJ),
                      newAnisotropyStrength: Math.min(Math.sqrt((eJ - cJ) / Math.max(1 - cJ, 1e-4)), 1)
                    }
                  }(cJ.coatRoughness, cJ.coatRoughnessAnisotropy);
                  JJ = ZJ.newBaseRoughness, eJ = ZJ.newAnisotropyStrength
                }
                ZJ.pbrMetallicRoughness && (ZJ.pbrMetallicRoughness.roughnessFactor = JJ), gJ = eJ, pJ = cJ.geometryCoatTangentAngle + .5 * Math.PI, tJ = void 0
              }
              cJ._useGltfStyleAnisotropy || (ZJ.extensions.KHR_materials_openpbr = {}, (eJ = this._exporter._glTF).extensionsUsed || (eJ.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const qJ = {
              coatFactor: cJ.coatWeight,
              coatTexture: nJ ?? void 0,
              coatRoughnessFactor: cJ.coatRoughness,
              coatRoughnessTexture: PJ ?? void 0,
              coatNormalTexture: xJ ?? void 0,
              coatColorFactor: cJ.coatColor.gsJ(),
              coatColorTexture: FJ ?? void 0,
              coatIor: 1.5 !== iJ ? iJ : void 0,
              coatDarkeningFactor: 1 !== hJ ? hJ : void 0,
              coatAnisotropyRotation: pJ,
              coatAnisotropyStrength: gJ,
              coatAnisotropyTexture: tJ
            };
            null === qJ.coatTexture && null === qJ.coatRoughnessTexture && null === qJ.coatRoughnessTexture && null === qJ.coatAnisotropyTexture && null === qJ.coatColorTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[Qs] = qJ
          }
          JJ(ZJ)
        }))
      }
    }
    let ds = !1;

    function Ms() {
      ds || (ds = !0, ke.RegisterExtension(Qs, (JJ => new ks(JJ))))
    }
    Ms();
    let Ys = (() => {
      var JJ, ZJ, cJ, eJ, sJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, aJ, vJ, zJ, QJ, VJ, GJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, rJ, mJ, fJ, XJ, UJ, TJ, oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ, jZ;
      let IZ, wZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ, oZ, Jc, Zc, cc, ec, sc, nc, Wc, Pc, xc, Fc, ic, hc, Sc, Rc, Cc, tc, gc, pc, qc, jc, Ic, wc, Lc, Ac, bc, Ec, Hc, ac, vc, zc, Qc, Vc, Gc, kc, dc, Mc, Yc, uc, Oc = LZ,
        Kc = [],
        lc = [],
        Nc = [],
        yc = [],
        Dc = [],
        Bc = [],
        rc = [],
        mc = [],
        fc = [],
        Xc = [],
        Uc = [],
        Tc = [],
        oc = [],
        Je = [],
        Ze = [],
        ce = [],
        ee = [],
        se = [],
        ne = [],
        We = [],
        Pe = [],
        xe = [],
        Fe = [],
        ie = [],
        he = [],
        Se = [],
        Re = [],
        Ce = [],
        te = [],
        ge = [],
        pe = [],
        qe = [],
        je = [],
        Ie = [],
        we = [],
        Le = [],
        Ae = [],
        be = [],
        Ee = [],
        He = [],
        ae = [],
        ve = [],
        ze = [],
        Qe = [],
        Ve = [],
        Ge = [],
        ke = [],
        de = [],
        Me = [],
        Ye = [],
        ue = [],
        Oe = [],
        Ke = [],
        le = [],
        Ne = [],
        ye = [],
        De = [],
        Be = [],
        re = [],
        me = [],
        fe = [],
        Xe = [],
        Ue = [],
        Te = [],
        oe = [],
        Zs = [],
        cs = [],
        es = [],
        ss = [],
        ns = [],
        Ws = [],
        Ps = [],
        xs = [],
        Fs = [],
        is = [],
        hs = [],
        Ss = [],
        Rs = [],
        Cs = [],
        ts = [],
        gs = [],
        ps = [],
        qs = [],
        Is = [],
        ws = [],
        Ls = [],
        As = [],
        bs = [],
        Es = [],
        Hs = [],
        as = [],
        vs = [],
        zs = [],
        Qs = [],
        Vs = [],
        Gs = [],
        ks = [],
        ds = [],
        Ms = [],
        Ys = [],
        us = [],
        Os = [],
        Ks = [],
        ls = [],
        Ns = [],
        ys = [],
        Ds = [],
        Bs = [],
        rs = [],
        ms = [],
        fs = [],
        Xs = [],
        Us = [],
        Ts = [],
        os = [],
        Jn = [],
        Zn = [],
        cn = [],
        en = [],
        sn = [],
        nn = [],
        Wn = [],
        Pn = [],
        xn = [],
        Fn = [],
        hn = [],
        Sn = [],
        Rn = [],
        Cn = [],
        tn = [],
        gn = [],
        pn = [],
        qn = [];
      return JJ = class extends Oc {
        get directIntensity() {
          return (0, EJ.c)(this, ZJ, "f")
        }
        set directIntensity(JJ) {
          (0, EJ.e)(this, ZJ, JJ, "f")
        }
        get emissiveIntensity() {
          return (0, EJ.c)(this, cJ, "f")
        }
        set emissiveIntensity(JJ) {
          (0, EJ.e)(this, cJ, JJ, "f")
        }
        get environmentIntensity() {
          return (0, EJ.c)(this, eJ, "f")
        }
        set environmentIntensity(JJ) {
          (0, EJ.e)(this, eJ, JJ, "f")
        }
        get specularIntensity() {
          return (0, EJ.c)(this, sJ, "f")
        }
        set specularIntensity(JJ) {
          (0, EJ.e)(this, sJ, JJ, "f")
        }
        get disableBumpMap() {
          return (0, EJ.c)(this, WJ, "f")
        }
        set disableBumpMap(JJ) {
          (0, EJ.e)(this, WJ, JJ, "f")
        }
        get albedoTexture() {
          return (0, EJ.c)(this, PJ, "f")
        }
        set albedoTexture(JJ) {
          (0, EJ.e)(this, PJ, JJ, "f")
        }
        get baseWeightTexture() {
          return (0, EJ.c)(this, xJ, "f")
        }
        set baseWeightTexture(JJ) {
          (0, EJ.e)(this, xJ, JJ, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, EJ.c)(this, FJ, "f")
        }
        set baseDiffuseRoughnessTexture(JJ) {
          (0, EJ.e)(this, FJ, JJ, "f")
        }
        get ambientTexture() {
          return (0, EJ.c)(this, iJ, "f")
        }
        set ambientTexture(JJ) {
          (0, EJ.e)(this, iJ, JJ, "f")
        }
        get ambientTextureStrength() {
          return (0, EJ.c)(this, hJ, "f")
        }
        set ambientTextureStrength(JJ) {
          (0, EJ.e)(this, hJ, JJ, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, EJ.c)(this, SJ, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(JJ) {
          (0, EJ.e)(this, SJ, JJ, "f")
        }
        get opacityTexture() {
          return (0, EJ.c)(this, RJ, "f")
        }
        set opacityTexture(JJ) {
          (0, EJ.e)(this, RJ, JJ, "f")
        }
        get reflectionTexture() {
          return (0, EJ.c)(this, CJ, "f")
        }
        set reflectionTexture(JJ) {
          (0, EJ.e)(this, CJ, JJ, "f")
        }
        get emissiveTexture() {
          return (0, EJ.c)(this, tJ, "f")
        }
        set emissiveTexture(JJ) {
          (0, EJ.e)(this, tJ, JJ, "f")
        }
        get reflectivityTexture() {
          return (0, EJ.c)(this, gJ, "f")
        }
        set reflectivityTexture(JJ) {
          (0, EJ.e)(this, gJ, JJ, "f")
        }
        get metallicTexture() {
          return (0, EJ.c)(this, pJ, "f")
        }
        set metallicTexture(JJ) {
          (0, EJ.e)(this, pJ, JJ, "f")
        }
        get metallic() {
          return (0, EJ.c)(this, qJ, "f")
        }
        set metallic(JJ) {
          (0, EJ.e)(this, qJ, JJ, "f")
        }
        get roughness() {
          return (0, EJ.c)(this, jJ, "f")
        }
        set roughness(JJ) {
          (0, EJ.e)(this, jJ, JJ, "f")
        }
        get metallicF0Factor() {
          return (0, EJ.c)(this, IJ, "f")
        }
        set metallicF0Factor(JJ) {
          (0, EJ.e)(this, IJ, JJ, "f")
        }
        get metallicReflectanceColor() {
          return (0, EJ.c)(this, wJ, "f")
        }
        set metallicReflectanceColor(JJ) {
          (0, EJ.e)(this, wJ, JJ, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, EJ.c)(this, LJ, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(JJ) {
          (0, EJ.e)(this, LJ, JJ, "f")
        }
        get metallicReflectanceTexture() {
          return (0, EJ.c)(this, AJ, "f")
        }
        set metallicReflectanceTexture(JJ) {
          (0, EJ.e)(this, AJ, JJ, "f")
        }
        get reflectanceTexture() {
          return (0, EJ.c)(this, bJ, "f")
        }
        set reflectanceTexture(JJ) {
          (0, EJ.e)(this, bJ, JJ, "f")
        }
        get microSurfaceTexture() {
          return (0, EJ.c)(this, aJ, "f")
        }
        set microSurfaceTexture(JJ) {
          (0, EJ.e)(this, aJ, JJ, "f")
        }
        get bumpTexture() {
          return (0, EJ.c)(this, vJ, "f")
        }
        set bumpTexture(JJ) {
          (0, EJ.e)(this, vJ, JJ, "f")
        }
        get lightmapTexture() {
          return (0, EJ.c)(this, zJ, "f")
        }
        set lightmapTexture(JJ) {
          (0, EJ.e)(this, zJ, JJ, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(JJ) {
          this.subSurface.refractionTexture = JJ, JJ ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, EJ.c)(this, QJ, "f")
        }
        set ambientColor(JJ) {
          (0, EJ.e)(this, QJ, JJ, "f")
        }
        get albedoColor() {
          return (0, EJ.c)(this, VJ, "f")
        }
        set albedoColor(JJ) {
          (0, EJ.e)(this, VJ, JJ, "f")
        }
        get baseWeight() {
          return (0, EJ.c)(this, GJ, "f")
        }
        set baseWeight(JJ) {
          (0, EJ.e)(this, GJ, JJ, "f")
        }
        get baseDiffuseRoughness() {
          return (0, EJ.c)(this, dJ, "f")
        }
        set baseDiffuseRoughness(JJ) {
          (0, EJ.e)(this, dJ, JJ, "f")
        }
        get reflectivityColor() {
          return (0, EJ.c)(this, MJ, "f")
        }
        set reflectivityColor(JJ) {
          (0, EJ.e)(this, MJ, JJ, "f")
        }
        get reflectionColor() {
          return (0, EJ.c)(this, YJ, "f")
        }
        set reflectionColor(JJ) {
          (0, EJ.e)(this, YJ, JJ, "f")
        }
        get emissiveColor() {
          return (0, EJ.c)(this, uJ, "f")
        }
        set emissiveColor(JJ) {
          (0, EJ.e)(this, uJ, JJ, "f")
        }
        get microSurface() {
          return (0, EJ.c)(this, OJ, "f")
        }
        set microSurface(JJ) {
          (0, EJ.e)(this, OJ, JJ, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(JJ) {
          this.subSurface.indexOfRefraction = JJ
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(JJ) {
          this.subSurface.invertRefractionY = JJ
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(JJ) {
          this.subSurface.linkRefractionWithTransparency = JJ, JJ && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, EJ.c)(this, KJ, "f")
        }
        set useLightmapAsShadowmap(JJ) {
          (0, EJ.e)(this, KJ, JJ, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, EJ.c)(this, lJ, "f")
        }
        set useAlphaFromAlbedoTexture(JJ) {
          (0, EJ.e)(this, lJ, JJ, "f")
        }
        get forceAlphaTest() {
          return (0, EJ.c)(this, NJ, "f")
        }
        set forceAlphaTest(JJ) {
          (0, EJ.e)(this, NJ, JJ, "f")
        }
        get alphaCutOff() {
          return (0, EJ.c)(this, yJ, "f")
        }
        set alphaCutOff(JJ) {
          (0, EJ.e)(this, yJ, JJ, "f")
        }
        get useSpecularOverAlpha() {
          return (0, EJ.c)(this, DJ, "f")
        }
        set useSpecularOverAlpha(JJ) {
          (0, EJ.e)(this, DJ, JJ, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, EJ.c)(this, rJ, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(JJ) {
          (0, EJ.e)(this, rJ, JJ, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, EJ.c)(this, mJ, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(JJ) {
          (0, EJ.e)(this, mJ, JJ, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, EJ.c)(this, fJ, "f")
        }
        set useRoughnessFromMetallicTextureGreen(JJ) {
          (0, EJ.e)(this, fJ, JJ, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, EJ.c)(this, XJ, "f")
        }
        set useMetallnessFromMetallicTextureBlue(JJ) {
          (0, EJ.e)(this, XJ, JJ, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, EJ.c)(this, UJ, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(JJ) {
          (0, EJ.e)(this, UJ, JJ, "f")
        }
        get useAmbientInGrayScale() {
          return (0, EJ.c)(this, TJ, "f")
        }
        set useAmbientInGrayScale(JJ) {
          (0, EJ.e)(this, TJ, JJ, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, EJ.c)(this, oJ, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(JJ) {
          (0, EJ.e)(this, oJ, JJ, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === LZ.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(JJ) {
          JJ !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = JJ ? LZ.LIGHTFALLOFF_PHYSICAL : LZ.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === LZ.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(JJ) {
          JJ !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = JJ ? LZ.LIGHTFALLOFF_GLTF : LZ.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, EJ.c)(this, JZ, "f")
        }
        set useRadianceOverAlpha(JJ) {
          (0, EJ.e)(this, JZ, JJ, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, EJ.c)(this, ZZ, "f")
        }
        set useObjectSpaceNormalMap(JJ) {
          (0, EJ.e)(this, ZZ, JJ, "f")
        }
        get useParallax() {
          return (0, EJ.c)(this, cZ, "f")
        }
        set useParallax(JJ) {
          (0, EJ.e)(this, cZ, JJ, "f")
        }
        get useParallaxOcclusion() {
          return (0, EJ.c)(this, eZ, "f")
        }
        set useParallaxOcclusion(JJ) {
          (0, EJ.e)(this, eZ, JJ, "f")
        }
        get parallaxScaleBias() {
          return (0, EJ.c)(this, sZ, "f")
        }
        set parallaxScaleBias(JJ) {
          (0, EJ.e)(this, sZ, JJ, "f")
        }
        get disableLighting() {
          return (0, EJ.c)(this, nZ, "f")
        }
        set disableLighting(JJ) {
          (0, EJ.e)(this, nZ, JJ, "f")
        }
        get forceIrradianceInFragment() {
          return (0, EJ.c)(this, WZ, "f")
        }
        set forceIrradianceInFragment(JJ) {
          (0, EJ.e)(this, WZ, JJ, "f")
        }
        get maxSimultaneousLights() {
          return (0, EJ.c)(this, PZ, "f")
        }
        set maxSimultaneousLights(JJ) {
          (0, EJ.e)(this, PZ, JJ, "f")
        }
        get invertNormalMapX() {
          return (0, EJ.c)(this, xZ, "f")
        }
        set invertNormalMapX(JJ) {
          (0, EJ.e)(this, xZ, JJ, "f")
        }
        get invertNormalMapY() {
          return (0, EJ.c)(this, FZ, "f")
        }
        set invertNormalMapY(JJ) {
          (0, EJ.e)(this, FZ, JJ, "f")
        }
        get twoSidedLighting() {
          return (0, EJ.c)(this, iZ, "f")
        }
        set twoSidedLighting(JJ) {
          (0, EJ.e)(this, iZ, JJ, "f")
        }
        get useAlphaFresnel() {
          return (0, EJ.c)(this, hZ, "f")
        }
        set useAlphaFresnel(JJ) {
          (0, EJ.e)(this, hZ, JJ, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, EJ.c)(this, SZ, "f")
        }
        set useLinearAlphaFresnel(JJ) {
          (0, EJ.e)(this, SZ, JJ, "f")
        }
        get environmentBRDFTexture() {
          return (0, EJ.c)(this, RZ, "f")
        }
        set environmentBRDFTexture(JJ) {
          (0, EJ.e)(this, RZ, JJ, "f")
        }
        get forceNormalForward() {
          return (0, EJ.c)(this, CZ, "f")
        }
        set forceNormalForward(JJ) {
          (0, EJ.e)(this, CZ, JJ, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, EJ.c)(this, tZ, "f")
        }
        set enableSpecularAntiAliasing(JJ) {
          (0, EJ.e)(this, tZ, JJ, "f")
        }
        get useHorizonOcclusion() {
          return (0, EJ.c)(this, gZ, "f")
        }
        set useHorizonOcclusion(JJ) {
          (0, EJ.e)(this, gZ, JJ, "f")
        }
        get useRadianceOcclusion() {
          return (0, EJ.c)(this, pZ, "f")
        }
        set useRadianceOcclusion(JJ) {
          (0, EJ.e)(this, pZ, JJ, "f")
        }
        get unlit() {
          return (0, EJ.c)(this, qZ, "f")
        }
        set unlit(JJ) {
          (0, EJ.e)(this, qZ, JJ, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, EJ.c)(this, jZ, "f")
        }
        set applyDecalMapAfterDetailMap(JJ) {
          (0, EJ.e)(this, jZ, JJ, "f")
        }
        constructor(nJ, HJ) {
          super(nJ, HJ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), ZJ.set(this, ((0, EJ.i)(this, Kc), (0, EJ.i)(this, lc, 1))), cJ.set(this, ((0, EJ.i)(this, Nc), (0, EJ.i)(this, yc, 1))), eJ.set(this, ((0, EJ.i)(this, Dc), (0, EJ.i)(this, Bc, 1))), sJ.set(this, ((0, EJ.i)(this, rc), (0, EJ.i)(this, mc, 1))), WJ.set(this, ((0, EJ.i)(this, fc), (0, EJ.i)(this, Xc, !1))), PJ.set(this, ((0, EJ.i)(this, Uc), (0, EJ.i)(this, Tc, void 0))), xJ.set(this, ((0, EJ.i)(this, oc), (0, EJ.i)(this, Je, void 0))), FJ.set(this, ((0, EJ.i)(this, Ze), (0, EJ.i)(this, ce, void 0))), iJ.set(this, ((0, EJ.i)(this, ee), (0, EJ.i)(this, se, void 0))), hJ.set(this, ((0, EJ.i)(this, ne), (0, EJ.i)(this, We, 1))), SJ.set(this, ((0, EJ.i)(this, Pe), (0, EJ.i)(this, xe, JJ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), RJ.set(this, ((0, EJ.i)(this, Fe), (0, EJ.i)(this, ie, void 0))), CJ.set(this, ((0, EJ.i)(this, he), (0, EJ.i)(this, Se, void 0))), tJ.set(this, ((0, EJ.i)(this, Re), (0, EJ.i)(this, Ce, void 0))), gJ.set(this, ((0, EJ.i)(this, te), (0, EJ.i)(this, ge, void 0))), pJ.set(this, ((0, EJ.i)(this, pe), (0, EJ.i)(this, qe, void 0))), qJ.set(this, ((0, EJ.i)(this, je), (0, EJ.i)(this, Ie, void 0))), jJ.set(this, ((0, EJ.i)(this, we), (0, EJ.i)(this, Le, void 0))), IJ.set(this, ((0, EJ.i)(this, Ae), (0, EJ.i)(this, be, 1))), wJ.set(this, ((0, EJ.i)(this, Ee), (0, EJ.i)(this, He, BJ.b.White()))), LJ.set(this, ((0, EJ.i)(this, ae), (0, EJ.i)(this, ve, !1))), AJ.set(this, ((0, EJ.i)(this, ze), (0, EJ.i)(this, Qe, void 0))), bJ.set(this, ((0, EJ.i)(this, Ve), (0, EJ.i)(this, Ge, void 0))), aJ.set(this, ((0, EJ.i)(this, ke), (0, EJ.i)(this, de, void 0))), vJ.set(this, ((0, EJ.i)(this, Me), (0, EJ.i)(this, Ye, void 0))), zJ.set(this, ((0, EJ.i)(this, ue), (0, EJ.i)(this, Oe, void 0))), QJ.set(this, ((0, EJ.i)(this, Ke), (0, EJ.i)(this, le, new BJ.b(0, 0, 0)))), VJ.set(this, ((0, EJ.i)(this, Ne), (0, EJ.i)(this, ye, new BJ.b(1, 1, 1)))), GJ.set(this, ((0, EJ.i)(this, De), (0, EJ.i)(this, Be, 1))), dJ.set(this, ((0, EJ.i)(this, re), (0, EJ.i)(this, me, void 0))), MJ.set(this, ((0, EJ.i)(this, fe), (0, EJ.i)(this, Xe, new BJ.b(1, 1, 1)))), YJ.set(this, ((0, EJ.i)(this, Ue), (0, EJ.i)(this, Te, new BJ.b(1, 1, 1)))), uJ.set(this, ((0, EJ.i)(this, oe), (0, EJ.i)(this, Zs, new BJ.b(0, 0, 0)))), OJ.set(this, ((0, EJ.i)(this, cs), (0, EJ.i)(this, es, 1))), KJ.set(this, ((0, EJ.i)(this, ss), (0, EJ.i)(this, ns, !1))), lJ.set(this, ((0, EJ.i)(this, Ws), (0, EJ.i)(this, Ps, !1))), NJ.set(this, ((0, EJ.i)(this, xs), (0, EJ.i)(this, Fs, !1))), yJ.set(this, ((0, EJ.i)(this, is), (0, EJ.i)(this, hs, .4))), DJ.set(this, ((0, EJ.i)(this, Ss), (0, EJ.i)(this, Rs, !0))), rJ.set(this, ((0, EJ.i)(this, Cs), (0, EJ.i)(this, ts, !1))), mJ.set(this, ((0, EJ.i)(this, gs), (0, EJ.i)(this, ps, !0))), fJ.set(this, ((0, EJ.i)(this, qs), (0, EJ.i)(this, Is, !1))), XJ.set(this, ((0, EJ.i)(this, ws), (0, EJ.i)(this, Ls, !1))), UJ.set(this, ((0, EJ.i)(this, As), (0, EJ.i)(this, bs, !1))), TJ.set(this, ((0, EJ.i)(this, Es), (0, EJ.i)(this, Hs, !1))), oJ.set(this, ((0, EJ.i)(this, as), (0, EJ.i)(this, vs, !1))), JZ.set(this, ((0, EJ.i)(this, zs), (0, EJ.i)(this, Qs, !0))), ZZ.set(this, ((0, EJ.i)(this, Vs), (0, EJ.i)(this, Gs, !1))), cZ.set(this, ((0, EJ.i)(this, ks), (0, EJ.i)(this, ds, !1))), eZ.set(this, ((0, EJ.i)(this, Ms), (0, EJ.i)(this, Ys, !1))), sZ.set(this, ((0, EJ.i)(this, us), (0, EJ.i)(this, Os, .05))), nZ.set(this, ((0, EJ.i)(this, Ks), (0, EJ.i)(this, ls, !1))), WZ.set(this, ((0, EJ.i)(this, Ns), (0, EJ.i)(this, ys, !1))), PZ.set(this, ((0, EJ.i)(this, Ds), (0, EJ.i)(this, Bs, 4))), xZ.set(this, ((0, EJ.i)(this, rs), (0, EJ.i)(this, ms, !1))), FZ.set(this, ((0, EJ.i)(this, fs), (0, EJ.i)(this, Xs, !1))), iZ.set(this, ((0, EJ.i)(this, Us), (0, EJ.i)(this, Ts, !1))), hZ.set(this, ((0, EJ.i)(this, os), (0, EJ.i)(this, Jn, !1))), SZ.set(this, ((0, EJ.i)(this, Zn), (0, EJ.i)(this, cn, !1))), RZ.set(this, ((0, EJ.i)(this, en), (0, EJ.i)(this, sn, null))), CZ.set(this, ((0, EJ.i)(this, nn), (0, EJ.i)(this, Wn, !1))), tZ.set(this, ((0, EJ.i)(this, Pn), (0, EJ.i)(this, xn, !1))), gZ.set(this, ((0, EJ.i)(this, Fn), (0, EJ.i)(this, hn, !0))), pZ.set(this, ((0, EJ.i)(this, Sn), (0, EJ.i)(this, Rn, !0))), qZ.set(this, ((0, EJ.i)(this, Cn), (0, EJ.i)(this, tn, !1))), jZ.set(this, ((0, EJ.i)(this, gn), (0, EJ.i)(this, pn, !1))), (0, EJ.i)(this, qn), this._environmentBRDFTexture = kJ(this.rM())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(ZJ) {
          let cJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sJ = AZ.e.Clone((() => new JJ(ZJ, this.rM())), this, {
            cloneTexturesOnlyOnce: cJ
          });
          return sJ.id = ZJ, sJ.name = ZJ, this.stencil.copyTo(sJ.stencil), this._clonePlugins(sJ, eJ), sJ
        }
        serialize() {
          const JJ = super.serialize();
          return JJ.customType = "BABYLON.PBRMaterial", JJ
        }
        static Parse(ZJ, cJ, eJ) {
          const sJ = AZ.e.Parse((() => new JJ(ZJ.name, cJ)), ZJ, cJ, eJ);
          return ZJ.stencil && sJ.stencil.parse(ZJ.stencil, cJ, eJ), nJ.b._ParsePlugins(ZJ, sJ, cJ, eJ), ZJ.clearCoat && sJ.clearCoat.parse(ZJ.clearCoat, cJ, eJ), ZJ.anisotropy && sJ.anisotropy.parse(ZJ.anisotropy, cJ, eJ), ZJ.brdf && sJ.brdf.parse(ZJ.brdf, cJ, eJ), ZJ.sheen && sJ.sheen.parse(ZJ.sheen, cJ, eJ), ZJ.subSurface && sJ.subSurface.parse(ZJ.subSurface, cJ, eJ), ZJ.iridescence && sJ.iridescence.parse(ZJ.iridescence, cJ, eJ), sJ
        }
      }, ZJ = new WeakMap, cJ = new WeakMap, eJ = new WeakMap, sJ = new WeakMap, WJ = new WeakMap, PJ = new WeakMap, xJ = new WeakMap, FJ = new WeakMap, iJ = new WeakMap, hJ = new WeakMap, SJ = new WeakMap, RJ = new WeakMap, CJ = new WeakMap, tJ = new WeakMap, gJ = new WeakMap, pJ = new WeakMap, qJ = new WeakMap, jJ = new WeakMap, IJ = new WeakMap, wJ = new WeakMap, LJ = new WeakMap, AJ = new WeakMap, bJ = new WeakMap, aJ = new WeakMap, vJ = new WeakMap, zJ = new WeakMap, QJ = new WeakMap, VJ = new WeakMap, GJ = new WeakMap, dJ = new WeakMap, MJ = new WeakMap, YJ = new WeakMap, uJ = new WeakMap, OJ = new WeakMap, KJ = new WeakMap, lJ = new WeakMap, NJ = new WeakMap, yJ = new WeakMap, DJ = new WeakMap, rJ = new WeakMap, mJ = new WeakMap, fJ = new WeakMap, XJ = new WeakMap, UJ = new WeakMap, TJ = new WeakMap, oJ = new WeakMap, JZ = new WeakMap, ZZ = new WeakMap, cZ = new WeakMap, eZ = new WeakMap, sZ = new WeakMap, nZ = new WeakMap, WZ = new WeakMap, PZ = new WeakMap, xZ = new WeakMap, FZ = new WeakMap, iZ = new WeakMap, hZ = new WeakMap, SZ = new WeakMap, RZ = new WeakMap, CZ = new WeakMap, tZ = new WeakMap, gZ = new WeakMap, pZ = new WeakMap, qZ = new WeakMap, jZ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(Oc[Symbol.metadata] ?? null) : void 0;
        IZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], wZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], bZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], EZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], HZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], aZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], vZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], zZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], QZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], VZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], GZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], kZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], dZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], MZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], YZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], uZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], OZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], KZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], lZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], NZ = [(0, HJ.l)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], yZ = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], DZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], BZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], rZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], mZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], fZ = [(0, HJ.A)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty", null)], XZ = [(0, HJ.l)("ambient"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], UZ = [(0, HJ.l)("albedo"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], TZ = [(0, HJ.I)("baseWeight"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], oZ = [(0, HJ.I)("baseDiffuseRoughness"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Jc = [(0, HJ.l)("reflectivity"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Zc = [(0, HJ.l)("reflection"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], cc = [(0, HJ.l)("emissive"), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], ec = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], sc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], nc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Wc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Pc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], xc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Fc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], ic = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], hc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Sc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Rc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Cc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], tc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], gc = [(0, HJ.I)()], pc = [(0, HJ.I)()], qc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], jc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ic = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], wc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Lc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ac = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsLightsDirty")], bc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Ec = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsLightsDirty")], Hc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], ac = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], vc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], zc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Qc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Vc = [(0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Gc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], kc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], dc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Mc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsTexturesDirty")], Yc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], uc = [(0, HJ.I)(), (0, HJ.f)("_markAllSubMeshesAsMiscDirty")], (0, EJ.h)(JJ, null, IZ, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "directIntensity" in JJ,
            get: JJ => JJ.directIntensity,
            set: (JJ, ZJ) => {
              JJ.directIntensity = ZJ
            }
          },
          metadata: ZJ
        }, lc, Nc), (0, EJ.h)(JJ, null, wZ, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "emissiveIntensity" in JJ,
            get: JJ => JJ.emissiveIntensity,
            set: (JJ, ZJ) => {
              JJ.emissiveIntensity = ZJ
            }
          },
          metadata: ZJ
        }, yc, Dc), (0, EJ.h)(JJ, null, bZ, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "environmentIntensity" in JJ,
            get: JJ => JJ.environmentIntensity,
            set: (JJ, ZJ) => {
              JJ.environmentIntensity = ZJ
            }
          },
          metadata: ZJ
        }, Bc, rc), (0, EJ.h)(JJ, null, EZ, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "specularIntensity" in JJ,
            get: JJ => JJ.specularIntensity,
            set: (JJ, ZJ) => {
              JJ.specularIntensity = ZJ
            }
          },
          metadata: ZJ
        }, mc, fc), (0, EJ.h)(JJ, null, HZ, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: JJ => "disableBumpMap" in JJ,
            get: JJ => JJ.disableBumpMap,
            set: (JJ, ZJ) => {
              JJ.disableBumpMap = ZJ
            }
          },
          metadata: ZJ
        }, Xc, Uc), (0, EJ.h)(JJ, null, aZ, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "albedoTexture" in JJ,
            get: JJ => JJ.albedoTexture,
            set: (JJ, ZJ) => {
              JJ.albedoTexture = ZJ
            }
          },
          metadata: ZJ
        }, Tc, oc), (0, EJ.h)(JJ, null, vZ, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "baseWeightTexture" in JJ,
            get: JJ => JJ.baseWeightTexture,
            set: (JJ, ZJ) => {
              JJ.baseWeightTexture = ZJ
            }
          },
          metadata: ZJ
        }, Je, Ze), (0, EJ.h)(JJ, null, zZ, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "baseDiffuseRoughnessTexture" in JJ,
            get: JJ => JJ.baseDiffuseRoughnessTexture,
            set: (JJ, ZJ) => {
              JJ.baseDiffuseRoughnessTexture = ZJ
            }
          },
          metadata: ZJ
        }, ce, ee), (0, EJ.h)(JJ, null, QZ, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ambientTexture" in JJ,
            get: JJ => JJ.ambientTexture,
            set: (JJ, ZJ) => {
              JJ.ambientTexture = ZJ
            }
          },
          metadata: ZJ
        }, se, ne), (0, EJ.h)(JJ, null, VZ, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ambientTextureStrength" in JJ,
            get: JJ => JJ.ambientTextureStrength,
            set: (JJ, ZJ) => {
              JJ.ambientTextureStrength = ZJ
            }
          },
          metadata: ZJ
        }, We, Pe), (0, EJ.h)(JJ, null, GZ, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ambientTextureImpactOnAnalyticalLights" in JJ,
            get: JJ => JJ.ambientTextureImpactOnAnalyticalLights,
            set: (JJ, ZJ) => {
              JJ.ambientTextureImpactOnAnalyticalLights = ZJ
            }
          },
          metadata: ZJ
        }, xe, Fe), (0, EJ.h)(JJ, null, kZ, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "opacityTexture" in JJ,
            get: JJ => JJ.opacityTexture,
            set: (JJ, ZJ) => {
              JJ.opacityTexture = ZJ
            }
          },
          metadata: ZJ
        }, ie, he), (0, EJ.h)(JJ, null, dZ, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reflectionTexture" in JJ,
            get: JJ => JJ.reflectionTexture,
            set: (JJ, ZJ) => {
              JJ.reflectionTexture = ZJ
            }
          },
          metadata: ZJ
        }, Se, Re), (0, EJ.h)(JJ, null, MZ, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "emissiveTexture" in JJ,
            get: JJ => JJ.emissiveTexture,
            set: (JJ, ZJ) => {
              JJ.emissiveTexture = ZJ
            }
          },
          metadata: ZJ
        }, Ce, te), (0, EJ.h)(JJ, null, YZ, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reflectivityTexture" in JJ,
            get: JJ => JJ.reflectivityTexture,
            set: (JJ, ZJ) => {
              JJ.reflectivityTexture = ZJ
            }
          },
          metadata: ZJ
        }, ge, pe), (0, EJ.h)(JJ, null, uZ, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metallicTexture" in JJ,
            get: JJ => JJ.metallicTexture,
            set: (JJ, ZJ) => {
              JJ.metallicTexture = ZJ
            }
          },
          metadata: ZJ
        }, qe, je), (0, EJ.h)(JJ, null, OZ, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metallic" in JJ,
            get: JJ => JJ.metallic,
            set: (JJ, ZJ) => {
              JJ.metallic = ZJ
            }
          },
          metadata: ZJ
        }, Ie, we), (0, EJ.h)(JJ, null, KZ, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "roughness" in JJ,
            get: JJ => JJ.roughness,
            set: (JJ, ZJ) => {
              JJ.roughness = ZJ
            }
          },
          metadata: ZJ
        }, Le, Ae), (0, EJ.h)(JJ, null, lZ, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metallicF0Factor" in JJ,
            get: JJ => JJ.metallicF0Factor,
            set: (JJ, ZJ) => {
              JJ.metallicF0Factor = ZJ
            }
          },
          metadata: ZJ
        }, be, Ee), (0, EJ.h)(JJ, null, NZ, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metallicReflectanceColor" in JJ,
            get: JJ => JJ.metallicReflectanceColor,
            set: (JJ, ZJ) => {
              JJ.metallicReflectanceColor = ZJ
            }
          },
          metadata: ZJ
        }, He, ae), (0, EJ.h)(JJ, null, yZ, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useOnlyMetallicFromMetallicReflectanceTexture" in JJ,
            get: JJ => JJ.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (JJ, ZJ) => {
              JJ.useOnlyMetallicFromMetallicReflectanceTexture = ZJ
            }
          },
          metadata: ZJ
        }, ve, ze), (0, EJ.h)(JJ, null, DZ, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metallicReflectanceTexture" in JJ,
            get: JJ => JJ.metallicReflectanceTexture,
            set: (JJ, ZJ) => {
              JJ.metallicReflectanceTexture = ZJ
            }
          },
          metadata: ZJ
        }, Qe, Ve), (0, EJ.h)(JJ, null, BZ, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reflectanceTexture" in JJ,
            get: JJ => JJ.reflectanceTexture,
            set: (JJ, ZJ) => {
              JJ.reflectanceTexture = ZJ
            }
          },
          metadata: ZJ
        }, Ge, ke), (0, EJ.h)(JJ, null, rZ, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "microSurfaceTexture" in JJ,
            get: JJ => JJ.microSurfaceTexture,
            set: (JJ, ZJ) => {
              JJ.microSurfaceTexture = ZJ
            }
          },
          metadata: ZJ
        }, de, Me), (0, EJ.h)(JJ, null, mZ, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "bumpTexture" in JJ,
            get: JJ => JJ.bumpTexture,
            set: (JJ, ZJ) => {
              JJ.bumpTexture = ZJ
            }
          },
          metadata: ZJ
        }, Ye, ue), (0, EJ.h)(JJ, null, fZ, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "lightmapTexture" in JJ,
            get: JJ => JJ.lightmapTexture,
            set: (JJ, ZJ) => {
              JJ.lightmapTexture = ZJ
            }
          },
          metadata: ZJ
        }, Oe, Ke), (0, EJ.h)(JJ, null, XZ, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ambientColor" in JJ,
            get: JJ => JJ.ambientColor,
            set: (JJ, ZJ) => {
              JJ.ambientColor = ZJ
            }
          },
          metadata: ZJ
        }, le, Ne), (0, EJ.h)(JJ, null, UZ, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "albedoColor" in JJ,
            get: JJ => JJ.albedoColor,
            set: (JJ, ZJ) => {
              JJ.albedoColor = ZJ
            }
          },
          metadata: ZJ
        }, ye, De), (0, EJ.h)(JJ, null, TZ, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: JJ => "baseWeight" in JJ,
            get: JJ => JJ.baseWeight,
            set: (JJ, ZJ) => {
              JJ.baseWeight = ZJ
            }
          },
          metadata: ZJ
        }, Be, re), (0, EJ.h)(JJ, null, oZ, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "baseDiffuseRoughness" in JJ,
            get: JJ => JJ.baseDiffuseRoughness,
            set: (JJ, ZJ) => {
              JJ.baseDiffuseRoughness = ZJ
            }
          },
          metadata: ZJ
        }, me, fe), (0, EJ.h)(JJ, null, Jc, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reflectivityColor" in JJ,
            get: JJ => JJ.reflectivityColor,
            set: (JJ, ZJ) => {
              JJ.reflectivityColor = ZJ
            }
          },
          metadata: ZJ
        }, Xe, Ue), (0, EJ.h)(JJ, null, Zc, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reflectionColor" in JJ,
            get: JJ => JJ.reflectionColor,
            set: (JJ, ZJ) => {
              JJ.reflectionColor = ZJ
            }
          },
          metadata: ZJ
        }, Te, oe), (0, EJ.h)(JJ, null, cc, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: JJ => "emissiveColor" in JJ,
            get: JJ => JJ.emissiveColor,
            set: (JJ, ZJ) => {
              JJ.emissiveColor = ZJ
            }
          },
          metadata: ZJ
        }, Zs, cs), (0, EJ.h)(JJ, null, ec, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: JJ => "microSurface" in JJ,
            get: JJ => JJ.microSurface,
            set: (JJ, ZJ) => {
              JJ.microSurface = ZJ
            }
          },
          metadata: ZJ
        }, es, ss), (0, EJ.h)(JJ, null, sc, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useLightmapAsShadowmap" in JJ,
            get: JJ => JJ.useLightmapAsShadowmap,
            set: (JJ, ZJ) => {
              JJ.useLightmapAsShadowmap = ZJ
            }
          },
          metadata: ZJ
        }, ns, Ws), (0, EJ.h)(JJ, null, nc, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAlphaFromAlbedoTexture" in JJ,
            get: JJ => JJ.useAlphaFromAlbedoTexture,
            set: (JJ, ZJ) => {
              JJ.useAlphaFromAlbedoTexture = ZJ
            }
          },
          metadata: ZJ
        }, Ps, xs), (0, EJ.h)(JJ, null, Wc, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: JJ => "forceAlphaTest" in JJ,
            get: JJ => JJ.forceAlphaTest,
            set: (JJ, ZJ) => {
              JJ.forceAlphaTest = ZJ
            }
          },
          metadata: ZJ
        }, Fs, is), (0, EJ.h)(JJ, null, Pc, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: JJ => "alphaCutOff" in JJ,
            get: JJ => JJ.alphaCutOff,
            set: (JJ, ZJ) => {
              JJ.alphaCutOff = ZJ
            }
          },
          metadata: ZJ
        }, hs, Ss), (0, EJ.h)(JJ, null, xc, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useSpecularOverAlpha" in JJ,
            get: JJ => JJ.useSpecularOverAlpha,
            set: (JJ, ZJ) => {
              JJ.useSpecularOverAlpha = ZJ
            }
          },
          metadata: ZJ
        }, Rs, Cs), (0, EJ.h)(JJ, null, Fc, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useMicroSurfaceFromReflectivityMapAlpha" in JJ,
            get: JJ => JJ.useMicroSurfaceFromReflectivityMapAlpha,
            set: (JJ, ZJ) => {
              JJ.useMicroSurfaceFromReflectivityMapAlpha = ZJ
            }
          },
          metadata: ZJ
        }, ts, gs), (0, EJ.h)(JJ, null, ic, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRoughnessFromMetallicTextureAlpha" in JJ,
            get: JJ => JJ.useRoughnessFromMetallicTextureAlpha,
            set: (JJ, ZJ) => {
              JJ.useRoughnessFromMetallicTextureAlpha = ZJ
            }
          },
          metadata: ZJ
        }, ps, qs), (0, EJ.h)(JJ, null, hc, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRoughnessFromMetallicTextureGreen" in JJ,
            get: JJ => JJ.useRoughnessFromMetallicTextureGreen,
            set: (JJ, ZJ) => {
              JJ.useRoughnessFromMetallicTextureGreen = ZJ
            }
          },
          metadata: ZJ
        }, Is, ws), (0, EJ.h)(JJ, null, Sc, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useMetallnessFromMetallicTextureBlue" in JJ,
            get: JJ => JJ.useMetallnessFromMetallicTextureBlue,
            set: (JJ, ZJ) => {
              JJ.useMetallnessFromMetallicTextureBlue = ZJ
            }
          },
          metadata: ZJ
        }, Ls, As), (0, EJ.h)(JJ, null, Rc, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAmbientOcclusionFromMetallicTextureRed" in JJ,
            get: JJ => JJ.useAmbientOcclusionFromMetallicTextureRed,
            set: (JJ, ZJ) => {
              JJ.useAmbientOcclusionFromMetallicTextureRed = ZJ
            }
          },
          metadata: ZJ
        }, bs, Es), (0, EJ.h)(JJ, null, Cc, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAmbientInGrayScale" in JJ,
            get: JJ => JJ.useAmbientInGrayScale,
            set: (JJ, ZJ) => {
              JJ.useAmbientInGrayScale = ZJ
            }
          },
          metadata: ZJ
        }, Hs, as), (0, EJ.h)(JJ, null, tc, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAutoMicroSurfaceFromReflectivityMap" in JJ,
            get: JJ => JJ.useAutoMicroSurfaceFromReflectivityMap,
            set: (JJ, ZJ) => {
              JJ.useAutoMicroSurfaceFromReflectivityMap = ZJ
            }
          },
          metadata: ZJ
        }, vs, zs), (0, EJ.h)(JJ, null, gc, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: JJ => "usePhysicalLightFalloff" in JJ,
            get: JJ => JJ.usePhysicalLightFalloff
          },
          metadata: ZJ
        }, null, Kc), (0, EJ.h)(JJ, null, pc, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useGLTFLightFalloff" in JJ,
            get: JJ => JJ.useGLTFLightFalloff
          },
          metadata: ZJ
        }, null, Kc), (0, EJ.h)(JJ, null, qc, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRadianceOverAlpha" in JJ,
            get: JJ => JJ.useRadianceOverAlpha,
            set: (JJ, ZJ) => {
              JJ.useRadianceOverAlpha = ZJ
            }
          },
          metadata: ZJ
        }, Qs, Vs), (0, EJ.h)(JJ, null, jc, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useObjectSpaceNormalMap" in JJ,
            get: JJ => JJ.useObjectSpaceNormalMap,
            set: (JJ, ZJ) => {
              JJ.useObjectSpaceNormalMap = ZJ
            }
          },
          metadata: ZJ
        }, Gs, ks), (0, EJ.h)(JJ, null, Ic, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useParallax" in JJ,
            get: JJ => JJ.useParallax,
            set: (JJ, ZJ) => {
              JJ.useParallax = ZJ
            }
          },
          metadata: ZJ
        }, ds, Ms), (0, EJ.h)(JJ, null, wc, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useParallaxOcclusion" in JJ,
            get: JJ => JJ.useParallaxOcclusion,
            set: (JJ, ZJ) => {
              JJ.useParallaxOcclusion = ZJ
            }
          },
          metadata: ZJ
        }, Ys, us), (0, EJ.h)(JJ, null, Lc, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: JJ => "parallaxScaleBias" in JJ,
            get: JJ => JJ.parallaxScaleBias,
            set: (JJ, ZJ) => {
              JJ.parallaxScaleBias = ZJ
            }
          },
          metadata: ZJ
        }, Os, Ks), (0, EJ.h)(JJ, null, Ac, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: JJ => "disableLighting" in JJ,
            get: JJ => JJ.disableLighting,
            set: (JJ, ZJ) => {
              JJ.disableLighting = ZJ
            }
          },
          metadata: ZJ
        }, ls, Ns), (0, EJ.h)(JJ, null, bc, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: JJ => "forceIrradianceInFragment" in JJ,
            get: JJ => JJ.forceIrradianceInFragment,
            set: (JJ, ZJ) => {
              JJ.forceIrradianceInFragment = ZJ
            }
          },
          metadata: ZJ
        }, ys, Ds), (0, EJ.h)(JJ, null, Ec, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: JJ => "maxSimultaneousLights" in JJ,
            get: JJ => JJ.maxSimultaneousLights,
            set: (JJ, ZJ) => {
              JJ.maxSimultaneousLights = ZJ
            }
          },
          metadata: ZJ
        }, Bs, rs), (0, EJ.h)(JJ, null, Hc, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: JJ => "invertNormalMapX" in JJ,
            get: JJ => JJ.invertNormalMapX,
            set: (JJ, ZJ) => {
              JJ.invertNormalMapX = ZJ
            }
          },
          metadata: ZJ
        }, ms, fs), (0, EJ.h)(JJ, null, ac, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: JJ => "invertNormalMapY" in JJ,
            get: JJ => JJ.invertNormalMapY,
            set: (JJ, ZJ) => {
              JJ.invertNormalMapY = ZJ
            }
          },
          metadata: ZJ
        }, Xs, Us), (0, EJ.h)(JJ, null, vc, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: JJ => "twoSidedLighting" in JJ,
            get: JJ => JJ.twoSidedLighting,
            set: (JJ, ZJ) => {
              JJ.twoSidedLighting = ZJ
            }
          },
          metadata: ZJ
        }, Ts, os), (0, EJ.h)(JJ, null, zc, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAlphaFresnel" in JJ,
            get: JJ => JJ.useAlphaFresnel,
            set: (JJ, ZJ) => {
              JJ.useAlphaFresnel = ZJ
            }
          },
          metadata: ZJ
        }, Jn, Zn), (0, EJ.h)(JJ, null, Qc, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useLinearAlphaFresnel" in JJ,
            get: JJ => JJ.useLinearAlphaFresnel,
            set: (JJ, ZJ) => {
              JJ.useLinearAlphaFresnel = ZJ
            }
          },
          metadata: ZJ
        }, cn, en), (0, EJ.h)(JJ, null, Vc, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "environmentBRDFTexture" in JJ,
            get: JJ => JJ.environmentBRDFTexture,
            set: (JJ, ZJ) => {
              JJ.environmentBRDFTexture = ZJ
            }
          },
          metadata: ZJ
        }, sn, nn), (0, EJ.h)(JJ, null, Gc, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: JJ => "forceNormalForward" in JJ,
            get: JJ => JJ.forceNormalForward,
            set: (JJ, ZJ) => {
              JJ.forceNormalForward = ZJ
            }
          },
          metadata: ZJ
        }, Wn, Pn), (0, EJ.h)(JJ, null, kc, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: JJ => "enableSpecularAntiAliasing" in JJ,
            get: JJ => JJ.enableSpecularAntiAliasing,
            set: (JJ, ZJ) => {
              JJ.enableSpecularAntiAliasing = ZJ
            }
          },
          metadata: ZJ
        }, xn, Fn), (0, EJ.h)(JJ, null, dc, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useHorizonOcclusion" in JJ,
            get: JJ => JJ.useHorizonOcclusion,
            set: (JJ, ZJ) => {
              JJ.useHorizonOcclusion = ZJ
            }
          },
          metadata: ZJ
        }, hn, Sn), (0, EJ.h)(JJ, null, Mc, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useRadianceOcclusion" in JJ,
            get: JJ => JJ.useRadianceOcclusion,
            set: (JJ, ZJ) => {
              JJ.useRadianceOcclusion = ZJ
            }
          },
          metadata: ZJ
        }, Rn, Cn), (0, EJ.h)(JJ, null, Yc, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: JJ => "unlit" in JJ,
            get: JJ => JJ.unlit,
            set: (JJ, ZJ) => {
              JJ.unlit = ZJ
            }
          },
          metadata: ZJ
        }, tn, gn), (0, EJ.h)(JJ, null, uc, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: JJ => "applyDecalMapAfterDetailMap" in JJ,
            get: JJ => JJ.applyDecalMapAfterDetailMap,
            set: (JJ, ZJ) => {
              JJ.applyDecalMapAfterDetailMap = ZJ
            }
          },
          metadata: ZJ
        }, pn, qn), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ.PBRMATERIAL_OPAQUE = LZ.PBRMATERIAL_OPAQUE, JJ.PBRMATERIAL_ALPHATEST = LZ.PBRMATERIAL_ALPHATEST, JJ.PBRMATERIAL_ALPHABLEND = LZ.PBRMATERIAL_ALPHABLEND, JJ.PBRMATERIAL_ALPHATESTANDBLEND = LZ.PBRMATERIAL_ALPHATESTANDBLEND, JJ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = LZ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, JJ
    })();
    const us = "KHR_materials_diffuse_transmission";

    function Os(JJ, ZJ) {
      const cJ = ZJ.subSurface;
      let eJ = null;
      return cJ.translucencyIntensityTexture ? eJ = cJ.translucencyIntensityTexture : cJ.thicknessTexture && cJ.useMaskFromThicknessTexture && (eJ = cJ.thicknessTexture), eJ && !cJ.useGltfStyleTextures ? (aJ.b.Warn(`${JJ}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${ZJ.name}`, 1), null) : eJ
    }
    class Ks {
      constructor(JJ) {
        this.name = us, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
          const ZJ = Os(JJ, cJ);
          return ZJ && eJ.push(ZJ), cJ.subSurface.translucencyColorTexture && eJ.push(cJ.subSurface.translucencyColorTexture), eJ
        }
        return eJ
      }
      _isExtensionEnabled(JJ) {
        if (JJ.unlit) return !1;
        const ZJ = JJ.subSurface;
        return !!ZJ.isTranslucencyEnabled && (!JJ.unlit && !ZJ.useAlbedoToTintTranslucency && ZJ.useGltfStyleTextures && 1 === ZJ.volumeIndexOfRefraction && 0 === ZJ.minimumThickness && 0 === ZJ.maximumThickness)
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((eJ => {
          if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            const eJ = cJ.subSurface,
              sJ = Os(JJ, cJ),
              nJ = 0 == eJ.translucencyIntensity ? void 0 : eJ.translucencyIntensity,
              WJ = this._exporter._materialExporter.getTextureInfo(sJ) ?? void 0,
              PJ = !eJ.translucencyColor || eJ.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : eJ.translucencyColor.gsJ(),
              xJ = this._exporter._materialExporter.getTextureInfo(eJ.translucencyColorTexture) ?? void 0,
              FJ = {
                diffuseTransmissionFactor: nJ,
                diffuseTransmissionTexture: WJ,
                diffuseTransmissionColorFactor: PJ,
                diffuseTransmissionColorTexture: xJ
              };
            (WJ || xJ) && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[us] = FJ
          }
          eJ(ZJ)
        }))
      }
    }
    let ls = !1;

    function Ns() {
      ls || (ls = !0, ke.RegisterExtension(us, (JJ => new Ks(JJ))))
    }
    Ns();
    const ys = "KHR_materials_dispersion";
    class Ds {
      constructor() {
        this.name = ys, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(JJ) {
        if (JJ.unlit) return !1;
        const ZJ = JJ.subSurface;
        return !(!ZJ.isRefractionEnabled && !ZJ.isDispersionEnabled)
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            const JJ = {
              dispersion: cJ.subSurface.dispersion
            };
            ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[ys] = JJ
          }
          JJ(ZJ)
        }))
      }
    }
    let Bs = !1;

    function rs() {
      Bs || (Bs = !0, ke.RegisterExtension(ys, (() => new Ds)))
    }
    rs();
    const ms = "KHR_materials_emissive_strength";
    class fs {
      constructor() {
        this.name = ms, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(JJ, ZJ, cJ) {
        return await new Promise((JJ => {
          if (!(cJ instanceof Ys)) return JJ(ZJ);
          const eJ = cJ.emissiveColor.scale(cJ.emissiveIntensity),
            sJ = Math.max(...eJ.gsJ());
          if (sJ > 1) {
            ZJ.emissiveFactor = eJ.scale(1 / sJ).gsJ(), this._wasUsed = !0;
            const JJ = {
              emissiveStrength: sJ
            };
            ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[ms] = JJ
          } else ZJ.emissiveFactor = eJ.gsJ();
          return JJ(ZJ)
        }))
      }
    }
    let Xs = !1;

    function Us() {
      Xs || (Xs = !0, ke.RegisterExtension(ms, (() => new fs)))
    }
    Us();
    const Ts = "KHR_materials_ior";
    class os {
      constructor() {
        this.name = Ts, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(JJ) {
        return !JJ.unlit && (JJ instanceof TZ ? 1.5 != JJ.specularIor : JJ instanceof Ys && (void 0 != JJ.indexOfRefraction && 1.5 != JJ.indexOfRefraction))
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            const JJ = {
              ior: cJ.indexOfRefraction
            };
            ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[Ts] = JJ
          } else if (cJ instanceof TZ && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            const JJ = {
              ior: cJ.specularIor
            };
            ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[Ts] = JJ
          }
          JJ(ZJ)
        }))
      }
    }
    let Jn = !1;

    function Zn() {
      Jn || (Jn = !0, ke.RegisterExtension(Ts, (() => new os)))
    }
    Zn();
    const cn = "KHR_materials_iridescence";
    class en {
      constructor(JJ) {
        this.name = cn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof LZ) {
          if (cJ.iridescence.isEnabled) return cJ.iridescence.texture && eJ.push(cJ.iridescence.texture), cJ.iridescence.thicknessTexture && cJ.iridescence.thicknessTexture !== cJ.iridescence.texture && eJ.push(cJ.iridescence.thicknessTexture), eJ
        } else if (cJ instanceof TZ && cJ.thinFilmWeight > 0) return cJ.thinFilmWeightTexture && eJ.push(cJ.thinFilmWeightTexture), cJ.thinFilmThicknessTexture && cJ.thinFilmThicknessTexture !== cJ.thinFilmWeightTexture && eJ.push(cJ.thinFilmThicknessTexture), eJ;
        return []
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof LZ) {
            if (!cJ.iridescence.isEnabled) return void JJ(ZJ);
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const eJ = this._exporter._materialExporter.getTextureInfo(cJ.iridescence.texture),
              sJ = this._exporter._materialExporter.getTextureInfo(cJ.iridescence.thicknessTexture),
              nJ = {
                iridescenceFactor: cJ.iridescence.intensity,
                iridescenceIor: cJ.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: cJ.iridescence.minimumThickness,
                iridescenceThicknessMaximum: cJ.iridescence.maximumThickness,
                iridescenceTexture: eJ ?? void 0,
                iridescenceThicknessTexture: sJ ?? void 0
              };
            null === nJ.iridescenceTexture && null === nJ.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[cn] = nJ
          } else if (cJ instanceof TZ) {
            if (cJ.thinFilmWeight <= 0) return void JJ(ZJ);
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const eJ = this._exporter._materialExporter.getTextureInfo(cJ.thinFilmWeightTexture),
              sJ = this._exporter._materialExporter.getTextureInfo(cJ.thinFilmThicknessTexture),
              nJ = {
                iridescenceFactor: cJ.thinFilmWeight,
                iridescenceIor: cJ.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * cJ.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * cJ.thinFilmThickness,
                iridescenceTexture: eJ ?? void 0,
                iridescenceThicknessTexture: sJ ?? void 0
              };
            null === nJ.iridescenceTexture && null === nJ.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[cn] = nJ
          }
          JJ(ZJ)
        }))
      }
    }
    let sn = !1;

    function nn() {
      sn || (sn = !0, ke.RegisterExtension(cn, (JJ => new en(JJ))))
    }
    nn();
    const Wn = "KHR_materials_sheen";
    class Pn {
      constructor(JJ) {
        this.name = Wn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        return cJ instanceof Ys && cJ.sheen.isEnabled && cJ.sheen.texture ? [cJ.sheen.texture] : []
      }
      async postExportMaterialAsync(JJ, ZJ, cJ) {
        return await new Promise((JJ => {
          if (cJ instanceof Ys) {
            if (!cJ.sheen.isEnabled) return void JJ(ZJ);
            this._wasUsed = !0, null == ZJ.extensions && (ZJ.extensions = {});
            const eJ = {
              sheenColorFactor: cJ.sheen.color.gsJ(),
              sheenRoughnessFactor: cJ.sheen.roughness ?? 0
            };
            null === eJ.sheenColorTexture && null === eJ.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(cJ), cJ.sheen.texture && (eJ.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(cJ.sheen.texture) ?? void 0), cJ.sheen.textureRoughness && !cJ.sheen.useRoughnessFromMainTexture ? eJ.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(cJ.sheen.textureRoughness) ?? void 0 : cJ.sheen.texture && cJ.sheen.useRoughnessFromMainTexture && (eJ.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(cJ.sheen.texture) ?? void 0), ZJ.extensions[Wn] = eJ
          }
          JJ(ZJ)
        }))
      }
    }
    let xn = !1;

    function Fn() {
      xn || (xn = !0, ke.RegisterExtension(Wn, (JJ => new Pn(JJ))))
    }
    Fn();
    const hn = "KHR_materials_fuzz";

    function Sn(JJ, ZJ) {
      const cJ = new zJ.f(ZJ.name, ZJ.rM());
      return cJ._texture = JJ, cJ.coordinatesIndex = ZJ.coordinatesIndex, ZJ instanceof zJ.f && (cJ.uOffset = ZJ.uOffset, cJ.vOffset = ZJ.vOffset, cJ.uScale = ZJ.uScale, cJ.vScale = ZJ.vScale, cJ.wAng = ZJ.wAng), cJ.wrapU = ZJ.wrapU, cJ.wrapV = ZJ.wrapV, cJ
    }
    class Rn {
      constructor(JJ) {
        this.name = hn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = JJ
      }
      dispose() {
        for (const JJ of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[JJ].dispose()
        }
        this._mergedTexturesMap = {};
        for (const JJ of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[JJ].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        if (cJ instanceof TZ) {
          const JJ = [];
          if (cJ.fuzzWeight > 0) {
            cJ.fuzzWeightTexture && JJ.push(cJ.fuzzWeightTexture);
            let ZJ = !1;
            if (cJ.fuzzRoughnessTexture && (cJ._useFuzzRoughnessFromTextureAlpha ? JJ.push(cJ.fuzzRoughnessTexture) : ZJ = !0), cJ.fuzzColorTexture && !ZJ && JJ.push(cJ.fuzzColorTexture), ZJ) {
              const ZJ = function(JJ) {
                const ZJ = JJ.fuzzColorTexture,
                  cJ = ZJ && ZJ.getInternalTexture() ? ZJ.getInternalTexture().uniqueId : "NoFuzzColor",
                  eJ = JJ.fuzzRoughnessTexture;
                return `FuzzColor_${cJ}_FuzzRoughness_${eJ&&eJ.getInternalTexture()?eJ.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(cJ);
              if (!this._cachedInternalTexturesMap[ZJ]) {
                const JJ = await async function(JJ) {
                  const ZJ = JJ.rM(),
                    cJ = JJ.fuzzColorTexture,
                    eJ = JJ.fuzzRoughnessTexture;
                  return cJ || eJ ? (await Wc("FuzzTexture", Fc(cJ ? Pc(cJ, 0) : xc(1), cJ ? Pc(cJ, 1) : xc(1), cJ ? Pc(cJ, 2) : xc(1), eJ ? Pc(eJ, JJ._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : xc(1)), ZJ)).getInternalTexture() : null
                }(cJ);
                JJ && (this._cachedInternalTexturesMap[ZJ] = JJ)
              }
              this._cachedInternalTexturesMap[ZJ] && (cJ.fuzzColorTexture && (this._mergedTexturesMap[cJ.fuzzColorTexture.uniqueId] = Sn(this._cachedInternalTexturesMap[ZJ], cJ.fuzzColorTexture), JJ.push(this._mergedTexturesMap[cJ.fuzzColorTexture.uniqueId])), cJ.fuzzRoughnessTexture && (this._mergedTexturesMap[cJ.fuzzRoughnessTexture.uniqueId] = Sn(this._cachedInternalTexturesMap[ZJ], cJ.fuzzRoughnessTexture), JJ.push(this._mergedTexturesMap[cJ.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return JJ
        }
        return []
      }
      async postExportMaterialAsync(JJ, ZJ, cJ) {
        return await new Promise((JJ => {
          if (cJ instanceof TZ) {
            if (0 == cJ.fuzzWeight) return void JJ(ZJ);
            this._wasUsed = !0, null == ZJ.extensions && (ZJ.extensions = {});
            const eJ = {
              fuzzFactor: cJ.fuzzWeight,
              fuzzColorFactor: cJ.fuzzColor.gsJ(),
              fuzzRoughnessFactor: cJ.fuzzRoughness
            };
            let sJ, nJ;
            cJ.fuzzWeightTexture && (eJ.fuzzTexture = this._exporter._materialExporter.getTextureInfo(cJ.fuzzWeightTexture) ?? void 0), cJ.fuzzColorTexture && (sJ = this._mergedTexturesMap[cJ.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[cJ.fuzzColorTexture.uniqueId] : cJ.fuzzColorTexture, eJ.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(sJ) ?? void 0), cJ.fuzzRoughnessTexture && (nJ = this._mergedTexturesMap[cJ.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[cJ.fuzzRoughnessTexture.uniqueId] : cJ.fuzzRoughnessTexture, eJ.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(nJ) ?? void 0), null === eJ.fuzzColorTexture && null === eJ.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[hn] = eJ
          }
          JJ(ZJ)
        }))
      }
    }
    let Cn = !1;

    function tn() {
      Cn || (Cn = !0, ke.RegisterExtension(hn, (JJ => new Rn(JJ))))
    }
    tn();
    const gn = "KHR_materials_specular";
    class pn {
      constructor(JJ) {
        this.name = gn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        return cJ instanceof Ys && this._isExtensionEnabled(cJ) ? (cJ.metallicReflectanceTexture && eJ.push(cJ.metallicReflectanceTexture), cJ.reflectanceTexture && eJ.push(cJ.reflectanceTexture), eJ) : eJ
      }
      _isExtensionEnabled(JJ) {
        return !JJ.unlit && (void 0 != JJ.metallicF0Factor && 1 != JJ.metallicF0Factor || void 0 != JJ.metallicReflectanceColor && !JJ.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(JJ))
      }
      _hasTexturesExtension(JJ) {
        return null != JJ.metallicReflectanceTexture || null != JJ.reflectanceTexture
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          var eJ;
          if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
            const JJ = this._exporter._materialExporter.getTextureInfo(cJ.metallicReflectanceTexture) ?? void 0,
              eJ = this._exporter._materialExporter.getTextureInfo(cJ.reflectanceTexture) ?? void 0,
              sJ = {
                specularFactor: 1 == cJ.metallicF0Factor ? void 0 : cJ.metallicF0Factor,
                specularTexture: JJ,
                specularColorFactor: cJ.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : cJ.metallicReflectanceColor.gsJ(),
                specularColorTexture: eJ
              };
            this._hasTexturesExtension(cJ) && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[gn] = sJ
          } else if (cJ instanceof TZ) {
            ZJ.extensions = ZJ.extensions || {};
            const sJ = this._exporter._materialExporter.getTextureInfo(cJ.specularWeightTexture) ?? void 0,
              nJ = this._exporter._materialExporter.getTextureInfo(cJ.specularColorTexture) ?? void 0,
              WJ = 1 == cJ.specularWeight ? void 0 : cJ.specularWeight,
              PJ = cJ.specularColor.equalsFloats(1, 1, 1) ? void 0 : cJ.specularColor.gsJ();
            if (!nJ && !sJ && void 0 === WJ && void 0 === PJ) return JJ(ZJ);
            this._wasUsed = !0;
            const xJ = {
                specularEdgeColorEnabled: !0
              },
              FJ = {
                specularFactor: WJ,
                specularTexture: sJ,
                specularColorFactor: PJ,
                specularColorTexture: nJ,
                extensions: {}
              };
            FJ.extensions.EXT_materials_specular_edge_color = xJ, (eJ = this._exporter._glTF).extensionsUsed || (eJ.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (sJ || nJ) && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[gn] = FJ
          }
          JJ(ZJ)
        }))
      }
    }
    let qn = !1;

    function jn() {
      qn || (qn = !0, ke.RegisterExtension(gn, (JJ => new pn(JJ))))
    }
    jn();
    const In = "KHR_materials_transmission";
    class wn {
      constructor(JJ) {
        this.name = In, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof Ys) {
          if (this._isExtensionEnabled(cJ)) return cJ.subSurface.refractionIntensityTexture && cJ.subSurface.useGltfStyleTextures && eJ.push(cJ.subSurface.refractionIntensityTexture), eJ
        } else cJ instanceof TZ && (cJ.transmissionWeight > 0 && cJ.transmissionWeightTexture && (eJ.push(cJ.transmissionWeightTexture), cJ.transmissionColorTexture && eJ.push(cJ.transmissionColorTexture)), cJ.subsurfaceWeight > 0 && cJ.subsurfaceWeightTexture && eJ.push(cJ.subsurfaceWeightTexture));
        return eJ
      }
      _isExtensionEnabled(JJ) {
        if (JJ instanceof TZ && !JJ.unlit) return JJ.transmissionWeight > 0 || JJ.subsurfaceWeight > 0;
        if (JJ instanceof Ys && !JJ.unlit) {
          const ZJ = JJ.subSurface;
          return ZJ.isRefractionEnabled && void 0 != ZJ.refractionIntensity && 0 != ZJ.refractionIntensity || null != ZJ.refractionIntensityTexture && ZJ.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(JJ, ZJ, cJ) {
        if (!this._isExtensionEnabled(cJ)) return ZJ;
        if (cJ instanceof Ys) {
          this._wasUsed = !0;
          const eJ = cJ.subSurface,
            sJ = {
              transmissionFactor: 0 === eJ.refractionIntensity ? void 0 : eJ.refractionIntensity
            };
          if (eJ.refractionIntensityTexture)
            if (eJ.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(cJ);
              const JJ = this._exporter._materialExporter.getTextureInfo(eJ.refractionIntensityTexture);
              JJ && (sJ.transmissionTexture = JJ)
            } else aJ.b.Warn(`${JJ}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[In] = sJ
        } else if (cJ instanceof TZ) {
          this._wasUsed = !0;
          const JJ = {
            transmissionFactor: (1 - cJ.transmissionWeight) * cJ.subsurfaceWeight + cJ.transmissionWeight
          };
          if (cJ.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(cJ);
            const ZJ = this._exporter._materialExporter.getTextureInfo(cJ.transmissionWeightTexture);
            ZJ && (JJ.transmissionTexture = ZJ)
          } else if (cJ.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(cJ);
            const ZJ = this._exporter._materialExporter.getTextureInfo(cJ.subsurfaceWeightTexture);
            ZJ && (JJ.transmissionTexture = ZJ)
          }
          if (0 == cJ.transmissionDepth && (!cJ.transmissionColor.equals(BJ.b.White()) || cJ.transmissionColorTexture) && ZJ.pbrMetallicRoughness && (ZJ.pbrMetallicRoughness.baseColorFactor || (ZJ.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), ZJ.pbrMetallicRoughness.baseColorFactor[0] *= cJ.transmissionColor.r, ZJ.pbrMetallicRoughness.baseColorFactor[1] *= cJ.transmissionColor.g, ZJ.pbrMetallicRoughness.baseColorFactor[2] *= cJ.transmissionColor.b, cJ.transmissionColorTexture && !ZJ.pbrMetallicRoughness.baseColorTexture)) {
            const JJ = this._exporter._materialExporter.getTextureInfo(cJ.transmissionColorTexture);
            JJ && (ZJ.pbrMetallicRoughness.baseColorTexture = JJ, this._exporter._materialNeedsUVsSet.add(cJ))
          }
          ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[In] = JJ
        }
        return ZJ
      }
    }
    let Ln = !1;

    function An() {
      Ln || (Ln = !0, ke.RegisterExtension(In, (JJ => new wn(JJ))))
    }
    An();
    var bn = cJ(42227);
    const En = "KHR_materials_unlit";
    class Hn {
      constructor() {
        this.name = En, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          let eJ = !1;
          cJ instanceof Ys ? eJ = cJ.unlit : cJ instanceof bn.e && (eJ = cJ.disableLighting), eJ && (this._wasUsed = !0, null == ZJ.extensions && (ZJ.extensions = {}), ZJ.extensions[En] = {}), JJ(ZJ)
        }))
      }
    }
    let an = !1;

    function vn() {
      an || (an = !0, ke.RegisterExtension(En, (() => new Hn)))
    }
    vn();
    const zn = "KHR_materials_volume";
    class Qn {
      constructor(JJ) {
        this.name = zn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof Ys) {
          if (this._isExtensionEnabled(cJ)) return cJ.subSurface.thicknessTexture && eJ.push(cJ.subSurface.thicknessTexture), eJ
        } else cJ instanceof TZ && (cJ.transmissionWeight > 0 || cJ.subsurfaceWeight > 0) && cJ.geometryThicknessTexture && eJ.push(cJ.geometryThicknessTexture);
        return eJ
      }
      _isExtensionEnabled(JJ) {
        if (JJ.unlit) return !1;
        const ZJ = JJ.subSurface;
        return !(!ZJ.isRefractionEnabled && !ZJ.isTranslucencyEnabled) && (void 0 != ZJ.maximumThickness && 0 != ZJ.maximumThickness || void 0 != ZJ.tintColorAtDistance && ZJ.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != ZJ.tintColor && ZJ.tintColor != BJ.b.White() || this._hasTexturesExtension(JJ))
      }
      _hasTexturesExtension(JJ) {
        return null != JJ.subSurface.thicknessTexture
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof Ys && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            const JJ = cJ.subSurface,
              eJ = {
                thicknessFactor: 0 == JJ.maximumThickness ? void 0 : JJ.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(JJ.thicknessTexture) ?? void 0,
                attenuationDistance: JJ.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : JJ.tintColorAtDistance,
                attenuationColor: JJ.tintColor.equalsFloats(1, 1, 1) ? void 0 : JJ.tintColor.gsJ()
              };
            this._hasTexturesExtension(cJ) && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[zn] = eJ
          } else if (cJ instanceof TZ) {
            const JJ = cJ.transmissionWeight > 0 && !cJ.geometryThinWalled,
              eJ = cJ.subsurfaceWeight > 0 && !cJ.geometryThinWalled;
            if (JJ || eJ) {
              this._wasUsed = !0;
              const sJ = cJ.geometryThickness,
                nJ = this._exporter._materialExporter.getTextureInfo(cJ.geometryThicknessTexture) ?? void 0;
              let WJ;
              nJ && this._exporter._materialNeedsUVsSet.add(cJ);
              const PJ = BJ.b.White().gsJ();
              if (JJ && cJ.transmissionDepth > 0) {
                const JJ = 1 / cJ.transmissionDepth;
                let ZJ = new uJ.o(-Math.log(cJ.transmissionColor.r) * JJ, -Math.log(cJ.transmissionColor.g) * JJ, -Math.log(cJ.transmissionColor.b) * JJ);
                const eJ = new uJ.o(cJ.transmissionScatter.r * JJ, cJ.transmissionScatter.g * JJ, cJ.transmissionScatter.b * JJ),
                  sJ = ZJ.subtract(eJ),
                  nJ = Math.min(sJ.x, sJ.y, sJ.z);
                nJ < 0 && (sJ.x = sJ.x - nJ, sJ.y = sJ.y - nJ, sJ.z = sJ.z - nJ), ZJ = sJ.add(eJ);
                WJ = 1 / Math.max(ZJ.x, ZJ.y, ZJ.z), PJ[0] = Math.exp(-ZJ.x * WJ), PJ[1] = Math.exp(-ZJ.y * WJ), PJ[2] = Math.exp(-ZJ.z * WJ)
              } else WJ = Number.MAX_VALUE, PJ[0] = 1, PJ[1] = 1, PJ[2] = 1;
              let xJ = 1;
              const FJ = BJ.b.White().gsJ();
              if (eJ) {
                const JJ = cJ.subsurfaceRadius,
                  ZJ = cJ.subsurfaceRadiusScale,
                  eJ = new uJ.o(ZJ.r, ZJ.g, ZJ.b).multiplyByFloats(JJ, JJ, JJ),
                  sJ = new uJ.o(1 / Math.max(eJ.x, 1e-6), 1 / Math.max(eJ.y, 1e-6), 1 / Math.max(eJ.z, 1e-6));
                xJ = 1 / Math.max(sJ.x, sJ.y, sJ.z), FJ[0] = Math.exp(-sJ.x * xJ), FJ[1] = Math.exp(-sJ.y * xJ), FJ[2] = Math.exp(-sJ.z * xJ)
              }
              const iJ = (1 - cJ.transmissionWeight) * cJ.subsurfaceWeight,
                hJ = iJ + cJ.transmissionWeight,
                SJ = 1 / Math.max(hJ, 1e-6),
                RJ = cJ.transmissionWeight * SJ,
                CJ = iJ * SJ,
                tJ = PJ.map(((JJ, ZJ) => JJ * RJ + FJ[ZJ] * CJ)),
                gJ = {
                  thicknessFactor: sJ,
                  thicknessTexture: nJ,
                  attenuationDistance: WJ * RJ + xJ * CJ,
                  attenuationColor: tJ
                };
              ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[zn] = gJ
            }
          }
          JJ(ZJ)
        }))
      }
    }
    let Vn = !1;

    function Gn() {
      Vn || (Vn = !0, ke.RegisterExtension(zn, (JJ => new Qn(JJ))))
    }
    Gn();
    const kn = "KHR_materials_volume_scatter";
    class dn {
      constructor(JJ) {
        this.name = kn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        return cJ instanceof TZ && (cJ.transmissionWeight > 0 && cJ.transmissionScatterTexture && eJ.push(cJ.transmissionScatterTexture), cJ.subsurfaceWeight > 0 && cJ.subsurfaceColorTexture && eJ.push(cJ.subsurfaceColorTexture)), eJ
      }
      _isExtensionEnabled(JJ) {
        if (JJ.unlit) return !1;
        const ZJ = JJ.transmissionWeight > 0 && !JJ.geometryThinWalled && JJ.transmissionDepth > 0 && !JJ.transmissionScatter.equals(BJ.b.Black()),
          cJ = JJ.subsurfaceWeight > 0 && !JJ.geometryThinWalled;
        return !(!ZJ && !cJ)
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          if (cJ instanceof TZ && this._isExtensionEnabled(cJ)) {
            this._wasUsed = !0;
            let JJ = uJ.o.Zero(),
              eJ = 0;
            if (cJ.transmissionWeight > 0) {
              JJ = function(JJ) {
                const ZJ = new uJ.o(Math.sqrt(1 - JJ.x), Math.sqrt(1 - JJ.y), Math.sqrt(1 - JJ.z)),
                  cJ = new uJ.o(1, 1, 1),
                  eJ = cJ.subtract(ZJ),
                  sJ = cJ.subtract(new uJ.o(.139, .139, .139).multiplyInPlace(ZJ)),
                  nJ = cJ.add(new uJ.o(1.17, 1.17, 1.17).multiplyInPlace(ZJ));
                return eJ.multiplyInPlace(sJ).divideInPlace(nJ)
              }(new uJ.o(cJ.transmissionScatter.r, cJ.transmissionScatter.g, cJ.transmissionScatter.b)), eJ = cJ.transmissionScatterAnisotropy
            }
            const sJ = uJ.o.Zero();
            let nJ = 0;
            cJ.subsurfaceWeight > 0 && (sJ.set(cJ.subsurfaceColor.r, cJ.subsurfaceColor.g, cJ.subsurfaceColor.b), nJ = cJ.subsurfaceScatterAnisotropy);
            const WJ = (1 - cJ.transmissionWeight) * cJ.subsurfaceWeight,
              PJ = WJ + cJ.transmissionWeight,
              xJ = 1 / Math.max(PJ, 1e-6),
              FJ = cJ.transmissionWeight * xJ,
              iJ = WJ * xJ,
              hJ = {
                multiscatterColorFactor: JJ.multiplyByFloats(FJ, FJ, FJ).addInPlace(sJ.multiplyByFloats(iJ, iJ, iJ)).gsJ(),
                scatterAnisotropy: eJ * FJ + nJ * iJ
              };
            if (cJ.subsurfaceWeight > 0 && cJ.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(cJ);
              const JJ = this._exporter._materialExporter.getTextureInfo(cJ.subsurfaceColorTexture);
              JJ && (hJ.multiscatterColorTexture = JJ)
            } else if (cJ.transmissionWeight > 0 && cJ.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(cJ);
              const JJ = this._exporter._materialExporter.getTextureInfo(cJ.transmissionScatterTexture);
              JJ && (hJ.multiscatterColorTexture = JJ)
            }
            ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[kn] = hJ
          }
          JJ(ZJ)
        }))
      }
    }
    let Mn = !1;

    function Yn() {
      Mn || (Mn = !0, ke.RegisterExtension(kn, (JJ => new dn(JJ)), 101))
    }
    Yn();
    const un = "KHR_materials_diffuse_roughness";
    class On {
      constructor(JJ) {
        this.name = un, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(JJ, ZJ, cJ) {
        const eJ = [];
        if (cJ instanceof LZ) {
          if (cJ._baseDiffuseRoughness) return cJ._baseDiffuseRoughnessTexture && eJ.push(cJ._baseDiffuseRoughnessTexture), eJ
        } else if (cJ instanceof TZ && cJ.baseDiffuseRoughness) return cJ.baseDiffuseRoughnessTexture && eJ.push(cJ.baseDiffuseRoughnessTexture), eJ;
        return []
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          let eJ = null,
            sJ = null;
          if (cJ instanceof LZ ? (eJ = cJ._baseDiffuseRoughness, sJ = cJ._baseDiffuseRoughnessTexture) : cJ instanceof TZ && (eJ = cJ.baseDiffuseRoughness, sJ = cJ.baseDiffuseRoughnessTexture), !eJ) return void JJ(ZJ);
          this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {};
          const nJ = {
            diffuseRoughnessFactor: eJ,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(sJ) ?? void 0
          };
          null !== nJ.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(cJ), ZJ.extensions[un] = nJ, JJ(ZJ)
        }))
      }
    }
    let Kn = !1;

    function Nn() {
      Kn || (Kn = !0, ke.RegisterExtension(un, (JJ => new On(JJ))))
    }
    Nn();
    const yn = "KHR_materials_openpbr";
    class Dn {
      constructor() {
        this.name = yn, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(JJ, ZJ, cJ) {
        return new Promise((JJ => {
          cJ instanceof TZ && (this._wasUsed = !0, ZJ.extensions = ZJ.extensions || {}, ZJ.extensions[yn] = {}), JJ(ZJ)
        }))
      }
    }
    let Bn = !1;

    function rn() {
      Bn || (Bn = !0, ke.RegisterExtension(yn, (() => new Dn)))
    }
    rn();
    const mn = "KHR_texture_transform";
    class fn {
      constructor() {
        this.name = mn, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(JJ, ZJ, cJ) {
        if (cJ.rM() || bZ.h.Warn(`${JJ}: "scene" is not defined for Babylon texture ${cJ.name}!`), (0 !== cJ.uAng || 0 !== cJ.vAng) && (bZ.h.Warn(`${JJ}: Texture ${cJ.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== cJ.uRotationCenter || 0 !== cJ.vRotationCenter)) return;
        const eJ = {};
        let sJ = !1;
        if (0 === cJ.uOffset && 0 === cJ.vOffset || (eJ.offset = [cJ.uOffset, cJ.vOffset], sJ = !0), 1 === cJ.uScale && 1 === cJ.vScale || (eJ.scale = [cJ.uScale, cJ.vScale], sJ = !0), 0 !== cJ.wAng) {
          if (0 !== cJ.uRotationCenter || 0 !== cJ.vRotationCenter) {
            if (cJ.homogeneousRotationInUVTransform && cJ.uScale !== cJ.vScale) return void bZ.h.Warn(`${JJ}: Texture ${cJ.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${mn}.`);
            bZ.h.Warn(`${JJ}: Texture ${cJ.name} with non-origin rotation center will be exported using an adjusted offset with ${mn}.`), eJ.offset = function(JJ) {
              const {
                uOffset: ZJ,
                vOffset: cJ,
                uRotationCenter: eJ,
                vRotationCenter: sJ,
                uScale: nJ,
                vScale: WJ,
                wAng: PJ
              } = JJ, xJ = Math.cos(PJ), FJ = Math.sin(PJ), iJ = eJ * nJ, hJ = sJ * WJ;
              return [ZJ + (iJ * (1 - xJ) + hJ * FJ), cJ + (hJ * (1 - xJ) - iJ * FJ)]
            }(cJ)
          }
          eJ.rotation = -cJ.wAng, sJ = !0
        }
        0 !== cJ.coordinatesIndex && (eJ.texCoord = cJ.coordinatesIndex, sJ = !0), sJ && (this._wasUsed = !0, ZJ.extensions || (ZJ.extensions = {}), ZJ.extensions[mn] = eJ)
      }
    }
    let Xn = !1;

    function Un() {
      Xn || (Xn = !0, ke.RegisterExtension(mn, (() => new fn)))
    }
    Un();
    var Tn = cJ(41988);
    const JW = "KHR_texture_basisu";
    class ZW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(JJ) {
        this.name = JW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      postExportTexture(JJ, ZJ) {
        const cJ = this._exporter._textures[ZJ.index],
          eJ = cJ.source;
        if (void 0 === eJ) return;
        const sJ = this._exporter._images[eJ];
        "image/ktx2" === (sJ.mimeType || (0, Tn.g)(sJ.uri)) && (cJ.source = void 0, cJ.extensions || (cJ.extensions = {}), cJ.extensions[JW] = {
          source: eJ
        }, this._wasUsed = !0)
      }
    }
    let cW = !1;

    function eW() {
      cW || (cW = !0, ke.RegisterExtension(JW, (JJ => new ZW(JJ))))
    }
    eW();
    const sW = "EXT_texture_webp";
    class nW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(JJ) {
        this.name = sW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      postExportTexture(JJ, ZJ) {
        const cJ = this._exporter._textures[ZJ.index],
          eJ = cJ.source;
        if (void 0 === eJ) return;
        const sJ = this._exporter._images[eJ];
        "image/webp" === (sJ.mimeType || (0, Tn.g)(sJ.uri)) && (cJ.source = void 0, cJ.extensions || (cJ.extensions = {}), cJ.extensions[sW] = {
          source: eJ
        }, this._wasUsed = !0)
      }
    }
    let WW = !1;

    function PW() {
      WW || (WW = !0, ke.RegisterExtension(sW, (JJ => new nW(JJ))))
    }
    PW();
    const xW = "EXT_texture_avif";
    class FW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(JJ) {
        this.name = xW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = JJ
      }
      dispose() {}
      postExportTexture(JJ, ZJ) {
        const cJ = this._exporter._textures[ZJ.index],
          eJ = cJ.source;
        if (void 0 === eJ) return;
        const sJ = this._exporter._images[eJ];
        "image/avif" === (sJ.mimeType || (0, Tn.g)(sJ.uri)) && (cJ.source = void 0, cJ.extensions || (cJ.extensions = {}), cJ.extensions[xW] = {
          source: eJ
        }, this._wasUsed = !0)
      }
    }
    let iW = !1;

    function hW() {
      iW || (iW = !0, ke.RegisterExtension(xW, (JJ => new FW(JJ))))
    }
    hW();
    class SW {
      static CreateSTL(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          xJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const FJ = function(JJ, ZJ, cJ) {
            const sJ = [3 * JJ[cJ], 3 * JJ[cJ + 1], 3 * JJ[cJ + 2]],
              nJ = [new eJ.Jt(ZJ[sJ[0]], ZJ[sJ[0] + 2], ZJ[sJ[0] + 1]), new eJ.Jt(ZJ[sJ[1]], ZJ[sJ[1] + 2], ZJ[sJ[1] + 1]), new eJ.Jt(ZJ[sJ[2]], ZJ[sJ[2] + 2], ZJ[sJ[2] + 1])],
              WJ = nJ[0].subtract(nJ[1]),
              PJ = nJ[2].subtract(nJ[1]);
            return {
              v: nJ,
              n: eJ.Jt.Cross(PJ, WJ).normalize()
            }
          },
          hJ = function(JJ, ZJ, cJ, eJ) {
            return ZJ = SJ(JJ, ZJ, cJ.x, eJ), ZJ = SJ(JJ, ZJ, cJ.y, eJ), SJ(JJ, ZJ, cJ.z, eJ)
          },
          SJ = function(JJ, ZJ, cJ, eJ) {
            return JJ.setFloat32(ZJ, cJ, eJ), ZJ + 4
          },
          CJ = function(JJ) {
            if (PJ) {
              let ZJ = JJ;
              JJ instanceof RJ.d && (ZJ = JJ.xnJ);
              const cJ = ZJ.getVerticesData(iJ.c.PositionKind, !0, !0);
              if (!cJ) return [];
              const sJ = eJ.Jt.Zero();
              let nJ;
              for (nJ = 0; nJ < cJ.length; nJ += 3) eJ.Jt.TransformCoordinatesFromFloatsToRef(cJ[nJ], cJ[nJ + 1], cJ[nJ + 2], JJ.computeWorldMatrix(!0), sJ).toArray(cJ, nJ);
              return cJ
            }
            return JJ.getVerticesData(iJ.c.PositionKind) || []
          };
        PJ && (WJ = !0);
        let tJ = "",
          gJ = 0,
          pJ = 0;
        if (sJ) {
          for (let cJ = 0; cJ < JJ.length; cJ++) {
            const ZJ = JJ[cJ].cnJ();
            gJ += ZJ ? ZJ.length / 3 : 0
          }
          const ZJ = new ArrayBuffer(84 + 50 * gJ);
          tJ = new DataView(ZJ), pJ += 80, tJ.setUint32(pJ, gJ, nJ), pJ += 4
        } else xJ || (tJ = "solid stlmesh\r\n");
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          const ZJ = JJ[eJ];
          !sJ && xJ && (tJ += "solid " + ZJ.name + "\r\n"), !WJ && ZJ instanceof Fe.e && ZJ.bakeCurrentTransformIntoVertices();
          const cJ = CJ(ZJ),
            PJ = ZJ.cnJ() || [];
          for (let JJ = 0; JJ < PJ.length; JJ += 3) {
            const ZJ = FJ(PJ, cJ, JJ);
            sJ ? (pJ = hJ(tJ, pJ, ZJ.n, nJ), pJ = hJ(tJ, pJ, ZJ.v[0], nJ), pJ = hJ(tJ, pJ, ZJ.v[1], nJ), pJ = hJ(tJ, pJ, ZJ.v[2], nJ), pJ += 2) : (tJ += "\tfacet normal " + ZJ.n.x + " " + ZJ.n.y + " " + ZJ.n.z + "\r\n", tJ += "\t\touter loop\r\n", tJ += "\t\t\tvertex " + ZJ.v[0].x + " " + ZJ.v[0].y + " " + ZJ.v[0].z + "\r\n", tJ += "\t\t\tvertex " + ZJ.v[1].x + " " + ZJ.v[1].y + " " + ZJ.v[1].z + "\r\n", tJ += "\t\t\tvertex " + ZJ.v[2].x + " " + ZJ.v[2].y + " " + ZJ.v[2].z + "\r\n", tJ += "\t\tendloop\r\n", tJ += "\tendfacet\r\n")
          }!sJ && xJ && (tJ += "endsolid " + name + "\r\n")
        }
        if (sJ || xJ || (tJ += "endsolid stlmesh"), ZJ) {
          const JJ = document.createElement("a"),
            ZJ = new Blob([tJ], {
              type: "application/octet-stream"
            });
          JJ.href = window.URL.createObjectURL(ZJ), JJ.download = cJ + ".stl", JJ.click()
        }
        return tJ
      }
    }

    function RW(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sJ = [];
      for (let nJ = 0; nJ < JJ.length / cJ; nJ++) {
        const WJ = JJ[nJ * cJ] * (eJ ? -1 : 1),
          PJ = JJ[nJ * cJ + 1],
          xJ = JJ[nJ * cJ + 2];
        sJ.push(`(${WJ.toPrecision(ZJ.precision)}, ${PJ.toPrecision(ZJ.precision)}, ${xJ.toPrecision(ZJ.precision)})`)
      }
      return sJ.join(", ")
    }

    function CW(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 0; eJ < JJ.length / 2; eJ++) {
        const sJ = JJ[2 * eJ],
          nJ = JJ[2 * eJ + 1];
        cJ.push(`(${sJ.toPrecision(ZJ.precision)}, ${(1-nJ).toPrecision(ZJ.precision)})`)
      }
      return cJ.join(", ")
    }

    function tW(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.getVerticesData(iJ.c.PositionKind),
        nJ = JJ.getVerticesData(iJ.c.NormalKind);
      if (sJ && nJ) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${cJ}"\n\t\tint[] faceVertexCounts = [${function(JJ){const ZJ=JJ.cnJ()?.length?JJ.getTotalIndices():JJ.getTotalVertices();return Array(ZJ/3).fill(3).join(", ")}(JJ)}]\n\t\tint[] faceVertexIndices = [${function(JJ){const ZJ=JJ.cnJ(),cJ=ZJ?.length??JJ.getTotalVertices(),eJ=[];if(null!==ZJ)for(let sJ=0;sJ<cJ;sJ++)eJ.push(ZJ[sJ]);else for(let sJ=0;sJ<cJ;sJ++)eJ.push(sJ);return eJ.join(", ")}(JJ)}]\n\t\tnormal3f[] normals = [${RW(nJ,ZJ,void 0,eJ)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${RW(sJ,ZJ,void 0,eJ)}]\n        ${function(JJ,ZJ){let cJ="";for(let sJ=0;sJ<4;sJ++){const eJ=sJ>0?sJ:"",nJ=JJ.getVerticesData(iJ.c.UVKind+(eJ?eJ+1:""));nJ&&(cJ+=`\n\t\ttexCoord2f[] primvars:st${eJ} = [${CW(nJ,ZJ)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const eJ=JJ.getVerticesData(iJ.c.ColorKind);return eJ&&(cJ+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        RW(eJ, ZJ, eJ.length / JJ.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),cJ}(JJ,ZJ)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function gW(JJ, ZJ, cJ, eJ) {
      return `\n        def "Geometry"\n        {\n        ${tW(JJ,ZJ,cJ,eJ)}\n        }\n        `
    }

    function pW(JJ) {
      let ZJ = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return ZJ += JJ, fflate.strToU8(ZJ)
    }

    function qW(JJ) {
      const ZJ = JJ.m;
      return `( ${jW(ZJ,0)}, ${jW(ZJ,4)}, ${jW(ZJ,8)}, ${jW(ZJ,12)} )`
    }

    function jW(JJ, ZJ) {
      return `(${JJ[ZJ+0]}, ${JJ[ZJ+1]}, ${JJ[ZJ+2]}, ${JJ[ZJ+3]})`
    }

    function IW(JJ, ZJ) {
      const cJ = "Object_" + JJ.uniqueId,
        eJ = qW(ZJ);
      return `def Xform "${cJ}" (\n\tprepend references = @./geometries/Geometry_${JJ.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${eJ}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${JJ.material.uniqueId}>\n}\n\n`
    }

    function wW(JJ) {
      switch (JJ) {
        case AJ.e.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case AJ.e.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case AJ.e.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function LW(JJ) {
      return `(${JJ.x}, ${JJ.y})`
    }

    function AW(JJ) {
      return `(${JJ.r}, ${JJ.g}, ${JJ.b})`
    }

    function bW(JJ) {
      return "image/jpeg" === JJ || "image/png" === JJ
    }

    function EW(JJ, ZJ, cJ, sJ, nJ, WJ) {
      const PJ = JJ.getInternalTexture().uniqueId + "_" + JJ.invertY,
        FJ = JJ.mimeType || (0, xJ.d)(JJ.getInternalTexture()?.url ?? ""),
        iJ = bW(FJ) ? FJ : "image/png",
        hJ = "image/jpeg" === iJ ? "jpg" : "png";
      nJ[PJ] = {
        texture: JJ,
        mimeType: iJ,
        ext: hJ
      };
      const SJ = JJ.coordinatesIndex > 0 ? "st" + JJ.coordinatesIndex : "st",
        RJ = new eJ.Vector2(JJ.uScale, JJ.vScale),
        CJ = new eJ.Vector2(JJ.uOffset, JJ.vOffset),
        tJ = JJ.wAng,
        gJ = Math.sin(tJ),
        pJ = Math.cos(tJ);
      return CJ.y = 1 - CJ.y - RJ.y, CJ.x += gJ * RJ.x, CJ.y += (1 - pJ) * RJ.y, `\n    def Shader "PrimvarReader_${cJ}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${SJ}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${cJ}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${ZJ.uniqueId}/PrimvarReader_${cJ}.outputs:result>\n        float inputs:rotation = ${(tJ*(180/Math.PI)).toFixed(WJ.precision)}\n        float2 inputs:scale = ${LW(RJ)}\n        float2 inputs:translation = ${LW(CJ)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${JJ.uniqueId}_${cJ}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${PJ}.${hJ}@\n        float2 inputs:st.connect = </Root/Materials/Material_${ZJ.uniqueId}/Transform2d_${cJ}.outputs:result>\n        ${sJ?"float4 inputs:scale = "+function(JJ){return`(${JJ.r}, ${JJ.g}, ${JJ.b}, 1.0)`}(sJ):""}\n        token inputs:sourceColorSpace = "${JJ.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${wW(JJ.wrapU)}"\n        token inputs:wrapT = "${wW(JJ.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${ZJ.needAlphaBlending()||ZJ.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function HW(JJ, ZJ, cJ) {
      const eJ = "\t\t\t",
        sJ = [],
        nJ = [],
        {
          diffuseMap: WJ,
          diffuse: PJ,
          alphaCutOff: xJ,
          emissiveMap: FJ,
          emissive: iJ,
          normalMap: hJ,
          roughnessMap: SJ,
          roughnessChannel: RJ,
          roughness: CJ,
          metalnessMap: tJ,
          metalnessChannel: pJ,
          metalness: qJ,
          aoMap: jJ,
          aoMapChannel: IJ,
          aoMapIntensity: wJ,
          alphaMap: LJ,
          ior: AJ,
          clearCoatEnabled: bJ,
          clearCoat: EJ,
          clearCoatMap: HJ,
          clearCoatRoughness: aJ,
          clearCoatRoughnessMap: vJ
        } = function(JJ) {
          const ZJ = {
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
          return JJ instanceof ne.StandardMaterial ? {
            ...ZJ,
            diffuseMap: JJ.diffuseTexture,
            diffuse: JJ.diffuseColor,
            alphaCutOff: JJ.alphaCutOff,
            emissiveMap: JJ.emissiveTexture,
            emissive: JJ.emissiveColor,
            roughness: 1,
            alphaMap: JJ.opacityTexture
          } : JJ instanceof LZ ? {
            ...ZJ,
            diffuseMap: JJ._albedoTexture,
            diffuse: JJ._albedoColor,
            alphaCutOff: JJ._alphaCutOff,
            emissiveMap: JJ._emissiveTexture,
            emissive: JJ._emissiveColor,
            normalMap: JJ._bumpTexture,
            roughnessMap: JJ._metallicTexture,
            roughnessChannel: JJ._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: JJ._roughness ?? 1,
            metalnessMap: JJ._metallicTexture,
            metalnessChannel: JJ._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: JJ._metallic ?? 0,
            aoMap: JJ._ambientTexture,
            aoMapChannel: JJ._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: JJ._ambientTextureStrength,
            alphaMap: JJ._opacityTexture,
            ior: JJ.subSurface.indexOfRefraction,
            clearCoatEnabled: JJ.clearCoat.isEnabled,
            clearCoat: JJ.clearCoat.intensity,
            clearCoatMap: JJ.clearCoat.texture,
            clearCoatRoughness: JJ.clearCoat.roughness,
            clearCoatRoughnessMap: JJ.clearCoat.useRoughnessFromMainTexture ? JJ.clearCoat.texture : JJ.clearCoat.textureRoughness
          } : ZJ
        }(JJ);
      return null !== WJ ? (sJ.push(`${eJ}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${WJ.uniqueId}_diffuse.outputs:rgb>`), JJ.needAlphaBlending() ? sJ.push(`${eJ}float inputs:opacity.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${WJ.uniqueId}_diffuse.outputs:a>`) : JJ.needAlphaTesting() && (sJ.push(`${eJ}float inputs:opacity.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${WJ.uniqueId}_diffuse.outputs:a>`), sJ.push(`${eJ}float inputs:opacityThreshold = ${xJ}`)), nJ.push(EW(WJ, JJ, "diffuse", PJ, ZJ, cJ))) : sJ.push(`${eJ}color3f inputs:diffuseColor = ${AW(PJ||gJ.Color3.White())}`), null !== FJ ? (sJ.push(`${eJ}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${FJ.uniqueId}_emissive.outputs:rgb>`), nJ.push(EW(FJ, JJ, "emissive", iJ, ZJ, cJ))) : iJ && iJ.toLuminance() > 0 && sJ.push(`${eJ}color3f inputs:emissiveColor = ${AW(iJ)}`), null !== hJ && (sJ.push(`${eJ}normal3f inputs:normal.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${hJ.uniqueId}_normal.outputs:rgb>`), nJ.push(EW(hJ, JJ, "normal", null, ZJ, cJ))), null !== jJ && (sJ.push(`${eJ}float inputs:occlusion.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${jJ.uniqueId}_occlusion.outputs:${IJ}>`), nJ.push(EW(jJ, JJ, "occlusion", new gJ.Color3(wJ, wJ, wJ), ZJ, cJ))), null !== SJ ? (sJ.push(`${eJ}float inputs:roughness.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${SJ.uniqueId}_roughness.outputs:${RJ}>`), nJ.push(EW(SJ, JJ, "roughness", new gJ.Color3(CJ, CJ, CJ), ZJ, cJ))) : sJ.push(`${eJ}float inputs:roughness = ${CJ}`), null !== tJ ? (sJ.push(`${eJ}float inputs:metallic.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${tJ.uniqueId}_metallic.outputs:${pJ}>`), nJ.push(EW(tJ, JJ, "metallic", new gJ.Color3(qJ, qJ, qJ), ZJ, cJ))) : sJ.push(`${eJ}float inputs:metallic = ${qJ}`), null !== LJ ? (sJ.push(`${eJ}float inputs:opacity.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${LJ.uniqueId}_opacity.outputs:r>`), sJ.push(`${eJ}float inputs:opacityThreshold = 0.0001`), nJ.push(EW(LJ, JJ, "opacity", null, ZJ, cJ))) : sJ.push(`${eJ}float inputs:opacity = ${JJ.alpha}`), bJ && (null !== HJ ? (sJ.push(`${eJ}float inputs:clearcoat.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${HJ.uniqueId}_clearcoat.outputs:r>`), nJ.push(EW(HJ, JJ, "clearcoat", new gJ.Color3(EJ, EJ, EJ), ZJ, cJ))) : sJ.push(`${eJ}float inputs:clearcoat = ${EJ}`), null !== vJ ? (sJ.push(`${eJ}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${JJ.uniqueId}/Texture_${vJ.uniqueId}_clearcoatRoughness.outputs:g>`), nJ.push(EW(vJ, JJ, "clearcoatRoughness", new gJ.Color3(aJ, aJ, aJ), ZJ, cJ))) : sJ.push(`${eJ}float inputs:clearcoatRoughness = ${aJ}`)), sJ.push(`${eJ}float inputs:ior = ${AJ}`), `\n\tdef Material "Material_${JJ.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${sJ.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${JJ.uniqueId}/PreviewSurface.outputs:surface>\n\n${nJ.join("\n")}\n\n\t}\n`
    }

    function aW(JJ) {
      JJ.computeWorldMatrix(!0);
      const ZJ = JJ.getWorldMatrix().clone(),
        cJ = JJ.rM().useRightHandedSystem;
      let eJ = JJ.material?._getEffectiveOrientation(JJ) ?? JJ.sideOrientation,
        WJ = !cJ,
        PJ = JJ.parent;
      for (; PJ;) {
        if (dc(PJ, cJ) && null === PJ.parent) {
          cJ || (ZJ.multiplyToRef(PJ.getWorldMatrix().invert(), ZJ), eJ = eJ === nJ.b.ClockWiseSideOrientation ? nJ.b.CounterClockWiseSideOrientation : nJ.b.ClockWiseSideOrientation), WJ = !1;
          break
        }
        PJ = PJ.parent
      }
      return ZJ.determinant() < 0 && sJ.Tools.Warn(`Mesh ${JJ.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: ZJ,
        windingOrder: eJ === nJ.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: WJ
      }
    }
    async function vW(JJ, ZJ, cJ) {
      const nJ = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...ZJ
      };
      "undefined" === typeof fflate && await sJ.Tools.LoadScriptAsync(nJ.fflateUrl);
      const WJ = {};
      WJ[nJ.modelFileName] = null;
      let PJ = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      PJ += function(JJ) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===JJ.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${JJ.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${JJ.planeAnchoringAlignment}"`:""}\n            `
      }(nJ);
      const xJ = {};
      for (const eJ of JJ.meshes) {
        if (0 === eJ.getTotalVertices()) continue;
        const JJ = eJ,
          ZJ = JJ.geometry,
          FJ = JJ.material;
        if (!FJ || !ZJ || cJ && !cJ(JJ)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(FJ.getClassName())) {
          const cJ = "geometries/Geometry_" + ZJ.uniqueId + ".usda",
            {
              matrix: eJ,
              windingOrder: sJ,
              convertToRightHanded: iJ
            } = aW(JJ);
          if (!(cJ in WJ)) {
            const JJ = gW(ZJ, nJ, sJ, iJ);
            WJ[cJ] = pW(JJ)
          }
          FJ.uniqueId in xJ || (xJ[FJ.uniqueId] = FJ), PJ += IW(JJ, eJ)
        } else sJ.Tools.Warn("USDZExportAsync does not support this material type: " + FJ.getClassName())
      }
      JJ.activeCamera && nJ.exportCamera && (PJ += function(JJ, ZJ) {
        const cJ = "Camera_" + JJ.uniqueId,
          sJ = qW(eJ.Matrix.RotationY(Math.PI).multiply(JJ.getWorldMatrix()));
        if (JJ.mode === AJ.e.ORTHOGRAPHIC_CAMERA) return `def Camera "${cJ}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sJ}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${JJ.minZ.toPrecision(ZJ.precision)}, ${JJ.maxZ.toPrecision(ZJ.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(JJ.orthoLeft||1)+Math.abs(JJ.orthoRight||1))).toPrecision(ZJ.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(JJ.orthoTop||1)+Math.abs(JJ.orthoBottom||1))).toPrecision(ZJ.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const eJ = JJ.TC().getAspectRatio(JJ),
            nJ = ZJ.cameraSensorWidth || 35;
          return `def Camera "${cJ}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sJ}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${JJ.minZ.toPrecision(ZJ.precision)}, ${JJ.maxZ.toPrecision(ZJ.precision)})\n\t\t\tfloat focalLength = ${(nJ/(2*Math.tan(.5*JJ.fov))).toPrecision(ZJ.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(nJ*eJ).toPrecision(ZJ.precision)}\n\t\t\tfloat verticalAperture = ${(nJ/eJ).toPrecision(ZJ.precision)}            \n\t\t}\n\t\n\t`
        }
      }(JJ.activeCamera, nJ)), PJ += "\n            }\n        }";
      const FJ = {};
      PJ += function(JJ, ZJ, cJ) {
        const eJ = [];
        for (const sJ in JJ) {
          const nJ = JJ[sJ];
          eJ.push(HW(nJ, ZJ, cJ))
        }
        return `\n    def "Materials"\n{\n${eJ.join("")}\n}\n\n`
      }(xJ, FJ, nJ), PJ += "\n    }", WJ[nJ.modelFileName] = fflate.strToU8(PJ);
      for (const eJ in FJ) {
        const {
          texture: JJ,
          ext: ZJ,
          mimeType: cJ
        } = FJ[eJ], sJ = await pc(JJ);
        if (sJ && bW(sJ.mimeType) && sJ.mimeType === cJ) WJ[`textures/Texture_${eJ}.${ZJ}`] = new Uint8Array(sJ.data);
        else {
          const sJ = JJ.getSize(),
            nJ = await (0, IJ.f)(JJ),
            PJ = await bJ.DumpTools.DumpDataAsync(sJ.width, sJ.height, nJ, cJ, void 0, !1, !0);
          WJ[`textures/Texture_${eJ}.${ZJ}`] = new Uint8Array(PJ).slice()
        }
      }
      let iJ = 0;
      for (const eJ in WJ) {
        const JJ = WJ[eJ];
        if (!JJ) continue;
        iJ += 34 + eJ.length;
        const ZJ = 63 & iJ;
        if (4 !== ZJ) {
          const cJ = new Uint8Array(64 - ZJ);
          WJ[eJ] = [JJ, {
            extra: {
              12345: cJ
            }
          }]
        }
        iJ = JJ.length
      }
      return fflate.zipSync(WJ, {
        level: 0
      })
    }
    var zW = cJ(43064);
    class QW {
      static Export(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (!JJ || 0 === JJ.bones.length) throw new Error("Invalid or empty skeleton provided");
        let eJ = ZJ;
        ZJ && 0 !== ZJ.length || (eJ = JJ.animations.map((JJ => JJ.name)));
        let sJ = null;
        for (const FJ of eJ) {
          const ZJ = JJ.getAnimationRange(FJ);
          ZJ && (sJ = sJ ? new zW.e("animation-range", Math.min(sJ.from, ZJ.from), Math.max(sJ.to, ZJ.to)) : ZJ)
        }
        if (!sJ && (JJ.animations.length > 0 && (sJ = JJ.getAnimationRange(JJ.animations[0].name)), !sJ)) throw new Error("No animation range found in skeleton");
        const nJ = cJ || 1 / (JJ.animations[0]?.framePerSecond || 30),
          WJ = this._BuildBoneHierarchy(JJ, eJ);
        let PJ = 0;
        for (const FJ of WJ) FJ.positionKeys.length > 0 && (PJ = Math.max(PJ, FJ.positionKeys.length)), FJ.rotationKeys.length > 0 && (PJ = Math.max(PJ, FJ.rotationKeys.length));
        0 === PJ && (PJ = Math.floor((sJ.to - sJ.from) / nJ) + 1);
        let xJ = "";
        return xJ += "HIERARCHY\n", xJ += this._ExportHierarchy(WJ, 0), xJ += "MOTION\n", xJ += `Frames: ${PJ}\n`, xJ += `Frame Time: ${nJ.toFixed(6)}\n`, xJ += this._ExportMotionData(WJ, PJ, 0, eJ), xJ
      }
      static _BuildBoneHierarchy(JJ, ZJ) {
        const cJ = new Map,
          eJ = [];
        for (const sJ of JJ.bones) {
          const JJ = {
            bone: sJ,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          cJ.set(sJ, JJ)
        }
        for (const sJ of JJ.bones) {
          const JJ = cJ.get(sJ);
          if (sJ.animations.length > 0)
            for (const cJ of sJ.animations) ZJ.includes(cJ.name) && ("position" === cJ.targetProperty ? (JJ.hasPositionChannels = !0, JJ.positionKeys.push(...cJ.getKeys())) : "rotationQuaternion" === cJ.targetProperty && (JJ.hasRotationChannels = !0, JJ.rotationKeys.push(...cJ.getKeys())));
          if (sJ.getParent()) {
            const ZJ = cJ.get(sJ.getParent());
            ZJ && ZJ.children.push(JJ)
          } else eJ.push(JJ)
        }
        return eJ
      }
      static _ExportHierarchy(JJ, ZJ) {
        let cJ = "";
        const eJ = "    ".repeat(ZJ);
        for (const sJ of JJ) {
          const JJ = sJ.bone;
          if (this._IsEndSite(sJ)) {
            cJ += `${eJ}End Site\n`, cJ += `${eJ}{\n`;
            const ZJ = this._GetBoneOffset(JJ);
            cJ += `${eJ}    OFFSET ${ZJ.x.toFixed(6)} ${ZJ.y.toFixed(6)} ${ZJ.z.toFixed(6)}\n`, cJ += `${eJ}}\n`
          } else {
            cJ += `${0===ZJ?"ROOT":`${eJ}JOINT`} ${JJ.name}\n`, cJ += `${eJ}{\n`;
            const nJ = this._GetBoneOffset(JJ);
            cJ += `${eJ}    OFFSET ${nJ.x.toFixed(6)} ${nJ.y.toFixed(6)} ${nJ.z.toFixed(6)}\n`;
            const WJ = [];
            sJ.hasPositionChannels && WJ.push("Xposition", "Yposition", "Zposition"), sJ.hasRotationChannels && WJ.push("Zrotation", "Xrotation", "Yrotation"), WJ.length > 0 && (cJ += `${eJ}    CHANNELS ${WJ.length} ${WJ.join(" ")}\n`), sJ.children.length > 0 && (cJ += this._ExportHierarchy(sJ.children, ZJ + 1)), cJ += `${eJ}}\n`
          }
        }
        return cJ
      }
      static _IsEndSite(JJ) {
        return 0 === JJ.children.length
      }
      static _GetBoneOffset(JJ) {
        try {
          if (!JJ.getParent()) return JJ.getRestMatrix().getTranslation();
          return JJ.getLocalMatrix().getTranslation()
        } catch (ZJ) {
          return eJ.Jt.Zero()
        }
      }
      static _ExportMotionData(JJ, ZJ, cJ, eJ) {
        let sJ = "";
        for (let nJ = 0; nJ < ZJ; nJ++) {
          const ZJ = [];
          this._CollectFrameValues(JJ, nJ + cJ, ZJ, eJ), sJ += ZJ.map((JJ => JJ.toFixed(6))).join(" ") + "\n"
        }
        return sJ
      }
      static _CollectFrameValues(JJ, ZJ, cJ, eJ) {
        for (const sJ of JJ)
          if (!this._IsEndSite(sJ)) {
            if (sJ.hasPositionChannels) {
              const JJ = this._GetPositionAtFrameIndex(sJ.positionKeys, ZJ);
              cJ.push(JJ.x, JJ.y, JJ.z)
            }
            if (sJ.hasRotationChannels) {
              const JJ = this._GetRotationAtFrameIndex(sJ.rotationKeys, ZJ),
                eJ = this._QuaternionToEuler(JJ);
              cJ.push(eJ.z, eJ.x, eJ.y)
            }
            sJ.children.length > 0 && this._CollectFrameValues(sJ.children, ZJ, cJ, eJ)
          }
      }
      static _GetPositionAtFrameIndex(JJ, ZJ) {
        if (0 === JJ.length) return eJ.Jt.Zero();
        return JJ[Math.max(0, Math.min(ZJ, JJ.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(JJ, ZJ) {
        if (0 === JJ.length) return eJ.Quaternion.Identity();
        return JJ[Math.max(0, Math.min(ZJ, JJ.length - 1))].value.clone()
      }
      static _QuaternionToEuler(JJ) {
        const ZJ = new eJ.Matrix;
        JJ.toRotationMatrix(ZJ);
        const cJ = ZJ.m;
        let nJ, WJ, PJ;
        const xJ = Math.sqrt(cJ[0] * cJ[0] + cJ[1] * cJ[1]);
        return xJ > Gc.b ? (nJ = Math.atan2(cJ[6], cJ[10]), WJ = Math.atan2(-cJ[2], xJ), PJ = Math.atan2(cJ[1], cJ[0])) : (nJ = Math.atan2(-cJ[9], cJ[5]), WJ = Math.atan2(-cJ[2], xJ), PJ = 0), new eJ.Jt(sJ.Tools.ToDegrees(nJ), sJ.Tools.ToDegrees(WJ), sJ.Tools.ToDegrees(PJ))
      }
    }

    function VW(JJ) {
      return "string" === typeof JJ?.name
    }
    const GW = Symbol("__xml:meta$__"),
      kW = Symbol("__xml:name$__");

    function dW(JJ, ZJ) {
      Object.prototype.hasOwnProperty.call(JJ.metadata, GW) || (JJ.metadata[GW] = []), JJ.metadata[GW].push(ZJ)
    }

    function MW(JJ) {
      return (ZJ, cJ) => {
        ZJ[kW] = JJ
      }
    }

    function YW() {
      return (JJ, ZJ) => dW(ZJ, {
        kind: "none",
        prop: String(ZJ.name),
        ignore: !0
      })
    }

    function uW(JJ) {
      return (ZJ, cJ) => dW(cJ, {
        kind: "attr",
        prop: String(cJ.name),
        ...JJ
      })
    }

    function OW(JJ) {
      return (ZJ, cJ) => dW(cJ, {
        kind: "elem",
        prop: String(cJ.name),
        ...JJ
      })
    }

    function KW(JJ) {
      const ZJ = "function" === typeof JJ ? JJ : JJ?.constructor,
        cJ = ZJ?.[Symbol.metadata];
      if (!cJ) return [];
      const eJ = [];
      let sJ = cJ;
      for (; sJ;) Object.prototype.hasOwnProperty.call(sJ, GW) && eJ.push(...sJ[GW]), sJ = Object.getPrototypeOf(sJ);
      return eJ
    }

    function lW(JJ) {
      const ZJ = JJ?.constructor?.[kW];
      return ZJ || void 0
    }

    function NW(JJ) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(JJ)
    }

    function yW(JJ) {
      if (VW(JJ)) return JJ;
      const ZJ = (JJ ?? "").trim();
      if (!ZJ) return {
        name: ""
      };
      const cJ = ZJ.indexOf(":");
      if (-1 === cJ) return {
        name: ZJ
      };
      if (-1 !== ZJ.indexOf(":", cJ + 1)) return {
        name: ZJ
      };
      const eJ = ZJ.slice(0, cJ),
        sJ = ZJ.slice(cJ + 1);
      return NW(eJ) && NW(sJ) ? {
        ns: eJ,
        name: sJ
      } : {
        name: ZJ
      }
    }

    function DW(JJ, ZJ) {
      return ZJ ? `${ZJ}:${JJ}` : JJ
    }
    const BW = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      rW = Object.freeze({
        number: BW
      });

    function mW(JJ) {
      const ZJ = JJ?.eps ?? BW.eps;
      return {
        eps: ZJ,
        maxDecimalsCap: JJ?.maxDecimalsCap ?? BW.maxDecimalsCap,
        trimTrailingZeros: JJ?.trimTrailingZeros ?? BW.trimTrailingZeros,
        fixedDecimals: JJ?.fixedDecimals,
        allowScientific: JJ?.allowScientific ?? BW.allowScientific,
        snapNearZero: JJ?.snapNearZero ?? BW.snapNearZero,
        zeroThreshold: JJ?.zeroThreshold ?? ZJ,
        perAttributeEps: JJ?.perAttributeEps
      }
    }

    function fW(JJ) {
      return {
        number: mW(JJ?.number)
      }
    }
    class XW {
      constructor(JJ) {
        if (this.o = JJ, this._o = JJ.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(JJ) {
        if (!Number.isFinite(JJ)) throw new Error(`Cannot format non-finite number: ${JJ}`);
        const ZJ = this._o,
          cJ = this._clampInt(ZJ.maxDecimalsCap ?? 15, 0, 20),
          eJ = ZJ.trimTrailingZeros ?? !0,
          sJ = ZJ.snapNearZero ?? !0,
          nJ = ZJ.zeroThreshold ?? ZJ.eps,
          WJ = 1 / ZJ.eps;
        let PJ, xJ = Math.round(JJ * WJ) / WJ;
        if (Object.is(xJ, -0) && (xJ = 0), sJ && Math.abs(xJ) <= nJ && (xJ = 0), PJ = void 0 !== ZJ.fixedDecimals ? this._clampInt(ZJ.fixedDecimals, 0, cJ) : this._clampInt(Math.ceil(-Math.log10(ZJ.eps)), 0, cJ), ZJ.allowScientific, 0 === PJ) return String(Math.trunc(xJ));
        let FJ = xJ.toFixed(PJ);
        if (eJ && void 0 === ZJ.fixedDecimals && (FJ = FJ.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(FJ)) throw new Error(`Scientific notation not allowed in XML output: ${FJ}`);
        return FJ
      }
      _clampInt(JJ, ZJ, cJ) {
        return Number.isFinite(JJ) ? (JJ = Math.trunc(JJ), Math.max(ZJ, Math.min(cJ, JJ))) : ZJ
      }
    }

    function UW(JJ) {
      return JJ instanceof Date
    }

    function TW(JJ) {
      return "string" === typeof JJ
    }

    function oW(JJ) {
      return "string" === typeof JJ || "number" === typeof JJ || "boolean" === typeof JJ || "bigint" === typeof JJ || UW(JJ)
    }

    function JP(JJ) {
      return "number" === typeof JJ || "boolean" === typeof JJ || "bigint" === typeof JJ || UW(JJ)
    }
    class ZP {
      constructor(JJ, ZJ) {
        this._ns = new Map, this._prefixCount = 0, this._builder = JJ, this._format = fW(ZJ), this._nFmt = new XW(this._format)
      }
      withNamespace() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        for (const eJ of ZJ) this._assignNamespace(eJ);
        return this
      }
      serialize(JJ, ZJ) {
        if (!(ZJ = ZJ ?? lW(JJ))) throw new Error("can not find name for given object");
        const cJ = yW(ZJ);
        cJ.ns && this._assignNamespace(cJ.ns, "xmlns"), this._gatherNamespaces(JJ, new WeakSet);
        const eJ = this._builder.ele(null, cJ.name);
        for (const [sJ, nJ] of Array.from(this._ns.entries())) eJ.att("xmlns", nJ, sJ);
        this._writeObjectContent(eJ, JJ, (new WeakSet).add(JJ)), this._builder.end()
      }
      _writeObject(JJ, ZJ, cJ) {
        if (cJ.has(ZJ)) return;
        if (cJ.add(ZJ), Array.isArray(ZJ)) {
          for (const eJ of ZJ) JP(eJ) || (TW(eJ) ? this._builder.text(eJ) : this._writeObject(JJ, eJ, cJ));
          return
        }
        const eJ = lW(ZJ);
        if (!eJ) return;
        const sJ = yW(eJ),
          nJ = this._getPrefix(sJ),
          WJ = DW(sJ.name, nJ);
        JJ.ele(null, WJ), this._writeObjectContent(JJ, ZJ, cJ), this._builder.end()
      }
      _getPrefix(JJ) {
        if (JJ.ns) {
          const ZJ = this._ns.get(JJ.ns.toLowerCase());
          if ("xmlns" !== ZJ) return ZJ
        }
      }
      _writeObjectContent(JJ, ZJ, cJ) {
        const eJ = KW(ZJ) ?? [],
          sJ = new Map;
        for (const WJ of eJ) {
          const JJ = sJ.get(WJ.prop) ?? [];
          JJ.push(WJ), sJ.set(WJ.prop, JJ)
        }
        const nJ = Object.keys(ZJ).sort(((JJ, ZJ) => {
          const cJ = (sJ.get(JJ) ?? []).some((JJ => "attr" === JJ.kind));
          return cJ === (sJ.get(ZJ) ?? []).some((JJ => "attr" === JJ.kind)) ? 0 : cJ ? -1 : 1
        }));
        for (const WJ of nJ) {
          const eJ = ZJ[WJ];
          if (null === eJ || void 0 === eJ) continue;
          const nJ = sJ.get(WJ);
          if (nJ) {
            if (nJ.some((JJ => !0 === JJ.ignore || "none" === JJ.kind))) continue;
            for (const ZJ of nJ) {
              const cJ = ZJ.name ?? ZJ.prop.toLowerCase();
              if (cJ) switch (ZJ.kind) {
                case "attr": {
                  let sJ = null;
                  if ("number" === typeof eJ && this._nFmt && (sJ = this._nFmt.toString(eJ)), ZJ.formatter) {
                    sJ = new ZJ.formatter(this._format).toString(eJ)
                  }
                  if (sJ = sJ ?? eJ.toString(), sJ) {
                    const ZJ = yW(cJ),
                      eJ = this._getPrefix(ZJ),
                      nJ = DW(ZJ.name, eJ);
                    JJ.att(null, nJ, sJ)
                  }
                  break
                }
              }
            }
          } else JP(eJ) || (TW(eJ) ? this._builder.text(eJ) : this._writeObject(JJ, eJ, cJ))
        }
      }
      _gatherNamespaces(JJ, ZJ) {
        if (ZJ.has(JJ)) return;
        if (ZJ.add(JJ), Array.isArray(JJ)) {
          for (const cJ of JJ) oW(cJ) || this._gatherNamespaces(cJ, ZJ);
          return
        }
        const cJ = lW(JJ);
        cJ && this._assignNamespace(cJ);
        const eJ = KW(JJ) ?? [],
          sJ = new Map;
        for (const WJ of eJ) {
          const JJ = sJ.get(WJ.prop) ?? [];
          JJ.push(WJ), sJ.set(WJ.prop, JJ)
        }
        const nJ = [];
        for (const WJ of Object.keys(JJ)) {
          const ZJ = JJ[WJ];
          if (null === ZJ || void 0 === ZJ) continue;
          const cJ = sJ.get(WJ);
          if (cJ) {
            if (cJ.some((JJ => !0 === JJ.ignore || "none" === JJ.kind))) continue;
            for (const JJ of cJ) JJ.name && this._assignNamespace(JJ.name)
          }
          nJ.push(ZJ)
        }
        for (const WJ of nJ) oW(WJ) || this._gatherNamespaces(WJ, ZJ)
      }
      _assignNamespace(JJ, ZJ) {
        const cJ = yW(JJ);
        if (cJ?.ns) {
          const JJ = cJ.ns.toLowerCase();
          this._ns.get(JJ) || this._ns.set(JJ, ZJ ?? this._buildNsPrefix(JJ))
        } else if ("xmlns" === ZJ) {
          const JJ = cJ.name.toLowerCase();
          this._ns.get(JJ) || this._ns.set(JJ, ZJ ?? this._buildNsPrefix(JJ))
        }
      }
      _buildNsPrefix(JJ) {
        let ZJ, cJ = !1;
        do {
          ZJ = "ns" + this._prefixCount++;
          for (const JJ of Array.from(this._ns.values()))
            if (JJ === ZJ) {
              cJ = !0;
              break
            }
        } while (cJ);
        return ZJ
      }
    }
    class cP {}
    var eP;
    cP.OpenTag = "<", cP.CloseTag = ">", cP.Slash = "/", cP.Question = "?", cP.Quote = '"', cP.Equal = "=", cP.Space = " ", cP.Semicolon = ":", cP.Dec = "<?xml", cP.Xml = "xml", cP.Xmlns = "xmlns", cP.Xsi = "xsi", cP.VersionKeyword = "version", cP.EncodingKeyword = "encoding", cP.StandaloneKeyword = "standalone",
      function(JJ) {
        JJ[JJ.Declaration = 0] = "Declaration", JJ[JJ.Tag = 1] = "Tag", JJ[JJ.Attribute = 2] = "Attribute", JJ[JJ.Text = 3] = "Text"
      }(eP || (eP = {}));
    class sP {
      constructor(JJ) {
        this._ctxStack = [], this._d = 0, this._w = JJ
      }
      dec(JJ, ZJ, cJ) {
        return this._w.write(cP.Dec), this._writeAttStr(cP.VersionKeyword, JJ), ZJ && this._writeAttStr(cP.EncodingKeyword, ZJ), void 0 !== cJ && this._writeAttStr(cP.StandaloneKeyword, cJ ? "yes" : "no"), this._w.write(cP.Question, cP.CloseTag), this
      }
      att(JJ, ZJ, cJ) {
        const eJ = this._peekContext();
        if (!eJ) throw new Error("att() without open element");
        if (eJ.closed) throw new Error(`att() after start tag closed for <${eJ.name}>`);
        if (this._isXmlnsDecl(JJ, ZJ)) {
          if (ZJ === cP.Xmlns) eJ.defaultNs = cJ, this._registerNamespace(eJ, "", cJ), this._writeAttStr(cP.Xmlns, cJ);
          else if (JJ) this._registerNamespace(eJ, ZJ, cJ), this._writeAttStr(`${JJ}:${ZJ}`, cJ);
          else {
            const JJ = ZJ.slice(6);
            this._registerNamespace(eJ, JJ, cJ), this._writeAttStr(ZJ, cJ)
          }
          return eJ.lastToken = eP.Attribute, this
        }
        let sJ = ZJ;
        if (JJ) {
          sJ = `${this._ensurePrefixDeclared(eJ,JJ)}:${ZJ}`
        }
        return eJ.lastToken = eP.Attribute, this._writeAttStr(sJ, cJ), this
      }
      ele(JJ, ZJ) {
        const cJ = this._peekContext();
        cJ && this._closeOpenTagIfNeeded(cJ);
        let eJ = ZJ;
        if (JJ) {
          eJ = `${this._lookupPrefix(JJ)??JJ}:${ZJ}`
        }
        return this._pushContext(eJ, ++this._d), this._w.write(cP.OpenTag, eJ), this
      }
      text(JJ) {
        const ZJ = this._peekContext();
        if (!ZJ) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(ZJ), ZJ.lastToken = eP.Text, this._w.write(this._escText(JJ)), this
      }
      end() {
        const JJ = this._popContext();
        return JJ && (this._d--, JJ.closed ? this._w.write(cP.OpenTag, cP.Slash, JJ.name, cP.CloseTag) : this._w.write(cP.Slash, cP.CloseTag)), this
      }
      _pushContext(JJ, ZJ) {
        const cJ = new sP.Context(JJ, ZJ);
        return this._ctxStack.push(cJ), cJ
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
      _writeAttStr(JJ, ZJ) {
        this._w.write(cP.Space, JJ, cP.Equal, cP.Quote, this._escAttr(ZJ), cP.Quote)
      }
      _lookupPrefix(JJ) {
        let ZJ = this._ctxStack.length - 1;
        if (ZJ >= 0)
          do {
            const cJ = this._ctxStack[ZJ--],
              eJ = cJ.ns2prefix?.get(JJ);
            if (eJ) return eJ
          } while (ZJ >= 0)
      }
      _escText(JJ) {
        return JJ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(JJ) {
        return this._escText(JJ).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(JJ, ZJ) {
        if (JJ) return JJ === cP.Xmlns;
        const cJ = ZJ.length,
          eJ = cP.Xmlns.length;
        return cJ >= eJ && (ZJ.startsWith(cP.Xmlns) && (ZJ.length == eJ || ZJ[eJ] == cP.Semicolon))
      }
      _registerNamespace(JJ, ZJ, cJ) {
        if (ZJ === cP.Xml || ZJ === cP.Xmlns) throw new Error(`reserved prefix '${ZJ}'`);
        const eJ = JJ.prefix2ns.get(ZJ);
        if (eJ && eJ !== cJ) throw new Error(`prefix '${ZJ}' already bound to a different namespace`);
        JJ.ns2prefix.get(cJ) || JJ.ns2prefix.set(cJ, ZJ), JJ.prefix2ns.set(ZJ, cJ)
      }
      _allocPrefix(JJ) {
        let ZJ = 1;
        for (;;) {
          const cJ = "ns" + ZJ++;
          if (!JJ.prefix2ns.has(cJ)) return cJ
        }
      }
      _ensurePrefixDeclared(JJ, ZJ) {
        const cJ = this._lookupPrefix(ZJ);
        if (cJ) return cJ;
        if (JJ.closed) throw new Error(`can not declare namespace after start tag closed for <${JJ.name}>`);
        const eJ = this._allocPrefix(JJ);
        return this._writeAttStr(`${cP.Xmlns}:${eJ}`, ZJ), this._registerNamespace(JJ, eJ, ZJ), eJ
      }
      _closeOpenTagIfNeeded(JJ) {
        JJ.closed || (this._w.write(cP.CloseTag), JJ.closed = !0)
      }
    }
    sP.Context = class {
      constructor(JJ, ZJ) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = JJ, this.depth = ZJ
      }
    };
    class nP {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        if (0 === ZJ.length) return this;
        const eJ = ZJ.join("");
        return this._chunks.push(eJ), this.count += eJ.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class WP {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = JJ, this._opts = ZJ, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        if (0 === ZJ.length) return this;
        const eJ = ZJ.join("");
        if (0 === eJ.length) return this;
        this._pending += eJ, this._pendingChars += eJ.length;
        const sJ = this._opts.flushChars ?? 65536;
        return this._pendingChars >= sJ && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const JJ = this._encoder.encode(this._pending);
        return this._sink.push(JJ), this.count += JJ.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const PP = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      xP = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var FP, iP;
    ! function(JJ) {
      JJ.micron = "micron", JJ.millimeter = "millimeter", JJ.centimeter = "centimeter", JJ.inch = "inch", JJ.foot = "foot", JJ.meter = "meter"
    }(FP || (FP = {})),
    function(JJ) {
      JJ.model = "model", JJ.solidsupport = "solidsupport", JJ.support = "support", JJ.surface = "surface", JJ.other = "other"
    }(iP || (iP = {}));
    const hP = "http://schemas.openxmlformats.org/package/2006/content-types",
      SP = "http://schemas.openxmlformats.org/package/2006/relationships";
    var RP;
    ! function(JJ) {
      JJ.Relationships = "application/vnd.openxmlformats-package.relationships+xml", JJ.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", JJ.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", JJ.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", JJ.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", JJ.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", JJ.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", JJ.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", JJ.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", JJ.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", JJ.Png = "image/png", JJ.Jpeg = "image/jpeg", JJ.Tiff = "image/tiff", JJ.Xml = "application/xml"
    }(RP || (RP = {}));
    const CP = "_rels/",
      tP = "3D/",
      gP = "3dmodel.model",
      pP = ".rels",
      qP = "[Content_Types].xml";
    class jP {
      static IsKnown(JJ) {
        return jP.Known.has(JJ)
      }
      static IsThreeDimModel(JJ) {
        return JJ === jP.ThreeDimModel
      }
    }
    jP.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", jP.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", jP.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", jP.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", jP.Known = new Set([jP.ThreeDimModel, jP.Thumbnail, jP.PrintTicket, jP.MustPreserve]);
    let IP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: hP,
            name: "Types"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.items = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfContentTypes"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      wP = (() => {
        let JJ, ZJ, cJ, eJ, sJ = [MW({
            ns: hP,
            name: "Default"
          })],
          nJ = [],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [];
        ZJ = class {
          constructor(JJ, ZJ) {
            this.ext = (0, EJ.i)(this, WJ, void 0), this.ct = ((0, EJ.i)(this, PJ), (0, EJ.i)(this, xJ, void 0)), (0, EJ.i)(this, FJ), this.ext = JJ, this.ct = ZJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfContentType"), (() => {
          const iJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: {
              ns: hP,
              name: "Extension"
            }
          })], eJ = [uW({
            name: {
              ns: hP,
              name: "ContentType"
            }
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ext" in JJ,
              get: JJ => JJ.ext,
              set: (JJ, ZJ) => {
                JJ.ext = ZJ
              }
            },
            metadata: iJ
          }, WJ, PJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ct" in JJ,
              get: JJ => JJ.ct,
              set: (JJ, ZJ) => {
                JJ.ct = ZJ
              }
            },
            metadata: iJ
          }, xJ, FJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, sJ, {
            kind: "class",
            name: ZJ.name,
            metadata: iJ
          }, null, nJ), ZJ = JJ.value, iJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iJ
          }), (0, EJ.i)(ZJ, nJ)
        })(), ZJ
      })(),
      LP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: SP,
            name: "Relationships"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.items = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfRelationships"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      AP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ = [MW({
            ns: SP,
            name: "Relationship"
          })],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        ZJ = class {
          constructor(JJ, ZJ, cJ) {
            this.id = (0, EJ.i)(this, PJ, void 0), this.type = ((0, EJ.i)(this, xJ), (0, EJ.i)(this, FJ, void 0)), this.target = ((0, EJ.i)(this, iJ), (0, EJ.i)(this, hJ, void 0)), (0, EJ.i)(this, SJ), this.id = JJ, this.type = ZJ, this.target = cJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfRelationship"), (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "Id"
          })], eJ = [uW({
            name: "Type"
          })], sJ = [uW({
            name: "Target"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: JJ => "id" in JJ,
              get: JJ => JJ.id,
              set: (JJ, ZJ) => {
                JJ.id = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: JJ => "type" in JJ,
              get: JJ => JJ.type,
              set: (JJ, ZJ) => {
                JJ.type = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: JJ => "target" in JJ,
              get: JJ => JJ.target,
              set: (JJ, ZJ) => {
                JJ.target = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, nJ, {
            kind: "class",
            name: ZJ.name,
            metadata: RJ
          }, null, WJ), ZJ = JJ.value, RJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          }), (0, EJ.i)(ZJ, WJ)
        })(), ZJ
      })();
    class bP {
      constructor(JJ, ZJ, cJ) {
        this.contentTypes = JJ, this.relationships = ZJ, this.model = cJ
      }
    }
    class EP {
      static Zero() {
        return new EP([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(JJ) {
        this.values = JJ
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class HP {
      constructor(JJ) {
        this.o = JJ, this._f = new XW(JJ)
      }
      toString(JJ) {
        return JJ.values.map((JJ => this._f.toString(JJ))).join(" ")
      }
    }
    let aP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ = [MW({
            ns: PP,
            name: "model"
          })],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        ZJ = class {
          constructor() {
            this.unit = (0, EJ.i)(this, PJ, FP.millimeter), this.requiredextensions = ((0, EJ.i)(this, xJ), (0, EJ.i)(this, FJ, void 0)), this.recommendedextensions = ((0, EJ.i)(this, iJ), (0, EJ.i)(this, hJ, void 0)), this.metadata = (0, EJ.i)(this, SJ)
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfModel"), (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "unit"
          })], eJ = [uW({
            name: "requiredextensions"
          })], sJ = [uW({
            name: "recommendedextensions"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "unit" in JJ,
              get: JJ => JJ.unit,
              set: (JJ, ZJ) => {
                JJ.unit = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: JJ => "requiredextensions" in JJ,
              get: JJ => JJ.requiredextensions,
              set: (JJ, ZJ) => {
                JJ.requiredextensions = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: JJ => "recommendedextensions" in JJ,
              get: JJ => JJ.recommendedextensions,
              set: (JJ, ZJ) => {
                JJ.recommendedextensions = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, nJ, {
            kind: "class",
            name: ZJ.name,
            metadata: RJ
          }, null, WJ), ZJ = JJ.value, RJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          })
        })(), ZJ.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, EJ.i)(ZJ, WJ), ZJ
      })(),
      vP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ = [MW({
            ns: PP,
            name: "meta"
          })],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        ZJ = class {
          constructor(JJ, ZJ, cJ, eJ) {
            this.name = (0, EJ.i)(this, PJ, void 0), this.preserve = ((0, EJ.i)(this, xJ), (0, EJ.i)(this, FJ, void 0)), this.type = ((0, EJ.i)(this, iJ), (0, EJ.i)(this, hJ, void 0)), this.value = (0, EJ.i)(this, SJ), this.name = JJ, this.value = ZJ, this.preserve = cJ, this.type = eJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfMeta"), (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "name"
          })], eJ = [uW({
            name: "preserve"
          })], sJ = [uW({
            name: "type"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: JJ => "name" in JJ,
              get: JJ => JJ.name,
              set: (JJ, ZJ) => {
                JJ.name = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: JJ => "preserve" in JJ,
              get: JJ => JJ.preserve,
              set: (JJ, ZJ) => {
                JJ.preserve = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: JJ => "type" in JJ,
              get: JJ => JJ.type,
              set: (JJ, ZJ) => {
                JJ.type = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, nJ, {
            kind: "class",
            name: ZJ.name,
            metadata: RJ
          }, null, WJ), ZJ = JJ.value, RJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          }), (0, EJ.i)(ZJ, WJ)
        })(), ZJ
      })(),
      zP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "metadatagroup"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfMetadataGroup"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      QP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "resources"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.object = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfResources"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      VP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ = [MW({
            ns: PP,
            name: "object"
          })],
          iJ = [],
          hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [],
          jJ = [],
          IJ = [],
          wJ = [],
          LJ = [],
          AJ = [],
          bJ = [];
        ZJ = class {
          constructor(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iP.model;
            this.id = (0, EJ.i)(this, hJ, void 0), this.type = ((0, EJ.i)(this, SJ), (0, EJ.i)(this, RJ, void 0)), this.thumbnail = ((0, EJ.i)(this, CJ), (0, EJ.i)(this, tJ, void 0)), this.partnumber = ((0, EJ.i)(this, gJ), (0, EJ.i)(this, pJ, void 0)), this.name = ((0, EJ.i)(this, qJ), (0, EJ.i)(this, jJ, void 0)), this.pid = ((0, EJ.i)(this, IJ), (0, EJ.i)(this, wJ, void 0)), this.pindex = ((0, EJ.i)(this, LJ), (0, EJ.i)(this, AJ, void 0)), this.metadatagroup = (0, EJ.i)(this, bJ), this.id = JJ, this.type = ZJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfObject"), (() => {
          const HJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "id"
          })], eJ = [uW({
            name: "type"
          })], sJ = [uW({
            name: "thumbnail"
          })], nJ = [uW({
            name: "partnumber"
          })], WJ = [uW({
            name: "name"
          })], PJ = [uW({
            name: "pid"
          })], xJ = [uW({
            name: "pindex"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: JJ => "id" in JJ,
              get: JJ => JJ.id,
              set: (JJ, ZJ) => {
                JJ.id = ZJ
              }
            },
            metadata: HJ
          }, hJ, SJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: JJ => "type" in JJ,
              get: JJ => JJ.type,
              set: (JJ, ZJ) => {
                JJ.type = ZJ
              }
            },
            metadata: HJ
          }, RJ, CJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: JJ => "thumbnail" in JJ,
              get: JJ => JJ.thumbnail,
              set: (JJ, ZJ) => {
                JJ.thumbnail = ZJ
              }
            },
            metadata: HJ
          }, tJ, gJ), (0, EJ.h)(null, null, nJ, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: JJ => "partnumber" in JJ,
              get: JJ => JJ.partnumber,
              set: (JJ, ZJ) => {
                JJ.partnumber = ZJ
              }
            },
            metadata: HJ
          }, pJ, qJ), (0, EJ.h)(null, null, WJ, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: JJ => "name" in JJ,
              get: JJ => JJ.name,
              set: (JJ, ZJ) => {
                JJ.name = ZJ
              }
            },
            metadata: HJ
          }, jJ, IJ), (0, EJ.h)(null, null, PJ, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pid" in JJ,
              get: JJ => JJ.pid,
              set: (JJ, ZJ) => {
                JJ.pid = ZJ
              }
            },
            metadata: HJ
          }, wJ, LJ), (0, EJ.h)(null, null, xJ, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pindex" in JJ,
              get: JJ => JJ.pindex,
              set: (JJ, ZJ) => {
                JJ.pindex = ZJ
              }
            },
            metadata: HJ
          }, AJ, bJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, FJ, {
            kind: "class",
            name: ZJ.name,
            metadata: HJ
          }, null, iJ), ZJ = JJ.value, HJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HJ
          }), (0, EJ.i)(ZJ, iJ)
        })(), ZJ
      })(),
      GP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "mesh"
          })],
          eJ = [];
        ZJ = class {
          constructor(JJ, ZJ) {
            this.vertices = JJ ?? new kP, this.triangles = ZJ ?? new MP
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfMesh"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      kP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "vertices"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfVertices"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      dP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ = [MW({
            ns: PP,
            name: "vertex"
          })],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        ZJ = class {
          constructor() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, EJ.i)(this, PJ, void 0), this.y = ((0, EJ.i)(this, xJ), (0, EJ.i)(this, FJ, void 0)), this.z = ((0, EJ.i)(this, iJ), (0, EJ.i)(this, hJ, void 0)), (0, EJ.i)(this, SJ), this.x = JJ, this.y = ZJ, this.z = cJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfVertex"), (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "x"
          })], eJ = [uW({
            name: "y"
          })], sJ = [uW({
            name: "z"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: JJ => "x" in JJ,
              get: JJ => JJ.x,
              set: (JJ, ZJ) => {
                JJ.x = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: JJ => "y" in JJ,
              get: JJ => JJ.y,
              set: (JJ, ZJ) => {
                JJ.y = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: JJ => "z" in JJ,
              get: JJ => JJ.z,
              set: (JJ, ZJ) => {
                JJ.z = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, nJ, {
            kind: "class",
            name: ZJ.name,
            metadata: RJ
          }, null, WJ), ZJ = JJ.value, RJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          }), (0, EJ.i)(ZJ, WJ)
        })(), ZJ
      })(),
      MP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "triangles"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfTriangles"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      YP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ = [MW({
            ns: PP,
            name: "triangle"
          })],
          iJ = [],
          hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [],
          jJ = [],
          IJ = [],
          wJ = [],
          LJ = [],
          AJ = [],
          bJ = [];
        ZJ = class {
          constructor(JJ, ZJ, cJ) {
            this.v1 = (0, EJ.i)(this, hJ, void 0), this.v2 = ((0, EJ.i)(this, SJ), (0, EJ.i)(this, RJ, void 0)), this.v3 = ((0, EJ.i)(this, CJ), (0, EJ.i)(this, tJ, void 0)), this.p1 = ((0, EJ.i)(this, gJ), (0, EJ.i)(this, pJ, void 0)), this.p2 = ((0, EJ.i)(this, qJ), (0, EJ.i)(this, jJ, void 0)), this.p3 = ((0, EJ.i)(this, IJ), (0, EJ.i)(this, wJ, void 0)), this.pid = ((0, EJ.i)(this, LJ), (0, EJ.i)(this, AJ, void 0)), (0, EJ.i)(this, bJ), this.v1 = JJ, this.v2 = ZJ, this.v3 = cJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfTriangle"), (() => {
          const HJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "v1"
          })], eJ = [uW({
            name: "v2"
          })], sJ = [uW({
            name: "v3"
          })], nJ = [uW({
            name: "p1"
          })], WJ = [uW({
            name: "p2"
          })], PJ = [uW({
            name: "p3"
          })], xJ = [uW({
            name: "pid"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: JJ => "v1" in JJ,
              get: JJ => JJ.v1,
              set: (JJ, ZJ) => {
                JJ.v1 = ZJ
              }
            },
            metadata: HJ
          }, hJ, SJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: JJ => "v2" in JJ,
              get: JJ => JJ.v2,
              set: (JJ, ZJ) => {
                JJ.v2 = ZJ
              }
            },
            metadata: HJ
          }, RJ, CJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: JJ => "v3" in JJ,
              get: JJ => JJ.v3,
              set: (JJ, ZJ) => {
                JJ.v3 = ZJ
              }
            },
            metadata: HJ
          }, tJ, gJ), (0, EJ.h)(null, null, nJ, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: JJ => "p1" in JJ,
              get: JJ => JJ.p1,
              set: (JJ, ZJ) => {
                JJ.p1 = ZJ
              }
            },
            metadata: HJ
          }, pJ, qJ), (0, EJ.h)(null, null, WJ, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: JJ => "p2" in JJ,
              get: JJ => JJ.p2,
              set: (JJ, ZJ) => {
                JJ.p2 = ZJ
              }
            },
            metadata: HJ
          }, jJ, IJ), (0, EJ.h)(null, null, PJ, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: JJ => "p3" in JJ,
              get: JJ => JJ.p3,
              set: (JJ, ZJ) => {
                JJ.p3 = ZJ
              }
            },
            metadata: HJ
          }, wJ, LJ), (0, EJ.h)(null, null, xJ, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pid" in JJ,
              get: JJ => JJ.pid,
              set: (JJ, ZJ) => {
                JJ.pid = ZJ
              }
            },
            metadata: HJ
          }, AJ, bJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, FJ, {
            kind: "class",
            name: ZJ.name,
            metadata: HJ
          }, null, iJ), ZJ = JJ.value, HJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HJ
          }), (0, EJ.i)(ZJ, iJ)
        })(), ZJ
      })(),
      uP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "components"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.component = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfComponents"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      OP = (() => {
        let JJ, ZJ, cJ, eJ, sJ = [MW({
            ns: PP,
            name: "component"
          })],
          nJ = [],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [];
        ZJ = class {
          constructor(JJ, ZJ) {
            this.objectid = (0, EJ.i)(this, WJ, void 0), this.transform = ((0, EJ.i)(this, PJ), (0, EJ.i)(this, xJ, void 0)), (0, EJ.i)(this, FJ), this.objectid = JJ, this.transform = ZJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfComponent"), (() => {
          const iJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "objectid"
          })], eJ = [uW({
            name: "transform",
            formatter: HP
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: JJ => "objectid" in JJ,
              get: JJ => JJ.objectid,
              set: (JJ, ZJ) => {
                JJ.objectid = ZJ
              }
            },
            metadata: iJ
          }, WJ, PJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transform" in JJ,
              get: JJ => JJ.transform,
              set: (JJ, ZJ) => {
                JJ.transform = ZJ
              }
            },
            metadata: iJ
          }, xJ, FJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, sJ, {
            kind: "class",
            name: ZJ.name,
            metadata: iJ
          }, null, nJ), ZJ = JJ.value, iJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iJ
          }), (0, EJ.i)(ZJ, nJ)
        })(), ZJ
      })(),
      KP = (() => {
        let JJ, ZJ, cJ, eJ = [MW({
            ns: PP,
            name: "basematerials"
          })],
          sJ = [],
          nJ = [],
          WJ = [];
        ZJ = class {
          constructor(JJ) {
            this.id = (0, EJ.i)(this, nJ, void 0), this.base = ((0, EJ.i)(this, WJ), []), this.id = JJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfBaseMaterials"), (() => {
          const PJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "id"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: JJ => "id" in JJ,
              get: JJ => JJ.id,
              set: (JJ, ZJ) => {
                JJ.id = ZJ
              }
            },
            metadata: PJ
          }, nJ, WJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, eJ, {
            kind: "class",
            name: ZJ.name,
            metadata: PJ
          }, null, sJ), ZJ = JJ.value, PJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PJ
          }), (0, EJ.i)(ZJ, sJ)
        })(), ZJ
      })(),
      lP = (() => {
        let JJ, ZJ, cJ, eJ, sJ = [MW({
            ns: PP,
            name: "base"
          })],
          nJ = [],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [];
        ZJ = class {
          constructor(JJ, ZJ) {
            this.name = (0, EJ.i)(this, WJ, void 0), this.displaycolor = ((0, EJ.i)(this, PJ), (0, EJ.i)(this, xJ, void 0)), (0, EJ.i)(this, FJ), this.name = JJ, this.displaycolor = ZJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfBase"), (() => {
          const iJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "name"
          })], eJ = [uW({
            name: "displaycolor"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: JJ => "name" in JJ,
              get: JJ => JJ.name,
              set: (JJ, ZJ) => {
                JJ.name = ZJ
              }
            },
            metadata: iJ
          }, WJ, PJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "displaycolor" in JJ,
              get: JJ => JJ.displaycolor,
              set: (JJ, ZJ) => {
                JJ.displaycolor = ZJ
              }
            },
            metadata: iJ
          }, xJ, FJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, sJ, {
            kind: "class",
            name: ZJ.name,
            metadata: iJ
          }, null, nJ), ZJ = JJ.value, iJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iJ
          }), (0, EJ.i)(ZJ, nJ)
        })(), ZJ
      })(),
      NP = (() => {
        let JJ, ZJ, cJ = [MW({
            ns: PP,
            name: "build"
          })],
          eJ = [];
        ZJ = class {
          constructor() {
            this.item = []
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfBuild"), (() => {
          const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, EJ.h)(null, JJ = {
            value: ZJ
          }, cJ, {
            kind: "class",
            name: ZJ.name,
            metadata: sJ
          }, null, eJ), ZJ = JJ.value, sJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sJ
          }), (0, EJ.i)(ZJ, eJ)
        })(), ZJ
      })(),
      yP = (() => {
        let JJ, ZJ, cJ, eJ, sJ, nJ = [MW({
            ns: PP,
            name: "item"
          })],
          WJ = [],
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        ZJ = class {
          constructor(JJ, ZJ, cJ) {
            this.objectid = (0, EJ.i)(this, PJ, void 0), this.transform = ((0, EJ.i)(this, xJ), (0, EJ.i)(this, FJ, void 0)), this.partnumber = ((0, EJ.i)(this, iJ), (0, EJ.i)(this, hJ, void 0)), this.metadatagroup = (0, EJ.i)(this, SJ), this.objectid = JJ, this.transform = ZJ, this.partnumber = cJ
          }
        };
        return (0, EJ.j)(ZJ, "ThreeMfItem"), (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cJ = [uW({
            name: "objectid"
          })], eJ = [uW({
            name: "transform",
            formatter: HP
          })], sJ = [uW({
            name: "partnumber"
          })], (0, EJ.h)(null, null, cJ, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: JJ => "objectid" in JJ,
              get: JJ => JJ.objectid,
              set: (JJ, ZJ) => {
                JJ.objectid = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, EJ.h)(null, null, eJ, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: JJ => "transform" in JJ,
              get: JJ => JJ.transform,
              set: (JJ, ZJ) => {
                JJ.transform = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, EJ.h)(null, null, sJ, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: JJ => "partnumber" in JJ,
              get: JJ => JJ.partnumber,
              set: (JJ, ZJ) => {
                JJ.partnumber = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), (0, EJ.h)(null, JJ = {
            value: ZJ
          }, nJ, {
            kind: "class",
            name: ZJ.name,
            metadata: RJ
          }, null, WJ), ZJ = JJ.value, RJ && Object.defineProperty(ZJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          }), (0, EJ.i)(ZJ, WJ)
        })(), ZJ
      })();
    class DP {
      constructor(JJ, ZJ) {
        this._object = new VP(JJ, ZJ)
      }
      withName(JJ) {
        return this._object.name = JJ, this
      }
      withThumbnail(JJ) {
        return this._object.thumbnail = JJ, this
      }
      withProperty(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = JJ, this._object.id = ZJ, this
      }
      build() {
        return this._object
      }
      reset(JJ, ZJ) {
        this._object = new VP(JJ, ZJ)
      }
    }
    class BP extends DP {
      constructor(JJ) {
        super(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iP.model), this._object.content = new uP
      }
      withComponent(JJ, ZJ) {
        return this._object.content.component.push(new OP(JJ, ZJ)), this
      }
    }
    class rP extends DP {
      constructor(JJ) {
        super(JJ, iP.model)
      }
      withPostProcessHandlers(JJ, ZJ) {
        return this._vh = JJ, this._th = ZJ, this
      }
      withData(JJ) {
        return this._object.content = this._buildMesh(JJ), this
      }
      withMaterial(JJ, ZJ) {
        return this._object.pid = JJ, this._object.pindex = ZJ, this
      }
      _buildMesh(JJ) {
        const ZJ = this._buildVertices(JJ.positions),
          cJ = this._buildTriangle(JJ.indices);
        return new GP(ZJ, cJ)
      }
      _buildVertices(JJ) {
        const ZJ = new kP;
        if (JJ)
          for (let cJ = 0; cJ < JJ.length;) {
            const eJ = JJ[cJ++],
              sJ = JJ[cJ++],
              nJ = JJ[cJ++];
            let WJ = new dP(eJ, sJ, nJ);
            this._vh && (WJ = this._vh(WJ)), ZJ.vertex.push(WJ)
          }
        return ZJ
      }
      _buildTriangle(JJ) {
        const ZJ = new MP;
        if (JJ)
          for (let cJ = 0; cJ < JJ.length;) {
            const eJ = JJ[cJ++],
              sJ = JJ[cJ++],
              nJ = JJ[cJ++];
            let WJ = new YP(eJ, sJ, nJ);
            this._th && (WJ = this._th(WJ)), ZJ.triangle.push(WJ)
          }
        return ZJ
      }
    }
    class mP {
      constructor(JJ) {
        this._m = new KP(JJ)
      }
      withColor(JJ, ZJ) {
        this._m.base = this._m.base ?? [];
        let cJ = this._m.base.find((ZJ => ZJ.name.toLowerCase() === JJ.toLowerCase()));
        return cJ ? (cJ.displaycolor = this._rgbaToHex(ZJ), this) : (cJ = new lP(JJ, this._rgbaToHex(ZJ)), this._m.base.push(cJ), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(JJ) {
        const ZJ = JJ => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(JJ, 1 / 2.2)))),
          cJ = ZJ(JJ.r).toString(16).padStart(2, "0").toUpperCase(),
          eJ = ZJ(JJ.g).toString(16).padStart(2, "0").toUpperCase(),
          sJ = ZJ(JJ.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof JJ.a) {
          return `#${cJ}${eJ}${sJ}${Math.round(Math.min(255,Math.max(0,255*JJ.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${cJ}${eJ}${sJ}`
      }
    }
    class fP {
      constructor() {
        this._model = new aP, this._objects = new Map
      }
      withMetaData(JJ, ZJ, cJ, eJ) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new vP(JJ, ZJ, cJ, eJ)), this
      }
      withMaterial(JJ) {
        return JJ instanceof mP && (JJ = JJ.build()), JJ && (this._model.resources = this._model.resources ?? new QP, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(JJ)), this
      }
      withMesh(JJ) {
        return JJ instanceof rP && (JJ = JJ.build()), this._model.resources = this._model.resources ?? new QP, this._model.resources.object.push(JJ), this
      }
      withComponents(JJ) {
        return JJ instanceof BP && (JJ = JJ.build()), this._model.resources = this._model.resources ?? new QP, this._model.resources.object.push(JJ), this
      }
      withBuild(JJ, ZJ, cJ) {
        return this._model.build = this._model.build ?? new NP, this._model.build.item?.push(new yP(JJ, ZJ, cJ)), this
      }
      withUnit(JJ) {
        return this._model.unit = JJ, this
      }
      reset() {
        return this._model = new aP, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    fP.KnownMetaSet = new Set(aP.KnownMeta.map((JJ => JJ.toLowerCase())));
    class XP {
      withContentType(JJ) {
        this._cts || (this._cts = new IP);
        const ZJ = this._cts.items;
        return ZJ.some((ZJ => ZJ.ext === JJ.ext && ZJ.ct === JJ.ct)) || ZJ.push(JJ), this
      }
      withRelationship(JJ) {
        this._rs || (this._rs = new LP);
        const ZJ = this._rs.items;
        return ZJ.some((ZJ => ZJ.id === JJ.id)) || ZJ.push(JJ), this.withContentType(new wP("rels", RP.Relationships)), this
      }
      withModel(JJ) {
        return JJ instanceof fP && (JJ = JJ.build()), this._m = JJ, this.withContentType(new wP("model", RP.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const JJ = `${tP}${gP}`;
        if (!this._rs) {
          const ZJ = `/${JJ}`;
          this.withRelationship(new AP("rel0", jP.ThreeDimModel, ZJ))
        }
        return new bP(this._cts, this._rs, this._m)
      }
    }
    class UP {
      constructor(JJ) {
        this._o = JJ
      }
      get options() {
        return this._o
      }
      async serializeAsync(JJ) {
        const ZJ = await this.ensureZipLibReadyAsync();
        if (!ZJ) return;
        const cJ = ZJ.Zip,
          eJ = ZJ.ZipDeflate;
        if (!cJ || !eJ) throw new Error("fflate Zip / ZipDeflate not available");
        const sJ = function(JJ, ZJ, cJ) {
          const sJ = new eJ(ZJ, {
            level: 6
          });
          JJ.add(sJ);
          const nJ = function(JJ) {
              return {
                push: (ZJ, cJ) => JJ.push(ZJ, cJ)
              }
            }(sJ),
            WJ = new WP(nJ),
            PJ = new sP(WJ).dec("1.0", "UTF-8");
          new ZP(PJ).serialize(cJ), WJ.finish()
        };
        for (var nJ = arguments.length, WJ = new Array(nJ > 1 ? nJ - 1 : 0), PJ = 1; PJ < nJ; PJ++) WJ[PJ - 1] = arguments[PJ];
        const xJ = this.toDocument(...WJ);
        if (!xJ) return;
        const FJ = new cJ(JJ);
        sJ(FJ, qP, xJ.contentTypes), sJ(FJ, `${CP}${pP}`, xJ.relationships), sJ(FJ, `${tP}${gP}`, xJ.model), FJ.end()
      }
      toDocument() {
        const JJ = (new fP).withUnit(this._o?.unit ?? FP.millimeter);
        if (this.options.metadata)
          for (const sJ in this.options.metadata) JJ.withMetaData(sJ, this.options.metadata[sJ]);
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return (new XP).withModel(this.toModel(JJ, ...cJ)).build()
      }
    }
    class TP {
      static async SerializeToMemoryAsync(JJ) {
        const ZJ = new Array;
        let cJ = 0;
        for (var eJ = arguments.length, sJ = new Array(eJ > 1 ? eJ - 1 : 0), nJ = 1; nJ < eJ; nJ++) sJ[nJ - 1] = arguments[nJ];
        if (await JJ.serializeAsync((function(JJ, eJ, sJ) {
            ZJ.push(eJ), cJ += eJ.length
          }), ...sJ), !cJ) return;
        const WJ = new Uint8Array(cJ);
        let PJ = 0;
        for (const xJ of ZJ) WJ.set(xJ, PJ), PJ += xJ.length;
        return WJ
      }
    }
    class oP {}
    oP.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Jx {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = JJ, this._to = ZJ, this._step = cJ, this._i = JJ
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const JJ = this._i;
        return this._i += this._step, JJ
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class Zx extends UP {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...Zx.DefaultOptions,
          ...JJ
        })
      }
      toModel(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        cJ = cJ.filter((JJ => JJ instanceof Fe.e || JJ instanceof RJ.d));
        const sJ = new Jx,
          nJ = JJ,
          WJ = new Map,
          PJ = this.options.exportInstances ? [] : null;
        for (let xJ = 0; xJ < cJ.length; xJ++) {
          const JJ = cJ[xJ];
          if (JJ instanceof RJ.d) {
            PJ?.push(JJ);
            continue
          }
          const ZJ = JJ.name || `mesh${xJ}`,
            eJ = JJ.getWorldMatrix(),
            FJ = this._handleBabylonTo3mfMatrixTransformToRef(eJ, EP.Zero()),
            iJ = JJ.TE;
          if (void 0 === iJ) continue;
          const hJ = 1 == iJ.length;
          for (let cJ = 0; cJ < iJ.length; cJ++) {
            const eJ = iJ[cJ],
              PJ = this._extractSubMesh(JJ, eJ);
            if (PJ) {
              const JJ = hJ ? `${ZJ}` : `${ZJ}_${cJ}`,
                xJ = new rP(sJ.next()).withData(PJ).withName(JJ).build();
              nJ.withMesh(xJ), nJ.withBuild(xJ.id, FJ), WJ.set(eJ, xJ)
            }
          }
        }
        if (PJ && PJ.length) {
          const JJ = this._groupBy(PJ, (JJ => JJ.xnJ));
          for (const [ZJ, cJ] of Array.from(JJ.entries()))
            if (cJ && cJ.length)
              for (let JJ = 0; JJ < cJ.length; JJ++) {
                const eJ = cJ[JJ].getWorldMatrix(),
                  sJ = ZJ.TE;
                for (let JJ = 0; JJ < sJ.length; JJ++) {
                  const ZJ = sJ[JJ],
                    cJ = WJ.get(ZJ);
                  cJ && nJ.withBuild(cJ.id, this._handleBabylonTo3mfMatrixTransformToRef(eJ, EP.Zero()))
                }
              }
        }
        return nJ.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const JJ = globalThis;
          return JJ.fflate || await sJ.Tools.LoadScriptAsync(oP.FFLATEUrl), JJ.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(JJ, ZJ) {
        const cJ = JJ.cnJ();
        if (!cJ) return;
        const eJ = JJ.getVerticesData(Zx._PositionKind);
        if (!eJ) return;
        if (0 == ZJ.indexStart && ZJ.indexCount == cJ.length) return {
          positions: eJ,
          indices: cJ
        };
        const sJ = ZJ.indexStart,
          nJ = new Map,
          WJ = [],
          PJ = new Uint32Array(ZJ.indexCount);
        for (let xJ = 0; xJ < ZJ.indexCount; xJ++) {
          const JJ = cJ[sJ + xJ];
          let ZJ = nJ.get(JJ);
          if (void 0 === ZJ) {
            ZJ = nJ.size, nJ.set(JJ, ZJ);
            const cJ = 3 * JJ;
            WJ.push(eJ[cJ], eJ[cJ + 1], eJ[cJ + 2])
          }
          PJ[xJ] = ZJ
        }
        return {
          positions: new Float32Array(WJ),
          indices: PJ
        }
      }
      _groupBy(JJ, ZJ) {
        const cJ = new Map;
        for (const eJ of JJ) {
          const JJ = ZJ(eJ),
            sJ = cJ.get(JJ);
          sJ ? sJ.push(eJ) : cJ.set(JJ, [eJ])
        }
        return cJ
      }
      _handleBabylonTo3mfMatrixTransformToRef(JJ, ZJ) {
        const cJ = JJ.multiplyToRef(Zx._R_BJS_TO_3MF, uJ.e.Zero()).m;
        return ZJ.values = [cJ[0], cJ[1], cJ[2], cJ[4], cJ[5], cJ[6], cJ[8], cJ[9], cJ[10], cJ[12], cJ[13], cJ[14]], ZJ
      }
    }
    Zx.DefaultOptions = {
      unit: FP.meter,
      exportInstances: !1
    }, Zx._PositionKind = "position", Zx._R_BJS_TO_3MF = uJ.e.RotationX(Math.PI / 2).multiply(uJ.e.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);