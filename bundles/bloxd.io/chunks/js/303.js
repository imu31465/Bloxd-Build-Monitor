export const id = 303;
export const ids = [303, 307];
export const modules = {
  58066: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(58012),
      ON = eN(44778);
    let VN = !1;

    function uN() {
      VN || (VN = !0, ON.c.prototype._sphericalPolynomialTargetSize = 0, ON.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ON.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tN.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((NN => {
              this._texture._sphericalPolynomial = NN, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(NN) {
          this._texture && (this._texture._sphericalPolynomial = NN)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  41361: (NN, nN, eN) => {
    eN.d(nN, {
      Color3: () => tN.d,
      c: () => tN.f
    });
    var tN = eN(41365);
    (0, tN.h)()
  },
  41956: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41965);
    class ON {
      static GetPlanes(NN) {
        const nN = [];
        for (let eN = 0; eN < 6; eN++) nN.push(new tN.e(0, 0, 0, 0));
        return ON.GetPlanesToRef(NN, nN), nN
      }
      static GetNearPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[2], nN.normal.y = eN[7] + eN[6], nN.normal.z = eN[11] + eN[10], nN.d = eN[15] + eN[14], nN.normalize()
      }
      static GetFarPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[2], nN.normal.y = eN[7] - eN[6], nN.normal.z = eN[11] - eN[10], nN.d = eN[15] - eN[14], nN.normalize()
      }
      static GetLeftPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[0], nN.normal.y = eN[7] + eN[4], nN.normal.z = eN[11] + eN[8], nN.d = eN[15] + eN[12], nN.normalize()
      }
      static GetRightPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[0], nN.normal.y = eN[7] - eN[4], nN.normal.z = eN[11] - eN[8], nN.d = eN[15] - eN[12], nN.normalize()
      }
      static GetTopPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[1], nN.normal.y = eN[7] - eN[5], nN.normal.z = eN[11] - eN[9], nN.d = eN[15] - eN[13], nN.normalize()
      }
      static GetBottomPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[1], nN.normal.y = eN[7] + eN[5], nN.normal.z = eN[11] + eN[9], nN.d = eN[15] + eN[13], nN.normalize()
      }
      static GetPlanesToRef(NN, nN) {
        ON.GetNearPlaneToRef(NN, nN[0]), ON.GetFarPlaneToRef(NN, nN[1]), ON.GetLeftPlaneToRef(NN, nN[2]), ON.GetRightPlaneToRef(NN, nN[3]), ON.GetTopPlaneToRef(NN, nN[4]), ON.GetBottomPlaneToRef(NN, nN[5])
      }
      static IsPointInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; eN++)
          if (nN[eN].dotCoordinate(NN) < 0) return !1;
        return !0
      }
    }
  },
  41965: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN, ON) {
        this.normal = new tN.q(NN, nN, eN), this.d = ON
      }
      muN() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ON(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let NN = this.normal.getHashCode();
        return NN = 397 * NN ^ this.d, NN
      }
      normalize() {
        const NN = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let nN = 0;
        return 0 !== NN && (nN = 1 / NN), this.normal.x *= nN, this.normal.y *= nN, this.normal.z *= nN, this.d *= nN, this
      }
      transform(NN) {
        const nN = ON._TmpMatrix;
        NN.invertToRef(nN);
        const eN = nN.m,
          tN = this.normal.x,
          VN = this.normal.y,
          uN = this.normal.z,
          KN = this.d,
          HN = tN * eN[0] + VN * eN[1] + uN * eN[2] + KN * eN[3],
          FN = tN * eN[4] + VN * eN[5] + uN * eN[6] + KN * eN[7],
          fN = tN * eN[8] + VN * eN[9] + uN * eN[10] + KN * eN[11],
          rN = tN * eN[12] + VN * eN[13] + uN * eN[14] + KN * eN[15];
        return new ON(HN, FN, fN, rN)
      }
      dotCoordinate(NN) {
        return this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z + this.d
      }
      copyFromPoints(NN, nN, eN) {
        const tN = nN.x - NN.x,
          ON = nN.y - NN.y,
          VN = nN.z - NN.z,
          uN = eN.x - NN.x,
          KN = eN.y - NN.y,
          HN = eN.z - NN.z,
          FN = ON * HN - VN * KN,
          fN = VN * uN - tN * HN,
          rN = tN * KN - ON * uN,
          dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
        let LN;
        return LN = 0 !== dN ? 1 / dN : 0, this.normal.x = FN * LN, this.normal.y = fN * LN, this.normal.z = rN * LN, this.d = -(this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z), this
      }
      isFrontFacingTo(NN, nN) {
        return tN.q.Dot(this.normal, NN) <= nN
      }
      signedDistanceTo(NN) {
        return tN.q.Dot(NN, this.normal) + this.d
      }
      static FromArray(NN) {
        return new ON(NN[0], NN[1], NN[2], NN[3])
      }
      static FromPoints(NN, nN, eN) {
        const tN = new ON(0, 0, 0, 0);
        return tN.copyFromPoints(NN, nN, eN), tN
      }
      static FromPositionAndNormal(NN, nN) {
        const eN = new ON(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(NN, nN, eN)
      }
      static FromPositionAndNormalToRef(NN, nN, eN) {
        return eN.normal.bS(nN), eN.normal.normalize(), eN.d = -NN.dot(eN.normal), eN
      }
      static SignedDistanceToPlaneFromPositionAndNormal(NN, nN, eN) {
        const ON = -(nN.x * NN.x + nN.y * NN.y + nN.z * NN.z);
        return tN.q.Dot(eN, nN) + ON
      }
    }
    ON._TmpMatrix = tN.d.Identity()
  },
  41252: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Matrix: () => tN.d,
      Quaternion: () => tN.f,
      RegisterMathVector: () => tN.i,
      TmpVectors: () => tN.m,
      Vector2: () => tN.p,
      AB: () => tN.q,
      Vector4: () => tN.s
    });
    var tN = eN(41256);
    (0, tN.i)()
  },
  42293: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN, tN) {
        this.x = NN, this.y = nN, this.width = eN, this.height = tN
      }
      toGlobal(NN, nN) {
        return new tN(this.x * NN, this.y * nN, this.width * NN, this.height * nN)
      }
      toGlobalToRef(NN, nN, eN) {
        return eN.x = this.x * NN, eN.y = this.y * nN, eN.width = this.width * NN, eN.height = this.height * nN, this
      }
      clone() {
        return new tN(this.x, this.y, this.width, this.height)
      }
    }
  },
  58012: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(44771),
      uN = eN(41263),
      KN = eN(41365);
    class HN {
      constructor(NN, nN, eN, tN) {
        this.name = NN, this.worldAxisForNormal = nN, this.worldAxisForFileX = eN, this.worldAxisForFileY = tN
      }
    }
    class FN {
      static _NearestPow2Floor(NN) {
        return NN <= 1 ? 1 : 1 << Math.floor(Math.log2(NN))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(NN) {
        if (!NN.isCube) return null;
        NN.UW()?.zB().flushFramebuffer();
        const nN = NN.getSize().width,
          eN = NN._sphericalPolynomialTargetSize,
          tN = eN > 0 ? this._NearestPow2Floor(eN) : 0,
          ON = !NN.noMipmap && !0 === NN._texture?.generateMipMaps,
          VN = tN > 0 && tN < nN && ON,
          uN = VN ? Math.max(0, Math.round(Math.log2(nN / tN))) : 0,
          KN = VN ? Math.max(1, Math.floor(nN / Math.pow(2, uN))) : nN,
          HN = NN.readPixels(0, uN, void 0, !1),
          FN = NN.readPixels(1, uN, void 0, !1);
        let fN, rN;
        NN.isRenderTarget ? (fN = NN.readPixels(3, uN, void 0, !1), rN = NN.readPixels(2, uN, void 0, !1)) : (fN = NN.readPixels(2, uN, void 0, !1), rN = NN.readPixels(3, uN, void 0, !1));
        const dN = NN.readPixels(4, uN, void 0, !1),
          LN = NN.readPixels(5, uN, void 0, !1),
          BN = NN.gammaSpace,
          jN = tN > 0 && tN < nN && !VN;
        return new Promise((NN => {
          Promise.all([FN, HN, fN, rN, dN, LN]).then((eN => {
            let [ON, VN, uN, HN, FN, fN] = eN, rN = KN;
            if (jN) {
              const NN = 4;
              ON = this._DownsampleFace(ON, nN, tN, NN), VN = this._DownsampleFace(VN, nN, tN, NN), uN = this._DownsampleFace(uN, nN, tN, NN), HN = this._DownsampleFace(HN, nN, tN, NN), FN = this._DownsampleFace(FN, nN, tN, NN), fN = this._DownsampleFace(fN, nN, tN, NN), rN = tN
            }
            const dN = {
              size: rN,
              right: VN,
              left: ON,
              up: uN,
              down: HN,
              front: FN,
              back: fN,
              format: 5,
              type: ON instanceof Float32Array ? 1 : 0,
              gammaSpace: BN
            };
            NN(this.ConvertCubeMapToSphericalPolynomial(dN))
          }))
        }))
      }
      static _AreaElement(NN, nN) {
        return Math.atan2(NN * nN, Math.sqrt(NN * NN + nN * nN + 1))
      }
      static _DownsampleFace(NN, nN, eN, tN) {
        const ON = NN instanceof Float32Array ? NN : Float32Array.from(NN),
          VN = eN * eN * tN,
          uN = new Float32Array(VN),
          KN = nN / eN,
          HN = 1 / (KN * KN);
        for (let fN = 0; fN < eN; fN++) {
          const NN = Math.floor(fN * KN),
            VN = Math.floor((fN + 1) * KN);
          for (let FN = 0; FN < eN; FN++) {
            const rN = Math.floor(FN * KN),
              dN = Math.floor((FN + 1) * KN),
              LN = (fN * eN + FN) * tN;
            for (let eN = 0; eN < tN; eN++) {
              let KN = 0;
              for (let uN = NN; uN < VN; uN++)
                for (let NN = rN; NN < dN; NN++) KN += ON[(uN * nN + NN) * tN + eN];
              uN[LN + eN] = KN * HN
            }
          }
        }
        if (NN instanceof Float32Array) return uN;
        const FN = new(0, NN.constructor)(VN);
        for (let fN = 0; fN < VN; fN++) FN[fN] = uN[fN] + .5 | 0;
        return FN
      }
      static ConvertCubeMapToSphericalPolynomial(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = nN > 0 ? this._NearestPow2Floor(nN) : 0;
        if (eN > 0 && NN.size > eN) {
          const nN = 5 === NN.format ? 4 : 3,
            tN = ["right", "left", "up", "down", "front", "back"],
            ON = {};
          for (const VN of tN) ON[VN] = this._DownsampleFace(NN[VN], NN.size, eN, nN);
          NN = {
            ...NN,
            ...ON,
            size: eN
          }
        }
        const tN = new VN.e;
        let HN = 0;
        const FN = 2 / NN.size,
          fN = FN,
          rN = .5 * FN,
          dN = rN - 1;
        for (let VN = 0; VN < 6; VN++) {
          const nN = this._FileFaces[VN],
            eN = NN[nN.name];
          let LN = dN;
          const BN = 5 === NN.format ? 4 : 3;
          for (let VN = 0; VN < NN.size; VN++) {
            let jN = dN;
            for (let fN = 0; fN < NN.size; fN++) {
              const dN = nN.worldAxisForFileX.scale(jN).add(nN.worldAxisForFileY.scale(LN)).add(nN.worldAxisForNormal);
              dN.normalize();
              const TN = this._AreaElement(jN - rN, LN - rN) - this._AreaElement(jN - rN, LN + rN) - this._AreaElement(jN + rN, LN - rN) + this._AreaElement(jN + rN, LN + rN);
              let hN = eN[VN * NN.size * BN + fN * BN + 0],
                RN = eN[VN * NN.size * BN + fN * BN + 1],
                XN = eN[VN * NN.size * BN + fN * BN + 2];
              isNaN(hN) && (hN = 0), isNaN(RN) && (RN = 0), isNaN(XN) && (XN = 0), 0 === NN.type && (hN /= 255, RN /= 255, XN /= 255), NN.gammaSpace && (hN = Math.pow((0, ON.Clamp)(hN), uN.k), RN = Math.pow((0, ON.Clamp)(RN), uN.k), XN = Math.pow((0, ON.Clamp)(XN), uN.k));
              const YN = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const NN = Math.max(hN, RN, XN);
                if (NN > YN) {
                  const nN = YN / NN;
                  hN *= nN, RN *= nN, XN *= nN
                }
              } else hN = (0, ON.Clamp)(hN, 0, YN), RN = (0, ON.Clamp)(RN, 0, YN), XN = (0, ON.Clamp)(XN, 0, YN);
              const gN = new KN.d(hN, RN, XN);
              tN.addLight(dN, gN, TN), HN += TN, jN += FN
            }
            LN += fN
          }
        }
        const LN = 6 * (4 * Math.PI) / 6 / HN;
        return tN.scaleInPlace(LN), tN.convertIncidentRadianceToIrradiance(), tN.convertIrradianceToLambertianRadiance(), VN.i.FromHarmonics(tN)
      }
    }
    FN._FileFaces = [new HN("right", new tN.q(1, 0, 0), new tN.q(0, 0, -1), new tN.q(0, -1, 0)), new HN("left", new tN.q(-1, 0, 0), new tN.q(0, 0, 1), new tN.q(0, -1, 0)), new HN("up", new tN.q(0, 1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, 1)), new HN("down", new tN.q(0, -1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, -1)), new HN("front", new tN.q(0, 0, 1), new tN.q(1, 0, 0), new tN.q(0, -1, 0)), new HN("back", new tN.q(0, 0, -1), new tN.q(-1, 0, 0), new tN.q(0, -1, 0))], FN.MAX_HDRI_VALUE = 4096, FN.PRESERVE_CLAMPED_COLORS = !1
  },
  57879: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN.i,
      g: () => tN.t
    });
    var tN = eN(44810);
    (0, tN.w)()
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  58038: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(58031),
      ON = eN(58041);
    class VN {
      static ExpandRGBDTexture(NN) {
        const nN = NN._texture;
        if (!nN || !NN.isRGBD) return;
        const ON = nN.zB(),
          VN = ON.getCaps(),
          uN = nN.isReady;
        let KN = !1;
        VN.textureHalfFloatRender && VN.textureHalfFloatLinearFiltering ? (KN = !0, nN.type = 2) : VN.textureFloatRender && VN.textureFloatLinearFiltering && (KN = !0, nN.type = 1), KN && (nN.isReady = !1, nN._isRGBD = !1, nN.invertY = !1);
        const HN = async () => {
          const VN = ON.isWebGPU,
            uN = VN ? 1 : 0;
          nN.isReady = !1, VN ? await eN.e(708).then((() => eN(68682))) : await eN.e(690).then((() => eN(68686)));
          const KN = new tN.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ON, !1, void 0, nN.type, void 0, null, !1, void 0, uN);
          KN.externalTextureSamplerBinding = !0;
          const HN = ON.createRenderTargetTexture(nN.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: nN.samplingMode,
            type: nN.type,
            format: 5
          });
          KN.onEffectCreatedObservable.addOnce((eN => {
            eN.executeWhenCompiled((() => {
              KN.onApply = NN => {
                NN._bindTexture("textureSampler", nN), NN.setFloat2("scale", 1, 1)
              }, NN.UW()?.postProcessManager.directRender([KN], HN, !0), ON.restoreDefaultFramebuffer(), ON._releaseTexture(nN), KN && KN.dispose(), HN._swapAndDie(nN), nN.isReady = !0
            }))
          }))
        };
        KN && (uN ? HN() : NN.onLoadObservable.addOnce(HN))
      }
      static async EncodeTextureToRGBD(NN, nN) {
        let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return nN.zB().isWebGPU ? await eN.e(709).then((() => eN(68697))) : await eN.e(691).then((() => eN(68691))), await (0, ON.c)("rgbdEncode", NN, nN, tN, 1, 5)
      }
    }
  },
  68490: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AsyncLoop: () => tN.e,
      RegisterTools: () => tN.h,
      Tools: () => tN.l,
      className: () => tN.n
    });
    var tN = eN(44874);
    (0, tN.h)()
  },
  58077: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    class tN {
      constructor(NN) {
        this._pendingActions = new Array, this._workerInfos = NN.map((NN => ({
          workerPromise: Promise.resolve(NN),
          idle: !0
        })))
      }
      dispose() {
        for (const NN of this._workerInfos) NN.workerPromise.then((NN => {
          NN.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(NN) {
        this._executeOnIdleWorker(NN) || this._pendingActions.push(NN)
      }
      _executeOnIdleWorker(NN) {
        for (const nN of this._workerInfos)
          if (nN.idle) return this._execute(nN, NN), !0;
        return !1
      }
      _execute(NN, nN) {
        NN.idle = !1, NN.workerPromise.then((eN => {
          nN(eN, (() => {
            const nN = this._pendingActions.shift();
            nN ? this._execute(NN, nN) : NN.idle = !0
          }))
        }))
      }
    }
    class ON extends tN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON.DefaultOptions;
        super([]), this._maxWorkers = NN, this._createWorkerAsync = nN, this._options = eN
      }
      push(NN) {
        if (!this._executeOnIdleWorker(NN))
          if (this._workerInfos.length < this._maxWorkers) {
            const nN = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(nN), this._execute(nN, NN)
          } else this._pendingActions.push(NN)
      }
      _execute(NN, nN) {
        NN.timeoutId && (clearTimeout(NN.timeoutId), delete NN.timeoutId), super._execute(NN, ((eN, tN) => {
          nN(eN, (() => {
            tN(), NN.idle && (NN.timeoutId = setTimeout((() => {
              NN.workerPromise.then((NN => {
                NN.terminate()
              }));
              const nN = this._workerInfos.indexOf(NN); - 1 !== nN && this._workerInfos.splice(nN, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ON.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68534: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AbstractThreeMfSerializer: () => WK,
      BVHExporter: () => cu,
      ContentTypeFileName: () => hK,
      DefaultXmlSerializerFormatOptions: () => au,
      DefaultXmlSerializerNumberOptions: () => xu,
      EXT_lights_area: () => YO,
      EXT_mesh_gpu_instancing: () => Ut,
      EXT_texture_avif: () => Hu,
      EXT_texture_webp: () => Ou,
      GLTF2Export: () => It,
      GLTFData: () => FN,
      GetXmlFieldMeta: () => Su,
      GetXmlName: () => ku,
      IsQualifiedName: () => ou,
      KHR_draco_mesh_compression: () => nO,
      KHR_interactivity: () => LO,
      KHR_lights_punctual: () => FO,
      KHR_materials_anisotropy: () => wO,
      KHR_materials_clearcoat: () => cO,
      KHR_materials_coat: () => pO,
      KHR_materials_diffuse_roughness: () => kV,
      KHR_materials_diffuse_transmission: () => QO,
      KHR_materials_dispersion: () => PO,
      KHR_materials_emissive_strength: () => zO,
      KHR_materials_fuzz: () => BV,
      KHR_materials_ior: () => nV,
      KHR_materials_iridescence: () => VV,
      KHR_materials_openpbr: () => xV,
      KHR_materials_sheen: () => FV,
      KHR_materials_specular: () => RV,
      KHR_materials_transmission: () => JV,
      KHR_materials_unlit: () => GV,
      KHR_materials_volume: () => yV,
      KHR_materials_volume_scatter: () => pV,
      KHR_texture_basisu: () => Nu,
      KHR_texture_transform: () => mV,
      Known3mfRelationshipTypes: () => RK,
      KnownI3mfContentType: () => dK,
      Matrix3d: () => wK,
      MatrixFormatter: () => ZK,
      ModelFileName: () => jK,
      NumberFormatter: () => mu,
      OBJExport: () => uN,
      Object3dDirName: () => BK,
      OpenXmlContentTypesNamespace: () => fK,
      OpenXmlRelationshipsNamespace: () => rK,
      RegisterEXT_lights_area: () => JO,
      RegisterEXT_mesh_gpu_instancing: () => lt,
      RegisterEXT_texture_avif: () => fu,
      RegisterEXT_texture_webp: () => uu,
      RegisterKHR_draco_mesh_compression: () => tO,
      RegisterKHR_interactivity: () => jO,
      RegisterKHR_lights_punctual: () => rO,
      RegisterKHR_materials_anisotropy: () => bO,
      RegisterKHR_materials_clearcoat: () => yO,
      RegisterKHR_materials_coat: () => IO,
      RegisterKHR_materials_diffuse_roughness: () => QV,
      RegisterKHR_materials_diffuse_transmission: () => xO,
      RegisterKHR_materials_dispersion: () => mO,
      RegisterKHR_materials_emissive_strength: () => AO,
      RegisterKHR_materials_fuzz: () => TV,
      RegisterKHR_materials_ior: () => tV,
      RegisterKHR_materials_iridescence: () => KV,
      RegisterKHR_materials_openpbr: () => PV,
      RegisterKHR_materials_sheen: () => rV,
      RegisterKHR_materials_specular: () => YV,
      RegisterKHR_materials_transmission: () => wV,
      RegisterKHR_materials_unlit: () => cV,
      RegisterKHR_materials_volume: () => MV,
      RegisterKHR_materials_volume_scatter: () => IV,
      RegisterKHR_texture_basisu: () => eu,
      RegisterKHR_texture_transform: () => zV,
      RelationshipDirName: () => LK,
      RelationshipFileName: () => TK,
      ResolveFormatOptions: () => Eu,
      ResolveNumberOptions: () => Pu,
      STLExport: () => ru,
      ST_ObjectType: () => FK,
      ST_Unit: () => HK,
      StringXmlWriter: () => OK,
      ThreeDimModelNamespace: () => uK,
      ThreeMf: () => zK,
      ThreeMfBase: () => kK,
      ThreeMfBaseMaterials: () => SK,
      ThreeMfBuild: () => UK,
      ThreeMfComponent: () => IK,
      ThreeMfComponents: () => vK,
      ThreeMfComponentsBuilder: () => xK,
      ThreeMfContentType: () => YK,
      ThreeMfContentTypes: () => XK,
      ThreeMfDocument: () => iK,
      ThreeMfDocumentBuilder: () => mK,
      ThreeMfItem: () => QK,
      ThreeMfMaterialBuilder: () => PK,
      ThreeMfMesh: () => yK,
      ThreeMfMeshBuilder: () => aK,
      ThreeMfMeta: () => GK,
      ThreeMfMetadataGroup: () => sK,
      ThreeMfModel: () => bK,
      ThreeMfModelBuilder: () => EK,
      ThreeMfObject: () => oK,
      ThreeMfObjectBuilder: () => lK,
      ThreeMfRelationship: () => JK,
      ThreeMfRelationships: () => gK,
      ThreeMfResources: () => cK,
      ThreeMfSerializer: () => NH,
      ThreeMfSerializerGlobalConfiguration: () => qK,
      ThreeMfTriangle: () => pK,
      ThreeMfTriangles: () => DK,
      ThreeMfVertex: () => MK,
      ThreeMfVertices: () => CK,
      ToQualifiedString: () => lu,
      TokenType: () => eK,
      TriangleSetsNamespace: () => KK,
      USDZExportAsync: () => Gu,
      Utf8XmlWriterToBytes: () => VK,
      XmlAttr: () => vu,
      XmlBuilder: () => tK,
      XmlElem: () => Iu,
      XmlIgnore: () => pu,
      XmlName: () => Du,
      XmlNameToParts: () => Qu,
      XmlSerializer: () => NK,
      _ConvertToGLTFPBRMetallicRoughness: () => se,
      _SolveMetallic: () => Ge,
      __IGLTFExporterExtension: () => KN
    });
    var tN = eN(41252),
      ON = eN(68490),
      VN = eN(45063);
    class uN {
      static OBJ(NN, nN, eN, uN) {
        const KN = [];
        let HN = 1,
          FN = 1;
        nN && (eN || (eN = "mat"), KN.push("mtllib " + eN + ".mtl"));
        for (let fN = 0; fN < NN.length; fN++) {
          const eN = NN[fN],
            rN = eN.name || `mesh${fN}}`;
          KN.push(`o ${rN}`);
          let dN = null;
          if (uN) {
            const NN = eN.computeWorldMatrix(!0);
            dN = new tN.Matrix, NN.invertToRef(dN), eN.bakeTransformIntoVertices(NN)
          }
          if (nN) {
            const NN = eN.material;
            NN && KN.push("usemtl " + NN.id)
          }
          const LN = eN.geometry;
          if (!LN) {
            ON.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const BN = LN.getVerticesData("position"),
            jN = LN.getVerticesData("normal"),
            TN = LN.getVerticesData("uv"),
            hN = LN.WuN();
          let RN = 0,
            XN = 0;
          if (!BN || !hN) {
            ON.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const YN = NN[0].UW().useRightHandedSystem ? 1 : -1;
          for (let NN = 0; NN < BN.length; NN += 3) KN.push("v " + BN[NN] * YN + " " + BN[NN + 1] + " " + BN[NN + 2]), RN++;
          if (null != jN)
            for (let NN = 0; NN < jN.length; NN += 3) KN.push("vn " + jN[NN] * YN + " " + jN[NN + 1] + " " + jN[NN + 2]);
          if (null != TN)
            for (let NN = 0; NN < TN.length; NN += 2) KN.push("vt " + TN[NN] + " " + TN[NN + 1]), XN++;
          const gN = ["", "", ""],
            JN = (eN.material || eN.UW().defaultMaterial)._getEffectiveOrientation(eN),
            [iN, wN] = JN === VN.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let NN = 0; NN < hN.length; NN += 3) {
            const nN = [String(hN[NN] + HN), String(hN[NN + iN] + HN), String(hN[NN + wN] + HN)],
              eN = [String(hN[NN] + FN), String(hN[NN + iN] + FN), String(hN[NN + wN] + FN)],
              tN = nN,
              ON = null != TN ? eN : gN,
              VN = null != jN ? nN : gN;
            KN.push("f " + tN[0] + "/" + ON[0] + "/" + VN[0] + " " + tN[1] + "/" + ON[1] + "/" + VN[1] + " " + tN[2] + "/" + ON[2] + "/" + VN[2])
          }
          uN && dN && eN.bakeTransformIntoVertices(dN), HN += RN, FN += XN
        }
        return KN.join("\n")
      }
      static MTL(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const eN = [],
          tN = NN.material;
        eN.push("newmtl " + nN), eN.push("  Ns " + tN.specularPower.toFixed(4)), eN.push("  Ni 1.5000"), eN.push("  d " + tN.alpha.toFixed(4)), eN.push("  Tr 0.0000"), eN.push("  Tf 1.0000 1.0000 1.0000"), eN.push("  illum 2"), eN.push("  Ka " + tN.ambientColor.r.toFixed(4) + " " + tN.ambientColor.g.toFixed(4) + " " + tN.ambientColor.b.toFixed(4)), eN.push("  Kd " + tN.diffuseColor.r.toFixed(4) + " " + tN.diffuseColor.g.toFixed(4) + " " + tN.diffuseColor.b.toFixed(4)), eN.push("  Ks " + tN.specularColor.r.toFixed(4) + " " + tN.specularColor.g.toFixed(4) + " " + tN.specularColor.b.toFixed(4)), eN.push("  Ke " + tN.emissiveColor.r.toFixed(4) + " " + tN.emissiveColor.g.toFixed(4) + " " + tN.emissiveColor.b.toFixed(4));
        tN.ambientTexture && eN.push("  map_Ka " + tN.ambientTexture.name), tN.diffuseTexture && eN.push("  map_Kd " + tN.diffuseTexture.name), tN.specularTexture && eN.push("  map_Ks " + tN.specularTexture.name), tN.bumpTexture && eN.push("  map_bump -imfchan z " + tN.bumpTexture.name), tN.opacityTexture && eN.push("  map_d " + tN.opacityTexture.name);
        return eN.join("\n")
      }
    }
    var KN = 0,
      HN = eN(57879);
    class FN {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const NN in this.files) {
          const nN = this.files[NN],
            eN = new Blob([nN], {
              type: (0, HN.d)(NN)
            });
          ON.Tools.Download(eN, NN)
        }
      }
    }
    var fN = eN(45878),
      rN = eN(45829),
      dN = eN(57866),
      LN = eN(45836),
      BN = eN(44605),
      jN = eN(41274),
      TN = eN(41361),
      hN = eN(41289);
    const RN = hN.HighestCommonFactor,
      XN = {
        ...hN,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: RN
      };
    var YN = eN(58041),
      gN = eN(45852),
      JN = eN(57819),
      iN = eN(57827),
      wN = eN(58061);
    (0, wN.RegisterDumpTools)();
    var ZN = eN(44781),
      bN = eN(44785),
      GN = eN(42991),
      sN = eN(44880),
      cN = eN(45237),
      oN = eN(58038);
    let yN = 0;
    const CN = (NN, nN, eN, tN) => {
        if (!NN[eN]) {
          const ON = NN.useDelayedTextureLoading;
          NN.useDelayedTextureLoading = !1;
          const VN = NN._blockEntityCollection;
          NN._blockEntityCollection = !1;
          const uN = cN.d.CreateFromBase64String(nN, tN + yN++, NN, !0, !1, cN.d.BILINEAR_SAMPLINGMODE);
          NN._blockEntityCollection = VN;
          const KN = NN.zB().getLoadedTexturesCache(),
            HN = KN.indexOf(uN.getInternalTexture()); - 1 !== HN && KN.splice(HN, 1), uN.isRGBD = !0, uN.wrapU = cN.d.CLAMP_ADDRESSMODE, uN.wrapV = cN.d.CLAMP_ADDRESSMODE, NN[eN] = uN, NN.useDelayedTextureLoading = ON, oN.c.ExpandRGBDTexture(uN);
          const FN = NN.zB().WB.add((() => {
            uN.isRGBD = !0;
            const nN = NN.onBeforeRenderObservable.add((() => {
              uN.isReady() && (NN.onBeforeRenderObservable.remove(nN), oN.c.ExpandRGBDTexture(uN))
            }))
          }));
          NN.xW.add((() => {
            NN.zB().WB.remove(FN)
          }))
        }
        return NN[eN]
      },
      MN = NN => CN(NN, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      DN = NN => CN(NN, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      pN = NN => CN(NN, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var vN = eN(44867),
      IN = eN(41256),
      SN = eN(44917),
      kN = eN(45061),
      UN = eN(45132);
    class QN extends kN.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let lN = (() => {
      var NN, nN, eN, tN, ON, VN, uN, KN, HN, FN;
      let fN, rN, dN, LN, BN, jN, TN, hN, RN, XN = UN.b,
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [];
      return NN = class extends XN {
        get useEnergyConservation() {
          return (0, ZN.b)(this, nN, "f")
        }
        set useEnergyConservation(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, ZN.b)(this, eN, "f")
        }
        set useSmithVisibilityHeightCorrelated(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get useSphericalHarmonics() {
          return (0, ZN.b)(this, tN, "f")
        }
        set useSphericalHarmonics(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, ZN.b)(this, ON, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(NN) {
          (0, ZN.f)(this, ON, NN, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, ZN.b)(this, VN, "f")
        }
        set mixIblRadianceWithIrradiance(NN) {
          (0, ZN.f)(this, VN, NN, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, ZN.b)(this, uN, "f")
        }
        set useLegacySpecularEnergyConservation(NN) {
          (0, ZN.f)(this, uN, NN, "f")
        }
        get baseDiffuseModel() {
          return (0, ZN.b)(this, KN, "f")
        }
        set baseDiffuseModel(NN) {
          (0, ZN.f)(this, KN, NN, "f")
        }
        get dielectricSpecularModel() {
          return (0, ZN.b)(this, HN, "f")
        }
        set dielectricSpecularModel(NN) {
          (0, ZN.f)(this, HN, NN, "f")
        }
        get conductorSpecularModel() {
          return (0, ZN.b)(this, FN, "f")
        }
        set conductorSpecularModel(NN) {
          (0, ZN.f)(this, FN, NN, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(fN) {
          let rN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(fN, "PBRBRDF", 90, new QN, rN), this._useEnergyConservation = NN.DEFAULT_USE_ENERGY_CONSERVATION, nN.set(this, (0, ZN.m)(this, YN, NN.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, ZN.m)(this, gN), NN.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), eN.set(this, (0, ZN.m)(this, JN, NN.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, ZN.m)(this, iN), NN.DEFAULT_USE_SPHERICAL_HARMONICS), tN.set(this, (0, ZN.m)(this, wN, NN.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, ZN.m)(this, GN), NN.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), ON.set(this, (0, ZN.m)(this, sN, NN.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, ZN.m)(this, cN), NN.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), VN.set(this, (0, ZN.m)(this, oN, NN.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, ZN.m)(this, yN), NN.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), uN.set(this, (0, ZN.m)(this, CN, NN.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, ZN.m)(this, MN), NN.DEFAULT_DIFFUSE_MODEL), KN.set(this, (0, ZN.m)(this, DN, NN.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, ZN.m)(this, pN), NN.DEFAULT_DIELECTRIC_SPECULAR_MODEL), HN.set(this, (0, ZN.m)(this, vN, NN.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, ZN.m)(this, IN), NN.DEFAULT_CONDUCTOR_SPECULAR_MODEL), FN.set(this, (0, ZN.m)(this, SN, NN.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, ZN.m)(this, kN), this._internalMarkAllSubMeshesAsMiscDirty = fN._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(NN) {
          NN.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, NN.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, NN.SPHERICAL_HARMONICS = this._useSphericalHarmonics, NN.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, NN.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, NN.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, NN.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, NN.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, NN.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, ON = new WeakMap, VN = new WeakMap, uN = new WeakMap, KN = new WeakMap, HN = new WeakMap, FN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(XN[Symbol.metadata] ?? null) : void 0;
        fN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], rN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], dN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], LN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], BN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], jN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], TN = [(0, bN.A)("baseDiffuseModel"), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], hN = [(0, bN.A)("dielectricSpecularModel"), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], RN = [(0, bN.A)("conductorSpecularModel"), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], (0, ZN.i)(NN, null, fN, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: NN => "useEnergyConservation" in NN,
            get: NN => NN.useEnergyConservation,
            set: (NN, nN) => {
              NN.useEnergyConservation = nN
            }
          },
          metadata: nN
        }, YN, gN), (0, ZN.i)(NN, null, rN, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: NN => "useSmithVisibilityHeightCorrelated" in NN,
            get: NN => NN.useSmithVisibilityHeightCorrelated,
            set: (NN, nN) => {
              NN.useSmithVisibilityHeightCorrelated = nN
            }
          },
          metadata: nN
        }, JN, iN), (0, ZN.i)(NN, null, dN, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: NN => "useSphericalHarmonics" in NN,
            get: NN => NN.useSphericalHarmonics,
            set: (NN, nN) => {
              NN.useSphericalHarmonics = nN
            }
          },
          metadata: nN
        }, wN, GN), (0, ZN.i)(NN, null, LN, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: NN => "useSpecularGlossinessInputEnergyConservation" in NN,
            get: NN => NN.useSpecularGlossinessInputEnergyConservation,
            set: (NN, nN) => {
              NN.useSpecularGlossinessInputEnergyConservation = nN
            }
          },
          metadata: nN
        }, sN, cN), (0, ZN.i)(NN, null, BN, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: NN => "mixIblRadianceWithIrradiance" in NN,
            get: NN => NN.mixIblRadianceWithIrradiance,
            set: (NN, nN) => {
              NN.mixIblRadianceWithIrradiance = nN
            }
          },
          metadata: nN
        }, oN, yN), (0, ZN.i)(NN, null, jN, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: NN => "useLegacySpecularEnergyConservation" in NN,
            get: NN => NN.useLegacySpecularEnergyConservation,
            set: (NN, nN) => {
              NN.useLegacySpecularEnergyConservation = nN
            }
          },
          metadata: nN
        }, CN, MN), (0, ZN.i)(NN, null, TN, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: NN => "baseDiffuseModel" in NN,
            get: NN => NN.baseDiffuseModel,
            set: (NN, nN) => {
              NN.baseDiffuseModel = nN
            }
          },
          metadata: nN
        }, DN, pN), (0, ZN.i)(NN, null, hN, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: NN => "dielectricSpecularModel" in NN,
            get: NN => NN.dielectricSpecularModel,
            set: (NN, nN) => {
              NN.dielectricSpecularModel = nN
            }
          },
          metadata: nN
        }, vN, IN), (0, ZN.i)(NN, null, RN, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: NN => "conductorSpecularModel" in NN,
            get: NN => NN.conductorSpecularModel,
            set: (NN, nN) => {
              NN.conductorSpecularModel = nN
            }
          },
          metadata: nN
        }, SN, kN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN.DEFAULT_USE_ENERGY_CONSERVATION = !0, NN.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, NN.DEFAULT_USE_SPHERICAL_HARMONICS = !0, NN.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, NN.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, NN.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, NN.DEFAULT_DIFFUSE_MODEL = 0, NN.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, NN.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, NN
    })();
    var xN = eN(45052),
      aN = eN(41365),
      PN = eN(45058),
      EN = eN(44883),
      mN = eN(45120),
      WN = eN(45114),
      zN = eN(45126),
      qN = eN(45104);
    class AN extends kN.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let Nn = (() => {
      var NN, nN, eN, tN, ON, VN, uN, KN, HN, FN;
      let fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN = UN.b,
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        QN = [],
        lN = [],
        xN = [],
        PN = [],
        EN = [],
        mN = [],
        zN = [],
        Nn = [],
        nn = [],
        en = [],
        tn = [],
        On = [],
        Vn = [],
        un = [],
        Kn = [];
      return NN = class extends wN {
        get isEnabled() {
          return (0, ZN.b)(this, nN, "f")
        }
        set isEnabled(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get indexOfRefraction() {
          return (0, ZN.b)(this, eN, "f")
        }
        set indexOfRefraction(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get texture() {
          return (0, ZN.b)(this, tN, "f")
        }
        set texture(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ZN.b)(this, ON, "f")
        }
        set useRoughnessFromMainTexture(NN) {
          (0, ZN.f)(this, ON, NN, "f")
        }
        get textureRoughness() {
          return (0, ZN.b)(this, VN, "f")
        }
        set textureRoughness(NN) {
          (0, ZN.f)(this, VN, NN, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, ZN.b)(this, uN, "f")
        }
        set remapF0OnInterfaceChange(NN) {
          (0, ZN.f)(this, uN, NN, "f")
        }
        get bumpTexture() {
          return (0, ZN.b)(this, KN, "f")
        }
        set bumpTexture(NN) {
          (0, ZN.f)(this, KN, NN, "f")
        }
        get isTintEnabled() {
          return (0, ZN.b)(this, HN, "f")
        }
        set isTintEnabled(NN) {
          (0, ZN.f)(this, HN, NN, "f")
        }
        get tintTexture() {
          return (0, ZN.b)(this, FN, "f")
        }
        set tintTexture(NN) {
          (0, ZN.f)(this, FN, NN, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(fN) {
          let rN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(fN, "PBRClearCoat", 100, new AN, rN), this._isEnabled = !1, nN.set(this, (0, ZN.m)(this, GN, !1)), this.intensity = ((0, ZN.m)(this, sN), (0, ZN.m)(this, cN, 1)), this.roughness = ((0, ZN.m)(this, oN), (0, ZN.m)(this, yN, 0)), this._indexOfRefraction = ((0, ZN.m)(this, CN), NN._DefaultIndexOfRefraction), eN.set(this, (0, ZN.m)(this, MN, NN._DefaultIndexOfRefraction)), this._texture = ((0, ZN.m)(this, DN), null), tN.set(this, (0, ZN.m)(this, pN, null)), this._useRoughnessFromMainTexture = ((0, ZN.m)(this, vN), !0), ON.set(this, (0, ZN.m)(this, IN, !0)), this._textureRoughness = ((0, ZN.m)(this, SN), null), VN.set(this, (0, ZN.m)(this, kN, null)), this._remapF0OnInterfaceChange = ((0, ZN.m)(this, QN), !0), uN.set(this, (0, ZN.m)(this, lN, !0)), this._bumpTexture = ((0, ZN.m)(this, xN), null), KN.set(this, (0, ZN.m)(this, PN, null)), this._isTintEnabled = ((0, ZN.m)(this, EN), !1), HN.set(this, (0, ZN.m)(this, mN, !1)), this.tintColor = ((0, ZN.m)(this, zN), (0, ZN.m)(this, Nn, aN.d.White())), this.tintColorAtDistance = ((0, ZN.m)(this, nn), (0, ZN.m)(this, en, 1)), this.tintThickness = ((0, ZN.m)(this, tn), (0, ZN.m)(this, On, 1)), this._tintTexture = ((0, ZN.m)(this, Vn), null), FN.set(this, (0, ZN.m)(this, un, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZN.m)(this, Kn), this._internalMarkAllSubMeshesAsTexturesDirty = fN._dirtyCallbacks[1]
        }
        isReadyForSubMesh(NN, nN, eN) {
          if (!this._isEnabled) return !0;
          const tN = this._material._disableBumpMap;
          if (NN._areTexturesDirty && nN.texturesEnabled) {
            if (this._texture && WN.d.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && WN.d.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (eN.getCaps().standardDerivatives && this._bumpTexture && WN.d.ClearCoatBumpTextureEnabled && !tN && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && WN.d.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(nN, eN) {
          this._isEnabled ? (nN.CLEARCOAT = !0, nN.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, nN.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, nN._areTexturesDirty && eN.texturesEnabled && (this._texture && WN.d.ClearCoatTextureEnabled ? (0, qN.gb)(this._texture, nN, "CLEARCOAT_TEXTURE") : nN.CLEARCOAT_TEXTURE = !1, this._textureRoughness && WN.d.ClearCoatTextureEnabled ? (0, qN.gb)(this._textureRoughness, nN, "CLEARCOAT_TEXTURE_ROUGHNESS") : nN.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && WN.d.ClearCoatBumpTextureEnabled ? (0, qN.gb)(this._bumpTexture, nN, "CLEARCOAT_BUMP") : nN.CLEARCOAT_BUMP = !1, nN.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === NN._DefaultIndexOfRefraction, this._isTintEnabled ? (nN.CLEARCOAT_TINT = !0, this._tintTexture && WN.d.ClearCoatTintTextureEnabled ? ((0, qN.gb)(this._tintTexture, nN, "CLEARCOAT_TINT_TEXTURE"), nN.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : nN.CLEARCOAT_TINT_TEXTURE = !1) : (nN.CLEARCOAT_TINT = !1, nN.CLEARCOAT_TINT_TEXTURE = !1))) : (nN.CLEARCOAT = !1, nN.CLEARCOAT_TEXTURE = !1, nN.CLEARCOAT_TEXTURE_ROUGHNESS = !1, nN.CLEARCOAT_BUMP = !1, nN.CLEARCOAT_TINT = !1, nN.CLEARCOAT_TINT_TEXTURE = !1, nN.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, nN.CLEARCOAT_DEFAULTIOR = !1, nN.CLEARCOAT_TEXTUREDIRECTUV = 0, nN.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, nN.CLEARCOAT_BUMPDIRECTUV = 0, nN.CLEARCOAT_REMAP_F0 = !1, nN.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, nN.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(NN, nN, eN, tN) {
          if (!this._isEnabled) return;
          const ON = tN.materialDefines,
            VN = this._material.isFrozen,
            uN = this._material._disableBumpMap,
            KN = this._material._invertNormalMapX,
            HN = this._material._invertNormalMapY;
          if (!NN.useUbo || !VN || !NN.isSync) {
            (this._texture || this._textureRoughness) && WN.d.ClearCoatTextureEnabled && (NN.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, qN.E)(this._texture, NN, "clearCoat"), this._textureRoughness && !ON.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, qN.E)(this._textureRoughness, NN, "clearCoatRoughness")), this._bumpTexture && eN.getCaps().standardDerivatives && WN.d.ClearCoatTextureEnabled && !uN && (NN.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, qN.E)(this._bumpTexture, NN, "clearCoatBump"), nN._mirroredCameraPosition ? NN.updateFloat2("vClearCoatTangentSpaceParams", KN ? 1 : -1, HN ? 1 : -1) : NN.updateFloat2("vClearCoatTangentSpaceParams", KN ? -1 : 1, HN ? -1 : 1)), this._tintTexture && WN.d.ClearCoatTintTextureEnabled && (NN.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, qN.E)(this._tintTexture, NN, "clearCoatTint")), NN.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const tN = 1 - this._indexOfRefraction,
              VN = 1 + this._indexOfRefraction,
              FN = Math.pow(-tN / VN, 2),
              fN = 1 / this._indexOfRefraction;
            NN.updateFloat4("vClearCoatRefractionParams", FN, fN, tN, VN), this._isTintEnabled && (NN.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), NN.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          nN.texturesEnabled && (this._texture && WN.d.ClearCoatTextureEnabled && NN.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !ON.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && WN.d.ClearCoatTextureEnabled && NN.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && eN.getCaps().standardDerivatives && WN.d.ClearCoatBumpTextureEnabled && !uN && NN.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && WN.d.ClearCoatTintTextureEnabled && NN.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(NN) {
          return this._texture === NN || (this._textureRoughness === NN || (this._bumpTexture === NN || this._tintTexture === NN))
        }
        getActiveTextures(NN) {
          this._texture && NN.push(this._texture), this._textureRoughness && NN.push(this._textureRoughness), this._bumpTexture && NN.push(this._bumpTexture), this._tintTexture && NN.push(this._tintTexture)
        }
        getAnimatables(NN) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && NN.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && NN.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && NN.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && NN.push(this._tintTexture)
        }
        dispose(NN) {
          NN && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(NN, nN, eN) {
          return NN.CLEARCOAT_BUMP && nN.addFallback(eN++, "CLEARCOAT_BUMP"), NN.CLEARCOAT_TINT && nN.addFallback(eN++, "CLEARCOAT_TINT"), NN.CLEARCOAT && nN.addFallback(eN++, "CLEARCOAT"), eN
        }
        getSamplers(NN) {
          NN.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, ON = new WeakMap, VN = new WeakMap, uN = new WeakMap, KN = new WeakMap, HN = new WeakMap, FN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(wN[Symbol.metadata] ?? null) : void 0;
        fN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], rN = [(0, bN.A)()], dN = [(0, bN.A)()], LN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], BN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], jN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], TN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], hN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], RN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], XN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], YN = [(0, bN.h)()], gN = [(0, bN.A)()], JN = [(0, bN.A)()], iN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], (0, ZN.i)(NN, null, fN, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: nN
        }, GN, sN), (0, ZN.i)(NN, null, LN, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: NN => "indexOfRefraction" in NN,
            get: NN => NN.indexOfRefraction,
            set: (NN, nN) => {
              NN.indexOfRefraction = nN
            }
          },
          metadata: nN
        }, MN, DN), (0, ZN.i)(NN, null, BN, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: NN => "texture" in NN,
            get: NN => NN.texture,
            set: (NN, nN) => {
              NN.texture = nN
            }
          },
          metadata: nN
        }, pN, vN), (0, ZN.i)(NN, null, jN, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRoughnessFromMainTexture" in NN,
            get: NN => NN.useRoughnessFromMainTexture,
            set: (NN, nN) => {
              NN.useRoughnessFromMainTexture = nN
            }
          },
          metadata: nN
        }, IN, SN), (0, ZN.i)(NN, null, TN, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "textureRoughness" in NN,
            get: NN => NN.textureRoughness,
            set: (NN, nN) => {
              NN.textureRoughness = nN
            }
          },
          metadata: nN
        }, kN, QN), (0, ZN.i)(NN, null, hN, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: NN => "remapF0OnInterfaceChange" in NN,
            get: NN => NN.remapF0OnInterfaceChange,
            set: (NN, nN) => {
              NN.remapF0OnInterfaceChange = nN
            }
          },
          metadata: nN
        }, lN, xN), (0, ZN.i)(NN, null, RN, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "bumpTexture" in NN,
            get: NN => NN.bumpTexture,
            set: (NN, nN) => {
              NN.bumpTexture = nN
            }
          },
          metadata: nN
        }, PN, EN), (0, ZN.i)(NN, null, XN, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isTintEnabled" in NN,
            get: NN => NN.isTintEnabled,
            set: (NN, nN) => {
              NN.isTintEnabled = nN
            }
          },
          metadata: nN
        }, mN, zN), (0, ZN.i)(NN, null, iN, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintTexture" in NN,
            get: NN => NN.tintTexture,
            set: (NN, nN) => {
              NN.tintTexture = nN
            }
          },
          metadata: nN
        }, un, Kn), (0, ZN.i)(null, null, rN, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensity" in NN,
            get: NN => NN.intensity,
            set: (NN, nN) => {
              NN.intensity = nN
            }
          },
          metadata: nN
        }, cN, oN), (0, ZN.i)(null, null, dN, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "roughness" in NN,
            get: NN => NN.roughness,
            set: (NN, nN) => {
              NN.roughness = nN
            }
          },
          metadata: nN
        }, yN, CN), (0, ZN.i)(null, null, YN, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintColor" in NN,
            get: NN => NN.tintColor,
            set: (NN, nN) => {
              NN.tintColor = nN
            }
          },
          metadata: nN
        }, Nn, nn), (0, ZN.i)(null, null, gN, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintColorAtDistance" in NN,
            get: NN => NN.tintColorAtDistance,
            set: (NN, nN) => {
              NN.tintColorAtDistance = nN
            }
          },
          metadata: nN
        }, en, tn), (0, ZN.i)(null, null, JN, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintThickness" in NN,
            get: NN => NN.tintThickness,
            set: (NN, nN) => {
              NN.tintThickness = nN
            }
          },
          metadata: nN
        }, On, Vn), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN._DefaultIndexOfRefraction = 1.5, NN
    })();
    class nn extends kN.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let en = (() => {
      var NN, nN, eN, tN;
      let ON, VN, uN, KN, HN, FN, fN, rN = UN.b,
        dN = [],
        LN = [],
        BN = [],
        jN = [],
        TN = [],
        hN = [],
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        GN = [];
      return NN = class extends rN {
        get isEnabled() {
          return (0, ZN.b)(this, nN, "f")
        }
        set isEnabled(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get texture() {
          return (0, ZN.b)(this, eN, "f")
        }
        set texture(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get thicknessTexture() {
          return (0, ZN.b)(this, tN, "f")
        }
        set thicknessTexture(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ON) {
          let VN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ON, "PBRIridescence", 110, new nn, VN), this._isEnabled = !1, nN.set(this, (0, ZN.m)(this, dN, !1)), this.intensity = ((0, ZN.m)(this, LN), (0, ZN.m)(this, BN, 1)), this.minimumThickness = ((0, ZN.m)(this, jN), (0, ZN.m)(this, TN, NN._DefaultMinimumThickness)), this.maximumThickness = ((0, ZN.m)(this, hN), (0, ZN.m)(this, RN, NN._DefaultMaximumThickness)), this.indexOfRefraction = ((0, ZN.m)(this, XN), (0, ZN.m)(this, YN, NN._DefaultIndexOfRefraction)), this._texture = ((0, ZN.m)(this, gN), null), eN.set(this, (0, ZN.m)(this, JN, null)), this._thicknessTexture = ((0, ZN.m)(this, iN), null), tN.set(this, (0, ZN.m)(this, wN, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZN.m)(this, GN), this._internalMarkAllSubMeshesAsTexturesDirty = ON._dirtyCallbacks[1]
        }
        isReadyForSubMesh(NN, nN) {
          if (!this._isEnabled) return !0;
          if (NN._areTexturesDirty && nN.texturesEnabled) {
            if (this._texture && WN.d.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && WN.d.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(NN, nN) {
          this._isEnabled ? (NN.IRIDESCENCE = !0, NN._areTexturesDirty && nN.texturesEnabled && (this._texture && WN.d.IridescenceTextureEnabled ? (0, qN.gb)(this._texture, NN, "IRIDESCENCE_TEXTURE") : NN.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && WN.d.IridescenceTextureEnabled ? (0, qN.gb)(this._thicknessTexture, NN, "IRIDESCENCE_THICKNESS_TEXTURE") : NN.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (NN.IRIDESCENCE = !1, NN.IRIDESCENCE_TEXTURE = !1, NN.IRIDESCENCE_THICKNESS_TEXTURE = !1, NN.IRIDESCENCE_TEXTUREDIRECTUV = 0, NN.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(NN, nN) {
          if (!this._isEnabled) return;
          const eN = this._material.isFrozen;
          NN.useUbo && eN && NN.isSync || ((this._texture || this._thicknessTexture) && WN.d.IridescenceTextureEnabled && (NN.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, qN.E)(this._texture, NN, "iridescence"), this._thicknessTexture && (0, qN.E)(this._thicknessTexture, NN, "iridescenceThickness")), NN.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), nN.texturesEnabled && (this._texture && WN.d.IridescenceTextureEnabled && NN.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && WN.d.IridescenceTextureEnabled && NN.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(NN) {
          return this._texture === NN || this._thicknessTexture === NN
        }
        getActiveTextures(NN) {
          this._texture && NN.push(this._texture), this._thicknessTexture && NN.push(this._thicknessTexture)
        }
        getAnimatables(NN) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && NN.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && NN.push(this._thicknessTexture)
        }
        dispose(NN) {
          NN && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(NN, nN, eN) {
          return NN.IRIDESCENCE && nN.addFallback(eN++, "IRIDESCENCE"), eN
        }
        getSamplers(NN) {
          NN.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(rN[Symbol.metadata] ?? null) : void 0;
        ON = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], VN = [(0, bN.A)()], uN = [(0, bN.A)()], KN = [(0, bN.A)()], HN = [(0, bN.A)()], FN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], fN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], (0, ZN.i)(NN, null, ON, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: nN
        }, dN, LN), (0, ZN.i)(NN, null, FN, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: NN => "texture" in NN,
            get: NN => NN.texture,
            set: (NN, nN) => {
              NN.texture = nN
            }
          },
          metadata: nN
        }, JN, iN), (0, ZN.i)(NN, null, fN, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "thicknessTexture" in NN,
            get: NN => NN.thicknessTexture,
            set: (NN, nN) => {
              NN.thicknessTexture = nN
            }
          },
          metadata: nN
        }, wN, GN), (0, ZN.i)(null, null, VN, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensity" in NN,
            get: NN => NN.intensity,
            set: (NN, nN) => {
              NN.intensity = nN
            }
          },
          metadata: nN
        }, BN, jN), (0, ZN.i)(null, null, uN, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: NN => "minimumThickness" in NN,
            get: NN => NN.minimumThickness,
            set: (NN, nN) => {
              NN.minimumThickness = nN
            }
          },
          metadata: nN
        }, TN, hN), (0, ZN.i)(null, null, KN, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: NN => "maximumThickness" in NN,
            get: NN => NN.maximumThickness,
            set: (NN, nN) => {
              NN.maximumThickness = nN
            }
          },
          metadata: nN
        }, RN, XN), (0, ZN.i)(null, null, HN, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: NN => "indexOfRefraction" in NN,
            get: NN => NN.indexOfRefraction,
            set: (NN, nN) => {
              NN.indexOfRefraction = nN
            }
          },
          metadata: nN
        }, YN, gN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN._DefaultMinimumThickness = 100, NN._DefaultMaximumThickness = 400, NN._DefaultIndexOfRefraction = 1.3, NN
    })();
    class tn extends kN.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let On = (() => {
      var NN, nN, eN, tN;
      let ON, VN, uN, KN, HN, FN = UN.b,
        fN = [],
        rN = [],
        dN = [],
        LN = [],
        BN = [],
        jN = [],
        TN = [],
        hN = [],
        RN = [],
        XN = [];
      return NN = class extends FN {
        get isEnabled() {
          return (0, ZN.b)(this, nN, "f")
        }
        set isEnabled(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        set angle(NN) {
          this.direction.x = Math.cos(NN), this.direction.y = Math.sin(NN)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, ZN.b)(this, eN, "f")
        }
        set texture(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get legacy() {
          return (0, ZN.b)(this, tN, "f")
        }
        set legacy(NN) {
          (0, ZN.f)(this, tN, NN, "f")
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
        constructor(NN) {
          let ON = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(NN, "PBRAnisotropic", 110, new tn, ON), this._isEnabled = !1, nN.set(this, (0, ZN.m)(this, fN, !1)), this.intensity = ((0, ZN.m)(this, rN), (0, ZN.m)(this, dN, 1)), this.direction = ((0, ZN.m)(this, LN), (0, ZN.m)(this, BN, new IN.p(1, 0))), this._texture = ((0, ZN.m)(this, jN), null), eN.set(this, (0, ZN.m)(this, TN, null)), this._legacy = ((0, ZN.m)(this, hN), !1), tN.set(this, (0, ZN.m)(this, RN, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZN.m)(this, XN), this._internalMarkAllSubMeshesAsTexturesDirty = NN._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = NN._dirtyCallbacks[16]
        }
        isReadyForSubMesh(NN, nN) {
          return !this._isEnabled || !(NN._areTexturesDirty && nN.texturesEnabled && this._texture && WN.d.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(NN, nN, eN) {
          this._isEnabled ? (NN.ANISOTROPIC = this._isEnabled, this._isEnabled && !eN.isVerticesDataPresent(SN.i.TangentKind) && (NN._needUVs = !0, NN.MAINUV1 = !0), NN._areTexturesDirty && nN.texturesEnabled && (this._texture && WN.d.AnisotropicTextureEnabled ? (0, qN.gb)(this._texture, NN, "ANISOTROPIC_TEXTURE") : NN.ANISOTROPIC_TEXTURE = !1), NN._areMiscDirty && (NN.ANISOTROPIC_LEGACY = this._legacy)) : (NN.ANISOTROPIC = !1, NN.ANISOTROPIC_TEXTURE = !1, NN.ANISOTROPIC_TEXTUREDIRECTUV = 0, NN.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(NN, nN) {
          if (!this._isEnabled) return;
          const eN = this._material.isFrozen;
          NN.useUbo && eN && NN.isSync || (this._texture && WN.d.AnisotropicTextureEnabled && (NN.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, qN.E)(this._texture, NN, "anisotropy")), NN.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), nN.texturesEnabled && this._texture && WN.d.AnisotropicTextureEnabled && NN.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(NN) {
          return this._texture === NN
        }
        getActiveTextures(NN) {
          this._texture && NN.push(this._texture)
        }
        getAnimatables(NN) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && NN.push(this._texture)
        }
        dispose(NN) {
          NN && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(NN, nN, eN) {
          return NN.ANISOTROPIC && nN.addFallback(eN++, "ANISOTROPIC"), eN
        }
        getSamplers(NN) {
          NN.push("anisotropySampler")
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
        parse(NN, nN, eN) {
          super.parse(NN, nN, eN), void 0 === NN.legacy && (this.legacy = !0)
        }
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(FN[Symbol.metadata] ?? null) : void 0;
        ON = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], VN = [(0, bN.A)()], uN = [(0, bN.v)()], KN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], HN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], (0, ZN.i)(NN, null, ON, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: nN
        }, fN, rN), (0, ZN.i)(NN, null, KN, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: NN => "texture" in NN,
            get: NN => NN.texture,
            set: (NN, nN) => {
              NN.texture = nN
            }
          },
          metadata: nN
        }, TN, hN), (0, ZN.i)(NN, null, HN, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: NN => "legacy" in NN,
            get: NN => NN.legacy,
            set: (NN, nN) => {
              NN.legacy = nN
            }
          },
          metadata: nN
        }, RN, XN), (0, ZN.i)(null, null, VN, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensity" in NN,
            get: NN => NN.intensity,
            set: (NN, nN) => {
              NN.intensity = nN
            }
          },
          metadata: nN
        }, dN, LN), (0, ZN.i)(null, null, uN, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: NN => "direction" in NN,
            get: NN => NN.direction,
            set: (NN, nN) => {
              NN.direction = nN
            }
          },
          metadata: nN
        }, BN, jN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN
    })();
    class Vn extends kN.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let un = (() => {
      var NN, nN, eN, tN, ON, VN, uN, KN;
      let HN, FN, fN, rN, dN, LN, BN, jN, TN, hN = UN.b,
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [];
      return NN = class extends hN {
        get isEnabled() {
          return (0, ZN.b)(this, nN, "f")
        }
        set isEnabled(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, ZN.b)(this, eN, "f")
        }
        set linkSheenWithAlbedo(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get texture() {
          return (0, ZN.b)(this, tN, "f")
        }
        set texture(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ZN.b)(this, ON, "f")
        }
        set useRoughnessFromMainTexture(NN) {
          (0, ZN.f)(this, ON, NN, "f")
        }
        get roughness() {
          return (0, ZN.b)(this, VN, "f")
        }
        set roughness(NN) {
          (0, ZN.f)(this, VN, NN, "f")
        }
        get textureRoughness() {
          return (0, ZN.b)(this, uN, "f")
        }
        set textureRoughness(NN) {
          (0, ZN.f)(this, uN, NN, "f")
        }
        get albedoScaling() {
          return (0, ZN.b)(this, KN, "f")
        }
        set albedoScaling(NN) {
          (0, ZN.f)(this, KN, NN, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(NN) {
          let HN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(NN, "Sheen", 120, new Vn, HN), this._isEnabled = !1, nN.set(this, (0, ZN.m)(this, RN, !1)), this._linkSheenWithAlbedo = ((0, ZN.m)(this, XN), !1), eN.set(this, (0, ZN.m)(this, YN, !1)), this.intensity = ((0, ZN.m)(this, gN), (0, ZN.m)(this, JN, 1)), this.color = ((0, ZN.m)(this, iN), (0, ZN.m)(this, wN, aN.d.White())), this._texture = ((0, ZN.m)(this, GN), null), tN.set(this, (0, ZN.m)(this, sN, null)), this._useRoughnessFromMainTexture = ((0, ZN.m)(this, cN), !0), ON.set(this, (0, ZN.m)(this, oN, !0)), this._roughness = ((0, ZN.m)(this, yN), null), VN.set(this, (0, ZN.m)(this, CN, null)), this._textureRoughness = ((0, ZN.m)(this, MN), null), uN.set(this, (0, ZN.m)(this, DN, null)), this._albedoScaling = ((0, ZN.m)(this, pN), !1), KN.set(this, (0, ZN.m)(this, vN, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ZN.m)(this, IN), this._internalMarkAllSubMeshesAsTexturesDirty = NN._dirtyCallbacks[1]
        }
        isReadyForSubMesh(NN, nN) {
          if (!this._isEnabled) return !0;
          if (NN._areTexturesDirty && nN.texturesEnabled) {
            if (this._texture && WN.d.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && WN.d.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(NN, nN) {
          this._isEnabled ? (NN.SHEEN = !0, NN.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, NN.SHEEN_ROUGHNESS = null !== this._roughness, NN.SHEEN_ALBEDOSCALING = this._albedoScaling, NN.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, NN._areTexturesDirty && nN.texturesEnabled && (this._texture && WN.d.SheenTextureEnabled ? ((0, qN.gb)(this._texture, NN, "SHEEN_TEXTURE"), NN.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : NN.SHEEN_TEXTURE = !1, this._textureRoughness && WN.d.SheenTextureEnabled ? (0, qN.gb)(this._textureRoughness, NN, "SHEEN_TEXTURE_ROUGHNESS") : NN.SHEEN_TEXTURE_ROUGHNESS = !1)) : (NN.SHEEN = !1, NN.SHEEN_TEXTURE = !1, NN.SHEEN_TEXTURE_ROUGHNESS = !1, NN.SHEEN_LINKWITHALBEDO = !1, NN.SHEEN_ROUGHNESS = !1, NN.SHEEN_ALBEDOSCALING = !1, NN.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, NN.SHEEN_GAMMATEXTURE = !1, NN.SHEEN_TEXTUREDIRECTUV = 0, NN.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(NN, nN, eN, tN) {
          if (!this._isEnabled) return;
          const ON = tN.materialDefines,
            VN = this._material.isFrozen;
          NN.useUbo && VN && NN.isSync || ((this._texture || this._textureRoughness) && WN.d.SheenTextureEnabled && (NN.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, qN.E)(this._texture, NN, "sheen"), this._textureRoughness && !ON.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, qN.E)(this._textureRoughness, NN, "sheenRoughness")), NN.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && NN.updateFloat("vSheenRoughness", this._roughness)), nN.texturesEnabled && (this._texture && WN.d.SheenTextureEnabled && NN.setTexture("sheenSampler", this._texture), this._textureRoughness && !ON.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && WN.d.SheenTextureEnabled && NN.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(NN) {
          return this._texture === NN || this._textureRoughness === NN
        }
        getActiveTextures(NN) {
          this._texture && NN.push(this._texture), this._textureRoughness && NN.push(this._textureRoughness)
        }
        getAnimatables(NN) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && NN.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && NN.push(this._textureRoughness)
        }
        dispose(NN) {
          NN && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(NN, nN, eN) {
          return NN.SHEEN && nN.addFallback(eN++, "SHEEN"), eN
        }
        getSamplers(NN) {
          NN.push("sheenSampler", "sheenRoughnessSampler")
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
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, ON = new WeakMap, VN = new WeakMap, uN = new WeakMap, KN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(hN[Symbol.metadata] ?? null) : void 0;
        HN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], FN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], fN = [(0, bN.A)()], rN = [(0, bN.h)()], dN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], LN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], BN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], jN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], TN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], (0, ZN.i)(NN, null, HN, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: nN
        }, RN, XN), (0, ZN.i)(NN, null, FN, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: NN => "linkSheenWithAlbedo" in NN,
            get: NN => NN.linkSheenWithAlbedo,
            set: (NN, nN) => {
              NN.linkSheenWithAlbedo = nN
            }
          },
          metadata: nN
        }, YN, gN), (0, ZN.i)(NN, null, dN, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: NN => "texture" in NN,
            get: NN => NN.texture,
            set: (NN, nN) => {
              NN.texture = nN
            }
          },
          metadata: nN
        }, sN, cN), (0, ZN.i)(NN, null, LN, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRoughnessFromMainTexture" in NN,
            get: NN => NN.useRoughnessFromMainTexture,
            set: (NN, nN) => {
              NN.useRoughnessFromMainTexture = nN
            }
          },
          metadata: nN
        }, oN, yN), (0, ZN.i)(NN, null, BN, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "roughness" in NN,
            get: NN => NN.roughness,
            set: (NN, nN) => {
              NN.roughness = nN
            }
          },
          metadata: nN
        }, CN, MN), (0, ZN.i)(NN, null, jN, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "textureRoughness" in NN,
            get: NN => NN.textureRoughness,
            set: (NN, nN) => {
              NN.textureRoughness = nN
            }
          },
          metadata: nN
        }, DN, pN), (0, ZN.i)(NN, null, TN, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: NN => "albedoScaling" in NN,
            get: NN => NN.albedoScaling,
            set: (NN, nN) => {
              NN.albedoScaling = nN
            }
          },
          metadata: nN
        }, vN, IN), (0, ZN.i)(null, null, fN, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensity" in NN,
            get: NN => NN.intensity,
            set: (NN, nN) => {
              NN.intensity = nN
            }
          },
          metadata: nN
        }, JN, iN), (0, ZN.i)(null, null, rN, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: NN => "color" in NN,
            get: NN => NN.color,
            set: (NN, nN) => {
              NN.color = nN
            }
          },
          metadata: nN
        }, wN, GN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN
    })();
    class Kn extends kN.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let Hn = (() => {
      var NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN;
      let hN, RN, XN, YN, gN, JN, iN, wN, GN, sN, cN, oN, yN, CN, MN, DN, pN, vN, SN, kN, QN, lN, xN, PN, EN, mN, zN, AN, Nn, nn, en = UN.b,
        tn = [],
        On = [],
        Vn = [],
        un = [],
        Hn = [],
        Fn = [],
        fn = [],
        rn = [],
        dn = [],
        Ln = [],
        Bn = [],
        jn = [],
        Tn = [],
        hn = [],
        Rn = [],
        Xn = [],
        Yn = [],
        gn = [],
        Jn = [],
        wn = [],
        Zn = [],
        bn = [],
        Gn = [],
        sn = [],
        cn = [],
        yn = [],
        Cn = [],
        Mn = [],
        Dn = [],
        pn = [],
        vn = [],
        In = [],
        Sn = [],
        kn = [],
        Un = [],
        Qn = [],
        xn = [],
        an = [],
        Pn = [],
        En = [],
        mn = [],
        Wn = [],
        zn = [],
        qn = [],
        An = [],
        Ne = [],
        ne = [],
        ee = [],
        te = [],
        Oe = [],
        Ve = [],
        ue = [],
        Ke = [],
        He = [],
        Fe = [],
        fe = [],
        re = [],
        de = [],
        Le = [],
        Be = [];
      return NN = class extends en {
        get isRefractionEnabled() {
          return (0, ZN.b)(this, nN, "f")
        }
        set isRefractionEnabled(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get isTranslucencyEnabled() {
          return (0, ZN.b)(this, eN, "f")
        }
        set isTranslucencyEnabled(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get isDispersionEnabled() {
          return (0, ZN.b)(this, tN, "f")
        }
        set isDispersionEnabled(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        get isScatteringEnabled() {
          return (0, ZN.b)(this, ON, "f")
        }
        set isScatteringEnabled(NN) {
          (0, ZN.f)(this, ON, NN, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(NN) {
          this._scene.enableSubSurfaceForPrePass() && NN && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(NN))
        }
        get useAlbedoToTintRefraction() {
          return (0, ZN.b)(this, VN, "f")
        }
        set useAlbedoToTintRefraction(NN) {
          (0, ZN.f)(this, VN, NN, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, ZN.b)(this, uN, "f")
        }
        set useAlbedoToTintTranslucency(NN) {
          (0, ZN.f)(this, uN, NN, "f")
        }
        get thicknessTexture() {
          return (0, ZN.b)(this, KN, "f")
        }
        set thicknessTexture(NN) {
          (0, ZN.f)(this, KN, NN, "f")
        }
        get refractionTexture() {
          return (0, ZN.b)(this, HN, "f")
        }
        set refractionTexture(NN) {
          (0, ZN.f)(this, HN, NN, "f")
        }
        get indexOfRefraction() {
          return (0, ZN.b)(this, FN, "f")
        }
        set indexOfRefraction(NN) {
          (0, ZN.f)(this, FN, NN, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(NN) {
          const nN = NN >= 1 ? NN : -1;
          this._volumeIndexOfRefraction !== nN && (this._volumeIndexOfRefraction = nN, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, ZN.b)(this, fN, "f")
        }
        set invertRefractionY(NN) {
          (0, ZN.f)(this, fN, NN, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, ZN.b)(this, rN, "f")
        }
        set linkRefractionWithTransparency(NN) {
          (0, ZN.f)(this, rN, NN, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, ZN.b)(this, dN, "f")
        }
        set useMaskFromThicknessTexture(NN) {
          (0, ZN.f)(this, dN, NN, "f")
        }
        get refractionIntensityTexture() {
          return (0, ZN.b)(this, LN, "f")
        }
        set refractionIntensityTexture(NN) {
          (0, ZN.f)(this, LN, NN, "f")
        }
        get translucencyIntensityTexture() {
          return (0, ZN.b)(this, BN, "f")
        }
        set translucencyIntensityTexture(NN) {
          (0, ZN.f)(this, BN, NN, "f")
        }
        get translucencyColorTexture() {
          return (0, ZN.b)(this, jN, "f")
        }
        set translucencyColorTexture(NN) {
          (0, ZN.f)(this, jN, NN, "f")
        }
        get useGltfStyleTextures() {
          return (0, ZN.b)(this, TN, "f")
        }
        set useGltfStyleTextures(NN) {
          (0, ZN.f)(this, TN, NN, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(NN) {
          this.legacyTranslucency = NN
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
        constructor(hN) {
          let RN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(hN, "PBRSubSurface", 130, new Kn, RN), this._isRefractionEnabled = !1, nN.set(this, (0, ZN.m)(this, tn, !1)), this._isTranslucencyEnabled = ((0, ZN.m)(this, On), !1), eN.set(this, (0, ZN.m)(this, Vn, !1)), this._isDispersionEnabled = ((0, ZN.m)(this, un), !1), tN.set(this, (0, ZN.m)(this, Hn, !1)), this._isScatteringEnabled = ((0, ZN.m)(this, Fn), !1), ON.set(this, (0, ZN.m)(this, fn, !1)), this._scatteringDiffusionProfileIndex = ((0, ZN.m)(this, rn), (0, ZN.m)(this, dn, 0)), this.refractionIntensity = ((0, ZN.m)(this, Ln), (0, ZN.m)(this, Bn, 1)), this.translucencyIntensity = ((0, ZN.m)(this, jn), (0, ZN.m)(this, Tn, 1)), this._useAlbedoToTintRefraction = ((0, ZN.m)(this, hn), !1), VN.set(this, (0, ZN.m)(this, Rn, !1)), this._useAlbedoToTintTranslucency = ((0, ZN.m)(this, Xn), !1), uN.set(this, (0, ZN.m)(this, Yn, !1)), this._thicknessTexture = ((0, ZN.m)(this, gn), null), KN.set(this, (0, ZN.m)(this, Jn, null)), this._refractionTexture = ((0, ZN.m)(this, wn), null), HN.set(this, (0, ZN.m)(this, Zn, null)), this._indexOfRefraction = ((0, ZN.m)(this, bn), 1.5), FN.set(this, (0, ZN.m)(this, Gn, 1.5)), this._volumeIndexOfRefraction = ((0, ZN.m)(this, sn), (0, ZN.m)(this, cn, -1)), this._invertRefractionY = ((0, ZN.m)(this, yn), !1), fN.set(this, (0, ZN.m)(this, Cn, !1)), this._linkRefractionWithTransparency = ((0, ZN.m)(this, Mn), !1), rN.set(this, (0, ZN.m)(this, Dn, !1)), this.minimumThickness = ((0, ZN.m)(this, pn), (0, ZN.m)(this, vn, 0)), this.maximumThickness = ((0, ZN.m)(this, In), (0, ZN.m)(this, Sn, 1)), this.useThicknessAsDepth = ((0, ZN.m)(this, kn), (0, ZN.m)(this, Un, !1)), this.tintColor = ((0, ZN.m)(this, Qn), (0, ZN.m)(this, xn, aN.d.White())), this.tintColorAtDistance = ((0, ZN.m)(this, an), (0, ZN.m)(this, Pn, 1)), this.dispersion = ((0, ZN.m)(this, En), (0, ZN.m)(this, mn, 0)), this.diffusionDistance = ((0, ZN.m)(this, Wn), (0, ZN.m)(this, zn, aN.d.White())), this._useMaskFromThicknessTexture = ((0, ZN.m)(this, qn), !1), dN.set(this, (0, ZN.m)(this, An, !1)), this._refractionIntensityTexture = ((0, ZN.m)(this, Ne), null), LN.set(this, (0, ZN.m)(this, ne, null)), this._translucencyIntensityTexture = ((0, ZN.m)(this, ee), null), BN.set(this, (0, ZN.m)(this, te, null)), this.translucencyColor = ((0, ZN.m)(this, Oe), (0, ZN.m)(this, Ve, null)), this._translucencyColorTexture = ((0, ZN.m)(this, ue), null), jN.set(this, (0, ZN.m)(this, Ke, null)), this._useGltfStyleTextures = ((0, ZN.m)(this, He), !0), TN.set(this, (0, ZN.m)(this, Fe, !0)), this.applyAlbedoAfterSubSurface = ((0, ZN.m)(this, fe), (0, ZN.m)(this, re, NN.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, ZN.m)(this, de), (0, ZN.m)(this, Le, NN.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, ZN.m)(this, Be), this._scene = hN.UW(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = hN._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = hN._dirtyCallbacks[32]
        }
        isReadyForSubMesh(NN, nN) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (NN._areTexturesDirty && nN.texturesEnabled) {
            if (this._thicknessTexture && WN.d.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && WN.d.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && WN.d.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && WN.d.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const NN = this._getRefractionTexture(nN);
            if (NN && WN.d.RefractionTextureEnabled && !NN.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(NN, nN) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return NN.SUBSURFACE = !1, NN.SS_DISPERSION = !1, NN.SS_TRANSLUCENCY = !1, NN.SS_SCATTERING = !1, NN.SS_REFRACTION = !1, NN.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, NN.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, NN.SS_THICKNESSANDMASK_TEXTURE = !1, NN.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, NN.SS_HAS_THICKNESS = !1, NN.SS_REFRACTIONINTENSITY_TEXTURE = !1, NN.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, NN.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, NN.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, NN.SS_REFRACTIONMAP_3D = !1, NN.SS_REFRACTIONMAP_OPPOSITEZ = !1, NN.SS_LODINREFRACTIONALPHA = !1, NN.SS_GAMMAREFRACTION = !1, NN.SS_RGBDREFRACTION = !1, NN.SS_LINEARSPECULARREFRACTION = !1, NN.SS_LINKREFRACTIONTOTRANSPARENCY = !1, NN.SS_ALBEDOFORREFRACTIONTINT = !1, NN.SS_ALBEDOFORTRANSLUCENCYTINT = !1, NN.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, NN.SS_USE_THICKNESS_AS_DEPTH = !1, NN.SS_USE_GLTF_TEXTURES = !1, NN.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, NN.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, NN.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(NN.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (NN._areTexturesDirty) {
            if (NN.SUBSURFACE = !0, NN.SS_DISPERSION = this._isDispersionEnabled, NN.SS_TRANSLUCENCY = this._isTranslucencyEnabled, NN.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, NN.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, NN.SS_SCATTERING = this._isScatteringEnabled, NN.SS_THICKNESSANDMASK_TEXTURE = !1, NN.SS_REFRACTIONINTENSITY_TEXTURE = !1, NN.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, NN.SS_HAS_THICKNESS = !1, NN.SS_USE_GLTF_TEXTURES = !1, NN.SS_REFRACTION = !1, NN.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, NN.SS_REFRACTIONMAP_3D = !1, NN.SS_GAMMAREFRACTION = !1, NN.SS_RGBDREFRACTION = !1, NN.SS_LINEARSPECULARREFRACTION = !1, NN.SS_REFRACTIONMAP_OPPOSITEZ = !1, NN.SS_LODINREFRACTIONALPHA = !1, NN.SS_LINKREFRACTIONTOTRANSPARENCY = !1, NN.SS_ALBEDOFORREFRACTIONTINT = !1, NN.SS_ALBEDOFORTRANSLUCENCYTINT = !1, NN.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, NN.SS_USE_THICKNESS_AS_DEPTH = !1, NN.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, NN.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, NN._areTexturesDirty && nN.texturesEnabled && (this._thicknessTexture && WN.d.ThicknessTextureEnabled && (0, qN.gb)(this._thicknessTexture, NN, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && WN.d.RefractionIntensityTextureEnabled && (0, qN.gb)(this._refractionIntensityTexture, NN, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && WN.d.TranslucencyIntensityTextureEnabled && (0, qN.gb)(this._translucencyIntensityTexture, NN, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && WN.d.TranslucencyColorTextureEnabled && ((0, qN.gb)(this._translucencyColorTexture, NN, "SS_TRANSLUCENCYCOLOR_TEXTURE"), NN.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), NN.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, NN.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, NN.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, NN.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && nN.texturesEnabled) {
              const eN = this._getRefractionTexture(nN);
              eN && WN.d.RefractionTextureEnabled && (NN.SS_REFRACTION = !0, NN.SS_REFRACTIONMAP_3D = eN.isCube, NN.SS_GAMMAREFRACTION = eN.gammaSpace, NN.SS_RGBDREFRACTION = eN.isRGBD, NN.SS_LINEARSPECULARREFRACTION = eN.linearSpecularLOD, NN.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && eN.isCube ? !eN.invertZ : eN.invertZ, NN.SS_LODINREFRACTIONALPHA = eN.lodLevelInAlpha, NN.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, NN.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, NN.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = eN.isCube && eN.boundingBoxSize, NN.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (NN.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(NN, nN, eN, tN) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) NN.updateFloat2("vThicknessParam", 0, 0);
            else {
              tN.getRenderingMesh().getWorldMatrix().decompose(IN.m.AB[0]);
              const nN = Math.max(Math.abs(IN.m.AB[0].x), Math.abs(IN.m.AB[0].y), Math.abs(IN.m.AB[0].z));
              NN.updateFloat2("vThicknessParam", this.minimumThickness * nN, (this.maximumThickness - this.minimumThickness) * nN)
            }
        }
        bindForSubMesh(NN, nN, eN, tN) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const ON = tN.materialDefines,
            VN = this._material.isFrozen,
            uN = this._material.realTimeFiltering,
            KN = ON.LODBASEDMICROSFURACE,
            HN = this._getRefractionTexture(nN);
          if (!NN.useUbo || !VN || !NN.isSync) {
            if (this._thicknessTexture && WN.d.ThicknessTextureEnabled && (NN.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, qN.E)(this._thicknessTexture, NN, "thickness")), this._refractionIntensityTexture && WN.d.RefractionIntensityTextureEnabled && ON.SS_REFRACTIONINTENSITY_TEXTURE && (NN.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, qN.E)(this._refractionIntensityTexture, NN, "refractionIntensity")), this._translucencyColorTexture && WN.d.TranslucencyColorTextureEnabled && ON.SS_TRANSLUCENCYCOLOR_TEXTURE && (NN.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, qN.E)(this._translucencyColorTexture, NN, "translucencyColor")), this._translucencyIntensityTexture && WN.d.TranslucencyIntensityTextureEnabled && ON.SS_TRANSLUCENCYINTENSITY_TEXTURE && (NN.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, qN.E)(this._translucencyIntensityTexture, NN, "translucencyIntensity")), HN && WN.d.RefractionTextureEnabled) {
              NN.OtN("refractionMatrix", HN.getRefractionTextureMatrix());
              let nN = 1;
              HN.isCube || HN.depth && (nN = HN.depth);
              const eN = HN.getSize().width,
                tN = this.volumeIndexOfRefraction;
              if (NN.updateFloat4("vRefractionInfos", HN.level, 1 / tN, nN, this._invertRefractionY ? -1 : 1), NN.updateFloat4("vRefractionMicrosurfaceInfos", eN, HN.lodGenerationScale, HN.lodGenerationOffset, 1 / this.indexOfRefraction), uN && NN.updateFloat2("vRefractionFilteringInfo", eN, Math.log2(eN)), HN.boundingBoxSize) {
                const nN = HN;
                NN.updateVector3("vRefractionPosition", nN.boundingBoxPosition), NN.updateVector3("vRefractionSize", nN.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && NN.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), NN.updateColor3("vDiffusionDistance", this.diffusionDistance), NN.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), NN.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), NN.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), NN.updateFloat("dispersion", this.dispersion)
          }
          nN.texturesEnabled && (this._thicknessTexture && WN.d.ThicknessTextureEnabled && NN.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && WN.d.RefractionIntensityTextureEnabled && ON.SS_REFRACTIONINTENSITY_TEXTURE && NN.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && WN.d.TranslucencyIntensityTextureEnabled && ON.SS_TRANSLUCENCYINTENSITY_TEXTURE && NN.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && WN.d.TranslucencyColorTextureEnabled && ON.SS_TRANSLUCENCYCOLOR_TEXTURE && NN.setTexture("translucencyColorSampler", this._translucencyColorTexture), HN && WN.d.RefractionTextureEnabled && (KN ? NN.setTexture("refractionSampler", HN) : (NN.setTexture("refractionSampler", HN._lodTextureMid || HN), NN.setTexture("refractionSamplerLow", HN._lodTextureLow || HN), NN.setTexture("refractionSamplerHigh", HN._lodTextureHigh || HN))))
        }
        _getRefractionTexture(NN) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? NN.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(NN) {
          WN.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && NN.push(this._refractionTexture)
        }
        hasTexture(NN) {
          return this._thicknessTexture === NN || (this._refractionTexture === NN || (this._refractionIntensityTexture === NN || (this._translucencyIntensityTexture === NN || this._translucencyColorTexture === NN)))
        }
        hasRenderTargetTextures() {
          return !!(WN.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(NN) {
          this._thicknessTexture && NN.push(this._thicknessTexture), this._refractionTexture && NN.push(this._refractionTexture), this._refractionIntensityTexture && NN.push(this._refractionIntensityTexture), this._translucencyColorTexture && NN.push(this._translucencyColorTexture), this._translucencyIntensityTexture && NN.push(this._translucencyIntensityTexture)
        }
        getAnimatables(NN) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && NN.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && NN.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && NN.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && NN.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && NN.push(this._translucencyIntensityTexture)
        }
        dispose(NN) {
          NN && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(NN, nN, eN) {
          return NN.SS_SCATTERING && nN.addFallback(eN++, "SS_SCATTERING"), NN.SS_TRANSLUCENCY && nN.addFallback(eN++, "SS_TRANSLUCENCY"), eN
        }
        getSamplers(NN) {
          NN.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, ON = new WeakMap, VN = new WeakMap, uN = new WeakMap, KN = new WeakMap, HN = new WeakMap, FN = new WeakMap, fN = new WeakMap, rN = new WeakMap, dN = new WeakMap, LN = new WeakMap, BN = new WeakMap, jN = new WeakMap, TN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(en[Symbol.metadata] ?? null) : void 0;
        hN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], RN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], XN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], YN = [(0, bN.A)(), (0, bN.c)("_markScenePrePassDirty")], gN = [(0, bN.A)()], JN = [(0, bN.A)()], iN = [(0, bN.A)()], wN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], GN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], sN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], cN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], oN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], yN = [(0, bN.A)()], CN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], MN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], DN = [(0, bN.A)()], pN = [(0, bN.A)()], vN = [(0, bN.A)()], SN = [(0, bN.h)()], kN = [(0, bN.A)()], QN = [(0, bN.A)()], lN = [(0, bN.h)()], xN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], PN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], EN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], mN = [(0, bN.h)()], zN = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], AN = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Nn = [(0, bN.A)()], nn = [(0, bN.A)()], (0, ZN.i)(NN, null, hN, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isRefractionEnabled" in NN,
            get: NN => NN.isRefractionEnabled,
            set: (NN, nN) => {
              NN.isRefractionEnabled = nN
            }
          },
          metadata: nN
        }, tn, On), (0, ZN.i)(NN, null, RN, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isTranslucencyEnabled" in NN,
            get: NN => NN.isTranslucencyEnabled,
            set: (NN, nN) => {
              NN.isTranslucencyEnabled = nN
            }
          },
          metadata: nN
        }, Vn, un), (0, ZN.i)(NN, null, XN, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isDispersionEnabled" in NN,
            get: NN => NN.isDispersionEnabled,
            set: (NN, nN) => {
              NN.isDispersionEnabled = nN
            }
          },
          metadata: nN
        }, Hn, Fn), (0, ZN.i)(NN, null, YN, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isScatteringEnabled" in NN,
            get: NN => NN.isScatteringEnabled,
            set: (NN, nN) => {
              NN.isScatteringEnabled = nN
            }
          },
          metadata: nN
        }, fn, rn), (0, ZN.i)(NN, null, wN, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAlbedoToTintRefraction" in NN,
            get: NN => NN.useAlbedoToTintRefraction,
            set: (NN, nN) => {
              NN.useAlbedoToTintRefraction = nN
            }
          },
          metadata: nN
        }, Rn, Xn), (0, ZN.i)(NN, null, GN, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAlbedoToTintTranslucency" in NN,
            get: NN => NN.useAlbedoToTintTranslucency,
            set: (NN, nN) => {
              NN.useAlbedoToTintTranslucency = nN
            }
          },
          metadata: nN
        }, Yn, gn), (0, ZN.i)(NN, null, sN, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "thicknessTexture" in NN,
            get: NN => NN.thicknessTexture,
            set: (NN, nN) => {
              NN.thicknessTexture = nN
            }
          },
          metadata: nN
        }, Jn, wn), (0, ZN.i)(NN, null, cN, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "refractionTexture" in NN,
            get: NN => NN.refractionTexture,
            set: (NN, nN) => {
              NN.refractionTexture = nN
            }
          },
          metadata: nN
        }, Zn, bn), (0, ZN.i)(NN, null, oN, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: NN => "indexOfRefraction" in NN,
            get: NN => NN.indexOfRefraction,
            set: (NN, nN) => {
              NN.indexOfRefraction = nN
            }
          },
          metadata: nN
        }, Gn, sn), (0, ZN.i)(NN, null, CN, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: NN => "invertRefractionY" in NN,
            get: NN => NN.invertRefractionY,
            set: (NN, nN) => {
              NN.invertRefractionY = nN
            }
          },
          metadata: nN
        }, Cn, Mn), (0, ZN.i)(NN, null, MN, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: NN => "linkRefractionWithTransparency" in NN,
            get: NN => NN.linkRefractionWithTransparency,
            set: (NN, nN) => {
              NN.linkRefractionWithTransparency = nN
            }
          },
          metadata: nN
        }, Dn, pn), (0, ZN.i)(NN, null, xN, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "useMaskFromThicknessTexture" in NN,
            get: NN => NN.useMaskFromThicknessTexture,
            set: (NN, nN) => {
              NN.useMaskFromThicknessTexture = nN
            }
          },
          metadata: nN
        }, An, Ne), (0, ZN.i)(NN, null, PN, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "refractionIntensityTexture" in NN,
            get: NN => NN.refractionIntensityTexture,
            set: (NN, nN) => {
              NN.refractionIntensityTexture = nN
            }
          },
          metadata: nN
        }, ne, ee), (0, ZN.i)(NN, null, EN, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "translucencyIntensityTexture" in NN,
            get: NN => NN.translucencyIntensityTexture,
            set: (NN, nN) => {
              NN.translucencyIntensityTexture = nN
            }
          },
          metadata: nN
        }, te, Oe), (0, ZN.i)(NN, null, zN, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "translucencyColorTexture" in NN,
            get: NN => NN.translucencyColorTexture,
            set: (NN, nN) => {
              NN.translucencyColorTexture = nN
            }
          },
          metadata: nN
        }, Ke, He), (0, ZN.i)(NN, null, AN, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: NN => "useGltfStyleTextures" in NN,
            get: NN => NN.useGltfStyleTextures,
            set: (NN, nN) => {
              NN.useGltfStyleTextures = nN
            }
          },
          metadata: nN
        }, Fe, fe), (0, ZN.i)(null, null, gN, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: NN => "_scatteringDiffusionProfileIndex" in NN,
            get: NN => NN._scatteringDiffusionProfileIndex,
            set: (NN, nN) => {
              NN._scatteringDiffusionProfileIndex = nN
            }
          },
          metadata: nN
        }, dn, Ln), (0, ZN.i)(null, null, JN, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "refractionIntensity" in NN,
            get: NN => NN.refractionIntensity,
            set: (NN, nN) => {
              NN.refractionIntensity = nN
            }
          },
          metadata: nN
        }, Bn, jn), (0, ZN.i)(null, null, iN, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "translucencyIntensity" in NN,
            get: NN => NN.translucencyIntensity,
            set: (NN, nN) => {
              NN.translucencyIntensity = nN
            }
          },
          metadata: nN
        }, Tn, hn), (0, ZN.i)(null, null, yN, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: NN => "_volumeIndexOfRefraction" in NN,
            get: NN => NN._volumeIndexOfRefraction,
            set: (NN, nN) => {
              NN._volumeIndexOfRefraction = nN
            }
          },
          metadata: nN
        }, cn, yn), (0, ZN.i)(null, null, DN, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: NN => "minimumThickness" in NN,
            get: NN => NN.minimumThickness,
            set: (NN, nN) => {
              NN.minimumThickness = nN
            }
          },
          metadata: nN
        }, vn, In), (0, ZN.i)(null, null, pN, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: NN => "maximumThickness" in NN,
            get: NN => NN.maximumThickness,
            set: (NN, nN) => {
              NN.maximumThickness = nN
            }
          },
          metadata: nN
        }, Sn, kn), (0, ZN.i)(null, null, vN, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: NN => "useThicknessAsDepth" in NN,
            get: NN => NN.useThicknessAsDepth,
            set: (NN, nN) => {
              NN.useThicknessAsDepth = nN
            }
          },
          metadata: nN
        }, Un, Qn), (0, ZN.i)(null, null, SN, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintColor" in NN,
            get: NN => NN.tintColor,
            set: (NN, nN) => {
              NN.tintColor = nN
            }
          },
          metadata: nN
        }, xn, an), (0, ZN.i)(null, null, kN, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: NN => "tintColorAtDistance" in NN,
            get: NN => NN.tintColorAtDistance,
            set: (NN, nN) => {
              NN.tintColorAtDistance = nN
            }
          },
          metadata: nN
        }, Pn, En), (0, ZN.i)(null, null, QN, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: NN => "dispersion" in NN,
            get: NN => NN.dispersion,
            set: (NN, nN) => {
              NN.dispersion = nN
            }
          },
          metadata: nN
        }, mn, Wn), (0, ZN.i)(null, null, lN, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: NN => "diffusionDistance" in NN,
            get: NN => NN.diffusionDistance,
            set: (NN, nN) => {
              NN.diffusionDistance = nN
            }
          },
          metadata: nN
        }, zn, qn), (0, ZN.i)(null, null, mN, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "translucencyColor" in NN,
            get: NN => NN.translucencyColor,
            set: (NN, nN) => {
              NN.translucencyColor = nN
            }
          },
          metadata: nN
        }, Ve, ue), (0, ZN.i)(null, null, Nn, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: NN => "applyAlbedoAfterSubSurface" in NN,
            get: NN => NN.applyAlbedoAfterSubSurface,
            set: (NN, nN) => {
              NN.applyAlbedoAfterSubSurface = nN
            }
          },
          metadata: nN
        }, re, de), (0, ZN.i)(null, null, nn, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: NN => "legacyTranslucency" in NN,
            get: NN => NN.legacyTranslucency,
            set: (NN, nN) => {
              NN.legacyTranslucency = nN
            }
          },
          metadata: nN
        }, Le, Be), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, NN.DEFAULT_LEGACY_TRANSLUCENCY = !1, NN
    })();
    var Fn = eN(45128),
      fn = eN(45110),
      rn = eN(45135),
      dn = eN(45140),
      Ln = eN(45142),
      Bn = eN(45151),
      jn = eN(45154),
      Tn = eN(45163),
      hn = eN(44658);
    const Rn = {
      effect: null,
      subMesh: null
    };
    class Xn extends((0, jn.e)((0, Bn.b)(kN.d))) {}
    class Yn extends((0, PN.f)(Xn)) {
      constructor(NN) {
        super(NN), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class gn extends((0, Tn.e)(mN.d)) {}
    let Jn = (() => {
      var NN, nN;
      let tN, ON = gn,
        uN = [],
        KN = [];
      return NN = class extends ON {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(NN) {
          this._realTimeFiltering = NN, this.FVN(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(NN) {
          this._realTimeFilteringQuality = NN, this.FVN(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, ZN.b)(this, nN, "f")
        }
        set debugMode(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        constructor(eN, tN) {
          super(eN, tN, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || NN.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new IN.s(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = NN.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = aN.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new aN.d(0, 0, 0), this._albedoColor = new aN.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new aN.d(1, 1, 1), this._reflectionColor = new aN.d(1, 1, 1), this._emissiveColor = new aN.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = NN.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new sN.e(16), this._globalAmbientColor = new aN.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, nN.set(this, (0, ZN.m)(this, uN, 0)), this.debugLimit = ((0, ZN.m)(this, KN), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new lN(this), this.clearCoat = new Nn(this), this.iridescence = new en(this), this.anisotropy = new On(this), this.sheen = new un(this), this.subSurface = new Hn(this), this.detailMap = new Fn.c(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), WN.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = MN(this.UW()), this.prePassConfiguration = new xN.c
        }
        get hasRenderTargetTextures() {
          return !!(WN.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === NN.PBRMATERIAL_OPAQUE || this._transparencyMode === NN.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === NN.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== NN.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(NN, nN, eN) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const tN = nN._drawWrapper;
          if (tN.effect && this.isFrozen && tN._wasPreviouslyReady && tN._wasPreviouslyUsingInstances === eN) return !0;
          nN.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), nN.materialDefines = new Yn(this._eventInfo.defineNames));
          const ON = nN.materialDefines;
          if (this._isReadyForSubMesh(nN)) return !0;
          const VN = this.UW(),
            uN = VN.zB();
          if (ON._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, VN.texturesEnabled)) {
            if (this._albedoTexture && WN.d.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && WN.d.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && WN.d.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && WN.d.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && WN.d.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const NN = this._getReflectionTexture();
            if (NN && WN.d.ReflectionTextureEnabled) {
              if (!NN.isReadyOrNotBlocking()) return !1;
              if (NN.irradianceTexture) {
                if (!NN.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!NN.sphericalPolynomial && NN.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && WN.d.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && WN.d.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (WN.d.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (uN.getCaps().standardDerivatives && this._bumpTexture && WN.d.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && WN.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = ON, this._eventInfo.subMesh = nN, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (ON._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (ON.AREALIGHTUSED || ON.CLUSTLIGHT_BATCH)
            for (let rN = 0; rN < NN.lightSources.length; rN++)
              if (!NN.lightSources[rN]._isReady()) return !1;
          if (uN.getCaps().standardDerivatives || NN.isVerticesDataPresent(SN.i.NormalKind) || (NN.createNormals(!0), GN.c.Warn("PBRMaterial: Normals have been created for the mesh: " + NN.name)), !(0, qN.c)(VN, NN, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const KN = nN.effect,
            HN = ON._areLightsDisposed,
            FN = this._prepareEffect(NN, nN.getRenderingMesh(), ON, this.onCompiled, this.onError, eN, null);
          let fN = !1;
          if (FN)
            if (this._onEffectCreatedObservable && (Rn.effect = FN, Rn.subMesh = nN, this._onEffectCreatedObservable.notifyObservers(Rn)), this.allowShaderHotSwapping && KN && !FN.isReady()) {
              if (ON.markAsUnprocessed(), fN = this.isFrozen, HN) return ON._areLightsDisposed = !0, !1
            } else VN.resetCachedMaterial(), nN.setEffect(FN, ON, this._materialContext);
          return !(!nN.effect || !nN.effect.isReady()) && (ON._renderId = VN.getRenderId(), tN._wasPreviouslyReady = !fN, tN._wasPreviouslyUsingInstances = !!eN, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(nN, eN, tN) {
          let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(nN, eN, tN, uN, KN), !tN.isDirty) return null;
          tN.markAsProcessed();
          const HN = this.UW().zB(),
            FN = new zN.b;
          let fN = 0;
          tN.USESPHERICALINVERTEX && FN.addFallback(fN++, "USESPHERICALINVERTEX"), tN.FOG && FN.addFallback(fN, "FOG"), tN.SPECULARAA && FN.addFallback(fN, "SPECULARAA"), tN.POINTSIZE && FN.addFallback(fN, "POINTSIZE"), tN.LOGARITHMICDEPTH && FN.addFallback(fN, "LOGARITHMICDEPTH"), tN.PARALLAX && FN.addFallback(fN, "PARALLAX"), tN.PARALLAX_RHS && FN.addFallback(fN, "PARALLAX_RHS"), tN.PARALLAXOCCLUSION && FN.addFallback(fN++, "PARALLAXOCCLUSION"), tN.ENVIRONMENTBRDF && FN.addFallback(fN++, "ENVIRONMENTBRDF"), tN.TANGENT && FN.addFallback(fN++, "TANGENT"), tN.BUMP && FN.addFallback(fN++, "BUMP"), fN = (0, qN.G)(tN, FN, this._maxSimultaneousLights, fN), tN.SPECULARTERM && FN.addFallback(fN++, "SPECULARTERM"), tN.USESPHERICALFROMREFLECTIONMAP && FN.addFallback(fN++, "USESPHERICALFROMREFLECTIONMAP"), tN.USEIRRADIANCEMAP && FN.addFallback(fN++, "USEIRRADIANCEMAP"), tN.LIGHTMAP && FN.addFallback(fN++, "LIGHTMAP"), tN.NORMAL && FN.addFallback(fN++, "NORMAL"), tN.AMBIENT && FN.addFallback(fN++, "AMBIENT"), tN.EMISSIVE && FN.addFallback(fN++, "EMISSIVE"), tN.VERTEXCOLOR && FN.addFallback(fN++, "VERTEXCOLOR"), tN.MORPHTARGETS && FN.addFallback(fN++, "MORPHTARGETS"), tN.MULTIVIEW && FN.addFallback(0, "MULTIVIEW");
          const rN = [SN.i.PositionKind];
          tN.NORMAL && rN.push(SN.i.NormalKind), tN.TANGENT && rN.push(SN.i.TangentKind);
          for (let NN = 1; NN <= 6; ++NN) tN["UV" + NN] && rN.push(`uv${1===NN?"":NN}`);
          tN.VERTEXCOLOR && rN.push(SN.i.ColorKind), (0, qN.L)(rN, nN, tN, FN), (0, qN.O)(rN, tN), (0, qN.P)(rN, nN, tN), (0, qN.H)(rN, nN, tN);
          let dN = "pbr";
          const LN = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            BN = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, qN.sb)(LN, BN, !0);
          const jN = ["Material", "Scene", "Mesh"],
            TN = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: tN.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = FN, this._eventInfo.fallbackRank = fN, this._eventInfo.defines = tN, this._eventInfo.uniforms = LN, this._eventInfo.attributes = rN, this._eventInfo.samplers = BN, this._eventInfo.uniformBuffersNames = jN, this._eventInfo.customCode = void 0, this._eventInfo.mesh = nN, this._eventInfo.indexParameters = TN, this._callbackPluginEventGeneric(128, this._eventInfo), Ln.c.AddUniformsAndSamplers(LN, BN), xN.c.AddUniforms(LN), xN.c.AddSamplers(BN), (0, fn.b)(LN), this._useVertexPulling) {
            const NN = eN?.geometry;
            NN && (this._vertexPullingMetadata = (0, rn.f)(NN), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((NN, nN) => {
              LN.push(`vp_${nN}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          EN.b && (EN.b.PrepareUniforms(LN, tN), EN.b.PrepareSamplers(BN, tN)), (0, qN.tb)({
            uniformsNames: LN,
            uniformBuffersNames: jN,
            samplers: BN,
            defines: tN,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const hN = {};
          this.customShaderNameResolve && (dN = this.customShaderNameResolve(dN, LN, jN, BN, tN, rN, hN));
          const RN = tN.toString(),
            XN = HN.createEffect(dN, {
              attributes: rN,
              uniformsNames: LN,
              uniformBuffersNames: jN,
              samplers: BN,
              defines: RN,
              fallbacks: FN,
              onCompiled: ON,
              onError: VN,
              indexParameters: TN,
              processFinalCode: hN.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: tN.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: NN._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, HN);
          return this._eventInfo.customCode = void 0, XN
        }
        _prepareDefines(nN, eN, tN) {
          let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const uN = eN.hasThinInstances,
            KN = this.UW(),
            HN = KN.zB();
          (0, qN.cb)(KN, nN, tN, !0, this._maxSimultaneousLights, this._disableLighting), tN._needNormals = !0, (0, qN.kb)(KN, tN);
          const FN = this.needAlphaBlendingForMesh(nN) && this.UW().useOrderIndependentTransparency;
          if ((0, qN.ob)(KN, tN, this.canRenderToMRT && !FN), (0, qN.lb)(KN, tN, FN), Ln.c.PrepareDefines(HN.currentRenderPassId, nN, tN), tN.METALLICWORKFLOW = this.isMetallicWorkflow(), tN._areTexturesDirty) {
            tN._needUVs = !1;
            for (let NN = 1; NN <= 6; ++NN) tN["MAINUV" + NN] = !1;
            if (KN.texturesEnabled) {
              tN.ALBEDODIRECTUV = 0, tN.BASE_WEIGHTDIRECTUV = 0, tN.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, tN.AMBIENTDIRECTUV = 0, tN.OPACITYDIRECTUV = 0, tN.EMISSIVEDIRECTUV = 0, tN.REFLECTIVITYDIRECTUV = 0, tN.MICROSURFACEMAPDIRECTUV = 0, tN.METALLIC_REFLECTANCEDIRECTUV = 0, tN.REFLECTANCEDIRECTUV = 0, tN.BUMPDIRECTUV = 0, tN.LIGHTMAPDIRECTUV = 0, HN.getCaps().textureLOD && (tN.LODBASEDMICROSFURACE = !0), this._albedoTexture && WN.d.DiffuseTextureEnabled ? ((0, qN.gb)(this._albedoTexture, tN, "ALBEDO"), tN.GAMMAALBEDO = this._albedoTexture.gammaSpace) : tN.ALBEDO = !1, this._baseWeightTexture && WN.d.BaseWeightTextureEnabled ? (0, qN.gb)(this._baseWeightTexture, tN, "BASE_WEIGHT") : tN.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && WN.d.BaseDiffuseRoughnessTextureEnabled ? (0, qN.gb)(this._baseDiffuseRoughnessTexture, tN, "BASE_DIFFUSE_ROUGHNESS") : tN.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && WN.d.AmbientTextureEnabled ? ((0, qN.gb)(this._ambientTexture, tN, "AMBIENT"), tN.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : tN.AMBIENT = !1, this._opacityTexture && WN.d.OpacityTextureEnabled ? ((0, qN.gb)(this._opacityTexture, tN, "OPACITY"), tN.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : tN.OPACITY = !1;
              const NN = this._getReflectionTexture(),
                nN = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || HN.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, qN.$)(KN, NN, tN, this.realTimeFiltering, this.realTimeFilteringQuality, !nN), this._lightmapTexture && WN.d.LightmapTextureEnabled ? ((0, qN.gb)(this._lightmapTexture, tN, "LIGHTMAP"), tN.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, tN.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, tN.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : tN.LIGHTMAP = !1, this._emissiveTexture && WN.d.EmissiveTextureEnabled ? ((0, qN.gb)(this._emissiveTexture, tN, "EMISSIVE"), tN.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : tN.EMISSIVE = !1, WN.d.SpecularTextureEnabled ? (this._metallicTexture ? ((0, qN.gb)(this._metallicTexture, tN, "REFLECTIVITY"), tN.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, tN.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, tN.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, tN.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, tN.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, qN.gb)(this._reflectivityTexture, tN, "REFLECTIVITY"), tN.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, tN.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, tN.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : tN.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (tN.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, qN.gb)(this._metallicReflectanceTexture, tN, "METALLIC_REFLECTANCE"), tN.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : tN.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, qN.gb)(this._reflectanceTexture, tN, "REFLECTANCE"), tN.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : tN.REFLECTANCE = !1) : (tN.METALLIC_REFLECTANCE = !1, tN.REFLECTANCE = !1), this._microSurfaceTexture ? (0, qN.gb)(this._microSurfaceTexture, tN, "MICROSURFACEMAP") : tN.MICROSURFACEMAP = !1) : (tN.REFLECTIVITY = !1, tN.MICROSURFACEMAP = !1), HN.getCaps().standardDerivatives && this._bumpTexture && WN.d.BumpTextureEnabled && !this._disableBumpMap ? ((0, qN.gb)(this._bumpTexture, tN, "BUMP"), this._useParallax && this._albedoTexture && WN.d.DiffuseTextureEnabled ? (tN.PARALLAX = !0, tN.PARALLAX_RHS = KN.useRightHandedSystem, tN.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tN.PARALLAX = !1, tN.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tN.BUMP = !1, tN.PARALLAX = !1, tN.PARALLAX_RHS = !1, tN.PARALLAXOCCLUSION = !1, tN.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && WN.d.ReflectionTextureEnabled ? (tN.ENVIRONMENTBRDF = !0, tN.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tN.ENVIRONMENTBRDF = !1, tN.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? tN.ALPHAFROMALBEDO = !0 : tN.ALPHAFROMALBEDO = !1
            }
            tN.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === NN.LIGHTFALLOFF_STANDARD ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === NN.LIGHTFALLOFF_GLTF ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !0) : (tN.USEPHYSICALLIGHTFALLOFF = !0, tN.USEGLTFLIGHTFALLOFF = !1), tN.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? tN.TWOSIDEDLIGHTING = !0 : tN.TWOSIDEDLIGHTING = !1, tN.MIRRORED = !!KN._mirroredCameraPosition, tN.SPECULARAA = HN.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(tN._areTexturesDirty || tN._areMiscDirty) && (tN.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tN.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tN.ALPHABLEND = this.needAlphaBlendingForMesh(nN), tN.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, tN.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), tN._areTexturesDirty && (tN.TEXTURE_REPETITION_MODE = HN.version > 1 || HN.isWebGPU ? this.textureRepetitionMode : 0), tN._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tN), tN.FORCENORMALFORWARD = this._forceNormalForward, tN.RADIANCEOCCLUSION = this._useRadianceOcclusion, tN.HORIZONOCCLUSION = this._useHorizonOcclusion, tN._areMiscDirty && ((0, qN.ib)(nN, KN, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(nN), tN, this._applyDecalMapAfterDetailMap, this._useVertexPulling, eN, this._isVertexOutputInvariant), tN.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !nN.isVerticesDataPresent(SN.i.NormalKind), tN.DEBUGMODE = this._debugMode), (0, qN.X)(KN, HN, this, tN, !!ON, VN, uN), this._eventInfo.defines = tN, this._eventInfo.mesh = nN, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, qN.T)(nN, tN, !0, !0, !0, this._transparencyMode !== NN.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(NN, nN, eN) {
          const tN = {
            clipPlane: !1,
            useInstances: !1,
            ...eN
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const eN = new Yn(this._eventInfo.defineNames),
              ON = this._prepareEffect(NN, NN, eN, void 0, void 0, tN.useInstances, tN.clipPlane);
            this._onEffectCreatedObservable && (Rn.effect = ON, Rn.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Rn)), ON.isReady() ? nN && nN(this) : ON.onCompileObservable.add((() => {
              nN && nN(this)
            }))
          })()
        }
        buildUniformLayout() {
          const NN = this._uniformBuffer;
          NN.addUniform("vAlbedoInfos", 2), NN.addUniform("vBaseWeightInfos", 2), NN.addUniform("vBaseDiffuseRoughnessInfos", 2), NN.addUniform("vAmbientInfos", 4), NN.addUniform("vOpacityInfos", 2), NN.addUniform("vEmissiveInfos", 2), NN.addUniform("vLightmapInfos", 2), NN.addUniform("vReflectivityInfos", 3), NN.addUniform("vMicroSurfaceSamplerInfos", 2), NN.addUniform("vBumpInfos", 3), NN.addUniform("albedoMatrix", 16), NN.addUniform("baseWeightMatrix", 16), NN.addUniform("baseDiffuseRoughnessMatrix", 16), NN.addUniform("ambientMatrix", 16), NN.addUniform("opacityMatrix", 16), NN.addUniform("emissiveMatrix", 16), NN.addUniform("lightmapMatrix", 16), NN.addUniform("reflectivityMatrix", 16), NN.addUniform("microSurfaceSamplerMatrix", 16), NN.addUniform("bumpMatrix", 16), NN.addUniform("vTangentSpaceParams", 2), NN.addUniform("vAlbedoColor", 4), NN.addUniform("baseWeight", 1), NN.addUniform("baseDiffuseRoughness", 1), NN.addUniform("vLightingIntensity", 4), NN.addUniform("pointSize", 1), NN.addUniform("vReflectivityColor", 4), NN.addUniform("vEmissiveColor", 3), NN.addUniform("vAmbientColor", 3), NN.addUniform("vDebugMode", 2), NN.addUniform("vMetallicReflectanceFactors", 4), NN.addUniform("vMetallicReflectanceInfos", 2), NN.addUniform("metallicReflectanceMatrix", 16), NN.addUniform("vReflectanceInfos", 2), NN.addUniform("reflectanceMatrix", 16), NN.addUniform("cameraInfo", 4), NN.addUniform("vTextureRepetitionHexTilingParams", 4), (0, qN.qb)(NN, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(NN, nN, eN) {
          const tN = this.UW(),
            ON = eN.materialDefines;
          if (!ON) return;
          const VN = eN.effect;
          if (!VN) return;
          this._activeEffect = VN, nN.getMeshUniformBuffer().bindToEffect(VN, "Mesh"), nN.transferToEffect(NN);
          const uN = tN.zB();
          this._uniformBuffer.bindToEffect(VN, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, tN, nN, NN, this.isFrozen), Ln.c.Bind(uN.currentRenderPassId, this._activeEffect, nN, NN, this);
          const KN = tN.activeCamera;
          KN ? this._uniformBuffer.updateFloat4("cameraInfo", KN.minZ, KN.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const HN = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", HN[0], HN[1], HN[2], HN[3]), this._eventInfo.subMesh = eN, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), ON.OBJECTSPACE_NORMALMAP && (NN.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const FN = this._mustRebind(tN, VN, eN, nN.visibility),
            fN = uN._features.needToAlwaysBindUniformBuffers;
          (0, qN.f)(nN, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, rn.c)(this._activeEffect, this._vertexPullingMetadata);
          let rN = null;
          const dN = this._uniformBuffer;
          if (FN) {
            if (this.bindViewProjection(VN), rN = this._getReflectionTexture(), !dN.useUbo || !this.isFrozen || !dN.isSync || eN._drawWrapper._forceRebindOnNextCall) {
              if (tN.texturesEnabled && (this._albedoTexture && WN.d.DiffuseTextureEnabled && (dN.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, qN.E)(this._albedoTexture, dN, "albedo")), this._baseWeightTexture && WN.d.BaseWeightTextureEnabled && (dN.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, qN.E)(this._baseWeightTexture, dN, "baseWeight")), this._baseDiffuseRoughnessTexture && WN.d.BaseDiffuseRoughnessTextureEnabled && (dN.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, qN.E)(this._baseDiffuseRoughnessTexture, dN, "baseDiffuseRoughness")), this._ambientTexture && WN.d.AmbientTextureEnabled && (dN.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, qN.E)(this._ambientTexture, dN, "ambient")), this._opacityTexture && WN.d.OpacityTextureEnabled && (dN.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, qN.E)(this._opacityTexture, dN, "opacity")), this._emissiveTexture && WN.d.EmissiveTextureEnabled && (dN.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, qN.E)(this._emissiveTexture, dN, "emissive")), this._lightmapTexture && WN.d.LightmapTextureEnabled && (dN.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, qN.E)(this._lightmapTexture, dN, "lightmap")), WN.d.SpecularTextureEnabled && (this._metallicTexture ? (dN.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, qN.E)(this._metallicTexture, dN, "reflectivity")) : this._reflectivityTexture && (dN.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, qN.E)(this._reflectivityTexture, dN, "reflectivity")), this._metallicReflectanceTexture && (dN.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, qN.E)(this._metallicReflectanceTexture, dN, "metallicReflectance")), this._reflectanceTexture && ON.REFLECTANCE && (dN.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, qN.E)(this._reflectanceTexture, dN, "reflectance")), this._microSurfaceTexture && (dN.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, qN.E)(this._microSurfaceTexture, dN, "microSurfaceSampler"))), this._bumpTexture && uN.getCaps().standardDerivatives && WN.d.BumpTextureEnabled && !this._disableBumpMap && (dN.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, qN.E)(this._bumpTexture, dN, "bump"), tN._mirroredCameraPosition ? dN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : dN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, qN.l)(tN, ON, dN, this._reflectionColor, rN, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && dN.updateFloat("pointSize", this.pointSize), ON.METALLICWORKFLOW) {
                aN.l.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, aN.l.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const NN = this.subSurface?._indexOfRefraction ?? 1.5,
                  nN = 1;
                aN.l.Color4[0].b = NN;
                const eN = Math.pow((NN - nN) / (NN + nN), 2);
                aN.l.Color4[0].a = eN, dN.updateDirectColor4("vReflectivityColor", aN.l.Color4[0]), dN.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else dN.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              dN.updateColor3("vEmissiveColor", WN.d.EmissiveTextureEnabled ? this._emissiveColor : aN.d.BlackReadOnly), !ON.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? dN.updateColor4("vAlbedoColor", this._albedoColor, 1) : dN.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), dN.updateFloat("baseWeight", this._baseWeight), dN.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * tN.environmentIntensity, this._lightingInfos.w = this._specularIntensity, dN.updateVector4("vLightingIntensity", this._lightingInfos), tN.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), dN.updateColor3("vAmbientColor", this._globalAmbientColor), dN.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            tN.texturesEnabled && (this._albedoTexture && WN.d.DiffuseTextureEnabled && dN.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && WN.d.BaseWeightTextureEnabled && dN.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && WN.d.BaseDiffuseRoughnessTextureEnabled && dN.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && WN.d.AmbientTextureEnabled && dN.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && WN.d.OpacityTextureEnabled && dN.setTexture("opacitySampler", this._opacityTexture), (0, qN.p)(tN, ON, dN, rN, this.realTimeFiltering), ON.ENVIRONMENTBRDF && dN.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && WN.d.EmissiveTextureEnabled && dN.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && WN.d.LightmapTextureEnabled && dN.setTexture("lightmapSampler", this._lightmapTexture), WN.d.SpecularTextureEnabled && (this._metallicTexture ? dN.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && dN.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && dN.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && ON.REFLECTANCE && dN.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && dN.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && uN.getCaps().standardDerivatives && WN.d.BumpTextureEnabled && !this._disableBumpMap && dN.setTexture("bumpSampler", this._bumpTexture)), this.UW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(nN) && this.UW().depthPeelingRenderer.bind(VN), this._eventInfo.subMesh = eN, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, fn.d)(this._activeEffect, this, tN), this.bindEyePosition(VN)
          } else fN && (this._needToBindSceneUbo = !0);
          !FN && this.isFrozen && !fN || !tN.lightsEnabled || this._disableLighting || (0, qN.t)(tN, nN, this._activeEffect, ON, this._maxSimultaneousLights), !FN && this.isFrozen || ((tN.fogEnabled && nN.applyFog && tN.fogMode !== vN.h.FOGMODE_NONE || rN || this.subSurface.refractionTexture || nN.receiveShadows || ON.PREPASS || ON.CLUSTLIGHT_BATCH) && this.bindView(VN), (0, qN.j)(tN, nN, this._activeEffect, !0), ON.NUM_MORPH_INFLUENCERS && (0, qN.y)(nN, this._activeEffect), ON.BAKED_VERTEX_ANIMATION_TEXTURE && nN.bakedVertexAnimationManager?.bind(VN, ON.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, qN.x)(ON, this._activeEffect, tN)), this._afterBind(nN, this._activeEffect, eN), dN.update()
        }
        getAnimatables() {
          const NN = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && NN.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && NN.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && NN.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && NN.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && NN.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && NN.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && NN.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? NN.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && NN.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && NN.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && NN.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && NN.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && NN.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && NN.push(this._microSurfaceTexture), NN
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.UW().environmentTexture
        }
        getActiveTextures() {
          const NN = super.getActiveTextures();
          return this._albedoTexture && NN.push(this._albedoTexture), this._baseWeightTexture && NN.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && NN.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && NN.push(this._ambientTexture), this._opacityTexture && NN.push(this._opacityTexture), this._reflectionTexture && NN.push(this._reflectionTexture), this._emissiveTexture && NN.push(this._emissiveTexture), this._reflectivityTexture && NN.push(this._reflectivityTexture), this._metallicTexture && NN.push(this._metallicTexture), this._metallicReflectanceTexture && NN.push(this._metallicReflectanceTexture), this._reflectanceTexture && NN.push(this._reflectanceTexture), this._microSurfaceTexture && NN.push(this._microSurfaceTexture), this._bumpTexture && NN.push(this._bumpTexture), this._lightmapTexture && NN.push(this._lightmapTexture), NN
        }
        hasTexture(NN) {
          return !!super.hasTexture(NN) || (this._albedoTexture === NN || (this._baseWeightTexture === NN || (this._baseDiffuseRoughnessTexture === NN || (this._ambientTexture === NN || (this._opacityTexture === NN || (this._reflectionTexture === NN || (this._emissiveTexture === NN || (this._reflectivityTexture === NN || (this._metallicTexture === NN || (this._metallicReflectanceTexture === NN || (this._reflectanceTexture === NN || (this._microSurfaceTexture === NN || (this._bumpTexture === NN || this._lightmapTexture === NN)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const NN = this.UW().enableSubSurfaceForPrePass();
          return NN && (NN.enabled = !0), !0
        }
        dispose(NN, nN) {
          this._breakShaderLoadedCheck = !0, nN && (this._environmentBRDFTexture && this.UW().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(NN, nN)
        }
      }, nN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(ON[Symbol.metadata] ?? null) : void 0;
        tN = [(0, bN.c)("_markAllSubMeshesAsMiscDirty")], (0, ZN.i)(NN, null, tN, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "debugMode" in NN,
            get: NN => NN.debugMode,
            set: (NN, nN) => {
              NN.debugMode = nN
            }
          },
          metadata: nN
        }, uN, KN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN.PBRMATERIAL_OPAQUE = VN.c.MATERIAL_OPAQUE, NN.PBRMATERIAL_ALPHATEST = VN.c.MATERIAL_ALPHATEST, NN.PBRMATERIAL_ALPHABLEND = VN.c.MATERIAL_ALPHABLEND, NN.PBRMATERIAL_ALPHATESTANDBLEND = VN.c.MATERIAL_ALPHATESTANDBLEND, NN.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, NN.LIGHTFALLOFF_PHYSICAL = 0, NN.LIGHTFALLOFF_GLTF = 1, NN.LIGHTFALLOFF_STANDARD = 2, NN.ForceGLSL = !1, NN._ShaderLoader = new dn.c((() => [Promise.all([eN.e(683), eN.e(694)]).then((() => eN(68785))), Promise.all([eN.e(688), eN.e(684), eN.e(746), eN.e(697), eN.e(745)]).then((() => eN(68811)))]), (() => [Promise.all([eN.e(702), eN.e(704), eN.e(711)]).then((() => eN(68887))), Promise.all([eN.e(702), eN.e(705), eN.e(749), eN.e(715), eN.e(748)]).then((() => eN(68911)))])), NN
    })();
    Object.getOwnPropertyDescriptor(Jn.prototype, "decalMap") || Object.defineProperty(Jn.prototype, "decalMap", (0, hn.g)("PBRBaseMaterial", "decalMap")), (0, eN(58066).d)();
    var wn = eN(44795);
    var Zn = eN(44874),
      bn = eN(58050),
      Gn = eN(44616),
      sn = eN(44623),
      cn = eN(44724);
    let yn = !1;
    const Cn = new aN.f,
      Mn = new aN.f;
    class Dn extends bn.e {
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
      set wrapU(NN) {
        if (this._textures)
          for (let nN = 0; nN < this._textures.length; nN++) this._textures[nN].wrapU = NN
      }
      set wrapV(NN) {
        if (this._textures)
          for (let nN = 0; nN < this._textures.length; nN++) this._textures[nN].wrapV = NN
      }
      constructor(NN, nN, eN, tN, ON, VN) {
        const uN = !(!ON || !ON.generateMipMaps) && ON.generateMipMaps,
          KN = !(!ON || !ON.generateDepthTexture) && ON.generateDepthTexture,
          HN = ON && ON.depthTextureFormat ? ON.depthTextureFormat : 15,
          FN = !ON || void 0 === ON.doNotChangeAspectRatio || ON.doNotChangeAspectRatio,
          fN = !(!ON || !ON.drawOnlyOnFirstAttachmentByDefault) && ON.drawOnlyOnFirstAttachmentByDefault;
        if (super(NN, nN, tN, uN, FN, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), yn || (yn = !0, sn.ThinEngine.prototype.restoreSingleAttachment = function() {
            const NN = this._gl;
            this.bindAttachments([NN.BACK])
          }, sn.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const NN = this._gl;
            this.bindAttachments([NN.COLOR_ATTACHMENT0])
          }, sn.ThinEngine.prototype.buildTextureLayout = function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const eN = this._gl,
              tN = [];
            if (nN) tN.push(eN.BACK);
            else
              for (let ON = 0; ON < NN.length; ON++) NN[ON] ? tN.push(eN["COLOR_ATTACHMENT" + ON]) : tN.push(eN.NONE);
            return tN
          }, sn.ThinEngine.prototype.bindAttachments = function(NN) {
            const nN = this._gl,
              eN = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, eN)
              for (let tN = 0; tN < NN.length; tN++) NN[tN] !== nN.NONE && eN[tN] && (0, cn.d)(eN[tN].format) && (this._integerMRTAttachmentsMask |= 1 << tN);
            nN.drawBuffers(NN)
          }, sn.ThinEngine.prototype.clearAttachments = function(NN, nN, eN, tN) {
            let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const uN = this._currentRenderTarget?.textures;
            let KN = !1;
            if (eN && NN && uN)
              for (let HN = 0; HN < nN.length; HN++) {
                const NN = uN[HN];
                if (nN[HN] !== this._gl.NONE && NN && (0, cn.d)(NN.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  KN = !0;
                  break
                }
              }
            if (!KN || !NN || !uN) return this.bindAttachments(nN), void this.clear(NN, eN, tN, ON, VN);
            this.bindAttachments(nN), this._applyColorWriteState();
            for (let HN = 0; HN < nN.length; HN++) {
              const eN = uN[HN];
              if (nN[HN] !== this._gl.NONE && eN) {
                let nN = NN;
                if ((0, cn.d)(eN.format)) {
                  const tN = (0, cn.h)(eN.type);
                  nN = tN ? Cn : Mn;
                  const ON = tN ? 255 : 1;
                  nN.r = Math.round(NN.r * ON), nN.g = Math.round(NN.g * ON), nN.b = Math.round(NN.b * ON), nN.a = Math.round(NN.a * ON)
                }
                this._clearColorAttachment(HN, nN, eN.format, eN.type)
              }
            }
            if (tN || ON) {
              const NN = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, tN, ON, VN)
              } finally {
                this._integerMRTAttachmentsMask = NN
              }
            }
          }, sn.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, NN.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(NN), nN || this.generateMipMapsMultiFramebuffer(NN), eN && (NN._MSAAFramebuffer && this._bindUnboundFramebuffer(NN._framebuffer), eN()), this._bindUnboundFramebuffer(null)
          }, sn.ThinEngine.prototype.createMultipleRenderTarget = function(NN, nN) {
            let eN, tN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              ON = !1,
              VN = !0,
              uN = !1,
              KN = !1,
              HN = 1,
              FN = 1,
              fN = [],
              rN = [],
              dN = [],
              LN = [],
              BN = [],
              jN = [],
              TN = [],
              hN = [],
              RN = [],
              XN = !1;
            const YN = this._createHardwareRenderTargetWrapper(!0, !1, NN);
            void 0 !== nN && (ON = void 0 !== nN.generateMipMaps && nN.generateMipMaps, VN = void 0 === nN.generateDepthBuffer || nN.generateDepthBuffer, uN = void 0 !== nN.generateStencilBuffer && nN.generateStencilBuffer, KN = void 0 !== nN.generateDepthTexture && nN.generateDepthTexture, HN = nN.TfN ?? 1, FN = nN.samples ?? FN, fN = nN.types || fN, rN = nN.samplingModes || rN, dN = nN.useSRGBBuffers || dN, LN = nN.formats || LN, BN = nN.targetTypes || BN, jN = nN.faceIndex || jN, TN = nN.layerIndex || TN, hN = nN.layerCounts || hN, RN = nN.labels || RN, XN = nN.dontCreateTextures ?? !1, this.Zj > 1 && (13 === nN.depthTextureFormat || 17 === nN.depthTextureFormat || 16 === nN.depthTextureFormat || 14 === nN.depthTextureFormat || 18 === nN.depthTextureFormat) && (eN = nN.depthTextureFormat)), void 0 === eN && (eN = uN ? 13 : 14);
            const gN = this._gl,
              JN = this._currentFramebuffer,
              iN = gN.createFramebuffer();
            this._bindUnboundFramebuffer(iN);
            const wN = NN.width ?? NN,
              ZN = NN.height ?? NN,
              bN = [],
              sN = [],
              cN = this.Zj > 1 && (13 === eN || 17 === eN || 18 === eN);
            YN.label = nN?.label ?? "MultiRenderTargetWrapper", YN._framebuffer = iN, YN._generateDepthBuffer = KN || VN, YN._generateStencilBuffer = KN ? cN : uN, YN._depthStencilBuffer = this._setupFramebufferDepthAttachments(YN._generateStencilBuffer, YN._generateDepthBuffer, wN, ZN, 1, eN), YN._attachments = sN;
            for (let oN = 0; oN < HN; oN++) {
              let NN = rN[oN] || 3,
                nN = fN[oN] || 0,
                eN = dN[oN] || !1;
              const tN = LN[oN] || 5,
                VN = BN[oN] || 3553,
                uN = hN[oN] ?? 1;
              (1 !== nN || this._caps.textureFloatLinearFiltering) && (2 !== nN || this._caps.textureHalfFloatLinearFiltering) || (NN = 1);
              const KN = this._getSamplingParameters(NN, ON);
              1 !== nN || this._caps.textureFloat || (nN = 0, GN.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), eN = eN && this._caps.supportSRGBBuffers && (this.Zj > 1 || this.isWebGPU);
              const HN = this.Zj > 1,
                FN = gN[HN ? "COLOR_ATTACHMENT" + oN : "COLOR_ATTACHMENT" + oN + "_WEBGL"];
              if (sN.push(FN), -1 === VN || XN) continue;
              const jN = new Gn.c(this, 6);
              bN[oN] = jN, gN.activeTexture(gN["TEXTURE" + oN]), gN.bindTexture(VN, jN._hardwareTexture.underlyingResource), gN.texParameteri(VN, gN.TEXTURE_MAG_FILTER, KN.mag), gN.texParameteri(VN, gN.TEXTURE_MIN_FILTER, KN.min), gN.texParameteri(VN, gN.TEXTURE_WRAP_S, gN.CLAMP_TO_EDGE), gN.texParameteri(VN, gN.TEXTURE_WRAP_T, gN.CLAMP_TO_EDGE);
              const TN = this._getRGBABufferInternalSizedFormat(nN, tN, eN),
                JN = this._getInternalFormat(tN),
                iN = this._getWebGLTextureType(nN);
              if (!HN || 35866 !== VN && 32879 !== VN)
                if (34067 === VN) {
                  for (let NN = 0; NN < 6; NN++) gN.texImage2D(gN.TEXTURE_CUBE_MAP_POSITIVE_X + NN, 0, TN, wN, ZN, 0, JN, iN, null);
                  jN.isCube = !0
                } else gN.texImage2D(gN.TEXTURE_2D, 0, TN, wN, ZN, 0, JN, iN, null);
              else 35866 === VN ? jN.is2DArray = !0 : jN.is3D = !0, jN.baseDepth = jN.depth = uN, gN.texImage3D(VN, 0, TN, wN, ZN, uN, 0, JN, iN, null);
              ON && gN.generateMipmap(VN), this._bindTextureDirectly(VN, null), jN.baseWidth = wN, jN.baseHeight = ZN, jN.width = wN, jN.height = ZN, jN.isReady = !0, jN.samples = 1, jN.generateMipMaps = ON, jN.samplingMode = NN, jN.type = nN, jN._useSRGBBuffer = eN, jN.format = tN, jN.label = RN[oN] ?? YN.label + "-Texture" + oN, this._internalTexturesCache.push(jN)
            }
            if (KN && this._caps.depthTextureExtension && !XN) {
              const NN = new Gn.c(this, 14);
              let nN = 5,
                tN = gN.DEPTH_COMPONENT16,
                VN = gN.DEPTH_COMPONENT,
                uN = gN.UNSIGNED_SHORT,
                KN = gN.DEPTH_ATTACHMENT;
              this.Zj < 2 ? tN = gN.DEPTH_COMPONENT : 14 === eN ? (nN = 1, uN = gN.FLOAT, tN = gN.DEPTH_COMPONENT32F) : 18 === eN ? (nN = 0, uN = gN.FLOAT_32_UNSIGNED_INT_24_8_REV, tN = gN.DEPTH32F_STENCIL8, VN = gN.DEPTH_STENCIL, KN = gN.DEPTH_STENCIL_ATTACHMENT) : 16 === eN ? (nN = 0, uN = gN.UNSIGNED_INT, tN = gN.DEPTH_COMPONENT24, KN = gN.DEPTH_ATTACHMENT) : 13 !== eN && 17 !== eN || (nN = 12, uN = gN.UNSIGNED_INT_24_8, tN = gN.DEPTH24_STENCIL8, VN = gN.DEPTH_STENCIL, KN = gN.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(gN.TEXTURE_2D, NN, !0), gN.texParameteri(gN.TEXTURE_2D, gN.TEXTURE_MAG_FILTER, gN.NEAREST), gN.texParameteri(gN.TEXTURE_2D, gN.TEXTURE_MIN_FILTER, gN.NEAREST), gN.texParameteri(gN.TEXTURE_2D, gN.TEXTURE_WRAP_S, gN.CLAMP_TO_EDGE), gN.texParameteri(gN.TEXTURE_2D, gN.TEXTURE_WRAP_T, gN.CLAMP_TO_EDGE), gN.texImage2D(gN.TEXTURE_2D, 0, tN, wN, ZN, 0, VN, uN, null), gN.framebufferTexture2D(gN.FRAMEBUFFER, KN, gN.TEXTURE_2D, NN._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(gN.TEXTURE_2D, null), YN._depthStencilTexture = NN, YN._depthStencilTextureWithStencil = cN, NN.baseWidth = wN, NN.baseHeight = ZN, NN.width = wN, NN.height = ZN, NN.isReady = !0, NN.samples = 1, NN.generateMipMaps = ON, NN.samplingMode = 1, NN.format = eN, NN.type = nN, NN.label = YN.label + "-DepthStencil", bN[HN] = NN, this._internalTexturesCache.push(NN)
            }
            if (YN.setTextures(bN), tN && gN.drawBuffers(sN), this._bindUnboundFramebuffer(JN), YN.setLayerAndFaceIndices(TN, jN), this.resetTextureCache(), XN) {
              if (FN > 1) {
                const NN = gN.createFramebuffer();
                if (!NN) throw new Error("Unable to create multi sampled framebuffer");
                YN._samples = FN, YN._MSAAFramebuffer = NN, HN > 0 && tN && (this._bindUnboundFramebuffer(NN), gN.drawBuffers(sN), this._bindUnboundFramebuffer(JN))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(YN, FN, tN);
            return YN
          }, sn.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(NN, nN) {
            let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Zj < 2 || !NN) return 1;
            if (NN.samples === nN) return nN;
            const tN = this._gl;
            nN = Math.min(nN, this.getCaps().maxMSAASamples), NN._depthStencilBuffer && (tN.deleteRenderbuffer(NN._depthStencilBuffer), NN._depthStencilBuffer = null), NN._MSAAFramebuffer && (tN.deleteFramebuffer(NN._MSAAFramebuffer), NN._MSAAFramebuffer = null);
            const ON = NN._attachments.length;
            for (let uN = 0; uN < ON; uN++) {
              const nN = NN.textures[uN]._hardwareTexture;
              nN?.releaseMSAARenderBuffers()
            }
            if (nN > 1 && "function" === typeof tN.renderbufferStorageMultisample) {
              const VN = tN.createFramebuffer();
              if (!VN) throw new Error("Unable to create multi sampled framebuffer");
              NN._MSAAFramebuffer = VN, this._bindUnboundFramebuffer(VN);
              const uN = [];
              for (let eN = 0; eN < ON; eN++) {
                const ON = NN.textures[eN],
                  VN = ON._hardwareTexture,
                  KN = tN[this.Zj > 1 ? "COLOR_ATTACHMENT" + eN : "COLOR_ATTACHMENT" + eN + "_WEBGL"],
                  HN = this._createRenderBuffer(ON.width, ON.height, nN, -1, this._getRGBABufferInternalSizedFormat(ON.type, ON.format, ON._useSRGBBuffer), KN);
                if (!HN) throw new Error("Unable to create multi sampled framebuffer");
                VN.addMSAARenderBuffer(HN), ON.samples = nN, uN.push(KN)
              }
              eN && tN.drawBuffers(uN)
            } else this._bindUnboundFramebuffer(NN._framebuffer);
            const VN = NN._depthStencilTexture ? NN._depthStencilTexture.format : void 0;
            return NN._depthStencilBuffer = this._setupFramebufferDepthAttachments(NN._generateStencilBuffer, NN._generateDepthBuffer, NN.width, NN.height, nN, VN), this._bindUnboundFramebuffer(null), NN._samples = nN, nN
          }, sn.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(NN) {
            const nN = NN,
              eN = this._gl;
            if (nN.isMulti)
              for (let tN = 0; tN < nN._attachments.length; tN++) {
                const NN = nN.textures[tN];
                !NN?.generateMipMaps || NN?.isCube || NN?.is3D || (this._bindTextureDirectly(eN.TEXTURE_2D, NN, !0), eN.generateMipmap(eN.TEXTURE_2D), this._bindTextureDirectly(eN.TEXTURE_2D, null))
              }
          }, sn.ThinEngine.prototype.resolveMultiFramebuffer = function(NN) {
            const nN = NN,
              eN = this._gl;
            if (!nN._MSAAFramebuffer || !nN.isMulti) return;
            let tN = nN.resolveMSAAColors ? eN.COLOR_BUFFER_BIT : 0;
            tN |= nN._generateDepthBuffer && nN.resolveMSAADepth ? eN.DEPTH_BUFFER_BIT : 0, tN |= nN._generateStencilBuffer && nN.resolveMSAAStencil ? eN.STENCIL_BUFFER_BIT : 0;
            const ON = nN._attachments,
              VN = ON.length;
            eN.bindFramebuffer(eN.READ_FRAMEBUFFER, nN._MSAAFramebuffer), eN.bindFramebuffer(eN.DRAW_FRAMEBUFFER, nN._framebuffer);
            for (let uN = 0; uN < VN; uN++) {
              const NN = nN.textures[uN];
              for (let nN = 0; nN < VN; nN++) ON[nN] = eN.NONE;
              ON[uN] = eN[this.Zj > 1 ? "COLOR_ATTACHMENT" + uN : "COLOR_ATTACHMENT" + uN + "_WEBGL"], eN.readBuffer(ON[uN]), eN.drawBuffers(ON), eN.blitFramebuffer(0, 0, NN.width, NN.height, 0, 0, NN.width, NN.height, tN, eN.NEAREST)
            }
            for (let uN = 0; uN < VN; uN++) ON[uN] = eN[this.Zj > 1 ? "COLOR_ATTACHMENT" + uN : "COLOR_ATTACHMENT" + uN + "_WEBGL"];
            eN.drawBuffers(ON), eN.bindFramebuffer(this._gl.FRAMEBUFFER, nN._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = VN;
        const rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [],
          hN = [],
          RN = [];
        this._initTypes(eN, rN, dN, LN, BN, jN, TN, hN, RN, ON);
        const XN = !ON || void 0 === ON.generateDepthBuffer || ON.generateDepthBuffer,
          YN = !(!ON || void 0 === ON.generateStencilBuffer) && ON.generateStencilBuffer,
          gN = ON && ON.samples ? ON.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: dN,
          generateMipMaps: uN,
          generateDepthBuffer: XN,
          generateStencilBuffer: YN,
          generateDepthTexture: KN,
          depthTextureFormat: HN,
          types: rN,
          TfN: eN,
          useSRGBBuffers: LN,
          samples: gN,
          formats: BN,
          targetTypes: jN,
          faceIndex: TN,
          layerIndex: hN,
          layerCounts: RN,
          labels: VN,
          label: NN
        }, this._count = eN, this._drawOnlyOnFirstAttachmentByDefault = fN, eN > 0 && (this._createInternalTextures(), this._createTextures(VN))
      }
      _initTypes(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        for (let fN = 0; fN < NN; fN++) FN && FN.types && void 0 !== FN.types[fN] ? nN.push(FN.types[fN]) : nN.push(FN && FN.defaultType ? FN.defaultType : 0), FN && FN.samplingModes && void 0 !== FN.samplingModes[fN] ? eN.push(FN.samplingModes[fN]) : eN.push(cN.d.BILINEAR_SAMPLINGMODE), FN && FN.useSRGBBuffers && void 0 !== FN.useSRGBBuffers[fN] ? tN.push(FN.useSRGBBuffers[fN]) : tN.push(!1), FN && FN.formats && void 0 !== FN.formats[fN] ? ON.push(FN.formats[fN]) : ON.push(5), FN && FN.targetTypes && void 0 !== FN.targetTypes[fN] ? VN.push(FN.targetTypes[fN]) : VN.push(3553), FN && FN.faceIndex && void 0 !== FN.faceIndex[fN] ? uN.push(FN.faceIndex[fN]) : uN.push(0), FN && FN.layerIndex && void 0 !== FN.layerIndex[fN] ? KN.push(FN.layerIndex[fN]) : KN.push(0), FN && FN.layerCounts && void 0 !== FN.layerCounts[fN] ? HN.push(FN.layerCounts[fN]) : HN.push(1)
      }
      _createInternaTextureIndexMapping() {
        const NN = {},
          nN = [];
        if (!this._renderTarget) return nN;
        const eN = this._renderTarget.textures;
        for (let tN = 0; tN < eN.length; tN++) {
          const ON = eN[tN];
          if (!ON) continue;
          const VN = NN[ON.uniqueId];
          void 0 !== VN ? nN[tN] = VN : NN[ON.uniqueId] = tN
        }
        return nN
      }
      _rebuild() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || NN) return;
        const tN = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), nN && (this._releaseTextures(), this._createTextures(eN));
        const ON = this._renderTarget.textures;
        for (let VN = 0; VN < ON.length; VN++) {
          const NN = this._textures[VN];
          void 0 !== tN[VN] && this._renderTarget.setTexture(ON[tN[VN]], VN), NN._texture = ON[VN], NN._texture && (NN._noMipmap = !NN._texture.useMipMaps, NN._useSRGBBuffer = NN._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let NN = 0; NN < this._textures.length; NN++) this._textures[NN]._texture = null, this._textures[NN].dispose()
      }
      _createTextures(NN) {
        const nN = this._renderTarget.textures;
        this._textures = [];
        for (let eN = 0; eN < nN.length; eN++) {
          const tN = new cN.d(null, this.UW());
          NN?.[eN] && (tN.name = NN[eN]), tN._texture = nN[eN], tN._texture && (tN._noMipmap = !tN._texture.useMipMaps, tN._useSRGBBuffer = tN._texture._useSRGBBuffer), this._textures.push(tN)
        }
      }
      setInternalTexture(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === nN && (this._texture = NN), this.renderTarget.setTexture(NN, nN, eN), this.textures[nN] || (this.textures[nN] = new cN.d(null, this.UW()), this.textures[nN].name = this._textureNames?.[nN] ?? this.textures[nN].name), this.textures[nN]._texture = NN, this.textures[nN]._noMipmap = !NN.useMipMaps, this.textures[nN]._useSRGBBuffer = NN._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[nN] = NN.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[nN] = NN.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[nN] = NN._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[nN])) {
          let eN;
          eN = NN.is2DArray ? 35866 : NN.isCube ? 34067 : NN.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[nN] = eN
        }
      }
      setLayerAndFaceIndex(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[NN] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[NN] = nN), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[NN] = eN), this.renderTarget.setLayerAndFaceIndex(NN, nN, eN))
      }
      setLayerAndFaceIndices(NN, nN) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = NN, this._multiRenderTargetOptions.faceIndex = nN, this.renderTarget.setLayerAndFaceIndices(NN, nN))
      }
      get samples() {
        return this._samples
      }
      set samples(NN) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(NN) : this._samples = NN
      }
      resize(NN) {
        this._processSizeParameter(NN), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(NN, nN, eN) {
        this._multiRenderTargetOptions.TfN = NN, this._count = NN;
        const tN = [],
          ON = [],
          VN = [],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [];
        this._textureNames = eN, this._initTypes(NN, tN, ON, VN, uN, KN, HN, FN, fN, nN), this._multiRenderTargetOptions.types = tN, this._multiRenderTargetOptions.samplingModes = ON, this._multiRenderTargetOptions.useSRGBBuffers = VN, this._multiRenderTargetOptions.formats = uN, this._multiRenderTargetOptions.targetTypes = KN, this._multiRenderTargetOptions.faceIndex = HN, this._multiRenderTargetOptions.layerIndex = FN, this._multiRenderTargetOptions.layerCounts = fN, this._multiRenderTargetOptions.labels = eN, this._rebuild(!1, !0, eN)
      }
      _unbindFrameBuffer(NN, nN) {
        this._renderTarget && NN.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(nN)
        }))
      }
      dispose() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), NN ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const NN = this._renderTarget?.textures;
        if (NN) {
          for (let nN = NN.length - 1; nN >= 0; nN--) this._textures[nN]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var pn = eN(44943);
    class vn {
      constructor(NN) {
        this.name = pn.c.NAME_GEOMETRYBUFFERRENDERER, this.VT = NN
      }
      register() {
        this.VT._gatherRenderTargetsStage.registerStep(pn.c.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(NN) {
        this.VT._geometryBufferRenderer && NN.push(this.VT._geometryBufferRenderer.getGBuffer())
      }
    }
    let In = !1;
    var Sn;
    ! function(NN) {
      NN[NN.Small = 0] = "Small", NN[NN.Medium = 1] = "Medium", NN[NN.Large = 2] = "Large", NN[NN.ExtraLarge = 3] = "ExtraLarge"
    }(Sn || (Sn = {}));
    const kn = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      Un = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Qn {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(NN) {
        if (NN && this._enableMeshBlendTag && !this._scene.zB().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = NN
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(NN) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = NN, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(NN, nN) {
        NN === Qn.POSITION_TEXTURE_TYPE ? (this._positionIndex = nN, this._enablePosition = !0) : NN === Qn.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = nN, this._enableVelocity = !0) : NN === Qn.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = nN, this._enableVelocityLinear = !0) : NN === Qn.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = nN, this._enableReflectivity = !0) : NN === Qn.DEPTH_TEXTURE_TYPE ? (this._depthIndex = nN, this._enableDepth = !0) : NN === Qn.NORMAL_TEXTURE_TYPE ? (this._normalIndex = nN, this._enableNormal = !0) : NN === Qn.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = nN, this._enableScreenspaceDepth = !0) : NN === Qn.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = nN, this._enableIrradiance = !0) : NN === Qn.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = nN, this._enableObjectId = !0) : NN === Qn.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = nN, this._enableMeshBlendTag = !0)
      }
      _setAttachments(NN) {
        this._attachmentsFromPrePass = NN
      }
      _linkInternalTexture(NN) {
        this._multiRenderTarget.setInternalTexture(NN, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(NN) {
        this._multiRenderTarget.renderList = NN
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(NN) {
        switch (NN) {
          case Qn.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Qn.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Qn.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Qn.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Qn.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Qn.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Qn.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Qn.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Qn.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Qn.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(NN) {
        this._enableDepth = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(NN) {
        this._enableNormal = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(NN) {
        this._enablePosition = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(NN) {
        this._enableVelocity = NN, NN || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = NN
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(NN) {
        this._enableVelocityLinear = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(NN) {
        this._enableReflectivity = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(NN) {
        this._enableScreenspaceDepth = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(NN) {
        this._enableIrradiance = NN, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(NN) {
        if (NN && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (NN && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (NN && !this._enableObjectId && !this._linkedWithPrePass) {
          const NN = this._scene.zB(),
            nN = Math.min(NN.getCaps().maxDrawBuffers ?? 1, 8),
            eN = this._assignRenderTargetIndices()[0] + 1;
          if (NN.getCaps().drawBuffersExtension && eN > nN) throw new Error(`GeometryBufferRenderer: ${eN} color attachments were requested, but this engine supports at most ${nN}`)
        }
        this._enableObjectId = NN, NN || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(NN) {
        if (this._enableMeshBlendTag !== NN) {
          if (NN) {
            const NN = this._scene.zB();
            if (! function(NN) {
                return "NATIVE" !== NN.shaderPlatformName && (NN.isWebGPU || 2 === NN.Zj)
              }(NN)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !NN.isWebGPU && !NN.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const nN = Math.min(NN.getCaps().maxDrawBuffers ?? 1, 8),
                eN = this._assignRenderTargetIndices()[0] + 1;
              if (NN.getCaps().drawBuffersExtension && eN > nN) throw new Error(`GeometryBufferRenderer: ${eN} color attachments were requested, but this engine supports at most ${nN}`)
            }
          }
          this._enableMeshBlendTag = NN, NN || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get VT() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        var ON;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new aN.f(0, 0, 0, 0), this._clearDepthColor = new aN.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = NN, this._ratioOrDimensions = nN, this._useUbo = NN.zB().supportsUniformBuffers, this._depthFormat = eN, this._textureTypesAndFormats = tN || {}, this._initShaderSourceAsync(), ON = Qn, In || (In = !0, Object.defineProperty(vN.h.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(NN) {
            NN && NN.isSupported && (this._geometryBufferRenderer = NN)
          },
          enumerable: !0,
          configurable: !0
        }), vN.h.prototype.enableGeometryBufferRenderer = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            eN = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new ON(this, NN, nN, eN), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, vN.h.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, ON._SceneComponentInitialization = NN => {
          let nN = NN._getComponent(pn.c.NAME_GEOMETRYBUFFERRENDERER);
          nN || (nN = new vn(NN), NN.YuN(nN))
        }), Qn._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.zB().isWebGPU && !Qn.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([eN.e(703).then((() => eN(69116))), Promise.all([eN.e(702), eN.e(714)]).then((() => eN(69123)))])) : await Promise.all([eN.e(686).then((() => eN(69127))), eN.e(685).then((() => eN(69129)))]), this._shadersLoaded = !0
      }
      isReady(NN, nN) {
        if (!this._shadersLoaded) return !1;
        const eN = NN.ej();
        if (eN && eN.disableDepthWrite) return !1;
        if (function(NN) {
            return NN._isGaussianSplatting || "GaussianSplattingMesh" === (nN = NN.getClassName()) || "GaussianSplattingStream" === nN;
            var nN
          }(NN.getMesh())) return !1;
        const tN = [],
          ON = [SN.i.PositionKind],
          VN = NN.getMesh();
        VN.isVerticesDataPresent(SN.i.NormalKind) && (tN.push("#define HAS_NORMAL_ATTRIBUTE"), ON.push(SN.i.NormalKind));
        let uN = !1,
          KN = !1;
        if (eN) {
          let NN = !1;
          if (eN.needAlphaTestingForMesh(VN) && eN.getAlphaTestTexture() && (tN.push("#define ALPHATEST"), tN.push(`#define ALPHATEST_UV${eN.getAlphaTestTexture().coordinatesIndex+1}`), NN = !0), (eN.bumpTexture || eN.normalTexture || eN.geometryNormalTexture) && WN.d.BumpTextureEnabled) {
            const nN = eN.bumpTexture || eN.normalTexture || eN.geometryNormalTexture;
            tN.push("#define BUMP"), tN.push(`#define BUMP_UV${nN.coordinatesIndex+1}`), NN = !0
          }
          if (this._enableReflectivity) {
            let nN = !1;
            if ("PBRMetallicRoughnessMaterial" === eN.getClassName()) eN.metallicRoughnessTexture && (tN.push("#define ORMTEXTURE"), tN.push(`#define REFLECTIVITY_UV${eN.metallicRoughnessTexture.coordinatesIndex+1}`), tN.push("#define METALLICWORKFLOW"), NN = !0, nN = !0), null != eN.metallic && (tN.push("#define METALLIC"), tN.push("#define METALLICWORKFLOW"), nN = !0), null != eN.roughness && (tN.push("#define ROUGHNESS"), tN.push("#define METALLICWORKFLOW"), nN = !0), nN && (eN.baseTexture && (tN.push("#define ALBEDOTEXTURE"), tN.push(`#define ALBEDO_UV${eN.baseTexture.coordinatesIndex+1}`), eN.baseTexture.gammaSpace && tN.push("#define GAMMAALBEDO"), NN = !0), eN.baseColor && tN.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === eN.getClassName()) eN.specularGlossinessTexture ? (tN.push("#define SPECULARGLOSSINESSTEXTURE"), tN.push(`#define REFLECTIVITY_UV${eN.specularGlossinessTexture.coordinatesIndex+1}`), NN = !0, eN.specularGlossinessTexture.gammaSpace && tN.push("#define GAMMAREFLECTIVITYTEXTURE")) : eN.specularColor && tN.push("#define REFLECTIVITYCOLOR"), null != eN.glossiness && tN.push("#define GLOSSINESS");
            else if ("PBRMaterial" === eN.getClassName()) eN.metallicTexture && (tN.push("#define ORMTEXTURE"), tN.push(`#define REFLECTIVITY_UV${eN.metallicTexture.coordinatesIndex+1}`), tN.push("#define METALLICWORKFLOW"), NN = !0, nN = !0), null != eN.metallic && (tN.push("#define METALLIC"), tN.push("#define METALLICWORKFLOW"), nN = !0), null != eN.roughness && (tN.push("#define ROUGHNESS"), tN.push("#define METALLICWORKFLOW"), nN = !0), nN ? (eN.albedoTexture && (tN.push("#define ALBEDOTEXTURE"), tN.push(`#define ALBEDO_UV${eN.albedoTexture.coordinatesIndex+1}`), eN.albedoTexture.gammaSpace && tN.push("#define GAMMAALBEDO"), NN = !0), eN.albedoColor && tN.push("#define ALBEDOCOLOR")) : (eN.reflectivityTexture ? (tN.push("#define SPECULARGLOSSINESSTEXTURE"), tN.push(`#define REFLECTIVITY_UV${eN.reflectivityTexture.coordinatesIndex+1}`), eN.reflectivityTexture.gammaSpace && tN.push("#define GAMMAREFLECTIVITYTEXTURE"), NN = !0) : eN.reflectivityColor && tN.push("#define REFLECTIVITYCOLOR"), null != eN.microSurface && tN.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === eN.getClassName()) eN.specularTexture && (tN.push("#define REFLECTIVITYTEXTURE"), tN.push(`#define REFLECTIVITY_UV${eN.specularTexture.coordinatesIndex+1}`), eN.specularTexture.gammaSpace && tN.push("#define GAMMAREFLECTIVITYTEXTURE"), NN = !0), eN.specularColor && tN.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === eN.getClassName()) {
              const nN = eN;
              tN.push("#define METALLIC"), tN.push("#define ROUGHNESS"), nN._useRoughnessFromMetallicTextureGreen && nN.baseMetalnessTexture ? (tN.push("#define ORMTEXTURE"), tN.push(`#define REFLECTIVITY_UV${nN.baseMetalnessTexture.coordinatesIndex+1}`), NN = !0) : nN.baseMetalnessTexture ? (tN.push("#define METALLIC_TEXTURE"), tN.push(`#define METALLIC_UV${nN.baseMetalnessTexture.coordinatesIndex+1}`), NN = !0) : nN.specularRoughnessTexture && (tN.push("#define ROUGHNESS_TEXTURE"), tN.push(`#define ROUGHNESS_UV${nN.specularRoughnessTexture.coordinatesIndex+1}`), NN = !0), nN.baseColorTexture && (tN.push("#define ALBEDOTEXTURE"), tN.push(`#define ALBEDO_UV${nN.baseColorTexture.coordinatesIndex+1}`), nN.baseColorTexture.gammaSpace && tN.push("#define GAMMAALBEDO"), NN = !0), nN.baseColor && tN.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (tN.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === eN.getClassName())) {
            const nN = eN;
            nN.subsurfaceWeight > 0 && nN.subsurfaceWeightTexture && (tN.push("#define SUBSURFACE_WEIGHT"), tN.push(`#define SUBSURFACEWEIGHT_UV${nN.subsurfaceWeightTexture.coordinatesIndex+1}`), NN = !0), nN.transmissionWeight > 0 && nN.transmissionWeightTexture && (tN.push("#define TRANSMISSION_WEIGHT"), tN.push(`#define TRANSMISSIONWEIGHT_UV${nN.transmissionWeightTexture.coordinatesIndex+1}`), NN = !0)
          }
          NN && (tN.push("#define NEED_UV"), VN.isVerticesDataPresent(SN.i.UVKind) && (ON.push(SN.i.UVKind), tN.push("#define UV1"), uN = !0), VN.isVerticesDataPresent(SN.i.UV2Kind) && (ON.push(SN.i.UV2Kind), tN.push("#define UV2"), KN = !0))
        }
        if (this._enableDepth && (tN.push("#define DEPTH"), tN.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (tN.push("#define NORMAL"), tN.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (tN.push("#define POSITION"), tN.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (tN.push("#define VELOCITY"), tN.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(VN) && tN.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (tN.push("#define VELOCITY_LINEAR"), tN.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(VN) && tN.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (tN.push("#define REFLECTIVITY"), tN.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (tN.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), tN.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          tN.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), tN.push("#define IRRADIANCE");
          const NN = this._scene;
          if (NN.environmentTexture) {
            const nN = {};
            let ON = !1,
              VN = 0;
            "OpenPBRMaterial" !== eN.getClassName() && "StandardMaterial" !== eN.getClassName() && "PBRMetallicRoughnessMaterial" !== eN.getClassName() && "PBRSpecularGlossinessMaterial" !== eN.getClassName() && "PBRMaterial" !== eN.getClassName() || (ON = !!eN.realtimeFiltering, VN = eN.realtimeFilteringQuality || 0), (0, qN.$)(NN, NN.environmentTexture, nN, ON, VN, !0);
            for (const NN in nN) nN[NN] && tN.push("#define " + NN);
            nN.USEIRRADIANCEMAP || tN.push("#define SPHERICAL_HARMONICS");
            const uN = NN.postProcessRenderPipelineManager.supportedPipelines.find((NN => "IBLShadowsRenderPipeline" === NN.getClassName()));
            if (uN) {
              const NN = uN;
              NN._getAccumulatedTexture() && (tN.push("#define IBL_SHADOW_TEXTURE"), NN.coloredShadows && tN.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (tN.push("#define OBJECT_ID"), tN.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (tN.push("#define MESH_BLEND_TAG"), tN.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && tN.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && tN.push("#define ENCODE_NORMAL"), VN.useBones && VN.computeBonesUsingShaders && VN.skeleton ? (ON.push(SN.i.MatricesIndicesKind), ON.push(SN.i.MatricesWeightsKind), VN.numBoneInfluencers > 4 && (ON.push(SN.i.MatricesIndicesExtraKind), ON.push(SN.i.MatricesWeightsExtraKind)), tN.push("#define NUM_BONE_INFLUENCERS " + VN.numBoneInfluencers), tN.push("#define BONETEXTURE " + VN.skeleton.isUsingTextureForMatrices), tN.push("#define BonesPerMesh " + (VN.skeleton.bones.length + 1))) : (tN.push("#define NUM_BONE_INFLUENCERS 0"), tN.push("#define BONETEXTURE false"), tN.push("#define BonesPerMesh 0"));
        const HN = VN.morphTargetManager ? (0, qN.S)(VN.morphTargetManager, tN, ON, VN, !0, !0, !1, uN, KN, !1) : 0;
        nN && (tN.push("#define INSTANCES"), (0, qN.vb)(ON, this._enableVelocity || this._enableVelocityLinear), NN.getRenderingMesh().hasThinInstances && tN.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? tN.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : tN.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, fn.f)(eN, this._scene, tN);
        const FN = this._scene.zB(),
          fN = NN._getDrawWrapper(void 0, !0),
          rN = fN.defines,
          dN = tN.join("\n");
        return rN !== dN && fN.setEffect(FN.createEffect("geometry", {
          attributes: ON,
          uniformsNames: Un,
          samplers: kn,
          defines: dN,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: HN
          },
          shaderLanguage: this.shaderLanguage
        }, FN), dN), fN.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(NN) {
        if (this._enableObjectId && 1 !== NN) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== NN) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = NN
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.zB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.VT.zB()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.VT.zB().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const NN = [],
          nN = [];
        let eN = 0;
        return this._enableDepth && (this._depthIndex = eN, eN++, NN.push("gBuffer_Depth"), nN.push(this._textureTypesAndFormats[Qn.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = eN, eN++, NN.push("gBuffer_Normal"), nN.push(this._textureTypesAndFormats[Qn.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = eN, eN++, NN.push("gBuffer_Position"), nN.push(this._textureTypesAndFormats[Qn.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = eN, eN++, NN.push("gBuffer_Velocity"), nN.push(this._textureTypesAndFormats[Qn.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = eN, eN++, NN.push("gBuffer_VelocityLinear"), nN.push(this._textureTypesAndFormats[Qn.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = eN, eN++, NN.push("gBuffer_Reflectivity"), nN.push(this._textureTypesAndFormats[Qn.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = eN, eN++, NN.push("gBuffer_ScreenspaceDepth"), nN.push(this._textureTypesAndFormats[Qn.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = eN, eN++, NN.push("gBuffer_Irradiance"), nN.push(this._textureTypesAndFormats[Qn.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = eN, eN++, NN.push("gBuffer_ObjectId"), nN.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = eN, eN++, NN.push("gBuffer_MeshBlendTag"), nN.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [eN, NN, nN]
      }
      _createRenderTargets() {
        const NN = this._scene.zB(),
          [nN, eN, tN] = this._assignRenderTargetIndices(),
          ON = Math.min(NN.getCaps().maxDrawBuffers ?? 1, 8);
        if (NN.getCaps().drawBuffersExtension && nN > ON) throw new Error(`GeometryBufferRenderer: ${nN} color attachments were requested, but this engine supports at most ${ON}`);
        let uN = 0;
        NN._caps.textureFloat && NN._caps.textureFloatLinearFiltering ? uN = 1 : NN._caps.textureHalfFloat && NN._caps.textureHalfFloatLinearFiltering && (uN = 2);
        const KN = this._getRenderTargetDimensions(),
          HN = [],
          FN = [],
          fN = [];
        for (const VN of tN) VN ? (HN.push(VN.textureType), FN.push(VN.textureFormat), fN.push(VN.samplingMode ?? 2)) : (HN.push(uN), FN.push(5), fN.push(2));
        if (this._normalsAreUnsigned = 11 === HN[Qn.NORMAL_TEXTURE_TYPE] || 13 === HN[Qn.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new Dn("gBuffer", KN, nN, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: HN,
            formats: FN,
            samplingModes: fN,
            depthTextureFormat: this._depthFormat
          }, eN.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = cN.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = cN.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const rN = [!0],
          dN = [!1],
          LN = [!0];
        for (let VN = 1; VN < nN; ++VN) rN.push(!0), LN.push(!1), dN.push(!0);
        const BN = NN.buildTextureLayout(rN),
          jN = NN.buildTextureLayout(dN),
          TN = NN.buildTextureLayout(LN);
        this._multiRenderTarget.onClearObservable.add((NN => {
          const nN = this.useSpecificClearForDepthTexture ? jN : BN;
          NN.clearAttachments(this._clearColor, nN, !0, !0, !0), this.useSpecificClearForDepthTexture && NN.clearAttachments(this._clearDepthColor, TN, !0, !1, !1), NN.bindAttachments(BN)
        })), this._resizeObserver = NN.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const hN = NN => {
          const nN = NN.getRenderingMesh(),
            eN = NN.getEffectiveMesh(),
            tN = this._scene,
            ON = tN.zB(),
            uN = NN.ej();
          if (!uN) return;
          if (eN._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[eN.uniqueId] && (this._previousTransformationMatrices[eN.uniqueId] = {
              ar: IN.d.Identity(),
              viewProjection: tN.getTransformMatrix()
            }, nN.skeleton)) {
            const NN = nN.skeleton.getTransformMatrices(nN);
            this._previousBonesTransformationMatrices[nN.uniqueId] = this._copyBonesTransformationMatrices(NN, new Float32Array(NN.length))
          }
          const KN = nN._getInstancesRenderList(NN._id, !!NN.getReplacementMesh());
          if (KN.mustReturn) return;
          const HN = ON.getCaps().instancedArrays && (null !== KN.visibleInstances[NN._id] || nN.hasThinInstances),
            FN = eN.getWorldMatrix();
          if (this.isReady(NN, HN)) {
            const fN = NN._getDrawWrapper();
            if (!fN) return;
            const rN = fN.effect;
            let dN;
            ON.enableEffect(fN), HN || nN._bind(NN, rN, uN.fillMode), this._useUbo ? ((0, qN.C)(rN, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (rN.setMatrix("viewProjection", tN.getTransformMatrix()), rN.setMatrix("view", tN.getViewMatrix()), this._scene.bindEyePosition(rN, "vEyePosition"));
            if (nN._instanceDataStorage.isFrozen || !uN.backFaceCulling && null === uN.sideOrientation) dN = nN._effectiveSideOrientation;
            else {
              const NN = eN._getWorldMatrixDeterminant();
              dN = uN._getEffectiveOrientation(nN), NN < 0 && (dN = dN === VN.c.ClockWiseSideOrientation ? VN.c.CounterClockWiseSideOrientation : VN.c.ClockWiseSideOrientation)
            }
            if (uN._preBind(fN, dN), uN.needAlphaTestingForMesh(eN)) {
              const NN = uN.getAlphaTestTexture();
              NN && (rN.setTexture("diffuseSampler", NN), rN.setMatrix("diffuseMatrix", NN.getTextureMatrix()), rN.setFloat("alphaCutOff", uN.alphaCutOff ?? .4))
            }
            if ((uN.bumpTexture || uN.normalTexture || uN.geometryNormalTexture) && tN.zB().getCaps().standardDerivatives && WN.d.BumpTextureEnabled) {
              const NN = uN.bumpTexture || uN.normalTexture || uN.geometryNormalTexture;
              rN.setFloat3("vBumpInfos", NN.coordinatesIndex, 1 / NN.level, uN.parallaxScaleBias), rN.setMatrix("bumpMatrix", NN.getTextureMatrix()), rN.setTexture("bumpSampler", NN), rN.setFloat2("vTangentSpaceParams", uN.invertNormalMapX ? -1 : 1, uN.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === uN.getClassName()) null !== uN.metallicRoughnessTexture && (rN.setTexture("reflectivitySampler", uN.metallicRoughnessTexture), rN.setMatrix("reflectivityMatrix", uN.metallicRoughnessTexture.getTextureMatrix())), null !== uN.metallic && rN.setFloat("metallic", uN.metallic), null !== uN.roughness && rN.setFloat("glossiness", 1 - uN.roughness), null !== uN.baseTexture && (rN.setTexture("albedoSampler", uN.baseTexture), rN.setMatrix("albedoMatrix", uN.baseTexture.getTextureMatrix())), null !== uN.baseColor && rN.setColor3("albedoColor", uN.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === uN.getClassName()) null !== uN.specularGlossinessTexture ? (rN.setTexture("reflectivitySampler", uN.specularGlossinessTexture), rN.setMatrix("reflectivityMatrix", uN.specularGlossinessTexture.getTextureMatrix())) : null !== uN.specularColor && rN.setColor3("reflectivityColor", uN.specularColor), null !== uN.glossiness && rN.setFloat("glossiness", uN.glossiness);
            else if ("PBRMaterial" === uN.getClassName()) null !== uN.metallicTexture && (rN.setTexture("reflectivitySampler", uN.metallicTexture), rN.setMatrix("reflectivityMatrix", uN.metallicTexture.getTextureMatrix())), null !== uN.metallic && rN.setFloat("metallic", uN.metallic), null !== uN.roughness && rN.setFloat("glossiness", 1 - uN.roughness), null !== uN.roughness || null !== uN.metallic || null !== uN.metallicTexture ? (null !== uN.albedoTexture && (rN.setTexture("albedoSampler", uN.albedoTexture), rN.setMatrix("albedoMatrix", uN.albedoTexture.getTextureMatrix())), null !== uN.albedoColor && rN.setColor3("albedoColor", uN.albedoColor)) : (null !== uN.reflectivityTexture ? (rN.setTexture("reflectivitySampler", uN.reflectivityTexture), rN.setMatrix("reflectivityMatrix", uN.reflectivityTexture.getTextureMatrix())) : null !== uN.reflectivityColor && rN.setColor3("reflectivityColor", uN.reflectivityColor), null !== uN.microSurface && rN.setFloat("glossiness", uN.microSurface));
            else if ("StandardMaterial" === uN.getClassName()) null !== uN.specularTexture && (rN.setTexture("reflectivitySampler", uN.specularTexture), rN.setMatrix("reflectivityMatrix", uN.specularTexture.getTextureMatrix())), null !== uN.specularColor && rN.setColor3("reflectivityColor", uN.specularColor);
            else if ("OpenPBRMaterial" === uN.getClassName()) {
              const NN = uN;
              NN._useRoughnessFromMetallicTextureGreen && NN.baseMetalnessTexture ? (rN.setTexture("reflectivitySampler", NN.baseMetalnessTexture), rN.setMatrix("reflectivityMatrix", NN.baseMetalnessTexture.getTextureMatrix())) : NN.baseMetalnessTexture ? (rN.setTexture("metallicSampler", NN.baseMetalnessTexture), rN.setMatrix("metallicMatrix", NN.baseMetalnessTexture.getTextureMatrix())) : NN.specularRoughnessTexture && (rN.setTexture("roughnessSampler", NN.specularRoughnessTexture), rN.setMatrix("roughnessMatrix", NN.specularRoughnessTexture.getTextureMatrix())), rN.setFloat("metallic", NN.baseMetalness), rN.setFloat("glossiness", 1 - NN.specularRoughness), null !== NN.baseColorTexture && (rN.setTexture("albedoSampler", NN.baseColorTexture), rN.setMatrix("albedoMatrix", NN.baseColorTexture.getTextureMatrix())), null !== NN.baseColor && rN.setColor3("albedoColor", NN.baseColor)
            }
            if (this._enableIrradiance && tN.environmentTexture) {
              const NN = tN.environmentTexture,
                nN = tN.postProcessRenderPipelineManager.supportedPipelines.find((NN => "IBLShadowsRenderPipeline" === NN.getClassName()));
              if (nN) {
                const NN = nN._getAccumulatedTexture();
                NN && (rN.setTexture("iblShadowSampler", NN), rN.setFloat2("shadowTextureSize", NN.getSize().width, NN.getSize().height))
              }
              if (rN.setMatrix("reflectionMatrix", NN.getReflectionTextureMatrix()), rN.setFloat2("vReflectionInfos", NN.level * tN.iblIntensity, 0), rN.setTexture("reflectionSampler", NN), NN.irradianceTexture && (rN.setTexture("irradianceSampler", NN.irradianceTexture), NN.irradianceTexture._dominantDirection && rN.setVector3("vReflectionDominantDirection", NN.irradianceTexture._dominantDirection)), NN.sphericalPolynomial) {
                const nN = NN.sphericalPolynomial;
                if (nN.preScaledHarmonics) {
                  const NN = nN.preScaledHarmonics;
                  rN.setVector3("vSphericalL00", NN.l00), rN.setVector3("vSphericalL1_1", NN.l1_1), rN.setVector3("vSphericalL10", NN.l10), rN.setVector3("vSphericalL11", NN.l11), rN.setVector3("vSphericalL2_2", NN.l2_2), rN.setVector3("vSphericalL2_1", NN.l2_1), rN.setVector3("vSphericalL20", NN.l20), rN.setVector3("vSphericalL21", NN.l21), rN.setVector3("vSphericalL22", NN.l22)
                } else rN.setFloat3("vSphericalX", nN.x.x, nN.x.y, nN.x.z), rN.setFloat3("vSphericalY", nN.y.x, nN.y.y, nN.y.z), rN.setFloat3("vSphericalZ", nN.z.x, nN.z.y, nN.z.z), rN.setFloat3("vSphericalXX_ZZ", nN.xx.x - nN.zz.x, nN.xx.y - nN.zz.y, nN.xx.z - nN.zz.z), rN.setFloat3("vSphericalYY_ZZ", nN.yy.x - nN.zz.x, nN.yy.y - nN.zz.y, nN.yy.z - nN.zz.z), rN.setFloat3("vSphericalZZ", nN.zz.x, nN.zz.y, nN.zz.z), rN.setFloat3("vSphericalXY", nN.xy.x, nN.xy.y, nN.xy.z), rN.setFloat3("vSphericalYZ", nN.yz.x, nN.yz.y, nN.yz.z), rN.setFloat3("vSphericalZX", nN.zx.x, nN.zx.y, nN.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === uN.getClassName()) {
                const NN = uN;
                rN.setFloat("vSubsurfaceWeight", NN.subsurfaceWeight), NN.subsurfaceWeightTexture && (rN.setTexture("subsurfaceWeightSampler", NN.subsurfaceWeightTexture), rN.setMatrix("subsurfaceWeightMatrix", NN.subsurfaceWeightTexture.getTextureMatrix())), rN.setFloat("vTransmissionWeight", NN.transmissionWeight), NN.transmissionWeightTexture && (rN.setTexture("transmissionWeightSampler", NN.transmissionWeightTexture), rN.setMatrix("transmissionWeightMatrix", NN.transmissionWeightTexture.getTextureMatrix())), rN.setFloat("vTransmissionScatterAnisotropy", NN.transmissionScatterAnisotropy), rN.setFloat("vSubsurfaceScatterAnisotropy", NN.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, fn.d)(rN, uN, this._scene), nN.useBones && nN.computeBonesUsingShaders && nN.skeleton) {
              const NN = nN.skeleton;
              if (NN.isUsingTextureForMatrices && rN.getUniformIndex("boneTextureInfo") > -1) {
                const eN = NN.getTransformMatrixTexture(nN);
                rN.setTexture("boneSampler", eN), rN.setFloat2("boneTextureInfo", NN._textureWidth, NN._textureHeight)
              } else rN.setMatrices("mBones", nN.skeleton.getTransformMatrices(nN));
              (this._enableVelocity || this._enableVelocityLinear) && rN.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[nN.uniqueId])
            }
            if ((0, qN.y)(nN, rN), nN.morphTargetManager && nN.morphTargetManager.isUsingTextureForTargets && nN.morphTargetManager._bind(rN), (this._enableVelocity || this._enableVelocityLinear) && (rN.setMatrix("previousWorld", this._previousTransformationMatrices[eN.uniqueId].ar), rN.setMatrix("previousViewProjection", this._previousTransformationMatrices[eN.uniqueId].viewProjection)), this._enableObjectId) {
              let NN = nN.uniqueId;
              if (this.objectIdProvider) NN = (0, Ln.i)(nN, this.objectIdProvider);
              else if (NN > 16777215) throw new Error(`Invalid geometry object ID ${NN} for mesh "${nN.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              rN.setFloat("objectId", NN)
            }
            if (this._enableMeshBlendTag) {
              const NN = this.meshBlendTagProvider ? (0, Ln.e)(nN, this.meshBlendTagProvider) : nN.meshBlendingTag;
              rN.setInt("meshBlendTag", NN)
            }
            HN && nN.hasThinInstances && rN.setMatrix("world", FN), nN._processRendering(eN, NN, rN, uN.fillMode, KN, HN, ((NN, nN) => {
              NN || rN.setMatrix("world", nN)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[eN.uniqueId].ar = FN.clone(), this._previousTransformationMatrices[eN.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), nN.skeleton && this._copyBonesTransformationMatrices(nN.skeleton.getTransformMatrices(nN), this._previousBonesTransformationMatrices[eN.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (nN, eN, tN) => {
          if ((tN || 0 === eN) && nN.vy)
            for (let ON = 0; ON < nN.vy.length; ++ON) {
              const eN = nN.vy[ON],
                tN = eN.ej(),
                VN = eN.getRenderingMesh();
              if (!tN) continue;
              const uN = VN._getInstancesRenderList(eN._id, !!eN.getReplacementMesh()),
                KN = NN.getCaps().instancedArrays && (null !== uN.visibleInstances[eN._id] || VN.hasThinInstances);
              if (!this.isReady(eN, KN)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (nN, eN, tN, ON) => {
          let VN;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.zB().bindAttachments(this._attachmentsFromPrePass)
          }
          if (ON.length) {
            for (NN.setColorWrite(!1), VN = 0; VN < ON.length; VN++) hN(ON.data[VN]);
            NN.setColorWrite(!0)
          }
          for (VN = 0; VN < nN.length; VN++) hN(nN.data[VN]);
          for (NN.setDepthWrite(!1), VN = 0; VN < eN.length; VN++) hN(eN.data[VN]);
          if (this.renderTransparentMeshes)
            for (VN = 0; VN < tN.length; VN++) hN(tN.data[VN]);
          NN.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const NN = this._scene.zB();
        return {
          width: Math.max(1, Math.floor(NN.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(NN.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(NN, nN) {
        for (let eN = 0; eN < NN.length; eN++) nN[eN] = NN[eN];
        return nN
      }
    }
    Qn.ForceGLSL = !1, Qn.DEPTH_TEXTURE_TYPE = 0, Qn.NORMAL_TEXTURE_TYPE = 1, Qn.POSITION_TEXTURE_TYPE = 2, Qn.VELOCITY_TEXTURE_TYPE = 3, Qn.REFLECTIVITY_TEXTURE_TYPE = 4, Qn.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Qn.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Qn.IRRADIANCE_TEXTURE_TYPE = 7, Qn.OBJECT_ID_TEXTURE_TYPE = 8, Qn.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Qn._SceneComponentInitialization = NN => {
      throw (0, hn.k)("GeometryBufferRendererSceneComponent")
    };
    var xn = eN(41304);
    const an = {
      effect: null,
      subMesh: null
    };

    function Pn(NN) {
      if ("number" === typeof NN) return 1;
      if (NN instanceof IN.p) return 2;
      if (NN instanceof IN.q || NN instanceof aN.d) return 3;
      if (NN instanceof IN.s || NN instanceof aN.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class En {
      populateVectorFromLinkedProperties(NN) {
        const nN = Pn(NN);
        for (const eN in this.linkedProperties) {
          const NN = this.linkedProperties[eN],
            tN = NN.numComponents;
          if (nN < tN || NN.targetUniformComponentOffset > nN - tN) return void(1 == tN ? GN.c.Error(`Float property ${NN.name} has an offset that is too large.`) : GN.c.Error(`Vector${tN} property ${NN.name} won't fit in Vector${nN} or has an offset that is too large.`));
          "number" === typeof NN.value ? En._tmpArray[NN.targetUniformComponentOffset] = NN.value : NN.value.toArray(En._tmpArray, NN.targetUniformComponentOffset)
        }
        NN.Br(En._tmpArray)
      }
      constructor(NN, nN) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = NN, this.numComponents = nN
      }
    }
    En._tmpArray = [0, 0, 0, 0];
    class mn {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = NN, this.targetUniformName = eN, this.defaultValue = nN, this.value = nN, this.targetUniformComponentNum = tN, this.targetUniformComponentOffset = ON, this.requiredDefine = VN
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : Pn(this.defaultValue)
      }
    }
    class Wn {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(NN, nN, eN) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = NN, this.samplerPrefix = nN, this.textureDefine = eN
      }
    }
    class zn extends((0, jn.e)((0, Bn.b)(kN.d))) {}
    class qn extends(function(NN) {
      return class extends NN {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(zn)) {}
    class An extends((0, PN.f)(qn)) {
      constructor(NN) {
        super(NN), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class Ne extends((0, Tn.e)(mN.d)) {}
    let ne = (() => {
        var NN, nN, tN, ON, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, oN, yN, CN, MN, vN, kN, UN, QN, lN, PN, mN, AN, Nn, nn, en, tn, On, Vn, un, Kn, Hn, Fn, Bn, jn, Tn, hn, Rn, Xn, Yn, gn, Jn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, xn, Pn, zn, qn, ne, ee, te, Oe, Ve, ue, Ke, He, Fe, fe, re, de, Le, Be, je, Te, he, Re, Xe, Ye, ge, Je, ie, we, Ze, be, Ge, se, ce, oe, ye;
        let Ce, Me, De, pe, ve, Ie, Se, ke, Ue, Qe, le, xe, ae, Pe, Ee, me, We, ze, qe, Ae, Nt, nt, et, tt, Ot, Vt, ut, Kt, Ht, Ft, ft, rt, dt, Lt, Bt, jt, Tt, ht, Rt, Xt, Yt, gt, Jt, it, wt, Zt, bt, Gt, st, ct, ot, yt, Ct, Mt, Dt, pt, vt, It, St, kt, Ut, Qt, lt, xt, Pt, Et, mt, Wt, zt, qt, At, NO, nO, eO, tO, OO, VO, uO, KO, HO, FO, fO, rO, dO, LO, BO, jO, TO, hO, RO, XO, YO, gO, JO, iO, wO, ZO, bO, GO, sO, cO, oO, yO, CO, MO, DO = Ne,
          pO = [],
          vO = [],
          IO = [],
          SO = [],
          kO = [],
          UO = [],
          QO = [],
          lO = [],
          xO = [],
          aO = [],
          PO = [],
          EO = [],
          mO = [],
          WO = [],
          zO = [],
          qO = [],
          AO = [],
          NV = [],
          nV = [],
          eV = [],
          tV = [],
          OV = [],
          VV = [],
          uV = [],
          KV = [],
          HV = [],
          FV = [],
          fV = [],
          rV = [],
          dV = [],
          LV = [],
          BV = [],
          jV = [],
          TV = [],
          hV = [],
          RV = [],
          XV = [],
          YV = [],
          gV = [],
          JV = [],
          iV = [],
          wV = [],
          ZV = [],
          bV = [],
          GV = [],
          sV = [],
          cV = [],
          oV = [],
          yV = [],
          CV = [],
          MV = [],
          DV = [],
          pV = [],
          vV = [],
          IV = [],
          SV = [],
          kV = [],
          UV = [],
          QV = [],
          lV = [],
          xV = [],
          aV = [],
          PV = [],
          EV = [],
          mV = [],
          WV = [],
          zV = [],
          qV = [],
          AV = [],
          Nu = [],
          nu = [],
          eu = [],
          tu = [],
          Ou = [],
          Vu = [],
          uu = [],
          Ku = [],
          Hu = [],
          Fu = [],
          fu = [],
          ru = [],
          du = [],
          Lu = [],
          Bu = [],
          ju = [],
          Tu = [],
          hu = [],
          Ru = [],
          Xu = [],
          Yu = [],
          gu = [],
          Ju = [],
          iu = [],
          wu = [],
          Zu = [],
          bu = [],
          Gu = [],
          su = [],
          cu = [],
          ou = [],
          yu = [],
          Cu = [],
          Mu = [],
          Du = [],
          pu = [],
          vu = [],
          Iu = [],
          Su = [],
          ku = [],
          Uu = [],
          Qu = [],
          lu = [],
          xu = [],
          au = [],
          Pu = [],
          Eu = [],
          mu = [],
          Wu = [],
          zu = [],
          qu = [],
          Au = [],
          NK = [],
          nK = [],
          eK = [],
          tK = [],
          OK = [],
          VK = [],
          uK = [],
          KK = [],
          HK = [],
          FK = [],
          fK = [],
          rK = [],
          dK = [],
          LK = [],
          BK = [],
          jK = [],
          TK = [],
          hK = [],
          RK = [],
          XK = [],
          YK = [],
          gK = [],
          JK = [],
          iK = [],
          wK = [],
          ZK = [],
          bK = [],
          GK = [],
          sK = [],
          cK = [],
          oK = [],
          yK = [],
          CK = [],
          MK = [],
          DK = [],
          pK = [],
          vK = [],
          IK = [],
          SK = [],
          kK = [],
          UK = [],
          QK = [],
          lK = [],
          xK = [],
          aK = [],
          PK = [],
          EK = [],
          mK = [],
          WK = [],
          zK = [],
          qK = [],
          AK = [],
          NH = [],
          nH = [],
          eH = [],
          tH = [],
          OH = [],
          VH = [],
          uH = [],
          KH = [],
          HH = [],
          FH = [],
          fH = [],
          rH = [],
          dH = [],
          LH = [],
          BH = [],
          jH = [],
          TH = [],
          hH = [],
          RH = [],
          XH = [],
          YH = [],
          gH = [],
          JH = [],
          iH = [],
          wH = [],
          ZH = [],
          bH = [],
          GH = [],
          sH = [],
          cH = [],
          oH = [],
          yH = [];
        return NN = class extends DO {
          get baseWeight() {
            return (0, ZN.b)(this, nN, "f")
          }
          set baseWeight(NN) {
            (0, ZN.f)(this, nN, NN, "f")
          }
          get baseWeightTexture() {
            return (0, ZN.b)(this, tN, "f")
          }
          set baseWeightTexture(NN) {
            (0, ZN.f)(this, tN, NN, "f")
          }
          get baseColor() {
            return (0, ZN.b)(this, ON, "f")
          }
          set baseColor(NN) {
            (0, ZN.f)(this, ON, NN, "f")
          }
          get baseColorTexture() {
            return (0, ZN.b)(this, uN, "f")
          }
          set baseColorTexture(NN) {
            (0, ZN.f)(this, uN, NN, "f")
          }
          get baseDiffuseRoughness() {
            return (0, ZN.b)(this, KN, "f")
          }
          set baseDiffuseRoughness(NN) {
            (0, ZN.f)(this, KN, NN, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, ZN.b)(this, HN, "f")
          }
          set baseDiffuseRoughnessTexture(NN) {
            (0, ZN.f)(this, HN, NN, "f")
          }
          get baseMetalness() {
            return (0, ZN.b)(this, FN, "f")
          }
          set baseMetalness(NN) {
            (0, ZN.f)(this, FN, NN, "f")
          }
          get baseMetalnessTexture() {
            return (0, ZN.b)(this, fN, "f")
          }
          set baseMetalnessTexture(NN) {
            (0, ZN.f)(this, fN, NN, "f")
          }
          get specularWeight() {
            return (0, ZN.b)(this, rN, "f")
          }
          set specularWeight(NN) {
            (0, ZN.f)(this, rN, NN, "f")
          }
          get specularWeightTexture() {
            return (0, ZN.b)(this, dN, "f")
          }
          set specularWeightTexture(NN) {
            (0, ZN.f)(this, dN, NN, "f")
          }
          get specularColor() {
            return (0, ZN.b)(this, LN, "f")
          }
          set specularColor(NN) {
            (0, ZN.f)(this, LN, NN, "f")
          }
          get specularColorTexture() {
            return (0, ZN.b)(this, BN, "f")
          }
          set specularColorTexture(NN) {
            (0, ZN.f)(this, BN, NN, "f")
          }
          get specularRoughness() {
            return (0, ZN.b)(this, jN, "f")
          }
          set specularRoughness(NN) {
            (0, ZN.f)(this, jN, NN, "f")
          }
          get specularRoughnessTexture() {
            return (0, ZN.b)(this, TN, "f")
          }
          set specularRoughnessTexture(NN) {
            (0, ZN.f)(this, TN, NN, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, ZN.b)(this, hN, "f")
          }
          set specularRoughnessAnisotropy(NN) {
            (0, ZN.f)(this, hN, NN, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, ZN.b)(this, RN, "f")
          }
          set specularRoughnessAnisotropyTexture(NN) {
            (0, ZN.f)(this, RN, NN, "f")
          }
          get specularIor() {
            return (0, ZN.b)(this, XN, "f")
          }
          set specularIor(NN) {
            (0, ZN.f)(this, XN, NN, "f")
          }
          get transmissionWeight() {
            return (0, ZN.b)(this, YN, "f")
          }
          set transmissionWeight(NN) {
            (0, ZN.f)(this, YN, NN, "f")
          }
          get transmissionWeightTexture() {
            return (0, ZN.b)(this, gN, "f")
          }
          set transmissionWeightTexture(NN) {
            (0, ZN.f)(this, gN, NN, "f")
          }
          get transmissionColor() {
            return (0, ZN.b)(this, JN, "f")
          }
          set transmissionColor(NN) {
            (0, ZN.f)(this, JN, NN, "f")
          }
          get transmissionColorTexture() {
            return (0, ZN.b)(this, iN, "f")
          }
          set transmissionColorTexture(NN) {
            (0, ZN.f)(this, iN, NN, "f")
          }
          get transmissionDepth() {
            return (0, ZN.b)(this, wN, "f")
          }
          set transmissionDepth(NN) {
            (0, ZN.f)(this, wN, NN, "f")
          }
          get transmissionDepthTexture() {
            return (0, ZN.b)(this, oN, "f")
          }
          set transmissionDepthTexture(NN) {
            (0, ZN.f)(this, oN, NN, "f")
          }
          get transmissionScatter() {
            return (0, ZN.b)(this, yN, "f")
          }
          set transmissionScatter(NN) {
            (0, ZN.f)(this, yN, NN, "f")
          }
          get transmissionScatterTexture() {
            return (0, ZN.b)(this, CN, "f")
          }
          set transmissionScatterTexture(NN) {
            (0, ZN.f)(this, CN, NN, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, ZN.b)(this, MN, "f")
          }
          set transmissionScatterAnisotropy(NN) {
            (0, ZN.f)(this, MN, NN, "f")
          }
          get transmissionDispersionScale() {
            return (0, ZN.b)(this, vN, "f")
          }
          set transmissionDispersionScale(NN) {
            (0, ZN.f)(this, vN, NN, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, ZN.b)(this, kN, "f")
          }
          set transmissionDispersionScaleTexture(NN) {
            (0, ZN.f)(this, kN, NN, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, ZN.b)(this, UN, "f")
          }
          set transmissionDispersionAbbeNumber(NN) {
            (0, ZN.f)(this, UN, NN, "f")
          }
          get subsurfaceWeight() {
            return (0, ZN.b)(this, QN, "f")
          }
          set subsurfaceWeight(NN) {
            (0, ZN.f)(this, QN, NN, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, ZN.b)(this, lN, "f")
          }
          set subsurfaceWeightTexture(NN) {
            (0, ZN.f)(this, lN, NN, "f")
          }
          get subsurfaceColor() {
            return (0, ZN.b)(this, PN, "f")
          }
          set subsurfaceColor(NN) {
            (0, ZN.f)(this, PN, NN, "f")
          }
          get subsurfaceColorTexture() {
            return (0, ZN.b)(this, mN, "f")
          }
          set subsurfaceColorTexture(NN) {
            (0, ZN.f)(this, mN, NN, "f")
          }
          get subsurfaceRadius() {
            return (0, ZN.b)(this, AN, "f")
          }
          set subsurfaceRadius(NN) {
            (0, ZN.f)(this, AN, NN, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, ZN.b)(this, Nn, "f")
          }
          set subsurfaceRadiusScale(NN) {
            (0, ZN.f)(this, Nn, NN, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, ZN.b)(this, nn, "f")
          }
          set subsurfaceRadiusScaleTexture(NN) {
            (0, ZN.f)(this, nn, NN, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, ZN.b)(this, en, "f")
          }
          set subsurfaceScatterAnisotropy(NN) {
            (0, ZN.f)(this, en, NN, "f")
          }
          get coatWeight() {
            return (0, ZN.b)(this, tn, "f")
          }
          set coatWeight(NN) {
            (0, ZN.f)(this, tn, NN, "f")
          }
          get coatWeightTexture() {
            return (0, ZN.b)(this, On, "f")
          }
          set coatWeightTexture(NN) {
            (0, ZN.f)(this, On, NN, "f")
          }
          get coatColor() {
            return (0, ZN.b)(this, Vn, "f")
          }
          set coatColor(NN) {
            (0, ZN.f)(this, Vn, NN, "f")
          }
          get coatColorTexture() {
            return (0, ZN.b)(this, un, "f")
          }
          set coatColorTexture(NN) {
            (0, ZN.f)(this, un, NN, "f")
          }
          get coatRoughness() {
            return (0, ZN.b)(this, Kn, "f")
          }
          set coatRoughness(NN) {
            (0, ZN.f)(this, Kn, NN, "f")
          }
          get coatRoughnessTexture() {
            return (0, ZN.b)(this, Hn, "f")
          }
          set coatRoughnessTexture(NN) {
            (0, ZN.f)(this, Hn, NN, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, ZN.b)(this, Fn, "f")
          }
          set coatRoughnessAnisotropy(NN) {
            (0, ZN.f)(this, Fn, NN, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, ZN.b)(this, Bn, "f")
          }
          set coatRoughnessAnisotropyTexture(NN) {
            (0, ZN.f)(this, Bn, NN, "f")
          }
          get coatIor() {
            return (0, ZN.b)(this, jn, "f")
          }
          set coatIor(NN) {
            (0, ZN.f)(this, jn, NN, "f")
          }
          get coatDarkening() {
            return (0, ZN.b)(this, Tn, "f")
          }
          set coatDarkening(NN) {
            (0, ZN.f)(this, Tn, NN, "f")
          }
          get coatDarkeningTexture() {
            return (0, ZN.b)(this, hn, "f")
          }
          set coatDarkeningTexture(NN) {
            (0, ZN.f)(this, hn, NN, "f")
          }
          get fuzzWeight() {
            return (0, ZN.b)(this, Rn, "f")
          }
          set fuzzWeight(NN) {
            (0, ZN.f)(this, Rn, NN, "f")
          }
          get fuzzWeightTexture() {
            return (0, ZN.b)(this, Xn, "f")
          }
          set fuzzWeightTexture(NN) {
            (0, ZN.f)(this, Xn, NN, "f")
          }
          get fuzzColor() {
            return (0, ZN.b)(this, Yn, "f")
          }
          set fuzzColor(NN) {
            (0, ZN.f)(this, Yn, NN, "f")
          }
          get fuzzColorTexture() {
            return (0, ZN.b)(this, gn, "f")
          }
          set fuzzColorTexture(NN) {
            (0, ZN.f)(this, gn, NN, "f")
          }
          get fuzzRoughness() {
            return (0, ZN.b)(this, Jn, "f")
          }
          set fuzzRoughness(NN) {
            (0, ZN.f)(this, Jn, NN, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, ZN.b)(this, bn, "f")
          }
          set fuzzRoughnessTexture(NN) {
            (0, ZN.f)(this, bn, NN, "f")
          }
          get geometryThinWalled() {
            return (0, ZN.b)(this, Gn, "f")
          }
          set geometryThinWalled(NN) {
            (0, ZN.f)(this, Gn, NN, "f")
          }
          get geometryNormalTexture() {
            return (0, ZN.b)(this, sn, "f")
          }
          set geometryNormalTexture(NN) {
            (0, ZN.f)(this, sn, NN, "f")
          }
          get geometryTangent() {
            return (0, ZN.b)(this, cn, "f")
          }
          set geometryTangent(NN) {
            (0, ZN.f)(this, cn, NN, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(NN) {
            this.geometryTangent = new IN.p(Math.cos(NN), Math.sin(NN))
          }
          get geometryTangentTexture() {
            return (0, ZN.b)(this, yn, "f")
          }
          set geometryTangentTexture(NN) {
            (0, ZN.f)(this, yn, NN, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, ZN.b)(this, Cn, "f")
          }
          set geometryCoatNormalTexture(NN) {
            (0, ZN.f)(this, Cn, NN, "f")
          }
          get geometryCoatTangent() {
            return (0, ZN.b)(this, Mn, "f")
          }
          set geometryCoatTangent(NN) {
            (0, ZN.f)(this, Mn, NN, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(NN) {
            this.geometryCoatTangent = new IN.p(Math.cos(NN), Math.sin(NN))
          }
          get geometryCoatTangentTexture() {
            return (0, ZN.b)(this, Dn, "f")
          }
          set geometryCoatTangentTexture(NN) {
            (0, ZN.f)(this, Dn, NN, "f")
          }
          get geometryOpacity() {
            return (0, ZN.b)(this, pn, "f")
          }
          set geometryOpacity(NN) {
            (0, ZN.f)(this, pn, NN, "f")
          }
          get geometryOpacityTexture() {
            return (0, ZN.b)(this, vn, "f")
          }
          set geometryOpacityTexture(NN) {
            (0, ZN.f)(this, vn, NN, "f")
          }
          get geometryThickness() {
            return (0, ZN.b)(this, In, "f")
          }
          set geometryThickness(NN) {
            (0, ZN.f)(this, In, NN, "f")
          }
          get geometryThicknessTexture() {
            return (0, ZN.b)(this, Sn, "f")
          }
          set geometryThicknessTexture(NN) {
            (0, ZN.f)(this, Sn, NN, "f")
          }
          get emissionLuminance() {
            return (0, ZN.b)(this, kn, "f")
          }
          set emissionLuminance(NN) {
            (0, ZN.f)(this, kn, NN, "f")
          }
          get emissionColor() {
            return (0, ZN.b)(this, Un, "f")
          }
          set emissionColor(NN) {
            (0, ZN.f)(this, Un, NN, "f")
          }
          get emissionColorTexture() {
            return (0, ZN.b)(this, xn, "f")
          }
          set emissionColorTexture(NN) {
            (0, ZN.f)(this, xn, NN, "f")
          }
          get thinFilmWeight() {
            return (0, ZN.b)(this, Pn, "f")
          }
          set thinFilmWeight(NN) {
            (0, ZN.f)(this, Pn, NN, "f")
          }
          get thinFilmWeightTexture() {
            return (0, ZN.b)(this, zn, "f")
          }
          set thinFilmWeightTexture(NN) {
            (0, ZN.f)(this, zn, NN, "f")
          }
          get thinFilmThickness() {
            return (0, ZN.b)(this, qn, "f")
          }
          set thinFilmThickness(NN) {
            (0, ZN.f)(this, qn, NN, "f")
          }
          get thinFilmThicknessMin() {
            return (0, ZN.b)(this, ne, "f")
          }
          set thinFilmThicknessMin(NN) {
            (0, ZN.f)(this, ne, NN, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, ZN.b)(this, ee, "f")
          }
          set thinFilmThicknessTexture(NN) {
            (0, ZN.f)(this, ee, NN, "f")
          }
          get thinFilmIor() {
            return (0, ZN.b)(this, te, "f")
          }
          set thinFilmIor(NN) {
            (0, ZN.f)(this, te, NN, "f")
          }
          get ambientOcclusionTexture() {
            return (0, ZN.b)(this, Oe, "f")
          }
          set ambientOcclusionTexture(NN) {
            (0, ZN.f)(this, Oe, NN, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(NN) {
            this._sssQuality !== NN && (this._sssQuality = NN, this.FVN(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(NN) {
            this._sssIrradianceTexture !== NN && (this._sssIrradianceTexture = NN, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(NN) {
            this._sssDepthTexture !== NN && (this._sssDepthTexture = NN, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, ZN.b)(this, Ve, "f")
          }
          set directIntensity(NN) {
            (0, ZN.f)(this, Ve, NN, "f")
          }
          get environmentIntensity() {
            return (0, ZN.b)(this, ue, "f")
          }
          set environmentIntensity(NN) {
            (0, ZN.f)(this, ue, NN, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, ZN.b)(this, Ke, "f")
          }
          set useSpecularWeightFromTextureAlpha(NN) {
            (0, ZN.f)(this, Ke, NN, "f")
          }
          get forceAlphaTest() {
            return (0, ZN.b)(this, He, "f")
          }
          set forceAlphaTest(NN) {
            (0, ZN.f)(this, He, NN, "f")
          }
          get alphaCutOff() {
            return (0, ZN.b)(this, Fe, "f")
          }
          set alphaCutOff(NN) {
            (0, ZN.f)(this, Fe, NN, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, ZN.b)(this, fe, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(NN) {
            (0, ZN.f)(this, fe, NN, "f")
          }
          get useAmbientInGrayScale() {
            return (0, ZN.b)(this, re, "f")
          }
          set useAmbientInGrayScale(NN) {
            (0, ZN.f)(this, re, NN, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(aN.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === VN.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(NN) {
            NN !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? VN.c.LIGHTFALLOFF_PHYSICAL : VN.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === VN.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(NN) {
            NN !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? VN.c.LIGHTFALLOFF_GLTF : VN.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, ZN.b)(this, de, "f")
          }
          set useObjectSpaceNormalMap(NN) {
            (0, ZN.f)(this, de, NN, "f")
          }
          get useParallax() {
            return (0, ZN.b)(this, Le, "f")
          }
          set useParallax(NN) {
            (0, ZN.f)(this, Le, NN, "f")
          }
          get useParallaxOcclusion() {
            return (0, ZN.b)(this, Be, "f")
          }
          set useParallaxOcclusion(NN) {
            (0, ZN.f)(this, Be, NN, "f")
          }
          get parallaxScaleBias() {
            return (0, ZN.b)(this, je, "f")
          }
          set parallaxScaleBias(NN) {
            (0, ZN.f)(this, je, NN, "f")
          }
          get disableLighting() {
            return (0, ZN.b)(this, Te, "f")
          }
          set disableLighting(NN) {
            (0, ZN.f)(this, Te, NN, "f")
          }
          get forceIrradianceInFragment() {
            return (0, ZN.b)(this, he, "f")
          }
          set forceIrradianceInFragment(NN) {
            (0, ZN.f)(this, he, NN, "f")
          }
          get maxSimultaneousLights() {
            return (0, ZN.b)(this, Re, "f")
          }
          set maxSimultaneousLights(NN) {
            (0, ZN.f)(this, Re, NN, "f")
          }
          get invertNormalMapX() {
            return (0, ZN.b)(this, Xe, "f")
          }
          set invertNormalMapX(NN) {
            (0, ZN.f)(this, Xe, NN, "f")
          }
          get invertNormalMapY() {
            return (0, ZN.b)(this, Ye, "f")
          }
          set invertNormalMapY(NN) {
            (0, ZN.f)(this, Ye, NN, "f")
          }
          get twoSidedLighting() {
            return (0, ZN.b)(this, ge, "f")
          }
          set twoSidedLighting(NN) {
            (0, ZN.f)(this, ge, NN, "f")
          }
          get useAlphaFresnel() {
            return (0, ZN.b)(this, Je, "f")
          }
          set useAlphaFresnel(NN) {
            (0, ZN.f)(this, Je, NN, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, ZN.b)(this, ie, "f")
          }
          set useLinearAlphaFresnel(NN) {
            (0, ZN.f)(this, ie, NN, "f")
          }
          get environmentBRDFTexture() {
            return (0, ZN.b)(this, we, "f")
          }
          set environmentBRDFTexture(NN) {
            (0, ZN.f)(this, we, NN, "f")
          }
          get forceNormalForward() {
            return (0, ZN.b)(this, Ze, "f")
          }
          set forceNormalForward(NN) {
            (0, ZN.f)(this, Ze, NN, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, ZN.b)(this, be, "f")
          }
          set enableSpecularAntiAliasing(NN) {
            (0, ZN.f)(this, be, NN, "f")
          }
          get useHorizonOcclusion() {
            return (0, ZN.b)(this, Ge, "f")
          }
          set useHorizonOcclusion(NN) {
            (0, ZN.f)(this, Ge, NN, "f")
          }
          get useRadianceOcclusion() {
            return (0, ZN.b)(this, se, "f")
          }
          set useRadianceOcclusion(NN) {
            (0, ZN.f)(this, se, NN, "f")
          }
          get unlit() {
            return (0, ZN.b)(this, ce, "f")
          }
          set unlit(NN) {
            (0, ZN.f)(this, ce, NN, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, ZN.b)(this, oe, "f")
          }
          set applyDecalMapAfterDetailMap(NN) {
            (0, ZN.f)(this, oe, NN, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(NN) {
            this._backgroundRefractionTexture = NN, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(NN) {
            this._refractionHighQualityBlur !== NN && (this._refractionHighQualityBlur = NN, this.FVN(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(NN) {
            this._realTimeFiltering = NN, this.FVN(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(NN) {
            this._realTimeFilteringQuality = NN, this.FVN(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(NN) {
            this._fuzzSampleNumber = NN, this.FVN(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, ZN.b)(this, ye, "f")
          }
          set debugMode(NN) {
            (0, ZN.f)(this, ye, NN, "f")
          }
          constructor(eN, bN) {
            super(eN, bN, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || NN.ForceGLSL), nN.set(this, ((0, ZN.m)(this, pO), (0, ZN.m)(this, vO, void 0))), this._baseWeight = ((0, ZN.m)(this, IO), new mn("base_weight", 1, "vBaseWeight", 1)), tN.set(this, (0, ZN.m)(this, SO, void 0)), this._baseWeightTexture = ((0, ZN.m)(this, kO), new Wn("base_weight", "baseWeight", "BASE_WEIGHT")), ON.set(this, (0, ZN.m)(this, UO, void 0)), this._baseColor = ((0, ZN.m)(this, QO), new mn("base_color", aN.d.White(), "vBaseColor", 4)), uN.set(this, (0, ZN.m)(this, lO, void 0)), this._baseColorTexture = ((0, ZN.m)(this, xO), new Wn("base_color", "baseColor", "BASE_COLOR")), KN.set(this, (0, ZN.m)(this, aO, void 0)), this._baseDiffuseRoughness = ((0, ZN.m)(this, PO), new mn("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), HN.set(this, (0, ZN.m)(this, EO, void 0)), this._baseDiffuseRoughnessTexture = ((0, ZN.m)(this, mO), new Wn("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), FN.set(this, (0, ZN.m)(this, WO, void 0)), this._baseMetalness = ((0, ZN.m)(this, zO), new mn("base_metalness", 0, "vReflectanceInfo", 4, 0)), fN.set(this, (0, ZN.m)(this, qO, void 0)), this._baseMetalnessTexture = ((0, ZN.m)(this, AO), new Wn("base_metalness", "baseMetalness", "BASE_METALNESS")), rN.set(this, (0, ZN.m)(this, NV, void 0)), this._specularWeight = ((0, ZN.m)(this, nV), new mn("specular_weight", 1, "vReflectanceInfo", 4, 3)), dN.set(this, (0, ZN.m)(this, eV, void 0)), this._specularWeightTexture = ((0, ZN.m)(this, tV), new Wn("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), LN.set(this, (0, ZN.m)(this, OV, void 0)), this._specularColor = ((0, ZN.m)(this, VV), new mn("specular_color", aN.d.White(), "vSpecularColor", 4)), BN.set(this, (0, ZN.m)(this, uV, void 0)), this._specularColorTexture = ((0, ZN.m)(this, KV), new Wn("specular_color", "specularColor", "SPECULAR_COLOR")), jN.set(this, (0, ZN.m)(this, HV, void 0)), this._specularRoughness = ((0, ZN.m)(this, FV), new mn("specular_roughness", .3, "vReflectanceInfo", 4, 1)), TN.set(this, (0, ZN.m)(this, fV, void 0)), this._specularRoughnessTexture = ((0, ZN.m)(this, rV), new Wn("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), hN.set(this, (0, ZN.m)(this, dV, void 0)), this._specularRoughnessAnisotropy = ((0, ZN.m)(this, LV), new mn("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), RN.set(this, (0, ZN.m)(this, BV, void 0)), this._specularRoughnessAnisotropyTexture = ((0, ZN.m)(this, jV), new Wn("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), XN.set(this, (0, ZN.m)(this, TV, void 0)), this._specularIor = ((0, ZN.m)(this, hV), new mn("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), YN.set(this, (0, ZN.m)(this, RV, void 0)), this._transmissionWeight = ((0, ZN.m)(this, XV), new mn("transmission_weight", 0, "vTransmissionWeight", 1)), gN.set(this, (0, ZN.m)(this, YV, void 0)), this._transmissionWeightTexture = ((0, ZN.m)(this, gV), new Wn("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), JN.set(this, (0, ZN.m)(this, JV, void 0)), this._transmissionColor = ((0, ZN.m)(this, iV), new mn("transmission_color", aN.d.White(), "vTransmissionColor", 3, 0)), iN.set(this, (0, ZN.m)(this, wV, void 0)), this._transmissionColorTexture = ((0, ZN.m)(this, ZV), new Wn("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), wN.set(this, (0, ZN.m)(this, bV, void 0)), this._transmissionDepth = ((0, ZN.m)(this, GV), new mn("transmission_depth", 0, "vTransmissionDepth", 1, 0)), oN.set(this, (0, ZN.m)(this, sV, void 0)), this._transmissionDepthTexture = ((0, ZN.m)(this, cV), new Wn("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), yN.set(this, (0, ZN.m)(this, oV, void 0)), this._transmissionScatter = ((0, ZN.m)(this, yV), new mn("transmission_scatter", aN.d.Black(), "vTransmissionScatter", 3, 0)), CN.set(this, (0, ZN.m)(this, CV, void 0)), this._transmissionScatterTexture = ((0, ZN.m)(this, MV), new Wn("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), MN.set(this, (0, ZN.m)(this, DV, void 0)), this._transmissionScatterAnisotropy = ((0, ZN.m)(this, pV), new mn("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), vN.set(this, (0, ZN.m)(this, vV, void 0)), this._transmissionDispersionScale = ((0, ZN.m)(this, IV), new mn("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), kN.set(this, (0, ZN.m)(this, SV, void 0)), this._transmissionDispersionScaleTexture = ((0, ZN.m)(this, kV), new Wn("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), UN.set(this, (0, ZN.m)(this, UV, void 0)), this._transmissionDispersionAbbeNumber = ((0, ZN.m)(this, QV), new mn("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), QN.set(this, (0, ZN.m)(this, lV, void 0)), this._subsurfaceWeight = ((0, ZN.m)(this, xV), new mn("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), lN.set(this, (0, ZN.m)(this, aV, void 0)), this._subsurfaceWeightTexture = ((0, ZN.m)(this, PV), new Wn("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), PN.set(this, (0, ZN.m)(this, EV, void 0)), this._subsurfaceColor = ((0, ZN.m)(this, mV), new mn("subsurface_color", new aN.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), mN.set(this, (0, ZN.m)(this, WV, void 0)), this._subsurfaceColorTexture = ((0, ZN.m)(this, zV), new Wn("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), AN.set(this, (0, ZN.m)(this, qV, void 0)), this._subsurfaceRadius = ((0, ZN.m)(this, AV), new mn("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), Nn.set(this, (0, ZN.m)(this, Nu, void 0)), this._subsurfaceRadiusScale = ((0, ZN.m)(this, nu), new mn("subsurface_radius_scale", new aN.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), nn.set(this, (0, ZN.m)(this, eu, void 0)), this._subsurfaceRadiusScaleTexture = ((0, ZN.m)(this, tu), new Wn("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), en.set(this, (0, ZN.m)(this, Ou, void 0)), this._subsurfaceScatterAnisotropy = ((0, ZN.m)(this, Vu), new mn("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), tn.set(this, (0, ZN.m)(this, uu, void 0)), this._coatWeight = ((0, ZN.m)(this, Ku), new mn("coat_weight", 0, "vCoatWeight", 1, 0)), On.set(this, (0, ZN.m)(this, Hu, void 0)), this._coatWeightTexture = ((0, ZN.m)(this, Fu), new Wn("coat_weight", "coatWeight", "COAT_WEIGHT")), Vn.set(this, (0, ZN.m)(this, fu, void 0)), this._coatColor = ((0, ZN.m)(this, ru), new mn("coat_color", aN.d.White(), "vCoatColor", 3, 0)), un.set(this, (0, ZN.m)(this, du, void 0)), this._coatColorTexture = ((0, ZN.m)(this, Lu), new Wn("coat_color", "coatColor", "COAT_COLOR")), Kn.set(this, (0, ZN.m)(this, Bu, void 0)), this._coatRoughness = ((0, ZN.m)(this, ju), new mn("coat_roughness", 0, "vCoatRoughness", 1, 0)), Hn.set(this, (0, ZN.m)(this, Tu, void 0)), this._coatRoughnessTexture = ((0, ZN.m)(this, hu), new Wn("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), Fn.set(this, (0, ZN.m)(this, Ru, void 0)), this._coatRoughnessAnisotropy = ((0, ZN.m)(this, Xu), new mn("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), Bn.set(this, (0, ZN.m)(this, Yu, void 0)), this._coatRoughnessAnisotropyTexture = ((0, ZN.m)(this, gu), new Wn("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), jn.set(this, (0, ZN.m)(this, Ju, void 0)), this._coatIor = ((0, ZN.m)(this, iu), new mn("coat_ior", 1.5, "vCoatIor", 1, 0)), Tn.set(this, (0, ZN.m)(this, wu, void 0)), this._coatDarkening = ((0, ZN.m)(this, Zu), new mn("coat_darkening", 1, "vCoatDarkening", 1, 0)), hn.set(this, (0, ZN.m)(this, bu, void 0)), this._coatDarkeningTexture = ((0, ZN.m)(this, Gu), new Wn("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, Rn.set(this, (0, ZN.m)(this, su, void 0)), this._fuzzWeight = ((0, ZN.m)(this, cu), new mn("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Xn.set(this, (0, ZN.m)(this, ou, void 0)), this._fuzzWeightTexture = ((0, ZN.m)(this, yu), new Wn("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), Yn.set(this, (0, ZN.m)(this, Cu, void 0)), this._fuzzColor = ((0, ZN.m)(this, Mu), new mn("fuzz_color", aN.d.White(), "vFuzzColor", 3, 0)), gn.set(this, (0, ZN.m)(this, Du, void 0)), this._fuzzColorTexture = ((0, ZN.m)(this, pu), new Wn("fuzz_color", "fuzzColor", "FUZZ_COLOR")), Jn.set(this, (0, ZN.m)(this, vu, void 0)), this._fuzzRoughness = ((0, ZN.m)(this, Iu), new mn("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), bn.set(this, (0, ZN.m)(this, Su, void 0)), this._fuzzRoughnessTexture = ((0, ZN.m)(this, ku), new Wn("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Gn.set(this, (0, ZN.m)(this, Uu, void 0)), this._geometryThinWalled = ((0, ZN.m)(this, Qu), new mn("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), sn.set(this, (0, ZN.m)(this, lu, void 0)), this._geometryNormalTexture = ((0, ZN.m)(this, xu), new Wn("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), cn.set(this, (0, ZN.m)(this, au, void 0)), this._geometryTangent = ((0, ZN.m)(this, Pu), new mn("geometry_tangent", new IN.p(1, 0), "vSpecularAnisotropy", 3, 0)), yn.set(this, (0, ZN.m)(this, Eu, void 0)), this._geometryTangentTexture = ((0, ZN.m)(this, mu), new Wn("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), Cn.set(this, (0, ZN.m)(this, Wu, void 0)), this._geometryCoatNormalTexture = ((0, ZN.m)(this, zu), new Wn("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Mn.set(this, (0, ZN.m)(this, qu, void 0)), this._geometryCoatTangent = ((0, ZN.m)(this, Au), new mn("geometry_coat_tangent", new IN.p(1, 0), "vGeometryCoatTangent", 2, 0)), Dn.set(this, (0, ZN.m)(this, NK, void 0)), this._geometryCoatTangentTexture = ((0, ZN.m)(this, nK), new Wn("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), pn.set(this, (0, ZN.m)(this, eK, void 0)), this._geometryOpacity = ((0, ZN.m)(this, tK), new mn("geometry_opacity", 1, "vBaseColor", 4, 3)), vn.set(this, (0, ZN.m)(this, OK, void 0)), this._geometryOpacityTexture = ((0, ZN.m)(this, VK), new Wn("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), In.set(this, (0, ZN.m)(this, uK, void 0)), this._geometryThickness = ((0, ZN.m)(this, KK), new mn("geometry_thickness", 0, "vGeometryThickness", 1, 0)), Sn.set(this, (0, ZN.m)(this, HK, void 0)), this._geometryThicknessTexture = ((0, ZN.m)(this, FK), new Wn("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), kn.set(this, (0, ZN.m)(this, fK, void 0)), this._emissionLuminance = ((0, ZN.m)(this, rK), new mn("emission_luminance", 1, "vLightingIntensity", 4, 1)), Un.set(this, (0, ZN.m)(this, dK, void 0)), this._emissionColor = ((0, ZN.m)(this, LK), new mn("emission_color", aN.d.Black(), "vEmissionColor", 3)), xn.set(this, (0, ZN.m)(this, BK, void 0)), this._emissionColorTexture = ((0, ZN.m)(this, jK), new Wn("emission_color", "emissionColor", "EMISSION_COLOR")), Pn.set(this, (0, ZN.m)(this, TK, void 0)), this._thinFilmWeight = ((0, ZN.m)(this, hK), new mn("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), zn.set(this, (0, ZN.m)(this, RK, void 0)), this._thinFilmWeightTexture = ((0, ZN.m)(this, XK), new Wn("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), qn.set(this, (0, ZN.m)(this, YK, void 0)), this._thinFilmThickness = ((0, ZN.m)(this, gK), new mn("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), ne.set(this, (0, ZN.m)(this, JK, void 0)), this._thinFilmThicknessMin = ((0, ZN.m)(this, iK), new mn("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), ee.set(this, (0, ZN.m)(this, wK, void 0)), this._thinFilmThicknessTexture = ((0, ZN.m)(this, ZK), new Wn("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), te.set(this, (0, ZN.m)(this, bK, void 0)), this._thinFilmIor = ((0, ZN.m)(this, GK), new mn("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Oe.set(this, (0, ZN.m)(this, sK, void 0)), this._ambientOcclusionTexture = ((0, ZN.m)(this, cK), new Wn("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = NN.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, Ve.set(this, (0, ZN.m)(this, oK, 1)), ue.set(this, ((0, ZN.m)(this, yK), (0, ZN.m)(this, CK, 1))), Ke.set(this, ((0, ZN.m)(this, MK), (0, ZN.m)(this, DK, !1))), He.set(this, ((0, ZN.m)(this, pK), (0, ZN.m)(this, vK, !1))), Fe.set(this, ((0, ZN.m)(this, IK), (0, ZN.m)(this, SK, .4))), fe.set(this, ((0, ZN.m)(this, kK), (0, ZN.m)(this, UK, !1))), re.set(this, ((0, ZN.m)(this, QK), (0, ZN.m)(this, lK, !1))), de.set(this, ((0, ZN.m)(this, xK), (0, ZN.m)(this, aK, !1))), Le.set(this, ((0, ZN.m)(this, PK), (0, ZN.m)(this, EK, !1))), Be.set(this, ((0, ZN.m)(this, mK), (0, ZN.m)(this, WK, !1))), je.set(this, ((0, ZN.m)(this, zK), (0, ZN.m)(this, qK, .05))), Te.set(this, ((0, ZN.m)(this, AK), (0, ZN.m)(this, NH, !1))), he.set(this, ((0, ZN.m)(this, nH), (0, ZN.m)(this, eH, !1))), Re.set(this, ((0, ZN.m)(this, tH), (0, ZN.m)(this, OH, 4))), Xe.set(this, ((0, ZN.m)(this, VH), (0, ZN.m)(this, uH, !1))), Ye.set(this, ((0, ZN.m)(this, KH), (0, ZN.m)(this, HH, !1))), ge.set(this, ((0, ZN.m)(this, FH), (0, ZN.m)(this, fH, !1))), Je.set(this, ((0, ZN.m)(this, rH), (0, ZN.m)(this, dH, !1))), ie.set(this, ((0, ZN.m)(this, LH), (0, ZN.m)(this, BH, !1))), we.set(this, ((0, ZN.m)(this, jH), (0, ZN.m)(this, TH, null))), Ze.set(this, ((0, ZN.m)(this, hH), (0, ZN.m)(this, RH, !1))), be.set(this, ((0, ZN.m)(this, XH), (0, ZN.m)(this, YH, !1))), Ge.set(this, ((0, ZN.m)(this, gH), (0, ZN.m)(this, JH, !0))), se.set(this, ((0, ZN.m)(this, iH), (0, ZN.m)(this, wH, !0))), ce.set(this, ((0, ZN.m)(this, ZH), (0, ZN.m)(this, bH, !1))), oe.set(this, ((0, ZN.m)(this, GH), (0, ZN.m)(this, sH, !1))), this._lightingInfos = ((0, ZN.m)(this, cH), new IN.s(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = VN.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new sN.e(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, ye.set(this, (0, ZN.m)(this, oH, 0)), this.debugLimit = ((0, ZN.m)(this, yH), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = VN.c.MATERIAL_OPAQUE, this.UW() && !this.UW()?.zB().isWebGPU && this.UW().zB().Zj < 2 && GN.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), NN._noiseTextures[this.UW().uniqueId] || (NN._noiseTextures[this.UW().uniqueId] = new cN.d(Zn.l.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.UW(), !1, !0, 1), this.UW().xW.addOnce((() => {
              NN._noiseTextures[this.UW().uniqueId]?.dispose(), delete NN._noiseTextures[this.UW().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), WN.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), WN.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = pN(this.UW()), this._environmentFuzzBRDFTexture = DN(this.UW()), this.prePassConfiguration = new xN.c, this._propertyList = {};
            for (const NN of Object.getOwnPropertyNames(this)) {
              const nN = this[NN];
              nN instanceof mn && (this._propertyList[NN] = nN)
            }
            Object.keys(this._propertyList).forEach((NN => {
              const nN = this._propertyList[NN];
              let eN = this._uniformsList[nN.targetUniformName];
              eN ? eN.numComponents !== nN.targetUniformComponentNum ? GN.c.Error(`Uniform ${nN.targetUniformName} already exists of size ${eN.numComponents}, but trying to set it to ${nN.targetUniformComponentNum}.`) : eN.requiredDefine !== nN.requiredDefine && (eN.requiredDefine = void 0) : (eN = new En(nN.targetUniformName, nN.targetUniformComponentNum), eN.requiredDefine = nN.requiredDefine, this._uniformsList[nN.targetUniformName] = eN), "" === eN.firstLinkedKey && (eN.firstLinkedKey = nN.name), eN.linkedProperties[nN.name] = nN
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const NN of Object.getOwnPropertyNames(this)) {
              const nN = this[NN];
              nN instanceof Wn && (this._samplersList[NN] = nN)
            }
            for (const NN in this._samplersList) {
              const nN = this._samplersList[NN].textureDefine;
              this._samplerDefines[nN] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[nN + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[nN + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(WN.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(WN.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(NN) {
            this._transparencyMode !== NN && (this._transparencyMode = NN, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== VN.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(NN) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(NN)
          }
          clone(nN) {
            let eN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ON = wn.b.Clone((() => new NN(nN, this.UW())), this, {
              cloneTexturesOnlyOnce: eN
            });
            return ON.id = nN, ON.name = nN, this.stencil.copyTo(ON.stencil), this._clonePlugins(ON, tN), ON
          }
          serialize() {
            const NN = super.serialize();
            return NN.customType = "BABYLON.OpenPBRMaterial", NN
          }
          static Parse(nN, eN, tN) {
            const ON = wn.b.Parse((() => new NN(nN.name, eN)), nN, eN, tN);
            return nN.stencil && ON.stencil.parse(nN.stencil, eN, tN), VN.c._ParsePlugins(nN, ON, eN, tN), ON
          }
          forceCompilation(NN, nN, eN) {
            const tN = {
              clipPlane: !1,
              useInstances: !1,
              ...eN
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const eN = new An({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                ON = this._prepareEffect(NN, NN, eN, void 0, void 0, tN.useInstances, tN.clipPlane);
              this._onEffectCreatedObservable && (an.effect = ON, an.subMesh = null, this._onEffectCreatedObservable.notifyObservers(an)), ON.isReady() ? nN && nN(this) : ON.onCompileObservable.add((() => {
                nN && nN(this)
              }))
            })()
          }
          isReadyForSubMesh(nN, eN, tN) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ON = eN._drawWrapper;
            if (ON.effect && this.isFrozen && ON._wasPreviouslyReady && ON._wasPreviouslyUsingInstances === tN) return !0;
            eN.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), eN.materialDefines = new An({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const VN = eN.materialDefines;
            if (this._isReadyForSubMesh(eN)) return !0;
            const uN = this.UW(),
              KN = uN.zB();
            if (VN._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, uN.texturesEnabled)) {
              for (const NN in this._samplersList) {
                const nN = this._samplersList[NN];
                if (nN.value && !nN.value.isReadyOrNotBlocking()) return !1
              }
              const nN = this._getRadianceTexture();
              if (nN && WN.d.ReflectionTextureEnabled) {
                if (!nN.isReadyOrNotBlocking()) return !1;
                if (nN.irradianceTexture) {
                  if (!nN.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!nN.sphericalPolynomial && nN.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && WN.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && WN.d.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && WN.d.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (NN._noiseTextures[uN.uniqueId] && !NN._noiseTextures[uN.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = VN, this._eventInfo.subMesh = eN, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (VN._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (VN.AREALIGHTUSED)
              for (let NN = 0; NN < nN.lightSources.length; NN++)
                if (!nN.lightSources[NN]._isReady()) return !1;
            if (KN.getCaps().standardDerivatives || nN.isVerticesDataPresent(SN.i.NormalKind) || (nN.createNormals(!0), GN.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + nN.name)), !(0, qN.c)(uN, nN, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const HN = eN.effect,
              FN = VN._areLightsDisposed,
              fN = this._prepareEffect(nN, eN.getRenderingMesh(), VN, this.onCompiled, this.onError, tN, null);
            let rN = !1;
            if (fN)
              if (this._onEffectCreatedObservable && (an.effect = fN, an.subMesh = eN, this._onEffectCreatedObservable.notifyObservers(an)), this.allowShaderHotSwapping && HN && !fN.isReady()) {
                if (VN.markAsUnprocessed(), rN = this.isFrozen, FN) return VN._areLightsDisposed = !0, !1
              } else uN.resetCachedMaterial(), eN.setEffect(fN, VN, this._materialContext);
            return !(!eN.effect || !eN.effect.isReady()) && (VN._renderId = uN.getRenderId(), ON._wasPreviouslyReady = !rN, ON._wasPreviouslyUsingInstances = !!tN, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const NN = this._uniformBuffer;
            NN.addUniform("vTangentSpaceParams", 2), NN.addUniform("vLightingIntensity", 4), NN.addUniform("pointSize", 1), NN.addUniform("vDebugMode", 2), NN.addUniform("renderTargetSize", 2), NN.addUniform("cameraInfo", 4), NN.addUniform("vTextureRepetitionHexTilingParams", 4), NN.addUniform("backgroundRefractionMatrix", 16), NN.addUniform("vBackgroundRefractionInfos", 3), (0, qN.qb)(NN, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((nN => {
              NN.addUniform(nN.name, nN.numComponents)
            })), Object.values(this._samplersList).forEach((nN => {
              NN.addUniform(nN.samplerInfoName, 2), NN.addUniform(nN.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(NN, nN, eN, tN) {
            if (0 === this.geometryThickness) NN.updateFloat("vGeometryThickness", 0);
            else {
              tN.getRenderingMesh().getWorldMatrix().decompose(IN.m.AB[0]);
              const nN = Math.max(Math.abs(IN.m.AB[0].x), Math.abs(IN.m.AB[0].y), Math.abs(IN.m.AB[0].z));
              NN.updateFloat("vGeometryThickness", this.geometryThickness * nN)
            }
          }
          bindForSubMesh(nN, eN, tN) {
            const ON = this.UW(),
              VN = tN.materialDefines;
            if (!VN) return;
            const uN = tN.effect;
            if (!uN) return;
            this._activeEffect = uN, eN.getMeshUniformBuffer().bindToEffect(uN, "Mesh"), eN.transferToEffect(nN);
            const KN = ON.zB();
            this._uniformBuffer.bindToEffect(uN, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ON, eN, nN, this.isFrozen), Ln.c.Bind(KN.currentRenderPassId, this._activeEffect, eN, nN, this);
            const HN = ON.activeCamera;
            HN ? this._uniformBuffer.updateFloat4("cameraInfo", HN.minZ, HN.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const FN = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", FN[0], FN[1], FN[2], FN[3]), this._eventInfo.subMesh = tN, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), VN.OBJECTSPACE_NORMALMAP && (nN.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const fN = this._mustRebind(ON, uN, tN, eN.visibility),
              rN = KN._features.needToAlwaysBindUniformBuffers;
            (0, qN.f)(eN, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, rn.c)(this._activeEffect, this._vertexPullingMetadata);
            const dN = this._uniformBuffer;
            if (fN) {
              this.bindViewProjection(uN);
              const nN = this._getRadianceTexture();
              if (!dN.useUbo || !this.isFrozen || !dN.isSync || tN._drawWrapper._forceRebindOnNextCall) {
                if (ON.texturesEnabled) {
                  for (const NN in this._samplersList) {
                    const nN = this._samplersList[NN];
                    nN.value && (dN.updateFloat2(nN.samplerInfoName, nN.value.coordinatesIndex, nN.value.level), (0, qN.E)(nN.value, dN, nN.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (ON._mirroredCameraPosition ? dN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : dN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, qN.l)(ON, VN, dN, aN.d.White(), nN, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && dN.updateFloat("pointSize", this.pointSize);
                const NN = this._uniformsArray;
                for (let nN = 0, eN = NN.length; nN < eN; nN++) {
                  const eN = NN[nN];
                  (void 0 === eN.requiredDefine || VN[eN.requiredDefine]) && (4 === eN.numComponents ? (eN.populateVectorFromLinkedProperties(IN.m.Vector4[0]), dN.updateVector4(eN.name, IN.m.Vector4[0])) : 3 === eN.numComponents ? (eN.populateVectorFromLinkedProperties(IN.m.AB[0]), dN.updateVector3(eN.name, IN.m.AB[0])) : 2 === eN.numComponents ? (eN.populateVectorFromLinkedProperties(IN.m.Vector2[0]), dN.updateFloat2(eN.name, IN.m.Vector2[0].x, IN.m.Vector2[0].y)) : 1 === eN.numComponents && dN.updateFloat(eN.name, eN.linkedProperties[eN.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * ON.environmentIntensity, this._lightingInfos.w = 1, dN.updateVector4("vLightingIntensity", this._lightingInfos), dN.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (ON.texturesEnabled) {
                for (const NN in this._samplersList) {
                  const nN = this._samplersList[NN];
                  nN.value && dN.setTexture(nN.samplerName, nN.value)
                }
                if ((0, qN.p)(ON, VN, dN, nN, this.realTimeFiltering), VN.ENVIRONMENTBRDF && dN.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), VN.FUZZENVIRONMENTBRDF && dN.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), VN.REFRACTED_BACKGROUND && (dN.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), dN.OtN("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), IN.m.AB[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), dN.updateVector3("vBackgroundRefractionInfos", IN.m.AB[1])), (VN.ANISOTROPIC || VN.FUZZ || VN.REFRACTED_BACKGROUND || VN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && dN.setTexture("blueNoiseSampler", NN._noiseTextures[this.UW().uniqueId]), VN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const NN = this.sssIrradianceTexture.getSize().width,
                    nN = this.sssIrradianceTexture.getSize().height;
                  dN.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), dN.setTexture("sceneDepthSampler", this.sssDepthTexture), dN.updateFloat2("renderTargetSize", NN, nN)
                }
              }
              this.UW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(eN) && this.UW().depthPeelingRenderer.bind(uN), this._eventInfo.subMesh = tN, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, fn.d)(this._activeEffect, this, ON), this.bindEyePosition(uN)
            } else rN && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, ON, ON.zB(), tN), !fN && this.isFrozen && !rN || !ON.lightsEnabled || this._disableLighting || (0, qN.t)(ON, eN, this._activeEffect, VN, this._maxSimultaneousLights), !fN && this.isFrozen || (this.bindView(uN), (0, qN.j)(ON, eN, this._activeEffect, !0), VN.NUM_MORPH_INFLUENCERS && (0, qN.y)(eN, this._activeEffect), VN.BAKED_VERTEX_ANIMATION_TEXTURE && eN.bakedVertexAnimationManager?.bind(uN, VN.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, qN.x)(VN, this._activeEffect, ON)), this._afterBind(eN, this._activeEffect, tN), dN.update()
          }
          getAnimatables() {
            const NN = super.getAnimatables();
            for (const nN in this._samplersList) {
              const eN = this._samplersList[nN];
              eN.value && eN.value.animations && eN.value.animations.length > 0 && NN.push(eN.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && NN.push(this._radianceTexture), NN
          }
          getActiveTextures() {
            const NN = super.getActiveTextures();
            for (const nN in this._samplersList) {
              const eN = this._samplersList[nN];
              eN.value && NN.push(eN.value)
            }
            return this._radianceTexture && NN.push(this._radianceTexture), NN
          }
          hasTexture(NN) {
            if (super.hasTexture(NN)) return !0;
            for (const nN in this._samplersList) {
              if (this._samplersList[nN].value === NN) return !0
            }
            return this._radianceTexture === NN
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(NN, nN) {
            if (this._breakShaderLoadedCheck = !0, nN) {
              this._environmentBRDFTexture && this.UW().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.UW().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const NN in this._samplersList) {
                const nN = this._samplersList[NN];
                nN.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(NN, nN)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.UW().environmentTexture
          }
          _prepareEffect(nN, eN, tN) {
            let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(nN, eN, tN, uN, KN), !tN.isDirty) return null;
            tN.markAsProcessed();
            const HN = this.UW().zB(),
              FN = new zN.b;
            let fN = 0;
            tN.USESPHERICALINVERTEX && FN.addFallback(fN++, "USESPHERICALINVERTEX"), tN.FOG && FN.addFallback(fN, "FOG"), tN.SPECULARAA && FN.addFallback(fN, "SPECULARAA"), tN.POINTSIZE && FN.addFallback(fN, "POINTSIZE"), tN.LOGARITHMICDEPTH && FN.addFallback(fN, "LOGARITHMICDEPTH"), tN.PARALLAX && FN.addFallback(fN, "PARALLAX"), tN.PARALLAX_RHS && FN.addFallback(fN, "PARALLAX_RHS"), tN.PARALLAXOCCLUSION && FN.addFallback(fN++, "PARALLAXOCCLUSION"), tN.ENVIRONMENTBRDF && FN.addFallback(fN++, "ENVIRONMENTBRDF"), tN.TANGENT && FN.addFallback(fN++, "TANGENT"), fN = (0, qN.G)(tN, FN, this._maxSimultaneousLights, fN), tN.SPECULARTERM && FN.addFallback(fN++, "SPECULARTERM"), tN.USESPHERICALFROMREFLECTIONMAP && FN.addFallback(fN++, "USESPHERICALFROMREFLECTIONMAP"), tN.USEIRRADIANCEMAP && FN.addFallback(fN++, "USEIRRADIANCEMAP"), tN.NORMAL && FN.addFallback(fN++, "NORMAL"), tN.VERTEXCOLOR && FN.addFallback(fN++, "VERTEXCOLOR"), tN.MORPHTARGETS && FN.addFallback(fN++, "MORPHTARGETS"), tN.MULTIVIEW && FN.addFallback(0, "MULTIVIEW");
            const rN = [SN.i.PositionKind];
            tN.NORMAL && rN.push(SN.i.NormalKind), tN.TANGENT && rN.push(SN.i.TangentKind);
            for (let NN = 1; NN <= 6; ++NN) tN["UV" + NN] && rN.push(`uv${1===NN?"":NN}`);
            tN.VERTEXCOLOR && rN.push(SN.i.ColorKind), (0, qN.L)(rN, nN, tN, FN), (0, qN.O)(rN, tN), (0, qN.P)(rN, nN, tN), (0, qN.H)(rN, nN, tN);
            let dN = "openpbr";
            const LN = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const NN in this._uniformsList) LN.push(NN);
            const BN = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            tN.FUZZENVIRONMENTBRDF && BN.push("environmentFuzzBrdfSampler"), tN.REFRACTED_BACKGROUND && BN.push("backgroundRefractionSampler"), (tN.ANISOTROPIC || tN.FUZZ || tN.REFRACTED_BACKGROUND || tN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && BN.push("blueNoiseSampler"), tN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (BN.push("sceneIrradianceSampler"), BN.push("sceneDepthSampler"));
            for (const NN in this._samplersList) {
              const nN = this._samplersList[NN];
              BN.push(nN.samplerName), LN.push(nN.samplerInfoName), LN.push(nN.samplerMatrixName)
            }(0, qN.sb)(LN, BN, !0);
            const jN = ["Material", "Scene", "Mesh"],
              TN = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: tN.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = FN, this._eventInfo.fallbackRank = fN, this._eventInfo.defines = tN, this._eventInfo.uniforms = LN, this._eventInfo.attributes = rN, this._eventInfo.samplers = BN, this._eventInfo.uniformBuffersNames = jN, this._eventInfo.customCode = void 0, this._eventInfo.mesh = nN, this._eventInfo.indexParameters = TN, this._callbackPluginEventGeneric(128, this._eventInfo), Ln.c.AddUniformsAndSamplers(LN, BN), xN.c.AddUniforms(LN), xN.c.AddSamplers(BN), (0, fn.b)(LN), this._useVertexPulling) {
              const NN = eN?.geometry;
              NN && (this._vertexPullingMetadata = (0, rn.f)(NN), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((NN, nN) => {
                LN.push(`vp_${nN}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            EN.b && (EN.b.PrepareUniforms(LN, tN), EN.b.PrepareSamplers(BN, tN)), (0, qN.tb)({
              uniformsNames: LN,
              uniformBuffersNames: jN,
              samplers: BN,
              defines: tN,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const hN = {};
            this.customShaderNameResolve && (dN = this.customShaderNameResolve(dN, LN, jN, BN, tN, rN, hN));
            const RN = tN.toString(),
              XN = HN.createEffect(dN, {
                attributes: rN,
                uniformsNames: LN,
                uniformBuffersNames: jN,
                samplers: BN,
                defines: RN,
                fallbacks: FN,
                onCompiled: ON,
                onError: VN,
                indexParameters: TN,
                processFinalCode: hN.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: tN.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: NN._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, HN);
            return this._eventInfo.customCode = void 0, XN
          }
          _prepareDefines(nN, eN, tN) {
            let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              uN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const KN = eN.hasThinInstances,
              HN = this.UW(),
              FN = HN.zB();
            (0, qN.cb)(HN, nN, tN, !0, this._maxSimultaneousLights, this._disableLighting), tN._needNormals = !0, (0, qN.kb)(HN, tN);
            const fN = this.needAlphaBlendingForMesh(nN) && this.UW().useOrderIndependentTransparency;
            if ((0, qN.ob)(HN, tN, this.canRenderToMRT && !fN), (0, qN.lb)(HN, tN, fN), Ln.c.PrepareDefines(FN.currentRenderPassId, nN, tN), tN._areTexturesDirty) {
              tN._needUVs = !1;
              for (let NN = 1; NN <= 6; ++NN) tN["MAINUV" + NN] = !1;
              if (HN.texturesEnabled) {
                for (const eN in this._samplersList) {
                  const NN = this._samplersList[eN];
                  NN.value ? ((0, qN.gb)(NN.value, tN, NN.textureDefine), tN[NN.textureDefine + "_GAMMA"] = NN.value.gammaSpace) : tN[NN.textureDefine] = !1
                }
                const NN = this._getRadianceTexture(),
                  nN = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || FN.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, qN.$)(HN, NN, tN, this.realTimeFiltering, this.realTimeFilteringQuality, !nN), this._baseMetalnessTexture && (tN.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), tN.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, tN.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, tN.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, tN.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, tN.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, tN.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, tN.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, tN.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, tN.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, tN.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, tN.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && WN.d.DiffuseTextureEnabled ? (tN.PARALLAX = !0, tN.PARALLAX_RHS = HN.useRightHandedSystem, tN.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tN.PARALLAX = !1, tN.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tN.PARALLAX = !1, tN.PARALLAX_RHS = !1, tN.PARALLAXOCCLUSION = !1, tN.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && WN.d.ReflectionTextureEnabled ? (tN.ENVIRONMENTBRDF = !0, tN.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tN.ENVIRONMENTBRDF = !1, tN.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? tN.FUZZENVIRONMENTBRDF = !0 : tN.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  tN.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && WN.d.RefractionTextureEnabled, tN.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, tN.REFRACTED_LIGHTS = !0;
                  const NN = this._getRadianceTexture();
                  NN ? (tN.REFRACTED_ENVIRONMENT = WN.d.RefractionTextureEnabled, tN.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.UW().useRightHandedSystem ? !NN.invertZ : NN.invertZ, tN.REFRACTED_ENVIRONMENT_LOCAL_CUBE = NN.isCube && NN.boundingBoxSize) : tN.REFRACTED_ENVIRONMENT = !1
                } else tN.REFRACTED_BACKGROUND = !1, tN.REFRACTED_LIGHTS = !1, tN.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? tN.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : tN.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === VN.c.LIGHTFALLOFF_STANDARD ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === VN.c.LIGHTFALLOFF_GLTF ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !0) : (tN.USEPHYSICALLIGHTFALLOFF = !0, tN.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? tN.TWOSIDEDLIGHTING = !0 : tN.TWOSIDEDLIGHTING = !1, tN.MIRRORED = !!HN._mirroredCameraPosition, tN.SPECULARAA = FN.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(tN._areTexturesDirty || tN._areMiscDirty) && (tN.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tN.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tN.ALPHABLEND = this.needAlphaBlendingForMesh(nN)), tN._areTexturesDirty && (tN.TEXTURE_REPETITION_MODE = FN.version > 1 || FN.isWebGPU ? this.textureRepetitionMode : 0), tN._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tN), tN.FORCENORMALFORWARD = this._forceNormalForward, tN.RADIANCEOCCLUSION = this._useRadianceOcclusion, tN.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && NN._noiseTextures[HN.uniqueId] && WN.d.ReflectionTextureEnabled ? (tN.ANISOTROPIC = !0, nN.isVerticesDataPresent(SN.i.TangentKind) || (tN._needUVs = !0, tN.MAINUV1 = !0), this._useGltfStyleAnisotropy && (tN.USE_GLTF_STYLE_ANISOTROPY = !0), tN.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, tN.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (tN.ANISOTROPIC = !1, tN.USE_GLTF_STYLE_ANISOTROPY = !1, tN.ANISOTROPIC_BASE = !1, tN.ANISOTROPIC_COAT = !1), tN.THIN_FILM = this.thinFilmWeight > 0, tN.IRIDESCENCE = this.thinFilmWeight > 0, tN.DISPERSION = this.transmissionDispersionScale > 0, tN.SCATTERING = this.hasScattering;
            if (tN.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, tN.TRANSMISSION_SLAB = this.transmissionWeight > 0, tN.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, tN.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !tN.PREPASS && (tN.SUBSURFACE_SLAB || tN.TRANSMISSION_SLAB_VOLUME)) {
              let NN = !1;
              if (!this.sssIrradianceTexture && HN.geometryBufferRenderer) {
                const nN = HN.geometryBufferRenderer.getTextureIndex(Qn.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = HN.geometryBufferRenderer.getGBuffer().textures[nN], NN = !0
              }
              if (!this.sssDepthTexture && HN.geometryBufferRenderer) {
                const nN = HN.geometryBufferRenderer.getTextureIndex(Qn.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = HN.geometryBufferRenderer.getGBuffer().textures[nN], NN = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (tN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, NN && (tN.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            tN.FUZZ = this.fuzzWeight > 0 && WN.d.ReflectionTextureEnabled, tN.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, tN.FUZZ ? (nN.isVerticesDataPresent(SN.i.TangentKind) || (tN._needUVs = !0, tN.MAINUV1 = !0), this._environmentFuzzBRDFTexture = DN(this.UW()), tN.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, tN.FUZZENVIRONMENTBRDF = !1, tN.FUZZ_IBL_SAMPLES = 0), tN._areMiscDirty && ((0, qN.ib)(nN, HN, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(nN), tN, this._applyDecalMapAfterDetailMap, this._useVertexPulling, eN, this._isVertexOutputInvariant), tN.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !nN.isVerticesDataPresent(SN.i.NormalKind), tN.DEBUGMODE = this._debugMode), (0, qN.X)(HN, FN, this, tN, !!ON, uN, KN), this._eventInfo.defines = tN, this._eventInfo.mesh = nN, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, qN.T)(nN, tN, !0, !0, !0, this._transparencyMode !== VN.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, nN = new WeakMap, tN = new WeakMap, ON = new WeakMap, uN = new WeakMap, KN = new WeakMap, HN = new WeakMap, FN = new WeakMap, fN = new WeakMap, rN = new WeakMap, dN = new WeakMap, LN = new WeakMap, BN = new WeakMap, jN = new WeakMap, TN = new WeakMap, hN = new WeakMap, RN = new WeakMap, XN = new WeakMap, YN = new WeakMap, gN = new WeakMap, JN = new WeakMap, iN = new WeakMap, wN = new WeakMap, oN = new WeakMap, yN = new WeakMap, CN = new WeakMap, MN = new WeakMap, vN = new WeakMap, kN = new WeakMap, UN = new WeakMap, QN = new WeakMap, lN = new WeakMap, PN = new WeakMap, mN = new WeakMap, AN = new WeakMap, Nn = new WeakMap, nn = new WeakMap, en = new WeakMap, tn = new WeakMap, On = new WeakMap, Vn = new WeakMap, un = new WeakMap, Kn = new WeakMap, Hn = new WeakMap, Fn = new WeakMap, Bn = new WeakMap, jn = new WeakMap, Tn = new WeakMap, hn = new WeakMap, Rn = new WeakMap, Xn = new WeakMap, Yn = new WeakMap, gn = new WeakMap, Jn = new WeakMap, bn = new WeakMap, Gn = new WeakMap, sn = new WeakMap, cn = new WeakMap, yn = new WeakMap, Cn = new WeakMap, Mn = new WeakMap, Dn = new WeakMap, pn = new WeakMap, vn = new WeakMap, In = new WeakMap, Sn = new WeakMap, kn = new WeakMap, Un = new WeakMap, xn = new WeakMap, Pn = new WeakMap, zn = new WeakMap, qn = new WeakMap, ne = new WeakMap, ee = new WeakMap, te = new WeakMap, Oe = new WeakMap, Ve = new WeakMap, ue = new WeakMap, Ke = new WeakMap, He = new WeakMap, Fe = new WeakMap, fe = new WeakMap, re = new WeakMap, de = new WeakMap, Le = new WeakMap, Be = new WeakMap, je = new WeakMap, Te = new WeakMap, he = new WeakMap, Re = new WeakMap, Xe = new WeakMap, Ye = new WeakMap, ge = new WeakMap, Je = new WeakMap, ie = new WeakMap, we = new WeakMap, Ze = new WeakMap, be = new WeakMap, Ge = new WeakMap, se = new WeakMap, ce = new WeakMap, oe = new WeakMap, ye = new WeakMap, (() => {
          const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(DO[Symbol.metadata] ?? null) : void 0;
          Ce = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Me = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], De = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ve = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ie = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Se = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ke = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ue = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Qe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], le = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], xe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ae = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Pe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ee = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], me = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], We = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ze = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], qe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ae = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Nt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], et = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], tt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ht = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ft = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Bt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ht = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Xt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Yt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], it = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], wt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Zt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], bt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], st = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ct = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], pt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], vt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], It = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], St = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Et = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], At = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], NO = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], nO = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], eO = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], tO = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], OO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], VO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], uO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], KO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], HO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], FO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], fO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], rO = [(0, bN.A)()], dO = [(0, bN.A)()], LO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], BO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], jO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], TO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], hO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsLightsDirty")], RO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], XO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsLightsDirty")], YO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], gO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], JO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], iO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], wO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ZO = [(0, bN.c)("_markAllSubMeshesAsTexturesDirty")], bO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], GO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], sO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], cO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], oO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], yO = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], CO = [(0, bN.c)("_markAllSubMeshesAsMiscDirty")], MO = [(0, bN.A)()], (0, ZN.i)(NN, null, Ce, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseWeight" in NN,
              get: NN => NN.baseWeight,
              set: (NN, nN) => {
                NN.baseWeight = nN
              }
            },
            metadata: nN
          }, vO, IO), (0, ZN.i)(NN, null, Me, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseWeightTexture" in NN,
              get: NN => NN.baseWeightTexture,
              set: (NN, nN) => {
                NN.baseWeightTexture = nN
              }
            },
            metadata: nN
          }, SO, kO), (0, ZN.i)(NN, null, De, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseColor" in NN,
              get: NN => NN.baseColor,
              set: (NN, nN) => {
                NN.baseColor = nN
              }
            },
            metadata: nN
          }, UO, QO), (0, ZN.i)(NN, null, pe, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseColorTexture" in NN,
              get: NN => NN.baseColorTexture,
              set: (NN, nN) => {
                NN.baseColorTexture = nN
              }
            },
            metadata: nN
          }, lO, xO), (0, ZN.i)(NN, null, ve, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseDiffuseRoughness" in NN,
              get: NN => NN.baseDiffuseRoughness,
              set: (NN, nN) => {
                NN.baseDiffuseRoughness = nN
              }
            },
            metadata: nN
          }, aO, PO), (0, ZN.i)(NN, null, Ie, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseDiffuseRoughnessTexture" in NN,
              get: NN => NN.baseDiffuseRoughnessTexture,
              set: (NN, nN) => {
                NN.baseDiffuseRoughnessTexture = nN
              }
            },
            metadata: nN
          }, EO, mO), (0, ZN.i)(NN, null, Se, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseMetalness" in NN,
              get: NN => NN.baseMetalness,
              set: (NN, nN) => {
                NN.baseMetalness = nN
              }
            },
            metadata: nN
          }, WO, zO), (0, ZN.i)(NN, null, ke, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "baseMetalnessTexture" in NN,
              get: NN => NN.baseMetalnessTexture,
              set: (NN, nN) => {
                NN.baseMetalnessTexture = nN
              }
            },
            metadata: nN
          }, qO, AO), (0, ZN.i)(NN, null, Ue, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularWeight" in NN,
              get: NN => NN.specularWeight,
              set: (NN, nN) => {
                NN.specularWeight = nN
              }
            },
            metadata: nN
          }, NV, nV), (0, ZN.i)(NN, null, Qe, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularWeightTexture" in NN,
              get: NN => NN.specularWeightTexture,
              set: (NN, nN) => {
                NN.specularWeightTexture = nN
              }
            },
            metadata: nN
          }, eV, tV), (0, ZN.i)(NN, null, le, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularColor" in NN,
              get: NN => NN.specularColor,
              set: (NN, nN) => {
                NN.specularColor = nN
              }
            },
            metadata: nN
          }, OV, VV), (0, ZN.i)(NN, null, xe, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularColorTexture" in NN,
              get: NN => NN.specularColorTexture,
              set: (NN, nN) => {
                NN.specularColorTexture = nN
              }
            },
            metadata: nN
          }, uV, KV), (0, ZN.i)(NN, null, ae, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularRoughness" in NN,
              get: NN => NN.specularRoughness,
              set: (NN, nN) => {
                NN.specularRoughness = nN
              }
            },
            metadata: nN
          }, HV, FV), (0, ZN.i)(NN, null, Pe, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularRoughnessTexture" in NN,
              get: NN => NN.specularRoughnessTexture,
              set: (NN, nN) => {
                NN.specularRoughnessTexture = nN
              }
            },
            metadata: nN
          }, fV, rV), (0, ZN.i)(NN, null, Ee, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularRoughnessAnisotropy" in NN,
              get: NN => NN.specularRoughnessAnisotropy,
              set: (NN, nN) => {
                NN.specularRoughnessAnisotropy = nN
              }
            },
            metadata: nN
          }, dV, LV), (0, ZN.i)(NN, null, me, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularRoughnessAnisotropyTexture" in NN,
              get: NN => NN.specularRoughnessAnisotropyTexture,
              set: (NN, nN) => {
                NN.specularRoughnessAnisotropyTexture = nN
              }
            },
            metadata: nN
          }, BV, jV), (0, ZN.i)(NN, null, We, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularIor" in NN,
              get: NN => NN.specularIor,
              set: (NN, nN) => {
                NN.specularIor = nN
              }
            },
            metadata: nN
          }, TV, hV), (0, ZN.i)(NN, null, ze, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionWeight" in NN,
              get: NN => NN.transmissionWeight,
              set: (NN, nN) => {
                NN.transmissionWeight = nN
              }
            },
            metadata: nN
          }, RV, XV), (0, ZN.i)(NN, null, qe, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionWeightTexture" in NN,
              get: NN => NN.transmissionWeightTexture,
              set: (NN, nN) => {
                NN.transmissionWeightTexture = nN
              }
            },
            metadata: nN
          }, YV, gV), (0, ZN.i)(NN, null, Ae, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionColor" in NN,
              get: NN => NN.transmissionColor,
              set: (NN, nN) => {
                NN.transmissionColor = nN
              }
            },
            metadata: nN
          }, JV, iV), (0, ZN.i)(NN, null, Nt, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionColorTexture" in NN,
              get: NN => NN.transmissionColorTexture,
              set: (NN, nN) => {
                NN.transmissionColorTexture = nN
              }
            },
            metadata: nN
          }, wV, ZV), (0, ZN.i)(NN, null, nt, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionDepth" in NN,
              get: NN => NN.transmissionDepth,
              set: (NN, nN) => {
                NN.transmissionDepth = nN
              }
            },
            metadata: nN
          }, bV, GV), (0, ZN.i)(NN, null, et, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionDepthTexture" in NN,
              get: NN => NN.transmissionDepthTexture,
              set: (NN, nN) => {
                NN.transmissionDepthTexture = nN
              }
            },
            metadata: nN
          }, sV, cV), (0, ZN.i)(NN, null, tt, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionScatter" in NN,
              get: NN => NN.transmissionScatter,
              set: (NN, nN) => {
                NN.transmissionScatter = nN
              }
            },
            metadata: nN
          }, oV, yV), (0, ZN.i)(NN, null, Ot, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionScatterTexture" in NN,
              get: NN => NN.transmissionScatterTexture,
              set: (NN, nN) => {
                NN.transmissionScatterTexture = nN
              }
            },
            metadata: nN
          }, CV, MV), (0, ZN.i)(NN, null, Vt, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionScatterAnisotropy" in NN,
              get: NN => NN.transmissionScatterAnisotropy,
              set: (NN, nN) => {
                NN.transmissionScatterAnisotropy = nN
              }
            },
            metadata: nN
          }, DV, pV), (0, ZN.i)(NN, null, ut, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionDispersionScale" in NN,
              get: NN => NN.transmissionDispersionScale,
              set: (NN, nN) => {
                NN.transmissionDispersionScale = nN
              }
            },
            metadata: nN
          }, vV, IV), (0, ZN.i)(NN, null, Kt, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionDispersionScaleTexture" in NN,
              get: NN => NN.transmissionDispersionScaleTexture,
              set: (NN, nN) => {
                NN.transmissionDispersionScaleTexture = nN
              }
            },
            metadata: nN
          }, SV, kV), (0, ZN.i)(NN, null, Ht, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: NN => "transmissionDispersionAbbeNumber" in NN,
              get: NN => NN.transmissionDispersionAbbeNumber,
              set: (NN, nN) => {
                NN.transmissionDispersionAbbeNumber = nN
              }
            },
            metadata: nN
          }, UV, QV), (0, ZN.i)(NN, null, Ft, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceWeight" in NN,
              get: NN => NN.subsurfaceWeight,
              set: (NN, nN) => {
                NN.subsurfaceWeight = nN
              }
            },
            metadata: nN
          }, lV, xV), (0, ZN.i)(NN, null, ft, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceWeightTexture" in NN,
              get: NN => NN.subsurfaceWeightTexture,
              set: (NN, nN) => {
                NN.subsurfaceWeightTexture = nN
              }
            },
            metadata: nN
          }, aV, PV), (0, ZN.i)(NN, null, rt, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceColor" in NN,
              get: NN => NN.subsurfaceColor,
              set: (NN, nN) => {
                NN.subsurfaceColor = nN
              }
            },
            metadata: nN
          }, EV, mV), (0, ZN.i)(NN, null, dt, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceColorTexture" in NN,
              get: NN => NN.subsurfaceColorTexture,
              set: (NN, nN) => {
                NN.subsurfaceColorTexture = nN
              }
            },
            metadata: nN
          }, WV, zV), (0, ZN.i)(NN, null, Lt, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceRadius" in NN,
              get: NN => NN.subsurfaceRadius,
              set: (NN, nN) => {
                NN.subsurfaceRadius = nN
              }
            },
            metadata: nN
          }, qV, AV), (0, ZN.i)(NN, null, Bt, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceRadiusScale" in NN,
              get: NN => NN.subsurfaceRadiusScale,
              set: (NN, nN) => {
                NN.subsurfaceRadiusScale = nN
              }
            },
            metadata: nN
          }, Nu, nu), (0, ZN.i)(NN, null, jt, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceRadiusScaleTexture" in NN,
              get: NN => NN.subsurfaceRadiusScaleTexture,
              set: (NN, nN) => {
                NN.subsurfaceRadiusScaleTexture = nN
              }
            },
            metadata: nN
          }, eu, tu), (0, ZN.i)(NN, null, Tt, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: NN => "subsurfaceScatterAnisotropy" in NN,
              get: NN => NN.subsurfaceScatterAnisotropy,
              set: (NN, nN) => {
                NN.subsurfaceScatterAnisotropy = nN
              }
            },
            metadata: nN
          }, Ou, Vu), (0, ZN.i)(NN, null, ht, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatWeight" in NN,
              get: NN => NN.coatWeight,
              set: (NN, nN) => {
                NN.coatWeight = nN
              }
            },
            metadata: nN
          }, uu, Ku), (0, ZN.i)(NN, null, Rt, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatWeightTexture" in NN,
              get: NN => NN.coatWeightTexture,
              set: (NN, nN) => {
                NN.coatWeightTexture = nN
              }
            },
            metadata: nN
          }, Hu, Fu), (0, ZN.i)(NN, null, Xt, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatColor" in NN,
              get: NN => NN.coatColor,
              set: (NN, nN) => {
                NN.coatColor = nN
              }
            },
            metadata: nN
          }, fu, ru), (0, ZN.i)(NN, null, Yt, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatColorTexture" in NN,
              get: NN => NN.coatColorTexture,
              set: (NN, nN) => {
                NN.coatColorTexture = nN
              }
            },
            metadata: nN
          }, du, Lu), (0, ZN.i)(NN, null, gt, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatRoughness" in NN,
              get: NN => NN.coatRoughness,
              set: (NN, nN) => {
                NN.coatRoughness = nN
              }
            },
            metadata: nN
          }, Bu, ju), (0, ZN.i)(NN, null, Jt, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatRoughnessTexture" in NN,
              get: NN => NN.coatRoughnessTexture,
              set: (NN, nN) => {
                NN.coatRoughnessTexture = nN
              }
            },
            metadata: nN
          }, Tu, hu), (0, ZN.i)(NN, null, it, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatRoughnessAnisotropy" in NN,
              get: NN => NN.coatRoughnessAnisotropy,
              set: (NN, nN) => {
                NN.coatRoughnessAnisotropy = nN
              }
            },
            metadata: nN
          }, Ru, Xu), (0, ZN.i)(NN, null, wt, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatRoughnessAnisotropyTexture" in NN,
              get: NN => NN.coatRoughnessAnisotropyTexture,
              set: (NN, nN) => {
                NN.coatRoughnessAnisotropyTexture = nN
              }
            },
            metadata: nN
          }, Yu, gu), (0, ZN.i)(NN, null, Zt, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatIor" in NN,
              get: NN => NN.coatIor,
              set: (NN, nN) => {
                NN.coatIor = nN
              }
            },
            metadata: nN
          }, Ju, iu), (0, ZN.i)(NN, null, bt, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatDarkening" in NN,
              get: NN => NN.coatDarkening,
              set: (NN, nN) => {
                NN.coatDarkening = nN
              }
            },
            metadata: nN
          }, wu, Zu), (0, ZN.i)(NN, null, Gt, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "coatDarkeningTexture" in NN,
              get: NN => NN.coatDarkeningTexture,
              set: (NN, nN) => {
                NN.coatDarkeningTexture = nN
              }
            },
            metadata: nN
          }, bu, Gu), (0, ZN.i)(NN, null, st, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzWeight" in NN,
              get: NN => NN.fuzzWeight,
              set: (NN, nN) => {
                NN.fuzzWeight = nN
              }
            },
            metadata: nN
          }, su, cu), (0, ZN.i)(NN, null, ct, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzWeightTexture" in NN,
              get: NN => NN.fuzzWeightTexture,
              set: (NN, nN) => {
                NN.fuzzWeightTexture = nN
              }
            },
            metadata: nN
          }, ou, yu), (0, ZN.i)(NN, null, ot, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzColor" in NN,
              get: NN => NN.fuzzColor,
              set: (NN, nN) => {
                NN.fuzzColor = nN
              }
            },
            metadata: nN
          }, Cu, Mu), (0, ZN.i)(NN, null, yt, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzColorTexture" in NN,
              get: NN => NN.fuzzColorTexture,
              set: (NN, nN) => {
                NN.fuzzColorTexture = nN
              }
            },
            metadata: nN
          }, Du, pu), (0, ZN.i)(NN, null, Ct, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzRoughness" in NN,
              get: NN => NN.fuzzRoughness,
              set: (NN, nN) => {
                NN.fuzzRoughness = nN
              }
            },
            metadata: nN
          }, vu, Iu), (0, ZN.i)(NN, null, Mt, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "fuzzRoughnessTexture" in NN,
              get: NN => NN.fuzzRoughnessTexture,
              set: (NN, nN) => {
                NN.fuzzRoughnessTexture = nN
              }
            },
            metadata: nN
          }, Su, ku), (0, ZN.i)(NN, null, Dt, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryThinWalled" in NN,
              get: NN => NN.geometryThinWalled,
              set: (NN, nN) => {
                NN.geometryThinWalled = nN
              }
            },
            metadata: nN
          }, Uu, Qu), (0, ZN.i)(NN, null, pt, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryNormalTexture" in NN,
              get: NN => NN.geometryNormalTexture,
              set: (NN, nN) => {
                NN.geometryNormalTexture = nN
              }
            },
            metadata: nN
          }, lu, xu), (0, ZN.i)(NN, null, vt, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryTangent" in NN,
              get: NN => NN.geometryTangent,
              set: (NN, nN) => {
                NN.geometryTangent = nN
              }
            },
            metadata: nN
          }, au, Pu), (0, ZN.i)(NN, null, It, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryTangentTexture" in NN,
              get: NN => NN.geometryTangentTexture,
              set: (NN, nN) => {
                NN.geometryTangentTexture = nN
              }
            },
            metadata: nN
          }, Eu, mu), (0, ZN.i)(NN, null, St, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryCoatNormalTexture" in NN,
              get: NN => NN.geometryCoatNormalTexture,
              set: (NN, nN) => {
                NN.geometryCoatNormalTexture = nN
              }
            },
            metadata: nN
          }, Wu, zu), (0, ZN.i)(NN, null, kt, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryCoatTangent" in NN,
              get: NN => NN.geometryCoatTangent,
              set: (NN, nN) => {
                NN.geometryCoatTangent = nN
              }
            },
            metadata: nN
          }, qu, Au), (0, ZN.i)(NN, null, Ut, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryCoatTangentTexture" in NN,
              get: NN => NN.geometryCoatTangentTexture,
              set: (NN, nN) => {
                NN.geometryCoatTangentTexture = nN
              }
            },
            metadata: nN
          }, NK, nK), (0, ZN.i)(NN, null, Qt, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryOpacity" in NN,
              get: NN => NN.geometryOpacity,
              set: (NN, nN) => {
                NN.geometryOpacity = nN
              }
            },
            metadata: nN
          }, eK, tK), (0, ZN.i)(NN, null, lt, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryOpacityTexture" in NN,
              get: NN => NN.geometryOpacityTexture,
              set: (NN, nN) => {
                NN.geometryOpacityTexture = nN
              }
            },
            metadata: nN
          }, OK, VK), (0, ZN.i)(NN, null, xt, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryThickness" in NN,
              get: NN => NN.geometryThickness,
              set: (NN, nN) => {
                NN.geometryThickness = nN
              }
            },
            metadata: nN
          }, uK, KK), (0, ZN.i)(NN, null, Pt, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "geometryThicknessTexture" in NN,
              get: NN => NN.geometryThicknessTexture,
              set: (NN, nN) => {
                NN.geometryThicknessTexture = nN
              }
            },
            metadata: nN
          }, HK, FK), (0, ZN.i)(NN, null, Et, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissionLuminance" in NN,
              get: NN => NN.emissionLuminance,
              set: (NN, nN) => {
                NN.emissionLuminance = nN
              }
            },
            metadata: nN
          }, fK, rK), (0, ZN.i)(NN, null, mt, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissionColor" in NN,
              get: NN => NN.emissionColor,
              set: (NN, nN) => {
                NN.emissionColor = nN
              }
            },
            metadata: nN
          }, dK, LK), (0, ZN.i)(NN, null, Wt, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissionColorTexture" in NN,
              get: NN => NN.emissionColorTexture,
              set: (NN, nN) => {
                NN.emissionColorTexture = nN
              }
            },
            metadata: nN
          }, BK, jK), (0, ZN.i)(NN, null, zt, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmWeight" in NN,
              get: NN => NN.thinFilmWeight,
              set: (NN, nN) => {
                NN.thinFilmWeight = nN
              }
            },
            metadata: nN
          }, TK, hK), (0, ZN.i)(NN, null, qt, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmWeightTexture" in NN,
              get: NN => NN.thinFilmWeightTexture,
              set: (NN, nN) => {
                NN.thinFilmWeightTexture = nN
              }
            },
            metadata: nN
          }, RK, XK), (0, ZN.i)(NN, null, At, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmThickness" in NN,
              get: NN => NN.thinFilmThickness,
              set: (NN, nN) => {
                NN.thinFilmThickness = nN
              }
            },
            metadata: nN
          }, YK, gK), (0, ZN.i)(NN, null, NO, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmThicknessMin" in NN,
              get: NN => NN.thinFilmThicknessMin,
              set: (NN, nN) => {
                NN.thinFilmThicknessMin = nN
              }
            },
            metadata: nN
          }, JK, iK), (0, ZN.i)(NN, null, nO, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmThicknessTexture" in NN,
              get: NN => NN.thinFilmThicknessTexture,
              set: (NN, nN) => {
                NN.thinFilmThicknessTexture = nN
              }
            },
            metadata: nN
          }, wK, ZK), (0, ZN.i)(NN, null, eO, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: NN => "thinFilmIor" in NN,
              get: NN => NN.thinFilmIor,
              set: (NN, nN) => {
                NN.thinFilmIor = nN
              }
            },
            metadata: nN
          }, bK, GK), (0, ZN.i)(NN, null, tO, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "ambientOcclusionTexture" in NN,
              get: NN => NN.ambientOcclusionTexture,
              set: (NN, nN) => {
                NN.ambientOcclusionTexture = nN
              }
            },
            metadata: nN
          }, sK, cK), (0, ZN.i)(NN, null, OO, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: NN => "directIntensity" in NN,
              get: NN => NN.directIntensity,
              set: (NN, nN) => {
                NN.directIntensity = nN
              }
            },
            metadata: nN
          }, oK, yK), (0, ZN.i)(NN, null, VO, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: NN => "environmentIntensity" in NN,
              get: NN => NN.environmentIntensity,
              set: (NN, nN) => {
                NN.environmentIntensity = nN
              }
            },
            metadata: nN
          }, CK, MK), (0, ZN.i)(NN, null, uO, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "useSpecularWeightFromTextureAlpha" in NN,
              get: NN => NN.useSpecularWeightFromTextureAlpha,
              set: (NN, nN) => {
                NN.useSpecularWeightFromTextureAlpha = nN
              }
            },
            metadata: nN
          }, DK, pK), (0, ZN.i)(NN, null, KO, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: NN => "forceAlphaTest" in NN,
              get: NN => NN.forceAlphaTest,
              set: (NN, nN) => {
                NN.forceAlphaTest = nN
              }
            },
            metadata: nN
          }, vK, IK), (0, ZN.i)(NN, null, HO, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: NN => "alphaCutOff" in NN,
              get: NN => NN.alphaCutOff,
              set: (NN, nN) => {
                NN.alphaCutOff = nN
              }
            },
            metadata: nN
          }, SK, kK), (0, ZN.i)(NN, null, FO, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: NN => "useAmbientOcclusionFromMetallicTextureRed" in NN,
              get: NN => NN.useAmbientOcclusionFromMetallicTextureRed,
              set: (NN, nN) => {
                NN.useAmbientOcclusionFromMetallicTextureRed = nN
              }
            },
            metadata: nN
          }, UK, QK), (0, ZN.i)(NN, null, fO, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "useAmbientInGrayScale" in NN,
              get: NN => NN.useAmbientInGrayScale,
              set: (NN, nN) => {
                NN.useAmbientInGrayScale = nN
              }
            },
            metadata: nN
          }, lK, xK), (0, ZN.i)(NN, null, rO, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: NN => "usePhysicalLightFalloff" in NN,
              get: NN => NN.usePhysicalLightFalloff
            },
            metadata: nN
          }, null, pO), (0, ZN.i)(NN, null, dO, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: NN => "useGLTFLightFalloff" in NN,
              get: NN => NN.useGLTFLightFalloff
            },
            metadata: nN
          }, null, pO), (0, ZN.i)(NN, null, LO, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "useObjectSpaceNormalMap" in NN,
              get: NN => NN.useObjectSpaceNormalMap,
              set: (NN, nN) => {
                NN.useObjectSpaceNormalMap = nN
              }
            },
            metadata: nN
          }, aK, PK), (0, ZN.i)(NN, null, BO, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: NN => "useParallax" in NN,
              get: NN => NN.useParallax,
              set: (NN, nN) => {
                NN.useParallax = nN
              }
            },
            metadata: nN
          }, EK, mK), (0, ZN.i)(NN, null, jO, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: NN => "useParallaxOcclusion" in NN,
              get: NN => NN.useParallaxOcclusion,
              set: (NN, nN) => {
                NN.useParallaxOcclusion = nN
              }
            },
            metadata: nN
          }, WK, zK), (0, ZN.i)(NN, null, TO, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: NN => "parallaxScaleBias" in NN,
              get: NN => NN.parallaxScaleBias,
              set: (NN, nN) => {
                NN.parallaxScaleBias = nN
              }
            },
            metadata: nN
          }, qK, AK), (0, ZN.i)(NN, null, hO, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "disableLighting" in NN,
              get: NN => NN.disableLighting,
              set: (NN, nN) => {
                NN.disableLighting = nN
              }
            },
            metadata: nN
          }, NH, nH), (0, ZN.i)(NN, null, RO, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: NN => "forceIrradianceInFragment" in NN,
              get: NN => NN.forceIrradianceInFragment,
              set: (NN, nN) => {
                NN.forceIrradianceInFragment = nN
              }
            },
            metadata: nN
          }, eH, tH), (0, ZN.i)(NN, null, XO, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: NN => "maxSimultaneousLights" in NN,
              get: NN => NN.maxSimultaneousLights,
              set: (NN, nN) => {
                NN.maxSimultaneousLights = nN
              }
            },
            metadata: nN
          }, OH, VH), (0, ZN.i)(NN, null, YO, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: NN => "invertNormalMapX" in NN,
              get: NN => NN.invertNormalMapX,
              set: (NN, nN) => {
                NN.invertNormalMapX = nN
              }
            },
            metadata: nN
          }, uH, KH), (0, ZN.i)(NN, null, gO, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: NN => "invertNormalMapY" in NN,
              get: NN => NN.invertNormalMapY,
              set: (NN, nN) => {
                NN.invertNormalMapY = nN
              }
            },
            metadata: nN
          }, HH, FH), (0, ZN.i)(NN, null, JO, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "twoSidedLighting" in NN,
              get: NN => NN.twoSidedLighting,
              set: (NN, nN) => {
                NN.twoSidedLighting = nN
              }
            },
            metadata: nN
          }, fH, rH), (0, ZN.i)(NN, null, iO, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: NN => "useAlphaFresnel" in NN,
              get: NN => NN.useAlphaFresnel,
              set: (NN, nN) => {
                NN.useAlphaFresnel = nN
              }
            },
            metadata: nN
          }, dH, LH), (0, ZN.i)(NN, null, wO, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: NN => "useLinearAlphaFresnel" in NN,
              get: NN => NN.useLinearAlphaFresnel,
              set: (NN, nN) => {
                NN.useLinearAlphaFresnel = nN
              }
            },
            metadata: nN
          }, BH, jH), (0, ZN.i)(NN, null, ZO, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "environmentBRDFTexture" in NN,
              get: NN => NN.environmentBRDFTexture,
              set: (NN, nN) => {
                NN.environmentBRDFTexture = nN
              }
            },
            metadata: nN
          }, TH, hH), (0, ZN.i)(NN, null, bO, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: NN => "forceNormalForward" in NN,
              get: NN => NN.forceNormalForward,
              set: (NN, nN) => {
                NN.forceNormalForward = nN
              }
            },
            metadata: nN
          }, RH, XH), (0, ZN.i)(NN, null, GO, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: NN => "enableSpecularAntiAliasing" in NN,
              get: NN => NN.enableSpecularAntiAliasing,
              set: (NN, nN) => {
                NN.enableSpecularAntiAliasing = nN
              }
            },
            metadata: nN
          }, YH, gH), (0, ZN.i)(NN, null, sO, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: NN => "useHorizonOcclusion" in NN,
              get: NN => NN.useHorizonOcclusion,
              set: (NN, nN) => {
                NN.useHorizonOcclusion = nN
              }
            },
            metadata: nN
          }, JH, iH), (0, ZN.i)(NN, null, cO, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: NN => "useRadianceOcclusion" in NN,
              get: NN => NN.useRadianceOcclusion,
              set: (NN, nN) => {
                NN.useRadianceOcclusion = nN
              }
            },
            metadata: nN
          }, wH, ZH), (0, ZN.i)(NN, null, oO, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: NN => "unlit" in NN,
              get: NN => NN.unlit,
              set: (NN, nN) => {
                NN.unlit = nN
              }
            },
            metadata: nN
          }, bH, GH), (0, ZN.i)(NN, null, yO, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "applyDecalMapAfterDetailMap" in NN,
              get: NN => NN.applyDecalMapAfterDetailMap,
              set: (NN, nN) => {
                NN.applyDecalMapAfterDetailMap = nN
              }
            },
            metadata: nN
          }, sH, cH), (0, ZN.i)(NN, null, CO, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "debugMode" in NN,
              get: NN => NN.debugMode,
              set: (NN, nN) => {
                NN.debugMode = nN
              }
            },
            metadata: nN
          }, oH, yH), (0, ZN.i)(NN, null, MO, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "transparencyMode" in NN,
              get: NN => NN.transparencyMode
            },
            metadata: nN
          }, null, pO), nN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nN
          })
        })(), NN.SSS_QUALITY_LOW = 0, NN.SSS_QUALITY_MEDIUM = 1, NN.SSS_QUALITY_HIGH = 2, NN._noiseTextures = {}, NN.ForceGLSL = !1, NN._ShaderLoader = new dn.c((() => [Promise.all([eN.e(683), eN.e(747)]).then((() => eN(69004))), Promise.all([eN.e(688), eN.e(684), eN.e(746), eN.e(751)]).then((() => eN(69018)))]), (() => [Promise.all([eN.e(702), eN.e(704), eN.e(750)]).then((() => eN(69067))), Promise.all([eN.e(702), eN.e(705), eN.e(749), eN.e(752)]).then((() => eN(69082)))])), NN
      })(),
      ee = !1;
    ee || (ee = !0, (0, EN.f)(), (0, xn.e)("BABYLON.OpenPBRMaterial", ne));
    var te = eN(41280);
    class Oe {
      constructor(NN) {
        this.name = pn.c.NAME_PROCEDURALTEXTURE, this.VT = NN
      }
      register() {
        this.VT._beforeClearStage.registerStep(pn.c.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.VT.proceduralTexturesEnabled) {
          Zn.l.StartPerformanceCounter("Procedural textures", this.VT.proceduralTextures.length > 0);
          for (let NN = 0; NN < this.VT.proceduralTextures.length; NN++) {
            const nN = this.VT.proceduralTextures[NN];
            nN._shouldRender() && nN.render()
          }
          Zn.l.EndPerformanceCounter("Procedural textures", this.VT.proceduralTextures.length > 0)
        }
      }
    }
    var Ve = eN(45098);
    let ue = (() => {
      var NN;
      let nN, tN, ON, uN, KN, HN = cN.d,
        FN = [],
        fN = [],
        rN = [],
        dN = [],
        LN = [],
        BN = [],
        TN = [],
        hN = [],
        RN = [];
      return NN = class extends HN {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(NN, nN, eN, tN) {
          let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, tN, !VN), this.isEnabled = ((0, ZN.m)(this, FN), (0, ZN.m)(this, fN, !0)), this.autoClear = ((0, ZN.m)(this, rN), (0, ZN.m)(this, dN, !0)), this.onGenerated = (0, ZN.m)(this, LN), this.onGeneratedObservable = new te.c, this.onBeforeGenerationObservable = new te.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, ZN.m)(this, BN, void 0), this._drawWrapper = (0, ZN.m)(this, TN), this._textures = {}, this._size = (0, ZN.m)(this, hN, void 0), this._textureType = (0, ZN.m)(this, RN), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === ON || ON instanceof cN.d ? (this._options = {}, this._fallbackTexture = ON) : (this._options = ON, this._fallbackTexture = ON.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let HN = (tN = this.UW() || jN.e.LastCreatedScene)._getComponent(pn.c.NAME_PROCEDURALTEXTURE);
          HN || (HN = new Oe(tN), tN.YuN(HN)), this._options.skipSceneRegistration || tN.proceduralTextures.push(this), this._fullEngine = tN.zB(), this.name = NN, this.isRenderTarget = !0, this._size = nN, this._textureType = KN, this._generateMipMaps = VN, this._drawWrapper = new Ve.c(this._fullEngine), this.setFragment(eN);
          const XN = this._createRtWrapper(uN, nN, VN, KN);
          this._texture = XN.texture;
          const YN = [];
          YN.push(1, 1), YN.push(-1, 1), YN.push(-1, -1), YN.push(1, -1), this._vertexBuffers[SN.i.PositionKind] = new SN.i(this._fullEngine, YN, SN.i.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(NN, nN, eN, tN) {
          return NN ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(nN, {
            generateMipMaps: eN,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tN,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(nN, {
            generateMipMaps: eN,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tN,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(NN) {
          this._drawWrapper.effect = NN
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((NN => {
            this._contentData = this.readPixels(0, 0, NN), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const NN = this._fullEngine,
            nN = [];
          nN.push(0), nN.push(1), nN.push(2), nN.push(0), nN.push(2), nN.push(3), this._indexBuffer = NN.createIndexBuffer(nN)
        }
        _rebuild() {
          const NN = this._vertexBuffers[SN.i.PositionKind];
          NN && NN._rebuild(), this._createIndexBuffer(), this.refreshRate === bn.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = bn.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(NN) {
          if (this.isReady()) return void NN(this);
          const nN = this.getEffect();
          nN && nN.executeWhenCompiled((() => {
            NN(this)
          }))
        }
        isReady() {
          const NN = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const nN = this._getDefines();
          if (this._drawWrapper.effect && nN === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const tN = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== nN && (this._cachedDefines = nN, this._drawWrapper.effect = NN.createEffect(tN, [SN.i.PositionKind], this._uniforms, this._samplers, nN, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([eN.e(755).then((() => eN(69148))), this._options.extraInitializationsAsync()]) : await Promise.all([eN.e(756).then((() => eN(69152))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await eN.e(755).then((() => eN(69148))) : await eN.e(756).then((() => eN(69152)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(NN) {
          this._fragment = NN
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(NN) {
          this._refreshRate = NN, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(NN, nN) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const eN = this._texture.isCube;
          this._rtWrapper.dispose();
          const tN = this._createRtWrapper(eN, NN, nN, this._textureType);
          this._texture = tN.texture, this._size = NN, this._generateMipMaps = nN
        }
        _checkUniform(NN) {
          -1 === this._uniforms.indexOf(NN) && this._uniforms.push(NN)
        }
        setTexture(NN, nN) {
          return -1 === this._samplers.indexOf(NN) && this._samplers.push(NN), this._textures[NN] = nN, this
        }
        setFloat(NN, nN) {
          return this._checkUniform(NN), this._floats[NN] = nN, this
        }
        setInt(NN, nN) {
          return this._checkUniform(NN), this._ints[NN] = nN, this
        }
        setFloats(NN, nN) {
          return this._checkUniform(NN), this._floatsArrays[NN] = nN, this
        }
        setColor3(NN, nN) {
          return this._checkUniform(NN), this._colors3[NN] = nN, this
        }
        setColor4(NN, nN) {
          return this._checkUniform(NN), this._colors4[NN] = nN, this
        }
        setVector2(NN, nN) {
          return this._checkUniform(NN), this._vectors2[NN] = nN, this
        }
        setVector3(NN, nN) {
          return this._checkUniform(NN), this._vectors3[NN] = nN, this
        }
        setVector4(NN, nN) {
          return this._checkUniform(NN), this._vectors4[NN] = nN, this
        }
        setMatrix(NN, nN) {
          return this._checkUniform(NN), this._matrices[NN] = nN, this
        }
        render(NN) {
          const nN = this.UW();
          if (!nN) return;
          const eN = this._fullEngine;
          if (eN.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), eN.setState(!1), !this.nodeMaterialSource) {
            for (const NN in this._textures) this._drawWrapper.effect.setTexture(NN, this._textures[NN]);
            for (const NN in this._ints) this._drawWrapper.effect.setInt(NN, this._ints[NN]);
            for (const NN in this._floats) this._drawWrapper.effect.setFloat(NN, this._floats[NN]);
            for (const NN in this._floatsArrays) this._drawWrapper.effect.setArray(NN, this._floatsArrays[NN]);
            for (const NN in this._colors3) this._drawWrapper.effect.setColor3(NN, this._colors3[NN]);
            for (const NN in this._colors4) {
              const nN = this._colors4[NN];
              this._drawWrapper.effect.setFloat4(NN, nN.r, nN.g, nN.b, nN.a)
            }
            for (const NN in this._vectors2) this._drawWrapper.effect.setVector2(NN, this._vectors2[NN]);
            for (const NN in this._vectors3) this._drawWrapper.effect.setVector3(NN, this._vectors3[NN]);
            for (const NN in this._vectors4) this._drawWrapper.effect.setVector4(NN, this._vectors4[NN]);
            for (const NN in this._matrices) this._drawWrapper.effect.setMatrix(NN, this._matrices[NN])
          }
          if (!this._texture || !this._rtWrapper) return;
          eN._enableGPUDebugMarkers && eN._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const tN = eN.currentViewport;
          if (this.isCube)
            for (let ON = 0; ON < 6; ON++) eN.bindFramebuffer(this._rtWrapper, ON, void 0, void 0, !0), eN.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", ON), this.autoClear && eN.clear(nN.clearColor, !0, !1, !1), eN.drawElementsType(VN.c.TriangleFillMode, 0, 6), eN.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let NN = 1;
            this._rtWrapper.is3D ? NN = this._rtWrapper.depth : this._rtWrapper.is2DArray && (NN = this._rtWrapper.layers);
            for (let tN = 0; tN < NN; tN++) {
              if (eN.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, tN), eN.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== NN ? tN / (NN - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", tN);
                for (const NN in this._textures) this._drawWrapper.effect.setTexture(NN, this._textures[NN])
              }
              this.autoClear && eN.clear(nN.clearColor, !0, !1, !1), eN.drawElementsType(VN.c.TriangleFillMode, 0, 6), eN.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          tN && eN.setViewport(tN), this.isCube && eN.generateMipMapsForCubemap(this._texture, !0), eN._enableGPUDebugMarkers && eN._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const nN = this.getSize(),
            eN = new NN(this.name, nN.width, this._fragment, this.UW(), this._fallbackTexture, this._generateMipMaps);
          return eN.hasAlpha = this.hasAlpha, eN.level = this.level, eN.coordinatesMode = this.coordinatesMode, eN
        }
        dispose() {
          const NN = this.UW();
          if (!NN) return;
          const nN = NN.proceduralTextures.indexOf(this);
          nN >= 0 && NN.proceduralTextures.splice(nN, 1);
          const eN = this._vertexBuffers[SN.i.PositionKind];
          eN && (eN.dispose(), this._vertexBuffers[SN.i.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const eN = "function" === typeof Symbol && Symbol.metadata ? Object.create(HN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, bN.A)()], tN = [(0, bN.A)()], ON = [(0, bN.A)()], uN = [(0, bN.A)()], KN = [(0, bN.A)()], (0, ZN.i)(NN, null, KN, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: NN => "refreshRate" in NN,
            get: NN => NN.refreshRate
          },
          metadata: eN
        }, null, FN), (0, ZN.i)(null, null, nN, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: eN
        }, fN, rN), (0, ZN.i)(null, null, tN, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: NN => "autoClear" in NN,
            get: NN => NN.autoClear,
            set: (NN, nN) => {
              NN.autoClear = nN
            }
          },
          metadata: eN
        }, dN, LN), (0, ZN.i)(null, null, ON, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: NN => "_generateMipMaps" in NN,
            get: NN => NN._generateMipMaps,
            set: (NN, nN) => {
              NN._generateMipMaps = nN
            }
          },
          metadata: eN
        }, BN, TN), (0, ZN.i)(null, null, uN, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: NN => "_size" in NN,
            get: NN => NN._size,
            set: (NN, nN) => {
              NN._size = nN
            }
          },
          metadata: eN
        }, hN, RN), eN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eN
        })
      })(), NN
    })();

    function Ke(NN) {
      return "texture" in NN
    }

    function He(NN) {
      return "value" in NN
    }
    async function Fe(NN, nN, tN) {
      const ON = [nN.red, nN.green, nN.blue, nN.alpha],
        VN = [],
        uN = [];
      for (let eN = 0; eN < 4; eN++) {
        const NN = ON[eN];
        if (NN)
          if (Ke(NN)) {
            if (NN.sourceChannel < 0 || NN.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let nN = VN.indexOf(NN.texture); - 1 === nN && (nN = VN.length, VN.push(NN.texture)), uN[eN] = nN
          } else {
            if (!He(NN)) throw new Error("Invalid channel input configuration");
            if (NN.value < 0 || NN.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            uN[eN] = -1
          }
        else uN[eN] = -1
      }
      let KN = nN.outputSize;
      if (!KN && VN.length > 0) {
        let NN = 0;
        for (const nN of VN) {
          const eN = nN.getSize(),
            tN = Math.max(eN.width, eN.height);
          tN > NN && (NN = tN, KN = eN.width === eN.height ? NN : eN)
        }
      }
      KN = KN || 512;
      const HN = [],
        FN = new Set;
      for (let eN = 0; eN < 4; eN++) {
        const NN = ON[eN],
          nN = ["RED", "GREEN", "BLUE", "ALPHA"][eN];
        if (NN && Ke(NN)) {
          HN.push(`${nN}_FROM_TEXTURE`);
          const NN = uN[eN];
          FN.add(NN)
        }
      }
      FN.forEach((NN => {
        HN.push(`USE_TEXTURE${NN}`)
      }));
      const fN = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: tN.zB().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            tN.zB().isWebGPU ? await Promise.all([eN.e(753).then((() => eN(69134)))]) : await Promise.all([eN.e(754).then((() => eN(69142)))])
          },
          skipSceneRegistration: !0
        },
        rN = new ue(NN, KN, "textureMerger", tN, fN);
      rN.refreshRate = -1, rN.defines = HN.length > 0 ? "#define " + HN.join("\n#define ") + "\n" : "";
      for (let eN = 0; eN < VN.length; eN++) dN = VN[eN], (LN = rN).uOffset = dN.uOffset, LN.vOffset = dN.vOffset, LN.uScale = dN.uScale, LN.vScale = dN.vScale, LN.uAng = dN.uAng, LN.vAng = dN.vAng, LN.wAng = dN.wAng, LN.uRotationCenter = dN.uRotationCenter, LN.vRotationCenter = dN.vRotationCenter, rN.setTexture(`inputTexture${eN}`, VN[eN]);
      var dN, LN;
      for (let eN = 0; eN < 4; eN++) {
        const NN = ON[eN],
          nN = ["red", "green", "blue", "alpha"][eN];
        if (NN && Ke(NN)) {
          const tN = uN[eN];
          rN.setInt(`${nN}TextureIndex`, tN), rN.setInt(`${nN}SourceChannel`, NN.sourceChannel)
        } else {
          let tN;
          tN = NN && He(NN) ? NN.value : 3 === eN ? 1 : 0, rN.setFloat(`${nN}ConstantValue`, tN)
        }
      }
      return await new Promise(((NN, nN) => {
        rN.executeWhenReady((() => {
          try {
            rN.render(), NN(rN)
          } catch (eN) {
            nN(eN instanceof Error ? eN : new Error(String(eN)))
          }
        }))
      }))
    }

    function fe(NN, nN) {
      return {
        texture: NN,
        sourceChannel: nN
      }
    }

    function re(NN) {
      return {
        value: NN
      }
    }

    function de(NN, nN, eN, tN) {
      return {
        red: NN,
        green: nN,
        blue: eN,
        alpha: tN
      }
    }
    var Le = eN(44611),
      Be = eN(44706),
      je = eN(41269),
      Te = eN(44765),
      he = eN(44689);
    class Re {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Xe extends Le.e {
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
        return !!this._options?.enableMultiview || this.Zj > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Re;
        super(null), void 0 === NN.deterministicLockstep && (NN.deterministicLockstep = !1), void 0 !== NN.timeStep && (this._timeStep = NN.timeStep), void 0 === NN.lockstepMaxSteps && (NN.lockstepMaxSteps = 4), this._options = NN, je.e.SetMatrixPrecision(!!NN.useHighPrecisionMatrix), this._caps = {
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
        }, NN.enableMultiview && (this._caps.multiview = {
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
        }, NN.renderingCanvas && (this._renderingCanvas = NN.renderingCanvas), GN.c.Log(`Babylon.js v${Le.e.Version} - Null engine`);
        const nN = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (nN.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (nN.Blob = function() {})
      }
      createVertexBuffer(NN) {
        const nN = new Be.c;
        return nN.references = 1, nN
      }
      createIndexBuffer(NN) {
        const nN = new Be.c;
        return nN.references = 1, nN
      }
      clear(NN, nN, eN) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(NN, nN, eN) {
        this._cachedViewport = NN
      }
      createUniformBuffer(NN) {
        const nN = new Be.c;
        return nN.references = 1, nN.capacity = NN instanceof Array ? NN.length * Float32Array.BYTES_PER_ELEMENT : NN.byteLength, nN
      }
      createDynamicUniformBuffer(NN) {
        return this.createUniformBuffer(NN)
      }
      updateUniformBuffer(NN, nN, eN, tN) {}
      bindUniformBufferBase(NN, nN, eN) {}
      bindUniformBlock(NN, nN, eN) {}
      createShaderProgram(NN, nN, eN, tN, ON) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(NN, nN) {
        return []
      }
      getAttributes(NN, nN) {
        return []
      }
      bindSamplers(NN) {
        this._currentEffect = null
      }
      enableEffect(NN) {
        NN = null !== NN && (0, he.d)(NN) ? NN.effect : NN, this._currentEffect = NN, NN && (NN.onBind && NN.onBind(NN), NN._onBindObservable && NN._onBindObservable.notifyObservers(NN))
      }
      setStateCullFaceType(NN, nN) {}
      setState(NN) {}
      setIntArray(NN, nN) {
        return !0
      }
      setIntArray2(NN, nN) {
        return !0
      }
      setIntArray3(NN, nN) {
        return !0
      }
      setIntArray4(NN, nN) {
        return !0
      }
      setFloatArray(NN, nN) {
        return !0
      }
      setFloatArray2(NN, nN) {
        return !0
      }
      setFloatArray3(NN, nN) {
        return !0
      }
      setFloatArray4(NN, nN) {
        return !0
      }
      setArray(NN, nN) {
        return !0
      }
      setArray2(NN, nN) {
        return !0
      }
      setArray3(NN, nN) {
        return !0
      }
      setArray4(NN, nN) {
        return !0
      }
      setMatrices(NN, nN) {
        return !0
      }
      setMatrix3x3(NN, nN) {
        return !0
      }
      setMatrix2x2(NN, nN) {
        return !0
      }
      setFloat(NN, nN) {
        return !0
      }
      setFloat2(NN, nN, eN) {
        return !0
      }
      setFloat3(NN, nN, eN, tN) {
        return !0
      }
      setBool(NN, nN) {
        return !0
      }
      setFloat4(NN, nN, eN, tN, ON) {
        return !0
      }
      setAlphaMode(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[eN] !== NN && (this.alphaState.setAlphaBlend(0 !== NN, 0), nN || this.setDepthWrite(0 === NN), this._alphaMode[eN] = NN)
      }
      bindBuffers(NN, nN, eN) {}
      wipeCaches(NN) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, NN && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(NN, nN, eN, tN) {}
      drawElementsType(NN, nN, eN, tN) {}
      drawArraysType(NN, nN, eN, tN) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(NN) {}
      createTexture(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          uN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          KN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const HN = new Gn.c(this, 1),
          FN = String(NN);
        return HN.url = FN, HN.generateMipMaps = !nN, HN.samplingMode = ON, HN.invertY = eN, HN.baseWidth = this._options.textureSize, HN.baseHeight = this._options.textureSize, HN.width = this._options.textureSize, HN.height = this._options.textureSize, KN && (HN.format = KN), uN && (HN._buffer = uN), HN.isReady = !0, VN && setTimeout((() => {
          VN(HN)
        })), this._internalTexturesCache.push(HN), HN
      }
      _createHardwareRenderTargetWrapper(NN, nN, eN) {
        const tN = new Te.c(NN, nN, eN, this);
        return this._renderTargetWrapperCache.push(tN), tN
      }
      createRenderTargetTexture(NN, nN) {
        const eN = this._createHardwareRenderTargetWrapper(!1, !1, NN),
          tN = {};
        void 0 !== nN && "object" === typeof nN ? (tN.generateMipMaps = nN.generateMipMaps, tN.generateDepthBuffer = void 0 === nN.generateDepthBuffer || nN.generateDepthBuffer, tN.generateStencilBuffer = tN.generateDepthBuffer && nN.generateStencilBuffer, tN.type = void 0 === nN.type ? 0 : nN.type, tN.samplingMode = void 0 === nN.samplingMode ? 3 : nN.samplingMode) : (tN.generateMipMaps = nN, tN.generateDepthBuffer = !0, tN.generateStencilBuffer = !1, tN.type = 0, tN.samplingMode = 3);
        const ON = new Gn.c(this, 5);
        eN.setTexture(ON);
        const VN = NN.width || NN,
          uN = NN.height || NN;
        return eN._generateDepthBuffer = tN.generateDepthBuffer, eN._generateStencilBuffer = !!tN.generateStencilBuffer, ON.baseWidth = VN, ON.baseHeight = uN, ON.width = VN, ON.height = uN, ON.isReady = !0, ON.samples = 1, ON.generateMipMaps = !!tN.generateMipMaps, ON.samplingMode = tN.samplingMode, ON.type = tN.type, this._internalTexturesCache.push(ON), eN
      }
      createMultiviewRenderTargetTexture(NN, nN) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const eN = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: NN,
            height: nN
          }),
          tN = new Gn.c(this, 5, !0);
        return tN.baseWidth = NN, tN.baseHeight = nN, tN.width = NN, tN.height = nN, tN.isMultiview = !0, tN.isReady = !0, tN.format = 5, tN.samples = 1, eN.setTextures(tN), eN
      }
      bindMultiviewFramebuffer(NN) {
        this.bindFramebuffer(NN, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(NN, nN) {
        const eN = this._createHardwareRenderTargetWrapper(!1, !0, NN),
          tN = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...nN
          };
        tN.generateStencilBuffer = tN.generateDepthBuffer && tN.generateStencilBuffer, (1 !== tN.type || this._caps.textureFloatLinearFiltering) && (2 !== tN.type || this._caps.textureHalfFloatLinearFiltering) || (tN.samplingMode = 1), eN._generateDepthBuffer = tN.generateDepthBuffer, eN._generateStencilBuffer = !!tN.generateStencilBuffer;
        const ON = new Gn.c(this, 5);
        return ON.baseWidth = NN, ON.baseHeight = NN, ON.width = NN, ON.height = NN, ON.isReady = !0, ON.isCube = !0, ON.samples = 1, ON.generateMipMaps = !!tN.generateMipMaps, ON.samplingMode = tN.samplingMode, ON.type = tN.type, this._internalTexturesCache.push(ON), eN
      }
      updateTextureSamplingMode(NN, nN) {
        nN.samplingMode = NN
      }
      createRawTexture(NN, nN, eN, tN, ON, VN, uN) {
        let KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          FN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const fN = new Gn.c(this, 3);
        return fN.baseWidth = nN, fN.baseHeight = eN, fN.width = nN, fN.height = eN, fN.format = tN, fN.generateMipMaps = ON, fN.samplingMode = uN, fN.invertY = VN, fN._compression = KN, fN.type = HN, fN._useSRGBBuffer = FN, this._doNotHandleContextLost || (fN._bufferView = NN), fN
      }
      updateRawTexture(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        NN && (NN._bufferView = nN, NN.format = eN, NN.invertY = tN, NN._compression = ON, NN.type = VN, NN._useSRGBBuffer = uN)
      }
      bindFramebuffer(NN, nN, eN, tN, ON) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = NN, this._currentFramebuffer = null, this._cachedViewport && !ON && this.setViewport(this._cachedViewport, eN, tN)
      }
      unBindFramebuffer(NN) {
        let nN = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, nN && nN(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(NN) {
        const nN = new Be.c;
        return nN.references = 1, nN.capacity = 1, nN
      }
      updateDynamicTexture(NN, nN, eN) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(NN) {}
      updateDynamicIndexBuffer(NN, nN) {}
      updateDynamicVertexBuffer(NN, nN, eN, tN) {}
      _bindTextureDirectly(NN, nN) {
        return this._boundTexturesCache[this._activeChannel] !== nN && (this._boundTexturesCache[this._activeChannel] = nN, !0)
      }
      _bindTexture(NN, nN) {
        NN < 0 || this._bindTextureDirectly(0, nN)
      }
      _deleteBuffer(NN) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(NN) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(NN, nN, eN, tN, ON) {}
      _uploadDataToTextureDirectly(NN, nN) {}
      _uploadArrayBufferViewToTexture(NN, nN) {}
      _uploadImageToTexture(NN, nN) {}
    }
    eN(44801), eN(44848), eN(44799);
    async function Ye(NN) {
      const nN = NN.getInternalTexture();
      if (!nN || 1 !== nN.source) return null;
      if (nN.invertY) {
        const nN = NN.UW()?.zB();
        if (!(nN instanceof Xe)) return null
      }
      const eN = nN._buffer;
      let tN, VN = NN.mimeType;
      try {
        eN ? ArrayBuffer.isView(eN) ? tN = eN.buffer.slice(eN.byteOffset, eN.byteOffset + eN.byteLength) : eN instanceof ArrayBuffer ? tN = eN : eN instanceof Blob ? (tN = await eN.arrayBuffer(), VN = eN.type || VN) : "string" === typeof eN ? (tN = await ON.Tools.LoadFileAsync(eN), VN = (0, HN.d)(eN) || VN) : "undefined" !== typeof HTMLImageElement && eN instanceof HTMLImageElement && (tN = await ON.Tools.LoadFileAsync(eN.src), VN = (0, HN.d)(eN.src) || VN) : (tN = await ON.Tools.LoadFileAsync(nN.url), VN = (0, HN.d)(nN.url) || VN)
      } catch {
        return null
      }
      if (tN && !VN && nN.url) {
        const NN = nN.url.match(/^data:([^;,]+)/);
        VN = NN ? NN[1] : (0, HN.d)(nN.url)
      }
      return tN && VN ? {
        data: tN,
        mimeType: VN
      } : null
    }
    const ge = 1e-6,
      Je = new TN.Color3(.04, .04, .04),
      ie = 1024,
      we = TN.Color3.White(),
      Ze = TN.Color3.BlackReadOnly;

    function be(NN) {
      switch (NN) {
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

    function Ge(NN, nN, eN) {
      if (nN < Je.r) return 0;
      const tN = Je.r,
        ON = NN * eN / (1 - Je.r) + nN - 2 * Je.r,
        VN = ON * ON - 4 * tN * (Je.r - nN);
      return XN.Clamp((-ON + Math.sqrt(VN)) / (2 * tN), 0, 1)
    }

    function se(NN) {
      const nN = NN.diffuseColor.toLinearSpace(NN.UW().zB().useExactSrgbConversions).scale(.5),
        eN = NN.alpha,
        tN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new IN.p(0, 1),
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new IN.p(0, .1),
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new IN.p(0, .1),
            ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new IN.p(1300, .1);
          return function(NN, nN, eN, tN, ON) {
            return (1 - NN) * (1 - NN) * (1 - NN) * nN + 3 * (1 - NN) * (1 - NN) * NN * eN + 3 * (1 - NN) * NN * NN * tN + NN * NN * NN * ON
          }(Math.pow(NN / ON.x, .333333), nN.y, eN.y, tN.y, ON.y)
        }(XN.Clamp(NN.specularPower, 0, ie));
      return {
        baseColorFactor: [nN.r, nN.g, nN.b, eN],
        metallicFactor: 0,
        roughnessFactor: tN
      }
    }

    function ce(NN, nN) {
      nN.needAlphaBlending() ? NN.alphaMode = "BLEND" : nN.needAlphaTesting() && (NN.alphaMode = "MASK", NN.alphaCutoff = nN.alphaCutOff)
    }

    function oe(NN, nN, eN) {
      const tN = new Uint8Array(NN * nN * 4);
      for (let ON = 0; ON < tN.length; ON += 4) tN[ON] = tN[ON + 1] = tN[ON + 2] = tN[ON + 3] = 255;
      return JN.b.CreateRGBATexture(tN, NN, nN, eN)
    }

    function ye(NN) {
      if (NN instanceof Uint8Array) {
        const nN = NN.length,
          eN = new Float32Array(NN.length);
        for (let tN = 0; tN < nN; ++tN) eN[tN] = NN[tN] / 255;
        return eN
      }
      if (NN instanceof Float32Array) return NN;
      throw new Error("Unsupported pixel format!")
    }
    class Ce {
      constructor(NN) {
        this._exporter = NN, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(NN) {
        return NN ? this._textureMap.get(NN.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(NN, nN) {
        const eN = se(NN),
          tN = {
            name: NN.name
          };
        if (null == NN.backFaceCulling || NN.backFaceCulling || (NN.twoSidedLighting || ON.Tools.Warn(NN.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), tN.doubleSided = !0), nN) {
          const nN = [],
            ON = NN.diffuseTexture;
          ON && nN.push(this.exportTextureAsync(ON).then((NN => {
            NN && (eN.baseColorTexture = NN)
          })));
          const VN = NN.bumpTexture;
          VN && nN.push(this.exportTextureAsync(VN).then((NN => {
            NN && (tN.normalTexture = NN, 1 !== VN.level && (tN.normalTexture.scale = VN.level))
          })));
          const uN = NN.emissiveTexture;
          uN && (tN.emissiveFactor = [1, 1, 1], nN.push(this.exportTextureAsync(uN).then((NN => {
            NN && (tN.emissiveTexture = NN)
          }))));
          const KN = NN.ambientTexture;
          KN && nN.push(this.exportTextureAsync(KN).then((NN => {
            if (NN) {
              const nN = {
                index: NN.index
              };
              tN.occlusionTexture = nN
            }
          }))), nN.length > 0 && (this._exporter._materialNeedsUVsSet.add(NN), await Promise.all(nN))
        }(NN.alpha < 1 || NN.opacityTexture) && (NN.alphaMode === iN.b.ALPHA_COMBINE ? tN.alphaMode = "BLEND" : ON.Tools.Warn(NN.name + ": glTF 2.0 does not support alpha mode: " + NN.alphaMode.toString())), NN.emissiveColor && !NN.emissiveColor.equalsWithEpsilon(Ze, ge) && (tN.emissiveFactor = NN.emissiveColor.muN()), tN.pbrMetallicRoughness = eN, ce(tN, NN), await this._finishMaterialAsync(tN, NN);
        const VN = this._exporter._materials;
        return VN.push(tN), VN.length - 1
      }
      async _finishMaterialAsync(NN, nN) {
        const eN = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", NN, nN),
          tN = [];
        for (const ON of eN) tN.push(this.exportTextureAsync(ON));
        await Promise.all(tN), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", NN, nN)
      }
      _resizeTexturesToSameDimensions(NN, nN, eN) {
        const tN = NN ? NN.getSize() : {
            width: 0,
            height: 0
          },
          ON = nN ? nN.getSize() : {
            width: 0,
            height: 0
          };
        let VN, uN;
        return tN.width < ON.width ? (VN = NN && NN instanceof gN.c ? YN.g.CreateResizedCopy(NN, ON.width, ON.height, !0) : oe(ON.width, ON.height, eN), uN = nN) : tN.width > ON.width ? (uN = nN && nN instanceof gN.c ? YN.g.CreateResizedCopy(nN, tN.width, tN.height, !0) : oe(tN.width, tN.height, eN), VN = NN) : (VN = NN, uN = nN), {
          texture1: VN,
          texture2: uN
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(NN, nN, eN) {
        const tN = new Array;
        if (!NN && !nN) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const ON = NN ? NN.UW() : nN ? nN.UW() : null;
        if (ON) {
          const VN = this._resizeTexturesToSameDimensions(NN, nN, ON),
            uN = VN.texture1?.getSize();
          let KN, HN;
          const FN = uN.width,
            fN = uN.height,
            rN = await VN.texture1.readPixels(),
            dN = await VN.texture2.readPixels();
          if (!rN) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (KN = ye(rN), !dN) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          HN = ye(dN);
          const LN = HN.byteLength,
            BN = new Uint8Array(LN),
            jN = new Uint8Array(LN),
            hN = 4,
            RN = new TN.Color3(0, 0, 0);
          let XN = 0,
            YN = 0;
          for (let NN = 0; NN < fN; ++NN)
            for (let nN = 0; nN < FN; ++nN) {
              const tN = (FN * NN + nN) * hN,
                uN = {
                  diffuseColor: new TN.Color3(KN[tN], KN[tN + 1], KN[tN + 2]).toLinearSpace(ON.zB().useExactSrgbConversions).multiply(eN.diffuseColor),
                  specularColor: new TN.Color3(HN[tN], HN[tN + 1], HN[tN + 2]).toLinearSpace(ON.zB().useExactSrgbConversions).multiply(eN.specularColor),
                  glossiness: HN[tN + 3] * eN.glossiness
                },
                fN = this._convertSpecularGlossinessToMetallicRoughness(uN);
              RN.r = Math.max(RN.r, fN.baseColor.r), RN.g = Math.max(RN.g, fN.baseColor.g), RN.b = Math.max(RN.b, fN.baseColor.b), XN = Math.max(XN, fN.metallic), YN = Math.max(YN, fN.roughness), jN[tN] = 255 * fN.baseColor.r, jN[tN + 1] = 255 * fN.baseColor.g, jN[tN + 2] = 255 * fN.baseColor.b, jN[tN + 3] = VN.texture1.hasAlpha ? 255 * KN[tN + 3] : 255, BN[tN] = 0, BN[tN + 1] = 255 * fN.roughness, BN[tN + 2] = 255 * fN.metallic, BN[tN + 3] = 255
            }
          const gN = {
            baseColor: RN,
            metallic: XN,
            roughness: YN
          };
          let JN = !1,
            iN = !1;
          for (let NN = 0; NN < fN; ++NN)
            for (let nN = 0; nN < FN; ++nN) {
              const eN = (FN * NN + nN) * hN;
              jN[eN] /= gN.baseColor.r > ge ? gN.baseColor.r : 1, jN[eN + 1] /= gN.baseColor.g > ge ? gN.baseColor.g : 1, jN[eN + 2] /= gN.baseColor.b > ge ? gN.baseColor.b : 1;
              const tN = TN.Color3.FromInts(jN[eN], jN[eN + 1], jN[eN + 2]).toGammaSpace(ON.zB().useExactSrgbConversions);
              jN[eN] = 255 * tN.r, jN[eN + 1] = 255 * tN.g, jN[eN + 2] = 255 * tN.b, tN.equalsWithEpsilon(we, ge) || (iN = !0), BN[eN + 1] /= gN.roughness > ge ? gN.roughness : 1, BN[eN + 2] /= gN.metallic > ge ? gN.metallic : 1;
              TN.Color3.FromInts(255, BN[eN + 1], BN[eN + 2]).equalsWithEpsilon(we, ge) || (JN = !0)
            }
          return JN && tN.push((0, wN.EncodeImageAsync)(BN, FN, fN).then((NN => {
            gN.metallicRoughnessTextureData = NN
          }))), iN && tN.push((0, wN.EncodeImageAsync)(jN, FN, fN).then((NN => {
            gN.baseColorTextureData = NN
          }))), await Promise.all(tN).then((() => gN))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(NN) {
        const nN = this._getPerceivedBrightness(NN.diffuseColor),
          eN = this._getPerceivedBrightness(NN.specularColor),
          tN = 1 - this._getMaxComponent(NN.specularColor),
          ON = Ge(nN, eN, tN),
          VN = NN.diffuseColor.scale(tN / (1 - Je.r) / Math.max(1 - ON, ge)),
          uN = NN.specularColor.subtract(Je.scale(1 - ON)).scale(1 / Math.max(ON, ge));
        let KN = TN.Color3.Lerp(VN, uN, ON * ON);
        KN = KN.clampToRef(0, 1, KN);
        return {
          baseColor: KN,
          metallic: ON,
          roughness: 1 - NN.glossiness
        }
      }
      _getPerceivedBrightness(NN) {
        return Math.sqrt(.299 * NN.r * NN.r + .587 * NN.g * NN.g + .114 * NN.b * NN.b)
      }
      _getMaxComponent(NN) {
        return Math.max(NN.r, Math.max(NN.g, NN.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = [],
          fN = {
            baseColor: NN,
            metallic: nN,
            roughness: eN
          };
        if (HN)
          if (uN instanceof ne) {
            if (uN.geometryOpacityTexture) {
              const NN = tN && tN.getInternalTexture() ? tN.getInternalTexture().uniqueId : 0,
                nN = uN.geometryOpacityTexture && uN.geometryOpacityTexture.getInternalTexture() ? uN.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                eN = Number(`${NN}${nN}`),
                ON = this._textureMap.get(eN);
              ON ? KN.baseColorTexture = ON : FN.push(Fe("baseColorOpacityTexture", de(tN ? fe(tN, 0) : re(1), tN ? fe(tN, 1) : re(1), tN ? fe(tN, 2) : re(1), fe(uN.geometryOpacityTexture, 0)), uN.UW()).then((async NN => {
                const nN = await this.exportTextureAsync(NN, eN);
                nN && (KN.baseColorTexture = nN)
              })))
            } else tN && FN.push(this.exportTextureAsync(tN).then((NN => {
              NN && (KN.baseColorTexture = NN)
            })));
            if (uN._useMetallicFromMetallicTextureBlue && ON) FN.push(this.exportTextureAsync(ON).then((NN => {
              NN && (KN.metallicRoughnessTexture = NN)
            })));
            else if (VN || ON) {
              const NN = ON && ON.getInternalTexture() ? ON.getInternalTexture().uniqueId : 0,
                nN = VN && VN.getInternalTexture() ? VN.getInternalTexture().uniqueId : 0,
                eN = Number(`${NN}${nN}`),
                tN = this._textureMap.get(eN);
              tN ? KN.metallicRoughnessTexture = tN : FN.push(Fe("MetalRoughTexture", de(uN.ambientOcclusionTexture ? fe(uN.ambientOcclusionTexture, 0) : re(1), VN ? fe(VN, 0) : re(1), ON ? fe(ON, 0) : re(1)), uN.UW()).then((async NN => {
                const nN = await this.exportTextureAsync(NN, eN);
                nN && (KN.metallicRoughnessTexture = nN)
              })))
            }
          } else tN && FN.push(this.exportTextureAsync(tN).then((NN => {
            NN && (KN.baseColorTexture = NN)
          }))), ON && FN.push(this.exportTextureAsync(ON).then((NN => {
            NN && (KN.metallicRoughnessTexture = NN)
          })));
        return FN.length > 0 && (this._exporter._materialNeedsUVsSet.add(uN), await Promise.all(FN)), fN
      }
      _getTextureSampler(NN) {
        const nN = {};
        if (!NN || !(NN instanceof gN.c)) return nN;
        const eN = this._getGLTFTextureWrapMode(NN.wrapU);
        10497 !== eN && (nN.wrapS = eN);
        const tN = this._getGLTFTextureWrapMode(NN.wrapV);
        switch (10497 !== tN && (nN.wrapT = tN), NN.samplingMode) {
          case gN.c.LINEAR_LINEAR:
            nN.magFilter = 9729, nN.minFilter = 9729;
            break;
          case gN.c.LINEAR_NEAREST:
            nN.magFilter = 9729, nN.minFilter = 9728;
            break;
          case gN.c.NEAREST_LINEAR:
            nN.magFilter = 9728, nN.minFilter = 9729;
            break;
          case gN.c.NEAREST_LINEAR_MIPLINEAR:
            nN.magFilter = 9728, nN.minFilter = 9987;
            break;
          case gN.c.NEAREST_NEAREST:
            nN.magFilter = 9728, nN.minFilter = 9728;
            break;
          case gN.c.NEAREST_LINEAR_MIPNEAREST:
            nN.magFilter = 9728, nN.minFilter = 9985;
            break;
          case gN.c.LINEAR_NEAREST_MIPNEAREST:
            nN.magFilter = 9729, nN.minFilter = 9984;
            break;
          case gN.c.LINEAR_NEAREST_MIPLINEAR:
            nN.magFilter = 9729, nN.minFilter = 9986;
            break;
          case gN.c.NEAREST_NEAREST_MIPLINEAR:
            nN.magFilter = 9728, nN.minFilter = 9986;
            break;
          case gN.c.LINEAR_LINEAR_MIPLINEAR:
            nN.magFilter = 9729, nN.minFilter = 9987;
            break;
          case gN.c.LINEAR_LINEAR_MIPNEAREST:
            nN.magFilter = 9729, nN.minFilter = 9985;
            break;
          case gN.c.NEAREST_NEAREST_MIPNEAREST:
            nN.magFilter = 9728, nN.minFilter = 9984
        }
        return nN
      }
      _getGLTFTextureWrapMode(NN) {
        switch (NN) {
          case gN.c.WRAP_ADDRESSMODE:
            return 10497;
          case gN.c.CLAMP_ADDRESSMODE:
            return 33071;
          case gN.c.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return ON.Tools.Error(`Unsupported Texture Wrap Mode ${NN}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(NN, nN, eN) {
        const tN = {
            diffuseColor: NN._albedoColor,
            specularColor: NN._reflectivityColor,
            glossiness: NN._microSurface
          },
          ON = NN._albedoTexture,
          VN = NN._reflectivityTexture,
          uN = NN._useMicroSurfaceFromReflectivityMapAlpha;
        if (VN && !uN) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((ON || VN) && eN) {
          this._exporter._materialNeedsUVsSet.add(NN);
          const eN = this._exportTextureSampler(ON || VN),
            uN = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ON, VN, tN),
            KN = this._exporter._textures;
          if (uN.baseColorTextureData) {
            const NN = await this._exportImageAsync(`baseColor${KN.length}`, uN.baseColorTextureData);
            nN.baseColorTexture = this._exportTextureInfo(NN, eN, ON?.coordinatesIndex)
          }
          if (uN.metallicRoughnessTextureData) {
            const NN = await this._exportImageAsync(`metallicRoughness${KN.length}`, uN.metallicRoughnessTextureData);
            nN.metallicRoughnessTexture = this._exportTextureInfo(NN, eN, VN?.coordinatesIndex)
          }
          return uN
        }
        return this._convertSpecularGlossinessToMetallicRoughness(tN)
      }
      async exportPBRMaterialAsync(NN, nN) {
        const eN = {},
          tN = {
            name: NN.name
          },
          ON = NN.isMetallicWorkflow();
        if (ON) {
          const nN = NN._albedoColor,
            tN = NN.alpha;
          nN && (eN.baseColorFactor = [nN.r, nN.g, nN.b, tN])
        }
        const VN = ON ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(NN._albedoColor, NN._metallic, NN._roughness, NN._albedoTexture, NN._metallicTexture, NN._metallicTexture, NN, eN, nN) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(NN, eN, nN);
        await this._setMetallicRoughnessPbrMaterialAsync(VN, NN, tN, eN, nN), await this._finishMaterialAsync(tN, NN);
        const uN = this._exporter._materials;
        return uN.push(tN), uN.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(NN, nN, eN, tN, VN) {
        if (ce(eN, nN), NN.baseColor.equalsWithEpsilon(we, ge) && XN.WithinEpsilon(nN.alpha, 1, ge) || (tN.baseColorFactor = [NN.baseColor.r, NN.baseColor.g, NN.baseColor.b, nN.alpha]), null != NN.metallic && 1 !== NN.metallic && (tN.metallicFactor = NN.metallic), null != NN.roughness && 1 !== NN.roughness && (tN.roughnessFactor = NN.roughness), null == nN.backFaceCulling || nN.backFaceCulling || (nN._twoSidedLighting || ON.Tools.Warn(nN.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), eN.doubleSided = !0), VN) {
          const NN = [],
            ON = nN instanceof Jn ? nN._bumpTexture : nN.geometryNormalTexture;
          ON && NN.push(this.exportTextureAsync(ON).then((NN => {
            NN && (eN.normalTexture = NN, 1 !== ON.level && (eN.normalTexture.scale = ON.level))
          })));
          const VN = nN instanceof Jn ? nN._ambientTexture : nN.ambientOcclusionTexture;
          VN && NN.push(new Promise((async NN => {
            if (nN instanceof ne && tN.metallicRoughnessTexture) {
              const nN = this._exportTextureSampler(VN),
                eN = this._exporter._textures[tN.metallicRoughnessTexture.index].source,
                ON = this._exportTextureInfo(eN, nN, VN.coordinatesIndex);
              return this._textureMap.set(VN.uniqueId, ON), this._exporter._extensionsPostExportTextures("exporter", ON, VN), NN(ON)
            }
            return NN(await this.exportTextureAsync(VN))
          })).then((async NN => {
            if (NN) {
              const tN = {
                index: NN.index,
                texCoord: NN.texCoord,
                extensions: NN.extensions
              };
              eN.occlusionTexture = tN, tN.strength = nN instanceof Jn ? nN._ambientTextureStrength : nN.ambientOcclusionTexture.level
            }
          })));
          const uN = nN instanceof Jn ? nN._emissiveTexture : nN.emissionColorTexture;
          uN && NN.push(this.exportTextureAsync(uN).then((NN => {
            NN && (eN.emissiveTexture = NN)
          }))), NN.length > 0 && (this._exporter._materialNeedsUVsSet.add(nN), await Promise.all(NN))
        }
        const uN = nN instanceof Jn ? nN._emissiveColor : nN.emissionColor;
        uN.equalsWithEpsilon(Ze, ge) || (eN.emissiveFactor = uN.muN()), eN.pbrMetallicRoughness = tN
      }
      async exportOpenPBRMaterialAsync(NN, nN) {
        const eN = {},
          tN = {
            name: NN.name
          },
          ON = NN.baseColor,
          VN = NN.geometryOpacity;
        ON && (eN.baseColorFactor = [ON.r, ON.g, ON.b, VN]);
        const uN = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(NN.baseColor, NN.baseMetalness, NN.specularRoughness, NN.baseColorTexture, NN.baseMetalnessTexture, NN.specularRoughnessTexture, NN, eN, nN);
        await this._setMetallicRoughnessPbrMaterialAsync(uN, NN, tN, eN, nN), await this._finishMaterialAsync(tN, NN);
        const KN = this._exporter._materials;
        return KN.push(tN), KN.length - 1
      }
      async exportTextureAsync(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = this._textureMap.get(nN ?? NN.uniqueId);
        if (eN) return eN;
        const tN = this._exportTextureSampler(NN),
          ON = await this._exportTextureImageAsync(NN);
        return eN = this._exportTextureInfo(ON, tN, NN.coordinatesIndex), this._textureMap.set(nN ?? NN.uniqueId, eN), this._exporter._extensionsPostExportTextures("exporter", eN, NN), eN
      }
      async _exportTextureImageAsync(NN) {
        const nN = NN.mimeType ?? "none",
          eN = this._internalTextureToImage,
          tN = NN.getInternalTexture().uniqueId;
        eN[tN] = eN[tN] || {};
        let VN = eN[tN][nN];
        return void 0 === VN && (VN = (async () => {
          const eN = await Ye(NN);
          if (eN && be(eN.mimeType) && ("none" === nN || eN.mimeType === nN)) return await this._exportImageAsync(NN.name, new Blob([eN.data], {
            type: eN.mimeType
          }));
          let tN = "image/png";
          "none" !== nN && (be(nN) ? tN = nN : (tN = "image/png", ON.Tools.Warn(`Unsupported media type: ${nN}. Exporting texture as PNG.`)));
          const VN = NN.getSize(),
            uN = await (0, YN.d)(NN),
            KN = await (0, wN.EncodeImageAsync)(uN, VN.width, VN.height, tN);
          return await this._exportImageAsync(NN.name, KN)
        })(), eN[tN][nN] = VN), await VN
      }
      async _exportImageAsync(NN, nN) {
        const eN = this._exporter._images;
        let tN;
        if (this._exporter._shouldUseGlb) {
          tN = {
            name: NN,
            mimeType: nN.type,
            bufferView: void 0
          };
          const eN = await nN.arrayBuffer(),
            ON = this._exporter._bufferManager.createBufferView(new Uint8Array(eN));
          this._exporter._bufferManager.setBufferView(tN, ON)
        } else {
          const VN = NN.replace(/\.\/|\/|\.\\|\\/g, "_"),
            uN = function(NN) {
              switch (NN) {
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
            }(nN.type);
          let KN = VN + uN;
          eN.some((NN => NN.uri === KN)) && (KN = `${VN}_${ON.Tools.RandomId()}${uN}`), tN = {
            name: NN,
            uri: KN
          }, this._exporter._imageData[KN] = nN
        }
        return eN.push(tN), eN.length - 1
      }
      _exportTextureInfo(NN, nN, eN) {
        const tN = this._exporter._textures;
        let ON = tN.findIndex((eN => eN.sampler == nN && eN.source === NN)); - 1 === ON && (ON = tN.length, tN.push({
          source: NN,
          sampler: nN
        }));
        const VN = {
          index: ON
        };
        return eN && (VN.texCoord = eN), VN
      }
      _exportTextureSampler(NN) {
        const nN = this._getTextureSampler(NN),
          eN = this._exporter._samplers,
          tN = eN.findIndex((NN => NN.minFilter === nN.minFilter && NN.magFilter === nN.magFilter && NN.wrapS === nN.wrapS && NN.wrapT === nN.wrapT));
        return -1 !== tN ? tN : (eN.push(nN), eN.length - 1)
      }
    }
    var Me = eN(44833),
      De = eN(44979);
    (0, De.e)();
    var pe = eN(41263);
    const ve = tN.Matrix.Compose(new tN.AB(-1, 1, 1), tN.Quaternion.Identity(), tN.AB.Zero());

    function Ie(NN, nN) {
      if (!(NN instanceof rN.c)) return !1;
      if (nN) {
        if (!NN.getWorldMatrix().equalsWithEpsilon(tN.Matrix.IdentityReadOnly, pe.e)) return !1
      } else {
        if (!NN.getWorldMatrix().multiplyToRef(ve, tN.TmpVectors.Matrix[0]).equalsWithEpsilon(tN.Matrix.IdentityReadOnly, pe.e)) return !1
      }
      return !(NN instanceof dN.d && NN.geometry)
    }
    const Se = tN.AB.ZeroReadOnly,
      ke = tN.Quaternion.Identity(),
      Ue = tN.AB.OneReadOnly,
      Qe = new tN.AB(-1, 1, 1);

    function le(NN, nN) {
      const {
        byteOffset: eN,
        byteStride: tN,
        type: ON,
        normalized: VN
      } = NN, uN = NN.getSize(), KN = nN.reduce(((NN, nN) => nN.getTotalVertices() > NN ? nN.getTotalVertices() : NN), -Number.MAX_VALUE);
      return {
        byteOffset: eN,
        byteStride: tN,
        componentCount: uN,
        type: ON,
        count: KN * uN,
        normalized: VN,
        totalVertices: KN,
        kind: NN.getKind()
      }
    }

    function xe(NN) {
      switch (NN) {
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

    function ae(NN) {
      switch (NN) {
        case fN.d.PositionKind:
        case fN.d.NormalKind:
        case fN.d.TangentKind:
        case fN.d.ColorKind:
        case fN.d.MatricesIndicesKind:
        case fN.d.MatricesIndicesExtraKind:
        case fN.d.MatricesWeightsKind:
        case fN.d.MatricesWeightsExtraKind:
        case fN.d.UVKind:
        case fN.d.UV2Kind:
        case fN.d.UV3Kind:
        case fN.d.UV4Kind:
        case fN.d.UV5Kind:
        case fN.d.UV6Kind:
          return !0
      }
      return !1
    }

    function Pe(NN) {
      const nN = Math.sqrt(NN.x * NN.x + NN.y * NN.y + NN.z * NN.z);
      nN > 0 && (NN.x /= nN, NN.y /= nN, NN.z /= nN)
    }

    function Ee(NN) {
      return NN.x *= -1, NN
    }

    function me(NN) {
      if (NN.x * NN.x + NN.y * NN.y > .5) {
        const nN = Math.abs(NN.x),
          eN = Math.abs(NN.y);
        if (nN > eN) {
          const eN = Math.sign(NN.x);
          NN.x = nN, NN.y *= -eN, NN.z *= -eN, NN.w *= eN
        } else {
          const nN = Math.sign(NN.y);
          NN.x *= -nN, NN.y = eN, NN.z *= nN, NN.w *= -nN
        }
      } else {
        const nN = Math.abs(NN.z),
          eN = Math.abs(NN.w);
        if (nN > eN) {
          const eN = Math.sign(NN.z);
          NN.x *= -eN, NN.y *= eN, NN.z = nN, NN.w *= -eN
        } else {
          const nN = Math.sign(NN.w);
          NN.x *= nN, NN.y *= -nN, NN.z *= -nN, NN.w = eN
        }
      }
      return NN
    }

    function We(NN) {
      NN.RtN(-NN.z, NN.w, NN.x, -NN.y)
    }

    function ze(NN, nN) {
      const eN = tN.AB.FromArrayToRef(nN.translation || [0, 0, 0], 0, tN.TmpVectors.AB[0]),
        ON = tN.Quaternion.FromArrayToRef(nN.rotation || [0, 0, 0, 1], 0, tN.TmpVectors.Quaternion[0]),
        VN = tN.Matrix.ComposeToRef(Ue, ON, eN, tN.TmpVectors.Matrix[0]),
        uN = tN.AB.FromArrayToRef(NN.translation || [0, 0, 0], 0, tN.TmpVectors.AB[2]),
        KN = tN.Quaternion.FromArrayToRef(NN.rotation || [0, 0, 0, 1], 0, tN.TmpVectors.Quaternion[1]),
        HN = tN.Matrix.ComposeToRef(Ue, KN, uN, tN.TmpVectors.Matrix[1]);
      VN.multiplyToRef(HN, HN), HN.decompose(void 0, ON, eN), eN.equalsWithEpsilon(Se, pe.e) ? delete nN.translation : nN.translation = eN.muN(), ON.equalsWithEpsilon(ke, pe.e) ? delete nN.rotation : nN.rotation = ON.muN(), nN.scale && delete nN.scale
    }

    function qe(NN, nN) {
      if (!(nN instanceof rN.c)) return !1;
      if (!(1 === nN.getChildren().length && 0 === NN.getChildren().length && NN.parent === nN)) return !1;
      const eN = NN.UW(),
        tN = NN instanceof De.f && !eN.useRightHandedSystem ? Qe : Ue;
      return !!nN.pr.equalsWithEpsilon(tN, pe.e) || (GN.c.Warn(`Cannot collapse node ${NN.name} into parent node ${nN.name} with modified scaling.`), !1)
    }

    function Ae(NN) {
      if (NN instanceof Array) {
        const nN = new Float32Array(NN);
        return new Uint8Array(nN.buffer, nN.byteOffset, nN.byteLength)
      }
      return ArrayBuffer.isView(NN) ? new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength) : new Uint8Array(NN)
    }

    function Nt(NN, nN) {
      for (const [eN, tN] of Object.entries(NN)) {
        const ON = nN[eN];
        (Array.isArray(tN) && Array.isArray(ON) && nt(tN, ON) || tN === ON) && delete NN[eN]
      }
      return NN
    }

    function nt(NN, nN) {
      return NN.length === nN.length && NN.every(((NN, eN) => NN === nN[eN]))
    }
    const et = new Map([
      [Int8Array, (NN, nN, eN) => NN.setInt8(nN, eN)],
      [Uint8Array, (NN, nN, eN) => NN.setUint8(nN, eN)],
      [Uint8ClampedArray, (NN, nN, eN) => NN.setUint8(nN, eN)],
      [Int16Array, (NN, nN, eN) => NN.setInt16(nN, eN, !0)],
      [Uint16Array, (NN, nN, eN) => NN.setUint16(nN, eN, !0)],
      [Int32Array, (NN, nN, eN) => NN.setInt32(nN, eN, !0)],
      [Uint32Array, (NN, nN, eN) => NN.setUint32(nN, eN, !0)],
      [Float32Array, (NN, nN, eN) => NN.setFloat32(nN, eN, !0)],
      [Float64Array, (NN, nN, eN) => NN.setFloat64(nN, eN, !0)]
    ]);
    class tt {
      writeTypedArray(NN) {
        this._checkGrowBuffer(NN.byteLength);
        const nN = et.get(NN.constructor);
        for (let eN = 0; eN < NN.length; eN++) nN(this._dataView, this._byteOffset, NN[eN]), this._byteOffset += NN.BYTES_PER_ELEMENT
      }
      constructor(NN) {
        this._data = new Uint8Array(NN), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(NN) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, NN), this._byteOffset++
      }
      writeInt8(NN) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, NN), this._byteOffset++
      }
      writeInt16(NN) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, NN, !0), this._byteOffset += 2
      }
      writeUInt16(NN) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, NN, !0), this._byteOffset += 2
      }
      writeInt32(NN) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, NN, !0), this._byteOffset += 4
      }
      writeUInt32(NN) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, NN, !0), this._byteOffset += 4
      }
      writeFloat32(NN) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, NN, !0), this._byteOffset += 4
      }
      writeFloat64(NN) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, NN, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(NN) {
        const nN = this.byteOffset + NN;
        if (nN > this._data.byteLength) {
          const NN = new Uint8Array(2 * nN);
          NN.set(this._data), this._data = NN, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Ot(NN) {
      return NN % 4 === 0 ? 4 : NN % 2 === 0 ? 2 : 1
    }
    class Vt {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(NN) {
        let nN = 0;
        this._bufferViewToData.forEach((NN => {
          nN += NN.byteLength
        }));
        const eN = new tt(nN),
          tN = Array.from(this._bufferViewToData.keys()).sort(((NN, nN) => Ot(nN.byteLength) - Ot(NN.byteLength)));
        for (const ON of tN) {
          ON.byteOffset = eN.byteOffset, NN.push(ON);
          const nN = NN.length - 1,
            tN = this.getPropertiesWithBufferView(ON);
          for (const NN of tN) NN.bufferView = nN;
          eN.writeTypedArray(this._bufferViewToData.get(ON)), this._bufferViewToData.delete(ON)
        }
        return eN.getOutputData()
      }
      createBufferView(NN, nN) {
        const eN = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: NN.byteLength,
          byteStride: nN
        };
        return this._bufferViewToData.set(eN, NN), eN
      }
      createAccessor(NN, nN, eN, tN, ON, VN, uN) {
        this._verifyBufferView(NN);
        const KN = {
          bufferView: void 0,
          componentType: eN,
          count: tN,
          type: nN,
          min: VN?.min,
          max: VN?.max,
          normalized: uN,
          byteOffset: ON
        };
        return this.setBufferView(KN, NN), this._accessorToBufferView.set(KN, NN), KN
      }
      setBufferView(NN, nN) {
        this._verifyBufferView(nN);
        this.getPropertiesWithBufferView(nN).push(NN)
      }
      removeBufferView(NN) {
        const nN = this.getPropertiesWithBufferView(NN);
        for (const eN of nN) void 0 !== eN.bufferView && delete eN.bufferView;
        this._bufferViewToData.delete(NN), this._bufferViewToProperties.delete(NN), this._accessorToBufferView.forEach(((nN, eN) => {
          nN === NN && (void 0 !== eN.byteOffset && delete eN.byteOffset, this._accessorToBufferView.delete(eN))
        }))
      }
      getBufferView(NN) {
        const nN = this._accessorToBufferView.get(NN);
        return this._verifyBufferView(nN), nN
      }
      getPropertiesWithBufferView(NN) {
        return this._verifyBufferView(NN), this._bufferViewToProperties.set(NN, this._bufferViewToProperties.get(NN) ?? []), this._bufferViewToProperties.get(NN)
      }
      getData(NN) {
        return this._verifyBufferView(NN), this._bufferViewToData.get(NN)
      }
      _verifyBufferView(NN) {
        if (void 0 === NN || !this._bufferViewToData.has(NN)) throw new Error(`BufferView ${NN} not found in BufferManager.`)
      }
    }
    var ut = eN(44986);
    (0, ut.e)();
    var Kt = eN(45210);
    (0, Kt.c)();
    var Ht = eN(45038),
      Ft = eN(45819);
    (0, Ft.g)();
    let ft = (() => {
      var NN;
      let nN, eN, tN = [],
        ON = [],
        VN = [],
        uN = [];
      return NN = class {
        get influence() {
          return this._influence
        }
        set influence(NN) {
          if (this._influence === NN) return;
          const nN = this._influence;
          this._influence = NN, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === nN || 0 === NN)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(NN) {
          this._animationPropertiesOverride = NN
        }
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = NN, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new te.c, this._onDataLayoutChanged = new te.c, this.id = (0, ZN.m)(this, tN, void 0), this.morphTargetManager = ((0, ZN.m)(this, ON), (0, ZN.m)(this, VN, null)), this._animationPropertiesOverride = ((0, ZN.m)(this, uN), null), this.id = NN, this.morphTargetManager = KN, this._scene = eN || jN.e.LastCreatedScene, this.influence = nN, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        hfN(NN) {
          const nN = this.hasPositions;
          this._positions = NN, nN !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(NN) {
          const nN = this.hasNormals;
          this._normals = NN, nN !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(NN) {
          const nN = this.hasTangents;
          this._tangents = NN, nN !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(NN) {
          const nN = this.hasUVs;
          this._uvs = NN, nN !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(NN) {
          const nN = this.hasUV2s;
          this._uv2s = NN, nN !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(NN) {
          const nN = this.hasColors;
          this._colors = NN, nN !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const nN = wn.b.Clone((() => new NN(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return nN._positions = this._positions, nN._normals = this._normals, nN._tangents = this._tangents, nN._uvs = this._uvs, nN._uv2s = this._uv2s, nN._colors = this._colors, nN
        }
        serialize() {
          const NN = {};
          return NN.name = this.name, NN.influence = this.influence, null != this.id && (NN.id = this.id), NN.uniqueId = this.uniqueId, NN.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (NN.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (NN.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (NN.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (NN.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (NN.colors = Array.prototype.slice.call(this.getColors())), wn.b.AppendSerializedAnimations(this, NN), NN
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(nN, eN) {
          let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const ON = new NN(nN.name, nN.influence, eN, tN);
          if (ON.hfN(nN.positions), null != nN.id && (ON.id = nN.id), nN.normals && ON.setNormals(nN.normals), nN.tangents && ON.setTangents(nN.tangents), nN.uvs && ON.setUVs(nN.uvs), nN.uv2s && ON.setUV2s(nN.uv2s), nN.colors && ON.setColors(nN.colors), nN.animations) {
            for (let NN = 0; NN < nN.animations.length; NN++) {
              const eN = nN.animations[NN],
                tN = (0, xn.c)("BABYLON.Animation");
              tN && ON.animations.push(tN.Parse(eN))
            }
            nN.autoAnimate && eN && eN.beginAnimation(ON, nN.autoAnimateFrom, nN.autoAnimateTo, nN.autoAnimateLoop, nN.autoAnimateSpeed || 1)
          }
          return ON
        }
        static FromMesh(nN, eN, tN) {
          eN || (eN = nN.name);
          const ON = new NN(eN, tN, nN.UW(), nN.morphTargetManager);
          return ON.hfN(nN.getVerticesData(SN.i.PositionKind)), nN.isVerticesDataPresent(SN.i.NormalKind) && ON.setNormals(nN.getVerticesData(SN.i.NormalKind)), nN.isVerticesDataPresent(SN.i.TangentKind) && ON.setTangents(nN.getVerticesData(SN.i.TangentKind)), nN.isVerticesDataPresent(SN.i.UVKind) && ON.setUVs(nN.getVerticesData(SN.i.UVKind)), nN.isVerticesDataPresent(SN.i.UV2Kind) && ON.setUV2s(nN.getVerticesData(SN.i.UV2Kind)), nN.isVerticesDataPresent(SN.i.ColorKind) && ON.setColors(nN.getVerticesData(SN.i.ColorKind)), ON
        }
      }, (() => {
        const KN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, bN.A)()], eN = [(0, bN.A)()], (0, ZN.i)(null, null, nN, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: NN => "id" in NN,
            get: NN => NN.id,
            set: (NN, nN) => {
              NN.id = nN
            }
          },
          metadata: KN
        }, tN, ON), (0, ZN.i)(null, null, eN, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: NN => "morphTargetManager" in NN,
            get: NN => NN.morphTargetManager,
            set: (NN, nN) => {
              NN.morphTargetManager = nN
            }
          },
          metadata: KN
        }, VN, uN), KN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: KN
        })
      })(), NN
    })();
    var rt, dt = eN(45884),
      Lt = eN(45031);
    ! function(NN) {
      NN[NN.INTANGENT = 0] = "INTANGENT", NN[NN.OUTTANGENT = 1] = "OUTTANGENT"
    }(rt || (rt = {}));
    class Bt {
      static _IsTransformable(NN) {
        return NN && (NN instanceof rN.c || NN instanceof ut.d || NN instanceof Lt.e)
      }
      static _CreateNodeAnimation(NN, nN, eN, tN, VN) {
        if (this._IsTransformable(NN)) {
          const uN = [],
            KN = [],
            HN = nN.getKeys(),
            FN = Bt._CalculateMinMaxKeyFrames(HN),
            fN = Bt._DeduceInterpolation(HN, eN, tN),
            rN = fN.interpolationType,
            dN = fN.shouldBakeAnimation;
          if (dN ? Bt._CreateBakedAnimation(NN, nN, eN, FN.min, FN.max, nN.framePerSecond, VN, uN, KN, FN, tN) : "LINEAR" === rN || "STEP" === rN ? Bt._CreateLinearOrStepAnimation(NN, nN, eN, uN, KN, tN) : "CUBICSPLINE" === rN ? Bt._CreateCubicSplineAnimation(NN, nN, eN, uN, KN, tN) : Bt._CreateBakedAnimation(NN, nN, eN, FN.min, FN.max, nN.framePerSecond, VN, uN, KN, FN, tN), uN.length && KN.length) {
            return {
              inputs: uN,
              outputs: KN,
              samplerInterpolation: rN,
              inputsMin: dN ? FN.min : ON.Tools.FloatRound(FN.min / nN.framePerSecond),
              inputsMax: dN ? FN.max : ON.Tools.FloatRound(FN.max / nN.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(NN) {
        let nN = null,
          eN = "VEC3",
          tN = !1;
        const VN = NN.targetProperty.split(".");
        switch (VN[0]) {
          case "pr":
            nN = "scale";
            break;
          case "position":
            nN = "translation";
            break;
          case "rotation":
            eN = "VEC4", nN = "rotation";
            break;
          case "rotationQuaternion":
            eN = "VEC4", tN = !0, nN = "rotation";
            break;
          case "influence":
            eN = "SCALAR", nN = "weights";
            break;
          default:
            ON.Tools.Error(`Unsupported animatable property ${VN[0]}`)
        }
        return nN ? {
          animationChannelTargetPath: nN,
          dataAccessorType: eN,
          useQuaternion: tN
        } : (ON.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        let rN;
        if (Bt._IsTransformable(NN) && NN.animations)
          for (const dN of NN.animations) {
            if (fN && !fN(dN)) continue;
            const ON = Bt._DeduceAnimationInfo(dN);
            ON && (rN = {
              name: dN.name,
              samplers: [],
              channels: []
            }, Bt._AddAnimation(`${dN.name}`, dN.hasRunningRuntimeAnimations ? nN : rN, NN, dN, ON.dataAccessorType, ON.animationChannelTargetPath, tN, VN, uN, KN, ON.useQuaternion, HN, FN), rN.samplers.length && rN.channels.length && eN.push(rN))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        let rN;
        if (NN instanceof dt.c) {
          const ON = NN.morphTargetManager;
          if (ON)
            for (let dN = 0; dN < ON.numTargets; ++dN) {
              const LN = ON.getTarget(dN);
              for (const BN of LN.animations) {
                if (fN && !fN(BN)) continue;
                const LN = new Ft.c(`${BN.name}`, "influence", BN.framePerSecond, BN.dataType, BN.nt, BN.enableBlending),
                  jN = [],
                  TN = BN.getKeys();
                for (let NN = 0; NN < TN.length; ++NN) {
                  const nN = TN[NN];
                  for (let NN = 0; NN < ON.numTargets; ++NN) NN == dN ? jN.push(nN) : jN.push({
                    frame: nN.frame,
                    value: 0
                  })
                }
                LN.setKeys(jN, !0);
                const hN = Bt._DeduceAnimationInfo(LN);
                hN && (rN = {
                  name: LN.name,
                  samplers: [],
                  channels: []
                }, Bt._AddAnimation(BN.name, BN.hasRunningRuntimeAnimations ? nN : rN, NN, LN, hN.dataAccessorType, hN.animationChannelTargetPath, tN, VN, uN, KN, hN.useQuaternion, HN, FN, ON.numTargets), rN.samplers.length && rN.channels.length && eN.push(rN))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        let fN;
        if (NN.animationGroups) {
          const rN = NN.animationGroups;
          for (const dN of rN) {
            const rN = new Map,
              LN = new Map,
              BN = new Set,
              jN = dN.to - dN.from;
            fN = {
              name: dN.name,
              channels: [],
              samplers: []
            };
            for (let nN = 0; nN < dN.targetedAnimations.length; ++nN) {
              const FN = dN.targetedAnimations[nN],
                jN = FN.target,
                TN = FN.animation;
              if (HN && !HN(TN)) continue;
              const hN = KN.has(jN);
              if (this._IsTransformable(jN) || 1 === jN.length && this._IsTransformable(jN[0])) {
                const NN = Bt._DeduceAnimationInfo(FN.animation);
                if (NN) {
                  const nN = this._IsTransformable(jN) ? jN : this._IsTransformable(jN[0]) ? jN[0] : null;
                  nN && Bt._AddAnimation(`${TN.name}`, fN, nN, TN, NN.dataAccessorType, NN.animationChannelTargetPath, eN, tN, ON, VN, NN.useQuaternion, uN, hN)
                }
              } else if (jN instanceof ft || 1 === jN.length && jN[0] instanceof ft) {
                if (Bt._DeduceAnimationInfo(FN.animation)) {
                  const nN = jN instanceof ft ? jN : jN[0];
                  if (nN) {
                    const eN = NN.morphTargetManagers.find((NN => {
                      for (let eN = 0; eN < NN.numTargets; ++eN)
                        if (NN.getTarget(eN) === nN) return !0;
                      return !1
                    }));
                    if (eN) {
                      const tN = NN.meshes.find((NN => NN.morphTargetManager === eN));
                      tN && (rN.has(tN) || rN.set(tN, new Map), rN.get(tN)?.set(nN, TN), BN.add(tN), LN.set(tN, TN))
                    }
                  }
                }
              }
            }
            BN.forEach((NN => {
              const nN = NN.morphTargetManager;
              let KN = null;
              const HN = [],
                FN = LN.get(NN).getKeys(),
                BN = FN.length;
              for (let eN = 0; eN < BN; ++eN)
                for (let tN = 0; tN < nN.numTargets; ++tN) {
                  const ON = nN.getTarget(tN),
                    VN = rN.get(NN);
                  if (VN) {
                    const nN = VN.get(ON);
                    nN ? (KN || (KN = new Ft.c(`${dN.name}_${NN.name}_MorphWeightAnimation`, "influence", nN.framePerSecond, Ft.c.ANIMATIONTYPE_FLOAT, nN.nt, nN.enableBlending)), HN.push(nN.getKeys()[eN])) : HN.push({
                      frame: dN.from + jN / BN * eN,
                      value: ON.influence,
                      inTangent: FN[0].inTangent ? 0 : void 0,
                      outTangent: FN[0].outTangent ? 0 : void 0
                    })
                  }
                }
              KN.setKeys(HN, !0);
              const TN = Bt._DeduceAnimationInfo(KN);
              TN && Bt._AddAnimation(`${dN.name}_${NN.name}_MorphWeightAnimation`, fN, NN, KN, TN.dataAccessorType, TN.animationChannelTargetPath, eN, tN, ON, VN, TN.useQuaternion, uN, !1, nN?.numTargets)
            })), fN.channels.length && fN.samplers.length && (FN?.set(dN, nN.length), nN.push(fN))
          }
        }
      }
      static _AddAnimation(NN, nN, eN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN) {
        const jN = Bt._CreateNodeAnimation(eN, ON, uN, rN, dN);
        let TN, hN, RN, XN, YN, gN;
        if (jN) {
          if (BN) {
            let NN, nN = 0;
            const eN = [];
            for (; jN.inputs.length > 0;) NN = jN.inputs.shift(), nN % BN == 0 && eN.push(NN), nN++;
            jN.inputs = eN
          }
          const NN = KN.get(eN),
            ON = new Float32Array(jN.inputs);
          TN = HN.createBufferView(ON), hN = HN.createAccessor(TN, "SCALAR", 5126, jN.inputs.length, void 0, {
            min: [jN.inputsMin],
            max: [jN.inputsMax]
          }), fN.push(hN), RN = fN.length - 1;
          const FN = new tN.Quaternion,
            rN = new tN.AB,
            dN = new tN.AB,
            JN = eN instanceof ut.d,
            iN = xe(VN),
            wN = new Float32Array(jN.outputs.length * iN);
          jN.outputs.forEach((function(NN, nN) {
            let eN = NN;
            switch (uN) {
              case "translation":
                LN && (tN.AB.FromArrayToRef(NN, 0, dN), Ee(dN), dN.toArray(eN));
                break;
              case "rotation":
                4 === NN.length ? tN.Quaternion.FromArrayToRef(NN, 0, FN) : (eN = new Array(4), tN.AB.FromArrayToRef(NN, 0, rN), tN.Quaternion.FromEulerVectorToRef(rN, FN)), LN && (me(FN), JN && We(FN)), FN.toArray(eN)
            }
            wN.set(eN, nN * iN)
          })), TN = HN.createBufferView(wN), hN = HN.createAccessor(TN, VN, 5126, jN.outputs.length), fN.push(hN), XN = fN.length - 1, YN = {
            interpolation: jN.samplerInterpolation,
            input: RN,
            output: XN
          }, nN.samplers.push(YN), gN = {
            sampler: nN.samplers.length - 1,
            target: {
              node: NN,
              path: uN
            }
          }, nN.channels.push(gN)
        }
      }
      static _CreateBakedAnimation(NN, nN, eN, VN, uN, KN, HN, FN, fN, rN, dN) {
        let LN;
        const BN = tN.Quaternion.Identity();
        let jN, TN, hN, RN, XN, YN = null,
          gN = null;
        rN.min = ON.Tools.FloatRound(VN / KN);
        const JN = nN.getKeys();
        for (let tN = 0, iN = JN.length; tN < iN; ++tN) {
          if (TN = JN[tN], tN + 1 < iN)
            if (hN = JN[tN + 1], TN.value.equals && TN.value.equals(hN.value) || TN.value === hN.value) {
              if (0 !== tN) continue;
              XN = TN.frame
            } else XN = hN.frame;
          else {
            if (RN = JN[tN - 1], TN.value.equals && TN.value.equals(RN.value) || TN.value === RN.value) continue;
            XN = uN
          }
          if (XN)
            for (let tN = TN.frame; tN <= XN; tN += HN) {
              if (jN = ON.Tools.FloatRound(tN / KN), jN === YN) continue;
              YN = jN, gN = jN;
              const VN = {
                key: 0,
                repeatCount: 0,
                nt: nN.nt
              };
              LN = nN._interpolate(tN, VN), Bt._SetInterpolatedValue(NN, LN, jN, nN, eN, BN, FN, fN, dN)
            }
        }
        gN && (rN.max = gN)
      }
      static _ConvertFactorToVector3OrQuaternion(NN, nN, eN, VN, uN) {
        const KN = Bt._GetBasePositionRotationOrScale(nN, VN, uN),
          HN = eN.targetProperty.split("."),
          FN = HN ? HN[1] : "",
          fN = uN ? tN.Quaternion.FromArray(KN).normalize() : tN.AB.FromArray(KN);
        switch (FN) {
          case "x":
          case "y":
          case "z":
            fN[FN] = NN;
            break;
          case "w":
            fN.w = NN;
            break;
          default:
            ON.Tools.Error(`glTFAnimation: Unsupported component name "${FN}"!`)
        }
        return fN
      }
      static _SetInterpolatedValue(NN, nN, eN, ON, VN, uN, KN, HN, FN) {
        let fN;
        KN.push(eN), "weights" !== VN ? (ON.dataType === Ft.c.ANIMATIONTYPE_FLOAT && (nN = this._ConvertFactorToVector3OrQuaternion(nN, NN, ON, VN, FN)), "rotation" === VN ? (FN ? uN = nN : (fN = nN, tN.Quaternion.RotationYawPitchRollToRef(fN.y, fN.x, fN.z, uN)), HN.push(uN.muN())) : (fN = nN, HN.push(fN.muN()))) : HN.push([nN])
      }
      static _CreateLinearOrStepAnimation(NN, nN, eN, tN, ON, VN) {
        for (const uN of nN.getKeys()) tN.push(uN.frame / nN.framePerSecond), Bt._AddKeyframeValue(uN, nN, ON, eN, NN, VN)
      }
      static _CreateCubicSplineAnimation(NN, nN, eN, tN, ON, VN) {
        nN.getKeys().forEach((function(uN) {
          tN.push(uN.frame / nN.framePerSecond), Bt._AddSplineTangent(rt.INTANGENT, ON, eN, "CUBICSPLINE", uN, VN), Bt._AddKeyframeValue(uN, nN, ON, eN, NN, VN), Bt._AddSplineTangent(rt.OUTTANGENT, ON, eN, "CUBICSPLINE", uN, VN)
        }))
      }
      static _GetBasePositionRotationOrScale(NN, nN, eN) {
        let ON;
        if ("rotation" === nN)
          if (eN) {
            ON = (NN.rotationQuaternion ?? tN.Quaternion.Identity()).muN()
          } else {
            ON = (NN.rotation ?? tN.AB.Zero()).muN()
          }
        else if ("translation" === nN) {
          ON = (NN.position ?? tN.AB.Zero()).muN()
        } else {
          ON = (NN.pr ?? tN.AB.One()).muN()
        }
        return ON
      }
      static _AddKeyframeValue(NN, nN, eN, VN, uN, KN) {
        let HN;
        const FN = nN.dataType;
        if (FN === Ft.c.ANIMATIONTYPE_VECTOR3) {
          let nN = NN.value.muN();
          if ("rotation" === VN) {
            const NN = tN.AB.FromArray(nN);
            nN = tN.Quaternion.RotationYawPitchRoll(NN.y, NN.x, NN.z).muN()
          }
          eN.push(nN)
        } else if (FN === Ft.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === VN) eN.push([NN.value]);
          else if (HN = this._ConvertFactorToVector3OrQuaternion(NN.value, uN, nN, VN, KN), HN) {
            if ("rotation" === VN) {
              const NN = KN ? HN : tN.Quaternion.RotationYawPitchRoll(HN.y, HN.x, HN.z).normalize();
              eN.push(NN.muN())
            }
            eN.push(HN.muN())
          }
        } else FN === Ft.c.ANIMATIONTYPE_QUATERNION ? eN.push(NN.value.normalize().muN()) : ON.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(NN, nN, eN) {
        let tN, ON, VN = !1;
        if ("rotation" === nN && !eN) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let uN = 0, KN = NN.length; uN < KN; ++uN)
          if (ON = NN[uN], ON.inTangent || ON.outTangent)
            if (tN) {
              if ("CUBICSPLINE" !== tN) {
                tN = "LINEAR", VN = !0;
                break
              }
            } else tN = "CUBICSPLINE";
        else if (tN) {
          if ("CUBICSPLINE" === tN || ON.interpolation && 1 === ON.interpolation && "STEP" !== tN) {
            tN = "LINEAR", VN = !0;
            break
          }
        } else tN = ON.interpolation && 1 === ON.interpolation ? "STEP" : "LINEAR";
        return tN || (tN = "LINEAR"), {
          interpolationType: tN,
          shouldBakeAnimation: VN
        }
      }
      static _AddSplineTangent(NN, nN, eN, ON, VN, uN) {
        let KN;
        const HN = NN === rt.INTANGENT ? VN.inTangent : VN.outTangent;
        if ("CUBICSPLINE" === ON) {
          if ("rotation" === eN)
            if (HN)
              if (uN) KN = HN.muN();
              else {
                const NN = HN;
                KN = tN.Quaternion.RotationYawPitchRoll(NN.y, NN.x, NN.z).muN()
              }
          else KN = [0, 0, 0, 0];
          else KN = "weights" === eN ? HN ? [HN] : [0] : HN ? HN.muN() : [0, 0, 0];
          nN.push(KN)
        }
      }
      static _CalculateMinMaxKeyFrames(NN) {
        let nN = 1 / 0,
          eN = -1 / 0;
        return NN.forEach((function(NN) {
          nN = Math.min(nN, NN.frame), eN = Math.max(eN, NN.frame)
        })), {
          min: nN,
          max: eN
        }
      }
    }

    function jt(NN, nN, eN, VN, uN, KN) {
      const HN = {
          attributes: {},
          influence: NN.influence,
          name: NN.name
        },
        FN = nN.geometry;
      if (!FN) return ON.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), HN;
      const rN = KN ? -1 : 1,
        dN = tN.AB.Zero();
      let LN, BN;
      if (NN.hasPositions) {
        const VN = NN.getPositions(),
          KN = FN.getVerticesData(fN.d.PositionKind);
        if (KN) {
          const NN = new Float32Array(KN.length),
            nN = [1 / 0, 1 / 0, 1 / 0],
            ON = [-1 / 0, -1 / 0, -1 / 0];
          BN = KN.length / 3, LN = 0;
          for (let eN = LN; eN < BN; ++eN) {
            const uN = tN.AB.FromArray(KN, 3 * eN);
            tN.AB.FromArray(VN, 3 * eN).subtractToRef(uN, dN), dN.x *= rN, nN[0] = Math.min(nN[0], dN.x), ON[0] = Math.max(ON[0], dN.x), nN[1] = Math.min(nN[1], dN.y), ON[1] = Math.max(ON[1], dN.y), nN[2] = Math.min(nN[2], dN.z), ON[2] = Math.max(ON[2], dN.z), NN[3 * eN] = dN.x, NN[3 * eN + 1] = dN.y, NN[3 * eN + 2] = dN.z
          }
          const FN = eN.createBufferView(NN, 12),
            fN = eN.createAccessor(FN, "VEC3", 5126, VN.length / 3, 0, {
              min: nN,
              max: ON
            });
          uN.push(fN), HN.attributes.POSITION = uN.length - 1
        } else ON.Tools.Warn(`Morph target positions for mesh ${nN.name} were not exported. Mesh does not have position vertex data`)
      }
      if (NN.hasNormals) {
        const VN = NN.getNormals(),
          KN = FN.getVerticesData(fN.d.NormalKind);
        if (KN) {
          const NN = new Float32Array(KN.length);
          BN = KN.length / 3, LN = 0;
          for (let eN = LN; eN < BN; ++eN) {
            const nN = tN.AB.FromArray(KN, 3 * eN).normalize();
            tN.AB.FromArray(VN, 3 * eN).normalize().subtractToRef(nN, dN), NN[3 * eN] = dN.x * rN, NN[3 * eN + 1] = dN.y, NN[3 * eN + 2] = dN.z
          }
          const nN = eN.createBufferView(NN, 12),
            ON = eN.createAccessor(nN, "VEC3", 5126, VN.length / 3, 0);
          uN.push(ON), HN.attributes.NORMAL = uN.length - 1
        } else ON.Tools.Warn(`Morph target normals for mesh ${nN.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (NN.hasTangents) {
        const VN = NN.getTangents(),
          KN = FN.getVerticesData(fN.d.TangentKind);
        if (KN) {
          BN = KN.length / 4;
          const NN = new Float32Array(3 * BN);
          LN = 0;
          for (let eN = LN; eN < BN; ++eN) {
            const nN = tN.AB.FromArray(KN, 4 * eN);
            Pe(nN);
            const ON = tN.AB.FromArray(VN, 3 * eN);
            Pe(ON), ON.subtractToRef(nN, dN), NN[3 * eN] = dN.x * rN, NN[3 * eN + 1] = dN.y, NN[3 * eN + 2] = dN.z
          }
          const nN = eN.createBufferView(NN, 12),
            ON = eN.createAccessor(nN, "VEC3", 5126, BN, 0);
          uN.push(ON), HN.attributes.TANGENT = uN.length - 1
        } else ON.Tools.Warn(`Morph target tangents for mesh ${nN.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (NN.hasColors) {
        const VN = NN.getColors(),
          KN = FN.getVerticesData(fN.d.ColorKind),
          rN = FN.getVertexBuffer(fN.d.ColorKind);
        if (KN && rN) {
          const NN = rN.getSize();
          BN = KN.length / NN;
          const nN = new Float32Array(BN * NN);
          LN = 0;
          for (let eN = LN; eN < BN; ++eN)
            if (3 === NN) {
              const ON = tN.AB.FromArray(KN, eN * NN);
              tN.AB.FromArray(VN, eN * NN).subtractToRef(ON, dN), nN[3 * eN] = dN.x, nN[3 * eN + 1] = dN.y, nN[3 * eN + 2] = dN.z
            } else if (4 === NN) {
            const ON = new tN.Vector4,
              uN = tN.Vector4.FromArray(KN, eN * NN);
            tN.Vector4.FromArray(VN, eN * NN).subtractToRef(uN, ON), nN[4 * eN] = ON.x, nN[4 * eN + 1] = ON.y, nN[4 * eN + 2] = ON.z, nN[4 * eN + 3] = ON.w
          } else ON.Tools.Warn(`Unsupported number of components for color attribute: ${NN}`);
          const FN = eN.createBufferView(nN, 4 * NN),
            fN = eN.createAccessor(FN, 3 === NN ? "VEC3" : "VEC4", 5126, BN, 0);
          uN.push(fN), HN.attributes.COLOR_0 = uN.length - 1
        } else ON.Tools.Warn(`Morph target colors for mesh ${nN.name} were not exported. Mesh does not have colors vertex data`)
      }
      return HN
    }
    var Tt = eN(57814);
    class ht {}
    ht.DEFAULT_COLOR = aN.d.White(), ht.DEFAULT_WIDTH_ATTENUATED = 1, ht.DEFAULT_WIDTH = .1;
    var Rt = eN(45813);
    class Xt {
      constructor(NN) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = NN
      }
      moveTo(NN, nN) {
        this._currentPath = new Rt.j(NN, nN), this._tempPaths.push(this._currentPath)
      }
      lineTo(NN, nN) {
        this._currentPath.addLineTo(NN, nN)
      }
      quadraticCurveTo(NN, nN, eN, tN) {
        this._currentPath.addQuadraticCurveTo(NN, nN, eN, tN, this._resolution)
      }
      bezierCurveTo(NN, nN, eN, tN, ON, VN) {
        this._currentPath.addBezierCurveTo(NN, nN, eN, tN, ON, VN, this._resolution)
      }
      extractHoles() {
        for (const NN of this._tempPaths) NN.area() > 0 ? this._holes.push(NN) : this._paths.push(NN);
        if (!this._paths.length && this._holes.length) {
          const NN = this._holes;
          this._holes = this._paths, this._paths = NN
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

    function Yt(NN, nN, eN, tN, ON, VN) {
      const uN = VN.glyphs[NN] || VN.glyphs["?"];
      if (!uN) return null;
      const KN = new Xt(ON);
      if (uN.o) {
        const NN = uN.o.split(" ");
        for (let ON = 0, VN = NN.length; ON < VN;) {
          switch (NN[ON++]) {
            case "m": {
              const VN = parseInt(NN[ON++]) * nN + eN,
                uN = parseInt(NN[ON++]) * nN + tN;
              KN.moveTo(VN, uN);
              break
            }
            case "l": {
              const VN = parseInt(NN[ON++]) * nN + eN,
                uN = parseInt(NN[ON++]) * nN + tN;
              KN.lineTo(VN, uN);
              break
            }
            case "q": {
              const VN = parseInt(NN[ON++]) * nN + eN,
                uN = parseInt(NN[ON++]) * nN + tN,
                HN = parseInt(NN[ON++]) * nN + eN,
                FN = parseInt(NN[ON++]) * nN + tN;
              KN.quadraticCurveTo(HN, FN, VN, uN);
              break
            }
            case "b": {
              const VN = parseInt(NN[ON++]) * nN + eN,
                uN = parseInt(NN[ON++]) * nN + tN,
                HN = parseInt(NN[ON++]) * nN + eN,
                FN = parseInt(NN[ON++]) * nN + tN,
                fN = parseInt(NN[ON++]) * nN + eN,
                rN = parseInt(NN[ON++]) * nN + tN;
              KN.bezierCurveTo(HN, FN, fN, rN, VN, uN);
              break
            }
          }
        }
      }
      return KN.extractHoles(), {
        offsetX: uN.ha * nN,
        shapePath: KN
      }
    }

    function gt(NN, nN, eN, tN) {
      const ON = Array.from(NN),
        VN = nN / tN.resolution,
        uN = (tN.boundingBox.yMax - tN.boundingBox.yMin + tN.underlineThickness) * VN,
        KN = [];
      let HN = 0,
        FN = 0;
      for (let fN = 0; fN < ON.length; fN++) {
        const NN = ON[fN];
        if ("\n" === NN) HN = 0, FN -= uN;
        else {
          const nN = Yt(NN, VN, HN, FN, eN, tN);
          nN && (HN += nN.offsetX, KN.push(nN.shapePath))
        }
      }
      return KN
    }
    class Jt {
      static ConvertPoints(NN, nN) {
        if (NN.length && Array.isArray(NN) && "number" === typeof NN[0]) return [NN];
        if (NN.length && Array.isArray(NN[0]) && "number" === typeof NN[0][0]) return NN;
        if (NN.length && !Array.isArray(NN[0]) && NN[0] instanceof IN.q) {
          const nN = [];
          for (let eN = 0; eN < NN.length; eN++) {
            const tN = NN[eN];
            nN.push(tN.x, tN.y, tN.z)
          }
          return [nN]
        }
        if (NN.length > 0 && Array.isArray(NN[0]) && NN[0].length > 0 && NN[0][0] instanceof IN.q) {
          const nN = [],
            eN = NN;
          for (const NN of eN) nN.push(NN.flatMap((NN => [NN.x, NN.y, NN.z])));
          return nN
        }
        if (NN instanceof Float32Array) {
          if (nN?.floatArrayStride) {
            const eN = [],
              tN = 3 * nN.floatArrayStride;
            for (let nN = 0; nN < NN.length; nN += tN) {
              const ON = new Array(tN);
              for (let eN = 0; eN < tN; eN++) ON[eN] = NN[nN + eN];
              eN.push(ON)
            }
            return eN
          }
          return [Array.from(NN)]
        }
        if (NN.length && NN[0] instanceof Float32Array) {
          const nN = [];
          for (const eN of NN) nN.push(Array.from(eN));
          return nN
        }
        return []
      }
      static OmitZeroLengthPredicate(NN, nN, eN) {
        const tN = [];
        return nN.subtract(NN).lengthSquared() > 0 && tN.push([NN, nN]), eN.subtract(nN).lengthSquared() > 0 && tN.push([nN, eN]), NN.subtract(eN).lengthSquared() > 0 && tN.push([eN, NN]), 0 === tN.length ? null : tN
      }
      static OmitDuplicatesPredicate(NN, nN, eN, tN) {
        const ON = [];
        return Jt._SearchInPoints(NN, nN, tN) || ON.push([NN, nN]), Jt._SearchInPoints(nN, eN, tN) || ON.push([nN, eN]), Jt._SearchInPoints(eN, NN, tN) || ON.push([eN, NN]), 0 === ON.length ? null : ON
      }
      static _SearchInPoints(NN, nN, eN) {
        for (const tN of eN)
          for (let eN = 0; eN < tN.length; eN++)
            if (tN[eN]?.equals(NN) && (tN[eN + 1]?.equals(nN) || tN[eN - 1]?.equals(nN))) return !0;
        return !1
      }
      static MeshesToLines(NN, nN) {
        const eN = [];
        for (let tN = 0; tN < NN.length; tN++) {
          const ON = NN[tN],
            VN = ON.getVerticesData(SN.i.PositionKind),
            uN = ON.WuN();
          if (VN && uN)
            for (let NN = 0, KN = 0; NN < uN.length; NN++) {
              const HN = 3 * uN[KN++],
                FN = 3 * uN[KN++],
                fN = 3 * uN[KN++],
                rN = new IN.q(VN[HN], VN[HN + 1], VN[HN + 2]),
                dN = new IN.q(VN[FN], VN[FN + 1], VN[FN + 2]),
                LN = new IN.q(VN[fN], VN[fN + 1], VN[fN + 2]);
              if (nN) {
                const KN = nN(rN, dN, LN, eN, NN, HN, ON, tN, VN, uN);
                if (KN)
                  for (const NN of KN) eN.push(NN)
              } else eN.push([rN, dN], [dN, LN], [LN, rN])
            }
        }
        return eN
      }
      static ToVector3Array(NN) {
        if (Array.isArray(NN[0])) {
          const nN = [],
            eN = NN;
          for (const NN of eN) {
            const eN = [];
            for (let nN = 0; nN < NN.length; nN += 3) eN.push(new IN.q(NN[nN], NN[nN + 1], NN[nN + 2]));
            nN.push(eN)
          }
          return nN
        }
        const nN = NN,
          eN = [];
        for (let tN = 0; tN < nN.length; tN += 3) eN.push(new IN.q(nN[tN], nN[tN + 1], nN[tN + 2]));
        return eN
      }
      static ToNumberArray(NN) {
        return NN.flatMap((NN => [NN.x, NN.y, NN.z]))
      }
      static GetPointsCountInfo(NN) {
        const nN = new Array(NN.length);
        let eN = 0;
        for (let tN = NN.length; tN--;) nN[tN] = NN[tN].length / 3, eN += nN[tN];
        return {
          total: eN,
          counts: nN
        }
      }
      static GetLineLength(NN) {
        if (0 === NN.length) return 0;
        let nN;
        nN = "number" === typeof NN[0] ? Jt.ToVector3Array(NN) : NN;
        const eN = IN.m.AB[0];
        let tN = 0;
        for (let ON = 0; ON < nN.length - 1; ON++) {
          const NN = nN[ON];
          tN += nN[ON + 1].subtractToRef(NN, eN).length()
        }
        return tN
      }
      static GetLineLengthArray(NN, nN) {
        const eN = nN ? new Float32Array(nN, 0, NN.length / 3) : new Float32Array(NN.length / 3);
        let tN = 0;
        for (let ON = 0, VN = NN.length / 3 - 1; ON < VN; ON++) {
          let nN = NN[3 * ON + 0],
            VN = NN[3 * ON + 1],
            uN = NN[3 * ON + 2];
          nN -= NN[3 * ON + 3], VN -= NN[3 * ON + 4], uN -= NN[3 * ON + 5];
          tN += Math.sqrt(nN * nN + VN * VN + uN * uN), eN[ON + 1] = tN
        }
        return eN
      }
      static SegmentizeSegmentByCount(NN, nN, eN) {
        const tN = [],
          ON = nN.subtract(NN),
          VN = IN.m.AB[0];
        VN.QeN(eN);
        const uN = IN.m.AB[1];
        ON.divideToRef(VN, uN);
        let KN = NN.clone();
        tN.push(KN);
        for (let HN = 0; HN < eN; HN++) KN = KN.clone(), tN.push(KN.addInPlace(uN));
        return tN
      }
      static SegmentizeLineBySegmentLength(NN, nN) {
        const eN = NN[0] instanceof IN.q ? Jt.GetLineSegments(NN) : "number" === typeof NN[0] ? Jt.GetLineSegments(Jt.ToVector3Array(NN)) : NN,
          tN = [];
        for (const ON of eN)
          if (ON.length > nN) {
            const NN = Jt.SegmentizeSegmentByCount(ON.point1, ON.point2, Math.ceil(ON.length / nN));
            for (const nN of NN) tN.push(nN)
          } else tN.push(ON.point1), tN.push(ON.point2);
        return tN
      }
      static SegmentizeLineBySegmentCount(NN, nN) {
        const eN = "number" === typeof NN[0] ? Jt.ToVector3Array(NN) : NN,
          tN = Jt.GetLineLength(eN) / nN;
        return Jt.SegmentizeLineBySegmentLength(eN, tN)
      }
      static GetLineSegments(NN) {
        const nN = [];
        for (let eN = 0; eN < NN.length - 1; eN++) {
          const tN = NN[eN],
            ON = NN[eN + 1],
            VN = ON.subtract(tN).length();
          nN.push({
            point1: tN,
            point2: ON,
            length: VN
          })
        }
        return nN
      }
      static GetMinMaxSegmentLength(NN) {
        const nN = Jt.GetLineSegments(NN).sort((NN => NN.length));
        return {
          min: nN[0].length,
          max: nN[nN.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ON = nN * eN;
        let VN = 0,
          uN = 0;
        const KN = NN.length;
        for (let FN = 0; FN < KN; FN++) {
          if (ON <= VN + NN[FN].length) {
            uN = FN;
            break
          }
          VN += NN[FN].length
        }
        const HN = (ON - VN) / NN[uN].length;
        return NN[uN].point2.subtractToRef(NN[uN].point1, IN.m.AB[0]), IN.m.AB[0].scaleToRef(HN, IN.m.AB[1]), tN || IN.m.AB[1].addInPlace(NN[uN].point1), IN.m.AB[1].clone()
      }
      static GetCircleLinePoints(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / nN;
        const VN = [];
        for (let uN = 0; uN <= nN; uN++) VN.push(new IN.q(Math.cos(uN * ON) * NN, Math.sin(uN * ON) * tN, eN));
        return VN
      }
      static GetBezierLinePoints(NN, nN, eN, tN) {
        return Rt.h.CreateQuadraticBezier(NN, nN, eN, tN).getPoints().flatMap((NN => [NN.x, NN.y, NN.z]))
      }
      static GetArrowCap(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [NN.clone(), NN.add(nN.multiplyByFloats(eN, eN, eN))],
          widths: [tN, ON, VN, uN]
        }
      }
      static GetPointsFromText(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const uN = [],
          KN = gt(NN, nN, eN, tN);
        for (const HN of KN) {
          for (const NN of HN.paths) {
            const nN = [],
              eN = NN.getPoints();
            for (const NN of eN) nN.push(NN.x, NN.y, ON);
            uN.push(nN)
          }
          if (VN)
            for (const NN of HN.holes) {
              const nN = [],
                eN = NN.getPoints();
              for (const NN of eN) nN.push(NN.x, NN.y, ON);
              uN.push(nN)
            }
        }
        return uN
      }
      static Color3toRGBAUint8(NN) {
        const nN = new Uint8Array(4 * NN.length);
        for (let eN = 0, tN = 0; eN < NN.length; eN++) nN[tN++] = 255 * NN[eN].r, nN[tN++] = 255 * NN[eN].g, nN[tN++] = 255 * NN[eN].b, nN[tN++] = 255;
        return nN
      }
      static CreateColorsTexture(NN, nN, eN, tN) {
        const ON = tN.zB().getCaps().maxTextureSize ?? 1,
          VN = nN.length > ON ? ON : nN.length,
          uN = Math.ceil(nN.length / ON);
        uN > 1 && (nN = [...nN, ...Array(VN * uN - nN.length).fill(nN[0])]);
        const KN = Jt.Color3toRGBAUint8(nN),
          HN = new JN.b(KN, VN, uN, Le.e.TEXTUREFORMAT_RGBA, tN, !1, !0, eN);
        return HN.name = NN, HN
      }
      static PrepareEmptyColorsTexture(NN) {
        if (!ht.EmptyColorsTexture) {
          const nN = new Uint8Array(4);
          ht.EmptyColorsTexture = new JN.b(nN, 1, 1, Le.e.TEXTUREFORMAT_RGBA, NN, !1, !1, JN.b.NEAREST_NEAREST), ht.EmptyColorsTexture.name = "grlEmptyColorsTexture", ht.EmptyColorsTexture.xW.addOnce((() => {
            ht.EmptyColorsTexture = null
          }))
        }
        return ht.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        ht.EmptyColorsTexture?.dispose(), ht.EmptyColorsTexture = null
      }
      static BooleanToNumber(NN) {
        return NN ? 1 : 0
      }
    }
    class it extends kN.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class wt extends UN.b {
      isCompatible(NN) {
        return !0
      }
      constructor(NN, nN, eN) {
        eN = eN || {
          color: ht.DEFAULT_COLOR
        };
        const tN = new it;
        tN.GREASED_LINE_HAS_COLOR = !!eN.color && !eN.useColors, tN.GREASED_LINE_SIZE_ATTENUATION = eN.sizeAttenuation ?? !1, tN.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === eN.colorDistributionType, tN.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (nN ?? NN.UW()).useRightHandedSystem, tN.GREASED_LINE_CAMERA_FACING = eN.cameraFacing ?? !0, super(NN, wt.GREASED_LINE_MATERIAL_NAME, 200, tN, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = eN?.forceGLSL || wt.ForceGLSL, this._scene = nN ?? NN.UW(), this._engine = this._scene.zB(), this._cameraFacing = eN.cameraFacing ?? !0, this.visibility = eN.visibility ?? 1, this.useDash = eN.useDash ?? !1, this.dashRatio = eN.dashRatio ?? .5, this.dashOffset = eN.dashOffset ?? 0, this.width = eN.width ? eN.width : eN.sizeAttenuation ? ht.DEFAULT_WIDTH_ATTENUATED : ht.DEFAULT_WIDTH, this._sizeAttenuation = eN.sizeAttenuation ?? !1, this.colorMode = eN.colorMode ?? 0, this._color = eN.color ?? null, this.useColors = eN.useColors ?? !1, this._colorsDistributionType = eN.colorDistributionType ?? 0, this.colorsSampling = eN.colorsSampling ?? JN.b.NEAREST_NEAREST, this._colors = eN.colors ?? null, this.dashCount = eN.dashCount ?? 1, this.resolution = eN.resolution ?? new IN.p(this._engine.getRenderWidth(), this._engine.getRenderHeight()), eN.colorsTexture ? this.colorsTexture = eN.colorsTexture : this._colors ? this.colorsTexture = Jt.CreateColorsTexture(`${NN.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? ht.DEFAULT_COLOR, Jt.PrepareEmptyColorsTexture(this._scene)), this._engine.xW.add((() => {
          Jt.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(NN) {
        NN.push("grl_offsets"), NN.push("grl_widths"), NN.push("grl_colorPointers"), NN.push("grl_counters"), this._cameraFacing ? (NN.push("grl_previousAndSide"), NN.push("grl_nextAndCounters")) : NN.push("grl_slopes")
      }
      getSamplers(NN) {
        NN.push("grl_colors")
      }
      getActiveTextures(NN) {
        this.colorsTexture && NN.push(this.colorsTexture)
      }
      getUniforms() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const nN = [{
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
        return this._cameraFacing && nN.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === NN && nN.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: nN,
          vertex: this._cameraFacing && this._isGLSL(NN) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(NN) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(NN) {
        if (this._cameraFacing) {
          NN.OtN("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || NN.OtN("viewProjection", this._scene.getTransformMatrix());
          const nN = IN.m.Vector4[0];
          nN.x = this._aspect, nN.y = this._resolution.x, nN.z = this._resolution.y, nN.w = this.width, NN.updateVector4("grl_aspect_resolution_lineWidth", nN)
        }
        const nN = IN.m.Vector4[0];
        nN.x = Jt.BooleanToNumber(this.useDash), nN.y = this._dashArray, nN.z = this.dashOffset, nN.w = this.dashRatio, NN.updateVector4("grl_dashOptions", nN);
        const eN = IN.m.Vector4[1];
        eN.x = this.colorMode, eN.y = this.visibility, eN.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, eN.w = Jt.BooleanToNumber(this.useColors), NN.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", eN), this._color && NN.updateColor3("grl_singleColor", this._color);
        const tN = this.colorsTexture ?? ht.EmptyColorsTexture;
        NN.setTexture("grl_colors", tN), NN.updateFloat2("grl_textureSize", tN?.getSize().width ?? 1, tN?.getSize().height ?? 1)
      }
      prepareDefines(NN, nN, eN) {
        NN.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, NN.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, NN.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, NN.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = nN.useRightHandedSystem, NN.GREASED_LINE_CAMERA_FACING = this._cameraFacing, NN.GREASED_LINE_USE_OFFSETS = !!eN.offsets
      }
      getClassName() {
        return wt.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(nN) ? function(NN, nN) {
          if ("vertex" === NN) {
            const NN = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return nN && (NN["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), NN
          }
          return "fragment" === NN ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(NN, this._cameraFacing) : function(NN, nN) {
          if ("vertex" === NN) {
            const NN = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return nN && (NN["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), NN
          }
          return "fragment" === NN ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(NN, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(NN) {
        this.setColors(NN)
      }
      setColors(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this._colors?.length ?? 0;
        if (this._colors = NN, null !== NN && 0 !== NN.length) {
          if (!nN || eN)
            if (this.colorsTexture && tN === NN.length && !eN) {
              const nN = Jt.Color3toRGBAUint8(NN);
              this.colorsTexture.update(nN)
            } else this.colorsTexture?.dispose(), this.colorsTexture = Jt.CreateColorsTexture(`${this._material.name}-colors-texture`, NN, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(NN) {
        this._dashCount = NN, this._dashArray = 1 / NN
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(NN) {
        this._sizeAttenuation = NN, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(NN) {
        this.setColor(NN)
      }
      setColor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== NN || null !== this._color && null === NN ? (this._color = NN, nN || this.markAllDefinesAsDirty()) : this._color = NN
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(NN) {
        this._colorsDistributionType = NN, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(NN) {
        this._aspect = NN.x / NN.y, this._resolution = NN
      }
      serialize() {
        const NN = super.serialize(),
          nN = {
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
        return this._colors && (nN.colors = this._colors), this._color && (nN.color = this._color), NN.greasedLineMaterialOptions = nN, NN
      }
      parse(NN, nN, eN) {
        super.parse(NN, nN, eN);
        const tN = NN.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), tN.color && this.setColor(tN.color, !0), tN.colorDistributionType && (this.colorsDistributionType = tN.colorDistributionType), tN.colors && (this.colors = tN.colors), tN.colorsSampling && (this.colorsSampling = tN.colorsSampling), tN.colorMode && (this.colorMode = tN.colorMode), tN.useColors && (this.useColors = tN.useColors), tN.visibility && (this.visibility = tN.visibility), tN.useDash && (this.useDash = tN.useDash), tN.dashCount && (this.dashCount = tN.dashCount), tN.dashRatio && (this.dashRatio = tN.dashRatio), tN.dashOffset && (this.dashOffset = tN.dashOffset), tN.width && (this.width = tN.width), tN.sizeAttenuation && (this.sizeAttenuation = tN.sizeAttenuation), tN.resolution && (this.resolution = tN.resolution), this.colors ? this.colorsTexture = Jt.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, nN) : Jt.PrepareEmptyColorsTexture(nN), this.markAllDefinesAsDirty()
      }
      copyTo(NN) {
        const nN = NN;
        nN.colorsTexture?.dispose(), this._colors && (nN.colorsTexture = Jt.CreateColorsTexture(`${nN._material.name}-colors-texture`, this._colors, nN.colorsSampling, this._scene)), nN.setColor(this.color, !0), nN.colorsDistributionType = this.colorsDistributionType, nN.colorsSampling = this.colorsSampling, nN.colorMode = this.colorMode, nN.useColors = this.useColors, nN.visibility = this.visibility, nN.useDash = this.useDash, nN.dashCount = this.dashCount, nN.dashRatio = this.dashRatio, nN.dashOffset = this.dashOffset, nN.width = this.width, nN.sizeAttenuation = this.sizeAttenuation, nN.resolution = this.resolution, nN.markAllDefinesAsDirty()
      }
      _isGLSL(NN) {
        return 0 === NN || this._forceGLSL
      }
    }
    wt.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", wt.ForceGLSL = !1;
    var Zt = eN(45169),
      bt = eN(45179),
      Gt = eN(42986),
      st = eN(45228),
      ct = eN(44621);
    class ot extends st.t {
      constructor(NN, nN, tN) {
        const ON = nN.zB(),
          VN = ON.isWebGPU && !(tN.forceGLSL || ot.ForceGLSL),
          uN = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        nN.useRightHandedSystem && uN.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const KN = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        tN.cameraFacing ? (uN.push("GREASED_LINE_CAMERA_FACING"), KN.push("grl_previousAndSide", "grl_nextAndCounters")) : (KN.push("grl_slopes"), KN.push("grl_counters"));
        const HN = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (VN || HN.push("world", "viewProjection", "view", "projection"), super(NN, nN, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: VN ? ["Scene", "Mesh"] : void 0,
            attributes: KN,
            uniforms: HN,
            samplers: VN ? [] : ["grlColors"],
            defines: uN,
            extraInitializationsAsync: async () => {
              VN ? await Promise.all([eN.e(700).then((() => eN(69156))), eN.e(757).then((() => eN(69164)))]) : await Promise.all([eN.e(693).then((() => eN(69169))), eN.e(758).then((() => eN(69176)))])
            },
            shaderLanguage: VN ? 1 : 0
          }), this._color = aN.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, tN = tN || {
            color: ht.DEFAULT_COLOR
          }, this.visibility = tN.visibility ?? 1, this.useDash = tN.useDash ?? !1, this.dashRatio = tN.dashRatio ?? .5, this.dashOffset = tN.dashOffset ?? 0, this.dashCount = tN.dashCount ?? 1, this.width = tN.width ? tN.width : tN.sizeAttenuation && tN.cameraFacing ? ht.DEFAULT_WIDTH_ATTENUATED : ht.DEFAULT_WIDTH, this.sizeAttenuation = tN.sizeAttenuation ?? !1, this.color = tN.color ?? aN.d.White(), this.useColors = tN.useColors ?? !1, this.colorsDistributionType = tN.colorDistributionType ?? 0, this.colorsSampling = tN.colorsSampling ?? JN.b.NEAREST_NEAREST, this.colorMode = tN.colorMode ?? 0, this._colors = tN.colors ?? null, this._cameraFacing = tN.cameraFacing ?? !0, this.resolution = tN.resolution ?? new IN.p(ON.getRenderWidth(), ON.getRenderHeight()), tN.colorsTexture ? this.colorsTexture = tN.colorsTexture : this._colors ? this.colorsTexture = Jt.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, nN) : (this._color = this._color ?? ht.DEFAULT_COLOR, this.colorsTexture = Jt.PrepareEmptyColorsTexture(nN)), VN) {
          const NN = new ct.b;
          NN.setParameters(), NN.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", NN)
        }
        ON.xW.add((() => {
          Jt.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== ht.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new IN.p(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(NN) {
        this.setColors(NN)
      }
      setColors(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this._colors?.length ?? 0;
        if (this._colors = NN, null !== NN && 0 !== NN.length) {
          if (!nN || eN)
            if (this._colorsTexture && tN === NN.length && !eN) {
              const nN = Jt.Color3toRGBAUint8(NN);
              this._colorsTexture.update(nN)
            } else this._colorsTexture && this._colorsTexture !== ht.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = Jt.CreateColorsTexture(`${this.name}-colors-texture`, NN, this.colorsSampling, this.UW())
        } else {
          this._colorsTexture && this._colorsTexture !== ht.EmptyColorsTexture && this._colorsTexture.dispose();
          const NN = this.UW();
          NN && (this.colorsTexture = Jt.PrepareEmptyColorsTexture(NN))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(NN) {
        this._colorsTexture = NN, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(NN) {
        this._width = NN, this.setFloat("grlWidth", NN)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(NN) {
        this._useColors = NN, this.setFloat("grlUseColors", Jt.BooleanToNumber(NN))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(NN) {
        this._colorsSampling = NN
      }
      get visibility() {
        return this._visibility
      }
      set visibility(NN) {
        this._visibility = NN, this.setFloat("grlVisibility", NN)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(NN) {
        this._useDash = NN, this.setFloat("grlUseDash", Jt.BooleanToNumber(NN))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(NN) {
        this._dashOffset = NN, this.setFloat("grlDashOffset", NN)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(NN) {
        this._dashRatio = NN, this.setFloat("grlDashRatio", NN)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(NN) {
        this._dashCount = NN, this._dashArray = 1 / NN, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(NN) {
        this._sizeAttenuation = NN, this.setFloat("grlSizeAttenuation", Jt.BooleanToNumber(NN))
      }
      get color() {
        return this._color
      }
      set color(NN) {
        this.setColor(NN)
      }
      setColor(NN) {
        NN = NN ?? ht.DEFAULT_COLOR, this._color = NN, this.setColor3("grlColor", NN)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(NN) {
        this._colorsDistributionType = NN, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(NN) {
        this._colorMode = NN, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(NN) {
        this._resolution = NN, this.setVector2("grlResolution", NN), this.setFloat("grlAspect", NN.x / NN.y)
      }
      serialize() {
        const NN = super.serialize(),
          nN = {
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
        return this._colors && (nN.colors = this._colors), NN.greasedLineMaterialOptions = nN, NN
      }
      parse(NN, nN, eN) {
        const tN = NN.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), tN.color && (this.color = tN.color), tN.colorDistributionType && (this.colorsDistributionType = tN.colorDistributionType), tN.colorsSampling && (this.colorsSampling = tN.colorsSampling), tN.colorMode && (this.colorMode = tN.colorMode), tN.useColors && (this.useColors = tN.useColors), tN.visibility && (this.visibility = tN.visibility), tN.useDash && (this.useDash = tN.useDash), tN.dashCount && (this.dashCount = tN.dashCount), tN.dashRatio && (this.dashRatio = tN.dashRatio), tN.dashOffset && (this.dashOffset = tN.dashOffset), tN.width && (this.width = tN.width), tN.sizeAttenuation && (this.sizeAttenuation = tN.sizeAttenuation), tN.resolution && (this.resolution = tN.resolution), tN.colors ? this.colorsTexture = Jt.CreateColorsTexture(`${this.name}-colors-texture`, tN.colors, this.colorsSampling, this.UW()) : this.colorsTexture = Jt.PrepareEmptyColorsTexture(nN), this._cameraFacing = tN.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var yt, Ct, Mt;
    ot.ForceGLSL = !1,
      function(NN) {
        NN[NN.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", NN[NN.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(yt || (yt = {})),
      function(NN) {
        NN[NN.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", NN[NN.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", NN[NN.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Ct || (Ct = {})),
      function(NN) {
        NN[NN.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", NN[NN.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", NN[NN.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", NN[NN.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", NN[NN.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Mt || (Mt = {}));
    class Dt extends Zt.c {
      constructor(NN, nN, eN) {
        super(NN, nN, null, null, !1, !1), this.name = NN, this._options = eN, this._lazy = !1, this._updatable = !1, this._engine = nN.zB(), this._lazy = eN.lazy ?? !1, this._updatable = eN.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = eN.colorPointers ?? [], this._widths = eN.widths ?? new Array(eN.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(NN) {
        let nN = 0;
        for (const tN of this._points) nN += tN.length;
        const eN = nN / 3 * 2 - this._widths.length;
        for (let tN = 0; tN < eN; tN++) this._widths.push(NN)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.nj && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(NN, nN) {
        for (const eN of NN) this._points.push(eN);
        this._lazy || this.setPoints(this._points, nN)
      }
      dispose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(NN, nN)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(NN) {
        this._uvs = NN instanceof Float32Array ? NN : new Float32Array(NN), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(NN) {
        this.material instanceof ot && this.material.setDefine("GREASED_LINE_USE_OFFSETS", NN?.length > 0), this._offsets = NN, this._offsetsBuffer ? this._offsetsBuffer.update(NN) : this._createOffsetsBuffer(NN)
      }
      get widths() {
        return this._widths
      }
      set widths(NN) {
        this._widths = NN, this._lazy || this._widthsBuffer && this._widthsBuffer.update(NN)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(NN) {
        this._colorPointers = NN, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(NN)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof ot) return this.material;
        const NN = this.material?.pluginManager?.getPlugin(wt.GREASED_LINE_MATERIAL_NAME);
        return NN || void 0
      }
      get points() {
        const NN = [];
        return Gt.d.DeepCopy(this._points, NN), NN
      }
      setPoints(NN, nN) {
        this._points = Jt.ConvertPoints(NN, nN?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), nN?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, nN)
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
      serialize(NN) {
        super.serialize(NN), NN.type = this.getClassName(), NN.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new bt.b;
        return nN.positions = this._vertexPositions, nN.indices = this._indices, nN.uvs = this._uvs, NN && (nN.normals = [], bt.b.ComputeNormals(this._vertexPositions, this._indices, nN.normals)), nN.applyToMesh(this, this._options.updatable), nN
      }
      _createOffsetsBuffer(NN) {
        const nN = this._scene.zB(),
          eN = new SN.c(nN, NN, this._updatable, 3);
        this.setVerticesBuffer(eN.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = eN
      }
    }
    class pt {
      constructor(NN, nN) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = NN, this.wasAddedByNoopNode = nN
      }
      getIndicesAccessor(NN, nN, eN, tN, ON) {
        return this._indicesAccessorMap.get(NN)?.get(nN)?.get(eN)?.get(tN)?.get(ON)
      }
      setIndicesAccessor(NN, nN, eN, tN, ON, VN) {
        let uN = this._indicesAccessorMap.get(NN);
        uN || (uN = new Map, this._indicesAccessorMap.set(NN, uN));
        let KN = uN.get(nN);
        KN || (KN = new Map, uN.set(nN, KN));
        let HN = KN.get(eN);
        HN || (HN = new Map, KN.set(eN, HN));
        let FN = HN.get(tN);
        FN || (FN = new Map, HN.set(tN, FN)), FN.set(ON, VN)
      }
      pushExportedNode(NN) {
        this._exportedNodes.has(NN) || this._exportedNodes.add(NN)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(NN) {
        return this._vertexBufferViewMap.get(NN)
      }
      setVertexBufferView(NN, nN) {
        this._vertexBufferViewMap.set(NN, nN)
      }
      setRemappedBufferView(NN, nN, eN) {
        this._remappedBufferView.set(NN, new Map), this._remappedBufferView.get(NN).set(nN, eN)
      }
      getRemappedBufferView(NN, nN) {
        return this._remappedBufferView.get(NN)?.get(nN)
      }
      getVertexAccessor(NN, nN, eN) {
        return this._vertexAccessorMap.get(NN)?.get(nN)?.get(eN)
      }
      setVertexAccessor(NN, nN, eN, tN) {
        let ON = this._vertexAccessorMap.get(NN);
        ON || (ON = new Map, this._vertexAccessorMap.set(NN, ON));
        let VN = ON.get(nN);
        VN || (VN = new Map, ON.set(nN, VN)), VN.set(eN, tN)
      }
      hasVertexColorAlpha(NN) {
        return this._vertexMapColorAlpha.get(NN) || !1
      }
      setHasVertexColorAlpha(NN, nN) {
        return this._vertexMapColorAlpha.set(NN, nN)
      }
      getMesh(NN) {
        return this._meshMap.get(NN)
      }
      setMesh(NN, nN) {
        this._meshMap.set(NN, nN)
      }
      bindMorphDataToMesh(NN, nN) {
        const eN = this._meshMorphTargetMap.get(NN) || [];
        this._meshMorphTargetMap.set(NN, eN), -1 === eN.indexOf(nN) && eN.push(nN)
      }
      getMorphTargetsFromMesh(NN) {
        return this._meshMorphTargetMap.get(NN)
      }
    }
    class vt {
      _ApplyExtension(NN, nN, eN, tN) {
        if (eN >= nN.length) return Promise.resolve(NN);
        const ON = tN(nN[eN], NN);
        return ON ? ON.then((async NN => NN ? await this._ApplyExtension(NN, nN, eN + 1, tN) : null)) : this._ApplyExtension(NN, nN, eN + 1, tN)
      }
      _ApplyExtensions(NN, nN) {
        const eN = [];
        for (const tN of vt._ExtensionNames) eN.push(this._extensions[tN]);
        return this._ApplyExtension(NN, eN, 0, nN)
      }
      _extensionsPostExportNodeAsync(NN, nN, eN, tN, ON) {
        return this._ApplyExtensions(nN, ((nN, VN) => nN.postExportNodeAsync && nN.postExportNodeAsync(NN, VN, eN, tN, ON, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(NN, nN, eN) {
        return this._ApplyExtensions(nN, ((nN, tN) => nN.postExportMaterialAsync && nN.postExportMaterialAsync(NN, tN, eN)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        return await Promise.all(vt._ExtensionNames.map((async ON => {
          const VN = this._extensions[ON];
          if (VN.postExportMaterialAdditionalTexturesAsync) {
            const ON = await VN.postExportMaterialAdditionalTexturesAsync(NN, nN, eN);
            tN.push(...ON)
          }
        }))), tN
      }
      _extensionsPostExportTextures(NN, nN, eN) {
        for (const tN of vt._ExtensionNames) {
          const ON = this._extensions[tN];
          ON.postExportTexture && ON.postExportTexture(NN, nN, eN)
        }
      }
      _extensionsPostExportMeshPrimitive(NN) {
        for (const nN of vt._ExtensionNames) {
          const eN = this._extensions[nN];
          eN.postExportMeshPrimitive && eN.postExportMeshPrimitive(NN, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const NN of vt._ExtensionNames) {
          const nN = this._extensions[NN];
          nN.preGenerateBinaryAsync && await nN.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(NN) {
        for (const nN of vt._ExtensionNames) {
          const eN = this._extensions[nN];
          eN.enabled && NN(eN)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((NN => {
          var nN, eN, tN;
          NN.wasUsed && ((nN = this._glTF).extensionsUsed || (nN.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(NN.name) && this._glTF.extensionsUsed.push(NN.name), NN.required && ((eN = this._glTF).extensionsRequired || (eN.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(NN.name) && this._glTF.extensionsRequired.push(NN.name)), (tN = this._glTF).extensions || (tN.extensions = {}), NN.onExporting && NN.onExporting())
        }))
      }
      _loadExtensions() {
        for (const NN of vt._ExtensionNames) {
          const nN = vt._ExtensionFactories[NN](this);
          this._extensions[NN] = nN
        }
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jN.e.LastCreatedScene,
          nN = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${BN.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Ce(this), this._extensions = {}, this._bufferManager = new Vt, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !NN) throw new Error("No scene available to export");
        this._babylonScene = NN, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: NN => NN?.yE?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...nN
        }, this._loadExtensions()
      }
      dispose() {
        for (const NN in this._extensions) {
          this._extensions[NN].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        vt.UnregisterExtension(NN) && ON.Tools.Warn(`Extension with the name ${NN} already exists`), vt._ExtensionFactories[NN] = nN;
        const tN = eN ?? 0;
        vt._ExtensionOrders[NN] = tN;
        let VN = vt._ExtensionNames.length;
        for (let ON = 0; ON < vt._ExtensionNames.length; ON++) {
          const NN = vt._ExtensionNames[ON];
          if (tN < vt._ExtensionOrders[NN]) {
            VN = ON;
            break
          }
        }
        vt._ExtensionNames.splice(VN, 0, NN)
      }
      static UnregisterExtension(NN) {
        if (!vt._ExtensionFactories[NN]) return !1;
        delete vt._ExtensionFactories[NN], delete vt._ExtensionOrders[NN];
        const nN = vt._ExtensionNames.indexOf(NN);
        return -1 !== nN && vt._ExtensionNames.splice(nN, 1), !0
      }
      _generateJSON(NN, nN, eN) {
        const tN = {
          byteLength: NN
        };
        return tN.byteLength && (this._glTF.buffers = [tN]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.VT = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (tN.uri = nN + ".bin"), eN ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(NN) {
        const nN = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const eN = this._generateJSON(nN.byteLength, NN, !0),
          tN = new Blob([nN], {
            type: "application/octet-stream"
          }),
          ON = NN + ".gltf",
          VN = NN + ".bin",
          uN = new FN;
        if (uN.files[ON] = eN, uN.files[VN] = tN, this._imageData)
          for (const KN in this._imageData) uN.files[KN] = this._imageData[KN];
        return uN
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(NN) {
        const nN = NN % 4;
        return 0 === nN ? nN : 4 - nN
      }
      async generateGLBAsync(NN) {
        this._shouldUseGlb = !0;
        const nN = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const eN = this._generateJSON(nN.byteLength),
          tN = NN + ".glb";
        let ON, VN = eN.length;
        if ("undefined" !== typeof TextEncoder) {
          ON = (new TextEncoder).encode(eN), VN = ON.length
        }
        const uN = this._getPadding(VN),
          KN = this._getPadding(nN.byteLength),
          HN = 28 + VN + uN + nN.byteLength + KN,
          fN = new tt(HN);
        if (fN.writeUInt32(1179937895), fN.writeUInt32(2), fN.writeUInt32(HN), fN.writeUInt32(VN + uN), fN.writeUInt32(1313821514), ON) fN.writeTypedArray(ON);
        else {
          const NN = "_".charCodeAt(0);
          for (let nN = 0; nN < VN; ++nN) {
            const tN = eN.charCodeAt(nN);
            tN != eN.codePointAt(nN) ? fN.writeUInt8(NN) : fN.writeUInt8(tN)
          }
        }
        for (let FN = 0; FN < uN; ++FN) fN.writeUInt8(32);
        fN.writeUInt32(nN.byteLength + KN), fN.writeUInt32(5130562), fN.writeTypedArray(nN);
        for (let FN = 0; FN < KN; ++FN) fN.writeUInt8(0);
        const rN = new FN;
        return rN.files[tN] = new Blob([fN.getOutputData()], {
          type: "application/octet-stream"
        }), rN
      }
      _setNodeTransformation(NN, nN, eN) {
        if (nN.getPivotPoint().equalsWithEpsilon(Se, pe.e) || ON.Tools.Warn("Pivot points are not supported in the glTF serializer"), !nN.position.equalsWithEpsilon(Se, pe.e)) {
          const ON = tN.TmpVectors.AB[0].bS(nN.position);
          eN && Ee(ON), NN.translation = ON.muN()
        }
        nN.pr.equalsWithEpsilon(Ue, pe.e) || (NN.scale = nN.pr.muN());
        const VN = nN.rotationQuaternion?.clone() || tN.Quaternion.FromEulerAngles(nN.rotation.x, nN.rotation.y, nN.rotation.z);
        VN.equalsWithEpsilon(ke, pe.e) || (eN && me(VN), NN.rotation = VN.normalize().muN())
      }
      _setCameraTransformation(NN, nN, eN) {
        const ON = tN.TmpVectors.AB[0],
          VN = tN.TmpVectors.Quaternion[0],
          uN = nN.getWorldMatrix();
        if (nN.parent) {
          const NN = nN.parent.getWorldMatrix().invertToRef(tN.TmpVectors.Matrix[0]);
          uN.multiplyToRef(NN, tN.TmpVectors.Matrix[1]).decompose(void 0, VN, ON)
        } else uN.decompose(void 0, VN, ON);
        ON.equalsWithEpsilon(Se, pe.e) || (eN && Ee(ON), NN.translation = ON.muN()), eN && me(VN), this._babylonScene.useRightHandedSystem || We(VN), VN.equalsWithEpsilon(ke, pe.e) || (NN.rotation = VN.muN())
      }
      _listAvailableCameras() {
        for (const NN of this._babylonScene.cameras) {
          const nN = {
            type: NN.mode === ut.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (NN.name && (nN.name = NN.name), "perspective" === nN.type) nN.perspective = {
            aspectRatio: NN.zB().getAspectRatio(NN),
            yfov: NN.fovMode === ut.d.FOVMODE_VERTICAL_FIXED ? NN.fov : NN.fov * NN.zB().getAspectRatio(NN),
            znear: NN.minZ,
            zfar: NN.maxZ
          };
          else if ("orthographic" === nN.type) {
            const eN = NN.orthoLeft && NN.orthoRight ? .5 * (NN.orthoRight - NN.orthoLeft) : .5 * NN.zB().getRenderWidth(),
              tN = NN.orthoBottom && NN.orthoTop ? .5 * (NN.orthoTop - NN.orthoBottom) : .5 * NN.zB().getRenderHeight();
            nN.orthographic = {
              xmag: eN,
              ymag: tN,
              znear: NN.minZ,
              zfar: NN.maxZ
            }
          }
          this._camerasMap.set(NN, nN)
        }
      }
      _exportAndAssignCameras() {
        const NN = Array.from(this._camerasMap.values());
        for (const nN of NN) {
          const NN = this._nodesCameraMap.get(nN);
          if (void 0 !== NN) {
            this._cameras.push(nN);
            for (const nN of NN) nN.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const NN of this._babylonScene.skeletons) {
          if (NN.bones.length <= 0) continue;
          const nN = {
            joints: []
          };
          this._skinMap.set(NN, nN)
        }
      }
      _exportAndAssignSkeletons(NN) {
        for (const eN of this._babylonScene.skeletons) {
          if (eN.bones.length <= 0) continue;
          const VN = this._skinMap.get(eN);
          if (void 0 == VN) continue;
          const uN = {};
          let KN = -1;
          for (let NN = 0; NN < eN.bones.length; ++NN) {
            const nN = eN.bones[NN],
              tN = nN.getIndex() ?? NN; - 1 !== tN && (uN[tN] = nN, tN > KN && (KN = tN))
          }
          const HN = [];
          for (let eN = 0; eN <= KN; ++eN) {
            const KN = uN[eN],
              FN = KN.getTransformNode(),
              fN = FN ? this._nodeMap.get(FN) : void 0;
            if (void 0 === fN) {
              ON.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            VN.joints.push(fN);
            const rN = KN.getAbsoluteInverseBindMatrix().clone();
            NN.has(FN) && (nN = rN, ve.invertToRef(tN.TmpVectors.Matrix[0]).multiplyToRef(nN, nN).multiplyToRef(ve, nN)), HN.push(rN)
          }
          const FN = this._nodesSkinMap.get(VN);
          if (VN.joints.length > 0 && void 0 !== FN) {
            const NN = new Float32Array(16 * HN.length);
            HN.forEach(((nN, eN) => {
              NN.set(nN.m, 16 * eN)
            }));
            const nN = this._bufferManager.createBufferView(NN);
            this._accessors.push(this._bufferManager.createAccessor(nN, "MAT4", 5126, HN.length)), VN.inverseBindMatrices = this._accessors.length - 1, this._skins.push(VN);
            const eN = this._skins.length - 1;
            for (const tN of FN) tN.skin = eN
          }
        }
        var nN
      }
      async _exportSceneAsync() {
        const NN = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const nN = this._options.metadataSelector(this._babylonScene.metadata);
          nN && (NN.extras = nN)
        }
        const nN = new Array,
          eN = new Array,
          tN = new Array,
          ON = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let VN;
        if (ON && !this._options.includeCoordinateSystemConversionNodes)
          for (const FN of this._babylonScene.animationGroups)
            for (const NN of FN.targetedAnimations) {
              const nN = NN.target;
              nN instanceof rN.c && !nN.parent && (VN ?? (VN = new Set)).add(nN)
            }
        for (const FN of this._babylonScene.rootNodes) {
          const NN = FN.animations,
            uN = !!NN && NN.length > 0 || VN?.has(FN);
          ON && !this._options.includeCoordinateSystemConversionNodes && Ie(FN, this._babylonScene.useRightHandedSystem) && !uN ? tN.push(...FN.getChildren()) : this._babylonScene.useRightHandedSystem ? nN.push(FN) : eN.push(FN)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const uN = new pt(!0, !1);
        NN.nodes.push(...await this._exportNodesAsync(eN, uN));
        const KN = new pt(!1, !1);
        NN.nodes.push(...await this._exportNodesAsync(nN, KN));
        const HN = new pt(!1, !0);
        NN.nodes.push(...await this._exportNodesAsync(tN, HN)), NN.nodes.length && this._scenes.push(NN), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(uN.getNodesSet()), this._babylonScene.animationGroups.length && Bt._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, uN.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(NN) {
        return this._nodeMap.get(NN)
      }
      _getAnimationIndex(NN) {
        return this._animationGroupMap.get(NN)
      }
      _getCameraIndex(NN) {
        const nN = this._camerasMap.get(NN);
        if (!nN) return;
        const eN = this._cameras.indexOf(nN);
        return eN >= 0 ? eN : void 0
      }
      _getMaterialIndex(NN) {
        return this._materialMap.get(NN)
      }
      _getRootIndex(NN, nN) {
        switch (NN) {
          case "nodes":
            return this._getNodeIndex(nN);
          case "animations":
            return this._getAnimationIndex(nN);
          case "cameras":
            return this._getCameraIndex(nN);
          case "materials":
            return this._getMaterialIndex(nN);
          case "meshes": {
            const NN = this._getNodeIndex(nN);
            return void 0 === NN ? void 0 : this._nodes[NN]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(nN)?.index;
          case "images": {
            const NN = this._materialExporter.getTextureInfo(nN)?.index;
            if (void 0 === NN) return;
            const eN = this._textures[NN];
            for (const nN of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const NN = eN?.extensions?.[nN]?.source;
              if ("number" === typeof NN) return NN
            }
            return eN?.source
          }
          case "samplers": {
            const NN = this._materialExporter.getTextureInfo(nN)?.index;
            return void 0 === NN ? void 0 : this._textures[NN]?.sampler
          }
          case "skins": {
            const NN = this._skinMap.get(nN),
              eN = NN ? this._skins.indexOf(NN) : -1;
            return eN >= 0 ? eN : void 0
          }
          case "scenes":
            return nN === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(NN, nN, eN) {
        const tN = this._nodes[NN];
        if (!tN) throw new Error(`Cannot write ${nN}: glTF node ${NN} does not exist.`);
        tN.extensions || (tN.extensions = {}), tN.extensions[nN] = eN
      }
      _shouldExportNode(NN) {
        let nN = this._shouldExportNodeMap.get(NN);
        return void 0 === nN && (nN = this._options.shouldExportNode(NN), this._shouldExportNodeMap.set(NN, nN)), nN
      }
      async _exportNodesAsync(NN, nN) {
        const eN = new Array;
        this._exportBuffers(NN, nN);
        for (const tN of NN) await this._exportNodeAsync(tN, eN, nN);
        return eN
      }
      _collectBuffers(NN, nN, eN, tN, ON) {
        if (this._shouldExportNode(NN) && NN instanceof dN.d && NN.geometry) {
          const VN = NN.geometry.getVertexBuffers();
          if (VN)
            for (const tN in VN) {
              if (!ae(tN)) continue;
              const uN = VN[tN];
              ON.setHasVertexColorAlpha(uN, NN.hasVertexAlpha);
              const KN = uN._buffer,
                HN = nN.get(KN) || [];
              nN.set(KN, HN), -1 === HN.indexOf(uN) && HN.push(uN);
              const FN = eN.get(uN) || [];
              eN.set(uN, FN), -1 === FN.indexOf(NN) && FN.push(NN)
            }
          const uN = NN.morphTargetManager;
          if (uN)
            for (let nN = 0; nN < uN.numTargets; nN++) {
              const eN = uN.getTarget(nN),
                ON = tN.get(eN) || [];
              tN.set(eN, ON), -1 === ON.indexOf(NN) && ON.push(NN)
            }
        }
        for (const VN of NN.getChildren()) this._collectBuffers(VN, nN, eN, tN, ON)
      }
      _exportBuffers(NN, nN) {
        const eN = new Map,
          tN = new Map,
          ON = new Map;
        for (const KN of NN) this._collectBuffers(KN, eN, tN, ON, nN);
        const VN = Array.from(eN.keys());
        for (const KN of VN) {
          const NN = KN.getData();
          if (!NN) throw new Error("Buffer data is not available");
          const ON = eN.get(KN);
          if (!ON) continue;
          const VN = ON[0].byteStride;
          if (ON.some((NN => NN.byteStride !== VN))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const uN = Ae(NN).slice();
          for (const nN of ON) {
            const NN = tN.get(nN),
              {
                byteOffset: eN,
                byteStride: ON,
                componentCount: VN,
                type: KN,
                count: HN,
                normalized: FN,
                kind: rN
              } = le(nN, NN);
            switch (rN) {
              case fN.d.NormalKind:
              case fN.d.TangentKind:
                (0, Me.k)(uN, eN, ON, VN, KN, HN, FN, (NN => {
                  const nN = Math.sqrt(NN[0] * NN[0] + NN[1] * NN[1] + NN[2] * NN[2]);
                  if (nN > 0) {
                    const eN = 1 / nN;
                    NN[0] *= eN, NN[1] *= eN, NN[2] *= eN
                  }
                }));
                break;
              case fN.d.ColorKind: {
                const nN = NN.filter((NN => NN.material instanceof Ht.StandardMaterial || null == NN.material)).length;
                if (0 == nN) break;
                if (nN != NN.length) {
                  GN.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                KN == fN.d.UNSIGNED_BYTE && GN.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const tN = new TN.Color3,
                  rN = new TN.c,
                  dN = this._babylonScene.zB().useExactSrgbConversions;
                (0, Me.k)(uN, eN, ON, VN, KN, HN, FN, (NN => {
                  3 === NN.length ? (tN.Br(NN, 0), tN.toLinearSpaceToRef(tN, dN), tN.toArray(NN, 0)) : (rN.Br(NN, 0), rN.toLinearSpaceToRef(rN, dN), rN.toArray(NN, 0))
                }))
              }
            }
          }
          if (nN.convertToRightHanded) {
            for (const NN of ON) {
              const nN = tN.get(NN),
                {
                  byteOffset: eN,
                  byteStride: ON,
                  componentCount: VN,
                  type: KN,
                  count: HN,
                  normalized: FN,
                  kind: rN
                } = le(NN, nN);
              switch (rN) {
                case fN.d.PositionKind:
                case fN.d.NormalKind:
                case fN.d.TangentKind:
                  (0, Me.k)(uN, eN, ON, VN, KN, HN, FN, (NN => {
                    NN[0] = -NN[0]
                  }))
              }
            }
            nN.convertedToRightHandedBuffers.set(KN, uN)
          }
          const HN = this._bufferManager.createBufferView(uN, VN);
          nN.setVertexBufferView(KN, HN);
          const FN = new Map;
          for (const nN of ON) {
            const NN = tN.get(nN),
              {
                kind: eN,
                totalVertices: ON
              } = le(nN, NN);
            switch (eN) {
              case fN.d.MatricesIndicesKind:
              case fN.d.MatricesIndicesExtraKind:
                if (nN.type == fN.d.FLOAT) {
                  const NN = nN.getFloatData(ON);
                  null !== NN && FN.set(nN, NN)
                }
            }
          }
          0 !== FN.size && GN.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const rN = Array.from(FN.keys());
          for (const eN of rN) {
            const NN = FN.get(eN);
            if (!NN) continue;
            const tN = NN.some((NN => NN >= 256)),
              ON = new(tN ? Uint16Array : Uint8Array)(NN.length);
            for (let nN = 0; nN < NN.length; nN++) ON[nN] = NN[nN];
            const VN = this._bufferManager.createBufferView(ON, 4 * (tN ? 2 : 1));
            nN.setRemappedBufferView(KN, eN, VN)
          }
        }
        const uN = Array.from(ON.keys());
        for (const KN of uN) {
          const NN = ON.get(KN);
          if (!NN) continue;
          const eN = jt(KN, NN[0], this._bufferManager, this._bufferViews, this._accessors, nN.convertToRightHanded);
          for (const tN of NN) nN.bindMorphDataToMesh(tN, eN)
        }
      }
      async _exportNodeAsync(NN, nN, eN) {
        let tN = this._nodeMap.get(NN);
        if (void 0 !== tN) return void(nN.includes(tN) || nN.push(tN));
        const ON = await this._createNodeAsync(NN, eN);
        if (ON) {
          tN = this._nodes.length, this._nodes.push(ON), this._nodeMap.set(NN, tN), eN.pushExportedNode(NN), nN.push(tN);
          const VN = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            uN = [];
          this._babylonScene.animationGroups.length || (Bt._CreateMorphTargetAnimationFromMorphTargetAnimations(NN, VN, uN, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, eN.convertToRightHanded, this._options.shouldExportAnimation), NN.animations.length && Bt._CreateNodeAnimationFromNodeAnimations(NN, VN, uN, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, eN.convertToRightHanded, this._options.shouldExportAnimation)), VN.channels.length && VN.samplers.length && this._animations.push(VN), uN.forEach((NN => {
            NN.channels.length && NN.samplers.length && this._animations.push(NN)
          }))
        }
        const VN = ON ? [] : nN;
        for (const uN of NN.getChildren()) await this._exportNodeAsync(uN, VN, eN);
        ON && VN.length && (ON.children = VN)
      }
      async _createNodeAsync(NN, nN) {
        if (!this._shouldExportNode(NN)) return null;
        const eN = {};
        if (NN.name && (eN.name = NN.name), NN.metadata) {
          const nN = this._options.metadataSelector(NN.metadata);
          nN && (eN.extras = nN)
        }
        if (NN instanceof rN.c && (this._setNodeTransformation(eN, NN, nN.convertToRightHanded), NN instanceof dN.d)) {
          const tN = NN instanceof LN.c ? NN.LfN : NN;
          if (tN.vy && tN.vy.length > 0 && (eN.mesh = await this._exportMeshAsync(tN, nN)), NN.skeleton) {
            const nN = this._skinMap.get(NN.skeleton);
            void 0 !== nN && (void 0 === this._nodesSkinMap.get(nN) && this._nodesSkinMap.set(nN, []), this._nodesSkinMap.get(nN)?.push(eN))
          }
        }
        if (NN instanceof De.f) {
          const tN = this._camerasMap.get(NN);
          if (tN) {
            void 0 === this._nodesCameraMap.get(tN) && this._nodesCameraMap.set(tN, []), this._setCameraTransformation(eN, NN, nN.convertToRightHanded);
            const ON = NN.parent;
            if (null !== ON && qe(NN, ON)) {
              const NN = this._nodeMap.get(ON);
              if (void 0 !== NN) {
                const nN = this._nodes[NN];
                return ze(eN, nN), this._nodesCameraMap.get(tN)?.push(nN), null
              }
            }
            this._nodesCameraMap.get(tN)?.push(eN)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", eN, NN, this._nodeMap, nN.convertToRightHanded) ? eN : (GN.c.Warn(`Not exporting node ${NN.name}`), null)
      }
      _exportIndices(NN, nN, eN, tN, ON, uN, KN, HN, FN) {
        let fN = null;
        FN.mode = function(NN) {
          switch (NN) {
            case VN.c.TriangleFillMode:
              return 4;
            case VN.c.TriangleStripDrawMode:
              return 5;
            case VN.c.TriangleFanDrawMode:
              return 6;
            case VN.c.PointListDrawMode:
            case VN.c.PointFillMode:
              return 0;
            case VN.c.LineLoopDrawMode:
              return 2;
            case VN.c.LineListDrawMode:
              return 1;
            case VN.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${NN}`)
        }(uN);
        const rN = KN !== VN.c.CounterClockWiseSideOrientation && function(NN) {
          switch (NN) {
            case VN.c.TriangleFillMode:
            case VN.c.TriangleStripDrawMode:
            case VN.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(uN);
        if (rN) {
          if (uN === VN.c.TriangleStripDrawMode || uN === VN.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const KN = nN ? new Uint32Array(tN) : new Uint16Array(tN);
          if (NN)
            for (let nN = 0; nN + 2 < tN; nN += 3) KN[nN] = NN[eN + nN] + ON, KN[nN + 1] = NN[eN + nN + 2] + ON, KN[nN + 2] = NN[eN + nN + 1] + ON;
          else
            for (let NN = 0; NN + 2 < tN; NN += 3) KN[NN] = NN, KN[NN + 1] = NN + 2, KN[NN + 2] = NN + 1;
          fN = KN
        } else if (NN && 0 !== ON) {
          const VN = nN ? new Uint32Array(tN) : new Uint16Array(tN);
          for (let nN = 0; nN < tN; nN++) VN[nN] = NN[eN + nN] + ON;
          fN = VN
        } else NN && (fN = function(NN, nN, eN, tN) {
          let ON = NN;
          return 0 === nN && eN === NN.length || (ON = Array.isArray(NN) ? NN.slice(nN, nN + eN) : NN.subarray(nN, nN + eN)), ON instanceof Int32Array ? new Uint32Array(ON.buffer, ON.byteOffset, ON.length) : Array.isArray(ON) ? tN ? new Uint32Array(ON) : new Uint16Array(ON) : ON
        }(NN, eN, tN, nN));
        if (fN) {
          let VN = HN.getIndicesAccessor(NN, eN, tN, ON, rN);
          if (void 0 === VN) {
            const uN = this._bufferManager.createBufferView(fN),
              KN = nN ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(uN, "SCALAR", KN, tN, 0)), VN = this._accessors.length - 1, HN.setIndicesAccessor(NN, eN, tN, ON, rN, VN)
          }
          FN.indices = VN
        }
      }
      _exportVertexBuffer(NN, nN, eN, tN, ON, VN) {
        const uN = NN.getKind();
        if (!ae(uN)) return;
        if (uN.startsWith("uv") && !this._options.exportUnusedUVs && (!nN || !this._materialNeedsUVsSet.has(nN))) return;
        let KN = ON.getVertexAccessor(NN, eN, tN);
        if (void 0 === KN) {
          const nN = ON.convertedToRightHandedBuffers.get(NN._buffer) || NN._buffer.getData(),
            VN = uN === fN.d.PositionKind ? function(NN, nN, eN, tN) {
              const {
                byteOffset: ON,
                byteStride: VN,
                type: uN,
                normalized: KN
              } = nN, HN = nN.getSize(), FN = new Array(HN).fill(1 / 0), fN = new Array(HN).fill(-1 / 0);
              return (0, Me.k)(NN, ON + eN * VN, VN, HN, uN, tN * HN, KN, (NN => {
                for (let nN = 0; nN < HN; nN++) FN[nN] = Math.min(FN[nN], NN[nN]), fN[nN] = Math.max(fN[nN], NN[nN])
              })), {
                min: FN,
                max: fN
              }
            }(nN, NN, eN, tN) : void 0,
            HN = (uN === fN.d.MatricesIndicesKind || uN === fN.d.MatricesIndicesExtraKind) && NN.type === fN.d.FLOAT,
            FN = HN ? fN.d.UNSIGNED_BYTE : NN.type,
            rN = HN ? void 0 : NN.normalized,
            dN = HN ? ON.getRemappedBufferView(NN._buffer, NN) : ON.getVertexBufferView(NN._buffer),
            LN = NN.byteOffset + eN * NN.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(dN, function(NN, nN) {
            if (NN == fN.d.ColorKind) return nN ? "VEC4" : "VEC3";
            switch (NN) {
              case fN.d.PositionKind:
              case fN.d.NormalKind:
                return "VEC3";
              case fN.d.TangentKind:
              case fN.d.MatricesIndicesKind:
              case fN.d.MatricesIndicesExtraKind:
              case fN.d.MatricesWeightsKind:
              case fN.d.MatricesWeightsExtraKind:
                return "VEC4";
              case fN.d.UVKind:
              case fN.d.UV2Kind:
              case fN.d.UV3Kind:
              case fN.d.UV4Kind:
              case fN.d.UV5Kind:
              case fN.d.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${NN}`)
          }(uN, ON.hasVertexColorAlpha(NN)), FN, tN, LN, VN, rN)), KN = this._accessors.length - 1, ON.setVertexAccessor(NN, eN, tN, KN)
        }
        VN.attributes[function(NN) {
          switch (NN) {
            case fN.d.PositionKind:
              return "POSITION";
            case fN.d.NormalKind:
              return "NORMAL";
            case fN.d.TangentKind:
              return "TANGENT";
            case fN.d.ColorKind:
              return "COLOR_0";
            case fN.d.UVKind:
              return "TEXCOORD_0";
            case fN.d.UV2Kind:
              return "TEXCOORD_1";
            case fN.d.UV3Kind:
              return "TEXCOORD_2";
            case fN.d.UV4Kind:
              return "TEXCOORD_3";
            case fN.d.UV5Kind:
              return "TEXCOORD_4";
            case fN.d.UV6Kind:
              return "TEXCOORD_5";
            case fN.d.MatricesIndicesKind:
              return "JOINTS_0";
            case fN.d.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case fN.d.MatricesWeightsKind:
              return "WEIGHTS_0";
            case fN.d.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${NN}`)
        }(uN)] = KN
      }
      async _exportMaterialAsync(NN, nN, eN, tN) {
        let ON = this._materialMap.get(NN);
        if (void 0 === ON) {
          const tN = nN && Object.keys(nN).some((NN => NN.startsWith("uv")));
          if ((NN = NN instanceof Kt.b ? NN.BtN[eN.materialIndex] : NN) instanceof Jn) ON = await this._materialExporter.exportPBRMaterialAsync(NN, tN);
          else if (NN instanceof Ht.StandardMaterial) ON = await this._materialExporter.exportStandardMaterialAsync(NN, tN);
          else {
            if (!(NN instanceof ne)) return void GN.c.Warn(`Unsupported material '${NN.name}' with type ${NN.getClassName()}`);
            ON = await this._materialExporter.exportOpenPBRMaterialAsync(NN, tN)
          }
          this._materialMap.set(NN, ON)
        }
        tN.material = ON
      }
      async _exportMeshAsync(NN, nN) {
        let eN = nN.getMesh(NN);
        if (void 0 !== eN) return eN;
        const tN = {
          primitives: []
        };
        eN = this._meshes.length, this._meshes.push(tN), nN.setMesh(NN, eN);
        const ON = NN.isUnIndexed ? null : NN.WuN(),
          uN = NN.geometry?.getVertexBuffers(),
          KN = nN.getMorphTargetsFromMesh(NN),
          HN = NN instanceof Tt.e,
          FN = NN instanceof Dt,
          fN = NN.vy;
        if (uN && fN && fN.length > 0)
          for (const rN of fN) {
            const eN = {
                attributes: {}
              },
              fN = rN.ej() || this._babylonScene.defaultMaterial;
            if (FN) {
              const nN = {
                  name: fN.name
                },
                tN = NN,
                ON = TN.Color3.White(),
                VN = tN.material?.alpha ?? 1,
                uN = tN.greasedLineMaterial?.color ?? ON;
              (!uN.equalsWithEpsilon(ON, pe.e) || VN < 1) && (nN.pbrMetallicRoughness = {
                baseColorFactor: [...uN.muN(), VN]
              }), this._materials.push(nN), eN.material = this._materials.length - 1
            } else if (HN) {
              const nN = {
                  name: fN.name
                },
                tN = NN;
              (!tN.color.equalsWithEpsilon(TN.Color3.White(), pe.e) || tN.alpha < 1) && (nN.pbrMetallicRoughness = {
                baseColorFactor: [...tN.color.muN(), tN.alpha]
              }), this._materials.push(nN), eN.material = this._materials.length - 1
            } else await this._exportMaterialAsync(fN, uN, rN, eN);
            const dN = HN || FN ? VN.c.LineListDrawMode : NN.overrideRenderingFillMode ?? fN.fillMode;
            let LN = fN._getEffectiveOrientation(NN);
            nN.wasAddedByNoopNode && !NN.UW().useRightHandedSystem && (LN = LN === VN.c.ClockWiseSideOrientation ? VN.c.CounterClockWiseSideOrientation : VN.c.ClockWiseSideOrientation), this._exportIndices(ON, ON ? (0, Me.d)(ON, rN.indexCount, rN.indexStart, rN.verticesStart) : rN.verticesCount > 65535, ON ? rN.indexStart : rN.verticesStart, ON ? rN.indexCount : rN.verticesCount, -rN.verticesStart, dN, LN, nN, eN);
            for (const NN of Object.values(uN)) this._exportVertexBuffer(NN, fN, rN.verticesStart, rN.verticesCount, nN, eN);
            if (KN) {
              eN.targets = [];
              for (const NN of KN) eN.targets.push(NN.attributes)
            }
            tN.primitives.push(eN), this._extensionsPostExportMeshPrimitive(eN)
          }
        if (KN) {
          tN.weights = [], tN.extras || (tN.extras = {}), tN.extras.targetNames = [];
          for (const NN of KN) tN.weights.push(NN.influence), tN.extras.targetNames.push(NN.name)
        }
        return eN
      }
    }
    vt._ExtensionNames = new Array, vt._ExtensionFactories = {}, vt._ExtensionOrders = {};
    class It {
      static async GLTFAsync(NN, nN, eN) {
        eN && eN.exportWithoutWaitingForScene || await NN.whenReadyAsync();
        const tN = new vt(NN, eN),
          ON = await tN.generateGLTFAsync(nN.replace(/\.[^/.]+$/, ""));
        return tN.dispose(), ON
      }
      static async GLBAsync(NN, nN, eN) {
        eN && eN.exportWithoutWaitingForScene || await NN.whenReadyAsync();
        const tN = new vt(NN, eN),
          ON = await tN.generateGLBAsync(nN.replace(/\.[^/.]+$/, ""));
        return tN.dispose(), ON
      }
    }
    const St = "EXT_mesh_gpu_instancing";

    function kt(NN, nN) {
      const eN = new Float32Array(3 * nN);
      for (let tN = 0; tN < nN; tN++) eN[3 * tN + 0] = NN[4 * tN + 0], eN[3 * tN + 1] = NN[4 * tN + 1], eN[3 * tN + 2] = NN[4 * tN + 2];
      return eN
    }
    class Ut {
      constructor(NN) {
        this.name = St, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(NN, nN, eN, tN, ON, VN) {
        return await new Promise((NN => {
          if (nN && eN instanceof Zt.c && eN.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const NN = IN.q.Zero(),
              tN = IN.f.Identity(),
              uN = IN.q.One(),
              KN = eN.thinInstanceGetWorldMatrices(),
              HN = IN.m.AB[2],
              FN = IN.m.Quaternion[1],
              fN = IN.m.AB[3];
            let rN = !1,
              dN = !1,
              LN = !1;
            const BN = new Float32Array(3 * eN.WeN),
              jN = new Float32Array(4 * eN.WeN),
              TN = new Float32Array(3 * eN.WeN);
            let hN = 0;
            for (const nN of KN) nN.decompose(fN, FN, HN), ON && (Ee(HN), me(FN)), BN.set(HN.muN(), 3 * hN), jN.set(FN.normalize().muN(), 4 * hN), TN.set(fN.muN(), 3 * hN), rN = rN || !HN.equalsWithEpsilon(NN), dN = dN || !FN.equalsWithEpsilon(tN), LN = LN || !fN.equalsWithEpsilon(uN), hN++;
            const RN = {
              attributes: {}
            };
            rN && (RN.attributes.TRANSLATION = this._buildAccessor(BN, "VEC3", eN.WeN, VN)), dN && (RN.attributes.ROTATION = this._buildAccessor(jN, "VEC4", eN.WeN, VN)), LN && (RN.attributes.SCALE = this._buildAccessor(TN, "VEC3", eN.WeN, VN));
            let XN = eN._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (XN) {
              const NN = eN.WeN,
                nN = "VEC3";
              eN.hasVertexAlpha && XN.length === 4 * NN ? (this._instanceColorWarned || (GN.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), XN = kt(XN, NN)) : XN.length === 4 * NN && (XN = kt(XN, NN)), XN.length === 3 * NN && (RN.attributes._COLOR_0 = this._buildAccessor(XN, nN, NN, VN))
            }
            nN.extensions = nN.extensions || {}, nN.extensions[St] = RN
          }
          NN(nN)
        }))
      }
      _buildAccessor(NN, nN, eN, tN) {
        const ON = tN.createBufferView(NN),
          VN = tN.createAccessor(ON, nN, 5126, eN);
        return this._exporter._accessors.push(VN), this._exporter._accessors.length - 1
      }
    }
    let Qt = !1;

    function lt() {
      Qt || (Qt = !0, vt.RegisterExtension(St, (NN => new Ut(NN))))
    }
    eN(45240);
    lt();
    var xt = eN(58077);

    function Pt(NN, nN, eN, tN) {
      const ON = NN;
      let VN = null,
        uN = null,
        KN = null,
        HN = null;
      const FN = {},
        fN = nN.find((NN => "POSITION" === NN.dracoName));
      if (!fN) throw new Error("Draco: Missing position attribute for encoding.");
      if (!eN) {
        const NN = fN.data.length / fN.size;
        eN = new(NN > 65535 ? Uint32Array : Uint16Array)(NN);
        for (let nN = 0; nN < NN; nN++) eN[nN] = nN
      }
      try {
        VN = new ON.Encoder, uN = new ON.MeshBuilder, KN = new ON.Mesh, uN.AddFacesToMesh(KN, eN.length / 3, eN);
        const NN = new Map([
          [Float32Array, (NN, nN, eN, tN, ON, VN) => NN.AddFloatAttribute(nN, eN, tN, ON, VN)],
          [Uint32Array, (NN, nN, eN, tN, ON, VN) => NN.AddUInt32Attribute(nN, eN, tN, ON, VN)],
          [Uint16Array, (NN, nN, eN, tN, ON, VN) => NN.AddUInt16Attribute(nN, eN, tN, ON, VN)],
          [Uint8Array, (NN, nN, eN, tN, ON, VN) => NN.AddUInt8Attribute(nN, eN, tN, ON, VN)],
          [Int32Array, (NN, nN, eN, tN, ON, VN) => NN.AddInt32Attribute(nN, eN, tN, ON, VN)],
          [Int16Array, (NN, nN, eN, tN, ON, VN) => NN.AddInt16Attribute(nN, eN, tN, ON, VN)],
          [Int8Array, (NN, nN, eN, tN, ON, VN) => NN.AddInt8Attribute(nN, eN, tN, ON, VN)]
        ]);
        for (const eN of nN) {
          eN.data instanceof Uint8ClampedArray && (eN.data = new Uint8Array(eN.data));
          const nN = NN.get(eN.data.constructor),
            HN = eN.data.length / eN.size;
          FN[eN.kind] = nN(uN, KN, ON[eN.dracoName], HN, eN.size, eN.data), tN.quantizationBits && tN.quantizationBits[eN.dracoName] && VN.SetAttributeQuantization(ON[eN.dracoName], tN.quantizationBits[eN.dracoName])
        }
        tN.method && VN.SetEncodingMethod(ON[tN.method]), void 0 !== tN.encodeSpeed && void 0 !== tN.decodeSpeed && VN.SetSpeedOptions(tN.encodeSpeed, tN.decodeSpeed), HN = new ON.DracoInt8Array;
        const fN = VN.EncodeMeshToDracoBuffer(KN, HN);
        if (fN <= 0) throw new Error("Draco: Failed to encode.");
        const rN = new Int8Array(fN);
        for (let nN = 0; nN < fN; nN++) rN[nN] = HN.GetValue(nN);
        return {
          data: rN,
          attributeIds: FN
        }
      } finally {
        KN && ON.destroy(KN), uN && ON.destroy(uN), VN && ON.destroy(VN), HN && ON.destroy(HN)
      }
    }

    function Et() {
      let NN;
      onmessage = nN => {
        const eN = nN.data;
        switch (eN.id) {
          case "init": {
            eN.url && importScripts(eN.url);
            const nN = eN.wasmBinary ? {
              wasmBinary: eN.wasmBinary
            } : {};
            NN = DracoEncoderModule(nN), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!NN) throw new Error("Draco: Encoder module is not available.");
            NN.then((NN => {
              const nN = Pt(NN, eN.attributes, eN.indices, eN.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: nN
              }, nN ? [nN.data.buffer] : void 0)
            })).catch((NN => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: NN.message
              })
            }))
        }
      }
    }
    class mt {
      constructor(NN) {
        if (NN.workerPool) return void(this._workerPoolPromise = Promise.resolve(NN.workerPool));
        const nN = NN.wasmBinary,
          eN = NN.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          tN = eN && "function" === typeof Worker && "function" === typeof URL,
          ON = tN || !NN.jsModule,
          VN = NN.wasmUrl && NN.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: ON ? Zn.l.GetBabylonScriptURL(NN.wasmUrl, !0) : "",
            wasmBinaryPromise: nN ? Promise.resolve(nN) : Zn.l.LoadFileAsync(Zn.l.GetBabylonScriptURL(NN.wasmBinaryUrl, !0))
          } : {
            url: ON ? Zn.l.GetBabylonScriptURL(NN.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        tN ? this._workerPoolPromise = VN.wasmBinaryPromise.then((NN => {
          const nN = this._getWorkerContent(),
            tN = URL.createObjectURL(new Blob([nN], {
              type: "application/javascript"
            }));
          return new xt.d(eN, (() => async function(NN, nN, eN) {
            return await new Promise(((tN, ON) => {
              const VN = nN => {
                  NN.removeEventListener("error", VN), NN.removeEventListener("message", uN), ON(nN)
                },
                uN = nN => {
                  "initDone" === nN.data.id && (NN.removeEventListener("error", VN), NN.removeEventListener("message", uN), tN(NN))
                };
              if (NN.addEventListener("error", VN), NN.addEventListener("message", uN), nN) {
                const tN = nN.slice(0);
                NN.postMessage({
                  id: "init",
                  url: eN,
                  wasmBinary: tN
                }, [tN])
              } else NN.postMessage({
                id: "init",
                url: eN
              })
            }))
          }(new Worker(tN), NN, VN.url)))
        })) : this._modulePromise = VN.wasmBinaryPromise.then((async nN => {
          if (!this._isModuleAvailable() && !NN.jsModule) {
            if (!VN.url) throw new Error("Draco codec module is not available");
            await Zn.l.LoadBabylonScriptAsync(VN.url)
          }
          return await this._createModuleAsync(nN, NN.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((NN => {
          NN.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Wt() {
      const NN = NN => !!NN && "object" === typeof NN;
      for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
      return eN.reduce(((nN, eN) => {
        const tN = Object.keys(eN);
        for (const ON of tN) {
          const tN = nN[ON],
            VN = eN[ON];
          Array.isArray(tN) && Array.isArray(VN) ? nN[ON] = tN.concat(VN) : NN(tN) && NN(VN) ? nN[ON] = Wt(tN, VN) : nN[ON] = VN
        }
        return nN
      }), {})
    }

    function zt(NN) {
      return NN === SN.i.PositionKind ? "POSITION" : NN === SN.i.NormalKind ? "NORMAL" : NN === SN.i.ColorKind ? "COLOR" : NN.startsWith(SN.i.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const qt = {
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
    class At extends mt {
      static get DefaultAvailable() {
        return !!((NN = At.DefaultConfiguration).wasmUrl && (NN.wasmBinary || NN.wasmBinaryUrl) && "object" === typeof WebAssembly || NN.fallbackUrl);
        var NN
      }
      static get Default() {
        return At._Default ?? (At._Default = new At), At._Default
      }
      static ResetDefault(NN) {
        At._Default && (NN || At._Default.dispose(), At._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(NN, nN) {
        return {
          module: await (nN || DracoEncoderModule)({
            wasmBinary: NN
          })
        }
      }
      _getWorkerContent() {
        return `${Pt}(${Et})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : At.DefaultConfiguration)
      }
      async _encodeAsync(NN, nN, eN) {
        const tN = eN ? Wt(qt, eN) : qt;
        if (this._workerPoolPromise) {
          const eN = await this._workerPoolPromise;
          return await new Promise(((ON, VN) => {
            eN.push(((eN, uN) => {
              const KN = NN => {
                  eN.removeEventListener("error", KN), eN.removeEventListener("message", HN), VN(NN), uN()
                },
                HN = NN => {
                  "encodeMeshSuccess" === NN.data.id ? (eN.removeEventListener("error", KN), eN.removeEventListener("message", HN), ON(NN.data.encodedMeshData), uN()) : "encodeMeshError" === NN.data.id && (eN.removeEventListener("error", KN), eN.removeEventListener("message", HN), VN(new Error(NN.data.errorMessage)), uN())
                };
              eN.addEventListener("error", KN), eN.addEventListener("message", HN);
              const FN = [];
              for (const nN of NN) FN.push(nN.data.buffer);
              nN && FN.push(nN.buffer), eN.postMessage({
                id: "encodeMesh",
                attributes: NN,
                indices: nN,
                options: tN
              }, FN)
            }))
          }))
        }
        if (this._modulePromise) {
          return Pt((await this._modulePromise).module, NN, nN, tN)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(NN, nN) {
        if (0 == NN.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        NN instanceof Zt.c && NN.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === nN?.method && (GN.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), nN.method = "MESH_SEQUENTIAL_ENCODING");
        const eN = function(NN) {
            let nN = NN.WuN(void 0, !0);
            return !nN || nN instanceof Uint32Array || nN instanceof Uint16Array || (nN = ((0, Me.d)(nN, nN.length) ? Uint32Array : Uint16Array).from(nN)), nN
          }(NN),
          tN = function(NN, nN) {
            const eN = [];
            for (const tN of NN.getVerticesDataKinds()) {
              if (nN?.includes(tN)) {
                if (tN === SN.i.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const ON = NN.getVertexBuffer(tN),
                VN = ON.getSize(),
                uN = (0, Me.v)(ON.getData(), VN, ON.type, ON.byteOffset, ON.byteStride, NN.getTotalVertices(), !0);
              eN.push({
                kind: tN,
                dracoName: zt(tN),
                size: VN,
                data: uN
              })
            }
            return eN
          }(NN, nN?.excludedAttributes);
        return await this._encodeAsync(tN, eN, nN)
      }
    }
    At.DefaultConfiguration = {
      wasmUrl: `${Zn.l._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Zn.l._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Zn.l._DefaultCdnUrl}/draco_encoder.js`
    }, At._Default = null;
    const NO = "KHR_draco_mesh_compression";
    class nO {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(NN) {
        this.name = NO, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === NN.options.meshCompressionMethod && At.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(NN, nN, eN) {
        if (!this.enabled) return;
        if (4 !== NN.mode && 5 !== NN.mode) return void GN.c.Warn("Cannot compress primitive with mode " + NN.mode + ".");
        const tN = [],
          ON = [];
        let VN = null;
        if (void 0 !== NN.indices) {
          const uN = eN[NN.indices],
            KN = nN.getBufferView(uN);
          VN = nN.getData(KN).slice(), tN.push(KN), ON.push(uN)
        }
        const uN = [];
        for (const [fN, rN] of Object.entries(NN.attributes)) {
          const NN = eN[rN],
            VN = nN.getBufferView(NN),
            HN = xe(NN.type),
            FN = (0, Me.v)(nN.getData(VN), HN, NN.componentType, NN.byteOffset || 0, VN.byteStride || (0, Me.r)(NN.componentType) * HN, NN.count, !0);
          uN.push({
            kind: fN,
            dracoName: (KN = fN, "POSITION" === KN ? "POSITION" : "NORMAL" === KN ? "NORMAL" : KN.startsWith("COLOR") ? "COLOR" : KN.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: xe(NN.type),
            data: FN
          }), tN.push(VN), ON.push(NN)
        }
        var KN;
        const HN = {
            method: NN.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          FN = At.Default._encodeAsync(uN, VN, HN).then((eN => {
            const VN = {
                bufferView: -1,
                attributes: eN.attributeIds
              },
              uN = nN.createBufferView(eN.data);
            nN.setBufferView(VN, uN);
            for (const NN of tN) this._bufferViewsUsed.add(NN);
            for (const NN of ON) this._accessorsUsed.add(NN);
            NN.extensions || (NN.extensions = {}), NN.extensions[NO] = VN
          })).catch((NN => {
            GN.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + NN.message)
          }));
        this._encodePromises.push(FN), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(NN) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((nN => {
          NN.getPropertiesWithBufferView(nN).every((NN => this._accessorsUsed.has(NN))) && NN.removeBufferView(nN)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let eO = !1;

    function tO() {
      eO || (eO = !0, vt.RegisterExtension(NO, (NN => new nO(NN))))
    }
    tO();
    var OO = eN(57811);
    const VO = "KHR_lights_punctual",
      uO = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      KO = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      HO = IN.q.Backward();
    class FO {
      constructor(NN) {
        this.name = VO, this.enabled = !0, this.required = !1, this._exporter = NN
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[VO] = this._lights
      }
      async postExportNodeAsync(NN, nN, eN, tN, ON) {
        return await new Promise((VN => {
          if (!(eN instanceof Lt.e)) return void VN(nN);
          const uN = eN.getTypeID() == Lt.e.LIGHTTYPEID_POINTLIGHT ? "point" : eN.getTypeID() == Lt.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : eN.getTypeID() == Lt.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!uN || !(eN instanceof OO.e)) return GN.c.Warn(`${NN}: Light ${eN.name} is not supported in ${VO}`), void VN(nN);
          if (eN.falloffType !== Lt.e.FALLOFF_GLTF && GN.c.Warn(`${NN}: Light falloff for ${eN.name} does not match the ${VO} specification!`), !eN.position.RfN(0, 0, 0)) {
            const NN = IN.m.AB[0].bS(eN.position);
            ON && Ee(NN), nN.translation = NN.muN()
          }
          if ("point" !== uN) {
            const NN = eN.direction.normalizeToRef(IN.m.AB[0]);
            ON && Ee(NN);
            const tN = IN.f.FromUnitVectorsToRef(HO, NN, IN.m.Quaternion[0]);
            IN.f.IsIdentity(tN) || (nN.rotation = tN.muN())
          }
          const KN = {
            type: uN,
            name: eN.name,
            color: eN.diffuse.muN(),
            intensity: eN.intensity,
            range: eN.range
          };
          if (Nt(KN, uO), "spot" === uN) {
            const NN = eN;
            KN.spot = {
              innerConeAngle: NN.innerAngle / 2,
              outerConeAngle: NN.angle / 2
            }, Nt(KN.spot, KO)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(KN);
          const HN = {
              light: this._lights.lights.length - 1
            },
            FN = eN.parent;
          if (FN && qe(eN, FN)) {
            const NN = tN.get(FN);
            if (NN) {
              const eN = this._exporter._nodes[NN];
              return ze(nN, eN), eN.extensions || (eN.extensions = {}), eN.extensions[VO] = HN, void VN(null)
            }
          }
          nN.extensions || (nN.extensions = {}), nN.extensions[VO] = HN, VN(nN)
        }))
      }
    }
    let fO = !1;

    function rO() {
      fO || (fO = !0, vt.RegisterExtension(VO, (NN => new FO(NN))))
    }
    rO();
    const dO = "KHR_interactivity";
    class LO {
      constructor(NN) {
        this._exporter = NN, this.name = dO, this.enabled = !!NN.options.khrInteractivity, this.required = NN.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var NN, nN, eN;
        const tN = this._exporter.options.khrInteractivity;
        if (!tN) return;
        const ON = tN.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: NN => this._exporter._getNodeIndex(NN),
          getAnimationIndex: NN => this._exporter._getAnimationIndex(NN),
          getCameraIndex: NN => this._exporter._getCameraIndex(NN),
          getMaterialIndex: NN => this._exporter._getMaterialIndex(NN),
          getRootIndex: (NN, nN) => this._exporter._getRootIndex(NN, nN),
          setNodeExtension: (NN, nN, eN) => this._exporter._setNodeExtension(NN, nN, eN)
        });
        this._exporter._glTF.extensions[dO] = ON;
        for (const VN of tN.additionalExtensionsUsed)(NN = this._exporter._glTF).extensionsUsed || (NN.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(VN) && this._exporter._glTF.extensionsUsed.push(VN);
        for (const VN of tN.additionalExtensionsRequired)(nN = this._exporter._glTF).extensionsUsed || (nN.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(VN) && this._exporter._glTF.extensionsUsed.push(VN), (eN = this._exporter._glTF).extensionsRequired || (eN.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(VN) && this._exporter._glTF.extensionsRequired.push(VN)
      }
    }
    let BO = !1;

    function jO() {
      BO || (BO = !0, vt.RegisterExtension(dO, (NN => new LO(NN)), 200))
    }
    jO();
    const TO = "EXT_lights_area",
      hO = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      RO = {
        aspect: 1
      },
      XO = IN.q.Backward();
    class YO {
      constructor(NN) {
        this.name = TO, this.enabled = !0, this.required = !1, this._exporter = NN
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[TO] = this._lights
      }
      async postExportNodeAsync(NN, nN, eN, tN, ON) {
        return await new Promise((VN => {
          if (!(eN instanceof Lt.e)) return void VN(nN);
          const uN = eN.getTypeID() == Lt.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!uN) return GN.c.Warn(`${NN}: Light ${eN.name} is not supported in ${TO}`), void VN(nN);
          const KN = eN;
          if (KN.falloffType !== Lt.e.FALLOFF_GLTF && GN.c.Warn(`${NN}: Light falloff for ${eN.name} does not match the ${TO} specification!`), !KN.position.RfN(0, 0, 0)) {
            const NN = IN.m.AB[0].bS(KN.position);
            ON && Ee(NN), nN.translation = NN.muN()
          }
          const HN = IN.q.Forward();
          ON && Ee(HN);
          const FN = IN.f.FromUnitVectorsToRef(XO, HN, IN.m.Quaternion[0]);
          IN.f.IsIdentity(FN) || (nN.rotation = FN.muN());
          const fN = {
            type: uN,
            name: KN.name,
            color: KN.diffuse.muN(),
            intensity: KN.intensity,
            size: KN.height,
            rect: {
              aspect: KN.width / KN.height
            }
          };
          Nt(fN, hO), fN.rect && Nt(fN.rect, RO), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(fN);
          const rN = {
              light: this._lights.lights.length - 1
            },
            dN = eN.parent;
          if (dN && qe(KN, dN)) {
            const NN = tN.get(dN);
            if (NN) {
              const eN = this._exporter._nodes[NN];
              return ze(nN, eN), eN.extensions || (eN.extensions = {}), eN.extensions[TO] = rN, void VN(null)
            }
          }
          nN.extensions || (nN.extensions = {}), nN.extensions[TO] = rN, VN(nN)
        }))
      }
    }
    let gO = !1;

    function JO() {
      gO || (gO = !0, vt.RegisterExtension(TO, (NN => new YO(NN))))
    }
    JO();
    const iO = "KHR_materials_anisotropy";
    class wO {
      constructor(NN) {
        this.name = iO, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof Jn) {
          if (eN.anisotropy.isEnabled && !eN.anisotropy.legacy) return eN.anisotropy.texture && tN.push(eN.anisotropy.texture), tN
        } else if (eN instanceof ne && eN.specularRoughnessAnisotropy > 0) {
          const NN = function(NN) {
            const nN = NN.specularRoughnessAnisotropyTexture,
              eN = NN.geometryTangentTexture;
            return `${nN&&nN.getInternalTexture()?nN.getInternalTexture().uniqueId:"NoStrength"}_${eN&&eN.getInternalTexture()?eN.getInternalTexture().uniqueId:"NoTangent"}`
          }(eN);
          if (this._anisoTexturesMap[NN]) tN.push(this._anisoTexturesMap[NN]);
          else {
            const nN = await async function(NN) {
              const nN = NN.UW(),
                eN = NN.specularRoughnessAnisotropyTexture,
                tN = NN.geometryTangentTexture;
              return eN || tN ? await Fe("AnisotropyTexture", de(tN ? fe(tN, 0) : re(1), tN ? fe(tN, 1) : re(0), eN ? fe(eN, 0) : re(1)), nN) : null
            }(eN);
            nN && (tN.push(nN), this._anisoTexturesMap[NN] = nN)
          }
          return tN
        }
        return []
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          var tN;
          if (eN instanceof Jn) {
            if (!eN.anisotropy.isEnabled || eN.anisotropy.legacy) return void NN(nN);
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const tN = this._exporter._materialExporter.getTextureInfo(eN.anisotropy.texture),
              ON = {
                anisotropyStrength: eN.anisotropy.intensity,
                anisotropyRotation: eN.anisotropy.angle,
                anisotropyTexture: tN ?? void 0
              };
            null !== ON.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[iO] = ON
          } else if (eN instanceof ne && eN.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            let ON = eN.specularRoughnessTexture;
            eN._useRoughnessFromMetallicTextureGreen && (ON = eN.baseMetalnessTexture);
            const VN = this._anisoTexturesMap[eN.id];
            if (!ON && !VN) {
              let tN = eN.specularRoughness,
                ON = eN.specularRoughnessAnisotropy;
              if (!eN._useGltfStyleAnisotropy) {
                const NN = function(NN, nN) {
                  const eN = NN * NN,
                    tN = eN * Math.sqrt(2 / (1 + (1 - nN) * (1 - nN))),
                    ON = (1 - nN) * tN;
                  return {
                    newBaseRoughness: Math.sqrt(ON),
                    newAnisotropyStrength: Math.min(Math.sqrt((tN - eN) / Math.max(1 - eN, 1e-4)), 1)
                  }
                }(eN.specularRoughness, eN.specularRoughnessAnisotropy);
                tN = NN.newBaseRoughness, ON = NN.newAnisotropyStrength
              }
              nN.pbrMetallicRoughness && (nN.pbrMetallicRoughness.roughnessFactor = tN);
              const VN = {
                anisotropyStrength: ON,
                anisotropyRotation: eN.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return nN.extensions[iO] = VN, NN(nN)
            }
            const uN = VN ? this._exporter._materialExporter.getTextureInfo(VN) : null,
              KN = {
                anisotropyStrength: eN.specularRoughnessAnisotropy,
                anisotropyRotation: eN.geometryTangentAngle,
                anisotropyTexture: uN || void 0,
                extensions: {}
              };
            eN._useGltfStyleAnisotropy || (nN.extensions.KHR_materials_openpbr = {}, (tN = this._exporter._glTF).extensionsUsed || (tN.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[iO] = KN
          }
          NN(nN)
        }))
      }
    }
    let ZO = !1;

    function bO() {
      ZO || (ZO = !0, vt.RegisterExtension(iO, (NN => new wO(NN))))
    }
    bO();
    const GO = "KHR_materials_clearcoat";

    function sO(NN, nN) {
      const eN = new cN.d(nN.name, nN.UW());
      return eN._texture = NN, eN.coordinatesIndex = nN.coordinatesIndex, nN instanceof cN.d && (eN.uOffset = nN.uOffset, eN.vOffset = nN.vOffset, eN.uScale = nN.uScale, eN.vScale = nN.vScale, eN.wAng = nN.wAng), eN.wrapU = nN.wrapU, eN.wrapV = nN.wrapV, eN
    }
    class cO {
      constructor(NN) {
        this.name = GO, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = NN
      }
      dispose() {
        for (const NN of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[NN].dispose()
        }
        this._mergedTexturesMap = {};
        for (const NN of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[NN].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof Jn) {
          if (eN.clearCoat.isEnabled) return eN.clearCoat.texture && tN.push(eN.clearCoat.texture), !eN.clearCoat.useRoughnessFromMainTexture && eN.clearCoat.textureRoughness && tN.push(eN.clearCoat.textureRoughness), eN.clearCoat.bumpTexture && tN.push(eN.clearCoat.bumpTexture), tN
        } else if (eN instanceof ne && eN.coatWeight > 0) {
          let NN = !1;
          if (eN.coatWeightTexture ? eN.coatRoughnessTexture ? eN._useCoatRoughnessFromGreenChannel && eN.coatWeightTexture.getInternalTexture() === eN.coatRoughnessTexture.getInternalTexture() ? (tN.push(eN.coatWeightTexture), tN.push(eN.coatRoughnessTexture)) : NN = !0 : tN.push(eN.coatWeightTexture) : eN.coatRoughnessTexture && (eN._useCoatRoughnessFromGreenChannel ? tN.push(eN.coatRoughnessTexture) : NN = !0), NN) {
            const NN = function(NN) {
              const nN = NN.coatWeightTexture,
                eN = nN && nN.getInternalTexture() ? nN.getInternalTexture().uniqueId : "NoCoat",
                tN = NN.coatRoughnessTexture;
              return `${eN}_${tN&&tN.getInternalTexture()?tN.getInternalTexture().uniqueId:"NoRoughness"}`
            }(eN);
            if (!this._cachedInternalTexturesMap[NN]) {
              const nN = await async function(NN) {
                const nN = NN.UW(),
                  eN = NN.coatWeightTexture,
                  tN = NN.coatRoughnessTexture;
                return eN || tN ? (await Fe("CoatTexture", de(eN ? fe(eN, 0) : re(1), tN ? fe(tN, NN._useCoatRoughnessFromGreenChannel ? 1 : 0) : re(1)), nN)).getInternalTexture() : null
              }(eN);
              nN && (this._cachedInternalTexturesMap[NN] = nN)
            }
            this._cachedInternalTexturesMap[NN] && (eN.coatWeightTexture && (this._mergedTexturesMap[eN.coatWeightTexture.uniqueId] = sO(this._cachedInternalTexturesMap[NN], eN.coatWeightTexture), tN.push(this._mergedTexturesMap[eN.coatWeightTexture.uniqueId])), eN.coatRoughnessTexture && (this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId] = sO(this._cachedInternalTexturesMap[NN], eN.coatRoughnessTexture), tN.push(this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId])))
          }
          return eN.geometryCoatNormalTexture && tN.push(eN.geometryCoatNormalTexture), tN
        }
        return []
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof Jn) {
            if (!eN.clearCoat.isEnabled) return void NN(nN);
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const tN = this._exporter._materialExporter.getTextureInfo(eN.clearCoat.texture);
            let ON;
            ON = eN.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(eN.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(eN.clearCoat.textureRoughness), eN.clearCoat.isTintEnabled && Zn.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${eN.name}`), eN.clearCoat.remapF0OnInterfaceChange && Zn.l.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${eN.name}`);
            const VN = this._exporter._materialExporter.getTextureInfo(eN.clearCoat.bumpTexture),
              uN = {
                clearcoatFactor: eN.clearCoat.intensity,
                clearcoatTexture: tN ?? void 0,
                clearcoatRoughnessFactor: eN.clearCoat.roughness,
                clearcoatRoughnessTexture: ON ?? void 0,
                clearcoatNormalTexture: VN ?? void 0
              };
            null === uN.clearcoatTexture && null === uN.clearcoatRoughnessTexture && null === uN.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[GO] = uN
          } else if (eN instanceof ne) {
            if (0 == eN.coatWeight) return void NN(nN);
            let tN, ON, VN, uN;
            this._wasUsed = !0, nN.extensions = nN.extensions || {}, eN.coatWeightTexture && (tN = this._mergedTexturesMap[eN.coatWeightTexture.uniqueId], ON = this._exporter._materialExporter.getTextureInfo(tN)), eN.coatRoughnessTexture && (VN = this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId], uN = this._exporter._materialExporter.getTextureInfo(VN)), eN.coatColorTexture && Zn.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${eN.name}`);
            const KN = this._exporter._materialExporter.getTextureInfo(eN.geometryCoatNormalTexture),
              HN = {
                clearcoatFactor: eN.coatWeight,
                clearcoatTexture: ON ?? void 0,
                clearcoatRoughnessFactor: eN.coatRoughness,
                clearcoatRoughnessTexture: uN ?? void 0,
                clearcoatNormalTexture: KN ?? void 0
              };
            null === HN.clearcoatTexture && null === HN.clearcoatRoughnessTexture && null === HN.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[GO] = HN
          }
          NN(nN)
        }))
      }
    }
    let oO = !1;

    function yO() {
      oO || (oO = !0, vt.RegisterExtension(GO, (NN => new cO(NN))))
    }
    yO();
    const CO = "KHR_materials_coat";

    function MO(NN) {
      const nN = NN.coatRoughnessAnisotropyTexture,
        eN = NN.geometryCoatTangentTexture;
      return `${nN&&nN.getInternalTexture()?nN.getInternalTexture().uniqueId:"NoStrength"}_${eN&&eN.getInternalTexture()?eN.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function DO(NN, nN) {
      const eN = new cN.d(nN.name, nN.UW());
      return eN._texture = NN, eN.coordinatesIndex = nN.coordinatesIndex, nN instanceof cN.d && (eN.uOffset = nN.uOffset, eN.vOffset = nN.vOffset, eN.uScale = nN.uScale, eN.vScale = nN.vScale, eN.wAng = nN.wAng), eN.wrapU = nN.wrapU, eN.wrapV = nN.wrapV, eN
    }
    class pO {
      constructor(NN) {
        this.name = CO, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = NN
      }
      dispose() {
        for (const NN of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[NN].dispose()
        }
        this._mergedTexturesMap = {};
        for (const NN of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[NN].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof Jn) {
          if (eN.clearCoat.isEnabled) return eN.clearCoat.texture && tN.push(eN.clearCoat.texture), !eN.clearCoat.useRoughnessFromMainTexture && eN.clearCoat.textureRoughness && tN.push(eN.clearCoat.textureRoughness), eN.clearCoat.bumpTexture && tN.push(eN.clearCoat.bumpTexture), eN.clearCoat.tintTexture && tN.push(eN.clearCoat.tintTexture), tN
        } else if (eN instanceof ne && eN.coatWeight > 0) {
          let NN = !1;
          if (eN.coatWeightTexture ? eN.coatRoughnessTexture ? eN._useCoatRoughnessFromGreenChannel && eN.coatWeightTexture.getInternalTexture() === eN.coatRoughnessTexture.getInternalTexture() ? (tN.push(eN.coatWeightTexture), tN.push(eN.coatRoughnessTexture)) : NN = !0 : tN.push(eN.coatWeightTexture) : eN.coatRoughnessTexture && (eN._useCoatRoughnessFromGreenChannel ? tN.push(eN.coatRoughnessTexture) : NN = !0), NN) {
            const NN = function(NN) {
              const nN = NN.coatWeightTexture,
                eN = nN && nN.getInternalTexture() ? nN.getInternalTexture().uniqueId : "NoCoat",
                tN = NN.coatRoughnessTexture;
              return `${eN}_${tN&&tN.getInternalTexture()?tN.getInternalTexture().uniqueId:"NoRoughness"}`
            }(eN);
            if (!this._cachedInternalTexturesMap[NN]) {
              const nN = await async function(NN) {
                const nN = NN.UW(),
                  eN = NN.coatWeightTexture,
                  tN = NN.coatRoughnessTexture;
                return eN || tN ? (await Fe("CoatTexture", de(eN ? fe(eN, 0) : re(1), tN ? fe(tN, NN._useCoatRoughnessFromGreenChannel ? 1 : 0) : re(1)), nN)).getInternalTexture() : null
              }(eN);
              nN && (this._cachedInternalTexturesMap[NN] = nN)
            }
            this._cachedInternalTexturesMap[NN] && (eN.coatWeightTexture && (this._mergedTexturesMap[eN.coatWeightTexture.uniqueId] = DO(this._cachedInternalTexturesMap[NN], eN.coatWeightTexture), tN.push(this._mergedTexturesMap[eN.coatWeightTexture.uniqueId])), eN.coatRoughnessTexture && (this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId] = DO(this._cachedInternalTexturesMap[NN], eN.coatRoughnessTexture), tN.push(this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId])))
          }
          if (eN.geometryCoatNormalTexture && tN.push(eN.geometryCoatNormalTexture), eN.coatColorTexture && tN.push(eN.coatColorTexture), eN.coatRoughnessAnisotropy > 0) {
            const NN = MO(eN);
            if (this._mergedTexturesMap[NN]) tN.push(this._mergedTexturesMap[NN]);
            else {
              const nN = await async function(NN) {
                const nN = NN.UW(),
                  eN = NN.coatRoughnessAnisotropyTexture,
                  tN = NN.geometryCoatTangentTexture;
                return eN || tN ? await Fe("AnisotropyTexture", de(tN ? fe(tN, 0) : re(1), tN ? fe(tN, 1) : re(0), eN ? fe(eN, 0) : re(1)), nN) : null
              }(eN);
              nN && (tN.push(nN), this._mergedTexturesMap[NN] = nN)
            }
            return tN
          }
          return tN
        }
        return []
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          var tN;
          if (eN instanceof Jn) {
            if (!eN.clearCoat.isEnabled) return void NN(nN);
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const tN = this._exporter._materialExporter.getTextureInfo(eN.clearCoat.texture);
            let ON, VN;
            ON = eN.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(eN.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(eN.clearCoat.textureRoughness), eN.clearCoat.isTintEnabled && (VN = this._exporter._materialExporter.getTextureInfo(eN.clearCoat.tintTexture));
            const uN = this._exporter._materialExporter.getTextureInfo(eN.clearCoat.bumpTexture),
              KN = eN.clearCoat.indexOfRefraction,
              HN = {
                coatFactor: eN.clearCoat.intensity,
                coatTexture: tN ?? void 0,
                coatRoughnessFactor: eN.clearCoat.roughness,
                coatRoughnessTexture: ON ?? void 0,
                coatNormalTexture: uN ?? void 0,
                coatColorFactor: eN.clearCoat.tintColor.muN(),
                coatColorTexture: VN ?? void 0,
                coatIor: 1.5 !== KN ? KN : void 0
              };
            null === HN.coatTexture && null === HN.coatRoughnessTexture && null === HN.coatRoughnessTexture && null === HN.coatColorTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[CO] = HN
          } else if (eN instanceof ne) {
            if (0 == eN.coatWeight) return void NN(nN);
            let ON, VN, uN, KN;
            this._wasUsed = !0, nN.extensions = nN.extensions || {}, eN.coatWeightTexture && (ON = this._mergedTexturesMap[eN.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[eN.coatWeightTexture.uniqueId] : eN.coatWeightTexture, VN = this._exporter._materialExporter.getTextureInfo(ON)), eN.coatRoughnessTexture && (uN = this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[eN.coatRoughnessTexture.uniqueId] : eN.coatRoughnessTexture, KN = this._exporter._materialExporter.getTextureInfo(uN));
            const HN = this._exporter._materialExporter.getTextureInfo(eN.geometryCoatNormalTexture),
              FN = this._exporter._materialExporter.getTextureInfo(eN.coatColorTexture),
              fN = eN.coatIor,
              rN = eN.coatDarkening,
              dN = eN.coatRoughnessTexture,
              LN = MO(eN),
              BN = this._mergedTexturesMap[LN];
            let jN, TN = 0,
              hN = 0;
            if (eN.coatRoughnessAnisotropy > 0) {
              if (dN || BN) {
                const NN = BN ? this._exporter._materialExporter.getTextureInfo(BN) : null;
                TN = eN.coatRoughnessAnisotropy, hN = eN.geometryCoatTangentAngle, jN = NN || void 0
              } else {
                let NN = eN.coatRoughness,
                  tN = eN.coatRoughnessAnisotropy;
                if (!eN._useGltfStyleAnisotropy) {
                  const nN = function(NN, nN) {
                    const eN = NN * NN,
                      tN = eN * Math.sqrt(2 / (1 + (1 - nN) * (1 - nN))),
                      ON = (1 - nN) * tN;
                    return {
                      newBaseRoughness: Math.sqrt(ON),
                      newAnisotropyStrength: Math.min(Math.sqrt((tN - eN) / Math.max(1 - eN, 1e-4)), 1)
                    }
                  }(eN.coatRoughness, eN.coatRoughnessAnisotropy);
                  NN = nN.newBaseRoughness, tN = nN.newAnisotropyStrength
                }
                nN.pbrMetallicRoughness && (nN.pbrMetallicRoughness.roughnessFactor = NN), TN = tN, hN = eN.geometryCoatTangentAngle + .5 * Math.PI, jN = void 0
              }
              eN._useGltfStyleAnisotropy || (nN.extensions.KHR_materials_openpbr = {}, (tN = this._exporter._glTF).extensionsUsed || (tN.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const RN = {
              coatFactor: eN.coatWeight,
              coatTexture: VN ?? void 0,
              coatRoughnessFactor: eN.coatRoughness,
              coatRoughnessTexture: KN ?? void 0,
              coatNormalTexture: HN ?? void 0,
              coatColorFactor: eN.coatColor.muN(),
              coatColorTexture: FN ?? void 0,
              coatIor: 1.5 !== fN ? fN : void 0,
              coatDarkeningFactor: 1 !== rN ? rN : void 0,
              coatAnisotropyRotation: hN,
              coatAnisotropyStrength: TN,
              coatAnisotropyTexture: jN
            };
            null === RN.coatTexture && null === RN.coatRoughnessTexture && null === RN.coatRoughnessTexture && null === RN.coatAnisotropyTexture && null === RN.coatColorTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[CO] = RN
          }
          NN(nN)
        }))
      }
    }
    let vO = !1;

    function IO() {
      vO || (vO = !0, vt.RegisterExtension(CO, (NN => new pO(NN))))
    }
    IO();
    let SO = (() => {
      var NN, nN, eN, tN, ON, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, GN, sN, cN, oN, yN, CN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, PN, EN, mN, WN, zN, qN, AN, Nn, nn, en, tn, On, Vn, un, Kn, Hn, Fn, fn, rn, dn, Ln, Bn, jn, Tn, hn, Rn, Xn;
      let Yn, gn, Zn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, Qn, xn, an, Pn, En, mn, Wn, zn, qn, An, Ne, ne, ee, te, Oe, Ve, ue, Ke, He, Fe, fe, re, de, Le, Be, je, Te, he, Re, Xe, Ye, ge, Je, ie, we, Ze, be, Ge, se, ce, oe, ye, Ce, Me, De, pe, ve, Ie, Se, ke, Ue, Qe = Jn,
        le = [],
        xe = [],
        ae = [],
        Pe = [],
        Ee = [],
        me = [],
        We = [],
        ze = [],
        qe = [],
        Ae = [],
        Nt = [],
        nt = [],
        et = [],
        tt = [],
        Ot = [],
        Vt = [],
        ut = [],
        Kt = [],
        Ht = [],
        Ft = [],
        ft = [],
        rt = [],
        dt = [],
        Lt = [],
        Bt = [],
        jt = [],
        Tt = [],
        ht = [],
        Rt = [],
        Xt = [],
        Yt = [],
        gt = [],
        Jt = [],
        it = [],
        wt = [],
        Zt = [],
        bt = [],
        Gt = [],
        st = [],
        ct = [],
        ot = [],
        yt = [],
        Ct = [],
        Mt = [],
        Dt = [],
        pt = [],
        vt = [],
        It = [],
        St = [],
        kt = [],
        Ut = [],
        Qt = [],
        lt = [],
        xt = [],
        Pt = [],
        Et = [],
        mt = [],
        Wt = [],
        zt = [],
        qt = [],
        At = [],
        NO = [],
        nO = [],
        eO = [],
        tO = [],
        OO = [],
        VO = [],
        uO = [],
        KO = [],
        HO = [],
        FO = [],
        fO = [],
        rO = [],
        dO = [],
        LO = [],
        BO = [],
        jO = [],
        TO = [],
        hO = [],
        RO = [],
        XO = [],
        YO = [],
        gO = [],
        JO = [],
        iO = [],
        wO = [],
        ZO = [],
        bO = [],
        GO = [],
        sO = [],
        cO = [],
        oO = [],
        yO = [],
        CO = [],
        MO = [],
        DO = [],
        pO = [],
        vO = [],
        IO = [],
        SO = [],
        kO = [],
        UO = [],
        QO = [],
        lO = [],
        xO = [],
        aO = [],
        PO = [],
        EO = [],
        mO = [],
        WO = [],
        zO = [],
        qO = [],
        AO = [],
        NV = [],
        nV = [],
        eV = [],
        tV = [],
        OV = [],
        VV = [],
        uV = [],
        KV = [],
        HV = [],
        FV = [],
        fV = [],
        rV = [],
        dV = [],
        LV = [],
        BV = [],
        jV = [],
        TV = [],
        hV = [],
        RV = [],
        XV = [];
      return NN = class extends Qe {
        get directIntensity() {
          return (0, ZN.b)(this, nN, "f")
        }
        set directIntensity(NN) {
          (0, ZN.f)(this, nN, NN, "f")
        }
        get emissiveIntensity() {
          return (0, ZN.b)(this, eN, "f")
        }
        set emissiveIntensity(NN) {
          (0, ZN.f)(this, eN, NN, "f")
        }
        get environmentIntensity() {
          return (0, ZN.b)(this, tN, "f")
        }
        set environmentIntensity(NN) {
          (0, ZN.f)(this, tN, NN, "f")
        }
        get specularIntensity() {
          return (0, ZN.b)(this, ON, "f")
        }
        set specularIntensity(NN) {
          (0, ZN.f)(this, ON, NN, "f")
        }
        get disableBumpMap() {
          return (0, ZN.b)(this, uN, "f")
        }
        set disableBumpMap(NN) {
          (0, ZN.f)(this, uN, NN, "f")
        }
        get albedoTexture() {
          return (0, ZN.b)(this, KN, "f")
        }
        set albedoTexture(NN) {
          (0, ZN.f)(this, KN, NN, "f")
        }
        get baseWeightTexture() {
          return (0, ZN.b)(this, HN, "f")
        }
        set baseWeightTexture(NN) {
          (0, ZN.f)(this, HN, NN, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, ZN.b)(this, FN, "f")
        }
        set baseDiffuseRoughnessTexture(NN) {
          (0, ZN.f)(this, FN, NN, "f")
        }
        get ambientTexture() {
          return (0, ZN.b)(this, fN, "f")
        }
        set ambientTexture(NN) {
          (0, ZN.f)(this, fN, NN, "f")
        }
        get ambientTextureStrength() {
          return (0, ZN.b)(this, rN, "f")
        }
        set ambientTextureStrength(NN) {
          (0, ZN.f)(this, rN, NN, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, ZN.b)(this, dN, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(NN) {
          (0, ZN.f)(this, dN, NN, "f")
        }
        get opacityTexture() {
          return (0, ZN.b)(this, LN, "f")
        }
        set opacityTexture(NN) {
          (0, ZN.f)(this, LN, NN, "f")
        }
        get reflectionTexture() {
          return (0, ZN.b)(this, BN, "f")
        }
        set reflectionTexture(NN) {
          (0, ZN.f)(this, BN, NN, "f")
        }
        get emissiveTexture() {
          return (0, ZN.b)(this, jN, "f")
        }
        set emissiveTexture(NN) {
          (0, ZN.f)(this, jN, NN, "f")
        }
        get reflectivityTexture() {
          return (0, ZN.b)(this, TN, "f")
        }
        set reflectivityTexture(NN) {
          (0, ZN.f)(this, TN, NN, "f")
        }
        get metallicTexture() {
          return (0, ZN.b)(this, hN, "f")
        }
        set metallicTexture(NN) {
          (0, ZN.f)(this, hN, NN, "f")
        }
        get metallic() {
          return (0, ZN.b)(this, RN, "f")
        }
        set metallic(NN) {
          (0, ZN.f)(this, RN, NN, "f")
        }
        get roughness() {
          return (0, ZN.b)(this, XN, "f")
        }
        set roughness(NN) {
          (0, ZN.f)(this, XN, NN, "f")
        }
        get metallicF0Factor() {
          return (0, ZN.b)(this, YN, "f")
        }
        set metallicF0Factor(NN) {
          (0, ZN.f)(this, YN, NN, "f")
        }
        get metallicReflectanceColor() {
          return (0, ZN.b)(this, gN, "f")
        }
        set metallicReflectanceColor(NN) {
          (0, ZN.f)(this, gN, NN, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, ZN.b)(this, JN, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(NN) {
          (0, ZN.f)(this, JN, NN, "f")
        }
        get metallicReflectanceTexture() {
          return (0, ZN.b)(this, iN, "f")
        }
        set metallicReflectanceTexture(NN) {
          (0, ZN.f)(this, iN, NN, "f")
        }
        get reflectanceTexture() {
          return (0, ZN.b)(this, wN, "f")
        }
        set reflectanceTexture(NN) {
          (0, ZN.f)(this, wN, NN, "f")
        }
        get microSurfaceTexture() {
          return (0, ZN.b)(this, GN, "f")
        }
        set microSurfaceTexture(NN) {
          (0, ZN.f)(this, GN, NN, "f")
        }
        get bumpTexture() {
          return (0, ZN.b)(this, sN, "f")
        }
        set bumpTexture(NN) {
          (0, ZN.f)(this, sN, NN, "f")
        }
        get lightmapTexture() {
          return (0, ZN.b)(this, cN, "f")
        }
        set lightmapTexture(NN) {
          (0, ZN.f)(this, cN, NN, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(NN) {
          this.subSurface.refractionTexture = NN, NN ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, ZN.b)(this, oN, "f")
        }
        set ambientColor(NN) {
          (0, ZN.f)(this, oN, NN, "f")
        }
        get albedoColor() {
          return (0, ZN.b)(this, yN, "f")
        }
        set albedoColor(NN) {
          (0, ZN.f)(this, yN, NN, "f")
        }
        get baseWeight() {
          return (0, ZN.b)(this, CN, "f")
        }
        set baseWeight(NN) {
          (0, ZN.f)(this, CN, NN, "f")
        }
        get baseDiffuseRoughness() {
          return (0, ZN.b)(this, DN, "f")
        }
        set baseDiffuseRoughness(NN) {
          (0, ZN.f)(this, DN, NN, "f")
        }
        get reflectivityColor() {
          return (0, ZN.b)(this, pN, "f")
        }
        set reflectivityColor(NN) {
          (0, ZN.f)(this, pN, NN, "f")
        }
        get reflectionColor() {
          return (0, ZN.b)(this, vN, "f")
        }
        set reflectionColor(NN) {
          (0, ZN.f)(this, vN, NN, "f")
        }
        get emissiveColor() {
          return (0, ZN.b)(this, IN, "f")
        }
        set emissiveColor(NN) {
          (0, ZN.f)(this, IN, NN, "f")
        }
        get microSurface() {
          return (0, ZN.b)(this, SN, "f")
        }
        set microSurface(NN) {
          (0, ZN.f)(this, SN, NN, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(NN) {
          this.subSurface.indexOfRefraction = NN
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(NN) {
          this.subSurface.invertRefractionY = NN
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(NN) {
          this.subSurface.linkRefractionWithTransparency = NN, NN && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, ZN.b)(this, kN, "f")
        }
        set useLightmapAsShadowmap(NN) {
          (0, ZN.f)(this, kN, NN, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, ZN.b)(this, UN, "f")
        }
        set useAlphaFromAlbedoTexture(NN) {
          (0, ZN.f)(this, UN, NN, "f")
        }
        get forceAlphaTest() {
          return (0, ZN.b)(this, QN, "f")
        }
        set forceAlphaTest(NN) {
          (0, ZN.f)(this, QN, NN, "f")
        }
        get alphaCutOff() {
          return (0, ZN.b)(this, lN, "f")
        }
        set alphaCutOff(NN) {
          (0, ZN.f)(this, lN, NN, "f")
        }
        get useSpecularOverAlpha() {
          return (0, ZN.b)(this, xN, "f")
        }
        set useSpecularOverAlpha(NN) {
          (0, ZN.f)(this, xN, NN, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, ZN.b)(this, PN, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(NN) {
          (0, ZN.f)(this, PN, NN, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, ZN.b)(this, EN, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(NN) {
          (0, ZN.f)(this, EN, NN, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, ZN.b)(this, mN, "f")
        }
        set useRoughnessFromMetallicTextureGreen(NN) {
          (0, ZN.f)(this, mN, NN, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, ZN.b)(this, WN, "f")
        }
        set useMetallnessFromMetallicTextureBlue(NN) {
          (0, ZN.f)(this, WN, NN, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, ZN.b)(this, zN, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(NN) {
          (0, ZN.f)(this, zN, NN, "f")
        }
        get useAmbientInGrayScale() {
          return (0, ZN.b)(this, qN, "f")
        }
        set useAmbientInGrayScale(NN) {
          (0, ZN.f)(this, qN, NN, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, ZN.b)(this, AN, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(NN) {
          (0, ZN.f)(this, AN, NN, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === Jn.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(NN) {
          NN !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? Jn.LIGHTFALLOFF_PHYSICAL : Jn.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === Jn.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(NN) {
          NN !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? Jn.LIGHTFALLOFF_GLTF : Jn.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, ZN.b)(this, Nn, "f")
        }
        set useRadianceOverAlpha(NN) {
          (0, ZN.f)(this, Nn, NN, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, ZN.b)(this, nn, "f")
        }
        set useObjectSpaceNormalMap(NN) {
          (0, ZN.f)(this, nn, NN, "f")
        }
        get useParallax() {
          return (0, ZN.b)(this, en, "f")
        }
        set useParallax(NN) {
          (0, ZN.f)(this, en, NN, "f")
        }
        get useParallaxOcclusion() {
          return (0, ZN.b)(this, tn, "f")
        }
        set useParallaxOcclusion(NN) {
          (0, ZN.f)(this, tn, NN, "f")
        }
        get parallaxScaleBias() {
          return (0, ZN.b)(this, On, "f")
        }
        set parallaxScaleBias(NN) {
          (0, ZN.f)(this, On, NN, "f")
        }
        get disableLighting() {
          return (0, ZN.b)(this, Vn, "f")
        }
        set disableLighting(NN) {
          (0, ZN.f)(this, Vn, NN, "f")
        }
        get forceIrradianceInFragment() {
          return (0, ZN.b)(this, un, "f")
        }
        set forceIrradianceInFragment(NN) {
          (0, ZN.f)(this, un, NN, "f")
        }
        get maxSimultaneousLights() {
          return (0, ZN.b)(this, Kn, "f")
        }
        set maxSimultaneousLights(NN) {
          (0, ZN.f)(this, Kn, NN, "f")
        }
        get invertNormalMapX() {
          return (0, ZN.b)(this, Hn, "f")
        }
        set invertNormalMapX(NN) {
          (0, ZN.f)(this, Hn, NN, "f")
        }
        get invertNormalMapY() {
          return (0, ZN.b)(this, Fn, "f")
        }
        set invertNormalMapY(NN) {
          (0, ZN.f)(this, Fn, NN, "f")
        }
        get twoSidedLighting() {
          return (0, ZN.b)(this, fn, "f")
        }
        set twoSidedLighting(NN) {
          (0, ZN.f)(this, fn, NN, "f")
        }
        get useAlphaFresnel() {
          return (0, ZN.b)(this, rn, "f")
        }
        set useAlphaFresnel(NN) {
          (0, ZN.f)(this, rn, NN, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, ZN.b)(this, dn, "f")
        }
        set useLinearAlphaFresnel(NN) {
          (0, ZN.f)(this, dn, NN, "f")
        }
        get environmentBRDFTexture() {
          return (0, ZN.b)(this, Ln, "f")
        }
        set environmentBRDFTexture(NN) {
          (0, ZN.f)(this, Ln, NN, "f")
        }
        get forceNormalForward() {
          return (0, ZN.b)(this, Bn, "f")
        }
        set forceNormalForward(NN) {
          (0, ZN.f)(this, Bn, NN, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, ZN.b)(this, jn, "f")
        }
        set enableSpecularAntiAliasing(NN) {
          (0, ZN.f)(this, jn, NN, "f")
        }
        get useHorizonOcclusion() {
          return (0, ZN.b)(this, Tn, "f")
        }
        set useHorizonOcclusion(NN) {
          (0, ZN.f)(this, Tn, NN, "f")
        }
        get useRadianceOcclusion() {
          return (0, ZN.b)(this, hn, "f")
        }
        set useRadianceOcclusion(NN) {
          (0, ZN.f)(this, hn, NN, "f")
        }
        get unlit() {
          return (0, ZN.b)(this, Rn, "f")
        }
        set unlit(NN) {
          (0, ZN.f)(this, Rn, NN, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, ZN.b)(this, Xn, "f")
        }
        set applyDecalMapAfterDetailMap(NN) {
          (0, ZN.f)(this, Xn, NN, "f")
        }
        constructor(VN, bN) {
          super(VN, bN, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), nN.set(this, ((0, ZN.m)(this, le), (0, ZN.m)(this, xe, 1))), eN.set(this, ((0, ZN.m)(this, ae), (0, ZN.m)(this, Pe, 1))), tN.set(this, ((0, ZN.m)(this, Ee), (0, ZN.m)(this, me, 1))), ON.set(this, ((0, ZN.m)(this, We), (0, ZN.m)(this, ze, 1))), uN.set(this, ((0, ZN.m)(this, qe), (0, ZN.m)(this, Ae, !1))), KN.set(this, ((0, ZN.m)(this, Nt), (0, ZN.m)(this, nt, void 0))), HN.set(this, ((0, ZN.m)(this, et), (0, ZN.m)(this, tt, void 0))), FN.set(this, ((0, ZN.m)(this, Ot), (0, ZN.m)(this, Vt, void 0))), fN.set(this, ((0, ZN.m)(this, ut), (0, ZN.m)(this, Kt, void 0))), rN.set(this, ((0, ZN.m)(this, Ht), (0, ZN.m)(this, Ft, 1))), dN.set(this, ((0, ZN.m)(this, ft), (0, ZN.m)(this, rt, NN.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), LN.set(this, ((0, ZN.m)(this, dt), (0, ZN.m)(this, Lt, void 0))), BN.set(this, ((0, ZN.m)(this, Bt), (0, ZN.m)(this, jt, void 0))), jN.set(this, ((0, ZN.m)(this, Tt), (0, ZN.m)(this, ht, void 0))), TN.set(this, ((0, ZN.m)(this, Rt), (0, ZN.m)(this, Xt, void 0))), hN.set(this, ((0, ZN.m)(this, Yt), (0, ZN.m)(this, gt, void 0))), RN.set(this, ((0, ZN.m)(this, Jt), (0, ZN.m)(this, it, void 0))), XN.set(this, ((0, ZN.m)(this, wt), (0, ZN.m)(this, Zt, void 0))), YN.set(this, ((0, ZN.m)(this, bt), (0, ZN.m)(this, Gt, 1))), gN.set(this, ((0, ZN.m)(this, st), (0, ZN.m)(this, ct, aN.d.White()))), JN.set(this, ((0, ZN.m)(this, ot), (0, ZN.m)(this, yt, !1))), iN.set(this, ((0, ZN.m)(this, Ct), (0, ZN.m)(this, Mt, void 0))), wN.set(this, ((0, ZN.m)(this, Dt), (0, ZN.m)(this, pt, void 0))), GN.set(this, ((0, ZN.m)(this, vt), (0, ZN.m)(this, It, void 0))), sN.set(this, ((0, ZN.m)(this, St), (0, ZN.m)(this, kt, void 0))), cN.set(this, ((0, ZN.m)(this, Ut), (0, ZN.m)(this, Qt, void 0))), oN.set(this, ((0, ZN.m)(this, lt), (0, ZN.m)(this, xt, new aN.d(0, 0, 0)))), yN.set(this, ((0, ZN.m)(this, Pt), (0, ZN.m)(this, Et, new aN.d(1, 1, 1)))), CN.set(this, ((0, ZN.m)(this, mt), (0, ZN.m)(this, Wt, 1))), DN.set(this, ((0, ZN.m)(this, zt), (0, ZN.m)(this, qt, void 0))), pN.set(this, ((0, ZN.m)(this, At), (0, ZN.m)(this, NO, new aN.d(1, 1, 1)))), vN.set(this, ((0, ZN.m)(this, nO), (0, ZN.m)(this, eO, new aN.d(1, 1, 1)))), IN.set(this, ((0, ZN.m)(this, tO), (0, ZN.m)(this, OO, new aN.d(0, 0, 0)))), SN.set(this, ((0, ZN.m)(this, VO), (0, ZN.m)(this, uO, 1))), kN.set(this, ((0, ZN.m)(this, KO), (0, ZN.m)(this, HO, !1))), UN.set(this, ((0, ZN.m)(this, FO), (0, ZN.m)(this, fO, !1))), QN.set(this, ((0, ZN.m)(this, rO), (0, ZN.m)(this, dO, !1))), lN.set(this, ((0, ZN.m)(this, LO), (0, ZN.m)(this, BO, .4))), xN.set(this, ((0, ZN.m)(this, jO), (0, ZN.m)(this, TO, !0))), PN.set(this, ((0, ZN.m)(this, hO), (0, ZN.m)(this, RO, !1))), EN.set(this, ((0, ZN.m)(this, XO), (0, ZN.m)(this, YO, !0))), mN.set(this, ((0, ZN.m)(this, gO), (0, ZN.m)(this, JO, !1))), WN.set(this, ((0, ZN.m)(this, iO), (0, ZN.m)(this, wO, !1))), zN.set(this, ((0, ZN.m)(this, ZO), (0, ZN.m)(this, bO, !1))), qN.set(this, ((0, ZN.m)(this, GO), (0, ZN.m)(this, sO, !1))), AN.set(this, ((0, ZN.m)(this, cO), (0, ZN.m)(this, oO, !1))), Nn.set(this, ((0, ZN.m)(this, yO), (0, ZN.m)(this, CO, !0))), nn.set(this, ((0, ZN.m)(this, MO), (0, ZN.m)(this, DO, !1))), en.set(this, ((0, ZN.m)(this, pO), (0, ZN.m)(this, vO, !1))), tn.set(this, ((0, ZN.m)(this, IO), (0, ZN.m)(this, SO, !1))), On.set(this, ((0, ZN.m)(this, kO), (0, ZN.m)(this, UO, .05))), Vn.set(this, ((0, ZN.m)(this, QO), (0, ZN.m)(this, lO, !1))), un.set(this, ((0, ZN.m)(this, xO), (0, ZN.m)(this, aO, !1))), Kn.set(this, ((0, ZN.m)(this, PO), (0, ZN.m)(this, EO, 4))), Hn.set(this, ((0, ZN.m)(this, mO), (0, ZN.m)(this, WO, !1))), Fn.set(this, ((0, ZN.m)(this, zO), (0, ZN.m)(this, qO, !1))), fn.set(this, ((0, ZN.m)(this, AO), (0, ZN.m)(this, NV, !1))), rn.set(this, ((0, ZN.m)(this, nV), (0, ZN.m)(this, eV, !1))), dn.set(this, ((0, ZN.m)(this, tV), (0, ZN.m)(this, OV, !1))), Ln.set(this, ((0, ZN.m)(this, VV), (0, ZN.m)(this, uV, null))), Bn.set(this, ((0, ZN.m)(this, KV), (0, ZN.m)(this, HV, !1))), jn.set(this, ((0, ZN.m)(this, FV), (0, ZN.m)(this, fV, !1))), Tn.set(this, ((0, ZN.m)(this, rV), (0, ZN.m)(this, dV, !0))), hn.set(this, ((0, ZN.m)(this, LV), (0, ZN.m)(this, BV, !0))), Rn.set(this, ((0, ZN.m)(this, jV), (0, ZN.m)(this, TV, !1))), Xn.set(this, ((0, ZN.m)(this, hV), (0, ZN.m)(this, RV, !1))), (0, ZN.m)(this, XV), this._environmentBRDFTexture = MN(this.UW())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(nN) {
          let eN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ON = wn.b.Clone((() => new NN(nN, this.UW())), this, {
            cloneTexturesOnlyOnce: eN
          });
          return ON.id = nN, ON.name = nN, this.stencil.copyTo(ON.stencil), this._clonePlugins(ON, tN), ON
        }
        serialize() {
          const NN = super.serialize();
          return NN.customType = "BABYLON.PBRMaterial", NN
        }
        static Parse(nN, eN, tN) {
          const ON = wn.b.Parse((() => new NN(nN.name, eN)), nN, eN, tN);
          return nN.stencil && ON.stencil.parse(nN.stencil, eN, tN), VN.c._ParsePlugins(nN, ON, eN, tN), nN.clearCoat && ON.clearCoat.parse(nN.clearCoat, eN, tN), nN.anisotropy && ON.anisotropy.parse(nN.anisotropy, eN, tN), nN.brdf && ON.brdf.parse(nN.brdf, eN, tN), nN.sheen && ON.sheen.parse(nN.sheen, eN, tN), nN.subSurface && ON.subSurface.parse(nN.subSurface, eN, tN), nN.iridescence && ON.iridescence.parse(nN.iridescence, eN, tN), ON
        }
      }, nN = new WeakMap, eN = new WeakMap, tN = new WeakMap, ON = new WeakMap, uN = new WeakMap, KN = new WeakMap, HN = new WeakMap, FN = new WeakMap, fN = new WeakMap, rN = new WeakMap, dN = new WeakMap, LN = new WeakMap, BN = new WeakMap, jN = new WeakMap, TN = new WeakMap, hN = new WeakMap, RN = new WeakMap, XN = new WeakMap, YN = new WeakMap, gN = new WeakMap, JN = new WeakMap, iN = new WeakMap, wN = new WeakMap, GN = new WeakMap, sN = new WeakMap, cN = new WeakMap, oN = new WeakMap, yN = new WeakMap, CN = new WeakMap, DN = new WeakMap, pN = new WeakMap, vN = new WeakMap, IN = new WeakMap, SN = new WeakMap, kN = new WeakMap, UN = new WeakMap, QN = new WeakMap, lN = new WeakMap, xN = new WeakMap, PN = new WeakMap, EN = new WeakMap, mN = new WeakMap, WN = new WeakMap, zN = new WeakMap, qN = new WeakMap, AN = new WeakMap, Nn = new WeakMap, nn = new WeakMap, en = new WeakMap, tn = new WeakMap, On = new WeakMap, Vn = new WeakMap, un = new WeakMap, Kn = new WeakMap, Hn = new WeakMap, Fn = new WeakMap, fn = new WeakMap, rn = new WeakMap, dn = new WeakMap, Ln = new WeakMap, Bn = new WeakMap, jn = new WeakMap, Tn = new WeakMap, hn = new WeakMap, Rn = new WeakMap, Xn = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qe[Symbol.metadata] ?? null) : void 0;
        Yn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], gn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Zn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], bn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Gn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], sn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], cn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], yn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Cn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Mn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Dn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], pn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], vn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], In = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Sn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], kn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Un = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Qn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], xn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], an = [(0, bN.h)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Pn = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], En = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], mn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Wn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], zn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], qn = [(0, bN.u)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty", null)], An = [(0, bN.h)("ambient"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ne = [(0, bN.h)("albedo"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ne = [(0, bN.A)("baseWeight"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ee = [(0, bN.A)("baseDiffuseRoughness"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], te = [(0, bN.h)("reflectivity"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, bN.h)("reflection"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ve = [(0, bN.h)("emissive"), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ue = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ke = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], He = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], Fe = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], fe = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], re = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], de = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Le = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Be = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], je = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Te = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], he = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Re = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Xe = [(0, bN.A)()], Ye = [(0, bN.A)()], ge = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Je = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ie = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], we = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ze = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], be = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsLightsDirty")], Ge = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], se = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsLightsDirty")], ce = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], oe = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ye = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ce = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Me = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], De = [(0, bN.c)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ve = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Ie = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], Se = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsTexturesDirty")], ke = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], Ue = [(0, bN.A)(), (0, bN.c)("_markAllSubMeshesAsMiscDirty")], (0, ZN.i)(NN, null, Yn, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "directIntensity" in NN,
            get: NN => NN.directIntensity,
            set: (NN, nN) => {
              NN.directIntensity = nN
            }
          },
          metadata: nN
        }, xe, ae), (0, ZN.i)(NN, null, gn, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "emissiveIntensity" in NN,
            get: NN => NN.emissiveIntensity,
            set: (NN, nN) => {
              NN.emissiveIntensity = nN
            }
          },
          metadata: nN
        }, Pe, Ee), (0, ZN.i)(NN, null, Zn, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "environmentIntensity" in NN,
            get: NN => NN.environmentIntensity,
            set: (NN, nN) => {
              NN.environmentIntensity = nN
            }
          },
          metadata: nN
        }, me, We), (0, ZN.i)(NN, null, bn, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "specularIntensity" in NN,
            get: NN => NN.specularIntensity,
            set: (NN, nN) => {
              NN.specularIntensity = nN
            }
          },
          metadata: nN
        }, ze, qe), (0, ZN.i)(NN, null, Gn, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: NN => "disableBumpMap" in NN,
            get: NN => NN.disableBumpMap,
            set: (NN, nN) => {
              NN.disableBumpMap = nN
            }
          },
          metadata: nN
        }, Ae, Nt), (0, ZN.i)(NN, null, sn, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "albedoTexture" in NN,
            get: NN => NN.albedoTexture,
            set: (NN, nN) => {
              NN.albedoTexture = nN
            }
          },
          metadata: nN
        }, nt, et), (0, ZN.i)(NN, null, cn, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "baseWeightTexture" in NN,
            get: NN => NN.baseWeightTexture,
            set: (NN, nN) => {
              NN.baseWeightTexture = nN
            }
          },
          metadata: nN
        }, tt, Ot), (0, ZN.i)(NN, null, yn, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "baseDiffuseRoughnessTexture" in NN,
            get: NN => NN.baseDiffuseRoughnessTexture,
            set: (NN, nN) => {
              NN.baseDiffuseRoughnessTexture = nN
            }
          },
          metadata: nN
        }, Vt, ut), (0, ZN.i)(NN, null, Cn, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "ambientTexture" in NN,
            get: NN => NN.ambientTexture,
            set: (NN, nN) => {
              NN.ambientTexture = nN
            }
          },
          metadata: nN
        }, Kt, Ht), (0, ZN.i)(NN, null, Mn, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: NN => "ambientTextureStrength" in NN,
            get: NN => NN.ambientTextureStrength,
            set: (NN, nN) => {
              NN.ambientTextureStrength = nN
            }
          },
          metadata: nN
        }, Ft, ft), (0, ZN.i)(NN, null, Dn, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: NN => "ambientTextureImpactOnAnalyticalLights" in NN,
            get: NN => NN.ambientTextureImpactOnAnalyticalLights,
            set: (NN, nN) => {
              NN.ambientTextureImpactOnAnalyticalLights = nN
            }
          },
          metadata: nN
        }, rt, dt), (0, ZN.i)(NN, null, pn, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "opacityTexture" in NN,
            get: NN => NN.opacityTexture,
            set: (NN, nN) => {
              NN.opacityTexture = nN
            }
          },
          metadata: nN
        }, Lt, Bt), (0, ZN.i)(NN, null, vn, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "reflectionTexture" in NN,
            get: NN => NN.reflectionTexture,
            set: (NN, nN) => {
              NN.reflectionTexture = nN
            }
          },
          metadata: nN
        }, jt, Tt), (0, ZN.i)(NN, null, In, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "emissiveTexture" in NN,
            get: NN => NN.emissiveTexture,
            set: (NN, nN) => {
              NN.emissiveTexture = nN
            }
          },
          metadata: nN
        }, ht, Rt), (0, ZN.i)(NN, null, Sn, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "reflectivityTexture" in NN,
            get: NN => NN.reflectivityTexture,
            set: (NN, nN) => {
              NN.reflectivityTexture = nN
            }
          },
          metadata: nN
        }, Xt, Yt), (0, ZN.i)(NN, null, kn, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "metallicTexture" in NN,
            get: NN => NN.metallicTexture,
            set: (NN, nN) => {
              NN.metallicTexture = nN
            }
          },
          metadata: nN
        }, gt, Jt), (0, ZN.i)(NN, null, Un, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: NN => "metallic" in NN,
            get: NN => NN.metallic,
            set: (NN, nN) => {
              NN.metallic = nN
            }
          },
          metadata: nN
        }, it, wt), (0, ZN.i)(NN, null, Qn, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "roughness" in NN,
            get: NN => NN.roughness,
            set: (NN, nN) => {
              NN.roughness = nN
            }
          },
          metadata: nN
        }, Zt, bt), (0, ZN.i)(NN, null, xn, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: NN => "metallicF0Factor" in NN,
            get: NN => NN.metallicF0Factor,
            set: (NN, nN) => {
              NN.metallicF0Factor = nN
            }
          },
          metadata: nN
        }, Gt, st), (0, ZN.i)(NN, null, an, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "metallicReflectanceColor" in NN,
            get: NN => NN.metallicReflectanceColor,
            set: (NN, nN) => {
              NN.metallicReflectanceColor = nN
            }
          },
          metadata: nN
        }, ct, ot), (0, ZN.i)(NN, null, Pn, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "useOnlyMetallicFromMetallicReflectanceTexture" in NN,
            get: NN => NN.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (NN, nN) => {
              NN.useOnlyMetallicFromMetallicReflectanceTexture = nN
            }
          },
          metadata: nN
        }, yt, Ct), (0, ZN.i)(NN, null, En, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "metallicReflectanceTexture" in NN,
            get: NN => NN.metallicReflectanceTexture,
            set: (NN, nN) => {
              NN.metallicReflectanceTexture = nN
            }
          },
          metadata: nN
        }, Mt, Dt), (0, ZN.i)(NN, null, mn, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "reflectanceTexture" in NN,
            get: NN => NN.reflectanceTexture,
            set: (NN, nN) => {
              NN.reflectanceTexture = nN
            }
          },
          metadata: nN
        }, pt, vt), (0, ZN.i)(NN, null, Wn, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "microSurfaceTexture" in NN,
            get: NN => NN.microSurfaceTexture,
            set: (NN, nN) => {
              NN.microSurfaceTexture = nN
            }
          },
          metadata: nN
        }, It, St), (0, ZN.i)(NN, null, zn, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "bumpTexture" in NN,
            get: NN => NN.bumpTexture,
            set: (NN, nN) => {
              NN.bumpTexture = nN
            }
          },
          metadata: nN
        }, kt, Ut), (0, ZN.i)(NN, null, qn, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "lightmapTexture" in NN,
            get: NN => NN.lightmapTexture,
            set: (NN, nN) => {
              NN.lightmapTexture = nN
            }
          },
          metadata: nN
        }, Qt, lt), (0, ZN.i)(NN, null, An, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "ambientColor" in NN,
            get: NN => NN.ambientColor,
            set: (NN, nN) => {
              NN.ambientColor = nN
            }
          },
          metadata: nN
        }, xt, Pt), (0, ZN.i)(NN, null, Ne, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "albedoColor" in NN,
            get: NN => NN.albedoColor,
            set: (NN, nN) => {
              NN.albedoColor = nN
            }
          },
          metadata: nN
        }, Et, mt), (0, ZN.i)(NN, null, ne, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: NN => "baseWeight" in NN,
            get: NN => NN.baseWeight,
            set: (NN, nN) => {
              NN.baseWeight = nN
            }
          },
          metadata: nN
        }, Wt, zt), (0, ZN.i)(NN, null, ee, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: NN => "baseDiffuseRoughness" in NN,
            get: NN => NN.baseDiffuseRoughness,
            set: (NN, nN) => {
              NN.baseDiffuseRoughness = nN
            }
          },
          metadata: nN
        }, qt, At), (0, ZN.i)(NN, null, te, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "reflectivityColor" in NN,
            get: NN => NN.reflectivityColor,
            set: (NN, nN) => {
              NN.reflectivityColor = nN
            }
          },
          metadata: nN
        }, NO, nO), (0, ZN.i)(NN, null, Oe, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "reflectionColor" in NN,
            get: NN => NN.reflectionColor,
            set: (NN, nN) => {
              NN.reflectionColor = nN
            }
          },
          metadata: nN
        }, eO, tO), (0, ZN.i)(NN, null, Ve, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: NN => "emissiveColor" in NN,
            get: NN => NN.emissiveColor,
            set: (NN, nN) => {
              NN.emissiveColor = nN
            }
          },
          metadata: nN
        }, OO, VO), (0, ZN.i)(NN, null, ue, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: NN => "microSurface" in NN,
            get: NN => NN.microSurface,
            set: (NN, nN) => {
              NN.microSurface = nN
            }
          },
          metadata: nN
        }, uO, KO), (0, ZN.i)(NN, null, Ke, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: NN => "useLightmapAsShadowmap" in NN,
            get: NN => NN.useLightmapAsShadowmap,
            set: (NN, nN) => {
              NN.useLightmapAsShadowmap = nN
            }
          },
          metadata: nN
        }, HO, FO), (0, ZN.i)(NN, null, He, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAlphaFromAlbedoTexture" in NN,
            get: NN => NN.useAlphaFromAlbedoTexture,
            set: (NN, nN) => {
              NN.useAlphaFromAlbedoTexture = nN
            }
          },
          metadata: nN
        }, fO, rO), (0, ZN.i)(NN, null, Fe, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: NN => "forceAlphaTest" in NN,
            get: NN => NN.forceAlphaTest,
            set: (NN, nN) => {
              NN.forceAlphaTest = nN
            }
          },
          metadata: nN
        }, dO, LO), (0, ZN.i)(NN, null, fe, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: NN => "alphaCutOff" in NN,
            get: NN => NN.alphaCutOff,
            set: (NN, nN) => {
              NN.alphaCutOff = nN
            }
          },
          metadata: nN
        }, BO, jO), (0, ZN.i)(NN, null, re, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "useSpecularOverAlpha" in NN,
            get: NN => NN.useSpecularOverAlpha,
            set: (NN, nN) => {
              NN.useSpecularOverAlpha = nN
            }
          },
          metadata: nN
        }, TO, hO), (0, ZN.i)(NN, null, de, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "useMicroSurfaceFromReflectivityMapAlpha" in NN,
            get: NN => NN.useMicroSurfaceFromReflectivityMapAlpha,
            set: (NN, nN) => {
              NN.useMicroSurfaceFromReflectivityMapAlpha = nN
            }
          },
          metadata: nN
        }, RO, XO), (0, ZN.i)(NN, null, Le, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRoughnessFromMetallicTextureAlpha" in NN,
            get: NN => NN.useRoughnessFromMetallicTextureAlpha,
            set: (NN, nN) => {
              NN.useRoughnessFromMetallicTextureAlpha = nN
            }
          },
          metadata: nN
        }, YO, gO), (0, ZN.i)(NN, null, Be, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRoughnessFromMetallicTextureGreen" in NN,
            get: NN => NN.useRoughnessFromMetallicTextureGreen,
            set: (NN, nN) => {
              NN.useRoughnessFromMetallicTextureGreen = nN
            }
          },
          metadata: nN
        }, JO, iO), (0, ZN.i)(NN, null, je, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: NN => "useMetallnessFromMetallicTextureBlue" in NN,
            get: NN => NN.useMetallnessFromMetallicTextureBlue,
            set: (NN, nN) => {
              NN.useMetallnessFromMetallicTextureBlue = nN
            }
          },
          metadata: nN
        }, wO, ZO), (0, ZN.i)(NN, null, Te, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAmbientOcclusionFromMetallicTextureRed" in NN,
            get: NN => NN.useAmbientOcclusionFromMetallicTextureRed,
            set: (NN, nN) => {
              NN.useAmbientOcclusionFromMetallicTextureRed = nN
            }
          },
          metadata: nN
        }, bO, GO), (0, ZN.i)(NN, null, he, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAmbientInGrayScale" in NN,
            get: NN => NN.useAmbientInGrayScale,
            set: (NN, nN) => {
              NN.useAmbientInGrayScale = nN
            }
          },
          metadata: nN
        }, sO, cO), (0, ZN.i)(NN, null, Re, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAutoMicroSurfaceFromReflectivityMap" in NN,
            get: NN => NN.useAutoMicroSurfaceFromReflectivityMap,
            set: (NN, nN) => {
              NN.useAutoMicroSurfaceFromReflectivityMap = nN
            }
          },
          metadata: nN
        }, oO, yO), (0, ZN.i)(NN, null, Xe, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: NN => "usePhysicalLightFalloff" in NN,
            get: NN => NN.usePhysicalLightFalloff
          },
          metadata: nN
        }, null, le), (0, ZN.i)(NN, null, Ye, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: NN => "useGLTFLightFalloff" in NN,
            get: NN => NN.useGLTFLightFalloff
          },
          metadata: nN
        }, null, le), (0, ZN.i)(NN, null, ge, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRadianceOverAlpha" in NN,
            get: NN => NN.useRadianceOverAlpha,
            set: (NN, nN) => {
              NN.useRadianceOverAlpha = nN
            }
          },
          metadata: nN
        }, CO, MO), (0, ZN.i)(NN, null, Je, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: NN => "useObjectSpaceNormalMap" in NN,
            get: NN => NN.useObjectSpaceNormalMap,
            set: (NN, nN) => {
              NN.useObjectSpaceNormalMap = nN
            }
          },
          metadata: nN
        }, DO, pO), (0, ZN.i)(NN, null, ie, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: NN => "useParallax" in NN,
            get: NN => NN.useParallax,
            set: (NN, nN) => {
              NN.useParallax = nN
            }
          },
          metadata: nN
        }, vO, IO), (0, ZN.i)(NN, null, we, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: NN => "useParallaxOcclusion" in NN,
            get: NN => NN.useParallaxOcclusion,
            set: (NN, nN) => {
              NN.useParallaxOcclusion = nN
            }
          },
          metadata: nN
        }, SO, kO), (0, ZN.i)(NN, null, Ze, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: NN => "parallaxScaleBias" in NN,
            get: NN => NN.parallaxScaleBias,
            set: (NN, nN) => {
              NN.parallaxScaleBias = nN
            }
          },
          metadata: nN
        }, UO, QO), (0, ZN.i)(NN, null, be, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: NN => "disableLighting" in NN,
            get: NN => NN.disableLighting,
            set: (NN, nN) => {
              NN.disableLighting = nN
            }
          },
          metadata: nN
        }, lO, xO), (0, ZN.i)(NN, null, Ge, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: NN => "forceIrradianceInFragment" in NN,
            get: NN => NN.forceIrradianceInFragment,
            set: (NN, nN) => {
              NN.forceIrradianceInFragment = nN
            }
          },
          metadata: nN
        }, aO, PO), (0, ZN.i)(NN, null, se, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: NN => "maxSimultaneousLights" in NN,
            get: NN => NN.maxSimultaneousLights,
            set: (NN, nN) => {
              NN.maxSimultaneousLights = nN
            }
          },
          metadata: nN
        }, EO, mO), (0, ZN.i)(NN, null, ce, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: NN => "invertNormalMapX" in NN,
            get: NN => NN.invertNormalMapX,
            set: (NN, nN) => {
              NN.invertNormalMapX = nN
            }
          },
          metadata: nN
        }, WO, zO), (0, ZN.i)(NN, null, oe, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: NN => "invertNormalMapY" in NN,
            get: NN => NN.invertNormalMapY,
            set: (NN, nN) => {
              NN.invertNormalMapY = nN
            }
          },
          metadata: nN
        }, qO, AO), (0, ZN.i)(NN, null, ye, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: NN => "twoSidedLighting" in NN,
            get: NN => NN.twoSidedLighting,
            set: (NN, nN) => {
              NN.twoSidedLighting = nN
            }
          },
          metadata: nN
        }, NV, nV), (0, ZN.i)(NN, null, Ce, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAlphaFresnel" in NN,
            get: NN => NN.useAlphaFresnel,
            set: (NN, nN) => {
              NN.useAlphaFresnel = nN
            }
          },
          metadata: nN
        }, eV, tV), (0, ZN.i)(NN, null, Me, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: NN => "useLinearAlphaFresnel" in NN,
            get: NN => NN.useLinearAlphaFresnel,
            set: (NN, nN) => {
              NN.useLinearAlphaFresnel = nN
            }
          },
          metadata: nN
        }, OV, VV), (0, ZN.i)(NN, null, De, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "environmentBRDFTexture" in NN,
            get: NN => NN.environmentBRDFTexture,
            set: (NN, nN) => {
              NN.environmentBRDFTexture = nN
            }
          },
          metadata: nN
        }, uV, KV), (0, ZN.i)(NN, null, pe, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: NN => "forceNormalForward" in NN,
            get: NN => NN.forceNormalForward,
            set: (NN, nN) => {
              NN.forceNormalForward = nN
            }
          },
          metadata: nN
        }, HV, FV), (0, ZN.i)(NN, null, ve, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: NN => "enableSpecularAntiAliasing" in NN,
            get: NN => NN.enableSpecularAntiAliasing,
            set: (NN, nN) => {
              NN.enableSpecularAntiAliasing = nN
            }
          },
          metadata: nN
        }, fV, rV), (0, ZN.i)(NN, null, Ie, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: NN => "useHorizonOcclusion" in NN,
            get: NN => NN.useHorizonOcclusion,
            set: (NN, nN) => {
              NN.useHorizonOcclusion = nN
            }
          },
          metadata: nN
        }, dV, LV), (0, ZN.i)(NN, null, Se, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: NN => "useRadianceOcclusion" in NN,
            get: NN => NN.useRadianceOcclusion,
            set: (NN, nN) => {
              NN.useRadianceOcclusion = nN
            }
          },
          metadata: nN
        }, BV, jV), (0, ZN.i)(NN, null, ke, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: NN => "unlit" in NN,
            get: NN => NN.unlit,
            set: (NN, nN) => {
              NN.unlit = nN
            }
          },
          metadata: nN
        }, TV, hV), (0, ZN.i)(NN, null, Ue, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: NN => "applyDecalMapAfterDetailMap" in NN,
            get: NN => NN.applyDecalMapAfterDetailMap,
            set: (NN, nN) => {
              NN.applyDecalMapAfterDetailMap = nN
            }
          },
          metadata: nN
        }, RV, XV), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN.PBRMATERIAL_OPAQUE = Jn.PBRMATERIAL_OPAQUE, NN.PBRMATERIAL_ALPHATEST = Jn.PBRMATERIAL_ALPHATEST, NN.PBRMATERIAL_ALPHABLEND = Jn.PBRMATERIAL_ALPHABLEND, NN.PBRMATERIAL_ALPHATESTANDBLEND = Jn.PBRMATERIAL_ALPHATESTANDBLEND, NN.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = Jn.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, NN
    })();
    const kO = "KHR_materials_diffuse_transmission";

    function UO(NN, nN) {
      const eN = nN.subSurface;
      let tN = null;
      return eN.translucencyIntensityTexture ? tN = eN.translucencyIntensityTexture : eN.thicknessTexture && eN.useMaskFromThicknessTexture && (tN = eN.thicknessTexture), tN && !eN.useGltfStyleTextures ? (GN.c.Warn(`${NN}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${nN.name}`, 1), null) : tN
    }
    class QO {
      constructor(NN) {
        this.name = kO, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof SO && this._isExtensionEnabled(eN)) {
          const nN = UO(NN, eN);
          return nN && tN.push(nN), eN.subSurface.translucencyColorTexture && tN.push(eN.subSurface.translucencyColorTexture), tN
        }
        return tN
      }
      _isExtensionEnabled(NN) {
        if (NN.unlit) return !1;
        const nN = NN.subSurface;
        return !!nN.isTranslucencyEnabled && (!NN.unlit && !nN.useAlbedoToTintTranslucency && nN.useGltfStyleTextures && 1 === nN.volumeIndexOfRefraction && 0 === nN.minimumThickness && 0 === nN.maximumThickness)
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((tN => {
          if (eN instanceof SO && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            const tN = eN.subSurface,
              ON = UO(NN, eN),
              VN = 0 == tN.translucencyIntensity ? void 0 : tN.translucencyIntensity,
              uN = this._exporter._materialExporter.getTextureInfo(ON) ?? void 0,
              KN = !tN.translucencyColor || tN.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : tN.translucencyColor.muN(),
              HN = this._exporter._materialExporter.getTextureInfo(tN.translucencyColorTexture) ?? void 0,
              FN = {
                diffuseTransmissionFactor: VN,
                diffuseTransmissionTexture: uN,
                diffuseTransmissionColorFactor: KN,
                diffuseTransmissionColorTexture: HN
              };
            (uN || HN) && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions = nN.extensions || {}, nN.extensions[kO] = FN
          }
          tN(nN)
        }))
      }
    }
    let lO = !1;

    function xO() {
      lO || (lO = !0, vt.RegisterExtension(kO, (NN => new QO(NN))))
    }
    xO();
    const aO = "KHR_materials_dispersion";
    class PO {
      constructor() {
        this.name = aO, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(NN) {
        if (NN.unlit) return !1;
        const nN = NN.subSurface;
        return !(!nN.isRefractionEnabled && !nN.isDispersionEnabled)
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof SO && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            const NN = {
              dispersion: eN.subSurface.dispersion
            };
            nN.extensions = nN.extensions || {}, nN.extensions[aO] = NN
          }
          NN(nN)
        }))
      }
    }
    let EO = !1;

    function mO() {
      EO || (EO = !0, vt.RegisterExtension(aO, (() => new PO)))
    }
    mO();
    const WO = "KHR_materials_emissive_strength";
    class zO {
      constructor() {
        this.name = WO, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(NN, nN, eN) {
        return await new Promise((NN => {
          if (!(eN instanceof SO)) return NN(nN);
          const tN = eN.emissiveColor.scale(eN.emissiveIntensity),
            ON = Math.max(...tN.muN());
          if (ON > 1) {
            nN.emissiveFactor = tN.scale(1 / ON).muN(), this._wasUsed = !0;
            const NN = {
              emissiveStrength: ON
            };
            nN.extensions || (nN.extensions = {}), nN.extensions[WO] = NN
          } else nN.emissiveFactor = tN.muN();
          return NN(nN)
        }))
      }
    }
    let qO = !1;

    function AO() {
      qO || (qO = !0, vt.RegisterExtension(WO, (() => new zO)))
    }
    AO();
    const NV = "KHR_materials_ior";
    class nV {
      constructor() {
        this.name = NV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(NN) {
        return !NN.unlit && (NN instanceof ne ? 1.5 != NN.specularIor : NN instanceof SO && (void 0 != NN.indexOfRefraction && 1.5 != NN.indexOfRefraction))
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof SO && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            const NN = {
              ior: eN.indexOfRefraction
            };
            nN.extensions = nN.extensions || {}, nN.extensions[NV] = NN
          } else if (eN instanceof ne && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            const NN = {
              ior: eN.specularIor
            };
            nN.extensions = nN.extensions || {}, nN.extensions[NV] = NN
          }
          NN(nN)
        }))
      }
    }
    let eV = !1;

    function tV() {
      eV || (eV = !0, vt.RegisterExtension(NV, (() => new nV)))
    }
    tV();
    const OV = "KHR_materials_iridescence";
    class VV {
      constructor(NN) {
        this.name = OV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof Jn) {
          if (eN.iridescence.isEnabled) return eN.iridescence.texture && tN.push(eN.iridescence.texture), eN.iridescence.thicknessTexture && eN.iridescence.thicknessTexture !== eN.iridescence.texture && tN.push(eN.iridescence.thicknessTexture), tN
        } else if (eN instanceof ne && eN.thinFilmWeight > 0) return eN.thinFilmWeightTexture && tN.push(eN.thinFilmWeightTexture), eN.thinFilmThicknessTexture && eN.thinFilmThicknessTexture !== eN.thinFilmWeightTexture && tN.push(eN.thinFilmThicknessTexture), tN;
        return []
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof Jn) {
            if (!eN.iridescence.isEnabled) return void NN(nN);
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const tN = this._exporter._materialExporter.getTextureInfo(eN.iridescence.texture),
              ON = this._exporter._materialExporter.getTextureInfo(eN.iridescence.thicknessTexture),
              VN = {
                iridescenceFactor: eN.iridescence.intensity,
                iridescenceIor: eN.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: eN.iridescence.minimumThickness,
                iridescenceThicknessMaximum: eN.iridescence.maximumThickness,
                iridescenceTexture: tN ?? void 0,
                iridescenceThicknessTexture: ON ?? void 0
              };
            null === VN.iridescenceTexture && null === VN.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[OV] = VN
          } else if (eN instanceof ne) {
            if (eN.thinFilmWeight <= 0) return void NN(nN);
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const tN = this._exporter._materialExporter.getTextureInfo(eN.thinFilmWeightTexture),
              ON = this._exporter._materialExporter.getTextureInfo(eN.thinFilmThicknessTexture),
              VN = {
                iridescenceFactor: eN.thinFilmWeight,
                iridescenceIor: eN.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * eN.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * eN.thinFilmThickness,
                iridescenceTexture: tN ?? void 0,
                iridescenceThicknessTexture: ON ?? void 0
              };
            null === VN.iridescenceTexture && null === VN.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[OV] = VN
          }
          NN(nN)
        }))
      }
    }
    let uV = !1;

    function KV() {
      uV || (uV = !0, vt.RegisterExtension(OV, (NN => new VV(NN))))
    }
    KV();
    const HV = "KHR_materials_sheen";
    class FV {
      constructor(NN) {
        this.name = HV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        return eN instanceof SO && eN.sheen.isEnabled && eN.sheen.texture ? [eN.sheen.texture] : []
      }
      async postExportMaterialAsync(NN, nN, eN) {
        return await new Promise((NN => {
          if (eN instanceof SO) {
            if (!eN.sheen.isEnabled) return void NN(nN);
            this._wasUsed = !0, null == nN.extensions && (nN.extensions = {});
            const tN = {
              sheenColorFactor: eN.sheen.color.muN(),
              sheenRoughnessFactor: eN.sheen.roughness ?? 0
            };
            null === tN.sheenColorTexture && null === tN.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(eN), eN.sheen.texture && (tN.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(eN.sheen.texture) ?? void 0), eN.sheen.textureRoughness && !eN.sheen.useRoughnessFromMainTexture ? tN.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(eN.sheen.textureRoughness) ?? void 0 : eN.sheen.texture && eN.sheen.useRoughnessFromMainTexture && (tN.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(eN.sheen.texture) ?? void 0), nN.extensions[HV] = tN
          }
          NN(nN)
        }))
      }
    }
    let fV = !1;

    function rV() {
      fV || (fV = !0, vt.RegisterExtension(HV, (NN => new FV(NN))))
    }
    rV();
    const dV = "KHR_materials_fuzz";

    function LV(NN, nN) {
      const eN = new cN.d(nN.name, nN.UW());
      return eN._texture = NN, eN.coordinatesIndex = nN.coordinatesIndex, nN instanceof cN.d && (eN.uOffset = nN.uOffset, eN.vOffset = nN.vOffset, eN.uScale = nN.uScale, eN.vScale = nN.vScale, eN.wAng = nN.wAng), eN.wrapU = nN.wrapU, eN.wrapV = nN.wrapV, eN
    }
    class BV {
      constructor(NN) {
        this.name = dV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = NN
      }
      dispose() {
        for (const NN of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[NN].dispose()
        }
        this._mergedTexturesMap = {};
        for (const NN of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[NN].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        if (eN instanceof ne) {
          const NN = [];
          if (eN.fuzzWeight > 0) {
            eN.fuzzWeightTexture && NN.push(eN.fuzzWeightTexture);
            let nN = !1;
            if (eN.fuzzRoughnessTexture && (eN._useFuzzRoughnessFromTextureAlpha ? NN.push(eN.fuzzRoughnessTexture) : nN = !0), eN.fuzzColorTexture && !nN && NN.push(eN.fuzzColorTexture), nN) {
              const nN = function(NN) {
                const nN = NN.fuzzColorTexture,
                  eN = nN && nN.getInternalTexture() ? nN.getInternalTexture().uniqueId : "NoFuzzColor",
                  tN = NN.fuzzRoughnessTexture;
                return `FuzzColor_${eN}_FuzzRoughness_${tN&&tN.getInternalTexture()?tN.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(eN);
              if (!this._cachedInternalTexturesMap[nN]) {
                const NN = await async function(NN) {
                  const nN = NN.UW(),
                    eN = NN.fuzzColorTexture,
                    tN = NN.fuzzRoughnessTexture;
                  return eN || tN ? (await Fe("FuzzTexture", de(eN ? fe(eN, 0) : re(1), eN ? fe(eN, 1) : re(1), eN ? fe(eN, 2) : re(1), tN ? fe(tN, NN._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : re(1)), nN)).getInternalTexture() : null
                }(eN);
                NN && (this._cachedInternalTexturesMap[nN] = NN)
              }
              this._cachedInternalTexturesMap[nN] && (eN.fuzzColorTexture && (this._mergedTexturesMap[eN.fuzzColorTexture.uniqueId] = LV(this._cachedInternalTexturesMap[nN], eN.fuzzColorTexture), NN.push(this._mergedTexturesMap[eN.fuzzColorTexture.uniqueId])), eN.fuzzRoughnessTexture && (this._mergedTexturesMap[eN.fuzzRoughnessTexture.uniqueId] = LV(this._cachedInternalTexturesMap[nN], eN.fuzzRoughnessTexture), NN.push(this._mergedTexturesMap[eN.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return NN
        }
        return []
      }
      async postExportMaterialAsync(NN, nN, eN) {
        return await new Promise((NN => {
          if (eN instanceof ne) {
            if (0 == eN.fuzzWeight) return void NN(nN);
            this._wasUsed = !0, null == nN.extensions && (nN.extensions = {});
            const tN = {
              fuzzFactor: eN.fuzzWeight,
              fuzzColorFactor: eN.fuzzColor.muN(),
              fuzzRoughnessFactor: eN.fuzzRoughness
            };
            let ON, VN;
            eN.fuzzWeightTexture && (tN.fuzzTexture = this._exporter._materialExporter.getTextureInfo(eN.fuzzWeightTexture) ?? void 0), eN.fuzzColorTexture && (ON = this._mergedTexturesMap[eN.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[eN.fuzzColorTexture.uniqueId] : eN.fuzzColorTexture, tN.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(ON) ?? void 0), eN.fuzzRoughnessTexture && (VN = this._mergedTexturesMap[eN.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[eN.fuzzRoughnessTexture.uniqueId] : eN.fuzzRoughnessTexture, tN.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(VN) ?? void 0), null === tN.fuzzColorTexture && null === tN.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[dV] = tN
          }
          NN(nN)
        }))
      }
    }
    let jV = !1;

    function TV() {
      jV || (jV = !0, vt.RegisterExtension(dV, (NN => new BV(NN))))
    }
    TV();
    const hV = "KHR_materials_specular";
    class RV {
      constructor(NN) {
        this.name = hV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        return eN instanceof SO && this._isExtensionEnabled(eN) ? (eN.metallicReflectanceTexture && tN.push(eN.metallicReflectanceTexture), eN.reflectanceTexture && tN.push(eN.reflectanceTexture), tN) : tN
      }
      _isExtensionEnabled(NN) {
        return !NN.unlit && (void 0 != NN.metallicF0Factor && 1 != NN.metallicF0Factor || void 0 != NN.metallicReflectanceColor && !NN.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(NN))
      }
      _hasTexturesExtension(NN) {
        return null != NN.metallicReflectanceTexture || null != NN.reflectanceTexture
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          var tN;
          if (eN instanceof SO && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0, nN.extensions = nN.extensions || {};
            const NN = this._exporter._materialExporter.getTextureInfo(eN.metallicReflectanceTexture) ?? void 0,
              tN = this._exporter._materialExporter.getTextureInfo(eN.reflectanceTexture) ?? void 0,
              ON = {
                specularFactor: 1 == eN.metallicF0Factor ? void 0 : eN.metallicF0Factor,
                specularTexture: NN,
                specularColorFactor: eN.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : eN.metallicReflectanceColor.muN(),
                specularColorTexture: tN
              };
            this._hasTexturesExtension(eN) && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[hV] = ON
          } else if (eN instanceof ne) {
            nN.extensions = nN.extensions || {};
            const ON = this._exporter._materialExporter.getTextureInfo(eN.specularWeightTexture) ?? void 0,
              VN = this._exporter._materialExporter.getTextureInfo(eN.specularColorTexture) ?? void 0,
              uN = 1 == eN.specularWeight ? void 0 : eN.specularWeight,
              KN = eN.specularColor.equalsFloats(1, 1, 1) ? void 0 : eN.specularColor.muN();
            if (!VN && !ON && void 0 === uN && void 0 === KN) return NN(nN);
            this._wasUsed = !0;
            const HN = {
                specularEdgeColorEnabled: !0
              },
              FN = {
                specularFactor: uN,
                specularTexture: ON,
                specularColorFactor: KN,
                specularColorTexture: VN,
                extensions: {}
              };
            FN.extensions.EXT_materials_specular_edge_color = HN, (tN = this._exporter._glTF).extensionsUsed || (tN.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (ON || VN) && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[hV] = FN
          }
          NN(nN)
        }))
      }
    }
    let XV = !1;

    function YV() {
      XV || (XV = !0, vt.RegisterExtension(hV, (NN => new RV(NN))))
    }
    YV();
    const gV = "KHR_materials_transmission";
    class JV {
      constructor(NN) {
        this.name = gV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof SO) {
          if (this._isExtensionEnabled(eN)) return eN.subSurface.refractionIntensityTexture && eN.subSurface.useGltfStyleTextures && tN.push(eN.subSurface.refractionIntensityTexture), tN
        } else eN instanceof ne && (eN.transmissionWeight > 0 && eN.transmissionWeightTexture && (tN.push(eN.transmissionWeightTexture), eN.transmissionColorTexture && tN.push(eN.transmissionColorTexture)), eN.subsurfaceWeight > 0 && eN.subsurfaceWeightTexture && tN.push(eN.subsurfaceWeightTexture));
        return tN
      }
      _isExtensionEnabled(NN) {
        if (NN instanceof ne && !NN.unlit) return NN.transmissionWeight > 0 || NN.subsurfaceWeight > 0;
        if (NN instanceof SO && !NN.unlit) {
          const nN = NN.subSurface;
          return nN.isRefractionEnabled && void 0 != nN.refractionIntensity && 0 != nN.refractionIntensity || null != nN.refractionIntensityTexture && nN.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(NN, nN, eN) {
        if (!this._isExtensionEnabled(eN)) return nN;
        if (eN instanceof SO) {
          this._wasUsed = !0;
          const tN = eN.subSurface,
            ON = {
              transmissionFactor: 0 === tN.refractionIntensity ? void 0 : tN.refractionIntensity
            };
          if (tN.refractionIntensityTexture)
            if (tN.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(eN);
              const NN = this._exporter._materialExporter.getTextureInfo(tN.refractionIntensityTexture);
              NN && (ON.transmissionTexture = NN)
            } else GN.c.Warn(`${NN}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          nN.extensions || (nN.extensions = {}), nN.extensions[gV] = ON
        } else if (eN instanceof ne) {
          this._wasUsed = !0;
          const NN = {
            transmissionFactor: (1 - eN.transmissionWeight) * eN.subsurfaceWeight + eN.transmissionWeight
          };
          if (eN.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(eN);
            const nN = this._exporter._materialExporter.getTextureInfo(eN.transmissionWeightTexture);
            nN && (NN.transmissionTexture = nN)
          } else if (eN.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(eN);
            const nN = this._exporter._materialExporter.getTextureInfo(eN.subsurfaceWeightTexture);
            nN && (NN.transmissionTexture = nN)
          }
          if (0 == eN.transmissionDepth && (!eN.transmissionColor.equals(aN.d.White()) || eN.transmissionColorTexture) && nN.pbrMetallicRoughness && (nN.pbrMetallicRoughness.baseColorFactor || (nN.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), nN.pbrMetallicRoughness.baseColorFactor[0] *= eN.transmissionColor.r, nN.pbrMetallicRoughness.baseColorFactor[1] *= eN.transmissionColor.g, nN.pbrMetallicRoughness.baseColorFactor[2] *= eN.transmissionColor.b, eN.transmissionColorTexture && !nN.pbrMetallicRoughness.baseColorTexture)) {
            const NN = this._exporter._materialExporter.getTextureInfo(eN.transmissionColorTexture);
            NN && (nN.pbrMetallicRoughness.baseColorTexture = NN, this._exporter._materialNeedsUVsSet.add(eN))
          }
          nN.extensions || (nN.extensions = {}), nN.extensions[gV] = NN
        }
        return nN
      }
    }
    let iV = !1;

    function wV() {
      iV || (iV = !0, vt.RegisterExtension(gV, (NN => new JV(NN))))
    }
    wV();
    var ZV = eN(45044);
    const bV = "KHR_materials_unlit";
    class GV {
      constructor() {
        this.name = bV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          let tN = !1;
          eN instanceof SO ? tN = eN.unlit : eN instanceof ZV.g && (tN = eN.disableLighting), tN && (this._wasUsed = !0, null == nN.extensions && (nN.extensions = {}), nN.extensions[bV] = {}), NN(nN)
        }))
      }
    }
    let sV = !1;

    function cV() {
      sV || (sV = !0, vt.RegisterExtension(bV, (() => new GV)))
    }
    cV();
    const oV = "KHR_materials_volume";
    class yV {
      constructor(NN) {
        this.name = oV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof SO) {
          if (this._isExtensionEnabled(eN)) return eN.subSurface.thicknessTexture && tN.push(eN.subSurface.thicknessTexture), tN
        } else eN instanceof ne && (eN.transmissionWeight > 0 || eN.subsurfaceWeight > 0) && eN.geometryThicknessTexture && tN.push(eN.geometryThicknessTexture);
        return tN
      }
      _isExtensionEnabled(NN) {
        if (NN.unlit) return !1;
        const nN = NN.subSurface;
        return !(!nN.isRefractionEnabled && !nN.isTranslucencyEnabled) && (void 0 != nN.maximumThickness && 0 != nN.maximumThickness || void 0 != nN.tintColorAtDistance && nN.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != nN.tintColor && nN.tintColor != aN.d.White() || this._hasTexturesExtension(NN))
      }
      _hasTexturesExtension(NN) {
        return null != NN.subSurface.thicknessTexture
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof SO && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            const NN = eN.subSurface,
              tN = {
                thicknessFactor: 0 == NN.maximumThickness ? void 0 : NN.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(NN.thicknessTexture) ?? void 0,
                attenuationDistance: NN.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : NN.tintColorAtDistance,
                attenuationColor: NN.tintColor.equalsFloats(1, 1, 1) ? void 0 : NN.tintColor.muN()
              };
            this._hasTexturesExtension(eN) && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions = nN.extensions || {}, nN.extensions[oV] = tN
          } else if (eN instanceof ne) {
            const NN = eN.transmissionWeight > 0 && !eN.geometryThinWalled,
              tN = eN.subsurfaceWeight > 0 && !eN.geometryThinWalled;
            if (NN || tN) {
              this._wasUsed = !0;
              const ON = eN.geometryThickness,
                VN = this._exporter._materialExporter.getTextureInfo(eN.geometryThicknessTexture) ?? void 0;
              let uN;
              VN && this._exporter._materialNeedsUVsSet.add(eN);
              const KN = aN.d.White().muN();
              if (NN && eN.transmissionDepth > 0) {
                const NN = 1 / eN.transmissionDepth;
                let nN = new IN.q(-Math.log(eN.transmissionColor.r) * NN, -Math.log(eN.transmissionColor.g) * NN, -Math.log(eN.transmissionColor.b) * NN);
                const tN = new IN.q(eN.transmissionScatter.r * NN, eN.transmissionScatter.g * NN, eN.transmissionScatter.b * NN),
                  ON = nN.subtract(tN),
                  VN = Math.min(ON.x, ON.y, ON.z);
                VN < 0 && (ON.x = ON.x - VN, ON.y = ON.y - VN, ON.z = ON.z - VN), nN = ON.add(tN);
                uN = 1 / Math.max(nN.x, nN.y, nN.z), KN[0] = Math.exp(-nN.x * uN), KN[1] = Math.exp(-nN.y * uN), KN[2] = Math.exp(-nN.z * uN)
              } else uN = Number.MAX_VALUE, KN[0] = 1, KN[1] = 1, KN[2] = 1;
              let HN = 1;
              const FN = aN.d.White().muN();
              if (tN) {
                const NN = eN.subsurfaceRadius,
                  nN = eN.subsurfaceRadiusScale,
                  tN = new IN.q(nN.r, nN.g, nN.b).multiplyByFloats(NN, NN, NN),
                  ON = new IN.q(1 / Math.max(tN.x, 1e-6), 1 / Math.max(tN.y, 1e-6), 1 / Math.max(tN.z, 1e-6));
                HN = 1 / Math.max(ON.x, ON.y, ON.z), FN[0] = Math.exp(-ON.x * HN), FN[1] = Math.exp(-ON.y * HN), FN[2] = Math.exp(-ON.z * HN)
              }
              const fN = (1 - eN.transmissionWeight) * eN.subsurfaceWeight,
                rN = fN + eN.transmissionWeight,
                dN = 1 / Math.max(rN, 1e-6),
                LN = eN.transmissionWeight * dN,
                BN = fN * dN,
                jN = KN.map(((NN, nN) => NN * LN + FN[nN] * BN)),
                TN = {
                  thicknessFactor: ON,
                  thicknessTexture: VN,
                  attenuationDistance: uN * LN + HN * BN,
                  attenuationColor: jN
                };
              nN.extensions = nN.extensions || {}, nN.extensions[oV] = TN
            }
          }
          NN(nN)
        }))
      }
    }
    let CV = !1;

    function MV() {
      CV || (CV = !0, vt.RegisterExtension(oV, (NN => new yV(NN))))
    }
    MV();
    const DV = "KHR_materials_volume_scatter";
    class pV {
      constructor(NN) {
        this.name = DV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        return eN instanceof ne && (eN.transmissionWeight > 0 && eN.transmissionScatterTexture && tN.push(eN.transmissionScatterTexture), eN.subsurfaceWeight > 0 && eN.subsurfaceColorTexture && tN.push(eN.subsurfaceColorTexture)), tN
      }
      _isExtensionEnabled(NN) {
        if (NN.unlit) return !1;
        const nN = NN.transmissionWeight > 0 && !NN.geometryThinWalled && NN.transmissionDepth > 0 && !NN.transmissionScatter.equals(aN.d.Black()),
          eN = NN.subsurfaceWeight > 0 && !NN.geometryThinWalled;
        return !(!nN && !eN)
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          if (eN instanceof ne && this._isExtensionEnabled(eN)) {
            this._wasUsed = !0;
            let NN = IN.q.Zero(),
              tN = 0;
            if (eN.transmissionWeight > 0) {
              NN = function(NN) {
                const nN = new IN.q(Math.sqrt(1 - NN.x), Math.sqrt(1 - NN.y), Math.sqrt(1 - NN.z)),
                  eN = new IN.q(1, 1, 1),
                  tN = eN.subtract(nN),
                  ON = eN.subtract(new IN.q(.139, .139, .139).multiplyInPlace(nN)),
                  VN = eN.add(new IN.q(1.17, 1.17, 1.17).multiplyInPlace(nN));
                return tN.multiplyInPlace(ON).divideInPlace(VN)
              }(new IN.q(eN.transmissionScatter.r, eN.transmissionScatter.g, eN.transmissionScatter.b)), tN = eN.transmissionScatterAnisotropy
            }
            const ON = IN.q.Zero();
            let VN = 0;
            eN.subsurfaceWeight > 0 && (ON.set(eN.subsurfaceColor.r, eN.subsurfaceColor.g, eN.subsurfaceColor.b), VN = eN.subsurfaceScatterAnisotropy);
            const uN = (1 - eN.transmissionWeight) * eN.subsurfaceWeight,
              KN = uN + eN.transmissionWeight,
              HN = 1 / Math.max(KN, 1e-6),
              FN = eN.transmissionWeight * HN,
              fN = uN * HN,
              rN = {
                multiscatterColorFactor: NN.multiplyByFloats(FN, FN, FN).addInPlace(ON.multiplyByFloats(fN, fN, fN)).muN(),
                scatterAnisotropy: tN * FN + VN * fN
              };
            if (eN.subsurfaceWeight > 0 && eN.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(eN);
              const NN = this._exporter._materialExporter.getTextureInfo(eN.subsurfaceColorTexture);
              NN && (rN.multiscatterColorTexture = NN)
            } else if (eN.transmissionWeight > 0 && eN.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(eN);
              const NN = this._exporter._materialExporter.getTextureInfo(eN.transmissionScatterTexture);
              NN && (rN.multiscatterColorTexture = NN)
            }
            nN.extensions = nN.extensions || {}, nN.extensions[DV] = rN
          }
          NN(nN)
        }))
      }
    }
    let vV = !1;

    function IV() {
      vV || (vV = !0, vt.RegisterExtension(DV, (NN => new pV(NN)), 101))
    }
    IV();
    const SV = "KHR_materials_diffuse_roughness";
    class kV {
      constructor(NN) {
        this.name = SV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(NN, nN, eN) {
        const tN = [];
        if (eN instanceof Jn) {
          if (eN._baseDiffuseRoughness) return eN._baseDiffuseRoughnessTexture && tN.push(eN._baseDiffuseRoughnessTexture), tN
        } else if (eN instanceof ne && eN.baseDiffuseRoughness) return eN.baseDiffuseRoughnessTexture && tN.push(eN.baseDiffuseRoughnessTexture), tN;
        return []
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          let tN = null,
            ON = null;
          if (eN instanceof Jn ? (tN = eN._baseDiffuseRoughness, ON = eN._baseDiffuseRoughnessTexture) : eN instanceof ne && (tN = eN.baseDiffuseRoughness, ON = eN.baseDiffuseRoughnessTexture), !tN) return void NN(nN);
          this._wasUsed = !0, nN.extensions = nN.extensions || {};
          const VN = {
            diffuseRoughnessFactor: tN,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(ON) ?? void 0
          };
          null !== VN.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(eN), nN.extensions[SV] = VN, NN(nN)
        }))
      }
    }
    let UV = !1;

    function QV() {
      UV || (UV = !0, vt.RegisterExtension(SV, (NN => new kV(NN))))
    }
    QV();
    const lV = "KHR_materials_openpbr";
    class xV {
      constructor() {
        this.name = lV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(NN, nN, eN) {
        return new Promise((NN => {
          eN instanceof ne && (this._wasUsed = !0, nN.extensions = nN.extensions || {}, nN.extensions[lV] = {}), NN(nN)
        }))
      }
    }
    let aV = !1;

    function PV() {
      aV || (aV = !0, vt.RegisterExtension(lV, (() => new xV)))
    }
    PV();
    const EV = "KHR_texture_transform";
    class mV {
      constructor() {
        this.name = EV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(NN, nN, eN) {
        if (eN.UW() || Zn.l.Warn(`${NN}: "scene" is not defined for Babylon texture ${eN.name}!`), (0 !== eN.uAng || 0 !== eN.vAng) && (Zn.l.Warn(`${NN}: Texture ${eN.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== eN.uRotationCenter || 0 !== eN.vRotationCenter)) return;
        const tN = {};
        let ON = !1;
        if (0 === eN.uOffset && 0 === eN.vOffset || (tN.offset = [eN.uOffset, eN.vOffset], ON = !0), 1 === eN.uScale && 1 === eN.vScale || (tN.scale = [eN.uScale, eN.vScale], ON = !0), 0 !== eN.wAng) {
          if (0 !== eN.uRotationCenter || 0 !== eN.vRotationCenter) {
            if (eN.homogeneousRotationInUVTransform && eN.uScale !== eN.vScale) return void Zn.l.Warn(`${NN}: Texture ${eN.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${EV}.`);
            Zn.l.Warn(`${NN}: Texture ${eN.name} with non-origin rotation center will be exported using an adjusted offset with ${EV}.`), tN.offset = function(NN) {
              const {
                uOffset: nN,
                vOffset: eN,
                uRotationCenter: tN,
                vRotationCenter: ON,
                uScale: VN,
                vScale: uN,
                wAng: KN
              } = NN, HN = Math.cos(KN), FN = Math.sin(KN), fN = tN * VN, rN = ON * uN;
              return [nN + (fN * (1 - HN) + rN * FN), eN + (rN * (1 - HN) - fN * FN)]
            }(eN)
          }
          tN.rotation = -eN.wAng, ON = !0
        }
        0 !== eN.coordinatesIndex && (tN.texCoord = eN.coordinatesIndex, ON = !0), ON && (this._wasUsed = !0, nN.extensions || (nN.extensions = {}), nN.extensions[EV] = tN)
      }
    }
    let WV = !1;

    function zV() {
      WV || (WV = !0, vt.RegisterExtension(EV, (() => new mV)))
    }
    zV();
    var qV = eN(44810);
    const AV = "KHR_texture_basisu";
    class Nu {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(NN) {
        this.name = AV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      postExportTexture(NN, nN) {
        const eN = this._exporter._textures[nN.index],
          tN = eN.source;
        if (void 0 === tN) return;
        const ON = this._exporter._images[tN];
        "image/ktx2" === (ON.mimeType || (0, qV.i)(ON.uri)) && (eN.source = void 0, eN.extensions || (eN.extensions = {}), eN.extensions[AV] = {
          source: tN
        }, this._wasUsed = !0)
      }
    }
    let nu = !1;

    function eu() {
      nu || (nu = !0, vt.RegisterExtension(AV, (NN => new Nu(NN))))
    }
    eu();
    const tu = "EXT_texture_webp";
    class Ou {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(NN) {
        this.name = tu, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      postExportTexture(NN, nN) {
        const eN = this._exporter._textures[nN.index],
          tN = eN.source;
        if (void 0 === tN) return;
        const ON = this._exporter._images[tN];
        "image/webp" === (ON.mimeType || (0, qV.i)(ON.uri)) && (eN.source = void 0, eN.extensions || (eN.extensions = {}), eN.extensions[tu] = {
          source: tN
        }, this._wasUsed = !0)
      }
    }
    let Vu = !1;

    function uu() {
      Vu || (Vu = !0, vt.RegisterExtension(tu, (NN => new Ou(NN))))
    }
    uu();
    const Ku = "EXT_texture_avif";
    class Hu {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(NN) {
        this.name = Ku, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = NN
      }
      dispose() {}
      postExportTexture(NN, nN) {
        const eN = this._exporter._textures[nN.index],
          tN = eN.source;
        if (void 0 === tN) return;
        const ON = this._exporter._images[tN];
        "image/avif" === (ON.mimeType || (0, qV.i)(ON.uri)) && (eN.source = void 0, eN.extensions || (eN.extensions = {}), eN.extensions[Ku] = {
          source: tN
        }, this._wasUsed = !0)
      }
    }
    let Fu = !1;

    function fu() {
      Fu || (Fu = !0, vt.RegisterExtension(Ku, (NN => new Hu(NN))))
    }
    fu();
    class ru {
      static CreateSTL(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          VN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          HN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const FN = function(NN, nN, eN) {
            const ON = [3 * NN[eN], 3 * NN[eN + 1], 3 * NN[eN + 2]],
              VN = [new tN.AB(nN[ON[0]], nN[ON[0] + 2], nN[ON[0] + 1]), new tN.AB(nN[ON[1]], nN[ON[1] + 2], nN[ON[1] + 1]), new tN.AB(nN[ON[2]], nN[ON[2] + 2], nN[ON[2] + 1])],
              uN = VN[0].subtract(VN[1]),
              KN = VN[2].subtract(VN[1]);
            return {
              v: VN,
              n: tN.AB.Cross(KN, uN).normalize()
            }
          },
          rN = function(NN, nN, eN, tN) {
            return nN = dN(NN, nN, eN.x, tN), nN = dN(NN, nN, eN.y, tN), dN(NN, nN, eN.z, tN)
          },
          dN = function(NN, nN, eN, tN) {
            return NN.setFloat32(nN, eN, tN), nN + 4
          },
          BN = function(NN) {
            if (KN) {
              let nN = NN;
              NN instanceof LN.c && (nN = NN.LfN);
              const eN = nN.getVerticesData(fN.d.PositionKind, !0, !0);
              if (!eN) return [];
              const ON = tN.AB.Zero();
              let VN;
              for (VN = 0; VN < eN.length; VN += 3) tN.AB.TransformCoordinatesFromFloatsToRef(eN[VN], eN[VN + 1], eN[VN + 2], NN.computeWorldMatrix(!0), ON).toArray(eN, VN);
              return eN
            }
            return NN.getVerticesData(fN.d.PositionKind) || []
          };
        KN && (uN = !0);
        let jN = "",
          TN = 0,
          hN = 0;
        if (ON) {
          for (let eN = 0; eN < NN.length; eN++) {
            const nN = NN[eN].WuN();
            TN += nN ? nN.length / 3 : 0
          }
          const nN = new ArrayBuffer(84 + 50 * TN);
          jN = new DataView(nN), hN += 80, jN.setUint32(hN, TN, VN), hN += 4
        } else HN || (jN = "solid stlmesh\r\n");
        for (let tN = 0; tN < NN.length; tN++) {
          const nN = NN[tN];
          !ON && HN && (jN += "solid " + nN.name + "\r\n"), !uN && nN instanceof dt.c && nN.bakeCurrentTransformIntoVertices();
          const eN = BN(nN),
            KN = nN.WuN() || [];
          for (let NN = 0; NN < KN.length; NN += 3) {
            const nN = FN(KN, eN, NN);
            ON ? (hN = rN(jN, hN, nN.n, VN), hN = rN(jN, hN, nN.v[0], VN), hN = rN(jN, hN, nN.v[1], VN), hN = rN(jN, hN, nN.v[2], VN), hN += 2) : (jN += "\tfacet normal " + nN.n.x + " " + nN.n.y + " " + nN.n.z + "\r\n", jN += "\t\touter loop\r\n", jN += "\t\t\tvertex " + nN.v[0].x + " " + nN.v[0].y + " " + nN.v[0].z + "\r\n", jN += "\t\t\tvertex " + nN.v[1].x + " " + nN.v[1].y + " " + nN.v[1].z + "\r\n", jN += "\t\t\tvertex " + nN.v[2].x + " " + nN.v[2].y + " " + nN.v[2].z + "\r\n", jN += "\t\tendloop\r\n", jN += "\tendfacet\r\n")
          }!ON && HN && (jN += "endsolid " + name + "\r\n")
        }
        if (ON || HN || (jN += "endsolid stlmesh"), nN) {
          const NN = document.createElement("a"),
            nN = new Blob([jN], {
              type: "application/octet-stream"
            });
          NN.href = window.URL.createObjectURL(nN), NN.download = eN + ".stl", NN.click()
        }
        return jN
      }
    }

    function du(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ON = [];
      for (let VN = 0; VN < NN.length / eN; VN++) {
        const uN = NN[VN * eN] * (tN ? -1 : 1),
          KN = NN[VN * eN + 1],
          HN = NN[VN * eN + 2];
        ON.push(`(${uN.toPrecision(nN.precision)}, ${KN.toPrecision(nN.precision)}, ${HN.toPrecision(nN.precision)})`)
      }
      return ON.join(", ")
    }

    function Lu(NN, nN) {
      const eN = [];
      for (let tN = 0; tN < NN.length / 2; tN++) {
        const ON = NN[2 * tN],
          VN = NN[2 * tN + 1];
        eN.push(`(${ON.toPrecision(nN.precision)}, ${(1-VN).toPrecision(nN.precision)})`)
      }
      return eN.join(", ")
    }

    function Bu(NN, nN, eN, tN) {
      const ON = NN.getVerticesData(fN.d.PositionKind),
        VN = NN.getVerticesData(fN.d.NormalKind);
      if (ON && VN) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${eN}"\n\t\tint[] faceVertexCounts = [${function(NN){const nN=NN.WuN()?.length?NN.getTotalIndices():NN.getTotalVertices();return Array(nN/3).fill(3).join(", ")}(NN)}]\n\t\tint[] faceVertexIndices = [${function(NN){const nN=NN.WuN(),eN=nN?.length??NN.getTotalVertices(),tN=[];if(null!==nN)for(let ON=0;ON<eN;ON++)tN.push(nN[ON]);else for(let ON=0;ON<eN;ON++)tN.push(ON);return tN.join(", ")}(NN)}]\n\t\tnormal3f[] normals = [${du(VN,nN,void 0,tN)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${du(ON,nN,void 0,tN)}]\n        ${function(NN,nN){let eN="";for(let ON=0;ON<4;ON++){const tN=ON>0?ON:"",VN=NN.getVerticesData(fN.d.UVKind+(tN?tN+1:""));VN&&(eN+=`\n\t\ttexCoord2f[] primvars:st${tN} = [${Lu(VN,nN)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const tN=NN.getVerticesData(fN.d.ColorKind);return tN&&(eN+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        du(tN, nN, tN.length / NN.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),eN}(NN,nN)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function ju(NN, nN, eN, tN) {
      return `\n        def "Geometry"\n        {\n        ${Bu(NN,nN,eN,tN)}\n        }\n        `
    }

    function Tu(NN) {
      let nN = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return nN += NN, fflate.strToU8(nN)
    }

    function hu(NN) {
      const nN = NN.m;
      return `( ${Ru(nN,0)}, ${Ru(nN,4)}, ${Ru(nN,8)}, ${Ru(nN,12)} )`
    }

    function Ru(NN, nN) {
      return `(${NN[nN+0]}, ${NN[nN+1]}, ${NN[nN+2]}, ${NN[nN+3]})`
    }

    function Xu(NN, nN) {
      const eN = "Object_" + NN.uniqueId,
        tN = hu(nN);
      return `def Xform "${eN}" (\n\tprepend references = @./geometries/Geometry_${NN.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${tN}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${NN.material.uniqueId}>\n}\n\n`
    }

    function Yu(NN) {
      switch (NN) {
        case iN.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case iN.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case iN.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function gu(NN) {
      return `(${NN.x}, ${NN.y})`
    }

    function Ju(NN) {
      return `(${NN.r}, ${NN.g}, ${NN.b})`
    }

    function iu(NN) {
      return "image/jpeg" === NN || "image/png" === NN
    }

    function wu(NN, nN, eN, ON, VN, uN) {
      const KN = NN.getInternalTexture().uniqueId + "_" + NN.invertY,
        FN = NN.mimeType || (0, HN.d)(NN.getInternalTexture()?.url ?? ""),
        fN = iu(FN) ? FN : "image/png",
        rN = "image/jpeg" === fN ? "jpg" : "png";
      VN[KN] = {
        texture: NN,
        mimeType: fN,
        ext: rN
      };
      const dN = NN.coordinatesIndex > 0 ? "st" + NN.coordinatesIndex : "st",
        LN = new tN.Vector2(NN.uScale, NN.vScale),
        BN = new tN.Vector2(NN.uOffset, NN.vOffset),
        jN = NN.wAng,
        TN = Math.sin(jN),
        hN = Math.cos(jN);
      return BN.y = 1 - BN.y - LN.y, BN.x += TN * LN.x, BN.y += (1 - hN) * LN.y, `\n    def Shader "PrimvarReader_${eN}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${dN}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${eN}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${nN.uniqueId}/PrimvarReader_${eN}.outputs:result>\n        float inputs:rotation = ${(jN*(180/Math.PI)).toFixed(uN.precision)}\n        float2 inputs:scale = ${gu(LN)}\n        float2 inputs:translation = ${gu(BN)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${NN.uniqueId}_${eN}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${KN}.${rN}@\n        float2 inputs:st.connect = </Root/Materials/Material_${nN.uniqueId}/Transform2d_${eN}.outputs:result>\n        ${ON?"float4 inputs:scale = "+function(NN){return`(${NN.r}, ${NN.g}, ${NN.b}, 1.0)`}(ON):""}\n        token inputs:sourceColorSpace = "${NN.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${Yu(NN.wrapU)}"\n        token inputs:wrapT = "${Yu(NN.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${nN.needAlphaBlending()||nN.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function Zu(NN, nN, eN) {
      const tN = "\t\t\t",
        ON = [],
        VN = [],
        {
          diffuseMap: uN,
          diffuse: KN,
          alphaCutOff: HN,
          emissiveMap: FN,
          emissive: fN,
          normalMap: rN,
          roughnessMap: dN,
          roughnessChannel: LN,
          roughness: BN,
          metalnessMap: jN,
          metalnessChannel: hN,
          metalness: RN,
          aoMap: XN,
          aoMapChannel: YN,
          aoMapIntensity: gN,
          alphaMap: JN,
          ior: iN,
          clearCoatEnabled: wN,
          clearCoat: ZN,
          clearCoatMap: bN,
          clearCoatRoughness: GN,
          clearCoatRoughnessMap: sN
        } = function(NN) {
          const nN = {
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
          return NN instanceof Ht.StandardMaterial ? {
            ...nN,
            diffuseMap: NN.diffuseTexture,
            diffuse: NN.diffuseColor,
            alphaCutOff: NN.alphaCutOff,
            emissiveMap: NN.emissiveTexture,
            emissive: NN.emissiveColor,
            roughness: 1,
            alphaMap: NN.opacityTexture
          } : NN instanceof Jn ? {
            ...nN,
            diffuseMap: NN._albedoTexture,
            diffuse: NN._albedoColor,
            alphaCutOff: NN._alphaCutOff,
            emissiveMap: NN._emissiveTexture,
            emissive: NN._emissiveColor,
            normalMap: NN._bumpTexture,
            roughnessMap: NN._metallicTexture,
            roughnessChannel: NN._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: NN._roughness ?? 1,
            metalnessMap: NN._metallicTexture,
            metalnessChannel: NN._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: NN._metallic ?? 0,
            aoMap: NN._ambientTexture,
            aoMapChannel: NN._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: NN._ambientTextureStrength,
            alphaMap: NN._opacityTexture,
            ior: NN.subSurface.indexOfRefraction,
            clearCoatEnabled: NN.clearCoat.isEnabled,
            clearCoat: NN.clearCoat.intensity,
            clearCoatMap: NN.clearCoat.texture,
            clearCoatRoughness: NN.clearCoat.roughness,
            clearCoatRoughnessMap: NN.clearCoat.useRoughnessFromMainTexture ? NN.clearCoat.texture : NN.clearCoat.textureRoughness
          } : nN
        }(NN);
      return null !== uN ? (ON.push(`${tN}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${uN.uniqueId}_diffuse.outputs:rgb>`), NN.needAlphaBlending() ? ON.push(`${tN}float inputs:opacity.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${uN.uniqueId}_diffuse.outputs:a>`) : NN.needAlphaTesting() && (ON.push(`${tN}float inputs:opacity.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${uN.uniqueId}_diffuse.outputs:a>`), ON.push(`${tN}float inputs:opacityThreshold = ${HN}`)), VN.push(wu(uN, NN, "diffuse", KN, nN, eN))) : ON.push(`${tN}color3f inputs:diffuseColor = ${Ju(KN||TN.Color3.White())}`), null !== FN ? (ON.push(`${tN}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${FN.uniqueId}_emissive.outputs:rgb>`), VN.push(wu(FN, NN, "emissive", fN, nN, eN))) : fN && fN.toLuminance() > 0 && ON.push(`${tN}color3f inputs:emissiveColor = ${Ju(fN)}`), null !== rN && (ON.push(`${tN}normal3f inputs:normal.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${rN.uniqueId}_normal.outputs:rgb>`), VN.push(wu(rN, NN, "normal", null, nN, eN))), null !== XN && (ON.push(`${tN}float inputs:occlusion.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${XN.uniqueId}_occlusion.outputs:${YN}>`), VN.push(wu(XN, NN, "occlusion", new TN.Color3(gN, gN, gN), nN, eN))), null !== dN ? (ON.push(`${tN}float inputs:roughness.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${dN.uniqueId}_roughness.outputs:${LN}>`), VN.push(wu(dN, NN, "roughness", new TN.Color3(BN, BN, BN), nN, eN))) : ON.push(`${tN}float inputs:roughness = ${BN}`), null !== jN ? (ON.push(`${tN}float inputs:metallic.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${jN.uniqueId}_metallic.outputs:${hN}>`), VN.push(wu(jN, NN, "metallic", new TN.Color3(RN, RN, RN), nN, eN))) : ON.push(`${tN}float inputs:metallic = ${RN}`), null !== JN ? (ON.push(`${tN}float inputs:opacity.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${JN.uniqueId}_opacity.outputs:r>`), ON.push(`${tN}float inputs:opacityThreshold = 0.0001`), VN.push(wu(JN, NN, "opacity", null, nN, eN))) : ON.push(`${tN}float inputs:opacity = ${NN.alpha}`), wN && (null !== bN ? (ON.push(`${tN}float inputs:clearcoat.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${bN.uniqueId}_clearcoat.outputs:r>`), VN.push(wu(bN, NN, "clearcoat", new TN.Color3(ZN, ZN, ZN), nN, eN))) : ON.push(`${tN}float inputs:clearcoat = ${ZN}`), null !== sN ? (ON.push(`${tN}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${NN.uniqueId}/Texture_${sN.uniqueId}_clearcoatRoughness.outputs:g>`), VN.push(wu(sN, NN, "clearcoatRoughness", new TN.Color3(GN, GN, GN), nN, eN))) : ON.push(`${tN}float inputs:clearcoatRoughness = ${GN}`)), ON.push(`${tN}float inputs:ior = ${iN}`), `\n\tdef Material "Material_${NN.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${ON.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${NN.uniqueId}/PreviewSurface.outputs:surface>\n\n${VN.join("\n")}\n\n\t}\n`
    }

    function bu(NN) {
      NN.computeWorldMatrix(!0);
      const nN = NN.getWorldMatrix().clone(),
        eN = NN.UW().useRightHandedSystem;
      let tN = NN.material?._getEffectiveOrientation(NN) ?? NN.sideOrientation,
        uN = !eN,
        KN = NN.parent;
      for (; KN;) {
        if (Ie(KN, eN) && null === KN.parent) {
          eN || (nN.multiplyToRef(KN.getWorldMatrix().invert(), nN), tN = tN === VN.c.ClockWiseSideOrientation ? VN.c.CounterClockWiseSideOrientation : VN.c.ClockWiseSideOrientation), uN = !1;
          break
        }
        KN = KN.parent
      }
      return nN.determinant() < 0 && ON.Tools.Warn(`Mesh ${NN.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: nN,
        windingOrder: tN === VN.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: uN
      }
    }
    async function Gu(NN, nN, eN) {
      const VN = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...nN
      };
      "undefined" === typeof fflate && await ON.Tools.LoadScriptAsync(VN.fflateUrl);
      const uN = {};
      uN[VN.modelFileName] = null;
      let KN = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      KN += function(NN) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===NN.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${NN.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${NN.planeAnchoringAlignment}"`:""}\n            `
      }(VN);
      const HN = {};
      for (const tN of NN.meshes) {
        if (0 === tN.getTotalVertices()) continue;
        const NN = tN,
          nN = NN.geometry,
          FN = NN.material;
        if (!FN || !nN || eN && !eN(NN)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(FN.getClassName())) {
          const eN = "geometries/Geometry_" + nN.uniqueId + ".usda",
            {
              matrix: tN,
              windingOrder: ON,
              convertToRightHanded: fN
            } = bu(NN);
          if (!(eN in uN)) {
            const NN = ju(nN, VN, ON, fN);
            uN[eN] = Tu(NN)
          }
          FN.uniqueId in HN || (HN[FN.uniqueId] = FN), KN += Xu(NN, tN)
        } else ON.Tools.Warn("USDZExportAsync does not support this material type: " + FN.getClassName())
      }
      NN.activeCamera && VN.exportCamera && (KN += function(NN, nN) {
        const eN = "Camera_" + NN.uniqueId,
          ON = hu(tN.Matrix.RotationY(Math.PI).multiply(NN.getWorldMatrix()));
        if (NN.mode === iN.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${eN}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ON}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${NN.minZ.toPrecision(nN.precision)}, ${NN.maxZ.toPrecision(nN.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(NN.orthoLeft||1)+Math.abs(NN.orthoRight||1))).toPrecision(nN.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(NN.orthoTop||1)+Math.abs(NN.orthoBottom||1))).toPrecision(nN.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const tN = NN.zB().getAspectRatio(NN),
            VN = nN.cameraSensorWidth || 35;
          return `def Camera "${eN}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ON}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${NN.minZ.toPrecision(nN.precision)}, ${NN.maxZ.toPrecision(nN.precision)})\n\t\t\tfloat focalLength = ${(VN/(2*Math.tan(.5*NN.fov))).toPrecision(nN.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(VN*tN).toPrecision(nN.precision)}\n\t\t\tfloat verticalAperture = ${(VN/tN).toPrecision(nN.precision)}            \n\t\t}\n\t\n\t`
        }
      }(NN.activeCamera, VN)), KN += "\n            }\n        }";
      const FN = {};
      KN += function(NN, nN, eN) {
        const tN = [];
        for (const ON in NN) {
          const VN = NN[ON];
          tN.push(Zu(VN, nN, eN))
        }
        return `\n    def "Materials"\n{\n${tN.join("")}\n}\n\n`
      }(HN, FN, VN), KN += "\n    }", uN[VN.modelFileName] = fflate.strToU8(KN);
      for (const tN in FN) {
        const {
          texture: NN,
          ext: nN,
          mimeType: eN
        } = FN[tN], ON = await Ye(NN);
        if (ON && iu(ON.mimeType) && ON.mimeType === eN) uN[`textures/Texture_${tN}.${nN}`] = new Uint8Array(ON.data);
        else {
          const ON = NN.getSize(),
            VN = await (0, YN.d)(NN),
            KN = await wN.DumpTools.DumpDataAsync(ON.width, ON.height, VN, eN, void 0, !1, !0);
          uN[`textures/Texture_${tN}.${nN}`] = new Uint8Array(KN).slice()
        }
      }
      let fN = 0;
      for (const tN in uN) {
        const NN = uN[tN];
        if (!NN) continue;
        fN += 34 + tN.length;
        const nN = 63 & fN;
        if (4 !== nN) {
          const eN = new Uint8Array(64 - nN);
          uN[tN] = [NN, {
            extra: {
              12345: eN
            }
          }]
        }
        fN = NN.length
      }
      return fflate.zipSync(uN, {
        level: 0
      })
    }
    var su = eN(45821);
    class cu {
      static Export(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (!NN || 0 === NN.bones.length) throw new Error("Invalid or empty skeleton provided");
        let tN = nN;
        nN && 0 !== nN.length || (tN = NN.animations.map((NN => NN.name)));
        let ON = null;
        for (const FN of tN) {
          const nN = NN.getAnimationRange(FN);
          nN && (ON = ON ? new su.c("animation-range", Math.min(ON.from, nN.from), Math.max(ON.to, nN.to)) : nN)
        }
        if (!ON && (NN.animations.length > 0 && (ON = NN.getAnimationRange(NN.animations[0].name)), !ON)) throw new Error("No animation range found in skeleton");
        const VN = eN || 1 / (NN.animations[0]?.framePerSecond || 30),
          uN = this._BuildBoneHierarchy(NN, tN);
        let KN = 0;
        for (const FN of uN) FN.positionKeys.length > 0 && (KN = Math.max(KN, FN.positionKeys.length)), FN.rotationKeys.length > 0 && (KN = Math.max(KN, FN.rotationKeys.length));
        0 === KN && (KN = Math.floor((ON.to - ON.from) / VN) + 1);
        let HN = "";
        return HN += "HIERARCHY\n", HN += this._ExportHierarchy(uN, 0), HN += "MOTION\n", HN += `Frames: ${KN}\n`, HN += `Frame Time: ${VN.toFixed(6)}\n`, HN += this._ExportMotionData(uN, KN, 0, tN), HN
      }
      static _BuildBoneHierarchy(NN, nN) {
        const eN = new Map,
          tN = [];
        for (const ON of NN.bones) {
          const NN = {
            bone: ON,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          eN.set(ON, NN)
        }
        for (const ON of NN.bones) {
          const NN = eN.get(ON);
          if (ON.animations.length > 0)
            for (const eN of ON.animations) nN.includes(eN.name) && ("position" === eN.targetProperty ? (NN.hasPositionChannels = !0, NN.positionKeys.push(...eN.getKeys())) : "rotationQuaternion" === eN.targetProperty && (NN.hasRotationChannels = !0, NN.rotationKeys.push(...eN.getKeys())));
          if (ON.getParent()) {
            const nN = eN.get(ON.getParent());
            nN && nN.children.push(NN)
          } else tN.push(NN)
        }
        return tN
      }
      static _ExportHierarchy(NN, nN) {
        let eN = "";
        const tN = "    ".repeat(nN);
        for (const ON of NN) {
          const NN = ON.bone;
          if (this._IsEndSite(ON)) {
            eN += `${tN}End Site\n`, eN += `${tN}{\n`;
            const nN = this._GetBoneOffset(NN);
            eN += `${tN}    OFFSET ${nN.x.toFixed(6)} ${nN.y.toFixed(6)} ${nN.z.toFixed(6)}\n`, eN += `${tN}}\n`
          } else {
            eN += `${0===nN?"ROOT":`${tN}JOINT`} ${NN.name}\n`, eN += `${tN}{\n`;
            const VN = this._GetBoneOffset(NN);
            eN += `${tN}    OFFSET ${VN.x.toFixed(6)} ${VN.y.toFixed(6)} ${VN.z.toFixed(6)}\n`;
            const uN = [];
            ON.hasPositionChannels && uN.push("Xposition", "Yposition", "Zposition"), ON.hasRotationChannels && uN.push("Zrotation", "Xrotation", "Yrotation"), uN.length > 0 && (eN += `${tN}    CHANNELS ${uN.length} ${uN.join(" ")}\n`), ON.children.length > 0 && (eN += this._ExportHierarchy(ON.children, nN + 1)), eN += `${tN}}\n`
          }
        }
        return eN
      }
      static _IsEndSite(NN) {
        return 0 === NN.children.length
      }
      static _GetBoneOffset(NN) {
        try {
          if (!NN.getParent()) return NN.getRestMatrix().getTranslation();
          return NN.getLocalMatrix().getTranslation()
        } catch (nN) {
          return tN.AB.Zero()
        }
      }
      static _ExportMotionData(NN, nN, eN, tN) {
        let ON = "";
        for (let VN = 0; VN < nN; VN++) {
          const nN = [];
          this._CollectFrameValues(NN, VN + eN, nN, tN), ON += nN.map((NN => NN.toFixed(6))).join(" ") + "\n"
        }
        return ON
      }
      static _CollectFrameValues(NN, nN, eN, tN) {
        for (const ON of NN)
          if (!this._IsEndSite(ON)) {
            if (ON.hasPositionChannels) {
              const NN = this._GetPositionAtFrameIndex(ON.positionKeys, nN);
              eN.push(NN.x, NN.y, NN.z)
            }
            if (ON.hasRotationChannels) {
              const NN = this._GetRotationAtFrameIndex(ON.rotationKeys, nN),
                tN = this._QuaternionToEuler(NN);
              eN.push(tN.z, tN.x, tN.y)
            }
            ON.children.length > 0 && this._CollectFrameValues(ON.children, nN, eN, tN)
          }
      }
      static _GetPositionAtFrameIndex(NN, nN) {
        if (0 === NN.length) return tN.AB.Zero();
        return NN[Math.max(0, Math.min(nN, NN.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(NN, nN) {
        if (0 === NN.length) return tN.Quaternion.Identity();
        return NN[Math.max(0, Math.min(nN, NN.length - 1))].value.clone()
      }
      static _QuaternionToEuler(NN) {
        const nN = new tN.Matrix;
        NN.toRotationMatrix(nN);
        const eN = nN.m;
        let VN, uN, KN;
        const HN = Math.sqrt(eN[0] * eN[0] + eN[1] * eN[1]);
        return HN > pe.e ? (VN = Math.atan2(eN[6], eN[10]), uN = Math.atan2(-eN[2], HN), KN = Math.atan2(eN[1], eN[0])) : (VN = Math.atan2(-eN[9], eN[5]), uN = Math.atan2(-eN[2], HN), KN = 0), new tN.AB(ON.Tools.ToDegrees(VN), ON.Tools.ToDegrees(uN), ON.Tools.ToDegrees(KN))
      }
    }

    function ou(NN) {
      return "string" === typeof NN?.name
    }
    const yu = Symbol("__xml:meta$__"),
      Cu = Symbol("__xml:name$__");

    function Mu(NN, nN) {
      Object.prototype.hasOwnProperty.call(NN.metadata, yu) || (NN.metadata[yu] = []), NN.metadata[yu].push(nN)
    }

    function Du(NN) {
      return (nN, eN) => {
        nN[Cu] = NN
      }
    }

    function pu() {
      return (NN, nN) => Mu(nN, {
        kind: "none",
        prop: String(nN.name),
        ignore: !0
      })
    }

    function vu(NN) {
      return (nN, eN) => Mu(eN, {
        kind: "attr",
        prop: String(eN.name),
        ...NN
      })
    }

    function Iu(NN) {
      return (nN, eN) => Mu(eN, {
        kind: "elem",
        prop: String(eN.name),
        ...NN
      })
    }

    function Su(NN) {
      const nN = "function" === typeof NN ? NN : NN?.constructor,
        eN = nN?.[Symbol.metadata];
      if (!eN) return [];
      const tN = [];
      let ON = eN;
      for (; ON;) Object.prototype.hasOwnProperty.call(ON, yu) && tN.push(...ON[yu]), ON = Object.getPrototypeOf(ON);
      return tN
    }

    function ku(NN) {
      const nN = NN?.constructor?.[Cu];
      return nN || void 0
    }

    function Uu(NN) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(NN)
    }

    function Qu(NN) {
      if (ou(NN)) return NN;
      const nN = (NN ?? "").trim();
      if (!nN) return {
        name: ""
      };
      const eN = nN.indexOf(":");
      if (-1 === eN) return {
        name: nN
      };
      if (-1 !== nN.indexOf(":", eN + 1)) return {
        name: nN
      };
      const tN = nN.slice(0, eN),
        ON = nN.slice(eN + 1);
      return Uu(tN) && Uu(ON) ? {
        ns: tN,
        name: ON
      } : {
        name: nN
      }
    }

    function lu(NN, nN) {
      return nN ? `${nN}:${NN}` : NN
    }
    const xu = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      au = Object.freeze({
        number: xu
      });

    function Pu(NN) {
      const nN = NN?.eps ?? xu.eps;
      return {
        eps: nN,
        maxDecimalsCap: NN?.maxDecimalsCap ?? xu.maxDecimalsCap,
        trimTrailingZeros: NN?.trimTrailingZeros ?? xu.trimTrailingZeros,
        fixedDecimals: NN?.fixedDecimals,
        allowScientific: NN?.allowScientific ?? xu.allowScientific,
        snapNearZero: NN?.snapNearZero ?? xu.snapNearZero,
        zeroThreshold: NN?.zeroThreshold ?? nN,
        perAttributeEps: NN?.perAttributeEps
      }
    }

    function Eu(NN) {
      return {
        number: Pu(NN?.number)
      }
    }
    class mu {
      constructor(NN) {
        if (this.o = NN, this._o = NN.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(NN) {
        if (!Number.isFinite(NN)) throw new Error(`Cannot format non-finite number: ${NN}`);
        const nN = this._o,
          eN = this._clampInt(nN.maxDecimalsCap ?? 15, 0, 20),
          tN = nN.trimTrailingZeros ?? !0,
          ON = nN.snapNearZero ?? !0,
          VN = nN.zeroThreshold ?? nN.eps,
          uN = 1 / nN.eps;
        let KN, HN = Math.round(NN * uN) / uN;
        if (Object.is(HN, -0) && (HN = 0), ON && Math.abs(HN) <= VN && (HN = 0), KN = void 0 !== nN.fixedDecimals ? this._clampInt(nN.fixedDecimals, 0, eN) : this._clampInt(Math.ceil(-Math.log10(nN.eps)), 0, eN), nN.allowScientific, 0 === KN) return String(Math.trunc(HN));
        let FN = HN.toFixed(KN);
        if (tN && void 0 === nN.fixedDecimals && (FN = FN.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(FN)) throw new Error(`Scientific notation not allowed in XML output: ${FN}`);
        return FN
      }
      _clampInt(NN, nN, eN) {
        return Number.isFinite(NN) ? (NN = Math.trunc(NN), Math.max(nN, Math.min(eN, NN))) : nN
      }
    }

    function Wu(NN) {
      return NN instanceof Date
    }

    function zu(NN) {
      return "string" === typeof NN
    }

    function qu(NN) {
      return "string" === typeof NN || "number" === typeof NN || "boolean" === typeof NN || "bigint" === typeof NN || Wu(NN)
    }

    function Au(NN) {
      return "number" === typeof NN || "boolean" === typeof NN || "bigint" === typeof NN || Wu(NN)
    }
    class NK {
      constructor(NN, nN) {
        this._ns = new Map, this._prefixCount = 0, this._builder = NN, this._format = Eu(nN), this._nFmt = new mu(this._format)
      }
      withNamespace() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        for (const tN of nN) this._assignNamespace(tN);
        return this
      }
      serialize(NN, nN) {
        if (!(nN = nN ?? ku(NN))) throw new Error("can not find name for given object");
        const eN = Qu(nN);
        eN.ns && this._assignNamespace(eN.ns, "xmlns"), this._gatherNamespaces(NN, new WeakSet);
        const tN = this._builder.ele(null, eN.name);
        for (const [ON, VN] of Array.from(this._ns.entries())) tN.att("xmlns", VN, ON);
        this._writeObjectContent(tN, NN, (new WeakSet).add(NN)), this._builder.end()
      }
      _writeObject(NN, nN, eN) {
        if (eN.has(nN)) return;
        if (eN.add(nN), Array.isArray(nN)) {
          for (const tN of nN) Au(tN) || (zu(tN) ? this._builder.text(tN) : this._writeObject(NN, tN, eN));
          return
        }
        const tN = ku(nN);
        if (!tN) return;
        const ON = Qu(tN),
          VN = this._getPrefix(ON),
          uN = lu(ON.name, VN);
        NN.ele(null, uN), this._writeObjectContent(NN, nN, eN), this._builder.end()
      }
      _getPrefix(NN) {
        if (NN.ns) {
          const nN = this._ns.get(NN.ns.toLowerCase());
          if ("xmlns" !== nN) return nN
        }
      }
      _writeObjectContent(NN, nN, eN) {
        const tN = Su(nN) ?? [],
          ON = new Map;
        for (const uN of tN) {
          const NN = ON.get(uN.prop) ?? [];
          NN.push(uN), ON.set(uN.prop, NN)
        }
        const VN = Object.keys(nN).sort(((NN, nN) => {
          const eN = (ON.get(NN) ?? []).some((NN => "attr" === NN.kind));
          return eN === (ON.get(nN) ?? []).some((NN => "attr" === NN.kind)) ? 0 : eN ? -1 : 1
        }));
        for (const uN of VN) {
          const tN = nN[uN];
          if (null === tN || void 0 === tN) continue;
          const VN = ON.get(uN);
          if (VN) {
            if (VN.some((NN => !0 === NN.ignore || "none" === NN.kind))) continue;
            for (const nN of VN) {
              const eN = nN.name ?? nN.prop.toLowerCase();
              if (eN) switch (nN.kind) {
                case "attr": {
                  let ON = null;
                  if ("number" === typeof tN && this._nFmt && (ON = this._nFmt.toString(tN)), nN.formatter) {
                    ON = new nN.formatter(this._format).toString(tN)
                  }
                  if (ON = ON ?? tN.toString(), ON) {
                    const nN = Qu(eN),
                      tN = this._getPrefix(nN),
                      VN = lu(nN.name, tN);
                    NN.att(null, VN, ON)
                  }
                  break
                }
              }
            }
          } else Au(tN) || (zu(tN) ? this._builder.text(tN) : this._writeObject(NN, tN, eN))
        }
      }
      _gatherNamespaces(NN, nN) {
        if (nN.has(NN)) return;
        if (nN.add(NN), Array.isArray(NN)) {
          for (const eN of NN) qu(eN) || this._gatherNamespaces(eN, nN);
          return
        }
        const eN = ku(NN);
        eN && this._assignNamespace(eN);
        const tN = Su(NN) ?? [],
          ON = new Map;
        for (const uN of tN) {
          const NN = ON.get(uN.prop) ?? [];
          NN.push(uN), ON.set(uN.prop, NN)
        }
        const VN = [];
        for (const uN of Object.keys(NN)) {
          const nN = NN[uN];
          if (null === nN || void 0 === nN) continue;
          const eN = ON.get(uN);
          if (eN) {
            if (eN.some((NN => !0 === NN.ignore || "none" === NN.kind))) continue;
            for (const NN of eN) NN.name && this._assignNamespace(NN.name)
          }
          VN.push(nN)
        }
        for (const uN of VN) qu(uN) || this._gatherNamespaces(uN, nN)
      }
      _assignNamespace(NN, nN) {
        const eN = Qu(NN);
        if (eN?.ns) {
          const NN = eN.ns.toLowerCase();
          this._ns.get(NN) || this._ns.set(NN, nN ?? this._buildNsPrefix(NN))
        } else if ("xmlns" === nN) {
          const NN = eN.name.toLowerCase();
          this._ns.get(NN) || this._ns.set(NN, nN ?? this._buildNsPrefix(NN))
        }
      }
      _buildNsPrefix(NN) {
        let nN, eN = !1;
        do {
          nN = "ns" + this._prefixCount++;
          for (const NN of Array.from(this._ns.values()))
            if (NN === nN) {
              eN = !0;
              break
            }
        } while (eN);
        return nN
      }
    }
    class nK {}
    var eK;
    nK.OpenTag = "<", nK.CloseTag = ">", nK.Slash = "/", nK.Question = "?", nK.Quote = '"', nK.Equal = "=", nK.Space = " ", nK.Semicolon = ":", nK.Dec = "<?xml", nK.Xml = "xml", nK.Xmlns = "xmlns", nK.Xsi = "xsi", nK.VersionKeyword = "version", nK.EncodingKeyword = "encoding", nK.StandaloneKeyword = "standalone",
      function(NN) {
        NN[NN.Declaration = 0] = "Declaration", NN[NN.Tag = 1] = "Tag", NN[NN.Attribute = 2] = "Attribute", NN[NN.Text = 3] = "Text"
      }(eK || (eK = {}));
    class tK {
      constructor(NN) {
        this._ctxStack = [], this._d = 0, this._w = NN
      }
      dec(NN, nN, eN) {
        return this._w.write(nK.Dec), this._writeAttStr(nK.VersionKeyword, NN), nN && this._writeAttStr(nK.EncodingKeyword, nN), void 0 !== eN && this._writeAttStr(nK.StandaloneKeyword, eN ? "yes" : "no"), this._w.write(nK.Question, nK.CloseTag), this
      }
      att(NN, nN, eN) {
        const tN = this._peekContext();
        if (!tN) throw new Error("att() without open element");
        if (tN.closed) throw new Error(`att() after start tag closed for <${tN.name}>`);
        if (this._isXmlnsDecl(NN, nN)) {
          if (nN === nK.Xmlns) tN.defaultNs = eN, this._registerNamespace(tN, "", eN), this._writeAttStr(nK.Xmlns, eN);
          else if (NN) this._registerNamespace(tN, nN, eN), this._writeAttStr(`${NN}:${nN}`, eN);
          else {
            const NN = nN.slice(6);
            this._registerNamespace(tN, NN, eN), this._writeAttStr(nN, eN)
          }
          return tN.lastToken = eK.Attribute, this
        }
        let ON = nN;
        if (NN) {
          ON = `${this._ensurePrefixDeclared(tN,NN)}:${nN}`
        }
        return tN.lastToken = eK.Attribute, this._writeAttStr(ON, eN), this
      }
      ele(NN, nN) {
        const eN = this._peekContext();
        eN && this._closeOpenTagIfNeeded(eN);
        let tN = nN;
        if (NN) {
          tN = `${this._lookupPrefix(NN)??NN}:${nN}`
        }
        return this._pushContext(tN, ++this._d), this._w.write(nK.OpenTag, tN), this
      }
      text(NN) {
        const nN = this._peekContext();
        if (!nN) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(nN), nN.lastToken = eK.Text, this._w.write(this._escText(NN)), this
      }
      end() {
        const NN = this._popContext();
        return NN && (this._d--, NN.closed ? this._w.write(nK.OpenTag, nK.Slash, NN.name, nK.CloseTag) : this._w.write(nK.Slash, nK.CloseTag)), this
      }
      _pushContext(NN, nN) {
        const eN = new tK.Context(NN, nN);
        return this._ctxStack.push(eN), eN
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
      _writeAttStr(NN, nN) {
        this._w.write(nK.Space, NN, nK.Equal, nK.Quote, this._escAttr(nN), nK.Quote)
      }
      _lookupPrefix(NN) {
        let nN = this._ctxStack.length - 1;
        if (nN >= 0)
          do {
            const eN = this._ctxStack[nN--],
              tN = eN.ns2prefix?.get(NN);
            if (tN) return tN
          } while (nN >= 0)
      }
      _escText(NN) {
        return NN.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(NN) {
        return this._escText(NN).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(NN, nN) {
        if (NN) return NN === nK.Xmlns;
        const eN = nN.length,
          tN = nK.Xmlns.length;
        return eN >= tN && (nN.startsWith(nK.Xmlns) && (nN.length == tN || nN[tN] == nK.Semicolon))
      }
      _registerNamespace(NN, nN, eN) {
        if (nN === nK.Xml || nN === nK.Xmlns) throw new Error(`reserved prefix '${nN}'`);
        const tN = NN.prefix2ns.get(nN);
        if (tN && tN !== eN) throw new Error(`prefix '${nN}' already bound to a different namespace`);
        NN.ns2prefix.get(eN) || NN.ns2prefix.set(eN, nN), NN.prefix2ns.set(nN, eN)
      }
      _allocPrefix(NN) {
        let nN = 1;
        for (;;) {
          const eN = "ns" + nN++;
          if (!NN.prefix2ns.has(eN)) return eN
        }
      }
      _ensurePrefixDeclared(NN, nN) {
        const eN = this._lookupPrefix(nN);
        if (eN) return eN;
        if (NN.closed) throw new Error(`can not declare namespace after start tag closed for <${NN.name}>`);
        const tN = this._allocPrefix(NN);
        return this._writeAttStr(`${nK.Xmlns}:${tN}`, nN), this._registerNamespace(NN, tN, nN), tN
      }
      _closeOpenTagIfNeeded(NN) {
        NN.closed || (this._w.write(nK.CloseTag), NN.closed = !0)
      }
    }
    tK.Context = class {
      constructor(NN, nN) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = NN, this.depth = nN
      }
    };
    class OK {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        if (0 === nN.length) return this;
        const tN = nN.join("");
        return this._chunks.push(tN), this.count += tN.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class VK {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = NN, this._opts = nN, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        if (0 === nN.length) return this;
        const tN = nN.join("");
        if (0 === tN.length) return this;
        this._pending += tN, this._pendingChars += tN.length;
        const ON = this._opts.flushChars ?? 65536;
        return this._pendingChars >= ON && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const NN = this._encoder.encode(this._pending);
        return this._sink.push(NN), this.count += NN.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const uK = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      KK = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var HK, FK;
    ! function(NN) {
      NN.micron = "micron", NN.millimeter = "millimeter", NN.centimeter = "centimeter", NN.inch = "inch", NN.foot = "foot", NN.meter = "meter"
    }(HK || (HK = {})),
    function(NN) {
      NN.model = "model", NN.solidsupport = "solidsupport", NN.support = "support", NN.surface = "surface", NN.other = "other"
    }(FK || (FK = {}));
    const fK = "http://schemas.openxmlformats.org/package/2006/content-types",
      rK = "http://schemas.openxmlformats.org/package/2006/relationships";
    var dK;
    ! function(NN) {
      NN.Relationships = "application/vnd.openxmlformats-package.relationships+xml", NN.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", NN.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", NN.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", NN.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", NN.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", NN.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", NN.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", NN.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", NN.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", NN.Png = "image/png", NN.Jpeg = "image/jpeg", NN.Tiff = "image/tiff", NN.Xml = "application/xml"
    }(dK || (dK = {}));
    const LK = "_rels/",
      BK = "3D/",
      jK = "3dmodel.model",
      TK = ".rels",
      hK = "[Content_Types].xml";
    class RK {
      static IsKnown(NN) {
        return RK.Known.has(NN)
      }
      static IsThreeDimModel(NN) {
        return NN === RK.ThreeDimModel
      }
    }
    RK.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", RK.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", RK.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", RK.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", RK.Known = new Set([RK.ThreeDimModel, RK.Thumbnail, RK.PrintTicket, RK.MustPreserve]);
    let XK = (() => {
        let NN, nN, eN = [Du({
            ns: fK,
            name: "Types"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfContentTypes"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      YK = (() => {
        let NN, nN, eN, tN, ON = [Du({
            ns: fK,
            name: "Default"
          })],
          VN = [],
          uN = [],
          KN = [],
          HN = [],
          FN = [];
        nN = class {
          constructor(NN, nN) {
            this.ext = (0, ZN.m)(this, uN, void 0), this.ct = ((0, ZN.m)(this, KN), (0, ZN.m)(this, HN, void 0)), (0, ZN.m)(this, FN), this.ext = NN, this.ct = nN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfContentType"), (() => {
          const fN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: {
              ns: fK,
              name: "Extension"
            }
          })], tN = [vu({
            name: {
              ns: fK,
              name: "ContentType"
            }
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: NN => "ext" in NN,
              get: NN => NN.ext,
              set: (NN, nN) => {
                NN.ext = nN
              }
            },
            metadata: fN
          }, uN, KN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: NN => "ct" in NN,
              get: NN => NN.ct,
              set: (NN, nN) => {
                NN.ct = nN
              }
            },
            metadata: fN
          }, HN, FN), (0, ZN.i)(null, NN = {
            value: nN
          }, ON, {
            kind: "class",
            name: nN.name,
            metadata: fN
          }, null, VN), nN = NN.value, fN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fN
          }), (0, ZN.m)(nN, VN)
        })(), nN
      })(),
      gK = (() => {
        let NN, nN, eN = [Du({
            ns: rK,
            name: "Relationships"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfRelationships"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      JK = (() => {
        let NN, nN, eN, tN, ON, VN = [Du({
            ns: rK,
            name: "Relationship"
          })],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        nN = class {
          constructor(NN, nN, eN) {
            this.id = (0, ZN.m)(this, KN, void 0), this.type = ((0, ZN.m)(this, HN), (0, ZN.m)(this, FN, void 0)), this.target = ((0, ZN.m)(this, fN), (0, ZN.m)(this, rN, void 0)), (0, ZN.m)(this, dN), this.id = NN, this.type = nN, this.target = eN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfRelationship"), (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "Id"
          })], tN = [vu({
            name: "Type"
          })], ON = [vu({
            name: "Target"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: NN => "id" in NN,
              get: NN => NN.id,
              set: (NN, nN) => {
                NN.id = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: NN => "type" in NN,
              get: NN => NN.type,
              set: (NN, nN) => {
                NN.type = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: NN => "target" in NN,
              get: NN => NN.target,
              set: (NN, nN) => {
                NN.target = nN
              }
            },
            metadata: LN
          }, rN, dN), (0, ZN.i)(null, NN = {
            value: nN
          }, VN, {
            kind: "class",
            name: nN.name,
            metadata: LN
          }, null, uN), nN = NN.value, LN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          }), (0, ZN.m)(nN, uN)
        })(), nN
      })();
    class iK {
      constructor(NN, nN, eN) {
        this.contentTypes = NN, this.relationships = nN, this.model = eN
      }
    }
    class wK {
      static Zero() {
        return new wK([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(NN) {
        this.values = NN
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class ZK {
      constructor(NN) {
        this.o = NN, this._f = new mu(NN)
      }
      toString(NN) {
        return NN.values.map((NN => this._f.toString(NN))).join(" ")
      }
    }
    let bK = (() => {
        let NN, nN, eN, tN, ON, VN = [Du({
            ns: uK,
            name: "model"
          })],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        nN = class {
          constructor() {
            this.unit = (0, ZN.m)(this, KN, HK.millimeter), this.requiredextensions = ((0, ZN.m)(this, HN), (0, ZN.m)(this, FN, void 0)), this.recommendedextensions = ((0, ZN.m)(this, fN), (0, ZN.m)(this, rN, void 0)), this.metadata = (0, ZN.m)(this, dN)
          }
        };
        return (0, ZN.o)(nN, "ThreeMfModel"), (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "unit"
          })], tN = [vu({
            name: "requiredextensions"
          })], ON = [vu({
            name: "recommendedextensions"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: NN => "unit" in NN,
              get: NN => NN.unit,
              set: (NN, nN) => {
                NN.unit = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: NN => "requiredextensions" in NN,
              get: NN => NN.requiredextensions,
              set: (NN, nN) => {
                NN.requiredextensions = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: NN => "recommendedextensions" in NN,
              get: NN => NN.recommendedextensions,
              set: (NN, nN) => {
                NN.recommendedextensions = nN
              }
            },
            metadata: LN
          }, rN, dN), (0, ZN.i)(null, NN = {
            value: nN
          }, VN, {
            kind: "class",
            name: nN.name,
            metadata: LN
          }, null, uN), nN = NN.value, LN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          })
        })(), nN.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, ZN.m)(nN, uN), nN
      })(),
      GK = (() => {
        let NN, nN, eN, tN, ON, VN = [Du({
            ns: uK,
            name: "meta"
          })],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        nN = class {
          constructor(NN, nN, eN, tN) {
            this.name = (0, ZN.m)(this, KN, void 0), this.preserve = ((0, ZN.m)(this, HN), (0, ZN.m)(this, FN, void 0)), this.type = ((0, ZN.m)(this, fN), (0, ZN.m)(this, rN, void 0)), this.value = (0, ZN.m)(this, dN), this.name = NN, this.value = nN, this.preserve = eN, this.type = tN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfMeta"), (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "name"
          })], tN = [vu({
            name: "preserve"
          })], ON = [vu({
            name: "type"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: NN => "name" in NN,
              get: NN => NN.name,
              set: (NN, nN) => {
                NN.name = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: NN => "preserve" in NN,
              get: NN => NN.preserve,
              set: (NN, nN) => {
                NN.preserve = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: NN => "type" in NN,
              get: NN => NN.type,
              set: (NN, nN) => {
                NN.type = nN
              }
            },
            metadata: LN
          }, rN, dN), (0, ZN.i)(null, NN = {
            value: nN
          }, VN, {
            kind: "class",
            name: nN.name,
            metadata: LN
          }, null, uN), nN = NN.value, LN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          }), (0, ZN.m)(nN, uN)
        })(), nN
      })(),
      sK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "metadatagroup"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfMetadataGroup"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      cK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "resources"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.object = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfResources"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      oK = (() => {
        let NN, nN, eN, tN, ON, VN, uN, KN, HN, FN = [Du({
            ns: uK,
            name: "object"
          })],
          fN = [],
          rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [],
          hN = [],
          RN = [],
          XN = [],
          YN = [],
          gN = [],
          JN = [],
          iN = [],
          wN = [];
        nN = class {
          constructor(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FK.model;
            this.id = (0, ZN.m)(this, rN, void 0), this.type = ((0, ZN.m)(this, dN), (0, ZN.m)(this, LN, void 0)), this.thumbnail = ((0, ZN.m)(this, BN), (0, ZN.m)(this, jN, void 0)), this.partnumber = ((0, ZN.m)(this, TN), (0, ZN.m)(this, hN, void 0)), this.name = ((0, ZN.m)(this, RN), (0, ZN.m)(this, XN, void 0)), this.pid = ((0, ZN.m)(this, YN), (0, ZN.m)(this, gN, void 0)), this.pindex = ((0, ZN.m)(this, JN), (0, ZN.m)(this, iN, void 0)), this.metadatagroup = (0, ZN.m)(this, wN), this.id = NN, this.type = nN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfObject"), (() => {
          const bN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "id"
          })], tN = [vu({
            name: "type"
          })], ON = [vu({
            name: "thumbnail"
          })], VN = [vu({
            name: "partnumber"
          })], uN = [vu({
            name: "name"
          })], KN = [vu({
            name: "pid"
          })], HN = [vu({
            name: "pindex"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: NN => "id" in NN,
              get: NN => NN.id,
              set: (NN, nN) => {
                NN.id = nN
              }
            },
            metadata: bN
          }, rN, dN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: NN => "type" in NN,
              get: NN => NN.type,
              set: (NN, nN) => {
                NN.type = nN
              }
            },
            metadata: bN
          }, LN, BN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: NN => "thumbnail" in NN,
              get: NN => NN.thumbnail,
              set: (NN, nN) => {
                NN.thumbnail = nN
              }
            },
            metadata: bN
          }, jN, TN), (0, ZN.i)(null, null, VN, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: NN => "partnumber" in NN,
              get: NN => NN.partnumber,
              set: (NN, nN) => {
                NN.partnumber = nN
              }
            },
            metadata: bN
          }, hN, RN), (0, ZN.i)(null, null, uN, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: NN => "name" in NN,
              get: NN => NN.name,
              set: (NN, nN) => {
                NN.name = nN
              }
            },
            metadata: bN
          }, XN, YN), (0, ZN.i)(null, null, KN, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: NN => "pid" in NN,
              get: NN => NN.pid,
              set: (NN, nN) => {
                NN.pid = nN
              }
            },
            metadata: bN
          }, gN, JN), (0, ZN.i)(null, null, HN, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: NN => "pindex" in NN,
              get: NN => NN.pindex,
              set: (NN, nN) => {
                NN.pindex = nN
              }
            },
            metadata: bN
          }, iN, wN), (0, ZN.i)(null, NN = {
            value: nN
          }, FN, {
            kind: "class",
            name: nN.name,
            metadata: bN
          }, null, fN), nN = NN.value, bN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bN
          }), (0, ZN.m)(nN, fN)
        })(), nN
      })(),
      yK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "mesh"
          })],
          tN = [];
        nN = class {
          constructor(NN, nN) {
            this.vertices = NN ?? new CK, this.triangles = nN ?? new DK
          }
        };
        return (0, ZN.o)(nN, "ThreeMfMesh"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      CK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "vertices"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfVertices"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      MK = (() => {
        let NN, nN, eN, tN, ON, VN = [Du({
            ns: uK,
            name: "vertex"
          })],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        nN = class {
          constructor() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, ZN.m)(this, KN, void 0), this.y = ((0, ZN.m)(this, HN), (0, ZN.m)(this, FN, void 0)), this.z = ((0, ZN.m)(this, fN), (0, ZN.m)(this, rN, void 0)), (0, ZN.m)(this, dN), this.x = NN, this.y = nN, this.z = eN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfVertex"), (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "x"
          })], tN = [vu({
            name: "y"
          })], ON = [vu({
            name: "z"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: NN => "x" in NN,
              get: NN => NN.x,
              set: (NN, nN) => {
                NN.x = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: NN => "y" in NN,
              get: NN => NN.y,
              set: (NN, nN) => {
                NN.y = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: NN => "z" in NN,
              get: NN => NN.z,
              set: (NN, nN) => {
                NN.z = nN
              }
            },
            metadata: LN
          }, rN, dN), (0, ZN.i)(null, NN = {
            value: nN
          }, VN, {
            kind: "class",
            name: nN.name,
            metadata: LN
          }, null, uN), nN = NN.value, LN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          }), (0, ZN.m)(nN, uN)
        })(), nN
      })(),
      DK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "triangles"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfTriangles"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      pK = (() => {
        let NN, nN, eN, tN, ON, VN, uN, KN, HN, FN = [Du({
            ns: uK,
            name: "triangle"
          })],
          fN = [],
          rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [],
          hN = [],
          RN = [],
          XN = [],
          YN = [],
          gN = [],
          JN = [],
          iN = [],
          wN = [];
        nN = class {
          constructor(NN, nN, eN) {
            this.v1 = (0, ZN.m)(this, rN, void 0), this.v2 = ((0, ZN.m)(this, dN), (0, ZN.m)(this, LN, void 0)), this.v3 = ((0, ZN.m)(this, BN), (0, ZN.m)(this, jN, void 0)), this.p1 = ((0, ZN.m)(this, TN), (0, ZN.m)(this, hN, void 0)), this.p2 = ((0, ZN.m)(this, RN), (0, ZN.m)(this, XN, void 0)), this.p3 = ((0, ZN.m)(this, YN), (0, ZN.m)(this, gN, void 0)), this.pid = ((0, ZN.m)(this, JN), (0, ZN.m)(this, iN, void 0)), (0, ZN.m)(this, wN), this.v1 = NN, this.v2 = nN, this.v3 = eN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfTriangle"), (() => {
          const bN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "v1"
          })], tN = [vu({
            name: "v2"
          })], ON = [vu({
            name: "v3"
          })], VN = [vu({
            name: "p1"
          })], uN = [vu({
            name: "p2"
          })], KN = [vu({
            name: "p3"
          })], HN = [vu({
            name: "pid"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: NN => "v1" in NN,
              get: NN => NN.v1,
              set: (NN, nN) => {
                NN.v1 = nN
              }
            },
            metadata: bN
          }, rN, dN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: NN => "v2" in NN,
              get: NN => NN.v2,
              set: (NN, nN) => {
                NN.v2 = nN
              }
            },
            metadata: bN
          }, LN, BN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: NN => "v3" in NN,
              get: NN => NN.v3,
              set: (NN, nN) => {
                NN.v3 = nN
              }
            },
            metadata: bN
          }, jN, TN), (0, ZN.i)(null, null, VN, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: NN => "p1" in NN,
              get: NN => NN.p1,
              set: (NN, nN) => {
                NN.p1 = nN
              }
            },
            metadata: bN
          }, hN, RN), (0, ZN.i)(null, null, uN, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: NN => "p2" in NN,
              get: NN => NN.p2,
              set: (NN, nN) => {
                NN.p2 = nN
              }
            },
            metadata: bN
          }, XN, YN), (0, ZN.i)(null, null, KN, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: NN => "p3" in NN,
              get: NN => NN.p3,
              set: (NN, nN) => {
                NN.p3 = nN
              }
            },
            metadata: bN
          }, gN, JN), (0, ZN.i)(null, null, HN, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: NN => "pid" in NN,
              get: NN => NN.pid,
              set: (NN, nN) => {
                NN.pid = nN
              }
            },
            metadata: bN
          }, iN, wN), (0, ZN.i)(null, NN = {
            value: nN
          }, FN, {
            kind: "class",
            name: nN.name,
            metadata: bN
          }, null, fN), nN = NN.value, bN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bN
          }), (0, ZN.m)(nN, fN)
        })(), nN
      })(),
      vK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "components"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.component = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfComponents"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      IK = (() => {
        let NN, nN, eN, tN, ON = [Du({
            ns: uK,
            name: "component"
          })],
          VN = [],
          uN = [],
          KN = [],
          HN = [],
          FN = [];
        nN = class {
          constructor(NN, nN) {
            this.objectid = (0, ZN.m)(this, uN, void 0), this.transform = ((0, ZN.m)(this, KN), (0, ZN.m)(this, HN, void 0)), (0, ZN.m)(this, FN), this.objectid = NN, this.transform = nN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfComponent"), (() => {
          const fN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "objectid"
          })], tN = [vu({
            name: "transform",
            formatter: ZK
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: NN => "objectid" in NN,
              get: NN => NN.objectid,
              set: (NN, nN) => {
                NN.objectid = nN
              }
            },
            metadata: fN
          }, uN, KN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: NN => "transform" in NN,
              get: NN => NN.transform,
              set: (NN, nN) => {
                NN.transform = nN
              }
            },
            metadata: fN
          }, HN, FN), (0, ZN.i)(null, NN = {
            value: nN
          }, ON, {
            kind: "class",
            name: nN.name,
            metadata: fN
          }, null, VN), nN = NN.value, fN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fN
          }), (0, ZN.m)(nN, VN)
        })(), nN
      })(),
      SK = (() => {
        let NN, nN, eN, tN = [Du({
            ns: uK,
            name: "basematerials"
          })],
          ON = [],
          VN = [],
          uN = [];
        nN = class {
          constructor(NN) {
            this.id = (0, ZN.m)(this, VN, void 0), this.base = ((0, ZN.m)(this, uN), []), this.id = NN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfBaseMaterials"), (() => {
          const KN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "id"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: NN => "id" in NN,
              get: NN => NN.id,
              set: (NN, nN) => {
                NN.id = nN
              }
            },
            metadata: KN
          }, VN, uN), (0, ZN.i)(null, NN = {
            value: nN
          }, tN, {
            kind: "class",
            name: nN.name,
            metadata: KN
          }, null, ON), nN = NN.value, KN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KN
          }), (0, ZN.m)(nN, ON)
        })(), nN
      })(),
      kK = (() => {
        let NN, nN, eN, tN, ON = [Du({
            ns: uK,
            name: "base"
          })],
          VN = [],
          uN = [],
          KN = [],
          HN = [],
          FN = [];
        nN = class {
          constructor(NN, nN) {
            this.name = (0, ZN.m)(this, uN, void 0), this.displaycolor = ((0, ZN.m)(this, KN), (0, ZN.m)(this, HN, void 0)), (0, ZN.m)(this, FN), this.name = NN, this.displaycolor = nN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfBase"), (() => {
          const fN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "name"
          })], tN = [vu({
            name: "displaycolor"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: NN => "name" in NN,
              get: NN => NN.name,
              set: (NN, nN) => {
                NN.name = nN
              }
            },
            metadata: fN
          }, uN, KN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: NN => "displaycolor" in NN,
              get: NN => NN.displaycolor,
              set: (NN, nN) => {
                NN.displaycolor = nN
              }
            },
            metadata: fN
          }, HN, FN), (0, ZN.i)(null, NN = {
            value: nN
          }, ON, {
            kind: "class",
            name: nN.name,
            metadata: fN
          }, null, VN), nN = NN.value, fN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fN
          }), (0, ZN.m)(nN, VN)
        })(), nN
      })(),
      UK = (() => {
        let NN, nN, eN = [Du({
            ns: uK,
            name: "build"
          })],
          tN = [];
        nN = class {
          constructor() {
            this.item = []
          }
        };
        return (0, ZN.o)(nN, "ThreeMfBuild"), (() => {
          const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ZN.i)(null, NN = {
            value: nN
          }, eN, {
            kind: "class",
            name: nN.name,
            metadata: ON
          }, null, tN), nN = NN.value, ON && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ON
          }), (0, ZN.m)(nN, tN)
        })(), nN
      })(),
      QK = (() => {
        let NN, nN, eN, tN, ON, VN = [Du({
            ns: uK,
            name: "item"
          })],
          uN = [],
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        nN = class {
          constructor(NN, nN, eN) {
            this.objectid = (0, ZN.m)(this, KN, void 0), this.transform = ((0, ZN.m)(this, HN), (0, ZN.m)(this, FN, void 0)), this.partnumber = ((0, ZN.m)(this, fN), (0, ZN.m)(this, rN, void 0)), this.metadatagroup = (0, ZN.m)(this, dN), this.objectid = NN, this.transform = nN, this.partnumber = eN
          }
        };
        return (0, ZN.o)(nN, "ThreeMfItem"), (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          eN = [vu({
            name: "objectid"
          })], tN = [vu({
            name: "transform",
            formatter: ZK
          })], ON = [vu({
            name: "partnumber"
          })], (0, ZN.i)(null, null, eN, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: NN => "objectid" in NN,
              get: NN => NN.objectid,
              set: (NN, nN) => {
                NN.objectid = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, ZN.i)(null, null, tN, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: NN => "transform" in NN,
              get: NN => NN.transform,
              set: (NN, nN) => {
                NN.transform = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, ZN.i)(null, null, ON, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: NN => "partnumber" in NN,
              get: NN => NN.partnumber,
              set: (NN, nN) => {
                NN.partnumber = nN
              }
            },
            metadata: LN
          }, rN, dN), (0, ZN.i)(null, NN = {
            value: nN
          }, VN, {
            kind: "class",
            name: nN.name,
            metadata: LN
          }, null, uN), nN = NN.value, LN && Object.defineProperty(nN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          }), (0, ZN.m)(nN, uN)
        })(), nN
      })();
    class lK {
      constructor(NN, nN) {
        this._object = new oK(NN, nN)
      }
      withName(NN) {
        return this._object.name = NN, this
      }
      withThumbnail(NN) {
        return this._object.thumbnail = NN, this
      }
      withProperty(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = NN, this._object.id = nN, this
      }
      build() {
        return this._object
      }
      reset(NN, nN) {
        this._object = new oK(NN, nN)
      }
    }
    class xK extends lK {
      constructor(NN) {
        super(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FK.model), this._object.content = new vK
      }
      withComponent(NN, nN) {
        return this._object.content.component.push(new IK(NN, nN)), this
      }
    }
    class aK extends lK {
      constructor(NN) {
        super(NN, FK.model)
      }
      withPostProcessHandlers(NN, nN) {
        return this._vh = NN, this._th = nN, this
      }
      withData(NN) {
        return this._object.content = this._buildMesh(NN), this
      }
      withMaterial(NN, nN) {
        return this._object.pid = NN, this._object.pindex = nN, this
      }
      _buildMesh(NN) {
        const nN = this._buildVertices(NN.positions),
          eN = this._buildTriangle(NN.indices);
        return new yK(nN, eN)
      }
      _buildVertices(NN) {
        const nN = new CK;
        if (NN)
          for (let eN = 0; eN < NN.length;) {
            const tN = NN[eN++],
              ON = NN[eN++],
              VN = NN[eN++];
            let uN = new MK(tN, ON, VN);
            this._vh && (uN = this._vh(uN)), nN.vertex.push(uN)
          }
        return nN
      }
      _buildTriangle(NN) {
        const nN = new DK;
        if (NN)
          for (let eN = 0; eN < NN.length;) {
            const tN = NN[eN++],
              ON = NN[eN++],
              VN = NN[eN++];
            let uN = new pK(tN, ON, VN);
            this._th && (uN = this._th(uN)), nN.triangle.push(uN)
          }
        return nN
      }
    }
    class PK {
      constructor(NN) {
        this._m = new SK(NN)
      }
      withColor(NN, nN) {
        this._m.base = this._m.base ?? [];
        let eN = this._m.base.find((nN => nN.name.toLowerCase() === NN.toLowerCase()));
        return eN ? (eN.displaycolor = this._rgbaToHex(nN), this) : (eN = new kK(NN, this._rgbaToHex(nN)), this._m.base.push(eN), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(NN) {
        const nN = NN => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(NN, 1 / 2.2)))),
          eN = nN(NN.r).toString(16).padStart(2, "0").toUpperCase(),
          tN = nN(NN.g).toString(16).padStart(2, "0").toUpperCase(),
          ON = nN(NN.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof NN.a) {
          return `#${eN}${tN}${ON}${Math.round(Math.min(255,Math.max(0,255*NN.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${eN}${tN}${ON}`
      }
    }
    class EK {
      constructor() {
        this._model = new bK, this._objects = new Map
      }
      withMetaData(NN, nN, eN, tN) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new GK(NN, nN, eN, tN)), this
      }
      withMaterial(NN) {
        return NN instanceof PK && (NN = NN.build()), NN && (this._model.resources = this._model.resources ?? new cK, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(NN)), this
      }
      withMesh(NN) {
        return NN instanceof aK && (NN = NN.build()), this._model.resources = this._model.resources ?? new cK, this._model.resources.object.push(NN), this
      }
      withComponents(NN) {
        return NN instanceof xK && (NN = NN.build()), this._model.resources = this._model.resources ?? new cK, this._model.resources.object.push(NN), this
      }
      withBuild(NN, nN, eN) {
        return this._model.build = this._model.build ?? new UK, this._model.build.item?.push(new QK(NN, nN, eN)), this
      }
      withUnit(NN) {
        return this._model.unit = NN, this
      }
      reset() {
        return this._model = new bK, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    EK.KnownMetaSet = new Set(bK.KnownMeta.map((NN => NN.toLowerCase())));
    class mK {
      withContentType(NN) {
        this._cts || (this._cts = new XK);
        const nN = this._cts.items;
        return nN.some((nN => nN.ext === NN.ext && nN.ct === NN.ct)) || nN.push(NN), this
      }
      withRelationship(NN) {
        this._rs || (this._rs = new gK);
        const nN = this._rs.items;
        return nN.some((nN => nN.id === NN.id)) || nN.push(NN), this.withContentType(new YK("rels", dK.Relationships)), this
      }
      withModel(NN) {
        return NN instanceof EK && (NN = NN.build()), this._m = NN, this.withContentType(new YK("model", dK.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const NN = `${BK}${jK}`;
        if (!this._rs) {
          const nN = `/${NN}`;
          this.withRelationship(new JK("rel0", RK.ThreeDimModel, nN))
        }
        return new iK(this._cts, this._rs, this._m)
      }
    }
    class WK {
      constructor(NN) {
        this._o = NN
      }
      get options() {
        return this._o
      }
      async serializeAsync(NN) {
        const nN = await this.ensureZipLibReadyAsync();
        if (!nN) return;
        const eN = nN.Zip,
          tN = nN.ZipDeflate;
        if (!eN || !tN) throw new Error("fflate Zip / ZipDeflate not available");
        const ON = function(NN, nN, eN) {
          const ON = new tN(nN, {
            level: 6
          });
          NN.add(ON);
          const VN = function(NN) {
              return {
                push: (nN, eN) => NN.push(nN, eN)
              }
            }(ON),
            uN = new VK(VN),
            KN = new tK(uN).dec("1.0", "UTF-8");
          new NK(KN).serialize(eN), uN.finish()
        };
        for (var VN = arguments.length, uN = new Array(VN > 1 ? VN - 1 : 0), KN = 1; KN < VN; KN++) uN[KN - 1] = arguments[KN];
        const HN = this.toDocument(...uN);
        if (!HN) return;
        const FN = new eN(NN);
        ON(FN, hK, HN.contentTypes), ON(FN, `${LK}${TK}`, HN.relationships), ON(FN, `${BK}${jK}`, HN.model), FN.end()
      }
      toDocument() {
        const NN = (new EK).withUnit(this._o?.unit ?? HK.millimeter);
        if (this.options.metadata)
          for (const ON in this.options.metadata) NN.withMetaData(ON, this.options.metadata[ON]);
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return (new mK).withModel(this.toModel(NN, ...eN)).build()
      }
    }
    class zK {
      static async SerializeToMemoryAsync(NN) {
        const nN = new Array;
        let eN = 0;
        for (var tN = arguments.length, ON = new Array(tN > 1 ? tN - 1 : 0), VN = 1; VN < tN; VN++) ON[VN - 1] = arguments[VN];
        if (await NN.serializeAsync((function(NN, tN, ON) {
            nN.push(tN), eN += tN.length
          }), ...ON), !eN) return;
        const uN = new Uint8Array(eN);
        let KN = 0;
        for (const HN of nN) uN.set(HN, KN), KN += HN.length;
        return uN
      }
    }
    class qK {}
    qK.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class AK {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = NN, this._to = nN, this._step = eN, this._i = NN
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const NN = this._i;
        return this._i += this._step, NN
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class NH extends WK {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...NH.DefaultOptions,
          ...NN
        })
      }
      toModel(NN) {
        for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
        eN = eN.filter((NN => NN instanceof dt.c || NN instanceof LN.c));
        const ON = new AK,
          VN = NN,
          uN = new Map,
          KN = this.options.exportInstances ? [] : null;
        for (let HN = 0; HN < eN.length; HN++) {
          const NN = eN[HN];
          if (NN instanceof LN.c) {
            KN?.push(NN);
            continue
          }
          const nN = NN.name || `mesh${HN}`,
            tN = NN.getWorldMatrix(),
            FN = this._handleBabylonTo3mfMatrixTransformToRef(tN, wK.Zero()),
            fN = NN.vy;
          if (void 0 === fN) continue;
          const rN = 1 == fN.length;
          for (let eN = 0; eN < fN.length; eN++) {
            const tN = fN[eN],
              KN = this._extractSubMesh(NN, tN);
            if (KN) {
              const NN = rN ? `${nN}` : `${nN}_${eN}`,
                HN = new aK(ON.next()).withData(KN).withName(NN).build();
              VN.withMesh(HN), VN.withBuild(HN.id, FN), uN.set(tN, HN)
            }
          }
        }
        if (KN && KN.length) {
          const NN = this._groupBy(KN, (NN => NN.LfN));
          for (const [nN, eN] of Array.from(NN.entries()))
            if (eN && eN.length)
              for (let NN = 0; NN < eN.length; NN++) {
                const tN = eN[NN].getWorldMatrix(),
                  ON = nN.vy;
                for (let NN = 0; NN < ON.length; NN++) {
                  const nN = ON[NN],
                    eN = uN.get(nN);
                  eN && VN.withBuild(eN.id, this._handleBabylonTo3mfMatrixTransformToRef(tN, wK.Zero()))
                }
              }
        }
        return VN.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const NN = globalThis;
          return NN.fflate || await ON.Tools.LoadScriptAsync(qK.FFLATEUrl), NN.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(NN, nN) {
        const eN = NN.WuN();
        if (!eN) return;
        const tN = NN.getVerticesData(NH._PositionKind);
        if (!tN) return;
        if (0 == nN.indexStart && nN.indexCount == eN.length) return {
          positions: tN,
          indices: eN
        };
        const ON = nN.indexStart,
          VN = new Map,
          uN = [],
          KN = new Uint32Array(nN.indexCount);
        for (let HN = 0; HN < nN.indexCount; HN++) {
          const NN = eN[ON + HN];
          let nN = VN.get(NN);
          if (void 0 === nN) {
            nN = VN.size, VN.set(NN, nN);
            const eN = 3 * NN;
            uN.push(tN[eN], tN[eN + 1], tN[eN + 2])
          }
          KN[HN] = nN
        }
        return {
          positions: new Float32Array(uN),
          indices: KN
        }
      }
      _groupBy(NN, nN) {
        const eN = new Map;
        for (const tN of NN) {
          const NN = nN(tN),
            ON = eN.get(NN);
          ON ? ON.push(tN) : eN.set(NN, [tN])
        }
        return eN
      }
      _handleBabylonTo3mfMatrixTransformToRef(NN, nN) {
        const eN = NN.multiplyToRef(NH._R_BJS_TO_3MF, IN.d.Zero()).m;
        return nN.values = [eN[0], eN[1], eN[2], eN[4], eN[5], eN[6], eN[8], eN[9], eN[10], eN[12], eN[13], eN[14]], nN
      }
    }
    NH.DefaultOptions = {
      unit: HK.meter,
      exportInstances: !1
    }, NH._PositionKind = "position", NH._R_BJS_TO_3MF = IN.d.RotationX(Math.PI / 2).multiply(IN.d.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);